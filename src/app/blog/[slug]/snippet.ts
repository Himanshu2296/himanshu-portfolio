const languages = [
  ["python", "Python", "py"], ["javascript", "JavaScript", "js"],
  ["typescript", "TypeScript", "ts"], ["sql", "SQL"],
  ["bash", "Bash", "sh", "shell"],
] as const;

export function snippet(source: string, className = "") {
  const tag = className.match(/(?:^|\s)language-(\S+)/i)?.[1]?.toLowerCase();
  const match = languages.find(([id, , ...aliases]) =>
    id === tag || aliases.some(alias => alias === tag));
  return {
    lang: match?.[0] ?? "text",
    label: match?.[1] ?? "Plain text",
    source,
  } as const;
}
