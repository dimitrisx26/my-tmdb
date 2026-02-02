export interface GuestSessionResponse {
  success: boolean;
  guest_session_id: string;
  expires_at: string;
  status_code?: number;
  status_message?: string;
}

export interface RatingResponse {
  success: boolean;
  status_code: number;
  status_message: string;
}
