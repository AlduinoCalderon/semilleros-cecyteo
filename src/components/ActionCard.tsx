import { ReactNode } from "react";

interface ActionCardProps {
  title: string;
  description: string;
  icon: string | ReactNode;
  phase: "phase-1" | "phase-2" | "phase-3";
}

export default function ActionCard({ title, description, icon, phase }: ActionCardProps) {
  return (
    <div className="action-card card-hover">
      <div className={`icon-box ${phase}`}>
        {icon}
      </div>
      <h4>{title}</h4>
      <p>{description}</p>
    </div>
  );
}
