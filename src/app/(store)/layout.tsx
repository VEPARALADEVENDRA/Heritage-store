import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";

export default function StoreLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex flex-col pb-16 md:pb-0 bg-[var(--surface-base)] relative z-10 shadow-[0_20px_50px_rgba(0,0,0,0.15)]">
        {children}
      </main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
}
