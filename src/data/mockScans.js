/**
 * SAHI LABEL - Legal Metrology Compliance Scanner
 * SIH 2026 Problem Statement: 26034
 * Module 4: Officer Dashboard & Repository
 * Lead: Chitranshi
 *
 * Realistic mock dataset representing scanned packaged commodities
 * evaluated under Legal Metrology (Packaged Commodities) Rules, 2011.
 */

export const MOCK_SCANS = [
  {
    id: "SL-2026-0001",
    productName: "Namkeen Mix Crunchy Delight",
    category: "Snacks & Savouries",
    manufacturer: "ABC Foods Pvt. Ltd.",
    packSize: "200 g",
    timestamp: "2026-09-04T10:45:00Z",
    overallStatus: "Non-Compliant",
    passedChecks: 4,
    failedChecks: 1,
    warningChecks: 1,
    location: "City Centre Mall, Sector 29, Gurugram, HR",
    officerName: "Insp. Chitranshi (Badge #LM-408)",
    verifiedByOfficer: false,
    officerNotes: "Physical packaging sample seized for record. Month and year of packing missing completely from label.",
    checks: [
      {
        ruleId: "LM01",
        ruleName: "Manufacturer Name & Address",
        legalRef: "Rule 6(1)(a) - Legal Metrology (Packaged Commodities) Rules, 2011",
        status: "PASSED",
        extractedValue: "ABC Foods Pvt. Ltd., Plot 14, Phase-II, Udyog Vihar, Gurugram - 122016",
        prescribedRequirement: "Complete corporate name and physical postal address with valid PIN code",
        remarks: "Valid corporate entity and postal PIN code detected on back panel.",
        confidence: 0.98
      },
      {
        ruleId: "LM02",
        ruleName: "Net Quantity Declaration",
        legalRef: "Rule 6(1)(e) & Rule 12 - Standard Units of Measurement",
        status: "PASSED",
        extractedValue: "200 g",
        prescribedRequirement: "Accurate declaration in standard SI metric unit (g/kg/ml/l)",
        remarks: "Net weight in standard grams with clear spacing from numeral.",
        confidence: 0.99
      },
      {
        ruleId: "LM03",
        ruleName: "Maximum Retail Price (MRP)",
        legalRef: "Rule 6(1)(f) - Retail Sale Price Declaration",
        status: "PASSED",
        extractedValue: "MRP ₹ 45.00 (Incl. of all taxes)",
        prescribedRequirement: "Rupee symbol/abbreviation and mandatory 'inclusive of all taxes'",
        remarks: "Standard currency symbol and tax-inclusive clause present.",
        confidence: 0.97
      },
      {
        ruleId: "LM04",
        ruleName: "Month & Year of Packing / Mfg",
        legalRef: "Rule 6(1)(d) - Date of Packing or Manufacture",
        status: "FAILED",
        extractedValue: "Not Found",
        prescribedRequirement: "Mandatory declaration of month and year of packaging on display panel",
        remarks: "No manufacturing or packaging timestamp detected anywhere on packet.",
        confidence: 0.94
      },
      {
        ruleId: "LM05",
        ruleName: "Consumer Care & Redressal Info",
        legalRef: "Rule 6(1)(m) - Customer Redressal Mechanism",
        status: "PASSED",
        extractedValue: "Customer Support: 1800-200-1122, care@abcfoods.com",
        prescribedRequirement: "Name, telephone number, and email of grievance officer/department",
        remarks: "Toll-free customer helpline and active support email detected.",
        confidence: 0.95
      },
      {
        ruleId: "LM06",
        ruleName: "Minimum Font Height & Proportions",
        legalRef: "Rule 9, First Schedule Table I - Font Size by Pack Area",
        status: "WARNING",
        extractedValue: "0.9 mm (Measured via coin scale)",
        prescribedRequirement: "Minimum font height >= 2.0 mm for pack net quantity 200g - 500g",
        remarks: "Measured numeral height 0.9 mm is noticeably below statutory 2.0 mm limit.",
        confidence: 0.91
      }
    ]
  },
  {
    id: "SL-2026-0002",
    productName: "Sharbati Whole Wheat Atta",
    category: "Staples & Grains",
    manufacturer: "Kisan Agro Foods Co.",
    packSize: "5 kg",
    timestamp: "2026-09-04T09:15:00Z",
    overallStatus: "Compliant",
    passedChecks: 6,
    failedChecks: 0,
    warningChecks: 0,
    location: "Reliance Fresh, Sector 15, Noida, UP",
    officerName: "Insp. Chitranshi (Badge #LM-408)",
    verifiedByOfficer: true,
    officerNotes: "Fully compliant with 2011 Rules. High print quality and clear principal display panel.",
    checks: [
      {
        ruleId: "LM01",
        ruleName: "Manufacturer Name & Address",
        legalRef: "Rule 6(1)(a) - Legal Metrology Rules, 2011",
        status: "PASSED",
        extractedValue: "Kisan Agro Foods Co., G-22, Mandi Complex, Hapur, UP - 245101",
        prescribedRequirement: "Full manufacturer/packer identity with PIN code",
        remarks: "Complete address and registered license details printed clearly.",
        confidence: 0.99
      },
      {
        ruleId: "LM02",
        ruleName: "Net Quantity Declaration",
        legalRef: "Rule 6(1)(e) - Net Quantity",
        status: "PASSED",
        extractedValue: "5 kg",
        prescribedRequirement: "Metric unit symbol in standard font",
        remarks: "Net weight 5 kg properly centered in lower 30% of display panel.",
        confidence: 0.99
      },
      {
        ruleId: "LM03",
        ruleName: "Maximum Retail Price (MRP)",
        legalRef: "Rule 6(1)(f) - Maximum Retail Price",
        status: "PASSED",
        extractedValue: "MRP ₹ 240.00 (Incl. of all taxes)",
        prescribedRequirement: "Price with statutory tax phrase",
        remarks: "Conforms to price declaration standards.",
        confidence: 0.98
      },
      {
        ruleId: "LM04",
        ruleName: "Month & Year of Packing / Mfg",
        legalRef: "Rule 6(1)(d) - Packing Date",
        status: "PASSED",
        extractedValue: "PKD: 08/2026",
        prescribedRequirement: "Month and year of manufacture or packing",
        remarks: "Date stamp clearly legible in black ink.",
        confidence: 0.96
      },
      {
        ruleId: "LM05",
        ruleName: "Consumer Care & Redressal Info",
        legalRef: "Rule 6(1)(m) - Grievance Details",
        status: "PASSED",
        extractedValue: "Manager - Consumer Services, Phone: 011-23456789, email: help@kisanagro.in",
        prescribedRequirement: "Designated person/department contact coordinates",
        remarks: "Complete redressal cell details present.",
        confidence: 0.97
      },
      {
        ruleId: "LM06",
        ruleName: "Minimum Font Height & Proportions",
        legalRef: "Rule 9, First Schedule Table I - Font Dimensions",
        status: "PASSED",
        extractedValue: "4.2 mm (Measured)",
        prescribedRequirement: "Minimum 4.0 mm required for packs above 1 kg",
        remarks: "Complies with minimum typography area ratio.",
        confidence: 0.94
      }
    ]
  },
  {
    id: "SL-2026-0003",
    productName: "Premium California Roasted Almonds",
    category: "Dry Fruits & Nuts",
    manufacturer: "NutriDry India Organics",
    packSize: "100 g",
    timestamp: "2026-09-03T16:30:00Z",
    overallStatus: "Needs Review",
    passedChecks: 4,
    failedChecks: 0,
    warningChecks: 2,
    location: "Metro Wholesale Cash & Carry, Ghaziabad",
    officerName: "Insp. Chitranshi (Badge #LM-408)",
    verifiedByOfficer: false,
    officerNotes: "MRP missing explicit 'Incl. of all taxes' text. Country of Origin declaration needs secondary check.",
    checks: [
      {
        ruleId: "LM01",
        ruleName: "Manufacturer Name & Address",
        legalRef: "Rule 6(1)(a) - Legal Metrology Rules, 2011",
        status: "PASSED",
        extractedValue: "Packed by NutriDry India Organics, Shed 9, Kheda Estate, Pune - 411038",
        prescribedRequirement: "Name and address of packer/importer",
        remarks: "Address verified with postal directory.",
        confidence: 0.96
      },
      {
        ruleId: "LM02",
        ruleName: "Net Quantity Declaration",
        legalRef: "Rule 6(1)(e) - Net Quantity",
        status: "PASSED",
        extractedValue: "100 g",
        prescribedRequirement: "Clear metric unit declaration",
        remarks: "Valid metric declaration.",
        confidence: 0.98
      },
      {
        ruleId: "LM03",
        ruleName: "Maximum Retail Price (MRP)",
        legalRef: "Rule 6(1)(f) - Maximum Retail Price",
        status: "WARNING",
        extractedValue: "MRP ₹ 135/- (Taxes extra? / Smudged)",
        prescribedRequirement: "Mandatory 'inclusive of all taxes' explicitly printed",
        remarks: "Mandatory tax declaration ambiguous; partially obscured.",
        confidence: 0.82
      },
      {
        ruleId: "LM04",
        ruleName: "Month & Year of Packing / Mfg",
        legalRef: "Rule 6(1)(d) - Packing Date",
        status: "PASSED",
        extractedValue: "07/2026",
        prescribedRequirement: "Month and year of packaging",
        remarks: "Valid packaging date detected.",
        confidence: 0.95
      },
      {
        ruleId: "LM05",
        ruleName: "Consumer Care & Redressal Info",
        legalRef: "Rule 6(1)(m) - Consumer Care",
        status: "WARNING",
        extractedValue: "feedback@nutridry.org (Telephone missing)",
        prescribedRequirement: "Both telephone number and postal/email coordinates required",
        remarks: "No telephone helpline provided; only email is printed.",
        confidence: 0.93
      },
      {
        ruleId: "LM06",
        ruleName: "Minimum Font Height & Proportions",
        legalRef: "Rule 9, First Schedule Table I - Font Size",
        status: "PASSED",
        extractedValue: "1.8 mm (Measured)",
        prescribedRequirement: "Minimum 1.5 mm required for 100g pack size",
        remarks: "Exceeds minimum font height requirement.",
        confidence: 0.92
      }
    ]
  },
  {
    id: "SL-2026-0004",
    productName: "Traditional Indian Masala Chai",
    category: "Beverages",
    manufacturer: "Heritage Tea Estates Ltd.",
    packSize: "250 g",
    timestamp: "2026-09-03T14:10:00Z",
    overallStatus: "Non-Compliant",
    passedChecks: 3,
    failedChecks: 2,
    warningChecks: 1,
    location: "Kirana Mandi, Old Delhi",
    officerName: "Insp. Chitranshi (Badge #LM-408)",
    verifiedByOfficer: false,
    officerNotes: "Incomplete manufacturer address lacking district/PIN code. Font size on MRP numeral is undersized.",
    checks: [
      {
        ruleId: "LM01",
        ruleName: "Manufacturer Name & Address",
        legalRef: "Rule 6(1)(a) - Legal Metrology Rules, 2011",
        status: "FAILED",
        extractedValue: "Heritage Tea Estates Ltd., Assam (No PIN / No street)",
        prescribedRequirement: "Complete address enabling consumer to contact manufacturer",
        remarks: "Incomplete address. Lacks mandatory street, post office, and PIN code.",
        confidence: 0.97
      },
      {
        ruleId: "LM02",
        ruleName: "Net Quantity Declaration",
        legalRef: "Rule 6(1)(e) - Net Quantity",
        status: "PASSED",
        extractedValue: "250 g",
        prescribedRequirement: "SI metric quantity declaration",
        remarks: "Valid quantity format.",
        confidence: 0.99
      },
      {
        ruleId: "LM03",
        ruleName: "Maximum Retail Price (MRP)",
        legalRef: "Rule 6(1)(f) - Maximum Retail Price",
        status: "PASSED",
        extractedValue: "MRP ₹ 95.00 (Incl. of all taxes)",
        prescribedRequirement: "Statutory MRP format",
        remarks: "Valid price declaration.",
        confidence: 0.96
      },
      {
        ruleId: "LM04",
        ruleName: "Month & Year of Packing / Mfg",
        legalRef: "Rule 6(1)(d) - Packing Date",
        status: "PASSED",
        extractedValue: "Mfg Date: 06/2026",
        prescribedRequirement: "Date of packaging or production",
        remarks: "Clear manufacturing date stamp.",
        confidence: 0.94
      },
      {
        ruleId: "LM05",
        ruleName: "Consumer Care & Redressal Info",
        legalRef: "Rule 6(1)(m) - Consumer Redressal",
        status: "WARNING",
        extractedValue: "Call: 9876543210 (Personal mobile number detected)",
        prescribedRequirement: "Formal consumer care contact with address/email",
        remarks: "Non-standard personal contact number printed without official grievance desk address.",
        confidence: 0.88
      },
      {
        ruleId: "LM06",
        ruleName: "Minimum Font Height & Proportions",
        legalRef: "Rule 9, First Schedule Table I - Font Dimensions",
        status: "FAILED",
        extractedValue: "1.1 mm (Measured)",
        prescribedRequirement: "Minimum 2.0 mm required for 250 g net weight",
        remarks: "Font height of net content declaration falls short by 0.9 mm.",
        confidence: 0.93
      }
    ]
  },
  {
    id: "SL-2026-0005",
    productName: "Ultra Active Detergent Powder",
    category: "Household & Cleaning",
    manufacturer: "Apex Clean Chemicals Corp.",
    packSize: "1 kg",
    timestamp: "2026-09-02T11:20:00Z",
    overallStatus: "Non-Compliant",
    passedChecks: 3,
    failedChecks: 2,
    warningChecks: 1,
    location: "D-Mart, Raj Nagar Extension, Ghaziabad",
    officerName: "Insp. Chitranshi (Badge #LM-408)",
    verifiedByOfficer: false,
    officerNotes: "Consumer care details completely omitted. Font height below statutory table requirements.",
    checks: [
      {
        ruleId: "LM01",
        ruleName: "Manufacturer Name & Address",
        legalRef: "Rule 6(1)(a) - Legal Metrology Rules, 2011",
        status: "PASSED",
        extractedValue: "Apex Clean Chemicals Corp., Survey 54, Vapi, Gujarat - 396195",
        prescribedRequirement: "Full corporate address and PIN code",
        remarks: "Complete registered address detected.",
        confidence: 0.97
      },
      {
        ruleId: "LM02",
        ruleName: "Net Quantity Declaration",
        legalRef: "Rule 6(1)(e) - Net Quantity",
        status: "PASSED",
        extractedValue: "1 kg",
        prescribedRequirement: "Standard SI quantity unit",
        remarks: "Standard weight declaration.",
        confidence: 0.99
      },
      {
        ruleId: "LM03",
        ruleName: "Maximum Retail Price (MRP)",
        legalRef: "Rule 6(1)(f) - Maximum Retail Price",
        status: "WARNING",
        extractedValue: "MRP ₹ 110 (Taxes clause illegible)",
        prescribedRequirement: "Price in INR with tax inclusive declaration",
        remarks: "Inclusive of taxes text is clipped at pouch border seam.",
        confidence: 0.85
      },
      {
        ruleId: "LM04",
        ruleName: "Month & Year of Packing / Mfg",
        legalRef: "Rule 6(1)(d) - Packing Date",
        status: "PASSED",
        extractedValue: "Batch 44B - 08/2026",
        prescribedRequirement: "Packaging month/year",
        remarks: "Batch number and packing date found.",
        confidence: 0.95
      },
      {
        ruleId: "LM05",
        ruleName: "Consumer Care & Redressal Info",
        legalRef: "Rule 6(1)(m) - Customer Redressal",
        status: "FAILED",
        extractedValue: "Not Found",
        prescribedRequirement: "Mandatory telephone & email for consumer redressal",
        remarks: "No consumer care helpline or email on entire pouch.",
        confidence: 0.98
      },
      {
        ruleId: "LM06",
        ruleName: "Minimum Font Height & Proportions",
        legalRef: "Rule 9, First Schedule Table I - Font Size",
        status: "FAILED",
        extractedValue: "1.4 mm (Measured)",
        prescribedRequirement: "Minimum 4.0 mm required for 1 kg commodity package",
        remarks: "Severe font violation: 1.4 mm vs statutory minimum 4.0 mm.",
        confidence: 0.94
      }
    ]
  },
  {
    id: "SL-2026-0006",
    productName: "Pure Desi Cow Ghee (Bilona Method)",
    category: "Dairy & Fats",
    manufacturer: "Vedic Vrindavan Dairy Ltd.",
    packSize: "500 ml",
    timestamp: "2026-09-02T15:00:00Z",
    overallStatus: "Compliant",
    passedChecks: 6,
    failedChecks: 0,
    warningChecks: 0,
    location: "Organic India Pavilion, Pragati Maidan, New Delhi",
    officerName: "Insp. Chitranshi (Badge #LM-408)",
    verifiedByOfficer: true,
    officerNotes: "Flawless packaging. Unit sale price also voluntarily mentioned as per newest amendments.",
    checks: [
      {
        ruleId: "LM01",
        ruleName: "Manufacturer Name & Address",
        legalRef: "Rule 6(1)(a) - Legal Metrology Rules, 2011",
        status: "PASSED",
        extractedValue: "Vedic Vrindavan Dairy Ltd., Khasra 102, Mathura Road, Vrindavan, UP - 281121",
        prescribedRequirement: "Full manufacturer details with PIN",
        remarks: "Verified against registered dairy records.",
        confidence: 0.99
      },
      {
        ruleId: "LM02",
        ruleName: "Net Quantity Declaration",
        legalRef: "Rule 6(1)(e) - Net Quantity (Volume)",
        status: "PASSED",
        extractedValue: "500 ml",
        prescribedRequirement: "SI volume measurement",
        remarks: "Accurate ml declaration prominently displayed.",
        confidence: 0.99
      },
      {
        ruleId: "LM03",
        ruleName: "Maximum Retail Price (MRP)",
        legalRef: "Rule 6(1)(f) - Maximum Retail Price",
        status: "PASSED",
        extractedValue: "MRP ₹ 480.00 (Incl. of all taxes) [₹ 0.96 / ml]",
        prescribedRequirement: "MRP in INR with tax inclusive notice & unit sale price",
        remarks: "Complies with both MRP and Unit Sale Price norms.",
        confidence: 0.98
      },
      {
        ruleId: "LM04",
        ruleName: "Month & Year of Packing / Mfg",
        legalRef: "Rule 6(1)(d) - Packing Date",
        status: "PASSED",
        extractedValue: "Packed: 08/2026",
        prescribedRequirement: "Month and year of manufacture/packaging",
        remarks: "Clearly embossed on jar lid and side label.",
        confidence: 0.97
      },
      {
        ruleId: "LM05",
        ruleName: "Consumer Care & Redressal Info",
        legalRef: "Rule 6(1)(m) - Redressal Mechanism",
        status: "PASSED",
        extractedValue: "Toll-Free: 1800-419-8800 | care@vedicvrindavan.com",
        prescribedRequirement: "Active consumer support line and email",
        remarks: "24x7 customer care and grievance cell details provided.",
        confidence: 0.98
      },
      {
        ruleId: "LM06",
        ruleName: "Minimum Font Height & Proportions",
        legalRef: "Rule 9, First Schedule Table I - Font Dimensions",
        status: "PASSED",
        extractedValue: "2.8 mm (Measured)",
        prescribedRequirement: "Minimum 2.0 mm required for 500 ml glass jar",
        remarks: "Satisfies statutory height threshold.",
        confidence: 0.95
      }
    ]
  },
  {
    id: "SL-2026-0007",
    productName: "Choco Crunch Cookies",
    category: "Confectionery & Bakery",
    manufacturer: "Britannia Treats Division",
    packSize: "120 g",
    timestamp: "2026-09-01T09:40:00Z",
    overallStatus: "Needs Review",
    passedChecks: 5,
    failedChecks: 0,
    warningChecks: 1,
    location: "Modern Bazaar, Vasant Vihar, New Delhi",
    officerName: "Insp. Chitranshi (Badge #LM-408)",
    verifiedByOfficer: false,
    officerNotes: "Net quantity declared as '120 GM' (capitalized non-SI symbol) instead of standard '120 g'. Minor technical flaw.",
    checks: [
      {
        ruleId: "LM01",
        ruleName: "Manufacturer Name & Address",
        legalRef: "Rule 6(1)(a) - Legal Metrology Rules, 2011",
        status: "PASSED",
        extractedValue: "Britannia Industries Ltd., 5/1A Hungerford Street, Kolkata - 700017",
        prescribedRequirement: "Manufacturer identity and headquarters address",
        remarks: "Valid corporate entity address.",
        confidence: 0.98
      },
      {
        ruleId: "LM02",
        ruleName: "Net Quantity Declaration",
        legalRef: "Rule 6(1)(e) & Rule 12 - Standard Units",
        status: "WARNING",
        extractedValue: "120 GM",
        prescribedRequirement: "Mandatory symbol 'g' (lower case); 'GM' or 'Gms' prohibited under Rule 12",
        remarks: "Deprecates standard SI notation. Lowercase 'g' is required under Section 12.",
        confidence: 0.96
      },
      {
        ruleId: "LM03",
        ruleName: "Maximum Retail Price (MRP)",
        legalRef: "Rule 6(1)(f) - Maximum Retail Price",
        status: "PASSED",
        extractedValue: "MRP ₹ 30.00 (Incl. of all taxes)",
        prescribedRequirement: "Statutory MRP declaration",
        remarks: "Fully compliant price statement.",
        confidence: 0.99
      },
      {
        ruleId: "LM04",
        ruleName: "Month & Year of Packing / Mfg",
        legalRef: "Rule 6(1)(d) - Packing Date",
        status: "PASSED",
        extractedValue: "08/2026",
        prescribedRequirement: "Month and year of manufacture",
        remarks: "Legible thermal print on fin seal.",
        confidence: 0.96
      },
      {
        ruleId: "LM05",
        ruleName: "Consumer Care & Redressal Info",
        legalRef: "Rule 6(1)(m) - Customer Care",
        status: "PASSED",
        extractedValue: "Toll-Free 1800-425-4449, feedback@britannia.co.in",
        prescribedRequirement: "Consumer contact channels",
        remarks: "Compliant redressal phone and email.",
        confidence: 0.97
      },
      {
        ruleId: "LM06",
        ruleName: "Minimum Font Height & Proportions",
        legalRef: "Rule 9, First Schedule Table I - Font Size",
        status: "PASSED",
        extractedValue: "1.9 mm (Measured)",
        prescribedRequirement: "Minimum 1.5 mm required for 120 g package",
        remarks: "Font height conforms to Table I specification.",
        confidence: 0.92
      }
    ]
  },
  {
    id: "SL-2026-0008",
    productName: "Crispy Golden Corn Flakes",
    category: "Breakfast Cereals",
    manufacturer: "Morning Sun Cereals India",
    packSize: "400 g",
    timestamp: "2026-08-31T17:15:00Z",
    overallStatus: "Non-Compliant",
    passedChecks: 4,
    failedChecks: 2,
    warningChecks: 0,
    location: "More Supermarket, Noida Sector 62",
    officerName: "Insp. Chitranshi (Badge #LM-408)",
    verifiedByOfficer: false,
    officerNotes: "MRP missing entirely from the carton. Notice issued under Rule 32 of Legal Metrology Act.",
    checks: [
      {
        ruleId: "LM01",
        ruleName: "Manufacturer Name & Address",
        legalRef: "Rule 6(1)(a) - Legal Metrology Rules, 2011",
        status: "PASSED",
        extractedValue: "Morning Sun Cereals India Ltd., Industrial Area Phase 1, Chandigarh - 160002",
        prescribedRequirement: "Manufacturer address with PIN",
        remarks: "Full address present on box base.",
        confidence: 0.98
      },
      {
        ruleId: "LM02",
        ruleName: "Net Quantity Declaration",
        legalRef: "Rule 6(1)(e) - Net Quantity",
        status: "PASSED",
        extractedValue: "400 g",
        prescribedRequirement: "Standard SI unit",
        remarks: "Prominently printed on front panel.",
        confidence: 0.99
      },
      {
        ruleId: "LM03",
        ruleName: "Maximum Retail Price (MRP)",
        legalRef: "Rule 6(1)(f) - Maximum Retail Price",
        status: "FAILED",
        extractedValue: "Not Found (Blank white sticker patch)",
        prescribedRequirement: "Mandatory MRP in Indian Rupees including all taxes",
        remarks: "Blank pricing box; retail price declaration omitted entirely.",
        confidence: 0.97
      },
      {
        ruleId: "LM04",
        ruleName: "Month & Year of Packing / Mfg",
        legalRef: "Rule 6(1)(d) - Packing Date",
        status: "PASSED",
        extractedValue: "MFG: 07/2026",
        prescribedRequirement: "Month & Year of manufacture",
        remarks: "Embossed on top flap.",
        confidence: 0.95
      },
      {
        ruleId: "LM05",
        ruleName: "Consumer Care & Redressal Info",
        legalRef: "Rule 6(1)(m) - Redressal Info",
        status: "PASSED",
        extractedValue: "Call: 0172-2654321, care@morningsun.in",
        prescribedRequirement: "Consumer contact details",
        remarks: "Contact information verified.",
        confidence: 0.96
      },
      {
        ruleId: "LM06",
        ruleName: "Minimum Font Height & Proportions",
        legalRef: "Rule 9, First Schedule Table I - Font Size",
        status: "FAILED",
        extractedValue: "1.2 mm (Measured)",
        prescribedRequirement: "Minimum 2.0 mm required for 400 g net quantity carton",
        remarks: "Numeral height 1.2 mm violates minimum 2.0 mm statutory mandate.",
        confidence: 0.91
      }
    ]
  },
  {
    id: "SL-2026-0009",
    productName: "Pure Natural Mountain Honey",
    category: "Natural Sweeteners",
    manufacturer: "Himalayan Forest Apiaries",
    packSize: "250 g",
    timestamp: "2026-08-30T12:00:00Z",
    overallStatus: "Compliant",
    passedChecks: 6,
    failedChecks: 0,
    warningChecks: 0,
    location: "Khadi Gramodyog Bhawan, Connaught Place, New Delhi",
    officerName: "Insp. Chitranshi (Badge #LM-408)",
    verifiedByOfficer: true,
    officerNotes: "Inspected and verified. All 6 mandatory declarations strictly compliant with Legal Metrology standards.",
    checks: [
      {
        ruleId: "LM01",
        ruleName: "Manufacturer Name & Address",
        legalRef: "Rule 6(1)(a) - Legal Metrology Rules, 2011",
        status: "PASSED",
        extractedValue: "Himalayan Forest Apiaries, Bhowali Road, Nainital, Uttarakhand - 263132",
        prescribedRequirement: "Manufacturer name and address",
        remarks: "Address complete with pin code.",
        confidence: 0.99
      },
      {
        ruleId: "LM02",
        ruleName: "Net Quantity Declaration",
        legalRef: "Rule 6(1)(e) - Net Quantity",
        status: "PASSED",
        extractedValue: "250 g",
        prescribedRequirement: "Metric unit declaration",
        remarks: "Properly styled font in front panel.",
        confidence: 0.99
      },
      {
        ruleId: "LM03",
        ruleName: "Maximum Retail Price (MRP)",
        legalRef: "Rule 6(1)(f) - Maximum Retail Price",
        status: "PASSED",
        extractedValue: "MRP ₹ 185.00 (Incl. of all taxes)",
        prescribedRequirement: "MRP with tax notice",
        remarks: "Fully compliant MRP statement.",
        confidence: 0.98
      },
      {
        ruleId: "LM04",
        ruleName: "Month & Year of Packing / Mfg",
        legalRef: "Rule 6(1)(d) - Packing Date",
        status: "PASSED",
        extractedValue: "Packed: 08/2026",
        prescribedRequirement: "Month & year of packing",
        remarks: "Clear laser batch print.",
        confidence: 0.97
      },
      {
        ruleId: "LM05",
        ruleName: "Consumer Care & Redressal Info",
        legalRef: "Rule 6(1)(m) - Grievance Cell",
        status: "PASSED",
        extractedValue: "Toll Free: 1800-180-2211, care@himalayanforest.in",
        prescribedRequirement: "Customer redressal mechanism",
        remarks: "Complete contact info on side label.",
        confidence: 0.98
      },
      {
        ruleId: "LM06",
        ruleName: "Minimum Font Height & Proportions",
        legalRef: "Rule 9, First Schedule Table I - Font Size",
        status: "PASSED",
        extractedValue: "2.5 mm (Measured)",
        prescribedRequirement: "Minimum 2.0 mm required for 250 g pack",
        remarks: "Well above statutory threshold.",
        confidence: 0.96
      }
    ]
  },
  {
    id: "SL-2026-0010",
    productName: "Herbal Care Nourishing Shampoo",
    category: "Personal Care",
    manufacturer: "AyurVeda Botanics Pvt. Ltd.",
    packSize: "200 ml",
    timestamp: "2026-08-29T14:40:00Z",
    overallStatus: "Needs Review",
    passedChecks: 4,
    failedChecks: 0,
    warningChecks: 2,
    location: "Apollo Pharmacy, South Extension, New Delhi",
    officerName: "Insp. Chitranshi (Badge #LM-408)",
    verifiedByOfficer: false,
    officerNotes: "Batch code and packing date partially worn out during handling. Requires secondary officer confirmation.",
    checks: [
      {
        ruleId: "LM01",
        ruleName: "Manufacturer Name & Address",
        legalRef: "Rule 6(1)(a) - Legal Metrology Rules, 2011",
        status: "PASSED",
        extractedValue: "AyurVeda Botanics Pvt. Ltd., Industrial Area Phase-2, Haridwar, UK - 249401",
        prescribedRequirement: "Full manufacturer address with PIN code",
        remarks: "Valid corporate manufacturer address.",
        confidence: 0.97
      },
      {
        ruleId: "LM02",
        ruleName: "Net Quantity Declaration",
        legalRef: "Rule 6(1)(e) - Net Quantity",
        status: "PASSED",
        extractedValue: "200 ml",
        prescribedRequirement: "Standard SI volume unit",
        remarks: "Volume printed clearly in lower display segment.",
        confidence: 0.98
      },
      {
        ruleId: "LM03",
        ruleName: "Maximum Retail Price (MRP)",
        legalRef: "Rule 6(1)(f) - Maximum Retail Price",
        status: "PASSED",
        extractedValue: "MRP ₹ 160.00 (Incl. of all taxes)",
        prescribedRequirement: "MRP in INR with tax inclusiveness",
        remarks: "Standard retail price declaration.",
        confidence: 0.95
      },
      {
        ruleId: "LM04",
        ruleName: "Month & Year of Packing / Mfg",
        legalRef: "Rule 6(1)(d) - Packing Date",
        status: "WARNING",
        extractedValue: "0?/2026 (Partially Faded Print)",
        prescribedRequirement: "Legible month and year of packaging",
        remarks: "Month numeral is faint/scratched. Low OCR confidence (0.68).",
        confidence: 0.68
      },
      {
        ruleId: "LM05",
        ruleName: "Consumer Care & Redressal Info",
        legalRef: "Rule 6(1)(m) - Customer Care",
        status: "PASSED",
        extractedValue: "Care Desk: 01334-225588 | support@ayurvedabotanics.com",
        prescribedRequirement: "Phone number and email for customer redressal",
        remarks: "Valid telephone and email.",
        confidence: 0.94
      },
      {
        ruleId: "LM06",
        ruleName: "Minimum Font Height & Proportions",
        legalRef: "Rule 9, First Schedule Table I - Font Size",
        status: "WARNING",
        extractedValue: "1.9 mm (Measured)",
        prescribedRequirement: "Minimum 2.0 mm required for 200 ml bottle",
        remarks: "Borderline measurement (1.9 mm vs 2.0 mm requirement).",
        confidence: 0.88
      }
    ]
  },
  {
    id: "SL-2026-0011",
    productName: "Natural Mountain Spring Water",
    category: "Packaged Drinking Water",
    manufacturer: "AquaPure Beverages India",
    packSize: "1 L",
    timestamp: "2026-08-28T11:10:00Z",
    overallStatus: "Compliant",
    passedChecks: 6,
    failedChecks: 0,
    warningChecks: 0,
    location: "Sarojini Nagar Market, New Delhi",
    officerName: "Insp. Chitranshi (Badge #LM-408)",
    verifiedByOfficer: true,
    officerNotes: "Standard 1 Litre packaged bottle. BIS certification and Legal Metrology labels complete.",
    checks: [
      {
        ruleId: "LM01",
        ruleName: "Manufacturer Name & Address",
        legalRef: "Rule 6(1)(a) - Legal Metrology Rules, 2011",
        status: "PASSED",
        extractedValue: "AquaPure Beverages India, Khasra 49, Paonta Sahib, HP - 173025",
        prescribedRequirement: "Full bottler address with postal code",
        remarks: "Complete manufacturing unit details printed.",
        confidence: 0.99
      },
      {
        ruleId: "LM02",
        ruleName: "Net Quantity Declaration",
        legalRef: "Rule 6(1)(e) - Net Quantity",
        status: "PASSED",
        extractedValue: "1 L (1000 ml)",
        prescribedRequirement: "Metric volume unit (L or ml)",
        remarks: "Correct standard volume symbol.",
        confidence: 0.99
      },
      {
        ruleId: "LM03",
        ruleName: "Maximum Retail Price (MRP)",
        legalRef: "Rule 6(1)(f) - Maximum Retail Price",
        status: "PASSED",
        extractedValue: "MRP ₹ 20.00 (Incl. of all taxes)",
        prescribedRequirement: "MRP with tax notice",
        remarks: "Fully compliant price notice.",
        confidence: 0.98
      },
      {
        ruleId: "LM04",
        ruleName: "Month & Year of Packing / Mfg",
        legalRef: "Rule 6(1)(d) - Packing Date",
        status: "PASSED",
        extractedValue: "PKD: 25/08/2026 14:22",
        prescribedRequirement: "Date of bottling/packaging",
        remarks: "High clarity inkjet date on neck.",
        confidence: 0.98
      },
      {
        ruleId: "LM05",
        ruleName: "Consumer Care & Redressal Info",
        legalRef: "Rule 6(1)(m) - Customer Care",
        status: "PASSED",
        extractedValue: "Toll-Free: 1800-111-9922, care@aquapure.in",
        prescribedRequirement: "Toll-free number and email",
        remarks: "Helpline verified.",
        confidence: 0.97
      },
      {
        ruleId: "LM06",
        ruleName: "Minimum Font Height & Proportions",
        legalRef: "Rule 9, First Schedule Table I - Font Size",
        status: "PASSED",
        extractedValue: "3.2 mm (Measured)",
        prescribedRequirement: "Minimum 2.0 mm required for 1 L container",
        remarks: "Exceeds minimum font height requirement.",
        confidence: 0.95
      }
    ]
  },
  {
    id: "SL-2026-0012",
    productName: "Instant Masala Noodles",
    category: "Convenience Foods",
    manufacturer: "ABC Foods Pvt. Ltd.",
    packSize: "70 g",
    timestamp: "2026-08-27T16:05:00Z",
    overallStatus: "Compliant",
    passedChecks: 6,
    failedChecks: 0,
    warningChecks: 0,
    location: "Spar Hypermarket, Vegas Mall, Dwarka",
    officerName: "Insp. Chitranshi (Badge #LM-408)",
    verifiedByOfficer: true,
    officerNotes: "Single serve pillow pouch. Passed all mandatory checks.",
    checks: [
      {
        ruleId: "LM01",
        ruleName: "Manufacturer Name & Address",
        legalRef: "Rule 6(1)(a) - Legal Metrology Rules, 2011",
        status: "PASSED",
        extractedValue: "ABC Foods Pvt. Ltd., Plot 14, Phase-II, Udyog Vihar, Gurugram - 122016",
        prescribedRequirement: "Complete business name and address",
        remarks: "Legible corporate details on back flap.",
        confidence: 0.98
      },
      {
        ruleId: "LM02",
        ruleName: "Net Quantity Declaration",
        legalRef: "Rule 6(1)(e) - Net Quantity",
        status: "PASSED",
        extractedValue: "70 g",
        prescribedRequirement: "Metric unit symbol",
        remarks: "Clean metric unit.",
        confidence: 0.99
      },
      {
        ruleId: "LM03",
        ruleName: "Maximum Retail Price (MRP)",
        legalRef: "Rule 6(1)(f) - Maximum Retail Price",
        status: "PASSED",
        extractedValue: "MRP ₹ 14.00 (Incl. of all taxes)",
        prescribedRequirement: "MRP in INR with tax note",
        remarks: "Standard price declaration.",
        confidence: 0.98
      },
      {
        ruleId: "LM04",
        ruleName: "Month & Year of Packing / Mfg",
        legalRef: "Rule 6(1)(d) - Packing Date",
        status: "PASSED",
        extractedValue: "08/2026 B:N04",
        prescribedRequirement: "Month/Year of packing",
        remarks: "Visible batch and packing code.",
        confidence: 0.96
      },
      {
        ruleId: "LM05",
        ruleName: "Consumer Care & Redressal Info",
        legalRef: "Rule 6(1)(m) - Customer Care",
        status: "PASSED",
        extractedValue: "Consumer Executive: 1800-200-1122, noodles@abcfoods.com",
        prescribedRequirement: "Phone & email contact",
        remarks: "Helpline present.",
        confidence: 0.96
      },
      {
        ruleId: "LM06",
        ruleName: "Minimum Font Height & Proportions",
        legalRef: "Rule 9, First Schedule Table I - Font Size",
        status: "PASSED",
        extractedValue: "1.6 mm (Measured)",
        prescribedRequirement: "Minimum 1.0 mm required for small packs under 100g",
        remarks: "Complies with small package font provisions.",
        confidence: 0.93
      }
    ]
  }
];

