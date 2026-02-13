"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ProposalSection() {
  const router = useRouter();
  const [noPosition, setNoPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);
  const [attempts, setAttempts] = useState(0);

  const moveNoButton = () => {
    const randomTop = Math.floor(Math.random() * 60) + 20; // keep inside vertically
    const randomLeft = Math.floor(Math.random() * 60) + 10; // keep inside horizontally

    setNoPosition({
      top: randomTop,
      left: randomLeft,
    });

    setAttempts((prev) => prev + 1);
  };

  return (
    <div className="relative w-full max-w-md mx-auto text-center min-h-[70vh] flex flex-col justify-center items-center px-4">
      <h2 className="text-2xl font-semibold text-rose-600 mb-6">
        Miss Future Dr. Binita ❤️
      </h2>

      <p className="text-lg text-gray-700 mb-10">Will you be my Valentine?</p>

      {/* Button Container */}
      <div className="relative w-full h-40 flex items-center justify-center">
        {/* YES Button */}
        <button
          onClick={() => router.push("/gift")}
          className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-3 rounded-full shadow-md transition duration-300 hover:scale-105 z-10"
        >
          YES 💖
        </button>

        {/* NO Button */}
        <button
          onMouseEnter={moveNoButton}
          onClick={moveNoButton}
          onTouchStart={moveNoButton}
          style={
            noPosition
              ? {
                  position: "absolute",
                  top: `${noPosition.top}%`,
                  left: `${noPosition.left}%`,
                  transform: "translate(-50%, -50%)",
                }
              : undefined
          }
          className={`bg-gray-300 text-gray-800 px-6 py-3 rounded-full shadow-md transition-all duration-300 ${
            noPosition ? "absolute" : "ml-4"
          }`}
        >
          NO 🙄
        </button>
      </div>

      {/* Messages */}
      {attempts >= 4 ? (
        <p className="absolute bottom-6 text-sm text-gray-500 text-center px-4">
          NEET is tough… but rejecting me is tougher 😌
        </p>
      ) : attempts >= 2 ? (
        <p className="absolute bottom-6 text-sm text-gray-500 text-center px-4">
          You can try… but I won’t give up that easily 😏
        </p>
      ) : null}
    </div>
  );
}
