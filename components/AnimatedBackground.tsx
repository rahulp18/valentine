export default function AnimatedBackground({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-linear-to-br from-rose-100 via-pink-100 to-orange-100 flex items-center justify-center px-6">
      {children}
    </div>
  );
}
