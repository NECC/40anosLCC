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

type ActivityType = "WORKSHOP" | "TALK";
