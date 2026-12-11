// Conteúdo do Hi! Inglês de viagem.
// Cada frase: [inglês, português, pronúncia aproximada, dica opcional]
// Pronúncia: MAIÚSCULAS = sílaba mais forte · rr = som do "r" de "rato" (o H do inglês)
// r = r inglês (língua enrolada para trás) · th = ponta da língua encostada nos dentes de cima
// {nome} é trocado pelo nome que você escolher nos ajustes.

const UNITS = [
{
  id: 'basico', icon: '👋', title: 'Primeiros passos', sub: 'Cumprimentos e educação',
  tip: `<p>Em inglês, <b>you</b> serve para tudo: você, vocês, o senhor, a senhora. Não precisa se preocupar com formalidade na palavra.</p>
<p>A educação está em outras palavrinhas: <b>please</b> (por favor), <b>thank you</b> (obrigada) e <b>excuse me</b> (com licença). Nos EUA elas são usadas o tempo todo — quase toda frase de pedido termina com <b>please</b>.</p>
<p>"Obrigado" e "obrigada" são iguais em inglês: <b>thank you</b> serve para todo mundo.</p>`,
  phrases: [
    ['Hello!', 'Olá!', 'rre-LOU'],
    ['Hi!', 'Oi!', 'rrai'],
    ['Good morning.', 'Bom dia.', 'gud MÓR-nin'],
    ['Good afternoon.', 'Boa tarde.', 'gud éf-ter-NUN'],
    ['Good evening.', 'Boa noite (ao chegar).', 'gud ÍV-nin', 'Para se despedir à noite, use "Good night".'],
    ['Please.', 'Por favor.', 'plíz'],
    ['Thank you!', 'Obrigada!', 'THÉNK-iu', 'O "th" é com a ponta da língua nos dentes. "Thanks!" é a versão curtinha.'],
    ["You're welcome.", 'De nada.', 'iór UÉL-câm'],
    ['Excuse me.', 'Com licença. / Por favor (para chamar alguém).', 'eks-KIÚZ mi', 'Use para chamar a atenção de alguém ou passar no meio das pessoas.'],
    ['Sorry!', 'Desculpa!', 'SÓ-ri'],
    ['My name is {nome}.', 'Meu nome é {nome}.', 'mai NÊIM iz {nome}'],
    ['Nice to meet you.', 'Prazer em te conhecer.', 'náis tu MÍT iu'],
    ['How are you?', 'Como você está?', 'rrau ÁR iu'],
    ["I'm fine, thanks. And you?", 'Estou bem, obrigada. E você?', 'aim FÁIN, thénks. end IU?'],
    ['Goodbye!', 'Tchau!', 'gud-BÁI'],
  ],
  dialog: {
    title: 'Conhecendo alguém', who: 'Uma pessoa simpática',
    lines: [
      { them: 'Hi! How are you?', pt: 'Oi! Como você está?' },
      { you: ["I'm fine, thanks. And you?", "I'm from the hotel.", 'Goodbye!'], pt: 'Estou bem, obrigada. E você?' },
      { them: "I'm good, thank you! What's your name?", pt: 'Estou bem, obrigado! Qual é o seu nome?' },
      { you: ['My name is {nome}.', "I'm fine.", "You're welcome."], pt: 'Meu nome é {nome}.' },
      { them: 'Nice to meet you, {nome}!', pt: 'Prazer em te conhecer, {nome}!' },
      { you: ['Nice to meet you too!', 'Excuse me.', 'Good morning.'], pt: 'Prazer em te conhecer também!' },
      { them: 'Have a nice day!', pt: 'Tenha um bom dia!' },
      { you: ['Thank you! Goodbye!', 'Sorry!', 'Please.'], pt: 'Obrigada! Tchau!' },
    ]
  }
},
{
  id: 'sobrevivencia', icon: '🛟', title: 'Frases salva-vidas', sub: 'Quando você não entende',
  tip: `<p>Este é o módulo mais importante: com ele você <b>sempre</b> consegue continuar uma conversa, mesmo sem entender tudo.</p>
<p>A estrutura mais útil do inglês de viagem é <b>Can you ...?</b> = "Você pode ...?". É só juntar com uma ação:</p>
<p><b>Can you</b> + <b>help me</b>? → Pode me ajudar?<br><b>Can you</b> + <b>repeat</b>? → Pode repetir?</p>
<p>Não tenha vergonha de dizer que fala pouco inglês. Americanos estão acostumados com turistas e costumam falar mais devagar quando você pede.</p>`,
  phrases: [
    ["I don't understand.", 'Eu não entendo.', 'ai DÔNT ân-der-STÉND'],
    ['Can you repeat, please?', 'Pode repetir, por favor?', 'ken iu ri-PÍT, plíz'],
    ['Can you speak more slowly, please?', 'Pode falar mais devagar, por favor?', 'ken iu SPÍK mór SLÔU-li, plíz'],
    ['I speak a little English.', 'Eu falo um pouco de inglês.', 'ai SPÍK a LÍ-ròu ÍN-glish', 'Nos EUA o "tt" de "little" soa quase como um "r" rapidinho.'],
    ['Do you speak Portuguese?', 'Você fala português?', 'du iu SPÍK por-tchu-GUÍZ'],
    ['What does this mean?', 'O que isso significa?', 'uót dâz THIS MÍN'],
    ["How do you say 'água' in English?", 'Como se diz "água" em inglês?', 'rrau du iu SÊI "água" in ÍN-glish', 'Troque "água" por qualquer palavra que você não saiba.'],
    ["I'm from Brazil.", 'Eu sou do Brasil.', 'aim from bra-ZIL'],
    ['Can you help me?', 'Pode me ajudar?', 'ken iu RRÉLP mi'],
    ['Can you write it down, please?', 'Pode escrever, por favor?', 'ken iu RÁIT it DÁUN, plíz', 'Ótimo para endereços, nomes e números.'],
    ['Where is the restroom?', 'Onde fica o banheiro?', 'uér iz thâ RÉST-rum', 'Em lugares públicos nos EUA se diz "restroom", não "bathroom".'],
    ['One moment, please.', 'Um momento, por favor.', 'uân MÔU-ment, plíz'],
    ["Sorry, I don't know.", 'Desculpe, não sei.', 'SÓ-ri, ai dônt NÔU'],
  ],
  dialog: {
    title: 'Quando você não entende', who: 'Atendente da cafeteria',
    lines: [
      { them: 'Would you like to add a cookie for one ninety-nine?', pt: 'Gostaria de adicionar um cookie por 1,99?' },
      { you: ["Sorry, I don't understand. Can you speak more slowly, please?", "I'm from Brazil. Goodbye!", 'My name is a cookie.'], pt: 'Desculpe, não entendo. Pode falar mais devagar, por favor?' },
      { them: 'Of course! Do you want... a cookie?', pt: 'Claro! Você quer... um cookie?' },
      { you: ['No, thank you.', 'Where is the restroom?', 'Can you write it down?'], pt: 'Não, obrigada.' },
      { them: 'No problem!', pt: 'Sem problema!' },
      { you: ['Thank you!', 'I speak a little English.', 'Sorry!'], pt: 'Obrigada!' },
    ]
  }
},
{
  id: 'numeros', icon: '🔢', title: 'Números, preços e horas', sub: 'Pagar e saber o horário',
  tip: `<p><b>Cuidado com 13–19 × 30–90!</b> Eles soam parecidos. Nos "teens" (13 a 19) a força vai no final: fif-<b>TÍN</b> (15). Nas dezenas, a força vai no começo: <b>FÍF</b>-ti (50). Na dúvida, pergunte: <b>Fifteen or fifty?</b></p>
<p><b>Dinheiro:</b> $20 = <i>twenty dollars</i>. Preços como $12.99 costumam ser falados só como "twelve ninety-nine".</p>
<p><b>Horas:</b> é só falar os números. 10:30 = <i>ten thirty</i>. 7:15 = <i>seven fifteen</i>.</p>`,
  phrases: [
    ['One, two, three.', 'Um, dois, três.', 'uân, tu, THRÍ'],
    ['Four, five, six.', 'Quatro, cinco, seis.', 'fór, FÁIV, SIKS'],
    ['Seven, eight, nine, ten.', 'Sete, oito, nove, dez.', 'SÉ-ven, ÊIT, NÁIN, TÉN'],
    ['How much is it?', 'Quanto custa?', 'rrau MÂTCH iz it'],
    ["It's twenty dollars.", 'São vinte dólares.', 'its TUÉN-i DÓ-lârz'],
    ['Fifteen or fifty?', 'Quinze ou cinquenta?', 'fif-TÍN or FÍF-ti'],
    ['What time is it?', 'Que horas são?', 'uót TÁIM iz it'],
    ["It's ten thirty.", 'São dez e meia.', 'its TÉN THÂR-ri'],
    ['What time does it open?', 'Que horas abre?', 'uót TÁIM dâz it ÔU-pen'],
    ['What time does it close?', 'Que horas fecha?', 'uót TÁIM dâz it KLÔUZ'],
    ['Can I pay by card?', 'Posso pagar com cartão?', 'ken ai PÊI bai KÁRD'],
    ['Cash or card?', 'Dinheiro ou cartão?', 'KÉSH or KÁRD'],
    ['Today, tomorrow, yesterday.', 'Hoje, amanhã, ontem.', 'tu-DÊI, tu-MÓ-rou, IÉS-ter-dei'],
  ],
  dialog: {
    title: 'Pagando a conta', who: 'Caixa da loja',
    lines: [
      { them: 'That will be twenty-five dollars.', pt: 'Fica vinte e cinco dólares.' },
      { you: ['Can I pay by card?', 'What time is it?', 'Today, tomorrow, yesterday.'], pt: 'Posso pagar com cartão?' },
      { them: 'Sure! You can tap or insert your card.', pt: 'Claro! Você pode aproximar ou inserir o cartão.' },
      { you: ['Okay, thank you!', 'Cash or card?', 'Good evening.'], pt: 'Ok, obrigada!' },
      { them: 'Do you want the receipt?', pt: 'Quer o recibo?' },
      { you: ['Yes, please.', 'Fifteen or fifty?', "I'm fine, thanks."], pt: 'Sim, por favor.' },
    ]
  }
},
{
  id: 'aeroporto', icon: '✈️', title: 'Aeroporto e imigração', sub: 'Passar pela imigração tranquila',
  tip: `<p>Na imigração o oficial faz <b>perguntas curtas e diretas</b>. Você <b>não precisa</b> responder com frases completas: "Vacation." ou "Two weeks." já está ótimo.</p>
<p>As perguntas quase sempre são: motivo da viagem (<i>purpose</i>), quanto tempo vai ficar (<i>how long</i>), onde vai ficar (<i>where</i>) e o que você faz (<i>what do you do</i>).</p>
<p>Se não entender, use as frases salva-vidas: <b>Can you repeat, please?</b> — é totalmente normal.</p>
<p>Troque "two weeks" pelo tempo real da sua viagem quando for treinar falando.</p>`,
  phrases: [
    ['Here is my passport.', 'Aqui está meu passaporte.', 'RRÍR iz mai PÉS-port'],
    ['What is the purpose of your trip?', 'Qual é o motivo da sua viagem?', 'uót iz thâ PÂR-pâs ov iór TRIP', 'Pergunta típica do oficial da imigração.'],
    ["I'm here on vacation.", 'Estou aqui de férias.', 'aim RRÍR on vei-KÊI-shân'],
    ['How long will you stay?', 'Quanto tempo você vai ficar?', 'rrau LÓNG uil iu STÊI'],
    ['I will stay for two weeks.', 'Vou ficar duas semanas.', 'ai uil STÊI for tu UÍKS'],
    ['Where are you staying?', 'Onde você vai se hospedar?', 'uér ar iu STÊI-in'],
    ["I'm staying at a hotel in Orlando.", 'Vou ficar em um hotel em Orlando.', 'aim STÊI-in at a rrou-TÉL in or-LÉN-dou'],
    ["I'm traveling with my family.", 'Estou viajando com minha família.', 'aim TRÉ-ve-lin uith mai FÉ-mi-li'],
    ['What do you do?', 'O que você faz? (profissão)', 'uót du iu DÚ'],
    ["I'm a medical student.", 'Sou estudante de medicina.', 'aim a MÉ-di-kâl STÚ-dent'],
    ['Anything to declare?', 'Algo a declarar?', 'É-ni-thin tu di-KLÉR'],
    ['No, nothing to declare.', 'Não, nada a declarar.', 'nou, NÂ-thin tu di-KLÉR'],
    ['Where is the baggage claim?', 'Onde fica a esteira de bagagens?', 'uér iz thâ BÉ-guidj KLÊIM'],
    ['My bag is missing.', 'Minha mala sumiu.', 'mai BÉG iz MÍ-sin'],
    ['Window or aisle?', 'Janela ou corredor?', 'UÍN-dou or ÁIL', 'Em "aisle" o S não é pronunciado.'],
  ],
  dialog: {
    title: 'Na imigração', who: 'Oficial da imigração',
    lines: [
      { them: 'Good morning. Passport, please.', pt: 'Bom dia. Passaporte, por favor.' },
      { you: ['Good morning. Here is my passport.', 'I have a reservation.', 'Can I try this on?'], pt: 'Bom dia. Aqui está meu passaporte.' },
      { them: 'What is the purpose of your trip?', pt: 'Qual é o motivo da sua viagem?' },
      { you: ["I'm here on vacation.", "I'm allergic to peanuts.", "It's ten thirty."], pt: 'Estou aqui de férias.' },
      { them: 'How long will you stay?', pt: 'Quanto tempo você vai ficar?' },
      { you: ['I will stay for two weeks.', 'Twenty dollars.', 'Window or aisle?'], pt: 'Vou ficar duas semanas.' },
      { them: 'Where are you staying?', pt: 'Onde você vai se hospedar?' },
      { you: ["I'm staying at a hotel in Orlando.", "I'm from Brazil.", 'My bag is missing.'], pt: 'Vou ficar em um hotel em Orlando.' },
      { them: 'What do you do?', pt: 'O que você faz?' },
      { you: ["I'm a medical student.", "I'm just looking, thanks.", 'Anything to declare?'], pt: 'Sou estudante de medicina.' },
      { them: 'Okay. Welcome to the United States!', pt: 'Ok. Bem-vinda aos Estados Unidos!' },
      { you: ['Thank you!', 'Sorry!', 'Excuse me.'], pt: 'Obrigada!' },
    ]
  }
},
{
  id: 'hotel', icon: '🏨', title: 'Hotel', sub: 'Check-in e pedidos',
  tip: `<p>Para <b>pedir coisas</b>, use <b>Can I have ...?</b> = "Posso ter...?" / "Pode me dar...?". Ex.: <i>Can I have more towels?</i></p>
<p>Para dizer que algo <b>não funciona</b>: <b>The ... is not working.</b> Serve para ar-condicionado, chuveiro, TV, cartão do quarto...</p>
<p>Números de quarto são falados dígito por dígito: 305 = <i>three-oh-five</i> (o zero vira "oh").</p>`,
  phrases: [
    ['I have a reservation.', 'Eu tenho uma reserva.', 'ai rrév a ré-zer-VÊI-shân'],
    ['The reservation is under Silva.', 'A reserva está no nome Silva.', 'thâ ré-zer-VÊI-shân iz ÂN-der SÍL-va', 'Troque "Silva" pelo sobrenome da reserva.'],
    ['What time is checkout?', 'Que horas é o checkout?', 'uót TÁIM iz TCHÉK-aut'],
    ['What is the Wi-Fi password?', 'Qual é a senha do Wi-Fi?', 'uót iz thâ UÁI-fai PÉS-uârd'],
    ['Can I have more towels, please?', 'Pode me dar mais toalhas, por favor?', 'ken ai rrév mór TÁU-âls, plíz'],
    ['The air conditioning is not working.', 'O ar-condicionado não está funcionando.', 'thi ÉR kân-DÍ-shâ-nin iz nót UÂR-kin'],
    ['Can I leave my bags here?', 'Posso deixar minhas malas aqui?', 'ken ai LÍV mai BÉGZ rrír'],
    ['Is breakfast included?', 'O café da manhã está incluído?', 'iz BRÉK-fâst in-KLÚ-did'],
    ['My room number is three-oh-five.', 'O número do meu quarto é 305.', 'mai RÚM NÂM-ber iz THRÍ-ou-FÁIV'],
    ['Can you call a taxi for me?', 'Pode chamar um táxi para mim?', 'ken iu KÓL a TÉK-si for mi'],
    ['I lost my key card.', 'Perdi o cartão do meu quarto.', 'ai LÓST mai KÍ-kard'],
    ['Where is the elevator?', 'Onde fica o elevador?', 'uér iz thi É-le-vei-rer'],
  ],
  dialog: {
    title: 'Fazendo check-in', who: 'Recepcionista do hotel',
    lines: [
      { them: 'Hi, welcome! How can I help you?', pt: 'Oi, bem-vinda! Como posso ajudar?' },
      { you: ['Hi! I have a reservation.', "I don't feel well.", 'Anything else?'], pt: 'Oi! Eu tenho uma reserva.' },
      { them: "Great. What's the name on the reservation?", pt: 'Ótimo. Qual é o nome na reserva?' },
      { you: ['The reservation is under Silva.', "It's twenty dollars.", 'Have a nice day!'], pt: 'A reserva está no nome Silva.' },
      { them: 'Perfect. Here is your key card. Your room is on the fifth floor.', pt: 'Perfeito. Aqui está seu cartão. Seu quarto fica no quinto andar.' },
      { you: ['Thank you! What is the Wi-Fi password?', 'Turn right.', 'Cash or card?'], pt: 'Obrigada! Qual é a senha do Wi-Fi?' },
      { them: "It's on the card. Breakfast is from seven to ten.", pt: 'Está no cartão. O café da manhã é das sete às dez.' },
      { you: ['Great, thank you!', 'Is it scary?', 'My bag is missing.'], pt: 'Ótimo, obrigada!' },
    ]
  }
},
{
  id: 'comida', icon: '🍔', title: 'Restaurante e lanchonete', sub: 'Pedir comida e bebida',
  tip: `<p><b>I'd like ...</b> = "Eu gostaria de...". É a forma educada de pedir (I'd = I would).</p>
<p><b>Can I get ...?</b> = "Pode me ver...?". É como os americanos pedem no dia a dia, especialmente em lanchonete e cafeteria.</p>
<p><b>Gorjeta (tip):</b> em restaurante com garçom é costume deixar 15–20% — e normalmente ela <b>não</b> vem incluída. Em fast food não precisa.</p>
<p>A pergunta mais comum do balcão: <b>For here or to go?</b> (comer aqui ou levar).</p>`,
  phrases: [
    ['A table for four, please.', 'Uma mesa para quatro, por favor.', 'a TÊI-bôu for FÓR, plíz'],
    ['Can I see the menu, please?', 'Posso ver o cardápio, por favor?', 'ken ai SÍ thâ MÉ-niu, plíz'],
    ["I'd like a burger, please.", 'Eu queria um hambúrguer, por favor.', 'aid LÁIK a BÂR-guer, plíz'],
    ['Can I get a water, please?', 'Pode me ver uma água, por favor?', 'ken ai GUÉT a UÓ-rer, plíz', 'Nos EUA, "water" soa como "uóRer".'],
    ['For here or to go?', 'Para comer aqui ou para viagem?', 'for RRÍR or tu GÔU'],
    ['To go, please.', 'Para viagem, por favor.', 'tu GÔU, plíz'],
    ['What size? Small, medium or large?', 'Qual tamanho? Pequeno, médio ou grande?', 'uót SÁIZ? SMÓL, MÍ-di-âm or LÁRDJ'],
    ['No ice, please.', 'Sem gelo, por favor.', 'nou ÁIS, plíz'],
    ['Anything else?', 'Mais alguma coisa?', 'É-ni-thin ÉLS'],
    ["That's all, thank you.", 'É só isso, obrigada.', 'théts ÓL, THÉNK-iu'],
    ['Can I have the check, please?', 'Pode trazer a conta, por favor?', 'ken ai rrév thâ TCHÉK, plíz'],
    ["I'm allergic to peanuts.", 'Tenho alergia a amendoim.', 'aim â-LÂR-djik tu PÍ-nâts'],
    ['It was delicious!', 'Estava delicioso!', 'it uóz di-LÍ-shâs'],
    ['Is the tip included?', 'A gorjeta está incluída?', 'iz thâ TIP in-KLÚ-did'],
  ],
  dialog: {
    title: 'Pedindo no balcão', who: 'Atendente da lanchonete',
    lines: [
      { them: 'Hi! What can I get for you?', pt: 'Oi! O que vai querer?' },
      { you: ["I'd like a burger, please.", 'Where is the baggage claim?', "I'm lost."], pt: 'Eu queria um hambúrguer, por favor.' },
      { them: 'Sure. Anything to drink?', pt: 'Claro. Algo para beber?' },
      { you: ['Can I get a water, please?', 'Turn left.', "I'm from Brazil."], pt: 'Pode me ver uma água, por favor?' },
      { them: 'What size?', pt: 'Qual tamanho?' },
      { you: ['Medium, no ice, please.', 'Two weeks.', 'Help!'], pt: 'Médio, sem gelo, por favor.' },
      { them: 'For here or to go?', pt: 'Para comer aqui ou para viagem?' },
      { you: ['For here, please.', 'Good morning.', 'It hurts here.'], pt: 'Para comer aqui, por favor.' },
      { them: 'Anything else?', pt: 'Mais alguma coisa?' },
      { you: ["That's all, thank you.", 'I have a reservation.', 'Window or aisle?'], pt: 'É só isso, obrigada.' },
    ]
  }
},
{
  id: 'compras', icon: '🛍️', title: 'Compras', sub: 'Lojas, tamanhos e outlet',
  tip: `<p><b>this</b> = isto/este (perto de você) · <b>that</b> = aquilo/aquele (longe).</p>
<p>Para pedir outro tamanho: <i>a <b>smaller</b> size</i> (menor) ou <i>a <b>bigger</b> size</i> (maior). O "-er" no final quer dizer "mais".</p>
<p><b>Imposto:</b> nos EUA o preço da etiqueta geralmente <b>não</b> inclui o imposto (tax). Ele é somado no caixa — então o total fica um pouco maior.</p>
<p>Quando o vendedor oferece ajuda e você só quer olhar: <b>I'm just looking, thanks.</b></p>`,
  phrases: [
    ['How much is this?', 'Quanto custa isto?', 'rrau MÂTCH iz THIS'],
    ["I'm just looking, thanks.", 'Só estou olhando, obrigada.', 'aim DJÂST LÚ-kin, thénks'],
    ['Do you have this in a smaller size?', 'Tem este num tamanho menor?', 'du iu rrév this in a SMÓ-ler SÁIZ'],
    ['Do you have this in a bigger size?', 'Tem este num tamanho maior?', 'du iu rrév this in a BÍ-guer SÁIZ'],
    ['Where is the fitting room?', 'Onde fica o provador?', 'uér iz thâ FÍ-rin RÚM'],
    ['Can I try this on?', 'Posso experimentar?', 'ken ai TRÁI this ÓN'],
    ['Do you have it in black?', 'Tem em preto?', 'du iu rrév it in BLÉK'],
    ["I'll take it.", 'Vou levar.', 'ail TÊIK it'],
    ['Is this on sale?', 'Isto está em promoção?', 'iz this on SÊIL'],
    ['Can I get a bag, please?', 'Pode me dar uma sacola, por favor?', 'ken ai GUÉT a BÉG, plíz'],
    ['Do you need a receipt?', 'Precisa do recibo?', 'du iu NÍD a ri-SÍT', 'O "p" de "receipt" é mudo.'],
    ['Is tax included?', 'O imposto está incluído?', 'iz TÉKS in-KLÚ-did'],
    ['Where can I find sunscreen?', 'Onde encontro protetor solar?', 'uér ken ai FÁIND SÂN-skrin'],
  ],
  dialog: {
    title: 'Na loja de roupas', who: 'Vendedora',
    lines: [
      { them: 'Hi! Can I help you find anything?', pt: 'Oi! Posso te ajudar a encontrar algo?' },
      { you: ["I'm just looking, thanks.", 'I need a doctor.', 'Anything to declare?'], pt: 'Só estou olhando, obrigada.' },
      { them: 'Okay! Let me know if you need anything.', pt: 'Ok! Me avise se precisar de algo.' },
      { you: ['Excuse me, can I try this on?', 'Have a nice day!', 'What time is it?'], pt: 'Com licença, posso experimentar?' },
      { them: 'Sure! The fitting room is over there.', pt: 'Claro! O provador fica ali.' },
      { you: ['Thank you! Do you have this in a smaller size?', 'No ice, please.', 'My room number is three-oh-five.'], pt: 'Obrigada! Tem este num tamanho menor?' },
      { them: 'Yes, here you go.', pt: 'Sim, aqui está.' },
      { you: ["Perfect, I'll take it!", "I'm lost.", 'Where is the exit?'], pt: 'Perfeito, vou levar!' },
      { them: 'Do you need a bag?', pt: 'Precisa de sacola?' },
      { you: ['Yes, please.', 'Turn right.', 'One more, please!'], pt: 'Sim, por favor.' },
    ]
  }
},
{
  id: 'transporte', icon: '🚗', title: 'Direções e transporte', sub: 'Se localizar e pegar carro',
  tip: `<p><b>left</b> = esquerda · <b>right</b> = direita · <b>straight</b> = reto. Um truque: com a mão esquerda, o polegar e o indicador formam um "L" de <b>Left</b>.</p>
<p>Para perguntar como chegar a algum lugar: <b>How do I get to ...?</b> Ex.: <i>How do I get to the mall?</i></p>
<p>Para perguntar onde fica algo: <b>Where is ...?</b> — a mesma estrutura do "Where is the restroom?".</p>`,
  phrases: [
    ['Where is the entrance?', 'Onde fica a entrada?', 'uér iz thi ÉN-trâns'],
    ['Where is the exit?', 'Onde fica a saída?', 'uér iz thi ÉK-sit'],
    ['Is it far?', 'É longe?', 'iz it FÁR'],
    ['Is it near here?', 'É perto daqui?', 'iz it NÍR rrír'],
    ['Turn left.', 'Vire à esquerda.', 'târn LÉFT'],
    ['Turn right.', 'Vire à direita.', 'târn RÁIT'],
    ['Go straight.', 'Siga reto.', 'gôu STRÊIT'],
    ["It's on the corner.", 'Fica na esquina.', 'its on thâ KÓR-ner'],
    ['How do I get to the mall?', 'Como eu chego ao shopping?', 'rrau du ai GUÉT tu thâ MÓL'],
    ['Can you take me to this address?', 'Pode me levar a este endereço?', 'ken iu TÊIK mi tu this É-dres'],
    ["I'm lost.", 'Estou perdida.', 'aim LÓST'],
    ['Are you my driver?', 'Você é meu motorista?', 'ar iu mai DRÁI-ver', 'Útil para confirmar o carro de aplicativo antes de entrar.'],
    ['Can you stop here, please?', 'Pode parar aqui, por favor?', 'ken iu STÓP rrír, plíz'],
    ['How long does it take?', 'Quanto tempo leva?', 'rrau LÓNG dâz it TÊIK'],
  ],
  dialog: {
    title: 'Pedindo direção', who: 'Pessoa na rua',
    lines: [
      { you: ['Excuse me, how do I get to the mall?', "I'll take it.", 'Is breakfast included?'], pt: 'Com licença, como eu chego ao shopping?' },
      { them: 'Go straight and turn left at the corner.', pt: 'Siga reto e vire à esquerda na esquina.' },
      { you: ['Is it far?', 'Cash or card?', "I'm allergic to peanuts."], pt: 'É longe?' },
      { them: "No, it's about five minutes walking.", pt: 'Não, são uns cinco minutos a pé.' },
      { you: ['Thank you so much!', 'My bag is missing.', 'Window or aisle?'], pt: 'Muito obrigada!' },
    ]
  }
},
{
  id: 'parques', icon: '🎢', title: 'Parques e passeios', sub: 'Filas, fotos e shows',
  tip: `<p><b>line</b> = fila. Nos EUA quase ninguém diz "queue" (isso é mais britânico).</p>
<p><b>ride</b> = brinquedo/atração. <b>wait</b> = tempo de espera.</p>
<p><b>single rider</b> = fila para quem aceita ir separado do grupo. Costuma ser bem mais rápida!</p>
<p>Para pedir foto: <b>Can you take a picture of us?</b> — "us" = "nós/a gente".</p>`,
  phrases: [
    ['Where is the line for this ride?', 'Onde fica a fila deste brinquedo?', 'uér iz thâ LÁIN for this RÁID'],
    ['How long is the wait?', 'Quanto tempo de espera?', 'rrau LÓNG iz thâ UÊIT'],
    ['Is this the end of the line?', 'Aqui é o fim da fila?', 'iz this thi ÉND ov thâ LÁIN'],
    ['Is there a single rider line?', 'Tem fila de single rider?', 'iz thér a SÍN-gôu RÁI-der LÁIN'],
    ['Can you take a picture of us?', 'Pode tirar uma foto da gente?', 'ken iu TÊIK a PÍK-tcher ov ÂS'],
    ['One more, please!', 'Mais uma, por favor!', 'uân MÓR, plíz'],
    ['What time is the parade?', 'Que horas é o desfile?', 'uót TÁIM iz thâ pâ-RÊID'],
    ['What time are the fireworks?', 'Que horas são os fogos?', 'uót TÁIM ar thâ FÁIR-uârks'],
    ['Where can I buy tickets?', 'Onde eu compro ingressos?', 'uér ken ai BÁI TÍ-kets'],
    ['Where can I get a map?', 'Onde eu pego um mapa?', 'uér ken ai GUÉT a MÉP'],
    ['Is it scary?', 'Dá medo?', 'iz it SKÉ-ri'],
    ["It's my first time here.", 'É minha primeira vez aqui.', 'its mai FÂRST TÁIM rrír'],
    ['This is so much fun!', 'Isso é muito divertido!', 'this iz sôu mâtch FÂN'],
  ],
  dialog: {
    title: 'Na fila do brinquedo', who: 'Funcionário do parque',
    lines: [
      { you: ['Excuse me, is this the end of the line?', 'Can I have the check, please?', 'I have a headache.'], pt: 'Com licença, aqui é o fim da fila?' },
      { them: 'Yes, it is!', pt: 'Sim, é!' },
      { you: ['How long is the wait?', "I'm a medical student.", 'Turn right.'], pt: 'Quanto tempo de espera?' },
      { them: 'About forty-five minutes.', pt: 'Uns quarenta e cinco minutos.' },
      { you: ['Is there a single rider line?', 'Is tax included?', 'No ice, please.'], pt: 'Tem fila de single rider?' },
      { them: 'Yes, it is on the left. It is about ten minutes.', pt: 'Sim, fica à esquerda. São uns dez minutos.' },
      { you: ['Great, thank you!', 'Anything to declare?', "I'm lost."], pt: 'Ótimo, obrigada!' },
    ]
  }
},
{
  id: 'saude', icon: '🩺', title: 'Saúde e emergências', sub: 'Farmácia, dor e imprevistos',
  tip: `<p><b>hurt</b> = doer. <i>My stomach hurts</i> = minha barriga dói. <i>It hurts here</i> = dói aqui (apontando).</p>
<p>Para sintomas, use <b>I have a ...</b>: <i>I have a headache</i> (dor de cabeça), <i>I have a fever</i> (febre).</p>
<p>O número de emergência dos EUA é o <b>911</b> (fala-se "nine one one"). Ele atende polícia, bombeiros e ambulância.</p>
<p>Leve sempre o contato do seu <b>seguro-viagem</b> — nos EUA o atendimento médico é muito caro.</p>`,
  phrases: [
    ['Help!', 'Socorro!', 'rrélp'],
    ['I need a doctor.', 'Preciso de um médico.', 'ai NÍD a DÓK-ter'],
    ['Call nine one one!', 'Ligue para o 911!', 'KÓL NÁIN uân uân'],
    ["I don't feel well.", 'Não estou me sentindo bem.', 'ai dônt FÍL UÉL'],
    ['I have a headache.', 'Estou com dor de cabeça.', 'ai rrév a RRÉ-deik'],
    ['My stomach hurts.', 'Minha barriga dói.', 'mai STÂ-mâk RRÂRTS'],
    ['It hurts here.', 'Dói aqui.', 'it RRÂRTS rrír'],
    ['Where is the nearest pharmacy?', 'Onde fica a farmácia mais próxima?', 'uér iz thâ NÍ-rest FÁR-mâ-si'],
    ["I'm allergic to penicillin.", 'Sou alérgica a penicilina.', 'aim â-LÂR-djik tu pé-ni-SÍ-lin'],
    ['I have travel insurance.', 'Tenho seguro-viagem.', 'ai rrév TRÉ-vâl in-SHÚ-râns'],
    ['I lost my phone.', 'Perdi meu celular.', 'ai LÓST mai FÔUN'],
    ['Someone stole my bag.', 'Roubaram minha bolsa.', 'SÂM-uân STÔUL mai BÉG'],
    ['I need to call my family.', 'Preciso ligar para minha família.', 'ai NÍD tu KÓL mai FÉ-mi-li'],
  ],
  dialog: {
    title: 'Na farmácia', who: 'Farmacêutica',
    lines: [
      { them: 'Hi, how can I help you?', pt: 'Oi, como posso ajudar?' },
      { you: ["I don't feel well. I have a headache.", "I'll take it.", 'For here, please.'], pt: 'Não estou me sentindo bem. Estou com dor de cabeça.' },
      { them: "I'm sorry. Are you allergic to any medicine?", pt: 'Sinto muito. Você tem alergia a algum remédio?' },
      { you: ["Yes, I'm allergic to penicillin.", 'Window or aisle?', 'This is so much fun!'], pt: 'Sim, sou alérgica a penicilina.' },
      { them: 'Okay. You can take this one, every eight hours.', pt: 'Ok. Você pode tomar este, a cada oito horas.' },
      { you: ['Every eight hours. Thank you!', 'Is it scary?', 'Go straight.'], pt: 'A cada oito horas. Obrigada!' },
    ]
  }
},
{
  id: 'conversa', icon: '💬', title: 'Bater papo', sub: 'Conversa rápida com americanos',
  tip: `<p>Nos EUA é muito comum puxar conversa rápida com desconhecidos (na fila, no elevador, no caixa). É o chamado <b>small talk</b>.</p>
<p>Quando alguém diz <b>Have a nice day!</b>, a resposta automática é <b>You too!</b> (Você também!).</p>
<p>Elogios são comuns e simpáticos: <i>I like your shirt!</i> — a resposta é só <b>Thank you!</b></p>`,
  phrases: [
    ['Where are you from?', 'De onde você é?', 'uér ar iu FRÓM'],
    ["It's in the north of Brazil, in the Amazon.", 'Fica no norte do Brasil, na Amazônia.', 'its in thâ NÓRTH ov bra-ZIL, in thi É-mâ-zon'],
    ['I study medicine.', 'Eu estudo medicina.', 'ai STÂ-di MÉ-di-sin'],
    ['I love Orlando!', 'Eu amo Orlando!', 'ai LÂV or-LÉN-dou'],
    ['The weather is nice today.', 'O tempo está bom hoje.', 'thâ UÉ-ther iz NÁIS tu-DÊI'],
    ["It's very cold!", 'Está muito frio!', 'its VÉ-ri KÔULD'],
    ["It's very hot!", 'Está muito quente!', 'its VÉ-ri RRÓT'],
    ['What do you recommend?', 'O que você recomenda?', 'uót du iu ré-kâ-MÉND'],
    ['That sounds great!', 'Parece ótimo!', 'thét SÁUNDZ GRÊIT'],
    ['I like your shirt!', 'Gostei da sua blusa!', 'ai LÁIK iór SHÂRT'],
    ['Have a nice day!', 'Tenha um bom dia!', 'rrév a NÁIS DÊI'],
    ['You too!', 'Você também!', 'iu TÚ'],
  ],
  dialog: {
    title: 'Papo na fila', who: 'Turista americana',
    lines: [
      { them: 'Hi! Where are you from?', pt: 'Oi! De onde você é?' },
      { you: ["I'm from Brazil!", "I'm lost.", 'Cash, please.'], pt: 'Sou do Brasil!' },
      { them: 'Oh, cool! What do you do there?', pt: 'Que legal! O que você faz lá?' },
      { you: ['I study medicine.', 'I have a reservation.', 'Turn left.'], pt: 'Eu estudo medicina.' },
      { them: 'Wow, that sounds great! Is it your first time in Orlando?', pt: 'Uau, que demais! É sua primeira vez em Orlando?' },
      { you: ['No! I love Orlando!', 'No ice, please.', 'My stomach hurts.'], pt: 'Não! Eu amo Orlando!' },
      { them: 'Me too! Have a nice day!', pt: 'Eu também! Tenha um bom dia!' },
      { you: ['You too!', 'Excuse me.', 'Help!'], pt: 'Você também!' },
    ]
  }
},
];
