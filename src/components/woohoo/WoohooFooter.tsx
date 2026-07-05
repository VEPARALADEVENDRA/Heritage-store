export default function WoohooFooter() {
  return (
    <footer className="bg-[#111111] text-white pt-16 pb-8 border-t border-gray-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <h4 className="font-bold mb-4 text-gray-300">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-500 font-medium">
              <li className="hover:text-white cursor-pointer transition-colors">Gift Cards</li>
              <li className="hover:text-white cursor-pointer transition-colors">Corporate Gifting</li>
              <li className="hover:text-white cursor-pointer transition-colors">Offers</li>
              <li className="hover:text-white cursor-pointer transition-colors">Track Order</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-gray-300">About Us</h4>
            <ul className="space-y-2 text-sm text-gray-500 font-medium">
              <li className="hover:text-white cursor-pointer transition-colors">About Pine Labs</li>
              <li className="hover:text-white cursor-pointer transition-colors">Terms of Use</li>
              <li className="hover:text-white cursor-pointer transition-colors">Privacy Policy</li>
              <li className="hover:text-white cursor-pointer transition-colors">Contact Us</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-gray-300">Top Brands</h4>
            <ul className="space-y-2 text-sm text-gray-500 font-medium">
              <li className="hover:text-white cursor-pointer transition-colors">Amazon Pay</li>
              <li className="hover:text-white cursor-pointer transition-colors">Flipkart</li>
              <li className="hover:text-white cursor-pointer transition-colors">Myntra</li>
              <li className="hover:text-white cursor-pointer transition-colors">BigBasket</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-gray-300">Need Help?</h4>
            <p className="text-sm text-gray-500 font-medium mb-4">
              Call us at: <span className="text-white font-bold">1800-419-4438</span><br/>
              (9am to 11pm)
            </p>
            <p className="text-sm text-gray-500 font-medium">
              Email: <span className="text-white font-bold">support@woohoo.in</span>
            </p>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
          <p>© 2026 Pine Labs Private Limited. All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex items-center gap-4">
            <span>Secured By</span>
            <div className="font-bold text-gray-400">PCI DSS COMPLIANT</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
