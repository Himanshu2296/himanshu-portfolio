type NodePart = {
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: NodePart[];
};

function textOf(node: NodePart): string {
  return node.value ?? node.children?.map(textOf).join("") ?? "";
}

export function articleOutline() {
  const headings: { id: string; label: string; nested: boolean }[] = [];
  function visit(node: NodePart) {
    if (node.tagName === "h2" || node.tagName === "h3") {
      const label = textOf(node).trim();
      if (label) {
        const id = "part-" + (headings.length + 1);
        node.properties = { ...node.properties, id };
        headings.push({ id, label, nested: node.tagName === "h3" });
      }
    }
    node.children?.forEach(visit);
  }
  return { headings, plugin: () => (tree: unknown) => visit(tree as NodePart) };
}
