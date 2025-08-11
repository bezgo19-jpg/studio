'use client';

import { useEffect, useRef, useCallback } from 'react';
import * as Tone from 'tone';

// A simple hook to manage order alerts
export function useOrderAlerts(newOrdersCount: number) {
  const player = useRef<Tone.Player | null>(null);
  const isPlaying = useRef(false);

  // Memoize the stop function to prevent re-creation
  const stopAlerts = useCallback(() => {
    if (isPlaying.current) {
      player.current?.stop();
      if (typeof navigator.vibrate === 'function') {
        navigator.vibrate(0);
      }
      isPlaying.current = false;
    }
  }, []);

  useEffect(() => {
    // Initialize the player only once on the client
    if (!player.current) {
        // A simple synth sound as a fallback for the audio file.
        const synth = new Tone.Synth({
            oscillator: { type: 'sine' },
            envelope: { attack: 0.005, decay: 0.1, sustain: 0.3, release: 1 }
        }).toDestination();

        // Let's create a looping synth note instead of relying on a file
        const loop = new Tone.Loop(time => {
            synth.triggerAttackRelease("G5", "8n", time);
        }, "1s");
        Tone.Transport.start();
        
        // Mock player interface for the loop
        player.current = {
            start: () => loop.start(0),
            stop: () => loop.stop(),
        } as unknown as Tone.Player;
    }

    if (newOrdersCount > 0 && !isPlaying.current) {
      // User interaction is needed to start audio context
      Tone.start(); 
      player.current?.start();
      if (typeof navigator.vibrate === 'function') {
        navigator.vibrate([500, 200, 500, 200]);
      }
      isPlaying.current = true;
    } else if (newOrdersCount === 0 && isPlaying.current) {
      stopAlerts();
    }

    // Cleanup on unmount
    return () => {
      stopAlerts();
    };
  }, [newOrdersCount, stopAlerts]);


  return { stopAlerts };
}
