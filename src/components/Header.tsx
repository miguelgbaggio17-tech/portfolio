export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-white/[0.07] bg-[#090a0b]/85 backdrop-blur-xl">
      <div className="mx-auto flex w-[min(100%-2rem,58rem)] flex-col gap-2.5 py-3.5 sm:w-[min(100%-3rem,58rem)] sm:flex-row sm:items-center sm:justify-between">
        <a className="text-[0.96rem] font-bold tracking-tight text-[#f2f4f1] no-underline" href="#topo">Miguel Baggio</a>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-[0.82rem]">
          <a className="text-[#a6ada7] no-underline transition-colors hover:text-[#ed9999]" href="#experiencia">Experiência</a>
          <a className="text-[#a6ada7] no-underline transition-colors hover:text-[#ed9999]" href="#formacao">Formação</a>
          <a className="text-[#a6ada7] no-underline transition-colors hover:text-[#ed9999]" href="#contato">Contato</a>
        </nav>
      </div>
    </header>
  );
}
