import SectionHeading from "@/components/ui/SectionHeading";
import { listPosts } from "@/lib/blog";
import "./journal.css";

import JournalExplorer from "./JournalExplorer";

export default function Journal() {
  const posts = listPosts();
  return (
    <section id="blog" className="container-custom section-padding">
      <SectionHeading number="05" label="Journal"
        title="Notes on AI, code, and learning."
        description="Practical lessons from building and testing AI applications." />
      <JournalExplorer posts={posts} />
    </section>
  );
}
