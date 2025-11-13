import Accordion, { AccordionItem } from './Acoordion';
import Container from './Container';

const FAQ_ITEMS = [
  {
    id: 1,
    title: 'A Roda da Vida é um teste gratuito?',
    content:
      'A Roda da Vida é uma ferramenta de autoavaliação que ajuda a identificar áreas da vida que precisam de mais atenção e equilíbrio.',
  },
  {
    id: 2,
    title: 'Qual o meu compromisso após preencher a Roda da Vida?',
    content:
      'Não há compromisso algum! Você pode preencher a Roda da Vida sem qualquer obrigação de continuar ou adquirir qualquer serviço adicional.',
  },
  {
    id: 3,
    title: 'Como receberei meu resultado?',
    content:
      'Após preencher a Roda da Vida, você receberá um diagnóstico personalizado por e-mail, destacando suas áreas de equilíbrio e aquelas que podem precisar de mais atenção.',
  },
  {
    id: 4,
    title: 'A Roda da Vida me ajudará a aprofundar minha espiritualidade?',
    content:
      'Sim! A Roda da Vida é uma ferramenta que pode ajudar a identificar áreas da vida que podem se beneficiar de uma abordagem mais espiritual ou consciente.',
  },
  {
    id: 5,
    title: 'Eu preciso ser espiritualizado para usar a Roda da Vida?',
    content:
      'Não, a Roda da Vida é uma ferramenta universal que pode ser usada por qualquer pessoa, independentemente de suas crenças espirituais.',
  },
  {
    id: 6,
    title: 'O resultado do diagnóstico é instantâneo?',
    content:
      'Sim! Após preencher a Roda da Vida, você receberá seu diagnóstico personalizado imediatamente por e-mail.',
  },
  {
    id: 7,
    title: 'Há algum custo escondido para ter acesso ao meu diagnóstico?',
    content:
      'Não, o diagnóstico é totalmente gratuito e não há custos adicionais ou taxas escondidas.',
  },
  {
    id: 8,
    title: 'Qual o meu compromisso após preencher a Roda da Vida?',
    content:
      'Não há compromisso algum! Você pode preencher a Roda da Vida sem qualquer obrigação de continuar ou adquirir qualquer serviço adicional.',
  },
  {
    id: 9,
    title: 'Como posso ter certeza de que essa ferramenta é confiável?',
    content:
      'A Roda da Vida é uma ferramenta amplamente reconhecida e utilizada por profissionais de desenvolvimento pessoal e coaching em todo o mundo. Ela é baseada em princípios psicológicos sólidos e tem ajudado muitas pessoas a alcançar um maior equilíbrio em suas vidas.',
  },
  {
    id: 10,
    title: 'Quanto tempo preciso esperar para receber meu resultado?',
    content:
      'O diagnóstico é enviado instantaneamente para o seu e-mail assim que você completa a Roda da Vida.',
  },
  {
    id: 11,
    title: 'Camila Capel tem credenciais para desenvolver essa metodologia?',
    content:
      'Sim! Camila Capel é uma coach certificada com vasta experiência em desenvolvimento pessoal e espiritualidade. Ela desenvolveu a metodologia da Roda da Vida com base em anos de prática e estudo na área.',
  },
];

export default function Faq() {
  const defaultItems: AccordionItem[] = [
    {
      id: 1,
      title: 'Como funciona a Roda da Vida?',
      content:
        'A Roda da Vida é uma ferramenta simples e poderosa que te ajuda a visualizar as áreas mais importantes da sua vida. Ao preencher a roda, você terá uma visão clara de onde está equilibrado e onde precisa de atenção.',
    },
  ];

  const accordionItems = FAQ_ITEMS || defaultItems;
  return (
    <section id='faq'>
      <Container>
        <div className='flex w-full flex-col items-center justify-center gap-14'>
          <h2 className='font-playfairDisplay text-[4rem] leading-[120%]'>
            Perguntas <span className='italic'>Frequentes</span>
          </h2>
          <ul className='flex w-full flex-col'>
            {accordionItems.map(item => (
              <li
                key={item.id}
                className='border-ds-gray-300 flex w-full justify-center border-t last:border-b'
              >
                <Accordion
                  items={{
                    content: item.content,
                    id: item.id,
                    title: item.title,
                  }}
                />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
