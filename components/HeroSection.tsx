"use client";

import { useRouter } from "next/navigation";

export default function HeroSection() {
  const router = useRouter();

  return (
    <div className="text-center max-w-xl space-y-6 animate-fadeIn">
      <h1 className="text-4xl md:text-5xl font-semibold text-rose-600 tracking-wide">
        Hey Guni ❤️
      </h1>

      <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
        Before you become <span className="font-medium">Dr. Binita 👩‍⚕️</span>
        <br />I need just 2 minutes of your time…
      </p>

      <p className="text-sm text-gray-500">I promise it is worth it.</p>

      <button
        onClick={() => router.push("/future-doctor")}
        className="bg-rose-500 hover:bg-rose-600 text-white px-8 py-3 rounded-full shadow-lg transition duration-300 hover:scale-105"
      >
        Start ❤️
      </button>

      <p className="text-xs text-gray-400 pt-6">Made with ❤️ by Rahul</p>
    </div>
  );
}
