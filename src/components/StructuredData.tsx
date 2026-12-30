"use client";

import { caseStudies } from "@/data/caseStudies";

export default function StructuredData() {
  const siteUrl = "https://www.bakaretioluwani.tech";

  // Person Schema (GEO & AEO optimized for entity graph and answer engines)
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: "Bakare Tioluwani Boluwatife",
    alternateName: ["Tioluwani Bakare", "Bolu The Creator", "Boluthe"],
    url: siteUrl,
    image: `${siteUrl}/profile.jpg`,
    jobTitle: ["Full Stack Software Engineer", "IT Consultant", "Motion Designer"],
    worksFor: [
      { "@type": "Organization", name: "Gas and Utilities Limited" },
      { "@type": "Organization", name: "Alajo" },
    ],
    description:
      "Software engineer and IT consultant with banking software experience, and a motion designer on the side. Works with Java, Spring Boot, React, Next.js and Flutter. Open to new roles and consulting, remote.",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Babcock University",
    },
    knowsAbout: [
      "Java 17",
      "Spring Boot",
      "Spring Security",
      "React.js",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Oracle DB 12c",
      "Docker",
      "Terraform",
      "Prometheus",
      "ELK Stack",
      "RESTful APIs",
      "System Architecture",
      "SaaS Development",
      "Flutter",
      "IT consulting",
      "Systems integration",
      "Workflow automation",
      "Motion design",
      "Motion graphics",
    ],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: "Oracle Certified Associate (OCA) — Java SE 8",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Oracle Certified Professional (OCP) — Java SE 8",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Oracle Database 12c Administrator",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "CompTIA A+ Certified Professional",
      },
    ],
    sameAs: [
      "https://github.com/boluthe",
      "https://linkedin.com/in/bakare-tioluwani-96a135261",
      "https://www.instagram.com/boluthecreator._/",
    ],
  };

  // WebSite Schema
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: "Tioluwani Bakare — Software Engineer and IT Consultant",
    description:
      "Portfolio and case studies of Tioluwani Bakare, software engineer and IT consultant working remotely, UTC+1.",
    publisher: {
      "@id": `${siteUrl}/#person`,
    },
  };

  // ProfilePage Schema
  const profilePageSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${siteUrl}/#profilepage`,
    url: siteUrl,
    name: "Tioluwani Bakare — Software Engineer Profile",
    mainEntity: {
      "@id": `${siteUrl}/#person`,
    },
  };

  // FAQPage Schema (AEO & GEO Answer Engine Optimization)
  // AI engines like Perplexity, ChatGPT, and Google AI Overviews directly read FAQPage JSON-LD to answer user queries!
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteUrl}/#faq`,
    mainEntity: [
      {
        "@type": "Question",
        name: "Who is Tioluwani Bakare?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Bakare Tioluwani Boluwatife is a software engineer and IT consultant with banking software experience, and a motion designer on the side, working remotely (UTC+1).",
        },
      },
      {
        "@type": "Question",
        name: "What does Tioluwani Bakare do now?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Development Manager and IT Consultant at Gas and Utilities Limited, Backend Developer at Alajo, and freelance Software Engineer.",
        },
      },
      {
        "@type": "Question",
        name: "What services does Tioluwani Bakare offer?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Software engineering, IT consulting (systems integration, workflow automation, infrastructure and monitoring, enterprise systems and databases) and motion design.",
        },
      },
      {
        "@type": "Question",
        name: "What has Tioluwani Bakare built?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Projects include a customer management and reporting system at Union Bank of Nigeria, a restaurant ordering website with an admin dashboard for Maison Darlington, a mental health app and website for Cozy Health (pre-launch), and an offline point of sale system for retail.",
        },
      },
      {
        "@type": "Question",
        name: "What is Tioluwani Bakare's tech stack?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Java, Spring Boot, Spring Security, PostgreSQL, Oracle DB, React, Next.js, TypeScript, Flutter, Docker, Jenkins, Terraform, Prometheus and the ELK Stack.",
        },
      },
      {
        "@type": "Question",
        name: "What certifications does Tioluwani Bakare hold?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Oracle OCA and OCP for Java SE 8, Oracle DB 12c Administration, CompTIA A+, and membership of CPN (Computer Professionals of Nigeria).",
        },
      },
      {
        "@type": "Question",
        name: "Is Tioluwani Bakare available for work?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, for new roles and consulting projects, working remotely. Contact: bakaretioluwani@yahoo.com.",
        },
      },
    ],
  };

  // Case studies list
  const caseStudiesSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Featured Software Engineering Case Studies by Tioluwani Bakare",
    itemListElement: caseStudies.map((cs, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        name: cs.title,
        description: cs.tagline,
        url: `${siteUrl}/case-studies/${cs.slug}`,
        creator: { "@id": `${siteUrl}/#person` },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudiesSchema) }}
      />
    </>
  );
}
