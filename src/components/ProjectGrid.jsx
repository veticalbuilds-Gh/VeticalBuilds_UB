"use client";
import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  FiSearch, 
  FiMapPin, 
  FiX, 
  FiArrowUpRight, 
  FiMaximize2, 
  FiHome, 
  FiCheck, 
  FiCalendar, 
  FiDownload, 
  FiLayers 
} from 'react-icons/fi';
import MobileProjectCarousel from './MobileProjectCarousel';
import { getEnrichedProjectDetails } from '@/utils/projectDetails';
import { optimizeSanityImage } from '@/lib/seo';
import styles from './ProjectGrid.module.css';

const FILTER_TABS = [
  { label: "All", value: "All" },
  { label: "Apartments", value: "Apartments" },
  { label: "Villas", value: "Villas" },
  { label: "Plots", value: "Plots" },
  { label: "Ready to Move", value: "Ready to Move" },
  { label: "Under Construction", value: "Under Construction" }
];

const matchesFilterTab = (project, tab) => {
  if (tab === "All") return true;
  const name = (project.name || "").toLowerCase();
  const type = (project.type || "").toLowerCase();
  const status = (project.status || "").toLowerCase();

  if (tab === "Apartments") {
    return type.includes("apartment") || type.includes("flat") || type.includes("bhk") || 
           name.includes("lake terrace") || name.includes("abhee") || name.includes("mahindra") || name.includes("habulus");
  }
  if (tab === "Villas") {
    return type.includes("villa") || name.includes("villa");
  }
  if (tab === "Plots") {
    return type.includes("plot") || type.includes("land") || type.includes("site") || name.includes("plot");
  }
  if (tab === "Ready to Move") {
    return status.includes("ready");
  }
  if (tab === "Under Construction") {
    return status.includes("build") || status.includes("2027") || status.includes("2028") || 
           status.includes("2029") || status.includes("upcoming") || status.includes("construction");
  }
  return true;
};

