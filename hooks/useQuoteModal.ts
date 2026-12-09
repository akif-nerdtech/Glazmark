"use client";

import { useCallback, useState } from "react";

export function useQuoteModal(defaultTopic = "General Consultation") {
  const [isOpen, setIsOpen] = useState(false);
  const [topic, setTopic] = useState(defaultTopic);

  const openQuote = useCallback(
    (nextTopic?: string) => {
      setTopic(nextTopic || defaultTopic);
      setIsOpen(true);
    },
    [defaultTopic]
  );

  const closeQuote = useCallback(() => {
    setIsOpen(false);
  }, []);

  return { isOpen, topic, openQuote, closeQuote };
}
