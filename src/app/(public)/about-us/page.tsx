import type { Metadata } from "next";
import { AboutClient } from "./AboutClient";

export const metadata: Metadata = {
  title: "About — EWU Innovators",
  description:
    "EWU Innovators is a student-run technology and research community at East West University working across web, mobile, cyber security and robotics.",
};

export default function AboutPage() {
  return <AboutClient />;
}
