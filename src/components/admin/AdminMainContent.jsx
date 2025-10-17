export default function MainContent({ children }) {
  return (
    <main className="flex-1 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">{children}</div>
    </main>
  );
}