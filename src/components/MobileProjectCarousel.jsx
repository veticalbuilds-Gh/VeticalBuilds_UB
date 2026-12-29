"use client";
import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  FiChevronLeft, 
  FiChevronRight, 
  FiMapPin, 
  FiArrowUpRight, 
  FiMaximize2, 
  FiHome, 
  FiCheck, 
  FiCalendar, 
  FiDownload, 
  FiLayers 
} from 'react-icons/fi';
import { getEnrichedProjectDetails } from '@/utils/projectDetails';
import { optimizeSanityImage } from '@/lib/seo';
import styles from './MobileProjectCarousel.module.css';

export default function MobileProjectCarousel({ projects }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef(null);
  const router = useRouter();

  const handleScroll = () => {
    if (!trackRef.current) return;
    const scrollPosition = trackRef.current.scrollLeft;
    const itemWidth = trackRef.current.clientWidth * 0.85;
    const newIndex = Math.round(scrollPosition / itemWidth);
    if (newIndex !== activeIndex && newIndex >= 0 && newIndex < projects.length) {
      setActiveIndex(newIndex);
    }
  };

  const scrollToIndex = (index) => {
    if (!trackRef.current) return;
    const itemWidth = trackRef.current.clientWidth * 0.85;
    trackRef.current.scrollTo({
      left: index * itemWidth,
      behavior: 'smooth'
    });
  };

  if (!projects || projects.length === 0) return null;

  return (
    <div className={styles.mobileCarouselSection}>
      {/* Projects Carousel */}
      <div className={styles.carouselWrapper}>
        <div 
          className={styles.carouselTrack} 
          ref={trackRef}
          onScroll={handleScroll}
        >
          {projects.map((project, index) => {
            const details = getEnrichedProjectDetails(project, index);
            const isAmber = details.statusBadge.includes('SELLING') || details.statusBadge.includes('REGISTRATION');

            return (
              <div 
                key={project.id} 
                className={`${styles.carouselItem} ${index === activeIndex ? styles.activeItem : ''}`}
              >
                <div 
                  className={styles.projectCard}
                  onClick={() => router.push(`/projects/${project.id}`)}
                >
                  {/* Top Image Container */}
                  <div className={styles.imageContainer}>
                    <img 
                      src={optimizeSanityImage(project.image, 760, 78)} 
                      alt={`${project.name} ${details.configPill} in ${details.cleanLocation} — Vetical Builds`} 
                      loading="lazy" 
                      className={styles.projectImage} 
                    />

                    {/* Status Badge (Top-Left) */}
                    <div className={`${styles.statusBadge} ${isAmber ? styles.statusBadgeAmber : styles.statusBadgeGreen}`}>
                      <span className={styles.statusDot}>●</span>
                      <span>{details.statusBadge}</span>
                    </div>

                    {/* Brand Monogram Seal (Top-Right) */}
                    <div className={styles.brandSeal}>
                      <span>{details.monogram}</span>
                    </div>

                    {/* Configuration Pill (Bottom-Left) */}
                    <div className={styles.configPill}>
                      {details.configPill}
                    </div>

                    <div className={styles.imageOverlay} />
                  </div>
                  
                  {/* Card Content Area */}
                  <div className={styles.cardContent}>
                    {/* Collection Eyebrow */}
                    <div className={styles.collectionSubtitle}>
                      <span className={styles.subRule}>—</span>
                      <span className={styles.subText}>{details.collection}</span>
                      <span className={styles.subRule}>—</span>
                    </div>

                    {/* Project Name */}
                    <h3 className={styles.projectName}>
                      <Link href={`/projects/${project.id}`} onClick={(e) => e.stopPropagation()} style={{ color: 'inherit', textDecoration: 'none' }}>
                        {project.name}
                      </Link>
                    </h3>

                    {/* Location */}
                    <p className={styles.projectLocation}>
                      <FiMapPin className={styles.locationPin} />
                      <span>{details.cleanLocation}</span>
                    </p>

                    {/* Specs Ribbon */}
                    <div className={styles.specsRibbon}>
                      <div className={styles.specItem}>
                        <FiMaximize2 className={styles.specIcon} />
                        <span>{details.sqft}</span>
                      </div>
                      <div className={styles.specDivider} />
                      <div className={styles.specItem}>
                        <FiHome className={styles.specIcon} />
                        <span>{details.units}</span>
                      </div>
                      <div className={styles.specDivider} />
                      <div className={styles.specItem}>
                        <FiLayers className={styles.specIcon} />
                        <span className={styles.specHighlight}>{details.highlight}</span>
                      </div>
                    </div>

                    {/* Pricing & CTA */}
                    <div 
                      className={styles.pricingAndCta}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className={styles.priceColumn}>
                        <span className={styles.priceValue}>{details.displayPrice}</span>
                        <span className={styles.eoiText}>{details.eoiText}</span>
                      </div>

                      <div className={styles.ctaGroup}>
                        {project.brochure && (
                          <button 
                            type="button"
                            className={styles.brochureQuickBtn}
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              window.dispatchEvent(new CustomEvent('openBrochureModal', { 
                                detail: { projectName: project.name, brochureUrl: project.brochure } 
                              }));
                            }}
                            title="Download Brochure"
                            aria-label={`Download ${project.name} brochure`}
                          >
                            <FiDownload size={14} />
                          </button>
                        )}
                        <Link 
                          href={`/projects/${project.id}`} 
                          className={styles.exploreBtn}
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`View details for ${project.name}`}
                        >
                          <span>Explore</span>
                          <FiArrowUpRight className={styles.exploreArrow} />
                        </Link>
                      </div>
                    </div>

                    {/* Footer Trust & Timeline */}
                    <div className={styles.cardFooter}>
                      <span className={styles.approvalBadge}>
                        <FiCheck className={styles.checkIcon} />
                        <span>{details.approvals}</span>
                      </span>
                      <span className={styles.handoverBadge}>
                        <FiCalendar className={styles.calendarIcon} />
                        <span>{details.possession}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Navigation Controls */}
      {projects.length > 1 && (
        <div className={styles.carouselControls}>
          <button 
            className={styles.arrowBtn} 
            onClick={() => scrollToIndex(Math.max(0, activeIndex - 1))}
            disabled={activeIndex === 0}
            aria-label="Previous project"
          >
            <FiChevronLeft size={18} />
          </button>
          
          <div className={styles.pagination}>
            {projects.map((_, idx) => (
              <span 
                key={idx} 
                className={`${styles.dot} ${idx === activeIndex ? styles.activeDot : ''}`}
                onClick={() => scrollToIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button 
            className={styles.arrowBtn} 
            onClick={() => scrollToIndex(Math.min(projects.length - 1, activeIndex + 1))}
            disabled={activeIndex === projects.length - 1}
            aria-label="Next project"
          >
            <FiChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
