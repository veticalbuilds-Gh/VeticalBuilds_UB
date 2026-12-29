import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  FiMapPin,
  FiMaximize2,
  FiHome,
  FiCheckCircle,
  FiCalendar,
  FiTag,
  FiArrowUpRight,
  FiPhoneCall,
  FiImage,
  FiShield,
} from 'react-icons/fi';
import Breadcrumbs from '@/components/Breadcrumbs';
import BrochureButton from '@/components/BrochureButton';
import JsonLd from '@/components/JsonLd';
import { getProjectSeo } from '@/data/projectSeo';
import {
  COMPANY_INFO,
  SITE_URL,
  buildFaqSchema,
  getAllProjectSlugs,
  getAllProjects,
  getProjectBySlug,
  normalizeProjectType,
  optimizeSanityImage,
} from '@/lib/seo';
import { getEnrichedProjectDetails } from '@/utils/projectDetails';
import styles from './page.module.css';

export const revalidate = 300;
export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await getAllProjectSlugs();
  return slugs.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const seo = getProjectSeo(project);
  const canonicalUrl = `${SITE_URL}/projects/${project.id}`;
  const ogImg = project.image ? optimizeSanityImage(project.image, 1200, 82) : COMPANY_INFO.defaultOgImage;

  return {
    title: {
      absolute: seo.title,
    },
    description: seo.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: seo.title,
      description: seo.metaDescription,
      url: canonicalUrl,
      siteName: COMPANY_INFO.shortName,
      locale: 'en_IN',
      type: 'website',
      images: [
        {
          url: ogImg,
          width: 1200,
          height: 630,
          alt: seo.altText,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.metaDescription,
      images: [ogImg],
    },
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const [project, allProjects] = await Promise.all([
    getProjectBySlug(slug),
    getAllProjects(),
  ]);

  if (!project) {
    notFound();
  }

  const seo = getProjectSeo(project);
  const details = getEnrichedProjectDetails(project);
  const category = normalizeProjectType(project.type, project.name);
  const canonicalUrl = `${SITE_URL}/projects/${project.id}`;

  // Pick up to 3 related projects prioritizing same category
  const relatedSameCategory = allProjects.filter(
    (p) => p.id !== project.id && normalizeProjectType(p.type, p.name) === category
  );
  const relatedOthers = allProjects.filter(
    (p) => p.id !== project.id && normalizeProjectType(p.type, p.name) !== category
  );
  const relatedProjects = [...relatedSameCategory, ...relatedOthers].slice(0, 3);

  const previewImages = project.images.slice(0, 6);
  const faqSchema = buildFaqSchema(seo.faqs);

  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: seo.title,
    description: seo.metaDescription,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: {
      '@type': 'Place',
      name: project.name,
      address: {
        '@type': 'PostalAddress',
        streetAddress: seo.displayLocation,
        addressLocality: 'Bengaluru',
        addressRegion: 'Karnataka',
        addressCountry: 'IN',
      },
    },
    ...(project.image
      ? {
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: optimizeSanityImage(project.image, 1200, 82),
          },
        }
      : {}),
    ...(project._updatedAt ? { dateModified: project._updatedAt } : {}),
    inLanguage: 'en-IN',
  };

  return (
    <article className={styles.page}>
      <JsonLd data={pageSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}

      <div className={styles.container}>
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Projects', href: '/projects' },
            { name: project.name, href: `/projects/${project.id}` },
          ]}
        />

        {/* Hero Section */}
        <header className={styles.heroGrid}>
          <div className={styles.heroContent}>
            <div className={styles.badgesRow}>
              <span className={styles.statusBadge}>{details.statusBadge}</span>
              <span className={styles.categoryBadge}>{seo.categoryLabel}</span>
            </div>

            <h1 className={styles.title}>{seo.h1}</h1>

            <p className={styles.locationRow}>
              <FiMapPin aria-hidden="true" />
              <span>{seo.displayLocation}</span>
            </p>

            <p className={styles.intro}>{seo.introParagraph}</p>

            <div className={styles.ctaRow}>
              {project.brochure && (
                <BrochureButton projectName={project.name} brochureUrl={project.brochure} />
              )}
              <Link href="/contact" className={styles.primaryCta}>
                Book Site Visit <FiArrowUpRight aria-hidden="true" />
              </Link>
              <Link
                href={`/gallery?project=${project.id}#gallery`}
                className={styles.secondaryCta}
              >
                <FiImage aria-hidden="true" /> View Gallery
              </Link>
            </div>
          </div>

          {project.image && (
            <div className={styles.heroImageWrap}>
              <Image
                src={optimizeSanityImage(project.image, 1200, 82)}
                alt={seo.altText}
                fill
                priority
                sizes="(max-width: 960px) 100vw, 52vw"
                className={styles.heroImage}
                unoptimized
              />
            </div>
          )}
        </header>

        {/* Key Project Specifications */}
        <section aria-label="Project Specifications" className={styles.specsGrid}>
          <div className={styles.specCard}>
            <span className={styles.specLabel}>
              <FiHome aria-hidden="true" /> Configuration
            </span>
            <span className={styles.specValue}>{project.configuration || details.configPill}</span>
          </div>

          <div className={styles.specCard}>
            <span className={styles.specLabel}>
              <FiMaximize2 aria-hidden="true" /> Area Range
            </span>
            <span className={styles.specValue}>{project.sqft || details.sqft}</span>
          </div>

          <div className={styles.specCard}>
            <span className={styles.specLabel}>
              <FiTag aria-hidden="true" /> Indicative Price
            </span>
            <span className={styles.specValue}>{details.displayPrice}</span>
          </div>

          <div className={styles.specCard}>
            <span className={styles.specLabel}>
              <FiShield aria-hidden="true" /> Approvals
            </span>
            <span className={styles.specValue}>{project.approvals || 'Contact for verification'}</span>
          </div>

          <div className={styles.specCard}>
            <span className={styles.specLabel}>
              <FiCalendar aria-hidden="true" /> Possession / Status
            </span>
            <span className={styles.specValue}>{project.possession || project.status || 'On Enquiry'}</span>
          </div>

          <div className={styles.specCard}>
            <span className={styles.specLabel}>
              <FiMapPin aria-hidden="true" /> Key Highlight
            </span>
            <span className={styles.specValue}>{project.highlightFeature || details.highlight}</span>
          </div>
        </section>

        {/* Overview */}
        <section className={styles.section}>
          <h2 className={styles.sectionHeading}>About {project.name}</h2>
          {project.overview && (
            <p className={styles.bodyText}>{project.overview}</p>
          )}
          {project.description && project.description !== project.overview && (
            <p className={styles.bodyText}>{project.description}</p>
          )}
          {project.projectSpecs && (
            <p className={styles.bodyText}>{project.projectSpecs}</p>
          )}
          <p className={styles.disclaimer}>
            Prices, availability, approvals, and handover timelines are indicative and subject to change by the developer. Please confirm current details with Vetical Builds Pvt Ltd before making a booking decision.
          </p>
        </section>

        {/* Amenities */}
        {project.amenities.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionHeading}>Lifestyle Amenities at {project.name}</h2>
            <ul className={styles.amenitiesGrid}>
              {project.amenities.map((amenity, idx) => (
                <li key={`${amenity}-${idx}`} className={styles.amenityItem}>
                  <FiCheckCircle className={styles.amenityIcon} aria-hidden="true" />
                  <span>{amenity}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Floor Plans */}
        {project.floorPlans.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionHeading}>Floor Plans – {project.name}</h2>
            <div className={styles.floorPlanGrid}>
              {project.floorPlans.map((plan, idx) => (
                <div key={`${plan.name || 'plan'}-${idx}`} className={styles.floorPlanCard}>
                  <div className={styles.floorPlanImgWrap}>
                    <Image
                      src={optimizeSanityImage(plan.img, 800, 80)}
                      alt={`${project.name} ${plan.name || `Floor Plan ${idx + 1}`}`}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      style={{ objectFit: 'contain' }}
                      unoptimized
                    />
                  </div>
                  {plan.name && <p className={styles.floorPlanName}>{plan.name}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Gallery Preview */}
        {previewImages.length > 0 && (
          <section className={styles.section}>
            <div className={styles.sectionHeaderRow}>
              <h2 className={styles.sectionHeading} style={{ marginBottom: 0 }}>
                {project.name} Photo Gallery
              </h2>
              <Link
                href={`/gallery?project=${project.id}#gallery`}
                className={styles.inlineLink}
              >
                View all {project.images.length} images{project.video ? ' & walkthrough video' : ''}{' '}
                <FiArrowUpRight aria-hidden="true" />
              </Link>
            </div>
            <div className={styles.galleryGrid}>
              {previewImages.map((imgUrl, idx) => (
                <Link
                  key={`${project.id}-img-${idx}`}
                  href={`/gallery?project=${project.id}#gallery`}
                  className={styles.galleryCard}
                >
                  <Image
                    src={optimizeSanityImage(imgUrl, 800, 78)}
                    alt={`${project.name} in ${seo.displayLocation} — view ${idx + 1}`}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
                    className={styles.galleryImg}
                    unoptimized
                  />
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* FAQs */}
        {seo.faqs.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionHeading}>Frequently Asked Questions – {project.name}</h2>
            <div className={styles.faqList}>
              {seo.faqs.map((faq, idx) => (
                <details key={idx} className={styles.faqItem} open={idx === 0}>
                  <summary className={styles.faqQuestion}>{faq.q}</summary>
                  <p className={styles.faqAnswer}>{faq.a}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <section className={styles.section}>
            <div className={styles.sectionHeaderRow}>
              <h2 className={styles.sectionHeading} style={{ marginBottom: 0 }}>
                Explore Related {seo.categoryLabel} in Bengaluru
              </h2>
              <Link href="/projects" className={styles.inlineLink}>
                Browse all projects <FiArrowUpRight aria-hidden="true" />
              </Link>
            </div>
            <div className={styles.relatedGrid}>
              {relatedProjects.map((rel) => {
                const relDetails = getEnrichedProjectDetails(rel);
                const relSeo = getProjectSeo(rel);
                return (
                  <Link
                    key={rel.id}
                    href={`/projects/${rel.id}`}
                    className={styles.relatedCard}
                  >
                    {rel.image && (
                      <div className={styles.relatedImgWrap}>
                        <Image
                          src={optimizeSanityImage(rel.image, 700, 75)}
                          alt={relSeo.altText}
                          fill
                          loading="lazy"
                          sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
                          style={{ objectFit: 'cover' }}
                          unoptimized
                        />
                      </div>
                    )}
                    <div className={styles.relatedBody}>
                      <h3 className={styles.relatedTitle}>{rel.name}</h3>
                      <p className={styles.relatedMeta}>{relDetails.cleanLocation}</p>
                      <p className={styles.relatedPrice}>{relDetails.displayPrice}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Bottom Conversion Strip */}
        <section className={styles.bottomCta}>
          <div>
            <h2 className={styles.bottomCtaTitle}>Interested in {project.name}?</h2>
            <p className={styles.bottomCtaText}>
              Connect with Vetical Builds Pvt Ltd for verified floor plans, latest cost sheets, and a guided site visit across Bengaluru.
            </p>
          </div>
          <div className={styles.bottomCtaActions}>
            <Link href="/contact" className={styles.goldBtn}>
              Schedule Site Visit <FiArrowUpRight aria-hidden="true" />
            </Link>
            <a href={COMPANY_INFO.telephoneHref} className={styles.whiteOutlineBtn}>
              <FiPhoneCall aria-hidden="true" /> {COMPANY_INFO.telephoneDisplay}
            </a>
          </div>
        </section>
      </div>
    </article>
  );
}