export const LM_RULES_INFO = [
  {
    code: "LM01",
    title: "Manufacturer Name & Address",
    section: "Rule 6(1)(a)",
    description: "Every package shall bear the name and complete address of the manufacturer, or where the manufacturer is not the packer, the name and address of the manufacturer and packer.",
    penalty: "Section 36(1) of Legal Metrology Act, 2009 - Penalty up to ₹25,000 for first offence."
  },
  {
    code: "LM02",
    title: "Net Quantity Declaration",
    section: "Rule 6(1)(e) & Rule 12",
    description: "The net quantity in terms of standard unit of weight or measure shall be declared on the principal display panel. Deprecated units (e.g. gms, kgs, ltr) are strictly prohibited.",
    penalty: "Rule 32 & Section 36 - Notice for non-standard unit and incorrect quantity declaration."
  },
  {
    code: "LM03",
    title: "Maximum Retail Price (MRP)",
    section: "Rule 6(1)(f)",
    description: "The retail sale price of the package shall clearly indicate the Maximum Retail Price (MRP) in Indian Rupees inclusive of all taxes.",
    penalty: "Section 36(1) & Section 53 - Mandatory penalty for missing or ambiguous MRP declaration."
  },
  {
    code: "LM04",
    title: "Month & Year of Packing / Mfg",
    section: "Rule 6(1)(d)",
    description: "The month and year in which the commodity is manufactured or pre-packed or imported shall be clearly indicated on the principal display panel.",
    penalty: "Rule 32 - Violation renders the commodity liable for seizure and inspection inquiry."
  },
  {
    code: "LM05",
    title: "Consumer Care & Redressal Cell",
    section: "Rule 6(1)(m)",
    description: "The name, address, telephone number, and e-mail address of the person who may be contacted in case of consumer complaints must be prominently stated.",
    penalty: "Compulsory requirement under Consumer Protection and Legal Metrology harmonized guidelines."
  },
  {
    code: "LM06",
    title: "Minimum Font Height & Proportions",
    section: "Rule 9, Table I & II",
    description: "The height of any numeral and letter in the declaration shall not be less than the minimum height specified in Table I based on the area of principal display panel and net quantity.",
    penalty: "Rule 9(1) - Packets with undersized typography fail statutory visibility benchmarks."
  }
];
