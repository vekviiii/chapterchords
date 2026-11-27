import { Metadata } from "next";
import Reader from "./components/Reader";

export const metadata: Metadata = {
  title: "Reader",
  description: "Read your favorite content seamlessly.",
};

export default function ReaderPage() {
  return <Reader />;
}
