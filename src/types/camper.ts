export interface Camper {
  id: string;
  name: string;
  coverImage: string;
  price: number;
  totalReviews: number;
  location: string;
  rating: number;
  description: string;
  form: "alcove" | "panel_van" | "integrated" | "semi_integrated";
  transmission: "automatic" | "manual";
  engine: "diesel" | "petrol" | "hybrid" | "electric";
}

export interface CamperResponse {
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
  campers: Camper[];
}

export interface GetCampers {
  page?: number;
  perPage?: number;
  location?: string;
  form?: string;
  transmission?: string;
  engine?: string;
}

export interface GalleryImage {
  id: string;
  thumb: string;
  original: string;
}

export interface CamperDetails {
  id: string;
  name: string;
  price: number;
  rating: number;
  location: string;
  description: string;
  form: string;
  length: string;
  width: string;
  height: string;
  tank: string;
  consumption: string;
  transmission: string;
  engine: string;
  amenities: string[];
  gallery: GalleryImage[];
  totalReviews: number;
}

export interface CamperReview {
  id: string;
  camperId: string;
  reviewer_name: string;
  reviewer_rating: number;
  comment: string;
  createdAt: string;
}

export interface Booking {
  name: string;
  email: string;
}

export interface BookingResponse {
  message: string;
}
