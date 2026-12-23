export function activeSection(
  sections: { id: string; top: number; margin: number }[],
  offset: number,
  atEnd: boolean,
) {
  let current = "top";
  for (const section of sections) {
    if (section.top <= offset + section.margin + 2 || atEnd) current = section.id;
  }
  return current;
}
