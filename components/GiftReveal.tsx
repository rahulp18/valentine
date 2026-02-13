"use client";

export default function GiftReveal() {
  const driveLink =
    "https://drive.google.com/drive/folders/1vuZLcBynfxidGyyKOzhknO6C-23aLhB9?usp=sharing";

  return (
    <div className="w-full max-w-md mx-auto text-center space-y-6">
      <h2 className="text-2xl font-semibold text-rose-600">
        I knew my topper would choose correctly 💖
      </h2>

      <p className="text-gray-700 leading-relaxed">
        Since you`re preparing to save lives, I want to support your dream.
      </p>

      <div className="bg-white rounded-xl shadow-lg p-6 space-y-4">
        <h3 className="font-semibold text-lg text-rose-500">
          🎁 10 Years NEET PYQ Collection
        </h3>

        <p className="text-sm text-gray-600">For Dr. Binita 👩‍⚕️</p>

        <a
          href={driveLink}
          target="_blank"
          className="inline-block bg-rose-500 hover:bg-rose-600 text-white px-6 py-3 rounded-full shadow-md transition duration-300 hover:scale-105"
        >
          Open Your Gift ❤️
        </a>
      </div>

      <p className="text-sm text-gray-500 pt-6">
        Next Valentine’s… we celebrate after your AIR rank.
      </p>

      <p className="text-xs text-gray-400">Dr. Binita – Loading… ❤️</p>
    </div>
  );
}
