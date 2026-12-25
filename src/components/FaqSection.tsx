import { HAS_WHATSAPP } from "@/lib/store-config";

export function FaqSection() {
  const questions = [
    {
      question: "Quais iPhones estão na vitrine da H PHONE?",
      answer:
        "A vitrine apresenta modelos das linhas iPhone 17 Pro, 16, 15 e opções seminovas. É possível escolher capacidade e acabamento; os modelos apresentados não confirmam estoque nem condição de um aparelho específico.",
    },
    {
      question: "As imagens mostram aparelhos reais do estoque?",
      answer:
        "Não. As imagens de estúdio e as representações no catálogo são ilustrativas. Fotos e condições do aparelho específico devem ser conferidas antes de uma compra.",
    },
    {
      question: "Como consultar um reparo de iPhone em Ribeirão Preto?",
      answer:
        "A seção de assistência apresenta opções de diagnóstico, tela, bateria e outros reparos. O tipo de peça, orçamento, prazo e garantia dependem de avaliação e confirmação pela loja.",
    },
    {
      question: "Qual é a localização da H PHONE?",
      answer:
        "A vitrine é destinada a Ribeirão Preto, SP. Endereço exato, horário e condições de atendimento ainda precisam ser confirmados.",
    },
    {
      question: "Como consultar a disponibilidade de um modelo?",
      answer: HAS_WHATSAPP
        ? "Selecione o acabamento e a capacidade na vitrine e use o botão de consulta para enviar sua preferência pelo canal oficial."
        : "Selecione o acabamento e a capacidade na vitrine. O canal oficial de consulta ainda está em confirmação; nenhuma disponibilidade é anunciada aqui.",
    },
  ];

  return (
    <section id="perguntas" aria-labelledby="faq-heading" className="scroll-mt-24 border-t border-white/[0.06] bg-[#0D0D0D] py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h2 id="faq-heading" className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Perguntas frequentes
        </h2>
        <div className="mt-8 space-y-3">
          {questions.map(({ question, answer }) => (
            <details key={question} className="card-luxury rounded-2xl px-5 py-4 sm:px-6">
              <summary className="cursor-pointer text-sm font-semibold leading-relaxed text-[#F3E5AB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D4AF37] sm:text-base">
                {question}
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
