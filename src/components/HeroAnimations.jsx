import React, { useState, useEffect } from 'react';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';

export function TypewriterText({ text, speed = 75, delay = 200 }) {
  const [displayed, setDisplayed] = useState('');

  useEffect(() => {
    let i = 0;
    let timer;
    const start = setTimeout(() => {
      timer = setInterval(() => {
        i += 1;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) clearInterval(timer);
      }, speed);
    }, delay);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [text, speed, delay]);

  return (
    <>
      <span className="text-type__content">{displayed}</span>
      <span className="text-type__cursor">|</span>
    </>
  );
}

export function CyclingTypewriter({ texts, typeSpeed = 75, deleteSpeed = 40, pauseMs = 1800 }) {
  const [idx, setIdx] = useState(0);
  const [sub, setSub] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[idx];
    let timer;

    if (!deleting && sub === current) {
      timer = setTimeout(() => setDeleting(true), pauseMs);
    } else if (deleting && sub === '') {
      setDeleting(false);
      setIdx((i) => (i + 1) % texts.length);
    } else {
      timer = setTimeout(
        () => {
          setSub(current.slice(0, sub.length + (deleting ? -1 : 1)));
        },
        deleting ? deleteSpeed : typeSpeed
      );
    }
    return () => clearTimeout(timer);
  }, [texts, idx, sub, deleting, typeSpeed, deleteSpeed, pauseMs]);

  return (
    <>
      <span className="text-type__content">{sub}</span>
      <span className="text-type__cursor">▎</span>
    </>
  );
}

export function DecryptedText({ text, speed = 45 }) {
  const [output, setOutput] = useState(text);

  useEffect(() => {
    let step = 0;
    const interval = setInterval(() => {
      const next = text
        .split('')
        .map((ch, i) => {
          if (ch === ' ') return ' ';
          if (i < step) return text[i];
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join('');
      setOutput(next);
      step += 0.5;
      if (step > text.length) {
        setOutput(text);
        clearInterval(interval);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return <span className="decrypted-name">{output}</span>;
}
