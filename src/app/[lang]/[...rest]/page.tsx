import { notFound } from "next/navigation";

/** Any unknown address ends up here and shows the 404 page in the right language. */
export default function UnknownPage() {
  notFound();
}
