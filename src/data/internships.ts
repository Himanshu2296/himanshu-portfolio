type Internship = {
  responsibilities: string[];
  tools: string[];
  contributions: { project: string; work: string }[];
  certificate?: `https://${string}` | `/certificates/${string}.pdf`;
};

// Keys match the internship IDs in journey.ts. Empty fields stay hidden.
export const internships: Partial<Record<string, Internship>> = {
  learndepth: {
    responsibilities: [],
    tools: [],
    contributions: [],
    // Uncomment only after adding a public copy to public/certificates.
    // certificate: "/certificates/learndepth.pdf",
  },
};
