import Script from "next/script";
import { JoinForm } from "@/components/Forms";
export const metadata = { title: "Become a Member" };
export default function Join() {
  return (
    <>
      <JoinForm />
      <Script type="module" src="/js/join.js" strategy="afterInteractive" />
    </>
  );
}
