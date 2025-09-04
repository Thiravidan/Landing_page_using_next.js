import { Badge } from "@/components/ui/badge";
import { BlogList } from "./BlogList";

export default function BlogsPage() {
  return (
    <main className="min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10 text-center">
          <Badge variant="secondary" className="mb-4">Blogs</Badge>
          <h1 className="text-4xl font-bold text-green-800">Latest Insights</h1>
        </header>

        <BlogList />

        <nav className="flex items-center justify-center gap-2 mt-10">
          <button className="px-3 py-1 rounded border text-green-700 hover:bg-green-50">1</button>
          <button className="px-3 py-1 rounded border text-green-700 hover:bg-green-50">2</button>
          <button className="px-3 py-1 rounded border text-green-700 hover:bg-green-50">3</button>
        </nav>
      </div>
    </main>
  );
}
