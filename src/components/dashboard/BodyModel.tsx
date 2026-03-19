import { useState } from "react";

interface BodyPart {
  id: string;
  name: string;
  conditions: string[];
  path: string;
}

const bodyParts: BodyPart[] = [
  { id: "head", name: "Head", conditions: ["Migraine", "Tension headache", "Sinusitis"], path: "M 50,8 C 40,8 32,16 32,26 C 32,36 40,44 50,44 C 60,44 68,36 68,26 C 68,16 60,8 50,8 Z" },
  { id: "chest", name: "Chest", conditions: ["Heart disease", "Asthma", "Bronchitis"], path: "M 35,46 L 65,46 L 68,70 L 32,70 Z" },
  { id: "left-arm", name: "Left Arm", conditions: ["Tennis elbow", "Carpal tunnel", "Strain"], path: "M 32,48 L 24,50 L 16,80 L 12,100 L 18,101 L 26,82 L 30,70 Z" },
  { id: "right-arm", name: "Right Arm", conditions: ["Tennis elbow", "Carpal tunnel", "Strain"], path: "M 68,48 L 76,50 L 84,80 L 88,100 L 82,101 L 74,82 L 70,70 Z" },
  { id: "abdomen", name: "Abdomen", conditions: ["Gastritis", "IBS", "Acid reflux"], path: "M 34,70 L 66,70 L 64,90 L 36,90 Z" },
  { id: "left-leg", name: "Left Leg", conditions: ["Knee pain", "Shin splints", "Varicose veins"], path: "M 36,90 L 48,90 L 46,130 L 44,160 L 34,160 L 36,130 Z" },
  { id: "right-leg", name: "Right Leg", conditions: ["Knee pain", "Shin splints", "Varicose veins"], path: "M 52,90 L 64,90 L 64,130 L 66,160 L 56,160 L 54,130 Z" },
];

interface Props {
  scale?: number;
}

const BodyModel = ({ scale = 1 }: Props) => {
  const [selected, setSelected] = useState<BodyPart | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative" style={{ transform: `scale(${scale})`, transformOrigin: "bottom center" }}>
        <svg viewBox="0 0 100 170" className="w-48 h-auto" xmlns="http://www.w3.org/2000/svg">
          {bodyParts.map((part) => (
            <path
              key={part.id}
              d={part.path}
              className={`cursor-pointer transition-all duration-200 ${
                selected?.id === part.id
                  ? "fill-primary stroke-primary"
                  : hovered === part.id
                  ? "fill-primary/40 stroke-primary"
                  : "fill-primary/15 stroke-primary/40"
              }`}
              strokeWidth="0.5"
              onClick={() => setSelected(selected?.id === part.id ? null : part)}
              onMouseEnter={() => setHovered(part.id)}
              onMouseLeave={() => setHovered(null)}
            />
          ))}
        </svg>
      </div>

      {selected && (
        <div className="glass rounded-lg p-4 w-full max-w-xs animate-in fade-in slide-in-from-bottom-2">
          <h4 className="font-display font-semibold text-primary mb-2">{selected.name}</h4>
          <p className="text-xs text-muted-foreground mb-2">Common conditions:</p>
          <div className="flex flex-wrap gap-1.5">
            {selected.conditions.map((c) => (
              <span key={c} className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                {c}
              </span>
            ))}
          </div>
        </div>
      )}

      {!selected && hovered && (
        <p className="text-xs text-muted-foreground animate-in fade-in">
          Click to see conditions for {bodyParts.find((p) => p.id === hovered)?.name}
        </p>
      )}
    </div>
  );
};

export default BodyModel;
