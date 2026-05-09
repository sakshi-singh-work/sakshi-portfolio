import { Header } from "./components/Header/Header";
import { Hero } from "./components/Hero/Hero";
import { About } from "./components/About/About";
import { Experience } from "./components/Experience/Experience";
import { Projects } from "./components/Projects/Projects";
import { Education } from "./components/Education/Education";
import { Contact } from "./components/Contact/Contact";
import { Footer } from "./components/Footer/Footer";
import { TorchEffect } from "./components/TorchEffect/TorchEffect";
import styles from "./App.module.scss";

export default function App() {
  return (
    <div className={styles.app}>
      <TorchEffect />
      <div className={styles.gradient} aria-hidden />
      <Header />
      <main className={styles.main}>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
