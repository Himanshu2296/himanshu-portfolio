import { readFileSync,writeFileSync } from "node:fs";
const file="src/app/page.tsx";
const source=readFileSync(file,"utf8");
const old=/<footer className="container-custom py-10">[^]*?<\/footer>\s*<\/main>/;
if(source.includes("<SiteFooter ")) console.log("Footer already installed");
else {
  const block=source.match(old)?.[0];
  if (!block || !block.includes("Back to top") || !block.includes("profile.name") || block.includes("<section") || block.length>750)
    throw Error("Homepage footer differs. No changes made. See PHASE-11-1.md.");
  const nl=source.includes("\r\n")?"\r\n":"\n";
  const updated=source.replace(/^(\s*)<footer className="container-custom py-10">[^]*?<\/footer>\s*<\/main>/m,
    nl+"      </main>"+nl+"      <SiteFooter name={profile.name} />");
  if(!updated.includes("<SiteFooter ")) throw Error("No changes made. See PHASE-11-1.md.");
  writeFileSync(file+".before-footer",source,{flag:"wx"});
  writeFileSync(file,'import SiteFooter from "@/components/layout/SiteFooter";'+nl+updated);
  console.log("Footer installed. Backup at "+file+".before-footer");
}
