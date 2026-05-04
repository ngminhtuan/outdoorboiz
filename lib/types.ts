// Raw API response types
export interface RawRestaurant {
  Name: string | null;
  SpecialDesc: string | null;
  TotalReview: number | null;
  AvgRating: string | null;
  AvgRatingOriginal: number | null;
  Longitude: number | null;
  Latitude: number | null;
  Address: string | null;
  District: string | null;
  City: string | null;
  Categories: Array<{ Id: number; Name: string }> | null;
  Cuisines: Array<{ Id: number; Name: string }> | null;
  SubItems: RawRestaurant[] | null;
  PicturePath: string | null;
  IsOpening: boolean | null;
  DetailUrl: string | null;
}

export interface ApiResponse {
  searchItems: RawRestaurant[];
  totalResult: number;
  totalSubItems: number;
}

// Transformed restaurant structure
export interface Restaurant {
  id: string;
  name: string | null;
  description: string | null;
  totalReview: number | null;
  rating: number | null;
  longitude: number | null;
  latitude: number | null;
  address: string | null;
  category: string | null;
  lastUpdated: string | null;
  picturePath: string | null;
  isOpening: boolean | null;
  detailUrl: string | null;
}
