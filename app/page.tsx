import LocationPicker from "@/components/LocationPicker";
import { ReactNode } from "react";

export default function HomePage() {
  return (
    <main className="app-container">
      <div className="card">
        <h1>What&apos;s Near Me</h1>
        <p className="subtitle">События рядом с тобой на 3 дня вперёд</p>
        <LocationPicker />
      </div>
    </main>
  );
}
