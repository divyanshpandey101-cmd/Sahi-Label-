/**
 * SAHI LABEL - Scan Data Service
 * SIH 2026 Problem Statement: 26034
 * Module 4: Officer Dashboard & Repository (Lead: Chitranshi)
 *
 * ============================================================================
 * NOTE FOR ADI (Backend & System Lead):
 * ============================================================================
 * This service layer abstracts all data fetching for the Officer Dashboard
 * and Repository. Currently, it serves realistic mock data with async Promise
 * delays to simulate real network responses.
 *
 * TO CONNECT THE REAL EXPRESS/POSTGRES BACKEND:
 * 1. Set `USE_MOCK_DATA = false` below (or pass VITE_USE_MOCK=false in .env).
 * 2. The methods will automatically route to the real API endpoints:
 *    - GET    /api/scans            -> fetchScans()
 *    - GET    /api/scans/:id        -> fetchScanById(id)
 *    - GET    /api/dashboard/stats  -> fetchDashboardStats()
 *    - PATCH  /api/scans/:id/verify -> updateOfficerVerification(id, data)
 * ============================================================================
 */

import { MOCK_SCANS, LM_RULES_INFO } from "../data/mockScans";
import { apiClient } from "./apiClient";

// Toggle between mock data and real backend API
const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK !== "false";

// In-memory cache of scans for the current session (allows simulated updates)
let localScansCache = [...MOCK_SCANS];

/**
 * Simulates a realistic network latency in development
 */
const delay = (ms = 180) => new Promise((resolve) => setTimeout(resolve, ms));

export const scanService = {
  /**
   * Fetch all scan records for the repository
   * BACKEND ROUTE: GET /api/scans
   */
  async fetchScans() {
    if (!USE_MOCK_DATA) {
      // Backend integration for Adi
      return await apiClient.get("/scans");
    }

    await delay(120);
    return [...localScansCache];
  },

  /**
   * Fetch a single scan record with full LM01-LM06 details
   * BACKEND ROUTE: GET /api/scans/:id
   */
  async fetchScanById(id) {
    if (!USE_MOCK_DATA) {
      // Backend integration for Adi
      return await apiClient.get(`/scans/${id}`);
    }

    await delay(80);
    const found = localScansCache.find((s) => s.id === id);
    if (!found) {
      throw new Error(`Inspection record '${id}' not found in Legal Metrology repository.`);
    }
    return { ...found };
  },

  /**
   * Fetch aggregated statistical KPIs for the Officer Dashboard
   * BACKEND ROUTE: GET /api/dashboard/stats
   */
  async fetchDashboardStats() {
    if (!USE_MOCK_DATA) {
      // Backend integration for Adi
      return await apiClient.get("/dashboard/stats");
    }

    await delay(150);
    const total = localScansCache.length;
    const compliant = localScansCache.filter((s) => s.overallStatus === "Compliant").length;
    const nonCompliant = localScansCache.filter((s) => s.overallStatus === "Non-Compliant").length;
    const needsReview = localScansCache.filter((s) => s.overallStatus === "Needs Review").length;

    const complianceRate = total > 0 ? Math.round((compliant / total) * 100) : 0;

    // Rule violation counters across LM01 - LM06
    const ruleViolations = {
      LM01: 0, // Manufacturer & Address
      LM02: 0, // Net Quantity
      LM03: 0, // MRP
      LM04: 0, // Month/Year
      LM05: 0, // Consumer Care
      LM06: 0, // Font Height
    };

    localScansCache.forEach((scan) => {
      scan.checks.forEach((chk) => {
        if (chk.status === "FAILED" || chk.status === "WARNING") {
          if (ruleViolations[chk.ruleId] !== undefined) {
            ruleViolations[chk.ruleId]++;
          }
        }
      });
    });

    return {
      totalScans: total,
      compliant,
      nonCompliant,
      needsReview,
      complianceRate,
      ruleViolations,
      recentScans: localScansCache.slice(0, 5),
    };
  },

  /**
   * Update officer verification status and audit remarks
   * BACKEND ROUTE: PATCH /api/scans/:id/verify
   */
  async updateOfficerVerification(id, { verifiedByOfficer, officerNotes }) {
    if (!USE_MOCK_DATA) {
      // Backend integration for Adi
      return await apiClient.patch(`/scans/${id}/verify`, {
        verifiedByOfficer,
        officerNotes,
      });
    }

    await delay(150);
    const index = localScansCache.findIndex((s) => s.id === id);
    if (index === -1) {
      throw new Error(`Record ${id} not found.`);
    }

    localScansCache[index] = {
      ...localScansCache[index],
      verifiedByOfficer,
      officerNotes: officerNotes !== undefined ? officerNotes : localScansCache[index].officerNotes,
    };

    return { ...localScansCache[index] };
  },

  /**
   * Helper to retrieve unique manufacturers list for filter dropdown
   */
  async getUniqueManufacturers() {
    const scans = await this.fetchScans();
    const manufacturers = Array.from(new Set(scans.map((s) => s.manufacturer))).sort();
    return manufacturers;
  },

  /**
   * Get legal metrology rules reference information
   */
  getRulesInfo() {
    return LM_RULES_INFO;
  },
};
