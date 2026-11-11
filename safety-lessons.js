window.SAFETY_LESSONS = [
  {
    id: 'whatsapp', title: 'Mensagem suspeita no WhatsApp', icon: 'message-circle',
    situation: 'Você recebe uma mensagem de alguém que diz conhecer você, mas está usando outro número e pede ajuda com urgência.',
    example: '“Mudei de número. Preciso da sua ajuda agora!”',
    warning: 'Um número diferente e a pressão para agir rapidamente são sinais para conferir antes de responder.',
    question: 'O que você faria antes de responder?',
    choices: ['Confiaria imediatamente', 'Confirmaria por outro meio'],
    feedback: ['Mesmo que a mensagem pareça familiar, outra pessoa pode estar se passando por alguém conhecido.', 'Confirmar por outro meio ajuda a verificar quem realmente enviou a mensagem.'],
    advice: 'Não envie dinheiro nem informações. Fale com a pessoa usando um número que você já conhecia ou converse pessoalmente. Você também pode bloquear e denunciar a conversa no aplicativo.'
  },
  {
    id: 'links', title: 'Links desconhecidos', icon: 'link',
    situation: 'Chega uma mensagem dizendo que você precisa abrir um endereço para resolver um problema urgente.',
    example: '“Seu acesso será bloqueado! Abra este link.”',
    warning: 'Mensagens que criam medo ou pressa para abrir um link merecem atenção, mesmo quando parecem oficiais.',
    question: 'Qual é a atitude mais segura?',
    choices: ['Abrir o link para conferir', 'Não abrir e verificar pelo canal oficial'],
    feedback: ['Abrir um link desconhecido pode levar a uma página falsa. É mais seguro não tocar nele.', 'Não abrir o link e procurar o serviço por um canal que você já conhece ajuda a evitar páginas falsas.'],
    advice: 'Não toque no link nem responda à mensagem. Entre no aplicativo oficial que você já usa ou procure o telefone oficial por conta própria. Se abriu o link e informou dados, contate a instituição pelos canais oficiais.'
  },
  {
    id: 'dinheiro', title: 'Pedido inesperado de dinheiro', icon: 'hand-coins',
    situation: 'Uma pessoa diz ser alguém próximo e pede uma transferência urgente, dizendo que não pode atender uma ligação.',
    example: '“Estou em apuros. Faça uma transferência agora.”',
    warning: 'Urgência, pedido de dinheiro e dificuldade para confirmar a identidade são sinais de alerta.',
    question: 'O que fazer antes de enviar dinheiro?',
    choices: ['Transferir imediatamente', 'Confirmar diretamente com a pessoa'],
    feedback: ['É compreensível querer ajudar, mas confirme a identidade antes de enviar qualquer valor.', 'Confirmar diretamente com a pessoa por um contato que você já conhece é uma boa forma de se proteger.'],
    advice: 'Ligue para o número que você já tinha ou procure a pessoa pessoalmente. Não use apenas o contato enviado na mensagem. Se já transferiu, procure seu banco imediatamente pelos canais oficiais.'
  },
  {
    id: 'ligacoes', title: 'Ligação de um suposto banco ou empresa', icon: 'phone',
    situation: 'Uma pessoa liga dizendo trabalhar em uma instituição e pede que você faça uma transferência para proteger sua conta.',
    example: '“Sua conta está em risco. Transfira seu dinheiro agora.”',
    warning: 'Uma ligação inesperada com pedido urgente de transferência pode ser uma tentativa de golpe.',
    question: 'O que você pode fazer?',
    choices: ['Seguir as instruções da ligação', 'Desligar e ligar para o canal oficial'],
    feedback: ['Mesmo que a pessoa pareça profissional, não faça transferências orientadas por uma ligação inesperada.', 'Desligar e entrar em contato por um número oficial que você procurou ajuda a confirmar a situação.'],
    advice: 'Encerre a ligação. Use outro aparelho ou aguarde a linha ficar livre e ligue para o número no verso do cartão ou no aplicativo oficial. Não siga instruções para instalar programas ou transferir dinheiro.'
  },
  {
    id: 'senhas', title: 'Pedidos de senhas ou códigos', icon: 'key-round',
    situation: 'Você recebe um pedido para informar uma senha ou um código que chegou ao seu celular.',
    example: '“Me passe o código que acabou de chegar.”',
    warning: 'Senhas e códigos de verificação podem permitir que outra pessoa entre nas suas contas.',
    question: 'Você compartilharia esse código?',
    choices: ['Compartilharia para ajudar', 'Não compartilharia'],
    feedback: ['Mesmo quando o pedido parece vir de alguém conhecido, não compartilhe senhas ou códigos.', 'Não compartilhar senhas ou códigos ajuda a manter suas contas protegidas.'],
    advice: 'Não informe a senha nem o código. Confirme qualquer pedido pelo canal oficial. Se já compartilhou, altere a senha pelo aplicativo oficial e procure a instituição ou o suporte oficial imediatamente.'
  },
  {
    id: 'premios', title: 'Falsas promoções e prêmios', icon: 'gift',
    situation: 'Uma mensagem diz que você ganhou um prêmio, mas pede um pagamento ou dados para recebê-lo.',
    example: '“Você ganhou! Pague uma taxa para receber.”',
    warning: 'Promessas inesperadas e pedidos de pagamento ou dados para liberar um prêmio são sinais de alerta.',
    question: 'Como agir diante dessa mensagem?',
    choices: ['Pagar a taxa para receber', 'Confirmar a promoção por conta própria'],
    feedback: ['Pagar uma taxa não garante um prêmio e pode causar prejuízo.', 'Consultar os canais oficiais por conta própria ajuda a verificar se a promoção existe.'],
    advice: 'Não pague, não envie dados e não abra links da mensagem. Procure a empresa usando seu aplicativo ou telefone oficial e confirme se a promoção é verdadeira.'
  },
  {
    id: 'pagamentos', title: 'Pagamentos e transferências', icon: 'credit-card',
    situation: 'Antes de pagar ou fazer uma transferência, aparece um destinatário que você não reconhece.',
    example: '“Confirme o pagamento para um destinatário desconhecido.”',
    warning: 'Um nome ou destino que não corresponde ao combinado é um motivo para parar e conferir.',
    question: 'O que fazer antes de confirmar?',
    choices: ['Confirmar mesmo sem reconhecer', 'Parar e conferir o destinatário'],
    feedback: ['Confirmar sem reconhecer o destino pode enviar dinheiro para a pessoa errada.', 'Conferir o destinatário e o valor antes de confirmar ajuda a evitar prejuízos.'],
    advice: 'Cancele se houver dúvida. Confirme os dados com o destinatário por um contato que você já conhece e revise as informações no aplicativo oficial. Se já pagou, entre em contato com seu banco imediatamente.'
  },
  {
    id: 'dados', title: 'Proteção de dados pessoais', icon: 'id-card',
    situation: 'Uma mensagem oferece um serviço e pede fotos de documentos e informações pessoais antes de explicar quem está solicitando.',
    example: '“Envie uma foto do seu documento para continuar.”',
    warning: 'Pedidos inesperados de documentos ou dados pessoais podem ser usados para se passar por você.',
    question: 'Qual é a opção mais segura?',
    choices: ['Enviar os dados imediatamente', 'Verificar quem está pedindo'],
    feedback: ['Enviar documentos sem verificar o pedido pode expor seus dados.', 'Verificar a identidade de quem pede e a necessidade dos dados é uma atitude cuidadosa.'],
    advice: 'Não envie documentos nem informações pela mensagem. Procure o serviço por um canal oficial e pergunte se o pedido é necessário. Se já enviou dados, contate a instituição envolvida e busque orientação oficial.'
  }
];