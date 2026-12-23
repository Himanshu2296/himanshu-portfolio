const topics = [
  { id: "internship", label: "Internship", subject: "AI & ML internship opportunity",
    hint: "Include the role, team, location and expected start date." },
  { id: "project", label: "Collaboration", subject: "Project collaboration",
    hint: "Describe the problem, your timeline and how I could help." },
  { id: "question", label: "Question", subject: "Portfolio question",
    hint: "Mention the project or article you’re asking about." },
] as const;

export function contactTopics(available: boolean) {
  return topics.filter(topic => available || topic.id !== "internship");
}

export function emailLink(email: string, subject: string) {
  const address = email.trim();
  const parts = /^([^\s@?#&,;:]+)@([a-z0-9.-]+\.[a-z]{2,})$/i.exec(address);
  if (!parts) return null;
  return "mailto:" + encodeURIComponent(parts[1]) + "@" + parts[2] +
    "?subject=" + encodeURIComponent(subject);
}
