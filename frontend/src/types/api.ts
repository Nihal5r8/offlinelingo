/**
 * Generic API response wrapper for typed backend communication.
 */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

/**
 * API error response from the backend.
 */
export interface ApiError {
  success: false;
  message: string;
  code?: string;
}
