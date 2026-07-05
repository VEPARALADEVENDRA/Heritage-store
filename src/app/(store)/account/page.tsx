import Link from "next/link";
import { ChevronRight, User, Package, MapPin, CreditCard, LogOut } from "lucide-react";

export default function AccountPage() {
  return (
    <div className="flex flex-col bg-[#FAF9F6] min-h-screen pb-12">
      {/* Breadcrumbs */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4 text-xs text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-[var(--brand-heritage)]">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-[var(--text-main)] font-semibold">My Account</span>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <h1 className="text-2xl font-bold text-[var(--text-main)] mb-6">Account Settings</h1>
        
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <aside className="md:w-64 flex-shrink-0">
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col gap-2">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-[#800020]/5 text-[var(--brand-heritage)] font-bold cursor-pointer">
                <User className="w-5 h-5" /> Profile Details
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-[var(--brand-heritage)] font-medium cursor-pointer transition-colors">
                <Package className="w-5 h-5" /> Orders
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-[var(--brand-heritage)] font-medium cursor-pointer transition-colors">
                <MapPin className="w-5 h-5" /> Addresses
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-[var(--brand-heritage)] font-medium cursor-pointer transition-colors">
                <CreditCard className="w-5 h-5" /> Saved Cards
              </div>
              <hr className="my-2 border-gray-100" />
              <div className="flex items-center gap-3 p-3 rounded-lg text-red-600 hover:bg-red-50 font-medium cursor-pointer transition-colors">
                <LogOut className="w-5 h-5" /> Logout
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            <div className="bg-white p-6 md:p-8 rounded-xl border border-gray-200 shadow-sm">
              <h2 className="text-lg font-bold text-[var(--text-main)] mb-6 border-b pb-4">Profile Details</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">Full Name</label>
                  <div className="border border-gray-300 rounded-lg p-3 text-sm font-medium">Deven User</div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">Mobile Number</label>
                  <div className="border border-gray-300 rounded-lg p-3 text-sm font-medium">+91 98765 43210</div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">Email ID</label>
                  <div className="border border-gray-300 rounded-lg p-3 text-sm font-medium">deven@example.com</div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">Gender</label>
                  <div className="border border-gray-300 rounded-lg p-3 text-sm font-medium">Male</div>
                </div>
              </div>

              <button className="mt-8 bg-[var(--brand-heritage)] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#600018] transition-colors shadow-md">
                Edit Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
