import React, { useRef, useEffect, useCallback, useMemo } from 'react';

export default function TypingArea({
  targetText,
  typedText,
  currentIndex,
  mistakeIndices,
  fontSize,
  isRunning,
  isFinished,
  onInput,
  inputRef,
}) {
  const containerRef = useRef(null);
  const charRefs = useRef([]);

  // Prevent copy, paste, right-click, text selection
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const preventDefault = (e) => {
      e.preventDefault();
      return false;
    };

    const preventKeys = (e) => {
      if ((e.ctrlKey || e.metaKey) && ['c', 'v', 'x', 'a'].includes(e.key.toLowerCase())) {
        e.preventDefault();
      }
    };

    container.addEventListener('contextmenu', preventDefault);
    container.addEventListener('copy', preventDefault);
    container.addEventListener('cut', preventDefault);
    container.addEventListener('paste', preventDefault);
    container.addEventListener('dragstart', preventDefault);
    container.addEventListener('selectstart', preventDefault);
    document.addEventListener('keydown', preventKeys);

    return () => {
      container.removeEventListener('contextmenu', preventDefault);
      container.removeEventListener('copy', preventDefault);
      container.removeEventListener('cut', preventDefault);
      container.removeEventListener('paste', preventDefault);
      container.removeEventListener('dragstart', preventDefault);
      container.removeEventListener('selectstart', preventDefault);
      document.removeEventListener('keydown', preventKeys);
    };
  }, []);

  // Auto-focus input when test starts
  useEffect(() => {
    if (isRunning && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isRunning, inputRef]);

  // Auto-focus on mount if not finished
  useEffect(() => {
    if (!isFinished && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isFinished, inputRef]);

  // Keep current line visible
  useEffect(() => {
    if (currentIndex > 0 && charRefs.current[currentIndex]) {
      const charEl = charRefs.current[currentIndex];
      const container = containerRef.current;
      if (charEl && container) {
        const containerRect = container.getBoundingClientRect();
        const charRect = charEl.getBoundingClientRect();
        if (charRect.bottom > containerRect.bottom - 20) {
          container.scrollTop += charRect.bottom - containerRect.bottom + 40;
        } else if (charRect.top < containerRect.top + 20) {
          container.scrollTop -= containerRect.top - charRect.top + 40;
        }
      }
    }
  }, [currentIndex]);

  const handleChange = useCallback((e) => {
    if (isFinished) return;
    onInput(e.target.value);
  }, [isFinished, onInput]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Backspace' && typedText.length === 0) {
      e.preventDefault();
    }
    // Prevent page scroll with space when typing
    if (e.key === ' ' && isRunning) {
      e.preventDefault();
      onInput(typedText + ' ');
    }
  }, [typedText, isRunning, onInput]);

  // Split target text into words for rendering
  const words = useMemo(() => {
    return targetText.split(/(\s+)/);
  }, [targetText]);

  let globalCharIndex = 0;

  return (
    <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Hidden input for capturing keystrokes */}
      <input
        ref={inputRef}
        type="text"
        value={typedText}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        className="absolute opacity-0 top-0 left-0 w-full h-full cursor-default"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck="false"
        aria-label="Typing input"
        disabled={isFinished}
      />

      {/* Visual text display */}
      <div
        ref={containerRef}
        className={`relative bg-white/[0.02] border border-white/[0.06] rounded-2xl p-6 sm:p-8 min-h-[200px] max-h-[400px] overflow-y-auto font-mono leading-relaxed ${fontSize} select-none`}
        onClick={() => inputRef.current?.focus()}
        style={{ userSelect: 'none', WebkitUserSelect: 'none' }}
      >
        <div className="flex flex-wrap">
          {words.map((word, wordIndex) => {
            // Check if this "word" is whitespace
            if (/^\s+$/.test(word)) {
              const spaceChars = word.split('').map((char, charIndex) => {
                const idx = globalCharIndex++;
                const isSpaceTyped = idx < typedText.length;
                const isSpaceCurrent = idx === currentIndex;

                return (
                  <span
                    key={`s-${wordIndex}-${charIndex}`}
                    ref={(el) => { charRefs.current[idx] = el; }}
                    className={`relative inline-block transition-colors duration-75 ${
                      isSpaceTyped
                        ? typedText[idx] === char
                          ? 'text-accent'
                          : 'text-error'
                        : isSpaceCurrent
                        ? 'text-white'
                        : 'text-gray-500'
                    }`}
                  >
                    {' '}
                    {isSpaceCurrent && (
                      <span
                        className="absolute left-0 top-0 bottom-0 w-[2px] bg-primary"
                        style={{ height: '1.2em', marginTop: '0.1em' }}
                      />
                    )}
                  </span>
                );
              });
              return <span key={`sw-${wordIndex}`} className="inline whitespace-pre">{spaceChars}</span>;
            }

            // Regular word
            const wordChars = word.split('').map((char, charIndex) => {
              const idx = globalCharIndex++;
              const isTyped = idx < typedText.length;
              const isCurrent = idx === currentIndex;
              const isCorrect = isTyped && typedText[idx] === char;
              const isIncorrect = isTyped && typedText[idx] !== char;

              return (
                <span
                  key={`w-${wordIndex}-${charIndex}`}
                  ref={(el) => { charRefs.current[idx] = el; }}
                  className={`relative inline-block transition-colors duration-75 ${
                    isCorrect
                      ? 'text-accent'
                      : isIncorrect
                      ? 'text-error'
                      : isCurrent
                      ? 'text-white'
                      : 'text-gray-500'
                  }`}
                >
                  {char}
                  {isCurrent && (
                    <span
                      className="absolute left-0 top-0 bottom-0 w-[2px] bg-primary"
                      style={{ height: '1.2em', marginTop: '0.1em' }}
                    />
                  )}
                </span>
              );
            });

            return (
              <span key={`word-${wordIndex}`} className="inline whitespace-nowrap">
                {wordChars}
              </span>
            );
          })}
        </div>

        {/* End caret if at the end */}
        {currentIndex >= targetText.length && !isFinished && (
          <span
            className="inline-block w-[2px] h-[1.2em] bg-primary align-middle"
            style={{ marginTop: '0.1em' }}
          />
        )}
      </div>

      <p className="text-center text-gray-500 text-sm mt-4">
        Click the text area and start typing. Press <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-gray-400 text-xs">Esc</kbd> to restart.
      </p>
    </div>
  );
}
