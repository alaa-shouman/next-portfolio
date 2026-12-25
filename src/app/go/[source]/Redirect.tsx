"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

// The short delay lets Vercel Analytics record this /go/* page view before the replace.
const Redirect = ({ to }: { to: string }) => {
  const router = useRouter();
  useEffect(() => {
    const timer = setTimeout(() => router.replace(to), 400);
    return () => clearTimeout(timer);
  }, [router, to]);
  return null;
};

export default Redirect;
