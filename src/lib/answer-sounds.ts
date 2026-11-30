let sharedAudioContext: AudioContext | null = null;

/**
 * Play a short, synthesized response tone without loading external audio files.
 * Audio failures are intentionally non-blocking: answer submission must always work.
 */
export function playAnswerSound(isCorrect: boolean): void {
  if (typeof window === "undefined" || typeof window.AudioContext === "undefined") return;

  try {
    const context = sharedAudioContext ?? (sharedAudioContext = new window.AudioContext());
    if (context.state === "suspended") {
      void context.resume().catch(() => undefined);
    }

    const notes = isCorrect
      ? [523.25, 659.25, 783.99]
      : [233.08, 174.61];
    const spacing = isCorrect ? 0.085 : 0.13;

    notes.forEach((frequency, index) => {
      const startAt = context.currentTime + index * spacing;
      const oscillator = context.createOscillator();
      const gain = context.createGain();

      oscillator.type = isCorrect ? "sine" : "triangle";
      oscillator.frequency.setValueAtTime(frequency, startAt);
      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.exponentialRampToValueAtTime(isCorrect ? 0.075 : 0.055, startAt + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.15);

      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(startAt);
      oscillator.stop(startAt + 0.16);
    });
  } catch {
    // Some browsers or device settings may block audio; never interrupt practice.
  }
}
