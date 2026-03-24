import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
      <p className="text-xl text-gray-600 mb-8">Page Not Found</p>
      <Link
        href="/"
        className="bg-primary text-white px-6 py-3 rounded-full hover:bg-secondary transition"
      >
        Go Home
      </Link>
    </div>
  );
}
