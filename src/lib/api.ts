import axios from "axios";
import type {
  CamperResponse,
  GetCampers,
  CamperDetails,
  CamperReview,
} from "../types/camper";

const api = axios.create({ baseURL: "https://campers-api.goit.study" });

export const getCampers = (params: GetCampers) => {
  return api.get<CamperResponse>("/campers", { params });
};

export const getCamperById = (id: string) => {
  return api.get<CamperDetails>(`/campers/${id}`);
};

export const getReviews = (id: string) => {
  return api.get<CamperReview[]>(`/campers/${id}/reviews`);
};
