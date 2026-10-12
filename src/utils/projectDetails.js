// Helper to extract and enrich project details in istaspaces editorial style
export const KNOWN_PROJECT_META = {
  "the-lake-terrace": {
    collection: "SIGNATURE RESIDENCES · NO. 01",
    configPill: "2, 3 BHK & Duplex",
    sqft: "1,280 – 2,450 sqft",
    units: "2 & 3 BHK, Duplex",
    highlight: "Lakefront · Clubhouse",
    displayPrice: "₹1.27 Cr Onwards",
    eoiText: "Refundable EOI ₹50K",
    approvals: "RERA · BDA Approved",
    possession: "Ready to Move",
    statusBadge: "READY TO MOVE",
    monogram: "TLT"
  },
  "habulus-tranquil": {
    collection: "THE LUXURY COLLECTION · NO. 02",
    configPill: "2 & 3 BHK Luxury",
    sqft: "1,140 – 1,680 sqft",
    units: "2 & 3 BHK",
    highlight: "20,000 Sqft Clubhouse",
    displayPrice: "₹1.20 Cr Onwards",
    eoiText: "Refundable EOI ₹50K",
    approvals: "RERA · BDA Approved",
    possession: "Handover Mid 2028",
    statusBadge: "NEARING COMPLETION",
    monogram: "HT"
  },
  "mahindra-arto-helix": {
    collection: "THE HIGH-RISE SUITES · NO. 03",
    configPill: "3 BHK Luxury",
    sqft: "1,450 – 1,920 sqft",
    units: "3 BHK Suites",
    highlight: "Biophilic Design · Neo-Town",
    displayPrice: "₹1.60 Cr Onwards",
    eoiText: "Refundable EOI ₹50K",
    approvals: "RERA · BMRDA Approved",
    possession: "Handover Dec 2027",
    statusBadge: "UNDER CONSTRUCTION",
    monogram: "MAH"
  },
  "abhee-celestial-city": {
    collection: "SIGNATURE TOWERS · NO. 04",
    configPill: "2 & 3 BHK High-Rise",
    sqft: "1,250 – 1,890 sqft",
    units: "2 & 3 BHK",
    highlight: "Next to Greenwood High",
    displayPrice: "₹1.29 Cr Onwards",
    eoiText: "Refundable EOI ₹50K",
    approvals: "RERA · BDA · SBI",
    possession: "Handover June 2029",
    statusBadge: "NOW SELLING",
    monogram: "ACC"
  },
  "plots-near-electronic-city-phase-1": {
    collection: "PLOTTED ENCLAVE · NO. 05",
    configPill: "Villa Plots",
    sqft: "1,200 – 2,400 sqft",
    units: "Plots & Sites",
    highlight: "Gated Enclave · A-Khata",
    displayPrice: "₹8,500 / sq.ft",
    eoiText: "Direct Builder Pricing",
    approvals: "RERA · BMRDA · A-Khata",
    possession: "Immediate Registration",
    statusBadge: "READY FOR REGISTRATION",
    monogram: "EC"
  },
  "urbanize-villa-bellissimo": {
    collection: "THE VILLA COLLECTION · NO. 06",
    configPill: "4 & 5 BHK Villa",
    sqft: "2,850 – 3,920 sqft",
    units: "4 & 5 BHK Villa",
    highlight: "3 Acres · Private Gardens",
    displayPrice: "₹4.20 Cr Onwards",
    eoiText: "Refundable EOI ₹1 Lakh",
    approvals: "RERA · BMRDA Approved",
    possession: "Handover Early 2029",
    statusBadge: "NOW SELLING",
    monogram: "UVB"
  }
};

export function getEnrichedProjectDetails(project, index = 0) {
  const slug = project?.id || "";
  const known = KNOWN_PROJECT_META[slug] || {};
  const numStr = String(index + 1).padStart(2, '0');

  // Subtitle / Collection
  const collection = project.subTitle || known.collection || `SIGNATURE COLLECTION · NO. ${numStr}`;

  // Config Pill on bottom left of image
  const configPill = project.configuration || known.configPill || (
    project.type ? (project.type.toLowerCase().includes('villa') ? 'Luxury Villa' : 
                    project.type.toLowerCase().includes('plot') ? 'Villa Plots' : '2 & 3 BHK') : 'Luxury Residences'
  );

  // Sqft
  const sqft = project.sqft || known.sqft || "1,250 – 2,400 sqft";

  // Units
  const units = known.units || project.type || "2, 3 & 4 BHK";

  // Highlight
  const highlight = project.highlightFeature || known.highlight || "Gated Community · Amenities";

  // Price formatting
  let displayPrice = project.price;
  if (!displayPrice || displayPrice.trim() === "") {
    displayPrice = known.displayPrice || "On Enquiry";
  } else if (displayPrice.includes(",")) {
    // For multiline/multi-unit prices, show the elegant starting price
    displayPrice = known.displayPrice || "From ₹1.20 Cr*";
  } else if (known.displayPrice && displayPrice.includes("Cr") && !displayPrice.includes("Onwards")) {
    displayPrice = `${displayPrice} Onwards`;
  }

  // EOI Text
  const eoiText = project.eoiText || known.eoiText || "Refundable EOI ₹50K";

  // Approvals (direct from Sanity backend)
  const approvals = (project.approvals && project.approvals.trim())
    ? project.approvals.trim()
    : (known.approvals || "RERA Approved");

  // Possession / Handover (direct from Sanity backend)
  let possession = (project.possession && project.possession.trim())
    ? project.possession.trim()
    : known.possession;
  if (!possession) {
    const rawStatus = (project.status || "").toLowerCase();
    if (rawStatus.includes("ready")) possession = "Ready to Move";
    else if (rawStatus.includes("2028")) possession = "Handover Mid 2028";
    else if (rawStatus.includes("2029")) possession = "Handover Early 2029";
    else if (rawStatus.includes("2027")) possession = "Handover Dec 2027";
    else possession = "Handover on Request";
  }

  // Status Badge (direct from Sanity backend)
  let statusBadge = "";
  if (project.status && project.status.trim()) {
    const raw = project.status.trim().toUpperCase();
    if (raw.includes("READY")) statusBadge = "READY TO MOVE";
    else if (raw.includes("BY 2028") || raw.includes("NEARING")) statusBadge = "NEARING COMPLETION";
    else if (raw.includes("BY 2029") || raw.includes("NOW SELLING")) statusBadge = "NOW SELLING";
    else if (raw.includes("BUILD") || raw.includes("UNDER CONSTRUCTION")) statusBadge = "UNDER CONSTRUCTION";
    else if (raw.includes("POSITION") || raw.includes("REGISTRATION")) statusBadge = "READY FOR REGISTRATION";
    else statusBadge = raw;
  } else {
    statusBadge = known.statusBadge || "NOW SELLING";
  }

  // Monogram / Logo badge
  const monogram = known.monogram || (
    project.name ? project.name.split(" ").map(w => w[0]).filter(Boolean).slice(0, 3).join("").toUpperCase() : "VB"
  );

  // Clean Location with dot separator
  let cleanLocation = project.location || "Bangalore";
  if (cleanLocation.includes(",")) {
    const parts = cleanLocation.split(",").map(s => s.trim()).filter(Boolean);
    if (parts.length >= 2) {
      cleanLocation = `${parts[0]} · ${parts[1]}`;
    }
  }

  return {
    collection,
    configPill,
    sqft,
    units,
    highlight,
    displayPrice,
    eoiText,
    approvals,
    possession,
    statusBadge,
    monogram,
    cleanLocation
  };
}
