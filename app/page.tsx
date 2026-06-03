import { Navbar } from "./_components/Navbar";
import { HeroSection } from "./_components/HeroSection";
import { LatestRoles } from "./_components/LatestRoles";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <LatestRoles />
      </main>
    </>
  );
}
