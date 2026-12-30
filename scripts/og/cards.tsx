/** Draws the share image of every course. `make.mjs` takes a picture of each card. */
import { createRoot } from "react-dom/client";
import { ChalkDrawing, type DrawingName } from "@/components/ChalkDrawing";
import { courses } from "@/data/courses";
import logo from "@/assets/logo.svg";
import "@/index.css";

interface CardProps { id: string; title: string; text: string; drawing: DrawingName }

const cards: CardProps[] = [
  { id: "all", title: "Courses", text: "Artificial intelligence, robotics, space technology, security and more.", drawing: "network" },
  ...courses.flatMap(({ id, title, summary, drawing }) => (summary ? [{ id, title, text: summary, drawing }] : [])),
];

const Card = ({ id, title, text, drawing }: CardProps) => (
  <div data-card={id} className={`card ${id === "blood-language" ? "blood" : "ink"}`}>
    <div className="brand"><img src={logo} alt="" />Anoneurx University</div>
    <ChalkDrawing name={drawing} className="drawing" />
    <div className="words">
      <p className="title">{title}</p>
      <p className="text">{text}</p>
    </div>
  </div>
);

createRoot(document.getElementById("root")!).render(<>{cards.map((card) => <Card key={card.id} {...card} />)}</>);
