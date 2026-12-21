import { isValidElement, type ComponentPropsWithoutRef } from "react";
import { codeToTokens } from "shiki";
import CopyCode from "./CopyCode";
import { snippet } from "./snippet";

export default async function CodeBlock({ children, ...props }: ComponentPropsWithoutRef<"pre">) {
  if (!isValidElement<ComponentPropsWithoutRef<"code">>(children) ||
      children.type !== "code" || typeof children.props.children !== "string") {
    return <pre {...props}>{children}</pre>;
  }
  const { lang, label, source } = snippet(children.props.children, children.props.className);
  // Hide the fence's final line break visually while retaining the original clipboard text.
  const display = source.replace(/\r?\n$/, "");
  const { tokens } = await codeToTokens(display, { lang, theme: "github-dark" });
  return (
    <figure className="hj-code">
      <figcaption>{label}<CopyCode source={source} /></figcaption>
      <pre tabIndex={0} aria-label={label + " example"}><code>{tokens.map((line, i) => (
        <span className="hj-line" key={i}>
          {line.map((token, j) => (
            <span key={j} style={{ color: token.color }}>{token.content}</span>
          ))}
          {i < tokens.length - 1 ? "\n" : null}
        </span>
      ))}</code></pre>
    </figure>
  );
}
