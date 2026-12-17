import Header from "./components/Header";
import Intro from "./components/Intro";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Contact from "./components/Contact";

export default function App() {
  return (
    <>
      <Header />
      <main className="mx-auto w-[min(100%-2rem,58rem)] sm:w-[min(100%-3rem,58rem)]">
        <Intro />
        <Experience />
        <Education />
        <Contact />
      </main>
      <footer className="mx-auto w-[min(100%-2rem,58rem)] py-11 text-xs text-[#737b74] sm:w-[min(100%-3rem,58rem)]">Miguel Gabardo Baggio, Bento Gonçalves, RS</footer>
    </>
  );
}
