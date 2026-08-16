import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";
import { IntroOverlay } from "@/components/IntroOverlay";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Skills } from "@/sections/Skills";
import { Projects } from "@/sections/Projects";
import { Experience } from "@/sections/Experience";
import { Education } from "@/sections/Education";
import { Services } from "@/sections/Services";
import { Contact } from "@/sections/Contact";

const title = "Muhammad Adnan | Software Engineer & AI Developer";
const description =
  "Portfolio of Muhammad Adnan — Software Engineer and AI Developer specializing in RAG, AI Agents, LangChain, LangGraph, Flutter, and full-stack application development.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "author", content: "Muhammad Adnan" },
      {
        name: "keywords",
        content:
          "Muhammad Adnan, Software Engineer, AI Developer, RAG, LangChain, LangGraph, Flutter, Kotlin, Full-Stack Developer",
      },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Muhammad Adnan",
          jobTitle: "Software Engineer & AI Developer",
          email: "mailto:muhammadadnan5456@gmail.com",
          telephone: "+92 317 5959854",
          address: { "@type": "PostalAddress", addressLocality: "Peshawar", addressCountry: "PK" },
          alumniOf: "CECOS University of IT & Emerging Science, Peshawar",
          sameAs: [
            "https://www.linkedin.com/in/it-muhammad-adnan/",
            "https://github.com/EngrMuhammadAdnan",
          ],
          knowsAbout: [
            "Retrieval-Augmented Generation",
            "LangChain",
            "LangGraph",
            "Large Language Models",
            "Flutter",
            "Android",
            "Full-Stack Development",
          ],
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <div className="relative min-h-screen">
      <IntroOverlay />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
