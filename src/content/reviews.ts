export type ReviewSource = "Google" | "E-mail" | "Facebook" | "Instagram";

export type Review = {
  firstName: string;
  lastNameInitial: string;
  destination: string;
  date: string;
  text: string;
  source: ReviewSource;
  image?: { src: string; alt: string };
};

export const reviews: readonly Review[] = [];
