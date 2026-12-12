import { useState, useEffect, useRef, useCallback } from 'react';
import { calculateStats } from '../utils/stats';
import { soundEngine } from '../utils/sound';

export function useTypingEngine({
  targetSnippet,
  timeLimit = 0, // 0 means finish snippet mode, > 0 means countdown mode (seconds)
  smartIndent = true,
  personalBestWpm = 0,
  onComplete,
}) {
  const targetText = targetSnippet ? targetSnippet.content : '';
  const [userInput, setUserInput] = useState('');
  const [cursorIndex, setCursorIndex] = useState(0);
  const [status, setStatus] = useState('idle'); // 'idle' | 'running' | 'completed'
  const [isPaused, setIsPaused] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);
  const [timeLeft, setTimeLeft] = useState(timeLimit);
  const [totalKeyStrokes, setTotalKeyStrokes] = useState(0);
  const [errorCount, setErrorCount] = useState(0);
  const [errorKeys, setErrorKeys] = useState({});
  const [wpmHistory, setWpmHistory] = useState([]);
  const [ghostIndex, setGhostIndex] = useState(0);

  const inputRef = useRef(null);
  const timerIntervalRef = useRef(null);
  const idleCheckIntervalRef = useRef(null);

  // Time tracking references to exclude paused/idle periods
  const lastKeyTimeRef = useRef(null);
  const accumulatedMsRef = useRef(0);
  const currentBurstStartRef = useRef(null);

  // Reset when snippet changes
  useEffect(() => {
    resetTest();
  }, [targetSnippet?.id]);

  // Compute live active seconds excluding idle/paused pauses
  const getActiveSeconds = useCallback(() => {
    let totalMs = accumulatedMsRef.current;
    if (status === 'running' && !isPaused && currentBurstStartRef.current) {
      totalMs += (Date.now() - currentBurstStartRef.current);
    }
    return Math.max(0.5, totalMs / 1000);
  }, [status, isPaused]);

  // 5-second inactivity detector: pauses timer if no keypress in 5 seconds
  useEffect(() => {
    if (status === 'running' && !isPaused) {
      idleCheckIntervalRef.current = setInterval(() => {
        if (lastKeyTimeRef.current) {
          const idleTime = Date.now() - lastKeyTimeRef.current;
          if (idleTime >= 5000) {
            if (currentBurstStartRef.current) {
              accumulatedMsRef.current += Math.max(0, lastKeyTimeRef.current - currentBurstStartRef.current);
              currentBurstStartRef.current = null;
            }
            setIsPaused(true);
          }
        }
      }, 250);

      return () => clearInterval(idleCheckIntervalRef.current);
    }
  }, [status, isPaused]);

  // Countdown timer for timed modes: decrements ONLY when running and NOT paused
  useEffect(() => {
    if (status === 'running' && !isPaused && timeLimit > 0) {
      timerIntervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerIntervalRef.current);
            finishTest();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timerIntervalRef.current);
    }
  }, [status, isPaused, timeLimit]);

  // WPM history tracker and Ghost cursor updater
  useEffect(() => {
    if (status === 'running' && !isPaused && startTime) {
      const historyInterval = setInterval(() => {
        const activeSecs = getActiveSeconds();
        const currentStats = calculateStats({
          input: userInput,
          target: targetText,
          totalKeyStrokes,
          errorCount,
          startTime,
          endTime: null,
          errorKeys,
          activeSeconds: activeSecs,
        });

        setWpmHistory((prev) => [
          ...prev,
          { time: Math.round(activeSecs), wpm: currentStats.netWpm, raw: currentStats.rawWpm },
        ]);

        if (personalBestWpm > 0 && targetText.length > 0) {
          const pbCps = (personalBestWpm * 5) / 60;
          const ghostPos = Math.min(targetText.length, Math.floor(activeSecs * pbCps));
          setGhostIndex(ghostPos);
        }
      }, 500);

      return () => clearInterval(historyInterval);
    }
  }, [status, isPaused, startTime, userInput, totalKeyStrokes, errorCount, errorKeys, targetText, getActiveSeconds, personalBestWpm]);

  const resetTest = useCallback(() => {
    setUserInput('');
    setCursorIndex(0);
    setStatus('idle');
    setIsPaused(false);
    setStartTime(null);
    setEndTime(null);
    setTimeLeft(timeLimit);
    setTotalKeyStrokes(0);
    setErrorCount(0);
    setErrorKeys({});
    setWpmHistory([]);
    setGhostIndex(0);
    accumulatedMsRef.current = 0;
    currentBurstStartRef.current = null;
    lastKeyTimeRef.current = null;
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    if (idleCheckIntervalRef.current) clearInterval(idleCheckIntervalRef.current);
  }, [timeLimit]);

  const finishTest = useCallback(() => {
    const finishTimestamp = Date.now();
    setEndTime(finishTimestamp);
    setStatus('completed');
    setIsPaused(false);
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    if (idleCheckIntervalRef.current) clearInterval(idleCheckIntervalRef.current);

    if (currentBurstStartRef.current && lastKeyTimeRef.current) {
      accumulatedMsRef.current += Math.max(0, lastKeyTimeRef.current - currentBurstStartRef.current);
      currentBurstStartRef.current = null;
    }
    const finalActiveSecs = Math.max(0.5, accumulatedMsRef.current / 1000);

    soundEngine.playCompleteSound();

    if (onComplete) {
      const finalStats = calculateStats({
        input: userInput,
        target: targetText,
        totalKeyStrokes,
        errorCount,
        startTime,
        endTime: finishTimestamp,
        errorKeys,
        activeSeconds: finalActiveSecs,
      });
      onComplete(finalStats);
    }
  }, [userInput, targetText, totalKeyStrokes, errorCount, startTime, errorKeys, onComplete]);

  const runCode = useCallback(() => {
    const finishTimestamp = Date.now();
    const finalInput = userInput.length >= targetText.length ? userInput : targetText;

    setUserInput(finalInput);
    setCursorIndex(finalInput.length);
    setEndTime(finishTimestamp);
    setStatus('completed');
    setIsPaused(false);
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    if (idleCheckIntervalRef.current) clearInterval(idleCheckIntervalRef.current);

    if (currentBurstStartRef.current && lastKeyTimeRef.current) {
      accumulatedMsRef.current += Math.max(0, lastKeyTimeRef.current - currentBurstStartRef.current);
      currentBurstStartRef.current = null;
    }
    const finalActiveSecs = Math.max(0.5, accumulatedMsRef.current / 1000);

    soundEngine.playCompleteSound();

    if (onComplete) {
      const finalStats = calculateStats({
        input: finalInput,
        target: targetText,
        totalKeyStrokes: totalKeyStrokes > 0 ? totalKeyStrokes : targetText.length,
        errorCount,
        startTime: startTime || finishTimestamp - 1000,
        endTime: finishTimestamp,
        errorKeys,
        activeSeconds: finalActiveSecs,
      });
      onComplete(finalStats);
    }
  }, [errorCount, errorKeys, onComplete, startTime, targetText, totalKeyStrokes, userInput]);

  const lastInputTimestampRef = useRef(0);
  const lastBackspaceTimestampRef = useRef(0);

  // Core processing function for inserting typed characters (single or chunk)
  const processTypedChunk = useCallback(
    (chunk) => {
      if (!chunk) return;

      const now = Date.now();

      // Start on first key
      let currentStartTime = startTime;
      if (status === 'idle') {
        currentStartTime = now;
        setStartTime(currentStartTime);
        setStatus('running');
        setIsPaused(false);
        currentBurstStartRef.current = now;
        lastKeyTimeRef.current = now;
      } else if (status === 'running') {
        if (isPaused) {
          setIsPaused(false);
          currentBurstStartRef.current = now;
        }
        lastKeyTimeRef.current = now;
      }

      if (status === 'completed') return;

      let currentInput = userInput;
      let currentIdx = cursorIndex;
      let newErrors = errorCount;
      const newErrorKeys = { ...errorKeys };
      let newTotalStrokes = totalKeyStrokes;
      let hasError = false;

      for (let i = 0; i < chunk.length; i++) {
        let ch = chunk[i];
        if (ch === '\r') continue;

        // Smart Tab key expansion
        if (ch === '\t' || ch === 'Tab') {
          const remainder = targetText.slice(currentIdx);
          const spaceMatch = remainder.match(/^ +/);
          if (spaceMatch && spaceMatch[0]) {
            const spaceCount = Math.min(spaceMatch[0].length, 4);
            ch = ' '.repeat(spaceCount);
          } else if (targetText[currentIdx] === '\t') {
            ch = '\t';
          } else {
            ch = '    ';
          }
        }

        newTotalStrokes += 1;

        const expectedChar = targetText.slice(currentIdx, currentIdx + ch.length);
        const isCorrect = ch === expectedChar;

        if (!isCorrect) {
          newErrors += 1;
          const expectedTargetKey = targetText[currentIdx] || 'extra';
          newErrorKeys[expectedTargetKey] = (newErrorKeys[expectedTargetKey] || 0) + 1;
          hasError = true;
        }

        currentInput += ch;
        currentIdx += ch.length;

        // Smart Indent on Enter: Auto-fill leading spaces of the new line
        if (smartIndent && isCorrect && ch === '\n' && currentIdx < targetText.length) {
          const remainderAfterNewline = targetText.slice(currentIdx);
          const indentMatch = remainderAfterNewline.match(/^[ \t]+/);
          if (indentMatch && indentMatch[0]) {
            const autoSpaces = indentMatch[0];
            currentInput += autoSpaces;
            currentIdx += autoSpaces.length;
            newTotalStrokes += autoSpaces.length;
          }
        }
      }

      if (hasError) {
        soundEngine.playErrorSound();
      } else {
        const lastChar = chunk[chunk.length - 1];
        soundEngine.playKeySound(lastChar === ' ', lastChar === '\n');
      }

      setTotalKeyStrokes(newTotalStrokes);
      setErrorCount(newErrors);
      setErrorKeys(newErrorKeys);
      setUserInput(currentInput);
      setCursorIndex(currentIdx);

      // Check if finished (in snippet completion mode)
      if (timeLimit === 0 && currentInput.length >= targetText.length) {
        const finishTimestamp = Date.now();
        setEndTime(finishTimestamp);
        setStatus('completed');
        setIsPaused(false);
        if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
        if (idleCheckIntervalRef.current) clearInterval(idleCheckIntervalRef.current);

        if (currentBurstStartRef.current && lastKeyTimeRef.current) {
          accumulatedMsRef.current += Math.max(0, lastKeyTimeRef.current - currentBurstStartRef.current);
          currentBurstStartRef.current = null;
        }
        const finalActiveSecs = Math.max(0.5, accumulatedMsRef.current / 1000);

        soundEngine.playCompleteSound();

        if (onComplete) {
          const finalStats = calculateStats({
            input: currentInput,
            target: targetText,
            totalKeyStrokes: newTotalStrokes,
            errorCount: newErrors,
            startTime: currentStartTime,
            endTime: finishTimestamp,
            errorKeys: newErrorKeys,
            activeSeconds: finalActiveSecs,
          });
          onComplete(finalStats);
        }
      }
    },
    [cursorIndex, errorCount, errorKeys, isPaused, onComplete, smartIndent, startTime, status, targetText, timeLimit, totalKeyStrokes, userInput]
  );

  // Core processing function for backspacing with smart indentation collapse
  const processBackspace = useCallback(() => {
    const now = Date.now();
    if (status === 'running') {
      if (isPaused) {
        setIsPaused(false);
        currentBurstStartRef.current = now;
      }
      lastKeyTimeRef.current = now;
    }

    if (status === 'completed') return;

    if (userInput.length > 0) {
      let removeCount = 1;
      if (smartIndent) {
        const lastLine = userInput.split('\n').pop() || '';
        if (lastLine.length > 0 && /^\s+$/.test(lastLine)) {
          removeCount = lastLine.length % 4 === 0 ? 4 : (lastLine.length % 2 === 0 ? 2 : 1);
          removeCount = Math.min(removeCount, lastLine.length);
        }
      }

      const nextInput = userInput.slice(0, -removeCount);
      setUserInput(nextInput);
      setCursorIndex(nextInput.length);
      soundEngine.playKeySound(false, false);
    }
  }, [isPaused, smartIndent, status, userInput]);

  const handleKeyDown = useCallback(
    (e) => {
      // Don't capture system shortcuts
      if (e.metaKey || e.ctrlKey || e.altKey) {
        if (e.key === 'Backspace' && (e.metaKey || e.altKey || e.ctrlKey)) {
          e.preventDefault();
          let newLength = userInput.lastIndexOf(' ', userInput.length - 2) + 1;
          if (newLength < 0) newLength = 0;
          setUserInput((prev) => prev.slice(0, newLength));
          setCursorIndex(newLength);
          return;
        }
        return;
      }

      // Android Chrome & virtual keyboards
      if (e.key === 'Unidentified' || e.key === 'Process' || e.keyCode === 229) {
        return;
      }

      // Ignore navigation, function, and modifier keys
      if (
        [
          'Shift', 'CapsLock', 'Control', 'Alt', 'Meta', 'Escape',
          'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
          'Home', 'End', 'PageUp', 'PageDown', 'Insert',
          'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12',
          'NumLock', 'ScrollLock', 'Pause', 'ContextMenu',
        ].includes(e.key)
      ) {
        return;
      }

      if (e.key === 'Backspace') {
        e.preventDefault();
        lastBackspaceTimestampRef.current = Date.now();
        processBackspace();
        return;
      }

      if (e.key === 'Tab') {
        e.preventDefault();
        lastInputTimestampRef.current = Date.now();
        processTypedChunk('\t');
        return;
      }

      if (e.key === 'Enter') {
        e.preventDefault();
        lastInputTimestampRef.current = Date.now();
        processTypedChunk('\n');
        return;
      }

      if (e.key.length === 1) {
        e.preventDefault();
        lastInputTimestampRef.current = Date.now();
        processTypedChunk(e.key);
      }
    },
    [processBackspace, processTypedChunk, userInput]
  );

  const handleBeforeInput = useCallback(
    (e) => {
      const now = Date.now();

      if (e.inputType === 'deleteContentBackward' || e.inputType === 'deleteContentForward') {
        if (e.cancelable) e.preventDefault();
        if (now - lastBackspaceTimestampRef.current > 40) {
          lastBackspaceTimestampRef.current = now;
          processBackspace();
        }
        if (e.target) e.target.value = '';
        return;
      }

      if (e.inputType === 'insertLineBreak' || e.inputType === 'insertParagraph') {
        if (e.cancelable) e.preventDefault();
        if (now - lastInputTimestampRef.current > 40) {
          lastInputTimestampRef.current = now;
          processTypedChunk('\n');
        }
        if (e.target) e.target.value = '';
        return;
      }

      if (e.data) {
        if (e.cancelable) e.preventDefault();
        if (now - lastInputTimestampRef.current > 40) {
          lastInputTimestampRef.current = now;
          processTypedChunk(e.data);
        }
        if (e.target) e.target.value = '';
      }
    },
    [processBackspace, processTypedChunk]
  );

  const handleInput = useCallback(
    (e) => {
      const val = e.target.value;
      if (val) {
        const now = Date.now();
        if (now - lastInputTimestampRef.current > 40) {
          lastInputTimestampRef.current = now;
          processTypedChunk(val);
        }
        e.target.value = '';
      }
    },
    [processTypedChunk]
  );

  const handleCompositionEnd = useCallback(
    (e) => {
      if (e.data) {
        processTypedChunk(e.data);
      }
    },
    [processTypedChunk]
  );

  return {
    userInput,
    cursorIndex,
    status,
    isPaused,
    stats: calculateStats({
      input: userInput,
      target: targetText,
      totalKeyStrokes,
      errorCount,
      startTime,
      endTime,
      errorKeys,
      activeSeconds: getActiveSeconds(),
    }),
    timeLeft,
    wpmHistory,
    ghostIndex,
    handleKeyDown,
    handleBeforeInput,
    handleInput,
    handleCompositionEnd,
    resetTest,
    runCode,
  };
}
