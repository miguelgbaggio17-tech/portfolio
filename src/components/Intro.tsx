export default function Intro() {
  const highlights = [
    { title: "Ex-aluno do IFRS", text: "Técnico em Informática para Internet, concluído em 2026" },
    { title: "Estágio na Nuvola Host", text: "Quatro meses no projeto Envolta" },
    { title: "Desenvolvimento web + mobile", text: "Painel administrativo e aplicativo" },
  ];

  return (
    <section id="topo" className="mt-0 grid scroll-mt-24 grid-cols-1 items-center gap-6 border-0 pt-10 sm:grid-cols-[minmax(12rem,0.72fr)_minmax(0,1.55fr)] sm:gap-10 sm:pt-15">
      <img className="aspect-square w-[55%] max-w-48 rounded-full border border-[#343a34] bg-[#101214] object-cover shadow-2xl saturate-[.78] sm:aspect-[4/5] sm:w-full sm:max-w-none sm:rounded-2xl" src="/foto-perfil.jpg" alt="Miguel Baggio" width={240} height={320} />
      <div>
        <h1 className="mb-5 max-w-[13ch] text-[clamp(2.8rem,14vw,4.4rem)] leading-[.99] font-semibold tracking-[-.075em] sm:text-[clamp(2.7rem,8vw,5.4rem)]">Miguel Baggio</h1>
        <p className="mb-4 max-w-2xl text-lg leading-relaxed tracking-tight text-[#f2f4f1] sm:text-xl">
          Sou de Bento Gonçalves, no Rio Grande do Sul, e desenvolvo sistemas web e aplicativos. Terminei o técnico em Informática para Internet no IFRS e estou procurando minha próxima oportunidade de estágio ou vaga júnior.
        </p>
        <p className="mb-4 text-[#bdc2bd]">
          No estágio na Nuvola Host trabalhei no painel web e no app de uma plataforma de eventos. Gosto de entender o problema antes de escrever código, e de aprender com quem já passou por ele.
        </p>
        <p className="mt-5 text-sm font-medium tracking-wide text-[#ed9999]">PHP, Laravel, JavaScript, TypeScript, React, React Native, MySQL, HTML, CSS, Git.</p>
      </div>
      <ul className="col-span-full mt-3 grid list-none grid-cols-1 gap-2 p-0 sm:grid-cols-3">
        {highlights.map((h) => (
          <li key={h.title} className="flex min-h-24 flex-col gap-1 rounded-xl border border-[#272c29] bg-gradient-to-br from-[#151819] to-[#101214] p-4">
            <strong className="text-base tracking-tight text-[#ed9999]">{h.title}</strong>
            <span className="text-[0.82rem] leading-snug text-[#9ba19b]">{h.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
