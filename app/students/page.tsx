import type { Metadata } from "next";
import StudentManager from "./StudentManager";

export const metadata: Metadata = {
  title: "Student Profile Management System",
  description:
    "WAF-II Experiential Learning Project 2 — Student registration and profile management.",
};

export default function StudentsPage() {
  return <StudentManager />;
}
