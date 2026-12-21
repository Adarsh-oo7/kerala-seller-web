'use client';
import { useEffect } from 'react';
export default function MalayalamDocumentLanguage() {
  useEffect(() => {
    const prior = document.documentElement.lang;
    document.documentElement.lang = 'ml-IN';
    return () => { document.documentElement.lang = prior || 'en-IN'; };
  }, []);
  return null;
}
