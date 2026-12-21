'use client';

import { CheckCircle2, Film } from 'lucide-react';
import VideoPreview, { DEMO_VIDEOS } from '../common/VideoPreview';

export default function DemoVideoSection({
  title = 'See KeralaSellers in Action',
  subtitle = 'Watch the platform overview.',
  videoTitle = 'Product walkthrough',
  badge = 'SEE HOW IT WORKS',
  youtubeId = 'ggkqC6ALK_c',
  videoUrl,
}) {
  const demo = !videoUrl ? DEMO_VIDEOS[youtubeId] : null;
  const malayalam = /[\u0d00-\u0d7f]/.test(title);
  const displayTitle = demo ? (malayalam ? demo.titleMl : demo.title) : title;
  const description = demo ? (malayalam ? demo.descriptionMl : demo.description) : subtitle;
  return (
    <section className="seo-video-section" aria-labelledby="video-section-title">
      <div className="seo-video-section__inner">
        <div className="seo-video-section__header">
          <span className="seo-video-section__badge"><Film size={14} /><span>{badge}</span></span>
          <h2 className="seo-video-section__h2" id="video-section-title">{displayTitle}</h2>
          <p className="seo-video-section__sub">{description}</p>
        </div>
        <div className="seo-video-card">
          <VideoPreview youtubeId={youtubeId} videoUrl={videoUrl} videoTitle={videoTitle} malayalam={malayalam} />
        </div>
        <div className="seo-video-section__features">
          <div className="seo-video-feat"><CheckCircle2 size={18} color="#10b981" /><span>{malayalam ? 'ഔദ്യോഗിക വീഡിയോ ഗൈഡ്' : 'Official Kerala Sellers video guide'}</span></div>
          <div className="seo-video-feat"><CheckCircle2 size={18} color="#10b981" /><span>{malayalam ? 'തയ്യാറാകുമ്പോൾ സ്റ്റോർ സജ്ജമാക്കാം' : 'Complete your store setup when ready'}</span></div>
        </div>
      </div>
    </section>
  );
}
