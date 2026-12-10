'use client';

import { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { getHomepageSections } from '../api/homepageService';
import PageLoader from './PageLoader';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

function HomeSections() {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSections = async () => {
      try {
        const data = await getHomepageSections();
        setSections(data ?? []);
      } catch (err) {
        setError(err.message || 'Something went wrong');
      } finally {
        setLoading(false);
      }
    };

    fetchSections();
  }, []);

  if (loading) {
    return <PageLoader />;
  }

  if (error) {
    return (
      <div className="flex h-[40vh] w-full items-center justify-center bg-zinc-900 text-red-300">
        Error: {error}
      </div>
    );
  }

  if (!sections.length) {
    return (
      <div className="flex h-[40vh] w-full items-center justify-center bg-zinc-900 text-white">
        No HeroSection data available.
      </div>
    );
  }

  return (
    <div className="hero-swiper relative w-full">
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        slidesPerView={1}
        loop={sections.length > 1}
        autoplay={
          sections.length > 1
            ? { delay: 6000, disableOnInteraction: false }
            : false
        }
        navigation={sections.length > 1}
        pagination={sections.length > 1 ? { clickable: true } : false}
        className="h-[70vh] min-h-[480px] w-full md:h-[85vh]"
      >
        {sections.map((section) => {
          const title =
            section.title || section.heading || section.name || 'Hero Section';
          const content =
            section.content || section.description || section.subtitle || '';
          const imageUrl =
            section.image_url || section.image || section.background_image || '';
          const buttonText = section.button_text || section.cta_text || '';
          const buttonUrl =
            section.button_url || section.cta_url || section.link || '';

          return (
            <SwiperSlide key={section.id}>
              <section
                className="relative flex h-full w-full items-center bg-zinc-900 bg-cover bg-center"
                style={
                  imageUrl
                    ? { backgroundImage: `url(${imageUrl})` }
                    : undefined
                }
                aria-label={title}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/25" />

                <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl items-center px-6 md:px-10">
                  <div className="max-w-2xl text-left text-white">
                    {section.created_at ? (
                      <p className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-emerald-200/80">
                        {new Date(section.created_at).toLocaleDateString()}
                      </p>
                    ) : null}

                    <h2 className="font-display mb-5 text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
                      {title}
                    </h2>

                    {content ? (
                      <p className="mb-8 max-w-xl text-base leading-8 text-white/85 md:text-lg">
                        {content}
                      </p>
                    ) : null}

                    {buttonText && buttonUrl ? (
                      <a
                        href={buttonUrl}
                        className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-emerald-400 px-7 py-3.5 text-sm font-semibold tracking-wide text-[#0f1412] transition hover:bg-emerald-300"
                      >
                        {buttonText}
                        <span aria-hidden="true">→</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </section>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
}

export default HomeSections;
