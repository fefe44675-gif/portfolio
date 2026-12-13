import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import { lazy, Suspense } from "react";
import { Reveal, ScreenTransition } from "./components/Transitions";
import { Header } from "./components/Header";
import { editing } from "./lib/content";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Hero } from "./sections/Hero";
import { Trajectory } from "./sections/Path";
import { Project } from "./sections/Project";
import { Skills } from "./sections/Skills";

const EditorBar = lazy(() => import("./components/EditorBar"));

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a href="#conteudo" className="skip" onClick={(e) => { e.preventDefault(); document.getElementById("conteudo")?.focus(); }}>Pular para o conteúdo</a>
        <Header />
        <ScreenTransition />
        <main id="conteudo" tabIndex={-1} className={editing ? "editing pb-44" : "overflow-x-clip"}>
          <Hero />
          <Reveal><About /></Reveal>
          <Reveal><Skills /></Reveal>
          <Reveal><Project /></Reveal>
          <Reveal><Trajectory /></Reveal>
          <Reveal><Contact /></Reveal>
        </main>
        {editing && <Suspense><EditorBar /></Suspense>}
      </MotionConfig>
    </LazyMotion>
  );
}
