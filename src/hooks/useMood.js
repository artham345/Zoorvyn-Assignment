import { useState } from "react";
import { DEFAULT_MOOD_HISTORY, MOOD_EMOJIS } from "../data/constants";

export function useMood() {
  const [currentMood,  setCurrentMood]  = useState(null);
  const [moodHistory,  setMoodHistory]  = useState(DEFAULT_MOOD_HISTORY);

  const selectMood = (mood) => {
    setCurrentMood(mood);
    // update today (last entry)
    setMoodHistory(prev => {
      const updated = [...prev];
      updated[updated.length - 1] = {
        ...updated[updated.length - 1],
        mood,
        emoji: MOOD_EMOJIS[mood],
      };
      return updated;
    });
  };

  return { currentMood, moodHistory, selectMood };
}
