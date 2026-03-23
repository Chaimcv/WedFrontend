import Navbar from "@/components/layout/Navbar";
import PlanningWizard from "@/components/wizard/PlanningWizard";

export default function PlanningPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <PlanningWizard />
    </main>
  );
}
