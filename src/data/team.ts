export const team = [
  {
    name: "Madan Mohit Bhardwaj",
    image: "/doctor/madan-mohit-bhardwaj.webp",
  },
  {
    name: "Dr. Rajesh Kumar Mishra",
    image: "/doctor/dr-rajesh.webp",
  },
  {
    name: "Dr. Anita Puri (Bhardwaj)",
    image: "/doctor/dr-anita.webp",
  },
].map((person) => ({
  ...person,
  description: "Profile details pending verification and approval.",
}));
