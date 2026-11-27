import type { Certification } from "@/types";

/**
 * Real certification data from your credentials.
 */
export const certifications: Certification[] = [
  {
    id: "html-css-js",
    name: "HTML, CSS & JavaScript for Web Developers",
    issuer: "The Digital Adda",
    date: "2024-05-20",
    credentialId: "DIGITAL-ADDA-HCJ-2024",
    verificationUrl: "https://thedigitaladda.com/verify",
    image: "/certificates/html-css.png",
    description:
      "Successfully completed a certification program in HTML, CSS, and JavaScript for Web Developers offered by The Digital Adda. Gained foundational knowledge of web development technologies, including webpage structure with HTML, styling and layouts with CSS, and interactive functionality using JavaScript.",
  },
  {
    id: "typescript-test",
    name: "TypeScript Test – Certificate of Achievement",
    issuer: "ProProfs Quiz Maker",
    date: "2024-05-15",
    credentialId: "PROPROFS-TS-2024-100",
    verificationUrl: "https://www.proprofs.com/quiz-school/certificate/",
    image: "/certificates/typescript-test.jpeg",
    description:
      "Achieved a perfect score of 100/100 in the TypeScript Test, demonstrating strong understanding of TypeScript concepts and programming fundamentals. Recognizes knowledge of TypeScript syntax, type systems, and core development principles.",
  },
  {
    id: "canva-freelancing",
    name: "Canva Freelancing – 1 Month Training",
    issuer: "NextGen Digital University",
    date: "2025-09-15",
    credentialId: "NGDU-CANVA-2025-01",
    verificationUrl: "https://nextgendigital.edu.pk/verify",
    image: "/certificates/canva-freelancing.jpg",
    description:
      "Successfully participated in a one-month Canva Freelancing course under the expert mentorship of Zain Ali. Gained practical exposure to Canva-based graphic design, creative content creation, and freelance design workflows.",
  },
];