export type Milestone = {
  id: string;
  kind: "Certificate" | "Course completion" | "Academic activity";
  title: string;
  organization: string;
  visible: boolean;
  date?: string;
  note?: string;
  verificationUrl?: `https://${string}`;
  pdf?: `${string}.pdf`;
};

// Optional pdf values are filenames inside public/certificates.
// Use the issuer's public verification page for verificationUrl.
export const milestones: Milestone[] = [
  {
    id: "ibm-ai", pdf: "ibm-ai.pdf", kind: "Certificate", organization: "IBM",
    title: "Getting Started with Artificial Intelligence", visible: true,
  },
  {
    id: "kaggle-python", pdf: "kaggle-python.pdf", kind: "Course completion", organization: "Kaggle Learn",
    title: "Python", visible: true,
  },
  {
    id: "futureskills-genai", kind: "Certificate", organization: "FutureSkills Prime",
    note: "A joint initiative of the Ministry of Electronics & Information Technology (MeitY) and nasscom",
    title: "GenAI Certification Program", pdf: "futureskills-genai.pdf", visible: true,
  },
  {
    id: "transformers", pdf: "transformers.pdf", kind: "Academic activity", organization: "IIT Guwahati",
    title: "From Tokens to Transformers", visible: true,
  },
  {
    id: "space-challenge", pdf: "space-challenge.pdf", kind: "Academic activity", organization: "IIT Kharagpur",
    title: "National Space Challenge", visible: true,
  },
];

export function displayedMilestones(timelineIds: string[]) {
  return milestones.filter(item => item.visible && !timelineIds.includes(item.id));
}
