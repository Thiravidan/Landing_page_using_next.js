import { Card, CardHeader, CardTitle } from "@/components/ui/card";

export default function FeaturesSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-green-800 mb-4">
            Why Choose Adishtu Energy Bars?
          </h2>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          <Card className="text-center border-green-200">
            <CardHeader>
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚫</span>
              </div>
              <CardTitle className="text-red-600">NO ADDED CHEMICALS</CardTitle>
            </CardHeader>
          </Card>
          <Card className="text-center border-green-200">
            <CardHeader>
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌿</span>
              </div>
              <CardTitle className="text-orange-600">NO ARTIFICIAL FLAVOURS</CardTitle>
            </CardHeader>
          </Card>
          <Card className="text-center border-green-200">
            <CardHeader>
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🍯</span>
              </div>
              <CardTitle className="text-yellow-600">NO ADDED SUGAR</CardTitle>
            </CardHeader>
          </Card>
          <Card className="text-center border-green-200">
            <CardHeader>
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔄</span>
              </div>
              <CardTitle className="text-blue-600">NO ADDED PRESERVATIVES</CardTitle>
            </CardHeader>
          </Card>
        </div>
      </div>
    </section>
  );
}
