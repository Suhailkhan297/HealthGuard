/**
 * API Configuration
 * Centralized file for managing backend URLs
 */

// Centralized API Base URL sourced from Vite Environment variables, falling back to Hugging Face production backend
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://suhailkhan297-healthguardbackend.hf.space";

/**
 * Socket.io Connection Helper Example:
 * If real-time sockets are enabled on the client side in the future:
 * 
 * import { io } from 'socket.io-client';
 * const socket = io(import.meta.env.VITE_API_BASE_URL || API_BASE_URL);
 */
