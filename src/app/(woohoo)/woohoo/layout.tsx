import WoohooHeader from "@/components/woohoo/WoohooHeader";
import WoohooFooter from "@/components/woohoo/WoohooFooter";

export default function WoohooLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <WoohooHeader />
      <main className="flex-1 flex flex-col">
        {children}
      </main>
      <WoohooFooter />
    </div>
  );
}
