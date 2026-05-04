/**
 * API Configuration
 * Centralized file for managing backend URLs
 */

// Deployment URL
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5001";
// Local Development URLs (for reference)
// export const API_BASE_URL = 'http://localhost:5001'; // Node Server
// export const FLASK_BASE_URL = 'http://localhost:5000'; // Flask Server (ML)

// If you want to use environment variables (Best Practice):
// export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://healthguard-92hg.onrender.com';
