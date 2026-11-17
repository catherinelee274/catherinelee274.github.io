import { Metadata } from "next";
import { RESUME_DATA } from "@/data/resume-data";
import { ScrollToSection } from "@/components/scroll-to-section";
import Home from "../page";

export const metadata: Metadata = {
  title: `${RESUME_DATA.name} | Open Source`,
  description: `Open source contributions by ${RESUME_DATA.name}`,
};

// Same page as the home page, shareable as /open-source: it lands the visitor
// directly on the Open Source section.
export default function OpenSourcePage() {
  return (
    <>
      <Home />
      <ScrollToSection id="open-source" />
    </>
  );
}