export default function ProjectGrid({ projects = [], headingLevel = 'h1' }) {
  const Heading = headingLevel;

  const [activeTab, setActiveTab] = useState("All");
  const [sortBy, setSortBy] = useState("Default");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(9);

  const tabCounts = useMemo(() => {
    const counts = {};
    FILTER_TABS.forEach(tab => {
      counts[tab.value] = projects.filter(p => matchesFilterTab(p, tab.value)).length;
    });
    return counts;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    let result = projects.filter(project => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q || 
        project.name?.toLowerCase().includes(q) || 
        project.location?.toLowerCase().includes(q) ||
        project.type?.toLowerCase().includes(q);

      const matchesTab = matchesFilterTab(project, activeTab);

      return matchesSearch && matchesTab;
    });

    if (sortBy === "Alphabetical (A-Z)") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "Alphabetical (Z-A)") {
      result.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === "Oldest First") {
      result = [...result].reverse();
    }

    return result;
  }, [projects, searchQuery, activeTab, sortBy]);

  const displayedProjects = useMemo(() => filteredProjects.slice(0, visibleCount), [filteredProjects, visibleCount]);

  const clearFilters = () => {
    setActiveTab("All");
    setSortBy("Default");
    setSearchQuery("");
    setVisibleCount(9);
  };

  const loadMore = () => {
    setVisibleCount(prev => prev + 9);
  };

  return (
    <section className={styles.projectSection}>
      <div className={styles.container}>
        {/* Editorial Section Header */}
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7 }}
        >
          <div className={styles.eyebrowWrapper}>
            <span className={styles.eyebrowDash}>—</span>
            <span className={styles.eyebrowText}>BROWSE ALL PROJECTS</span>
            <span className={styles.eyebrowDash}>—</span>
          </div>

          <Heading className={styles.sectionTitle}>
            Find the one <span className={styles.italicSerif}>that's yours.</span>
          </Heading>

          <p className={styles.sectionSubtitle}>
            Villas, plotted communities, boutique apartments — filter by what you're looking for.
          </p>
        </motion.div>

        {/* Filter Toolbar with Horizontal Pills */}
        <div className={styles.toolbarWrapper}>
          <div className={styles.pillsRow} role="tablist" aria-label="Project Categories">
            {FILTER_TABS.map(tab => {
              const count = tabCounts[tab.value] || 0;
              const isActive = activeTab === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`${styles.pillTab} ${isActive ? styles.activePill : ''}`}
                  onClick={() => { setActiveTab(tab.value); setVisibleCount(9); }}
                >
                  <span>{tab.label}</span>
                  {tab.value !== "All" && count > 0 && (
                    <span className={styles.pillCount}>{count}</span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Search & Sort Controls */}
          <div className={styles.controlsRow}>
            <div className={styles.searchWrapper}>
              <FiSearch className={styles.searchIcon} />
              <input 
                type="text" 
                placeholder="Search by name or location..." 
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setVisibleCount(9); }}
                className={styles.searchInput}
              />
              {searchQuery && (
                <button 
                  className={styles.clearSearchBtn}
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear Search"
                >
                  <FiX size={14} />
                </button>
              )}
            </div>

            <div className={styles.sortWrapper}>
              <select 
                value={sortBy} 
                onChange={(e) => { setSortBy(e.target.value); setVisibleCount(9); }} 
                className={styles.sortDropdown}
                aria-label="Sort projects"
              >
                <option value="Default">Sort: Featured</option>
                <option value="Alphabetical (A-Z)">Alphabetical (A-Z)</option>
                <option value="Alphabetical (Z-A)">Alphabetical (Z-A)</option>
                <option value="Oldest First">Oldest First</option>
              </select>
            </div>

            {(activeTab !== "All" || searchQuery !== "" || sortBy !== "Default") && (
              <button className={styles.clearFiltersBtn} onClick={clearFilters} aria-label="Reset Filters">
                <FiX /> Reset
              </button>
            )}
          </div>
        </div>

        {/* Desktop Projects Grid */}
        {filteredProjects.length > 0 ? (
          <motion.div
            className={styles.grid}
            initial="hidden"
            animate="visible"
            key={`${activeTab}-${sortBy}-${searchQuery}`}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
            }}
          >
            {displayedProjects.map((project, idx) => {
              const details = getEnrichedProjectDetails(project, idx);
              const isAmber = details.statusBadge.includes('SELLING') || details.statusBadge.includes('REGISTRATION');

              return (
                <motion.div
                  key={project.id}
                  className={styles.card}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.45 } }
                  }}
                  whileHover="hover"
                >
                  {/* Top Image Area */}
                  <div className={styles.imageContainer}>
                    <motion.img
                      src={optimizeSanityImage(project.image, 760, 78)}
                      alt={`${project.name} ${details.configPill} in ${details.cleanLocation} — Vetical Builds`}
                      loading="lazy"
                      className={styles.image}
                      variants={{
                        hover: { scale: 1.05 }
                      }}
                      transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
                    />

                    {/* Status Badge (Top-Left) */}
                    <div className={`${styles.statusBadge} ${isAmber ? styles.statusBadgeAmber : styles.statusBadgeGreen}`}>
                      <span className={styles.statusDot}>●</span>
                      <span>{details.statusBadge}</span>
                    </div>

                    {/* Circular Monogram Brand Seal (Top-Right) */}
                    <div className={styles.brandSeal} title="Vetical Builds Signature Enclave">
                      <span>{details.monogram}</span>
                    </div>

                    {/* Configuration Pill (Bottom-Left) */}
                    <div className={styles.configPill}>
                      {details.configPill}
                    </div>

                    <div className={styles.imageOverlay} />
                  </div>

                  {/* Card Content Area (Centered Editorial Layout) */}
                  <div className={styles.cardContent}>
                    {/* Collection Eyebrow */}
                    <div className={styles.collectionSubtitle}>
                      <span className={styles.subRule}>—</span>
                      <span className={styles.subText}>{details.collection}</span>
                      <span className={styles.subRule}>—</span>
                    </div>

                    {/* Project Title */}
                    <h3 className={styles.projectName}>
                      <Link href={`/projects/${project.id}`}>
                        {project.name}
                      </Link>
                    </h3>

                    {/* Location Pin */}
                    <p className={styles.projectLocation}>
                      <FiMapPin className={styles.locationPin} />
                      <span>{details.cleanLocation}</span>
                    </p>

                    {/* Specifications Ribbon (3 Items with Icons) */}
                    <div className={styles.specsRibbon}>
                      <div className={styles.specItem} title="Built-up Area">
                        <FiMaximize2 className={styles.specIcon} />
                        <span>{details.sqft}</span>
                      </div>
                      <div className={styles.specDivider} />
                      <div className={styles.specItem} title="Unit Configuration">
                        <FiHome className={styles.specIcon} />
                        <span>{details.units}</span>
                      </div>
                      <div className={styles.specDivider} />
                      <div className={styles.specItem} title="Key Feature">
                        <FiLayers className={styles.specIcon} />
                        <span className={styles.specHighlight}>{details.highlight}</span>
                      </div>
                    </div>

                    {/* Pricing & CTA Section */}
                    <div className={styles.pricingAndCta}>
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
                          aria-label={`View details for ${project.name}`}
                        >
                          <span>Explore</span>
                          <FiArrowUpRight className={styles.exploreArrow} />
                        </Link>
                      </div>
                    </div>

                    {/* Footer Trust & Timeline Badges */}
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
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          <div className={styles.emptyState}>
            <FiSearch size={44} className={styles.emptyIcon} />
            <h3>No matching projects found</h3>
            <p>Try resetting your category tab or clearing the search keyword.</p>
            <button className={styles.clearBtnLarge} onClick={clearFilters}>
              Reset All Filters
            </button>
          </div>
        )}

        {/* Load More Pagination */}
        {filteredProjects.length > displayedProjects.length && (
          <div className={styles.paginationSection}>
            <p className={styles.showingText}>
              Showing {displayedProjects.length} of {filteredProjects.length} projects
            </p>
            <button className={styles.loadMoreBtn} onClick={loadMore}>
              Load More Projects
            </button>
          </div>
        )}

        {/* Mobile Project Carousel */}
        <MobileProjectCarousel projects={displayedProjects} />
      </div>
    </section>
  );
}
