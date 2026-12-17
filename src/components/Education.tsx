export default function Education() {
  const education = [
    { title: "Técnico em Informática para Internet e Ensino Médio", place: "IFRS, Campus Bento Gonçalves", period: "fevereiro de 2024 a dezembro de 2026", text: "Back-end e front-end (PHP, Laravel, JavaScript, React), banco de dados, análise de sistemas, interface web, hardware e redes." },
    { title: "Inglês avançado (C1)", place: "Be It Idiomas", period: "desde 2018", text: "" },
    { title: "Redes, montagem e manutenção de computadores, Pacote Office", place: "Infoserv", period: "2021 a 2023", text: "" },
  ];
  return (
    <section id="formacao" className="mt-16 scroll-mt-24 border-t border-[#272c29] pt-9 sm:mt-18">
      <h2 className="mb-7 flex items-center gap-3 text-xl font-semibold tracking-tight before:h-px before:w-5 before:bg-[#e77b7b]">Formação</h2>
      {education.map((e) => (
        <article key={e.title} className="mb-4 rounded-xl border border-[#272c29] bg-gradient-to-br from-[#151819]/90 to-[#101214]/90 p-5 transition duration-200 hover:-translate-y-0.5 hover:border-[#48413f]">
          <h3 className="font-semibold tracking-tight">{e.title}</h3>
          <p className="mt-2 text-xs font-medium tracking-wide text-[#ed9999]">{e.place}, {e.period}</p>
          {e.text && <p className="mt-2 text-[#bdc2bd]">{e.text}</p>}
        </article>
      ))}
    </section>
  );
}
