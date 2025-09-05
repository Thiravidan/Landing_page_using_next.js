import { Button } from "@/components/ui/button";

export default function Navigation() {
  return (
    <nav className="bg-white/90 backdrop-blur-md border-b border-green-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-green-800">Adishtu</h1>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            {[
              ["HOME", "#home"],
              ["SHOP", "#shop"],
              ["ABOUT", "#about"],
              ["BLOGS", "/blogs"],
              ["CONTACT", "#contact"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="text-green-700 hover:text-green-900 transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-green-600 hover:after:w-full after:transition-all"
              >
                {label}
              </a>
            ))}
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" className="border-green-200 text-green-700 hover:bg-green-50">Log in</Button>
            <Button className="bg-green-600 hover:bg-green-700">Cart</Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
