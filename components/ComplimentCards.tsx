"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ComplimentCards() {
  const router = useRouter();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full max-w-md mx-auto text-center space-y-6 px-4">
      <h2 className="text-2xl font-semibold text-rose-600">
        What I Truly Love About You 💖
      </h2>

      <div className="space-y-4">
        <div
          className={`bg-white rounded-xl shadow-md p-4 transition-all duration-700 ${
            show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <p className="font-medium text-gray-800">
            🌸 You are cute, gorgeous, simple… and beautifully genuine.
          </p>
        </div>

        <div
          className={`bg-white rounded-xl shadow-md p-4 transition-all duration-700 delay-200 ${
            show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <p className="font-medium text-gray-800">
            🤍 You are loyal, lovable, and pure at heart.
          </p>
        </div>

        <div
          className={`bg-white rounded-xl shadow-md p-4 transition-all duration-700 delay-300 ${
            show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <p className="font-medium text-gray-800">
            🦋 You had the courage to choose love… even when it wasn’t the
            easiest choice.
          </p>
        </div>

        <div
          className={`bg-white rounded-xl shadow-md p-4 transition-all duration-700 delay-500 ${
            show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <p className="font-medium text-gray-800">
            📚 You are well-educated, grounded, respectful, and always striving
            to become something in life.
          </p>
        </div>

        <div
          className={`bg-white rounded-xl shadow-md p-4 transition-all duration-700 delay-700 ${
            show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <p className="font-medium text-rose-500">
            ✨ And no matter what path you choose — doctor or anything else —
            you will always be extraordinary.
          </p>
        </div>
      </div>

      <button
        onClick={() => router.push("/question")}
        className="mt-6 bg-rose-500 hover:bg-rose-600 text-white px-6 py-3 rounded-full shadow-md transition duration-300 hover:scale-105"
      >
        One Important Question →
      </button>
    </div>
  );
}
