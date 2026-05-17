export interface Project {
  slug: string;
  title: string;
  description: string;
  content: string;
  tags: string[];
  techStack: string[];
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
  link?: string;
}

export const projects: Project[] = [
  {
    slug: "pbl-smt-5",
    title: "Proyek Based Learning Semester 5",
    description: "Berisi laporan Project Based Learning tentang aplikasi Klasifikasi Citra Bunga menggunakan metode SVM dan KNN. Project ini berupa aplikasi mobile yang dapat mengenali jenis bunga dari gambar/citra.",
    content: "",
    tags: ["Report", "Teamwork"],
    techStack: ["Software Engineering", "System Design"],
    link: "/assets/proyek/Laporan PBL SMT 5_Kelompok 5.pdf#page=1",
    image: "/assets/proyek/Laporan PBL SMT 5_Kelompok 5.png",
  },
  {
    slug: "ti-2a-kelompok-4",
    title: "Proyek Tingkat 2 (TI-2A)",
    description: "project SiLaprak yaitu sistem manajemen pelaporan dan perbaikan fasilitas kampus berbasis web. Sistem ini digunakan untuk pelaporan kerusakan fasilitas kampus, monitoring perbaikan, penugasan teknisi, hingga feedback pengguna.",
    content: "",
    tags: ["Report", "Teamwork"],
    techStack: ["Web Development", "Database"],
    link: "/assets/proyek/TI-2A_Kelompok-4.pdf#page=1",
    image: "/assets/proyek/TI-2A_Kelompok-4.png",
  }
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
