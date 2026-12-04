export type Speaker = {
  name: string;
  bio: string;
  photo: string;
  activities: Activity[];
};

export type Activity = {
  title: string;
  speakers: Speaker[];
  description: string;
  startDate: string;
  endDate: string;
  type: ActivityType;
};

export type Socials = {
  github?: string;
  linkedin?: string;
  twitter?: string;
};

type ActivityType = "WORKSHOP" | "TALK";
