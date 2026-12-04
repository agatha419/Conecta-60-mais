window.NEWS_EDUCATION = {
  steps: [
    { title: 'Confira a fonte', text: 'Veja quem publicou a informação. Procure o nome do veículo, da instituição ou do autor e consulte a publicação original.' },
    { title: 'Confira a data', text: 'Uma notícia antiga pode estar circulando como se fosse atual. Confira quando o fato aconteceu e quando foi publicado.' },
    { title: 'Leia além do título', text: 'O título pode ser exagerado ou não representar o conteúdo completo. Leia a notícia inteira antes de tirar conclusões.' },
    { title: 'Procure outras fontes confiáveis', text: 'Veja se veículos jornalísticos e instituições reconhecidas também publicaram a informação. Compare o que dizem e procure fontes independentes.' },
    { title: 'Confira imagens e vídeos', text: 'Uma imagem ou um vídeo verdadeiro pode ser antigo, estar fora de contexto ou ter sido alterado. Procure a publicação original e outras referências.' },
    { title: 'Desconfie de mensagens alarmantes', text: 'Frases como “compartilhe antes que apaguem”, promessas extraordinárias e pedidos urgentes de encaminhamento são sinais para investigar melhor. Sozinhos, esses sinais não provam que a informação seja falsa.' }
  ],
  cases: [
    {
      message: 'A biblioteca do bairro fictício Vila Serena abrirá no sábado para uma feira de livros.',
      evidence: 'Neste exercício, o aviso original da biblioteca fictícia e a agenda de um jornal local fictício apresentam a mesma data e o mesmo evento.',
      result: 'Informação confirmada pelas fontes consultadas.',
      lesson: 'Procure a publicação original, a data e uma fonte independente. Este resultado vale apenas para a situação imaginária.'
    },
    {
      message: 'A biblioteca de Vila Serena será fechada para sempre amanhã.',
      evidence: 'Neste exercício, a biblioteca fictícia publicou um aviso dizendo que não fechará; o jornal local fictício também confirmou que o horário continua normal.',
      result: 'Informação desmentida por evidências confiáveis.',
      lesson: 'Procure o aviso original da instituição e outras fontes independentes. Neste exemplo fictício, elas contradizem a mensagem.'
    },
    {
      message: 'Um familiar encaminhou uma mensagem dizendo que a feira de Vila Serena foi cancelada.',
      evidence: 'Neste exercício, não há aviso de cancelamento na biblioteca fictícia nem confirmação no jornal local fictício.',
      result: 'Informação que ainda não foi confirmada.',
      lesson: 'Procure atualizações na fonte original e em outras fontes. Mesmo quando um familiar compartilha, não há confirmação suficiente; espere antes de encaminhar.'
    }
  ],
  choices: [
    { text: 'Procurar a fonte original, a data e outras evidências', feedback: 'Boa escolha. Conferir antes de encaminhar ajuda a entender o que se sabe.' },
    { text: 'Compartilhar porque a mensagem parece verdadeira', feedback: 'É compreensível querer avisar, mas a aparência não comprova a informação. Primeiro procure evidências.' },
    { text: 'Compartilhar porque alguém conhecido enviou', feedback: 'Pessoas conhecidas também podem receber informações incorretas. Confira antes de encaminhar.' }
  ]
};
