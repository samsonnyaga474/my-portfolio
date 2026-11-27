// SplitFlapText.jsx
// Each character flips on its own staggered timer to mimic a mechanical board.

import { useEffect, useRef, useState } from 'react';

function SplitFlapCharacter({ character, delay }) {
  const [displayCharacter, setDisplayCharacter] = useState(character);
  const [isFlipping, setIsFlipping] = useState(false);
  const displayedRef = useRef(character);

  useEffect(() => {
    if (displayedRef.current === character) {
      return undefined;
    }

    const startTimer = window.setTimeout(() => setIsFlipping(true), delay);
    const swapTimer = window.setTimeout(() => {
      displayedRef.current = character;
      setDisplayCharacter(character);
    }, delay + 150);
    const endTimer = window.setTimeout(
      () => setIsFlipping(false),
      delay + 320
    );

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(swapTimer);
      window.clearTimeout(endTimer);
    };
  }, [character, delay]);

  if (character === ' ') {
    return <span className="split-flap-char split-flap-space" aria-hidden="true" />;
  }

  return (
    <span
      className={`split-flap-char${isFlipping ? ' is-flipping' : ''}`}
      aria-hidden="true"
    >
      <span className="split-flap-half split-flap-top">
        <span>{displayCharacter}</span>
      </span>
      <span className="split-flap-half split-flap-bottom">
        <span>{displayCharacter}</span>
      </span>
      <span className="split-flap-leaf">
        <span>{displayCharacter}</span>
      </span>
    </span>
  );
}

function SplitFlapText({ phrases = [], className = '', interval = 3500 }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(function startCycle() {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer = null;

    function syncCycle() {
      if (timer !== null) {
        window.clearInterval(timer);
        timer = null;
      }

      if (reducedMotion.matches || phrases.length <= 1) {
        return;
      }

      timer = window.setInterval(
        () =>
          setCurrentIndex((previousIndex) => (previousIndex + 1) % phrases.length),
        interval
      );
    }

    syncCycle();
    reducedMotion.addEventListener('change', syncCycle);

    return function stopCycle() {
      reducedMotion.removeEventListener('change', syncCycle);
      if (timer !== null) {
        window.clearInterval(timer);
      }
    };
  }, [phrases, interval]);

  const currentPhrase = phrases[currentIndex] || '';
  const boardLength = Math.max(0, ...phrases.map((phrase) => phrase.length));
  const characters = Array.from({ length: boardLength }, (_, index) =>
    currentPhrase[index] || ' '
  );

  return (
    <div className="split-flap-wrap">
      <div
        className={`split-flap ${className}`}
        aria-hidden="true"
      >
        {characters.map((character, index) => (
          <SplitFlapCharacter
            key={index}
            character={character}
            delay={index * 24}
          />
        ))}
      </div>
      <span className="visually-hidden" aria-live="polite" aria-atomic="true">
        {currentPhrase}
      </span>
    </div>
  );
}

export default SplitFlapText;
