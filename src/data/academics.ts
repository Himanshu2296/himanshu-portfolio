// Keys match the education IDs in journey.ts. Update currentYear each academic year.
type Degree = {
  currentYear: 1 | 2 | 3 | 4 | "Graduated";
  publicCgpa?: number;
  coursework: string[];
  project?: { name: string; description: string };
};

export const academics: Partial<Record<string, Degree>> = {
  "biet-lucknow": {
    currentYear: 3,
    // Add publicCgpa only if you want your grade on the website.
    coursework: [],
    project: {
      name: "TrafficGuard AI",
      description: "Using YOLO and ByteTrack to flag possible traffic violations in video for human review.",
    },
  },
};
