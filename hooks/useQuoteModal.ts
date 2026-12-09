"use client";

import { useState } from "react";

export function useQuoteModal(defaultTopic = "General Consultation") {
  const [isOpen, setIsOpen] = useState(false);
  const [topic, setTopic] = useState(defaultTopic);

  const openQuote = (nextTopic?: string) => {
    setTopic(nextTopic || defaultTopic);
    setIsOpen(true);
  };

  const closeQuote = () => {
    setIsOpen(false);
  };

  return { isOpen, topic, openQuote, closeQuote };
}
