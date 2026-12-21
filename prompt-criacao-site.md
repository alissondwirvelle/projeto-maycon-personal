# CONTEXTO
Eu tenho um template de site pronto (código anexo / na pasta [projeto-maycon-personal]).
Quero adaptar ele pro cliente abaixo, sem refazer do zero.

# O CLIENTE
- Nicho: [Personal Trainer]
- Nome: [MAYCON ROBERTO]
- Cidade / bairro: [Bonito - PE]
- WhatsApp: [81997053532]        (só números, com país e DDD. Ex: 5585999998888)
- Serviço principal: [SERVICO_PRINCIPAL]
- Maior dor dele hoje: [O profissional quer que os alunos tenham facilidade ao contatar ele por whatsapp]
- Cor da marca: [azul escuro com preto]          (se vazio, mantenha a do template)
- Endereço e horário: [Nosso profissional trabalha principalmente online e quando precisa vai ate a academia do aluno]

# TAREFA
1. Primeiro LEIA o template e me diga em 5 linhas: quais seções existem, onde está a cor
   de marca, onde estão os links de WhatsApp e o que é conteúdo fixo vs. o que é do cliente.
2. Depois adapte, nesta ordem de prioridade:
   a. Todos os pontos de contato (wa.me, telefone, e-mail, mensagem do ?text=).
   b. Nome do negócio em TODOS os lugares (topo, hero, sobre, rodapé, <title>, Open Graph).
   c. Cor de marca (mexa na variável do :root, não em cada regra de CSS).
   d. Copy: headline, serviços e sobre, focados na dor [DOR]. Não reaproveite o texto do template.
   e. Endereço, horário e link do Maps.
   f. <title> e <meta description> com serviço + cidade.
3. Depoimentos: deixe como [PLACEHOLDER: pedir depoimento real ao cliente].
   NUNCA publique depoimento inventado.

# REGRAS
- Mantenha a fonte Ubuntu e a estrutura que já funciona. Não "melhore" o layout sem eu pedir.
- Mantenha as animações de entrada do template (fade + subida com stagger). Se o template não tiver,
  adicione: só CSS + IntersectionObserver, transform/opacity, respeitando prefers-reduced-motion, e
  sem JS o conteúdo aparece normal (nunca preso em opacity 0).
- PROIBIDO travessão (— ou –) em qualquer texto novo.
- NÃO INVENTE fato sobre o cliente. O que faltar, marque [PLACEHOLDER: confirmar].
- Se o template tiver seção que não faz sentido pro nicho, me AVISE antes de remover.

# DEPOIS
1. Liste tudo que você trocou (arquivo e linha).
2. Liste o que ficou como [PLACEHOLDER] e eu preciso pedir pro cliente.
3. Autoverificação: sobrou algum vestígio do negócio anterior (nome, telefone, cidade, cor)?
   Faça uma busca e me mostre o resultado.