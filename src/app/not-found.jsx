import Link from "next/link";

export const metadata = {
  title: "404 - Page Not Found | Spread Fit Store",
  description:
    "Oops! The page you're looking for doesn't exist. Return to Spread Fit Store's homepage to continue your fitness journey.",
};

export default function NotFoundPage() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-white font-arvo text-black p-4 sm:p-8">
      <div className="container mx-auto">
        <div className="flex justify-center">
          <div className="w-full max-w-3xl text-center">
            <h1 className="text-6xl sm:text-8xl font-bold text-gray-800 -mb-16">
              404
            </h1>

            {/* Background Image with 404 */}
            <div
              className="h-[300px] sm:h-[400px] bg-cover bg-center"
              style={{
                backgroundImage:
                  "url(https://cdn.dribbble.com/users/285475/screenshots/2083086/dribbble_1.gif)",
              }}
            ></div>

            {/* Content Box */}
            <div className="mt-[-20px] sm:mt-[-50px]">
              <h3 className="text-3xl sm:text-5xl font-semibold text-gray-800 mb-4">
                Looks like you&apos;re lost
              </h3>
              <p className="text-base sm:text-lg text-gray-600 mb-6">
                The page you are looking for is not available!
              </p>
              <Link
                href="/"
                className="inline-block bg-green-500 text-white font-semibold text-sm sm:text-base py-2 px-4 sm:px-6 rounded-lg hover:bg-green-600 transition-colors duration-300"
              >
                Go to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
