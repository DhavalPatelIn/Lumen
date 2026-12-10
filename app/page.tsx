import HomeSections from "./components/HomeSections";
import ServicesSection from "./components/ServicesSection";
import DataSection from "./components/DataSection";

export default function Home() {
  return (
    <div className="w-full">
      <HomeSections />
      <ServicesSection inlineLoader previewLimit={3} />
      <DataSection embedded previewLimit={6} inlineLoader />
    </div>
  );
}
