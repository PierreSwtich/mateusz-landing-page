"use client";

import { useState } from "react";
import { Elevator } from "@lucasmarkes/hairline/react";
import { stages } from "@/content/process";

// The four stages as a Hairline figure: four floors beside an open shaft, the pointer's height
// picks a floor and the car travels there. The read-out names the stage under the pointer.
// It is a diagram of the real process (named as one in its label), drawn in the page's own tokens.
export function ProcessFigure() {
  const [read, setRead] = useState<string>("");
  const floor = parseInt(read.replace(/\D/g, ""), 10);
  const stage = Number.isFinite(floor) && floor >= 1 && floor <= 4 ? stages[floor - 1] : null;
  return (
    <figure className="process-figure" aria-describedby="process-figure-read">
      <Elevator
        className="hairline"
        theme="light"
        intensity={0.6}
        label="Schemat czterech etapów współpracy jako winda z czterema piętrami: rozmowa wstępna, konsultacja, prowadzenie sprawy, zakończenie"
        onRead={setRead}
      />
      <figcaption id="process-figure-read">
        {stage ? `Etap ${stage.n}: ${stage.title}` : "Cztery etapy, od rozmowy do rozliczenia"}
      </figcaption>
    </figure>
  );
}
