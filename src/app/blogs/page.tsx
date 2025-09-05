import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BlogList } from "./BlogList";
import { ArrowLeft, Search, Filter } from "lucide-react";

export default function BlogsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/5 to-emerald-600/5"></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-6">
            <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200 px-4 py-2 text-sm font-medium">
              📚 Knowledge Hub
            </Badge>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-green-800 via-green-700 to-emerald-800 bg-clip-text text-transparent mb-6">
            Latest Insights
          </h1>
          <p className="text-xl text-green-600 max-w-3xl mx-auto mb-8 leading-relaxed">
            Discover expert insights on nutrition, wellness, and the science behind healthy living. 
            Stay informed with our latest research and practical tips.
          </p>
          
          {/* Search and Filter Bar */}
          <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-green-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search articles..." 
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-green-200 bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-green-800 placeholder-green-400"
              />
            </div>
            <Button variant="outline" className="border-green-200 text-green-700 hover:bg-green-50 px-6 py-3 rounded-xl">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <BlogList />

          {/* Pagination */}
          <nav className="flex items-center justify-center gap-2 mt-16">
            <Button variant="outline" size="sm" className="border-green-200 text-green-700 hover:bg-green-50">
              <ArrowLeft className="w-4 h-4 mr-1" />
              Previous
            </Button>
            <div className="flex items-center gap-1">
              <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">1</Button>
              <Button variant="outline" size="sm" className="border-green-200 text-green-700 hover:bg-green-50">2</Button>
              <Button variant="outline" size="sm" className="border-green-200 text-green-700 hover:bg-green-50">3</Button>
            </div>
            <Button variant="outline" size="sm" className="border-green-200 text-green-700 hover:bg-green-50">
              Next
              <ArrowLeft className="w-4 h-4 ml-1 rotate-180" />
            </Button>
          </nav>
        </div>
      </main>
    </div>
  );
}
