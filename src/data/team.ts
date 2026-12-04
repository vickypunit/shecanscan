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
    role: "Founder & Chairman",
    description:
      "Madan Mohit Bhardwaj brings 18+ years of leadership in public policy, healthcare management, and women’s health advocacy. He serves as a Member of the Technical Advisory Group on Menstrual Hygiene Management under the Ministry of Health & Family Welfare, Government of India.",
    additionalDescription:
      "He founded SheCanScan to help make women’s preventive healthcare more accessible, dignified, and attentive.",
    kicker: "MEET OUR FOUNDER",
    quote:
      "Every woman deserves access to early detection, timely intervention, and preventive healthcare—regardless of where she lives.",
    details: [
      {
        title: "Leadership",
        items: [
          "18+ years across public policy, healthcare management, and women’s health advocacy",
          "Member of the Technical Advisory Group on Menstrual Hygiene Management, Ministry of Health & Family Welfare, Government of India",
        ],
      },
    ],
  },
  {
    name: "Dr. Rajesh Mishra",
    image: "/doctor/dr-rajesh.webp",
    role: "Medical Director (MBBS, MD, DM)",
    description:
      "A distinguished alumnus of AIIMS New Delhi and former Director of Critical Care at Moolchand Hospital, Dr. Mishra helps ensure that SheCanScan’s clinical protocols are guided by rigorous medical standards.",
    quote:
      "Preventive care is the foundation of lasting health — early screening and personalized attention save lives.",
    details: [{
      title: "Education & Credentials",
      items: [
        "D.M. Critical Care Medicine — AIIMS, New Delhi",
        "Former Director of Critical Care — Moolchand Hospital",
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
