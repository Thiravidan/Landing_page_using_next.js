import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-green-800 mb-4">
            Contact Us
          </h2>
          <p className="text-xl text-green-700">
            Ready to start your healthy snacking journey? Get in touch with us!
          </p>
        </div>
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-green-800 mb-6">Adishtu Life Science</h3>
            <div className="space-y-4 text-green-700">
              <p className="flex items-start">
                <span className="font-semibold mr-2">📍</span>
                Plot no. 52/6, Mela Anuppanadi, Housing Board, TNHB colony, Madurai, Tamil Nadu - 625 009.
              </p>
              <p className="flex items-center">
                <span className="font-semibold mr-2">📞</span>
                +91 9361395129
              </p>
              <p className="flex items-center">
                <span className="font-semibold mr-2">✉️</span>
                query@adishtu.com
              </p>
              <p className="flex items-center">
                <span className="font-semibold mr-2">💼</span>
                business@adishtu.com
              </p>
            </div>
            <div className="mt-8">
              <h4 className="text-lg font-semibold text-green-800 mb-4">Follow Us Today!</h4>
              <div className="flex space-x-4">
                <Button variant="outline" className="border-green-300 text-green-700 hover:bg-green-50">
                  Instagram
                </Button>
                <Button variant="outline" className="border-green-300 text-green-700 hover:bg-green-50">
                  YouTube
                </Button>
              </div>
            </div>
          </div>
          <div>
            <Card className="p-8 border-green-200">
              <h3 className="text-2xl font-bold text-green-800 mb-6">Send us a Message</h3>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-green-700 mb-2">Name</label>
                    <Input placeholder="Enter your name" className="border-green-300" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-green-700 mb-2">Email *</label>
                    <Input type="email" placeholder="Enter your email" className="border-green-300" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-green-700 mb-2">Phone number</label>
                  <Input placeholder="Enter your phone number" className="border-green-300" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-green-700 mb-2">Comment</label>
                  <textarea 
                    className="w-full px-3 py-2 border border-green-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    rows={4}
                    placeholder="Tell us about your inquiry"
                  ></textarea>
                </div>
                <Button type="submit" className="w-full bg-green-600 hover:bg-green-700">
                  Send Message
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
