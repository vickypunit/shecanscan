type TeamMember = {
  name: string;
  image: string;
  role: string;
  description: string;
  additionalDescription?: string;
  kicker?: string;
  quote?: string;
  details?: {
    title: string;
    items: string[];
  }[];
};

// Dr. Toushifa: replace /public/doctor/dr-toushifa.webp with the real photo (same file name).
export const team: TeamMember[] = [
  {
    name: "Madan Mohit Bhardwaj",
    image: "/doctor/madan-mohit-bhardwaj.jpeg",
    role: "Founder – SheCanScan",
    description:
      "Mr. Madan Mohit Bhardwaj is the visionary founder of SheCanScan. He leads the initiative with a commitment to making preventive healthcare and cancer screening accessible, supportive, and empowering for every woman.",
    additionalDescription:
      "SheCanScan is dedicated to becoming India’s first all-women cancer screening center, bringing accessible, compassionate, and high-quality preventive healthcare to women across the country.",
    kicker: "MEET OUR FOUNDER",
    quote:
      "Every woman deserves access to early detection, timely intervention, and preventive healthcare—regardless of where she lives.",
    details: [
      {
        title: "Founder Vision",
        items: [
          "Accessible preventive healthcare for women",
          "Empowering communities through screening and education",
          "Supporting early detection and compassionate care",
        ],
      },
      {
        title: "Leadership Highlights",
        items: [
          "Founder of SheCanScan",
          "Focused on preventive health and early cancer detection",
          "Committed to community-oriented healthcare initiatives",
        ],
      },
    ],
  },
  {
    name: "Dr. Rajesh Kumar Mishra",
    image: "/doctor/dr-rajesh.webp",
    role: "Senior Medical Consultant",
    description:
      "Dr. Rajesh Kumar Mishra is a highly distinguished medical professional with a robust background in Critical Care Medicine and Anesthesiology. Bringing over a decade of clinical experience, he is committed to delivering exceptional patient care and implementing rigorous medical standards. As a vital contributor to the SheCanScan initiative, Dr. Mishra leverages his expertise to provide compassionate, high-quality screening and diagnostic services.",
    quote:
      "Preventive care is the foundation of lasting health — early screening and personalized attention save lives.",
    details: [{
      title: "Education & Credentials",
      items: [
        "D.M. Critical Care Medicine — AIIMS, New Delhi",
        "M.D. — NEIGRIHMS, Shillong",
        "M.B.B.S. — Patna Medical College",
        "Registration No. 93734 (Delhi Medical Council)",
      ],
    }],
  },
  {
    name: "Dr. Anita Puri (Bhardwaj)",
    image: "/doctor/dr-anita.webp",
    role: "Medical Consultant",
    description:
      "Dr. Anita Puri (Bhardwaj) is an accomplished physician with over three decades of clinical experience, including extensive service in government and hospital-based healthcare settings. She provides comprehensive pediatric care with a strong emphasis on accurate diagnosis, preventive healthcare, patient education, and long-term child wellness.",
    quote:
      "To provide compassionate, evidence-based healthcare while promoting prevention, early intervention, health awareness, and lifelong wellness.",
    details: [{
      title: "Professional Highlights",
      items: [
        "30+ Years of Clinical & Government Healthcare Experience",
        "M.B.B.S. — M.L.B. Medical College, Jhansi",
        "M.D. — M.L.B. Medical College, Jhansi",
        "Expertise in preventive care, nutrition, immunization, and family health education",
      ],
    }],
  },
  { name: "Dr. Toushifa", image: "/doctor/dr-toushifa.jpeg", role: "", description: "" },
];
