"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AppreciationSection() {
  const router = useRouter();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full max-w-md mx-auto text-center space-y-6 px-4">
      <h2
        className={`text-2xl sm:text-3xl font-semibold text-rose-600 transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        Guni ❤️
      </h2>

      <div
        className={`space-y-4 text-gray-700 text-base leading-relaxed transition-all duration-1000 delay-200 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <p>I see how hard you work… even when nobody else notices.</p>

        <p>Waking up tired… but still choosing discipline.</p>

        <p>Solving questions again and again… even when it feels exhausting.</p>

        <p>And sometimes… doubting yourself quietly.</p>

        <p>
          But what you don’t see is this — your consistency is stronger than
          your doubts.
        </p>

        <p className="font-medium text-rose-500">
          You were never meant to give up. You were meant to become Dr. Binita.
        </p>

        <p className="text-sm text-gray-500">
          And even on days when you feel unsure… I’m completely sure about you.
        </p>
      </div>

      <button
        onClick={() => router.push("/guni-special")}
        className="mt-6 bg-rose-500 hover:bg-rose-600 text-white px-6 py-3 rounded-full shadow-md transition duration-300 hover:scale-105"
      >
        Continue →
      </button>
    </div>
  );
}
