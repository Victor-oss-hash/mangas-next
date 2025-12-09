"use client";
import "./button.css";
import { useRouter } from "next/navigation";

export default function Button({ label, link }) {
  const router = useRouter();

  function handleClick() {
    router.push(link);
  }

  return (
    <button className="my-button" onClick={handleClick}>
      {label}
    </button>
  );
}
