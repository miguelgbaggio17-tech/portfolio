export default function Experience() {
  const experiences = [
    { role: "Estagiário de desenvolvimento", place: "Nuvola Host", period: "março a julho de 2026", description: "Trabalhei no Envolta, uma plataforma para gerenciar e divulgar eventos. Participei do desenvolvimento de funcionalidades tanto no painel administrativo web quanto no aplicativo mobile." },
    { role: "Vendas e enoturismo", place: "Vinícola Larentis", period: "desde maio de 2025", description: "Apresento e vendo os produtos da vinícola e conduzo degustações. Foi onde mais treinei comunicação e atendimento ao cliente." },
    { role: "Editor multimídia", place: "IFRS, Sopro Podcast", period: "abril a novembro de 2025", description: "Editei conteúdos do Sopro Podcast, que leva pesquisa científica ao público em formato de podcast." },
  ];
  return (
    <section id="experiencia" className="mt-16 scroll-mt-24 border-t border-[#272c29] pt-9 sm:mt-18">
      <h2 className="mb-7 flex items-center gap-3 text-xl font-semibold tracking-tight before:h-px before:w-5 before:bg-[#e77b7b]">Experiência</h2>
      {experiences.map((e) => (
        <article key={e.role + e.place} className="mb-4 rounded-xl border border-[#272c29] bg-gradient-to-br from-[#151819]/90 to-[#101214]/90 p-5 transition duration-200 hover:-translate-y-0.5 hover:border-[#48413f]">
          <h3 className="font-semibold tracking-tight">{e.role}, {e.place}</h3>
          <p className="mt-2 text-xs font-medium tracking-wide text-[#ed9999]">{e.period}</p>
          <p className="mt-2 text-[#bdc2bd]">{e.description}</p>
        </article>
      ))}
      <p className="text-[#bdc2bd]">Meus projetos de estudo estão no{" "}<a className="text-[#ed9999] underline decoration-[#ed9999]/40 underline-offset-4 hover:text-[#f4b4b4]" href="https://github.com/miguelgbaggio17-tech" target="_blank" rel="noreferrer">GitHub</a>.</p>
    </section>
  );
}
