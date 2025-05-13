export type RootStackParamList = {
  Index: undefined;
  Landing: undefined;
  Login: undefined;
  Signup: undefined;
  RoundOnePredictor: undefined;
  FindYourFit: undefined;
  MistakesToAvoid: undefined;
  TestApi: undefined;
};

export interface College {
  id: string;
  name: string;
  code: string;
}

export interface Branch {
  id: string;
  name: string;
  code: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface Quota {
  id: string;
  name: string;
}

export interface SeatDistribution {
  collegeId: string;
  data: {
    category: string;
    percentage: number;
    color: string;
  }[];
}

export interface CutoffData {
  collegeId: string;
  branchId: string;
  categoryId: string;
  quotaId: string;
  year: number;
  cutoffRank: number;
}

export interface User {
  email: string;
  password: string;
}

export interface Mistake {
  id: string;
  title: string;
  description: string;
  icon: string;
}
