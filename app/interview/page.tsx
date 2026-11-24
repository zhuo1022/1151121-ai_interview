import type { Metadata } from "next";
import { InterviewSimulator } from "../_components/interview-simulator";

export const metadata: Metadata = {
  title: "開始面試",
};

export default function InterviewPage() {
  return <InterviewSimulator />;
}
