export default function Contact() {
  return (
    <section id="contato" className="mt-16 scroll-mt-24 border-t border-[#272c29] pt-9 sm:mt-18">
      <h2 className="mb-7 flex items-center gap-3 text-xl font-semibold tracking-tight before:h-px before:w-5 before:bg-[#e77b7b]">Contato</h2>
      <p className="text-[#bdc2bd]">Pode me escrever para falar de vagas, projetos ou só trocar ideia.</p>
      <ul className="mt-6 grid list-none grid-cols-1 gap-2.5 p-0 sm:grid-cols-2">
        <li className="rounded-[0.65rem] border border-[#272c29] bg-[#101214] p-4 text-sm text-[#9ba19b]">Email: <a className="text-[#ed9999] underline decoration-[#ed9999]/40 underline-offset-4" href="mailto:miguelgbaggio17@gmail.com">miguelgbaggio17@gmail.com</a></li>
        <li className="rounded-[0.65rem] border border-[#272c29] bg-[#101214] p-4 text-sm text-[#9ba19b]">WhatsApp: <a className="text-[#ed9999] underline decoration-[#ed9999]/40 underline-offset-4" href="https://wa.me/5554992707985" target="_blank" rel="noreferrer">(54) 99270-7985</a></li>
        <li className="rounded-[0.65rem] border border-[#272c29] bg-[#101214] p-4 text-sm text-[#9ba19b]">LinkedIn: <a className="text-[#ed9999] underline decoration-[#ed9999]/40 underline-offset-4" href="https://www.linkedin.com/in/miguel-baggio-284281398/" target="_blank" rel="noreferrer">miguel-baggio</a></li>
        <li className="rounded-[0.65rem] border border-[#272c29] bg-[#101214] p-4 text-sm text-[#9ba19b]">GitHub: <a className="text-[#ed9999] underline decoration-[#ed9999]/40 underline-offset-4" href="https://github.com/miguelgbaggio17-tech" target="_blank" rel="noreferrer">miguelgbaggio17-tech</a></li>
      </ul>
    </section>
  );
}
