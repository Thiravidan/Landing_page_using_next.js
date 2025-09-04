export default function Footer() {
  return (
    <footer className="bg-green-900 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Adishtu</h3>
            <p className="text-green-200">
              Crafting guilt-free energy bars with transparency and quality.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">SHOP</h4>
            <ul className="space-y-2 text-green-200">
              <li>Strawberry Energy Bars</li>
              <li>Fig & Apricot Energy Bars</li>
              <li>Coffee Energy Bars</li>
              <li>Peanut Energy Bars</li>
              <li>Cranberry Energy Bars</li>
              <li>Mixed Pack Energy Bars</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">QUICK LINKS</h4>
            <ul className="space-y-2 text-green-200">
              <li>Shipping Policy</li>
              <li>Privacy Policy</li>
              <li>Refund Policy</li>
              <li>Terms of Service</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">CONTACT</h4>
            <ul className="space-y-2 text-green-200">
              <li>query@adishtu.com</li>
              <li>business@adishtu.com</li>
              <li>+91 9361395129</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-green-700 mt-8 pt-8 text-center text-green-200">
          <p>&copy; 2025, Adishtu. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
