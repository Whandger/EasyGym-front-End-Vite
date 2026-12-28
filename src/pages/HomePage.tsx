import Introducao from "../components/home/Introducao";
import FrequenciaCalendar from "../components/home/FrequenciaCalendar";
import Presenca from "../components/home/Presenca";
import TreinoSummary from "../components/home/TreinoSummary";
import { useTreinoSummary } from "../hooks/useTreinoSummary";

export default function HomePage() {
  const { training, trainings, selectedIndex, selectTraining } = useTreinoSummary();

  return (
    <div className="space-y-6 animate-eg-fade">
      <Introducao />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 xl:col-span-8 space-y-6 min-w-0">
          <FrequenciaCalendar />
          <TreinoSummary
            trainings={trainings}
            training={training}
            selectedIndex={selectedIndex}
            onSelectTraining={selectTraining}
          />
        </div>

        <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-8">
          <Presenca training={training} />
        </div>
      </div>
    </div>
  );
}