import { notFound } from "next/navigation";

// Any unknown URL inside a language (e.g. /az/xyz) shows the localized 404 page.
export default function CatchAll() {
  notFound();
}
