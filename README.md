# Conecta 60+

Um tutorial acessível para aumentar as letras do celular, com orientações genéricas para Android e iOS.

## Executar

O tutorial sem IA pode ser aberto diretamente em `index.html`. Para usar a ajuda por IA, execute o servidor local no Windows PowerShell, na pasta do projeto:

```powershell
$chave = Read-Host 'Cole sua chave da API OpenAI' -AsSecureString
$ponteiro = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($chave)
try { $env:OPENAI_API_KEY = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ponteiro) } finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ponteiro) }
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\server.ps1
```

Abra http://localhost:8787, escolha o aparelho e, durante uma etapa, selecione **Preciso de ajuda**. A chave fica no processo do servidor e não é enviada ao navegador. Não compartilhe a chave em conversas ou no código. A API exige uma chave válida, acesso à internet e uma conta OpenAI com faturamento configurado; as chamadas podem gerar custos. Por padrão é usado `gpt-4o-mini`; para alterar, defina `$env:OPENAI_MODEL` antes de iniciar. Para encerrar, pressione Ctrl+C no terminal. Em caso de conflito de porta, acrescente `-Port 8788` ao comando e acesse http://localhost:8788.

Ao enviar uma pergunta, o serviço recebe a pergunta, os dados informados sobre o aparelho, a etapa e a instrução atuais e, quando houver, a pergunta e resposta anteriores daquela etapa. A conversa fica apenas na memória da página e é apagada ao recarregar; o tratamento dos dados pelo provedor está sujeito às políticas da OpenAI. Não informe senhas, códigos ou dados bancários. As respostas podem conter erros e não confirmam a compatibilidade do aparelho. Se a IA não estiver disponível, a ajuda escrita continua acessível.

A tela inicial oferece orientações sobre aplicativos e golpes e acesso ao modo **Quero aprender sozinho**. A pessoa pratica cada etapa no próprio aparelho e pode tentar quantas vezes desejar; o aplicativo não vê nem controla o celular.

Em **Aprenda a se proteger**, oito situações fictícias ajudam a reconhecer sinais de alerta e praticar decisões. Elas também aparecem na categoria Segurança da busca. As escolhas não são registradas, e o conteúdo é educativo: não analisa mensagens reais nem detecta golpes. A leitura das situações e explicações depende da voz disponível no navegador. Os exemplos podem ser atualizados em `safety-lessons.js`.

A tela **Aprenda a se proteger na internet** também oferece orientações sobre criar e guardar senhas e verificar notícias, além de uma explicação em **Preciso de ajuda**. Ela não solicita nem armazena senhas e não determina se uma notícia é verdadeira.

Em **Descobrir se uma notícia pode ser falsa**, a área **Antes de compartilhar, confira!** apresenta seis passos para avaliar fonte, data, conteúdo, outras fontes, imagens e mensagens alarmantes. Os sinais de alerta, por si só, não provam que uma informação seja falsa.

Na atividade de notícias, mensagens, fontes e evidências são inventadas e identificadas como fictícias; os resultados ilustram como pensar sobre confirmação, desmentido e ausência de confirmação, não são verificações de fatos reais. A atividade não recebe mensagens para análise. As instruções podem ser ouvidas quando houver voz disponível no navegador.

Nos tutoriais e atividades de segurança, **Salvar progresso** ou **Marcar como concluído** registra apenas o identificador do conteúdo, a etapa e a conclusão neste navegador, em armazenamento separado do progresso dos tutoriais de celular. As respostas e o dispositivo escolhido não são salvos, e esses registros não são enviados nem compartilhados com familiares. Na tela de segurança, use **Continuar aprendendo** para reabrir ou apagar cada registro. Ao retomar, escolha novamente o dispositivo ou a resposta, se necessário. Se o armazenamento estiver indisponível ou for apagado, o progresso não poderá ser recuperado; origens diferentes usam armazenamentos separados.

Em **Criar e proteger minhas senhas**, o tutorial interativo usa apenas exemplos fictícios de senhas fracas e uma atividade de escolha de características. Não digite senhas reais no aplicativo nem use os exemplos como senhas. As respostas da atividade ficam temporariamente na memória da página e não são salvas.

