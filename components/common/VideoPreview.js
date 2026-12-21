'use client';

import { useState } from 'react';
import { Play, X } from 'lucide-react';

export const DEMO_VIDEOS = {
  ggkqC6ALK_c: { title: 'What is Kerala Sellers?', titleMl: 'എന്താണ് കേരള സെല്ലേഴ്സ്?', description: 'An introduction to Kerala Sellers for local shops and small businesses.', descriptionMl: 'കേരളത്തിലെ ചെറുകിട വ്യാപാരികൾക്കായുള്ള കേരള സെല്ലേഴ്സ് പരിചയം.', poster: '/assets/video-thumbnails/kerala-sellers-overview.webp' },
  GTeeLBSYkjw: { title: 'Create your own online store', titleMl: 'സ്വന്തമായി ഓൺലൈൻ സ്റ്റോർ തുടങ്ങാം', description: 'The official walkthrough for setting up your personal Kerala Sellers storefront.', descriptionMl: 'സ്വന്തമായി ഓൺലൈൻ സ്റ്റോർ സജ്ജമാക്കുന്നതിനുള്ള വീഡിയോ.', poster: '/assets/video-thumbnails/create-online-store.webp' },
  ETjJ4BHp06o: { title: 'Set up Razorpay payments', titleMl: 'റേസർപേ പേയ്‌മെന്റ് സജ്ജമാക്കാം', description: 'The official payment gateway setup guide for Kerala Sellers.', descriptionMl: 'കേരള സെല്ലേഴ്സിൽ റേസർപേ സജ്ജമാക്കുന്നതിനുള്ള വീഡിയോ.', poster: '/assets/video-thumbnails/razorpay-payments.webp' },
};

export default function VideoPreview({ youtubeId, videoUrl, videoTitle='Product walkthrough', malayalam=false }) {
  const [playing, setPlaying] = useState(false);
  const demo = !videoUrl ? DEMO_VIDEOS[youtubeId] : null;
  const name = demo ? (malayalam ? demo.titleMl : demo.title) : videoTitle;
  return <div className="ks-demo-preview">
    {playing ? <>
      <button type="button" className="ks-demo-close" onClick={() => setPlaying(false)} aria-label="Close video player"><X size={18} /> Close</button>
      {videoUrl ? <video src={videoUrl} controls autoPlay className="ks-demo-player" /> :
        <iframe className="ks-demo-player" src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`} title={name} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />}
    </> : <button type="button" className="ks-demo-trigger" onClick={() => setPlaying(true)} aria-label={`Play video: ${name}`}>
      {demo ? <img src={demo.poster} width="1280" height="720" alt={name} loading="lazy" decoding="async" /> : <span className="ks-demo-placeholder">{name}</span>}
      <span className="ks-demo-play"><Play size={24} fill="currentColor" aria-hidden="true" /><span>{malayalam ? 'വീഡിയോ കാണാം' : 'Watch video'}</span></span>
    </button>}
  </div>;
}