Em **Aprender a guardar minhas senhas com segurança**, há um guia para o Gerenciador de senhas do Google com orientações gerais e opções para Android, iPhone e computador com Chrome. Os caminhos podem variar conforme a versão e não são verificados no aparelho. O guia **Esqueci minha senha. O que faço?** também está disponível nas áreas de criar e guardar senhas. Ambos são apenas educativos: não acessam contas, não recuperam nem armazenam senhas ou códigos e não substituem a ajuda oficial de cada serviço. Referências: [Ajuda do Google Chrome sobre senhas](https://support.google.com/chrome/answer/95606?hl=pt-BR) e [ajuda do Google sobre gerenciador padrão](https://support.google.com/accounts/answer/17301064?hl=pt-BR).

Nos tutoriais de celular, o progresso só é guardado quando a pessoa seleciona **Salvar progresso**. O identificador do tutorial, a etapa e os dados informados do aparelho ficam no armazenamento local do navegador. Salvar novamente substitui o ponto anterior; avançar não o atualiza automaticamente. Use **Quero continuar aprendendo** para retomar o ponto salvo e **Apagar progresso salvo** para removê-lo. O ponto salvo permanece mesmo após concluir, até ser substituído ou apagado. Dados salvos por versões anteriores continuam disponíveis. Se o armazenamento estiver desativado ou for apagado, a retomada não estará disponível. Abrir o arquivo diretamente e acessar pelo servidor usam armazenamentos separados.

## Acessibilidade

O menu **Acessibilidade** aparece no aplicativo e no painel administrativo. Ele permite ajustar o texto, ativar alto contraste e ligar ou desligar o áudio. As escolhas permanecem durante a navegação na mesma aba. Marque **Salvar preferências neste navegador** para mantê-las em visitas futuras; desmarcar remove a cópia salva. Se o navegador bloquear o armazenamento, as preferências podem valer apenas na tela atual.

O conteúdo narrado também está disponível em texto. Use Tab para navegar, Enter ou Espaço para acionar os controles e o primeiro link para ir diretamente ao conteúdo. O aplicativo respeita a preferência do sistema por movimento reduzido. O áudio depende da Web Speech API; se não estiver disponível, as instruções escritas continuam acessíveis.

Os testes automatizados verificam regras WCAG com axe, foco, teclado, contraste, ampliação e larguras de 320 a 1440 pixels. Esses testes não substituem a avaliação manual com leitores de tela e pessoas usuárias.

O servidor destina-se apenas ao uso local, sem autenticação, e não deve ser publicado na internet. Os ícones e as fontes são carregados pela internet; sem conexão, as instruções e os controles continuam funcionando com a fonte de reserva. A leitura em voz alta depende da Web Speech API e das vozes disponíveis no navegador e no dispositivo.

## Firebase

O aplicativo inicializa o projeto Firebase `conecta-60-mais` com o SDK web. O Analytics fica desativado por padrão e só é iniciado após a escolha em **Privacidade das estatísticas**, no rodapé. A escolha é guardada neste navegador; para revogá-la, desmarque a opção. Isso interrompe novas medições, mas não exclui dados já enviados ao Google. O Analytics precisa de internet, de um navegador compatível e de uma origem HTTP ou HTTPS; não funciona ao abrir o arquivo diretamente. A inicialização não garante que o projeto remoto esteja configurado corretamente ou que os relatórios estejam disponíveis.

O aplicativo envia apenas o evento `app_open` explicitamente, sem conteúdo de tutoriais, dados da área familiar ou identificadores de conta. Revise também as configurações de medição automática, retenção e privacidade no Google Analytics antes de usar dados reais: recursos ativados no console podem coletar dados adicionais. A configuração web e sua chave identificam o projeto e são públicas; restrinja a chave às origens e APIs necessárias no Google Cloud. Nunca inclua credenciais administrativas no navegador.

O código do Firebase fica em `firebase-client.js`; após alterá-lo, execute `npm install` e `npm run build:firebase` para atualizar `firebase.bundle.js`. Esse vínculo não configura Firebase Authentication, Firestore ou Storage, nem migra contas e dados existentes do MySQL. A área familiar continua usando sua API e suas permissões atuais.

### Publicar o site estático

O Firebase Hosting publica apenas o site estático: tutoriais locais, progresso no navegador e orientações de segurança. A área familiar, o painel administrativo, o catálogo do banco e a ajuda por IA exigem o servidor e não estão disponíveis nessa publicação.

Na pasta do projeto, com o Firebase CLI instalado, entre em uma conta autorizada no projeto `conecta-60-mais` e publique:

```powershell
firebase login
firebase deploy --only hosting
```

O deploy prepara automaticamente `hosting-public/` com uma lista explícita de arquivos públicos. Arquivos inesperados nessa pasta interrompem a publicação para evitar exposição acidental; revise e remova-os antes de tentar novamente. Não coloque credenciais ou dados privados nessa pasta. O endereço publicado aparece na saída do comando. O deploy pode substituir a versão atual do site no Hosting desse projeto.

## Família e apoio

A área familiar exige o servidor Node.js e um banco MySQL ou MariaDB. O servidor PowerShell e a abertura direta do HTML mantêm os tutoriais, mas não fornecem contas familiares. Para a área familiar:

1. Instale Node.js 22 ou superior e MySQL 8 ou MariaDB. Crie o banco `conecta60` com `utf8mb4` e uma conta de banco exclusiva para a aplicação.
2. Faça backup do banco existente. Aplique `database\family-schema.sql`, `database\admin-schema.sql` e `database\rest-schema.sql`, nessa ordem, com uma conta autorizada a criar tabelas. No Windows, uma opção para cada arquivo é `Get-Content -Raw -Encoding UTF8 database\family-schema.sql | mysql --default-character-set=utf8mb4 -u SEU_USUARIO -p conecta60`; substitua o nome do arquivo para aplicar os demais esquemas e digite a senha diretamente no terminal quando solicitada. Para a execução diária, use uma conta com apenas os privilégios necessários de leitura, inserção, atualização e exclusão nas tabelas do módulo.
3. Execute `npm install`. Configure `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` e `DB_PASSWORD` no ambiente. Para não exibir a senha ao digitá-la no PowerShell:

```powershell
$env:DB_HOST = '127.0.0.1'
$env:DB_PORT = '3306'
$env:DB_NAME = 'conecta60'
$env:DB_USER = 'conecta'
$senhaBanco = Read-Host 'Senha do banco' -AsSecureString
$ponteiroBanco = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($senhaBanco)
try { $env:DB_PASSWORD = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ponteiroBanco) } finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ponteiroBanco) }
```

4. Antes de `npm start`, execute `npm run db:migrate` com as mesmas variáveis de banco. A migração é transacional e idempotente: importa os tutoriais locais que ainda não existem, cria as relações e copia o histórico, sem remover os dados originais. Se houver histórico incompatível, a operação é revertida e informa o usuário a revisar; não apague os dados para contornar o erro. Execute a migração com o servidor parado e mantenha backup do banco e da pasta `uploads/`.
5. Execute `npm start` e abra http://127.0.0.1:8788. O servidor Node também mantém os tutoriais e a ajuda por IA; para esta última, configure `OPENAI_API_KEY` conforme a seção anterior. Contas diferentes podem ser testadas em perfis ou janelas privadas separadas do navegador.

A documentação de rotas e exemplos para Postman está em `API.md`. Nenhum banco existente foi alterado automaticamente por essa atualização; execute os esquemas e a migração explicitamente após o backup.

Cada pessoa cria uma conta própria. A pessoa que aprende cria um código de convite e o entrega por um meio confiável; o familiar solicita o vínculo e ela confirma o nome antes de aceitá-lo. O vínculo não autoriza compartilhamento: a pessoa deve escolher cada tutorial e ativar a autorização para cada familiar. A etapa só é enviada se a caixa correspondente for marcada e existir um progresso salvo no mesmo navegador. Ao atualizar o progresso local, é preciso compartilhá-lo novamente. As recomendações dependem de vínculo ativo e podem ser aceitas ou ignoradas. A pessoa pode consultar e retirar os tutoriais escolhidos, desativar permissões ou desvincular; mudanças são registradas no banco. Desvincular impede novos acessos, mas não apaga informações que alguém já tenha visto ou copiado. As escolhas anteriores ficam na conta da pessoa que aprende até serem retiradas.

O código de convite é de uso único, válido por 24 horas e deve ser compartilhado apenas com alguém de confiança. Não há envio automático de convites, verificação de identidade por e-mail, recuperação de senha ou autenticação em dois fatores nesta versão. Senhas são armazenadas com bcrypt; sessões e códigos são armazenados como hashes, com cookies HttpOnly e SameSite. Não use esta versão para dados reais sem revisão de segurança, backup e procedimentos de operação adequados.

Por padrão o servidor escuta apenas `127.0.0.1`, sem acesso de outros dispositivos. Para uma implantação entre aparelhos, configure um proxy HTTPS confiável na mesma máquina, que preserve o cabeçalho `Host` e informe `X-Forwarded-Proto: https`, e defina `PUBLIC_ORIGIN` como a origem HTTPS pública exata. Nessa configuração o cookie passa a exigir HTTPS. Proteja o banco e use uma conta com privilégios mínimos; conexões a um banco remoto exigem `DB_TLS_CA` com o caminho para o certificado da autoridade confiável. Não publique o servidor PowerShell ou um banco de testes sem senha.

Os testes usam um banco separado cujo nome termina em `_test`. Com esse banco configurado e o esquema aplicado, execute `npm test`; o teste de interface usa o Chrome instalado no caminho padrão do Windows ou o executável indicado por `CHROME_PATH`.

## Painel administrativo

O painel fica em `/admin` no servidor Node. Ele usa uma conta administrativa separada das contas de família; não existe cadastro administrativo público. Depois de aplicar os dois esquemas e configurar o banco como acima, importe os tutoriais existentes sem sobrescrever edições anteriores e crie a conta pelo terminal:

Para a demonstração temporária iniciada nesta sessão, configure primeiro o terminal com os valores abaixo e depois execute o bloco de criação da conta. Essa base é somente local, usa uma conta de banco sem senha e não deve receber dados reais; ela não substitui uma instalação permanente e pode deixar de funcionar quando os processos forem encerrados.

```powershell
$env:PATH = "$env:TEMP\conecta-node\node-v22.17.1-win-x64;$env:PATH"
$env:DB_HOST = '127.0.0.1'
$env:DB_PORT = '3311'
$env:DB_NAME = 'conecta_admin_demo'
$env:DB_USER = 'root'
$env:DB_PASSWORD = ''
```

```powershell
npm run admin:import
$env:ADMIN_USERNAME = 'administrador'
$senhaAdmin = Read-Host 'Senha do administrador (mínimo 12 caracteres)' -AsSecureString
$ponteiroAdmin = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($senhaAdmin)
try { $env:ADMIN_PASSWORD = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ponteiroAdmin) } finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ponteiroAdmin) }
npm run admin:create
Remove-Item Env:ADMIN_PASSWORD
```

Em seguida, inicie ou reinicie o servidor e acesse http://127.0.0.1:8788/admin. Defina uma senha exclusiva e não a compartilhe na conversa. O comando de criação só funciona com acesso ao banco; ele não promove contas familiares. Para produção, use HTTPS conforme descrito acima e controle quem pode executar esse comando.

Rascunhos e conteúdos em revisão ou desatualizados não são exibidos no catálogo público do servidor Node. Para publicar, são obrigatórios título, descrição, tarefa, categoria, sistema, data de revisão e ao menos uma etapa com título, instrução e texto de áudio. Imagens ausentes são sinalizadas no editor; se houver imagem, é obrigatória uma descrição acessível. Confirme a compatibilidade antes de marcar um conteúdo como específico. As imagens aceitas são PNG, JPEG e WebP de até 4 MB, convertidas pelo servidor e guardadas em `uploads/`; inclua essa pasta no backup junto com o banco. Imagens de rascunhos só são disponibilizadas para administradores autenticados. A prévia não salva nem publica alterações.

O arquivo HTML aberto diretamente e o servidor PowerShell continuam usando os tutoriais locais de exemplo e não acompanham publicações ou despublicações do banco. Para disponibilizar o conteúdo revisado, use o servidor Node. Uma pessoa com o aplicativo já aberto pode precisar atualizar a página para receber alterações no catálogo.

## Atualizar tutoriais

Os dados ficam em `tutorials.js`. Cada registro contém a tarefa, categoria, dificuldade, palavras de busca, marca, sistema, modelo e versão compatíveis, nível de compatibilidade (`specific`, `partial` ou `generic`), data da revisão e etapas ordenadas. Use `null` nos campos de dispositivo que não restringem a compatibilidade. Cada etapa inclui título, texto, imagem, descrição alternativa, texto de áudio e ajuda. Mantenha o texto de áudio igual à instrução escrita.

O módulo busca primeiro registros específicos, depois parciais e por último genéricos, desde que os dados informados correspondam às restrições do registro. Só marque um tutorial como específico após confirmar a compatibilidade e revisar as imagens. As imagens existentes são ilustrações genéricas, não capturas de tela.

Para adicionar tarefas, inclua registros completos em `tutorials.js`, usando o mesmo valor de `task` para variantes da mesma tarefa. A busca em `catalog.js` agrupa essas variantes e usa `title`, `description`, `category`, `difficulty` e `keywords`; só apresente tarefas com etapas e imagens cadastradas. Acrescente sinônimos ou termos de categorias relacionadas nesse módulo quando necessário. O catálogo é independente da interface e, futuramente, pode receber os mesmos registros de uma API Node.js/Express com MySQL; essa integração ainda não foi implementada. O progresso local é tratado pelas funções `saveProgress`, `resumeProgress` e `deleteProgress`; o compartilhamento familiar usa a API descrita acima.