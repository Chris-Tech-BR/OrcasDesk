// Translations: each key = [English, Português, Español, Français]
const LANGS = ["en", "pt", "es", "fr"];

const I18N = {
  // Languages to learn
  learn_label: [
    "I want to learn",
    "Quero aprender",
    "Quiero aprender",
    "Je veux apprendre"
  ],
  lg_pt: [
    "Portuguese",
    "Português",
    "Portugués",
    "Portugais"
  ],
  lg_en: [
    "English",
    "Inglês",
    "Inglés",
    "Anglais"
  ],
  lg_es: [
    "Spanish",
    "Espanhol",
    "Español",
    "Espagnol"
  ],
  lg_fr: [
    "French",
    "Francês",
    "Francés",
    "Français"
  ],
  l_learn: [
    "Language you want to learn",
    "Idioma que você quer aprender",
    "Idioma que quieres aprender",
    "Langue que vous voulez apprendre"
  ],
  l_teach_lang: [
    "Language you want to teach",
    "Idioma que você quer ensinar",
    "Idioma que quieres enseñar",
    "Langue que vous voulez enseigner"
  ],
  q5: [
    "Which languages can I learn?",
    "Quais idiomas posso aprender?",
    "¿Qué idiomas puedo aprender?",
    "Quelles langues puis-je apprendre ?"
  ],
  a5: [
    "Portuguese, English, Spanish and French. The 2-day plan is R$ 50 for any of them.",
    "Português, inglês, espanhol e francês. O plano de 2 dias custa R$ 50 para qualquer um deles.",
    "Portugués, inglés, español y francés. El plan de 2 días cuesta R$ 50 para cualquiera de ellos.",
    "Portugais, anglais, espagnol et français. La formule 2 jours coûte 50 R$ pour chacune."
  ],

  top_by: ["A project by", "Um projeto da", "Un proyecto de", "Un projet de"],

  // Menu
  m_home: ["Home", "Início", "Inicio", "Accueil"],
  m_plan: ["2-Day Plan", "Plano de 2 dias", "Plan de 2 días", "Formule 2 jours"],
  m_how: ["How it works", "Como funciona", "Cómo funciona", "Comment ça marche"],
  m_about: ["About us", "Sobre nós", "Sobre nosotros", "À propos"],
  m_teach: ["Be a teacher", "Seja professor", "Sé profesor", "Devenir professeur"],
  m_contact: ["Contact us", "Fale conosco", "Contáctanos", "Contactez-nous"],
  m_report: ["Report a problem", "Relatar um problema", "Reportar un problema", "Signaler un problème"],
  m_faq: ["FAQ", "Perguntas frequentes", "Preguntas frecuentes", "FAQ"],
  m_location: ["Location", "Localização", "Ubicación", "Adresse"],
  lang_label: ["Language", "Idioma", "Idioma", "Langue"],

  // Hero
  eyebrow: [
    "For international students in Brazil — and Brazilians too 🌍",
    "Para estudantes internacionais no Brasil — e brasileiros também 🌍",
    "Para estudiantes internacionales en Brasil — y brasileños también 🌍",
    "Pour les étudiants internationaux au Brésil — et les Brésiliens aussi 🌍"
  ],
  hero_h1: [
    "Learn a new language <em>with people who get it</em>.",
    "Aprenda um novo idioma <em>com quem entende você</em>.",
    "Aprende un nuevo idioma <em>con quien te entiende</em>.",
    "Apprenez une nouvelle langue <em>avec ceux qui vous comprennent</em>."
  ],
  hero_lead: [
    "Portuguese for international students. English, Spanish and French for Brazilians and anyone who wants to go further.",
    "Português para estudantes internacionais. Inglês, espanhol e francês para brasileiros e para quem quer ir mais longe.",
    "Portugués para estudiantes internacionales. Inglés, español y francés para brasileños y para quien quiera ir más lejos.",
    "Portugais pour les étudiants internationaux. Anglais, espagnol et français pour les Brésiliens et tous ceux qui veulent aller plus loin."
  ],
  country_label: ["Where are you from?", "De onde você é?", "¿De dónde eres?", "D'où venez-vous ?"],
  select_country: ["Select your country…", "Selecione seu país…", "Selecciona tu país…", "Choisissez votre pays…"],
  select: ["Select…", "Selecione…", "Selecciona…", "Choisir…"],
  cta_plan: ["Join the 2-day plan — R$ 50", "Entrar no plano de 2 dias — R$ 50", "Únete al plan de 2 días — R$ 50", "Rejoindre la formule 2 jours — 50 R$"],
  cta_talk: ["Talk to us", "Fale conosco", "Habla con nosotros", "Parlez-nous"],

  // How it works
  s1t: [
    "Pick your language",
    "Escolha seu idioma",
    "Elige tu idioma",
    "Choisissez votre langue"
  ],
  s1p: [
    "Choose what you want to learn and tell us where you're from — we teach with that in mind.",
    "Escolha o que quer aprender e diga de onde você é — ensinamos pensando nisso.",
    "Elige lo que quieres aprender y dinos de dónde eres — enseñamos pensando en eso.",
    "Choisissez ce que vous voulez apprendre et dites-nous d'où vous venez — nous enseignons en conséquence."
  ],
  s2t: ["Come on Monday & Saturday", "Venha na segunda e no sábado", "Ven el lunes y el sábado", "Venez lundi et samedi"],
  s2p: [
    "Two in-person classes at UFSM (School Arena), focused on real-life situations.",
    "Duas aulas presenciais na UFSM (School Arena), focadas em situações da vida real.",
    "Dos clases presenciales en la UFSM (School Arena), enfocadas en situaciones reales.",
    "Deux cours en présentiel à l'UFSM (School Arena), centrés sur des situations réelles."
  ],
  s3t: ["Start talking", "Comece a falar", "Empieza a hablar", "Commencez à parler"],
  s3p: [
    "Leave with phrases you'll use the same day, plus a guide to keep practicing.",
    "Saia com frases que você vai usar no mesmo dia e um guia para continuar praticando.",
    "Sal con frases que usarás el mismo día y una guía para seguir practicando.",
    "Repartez avec des phrases utiles dès le jour même et un guide pour continuer."
  ],

  // Plan
  tag: ["Starter plan", "Plano inicial", "Plan inicial", "Formule de départ"],
  price_note: ["one-time payment · 2 classes", "pagamento único · 2 aulas", "pago único · 2 clases", "paiement unique · 2 cours"],
  when_label: ["When", "Quando", "Cuándo", "Quand"],
  when_val: ["Mondays & Saturdays", "Segundas e sábados", "Lunes y sábados", "Lundis et samedis"],
  where_label: ["Where", "Onde", "Dónde", "Où"],
  where_val: ["In person · UFSM – School Arena", "Presencial · UFSM – School Arena", "Presencial · UFSM – School Arena", "En présentiel · UFSM – School Arena"],
  f1: [
    "Essential phrases: greetings, numbers, directions, shopping",
    "Frases essenciais: cumprimentos, números, direções, compras",
    "Frases esenciales: saludos, números, direcciones, compras",
    "Phrases essentielles : salutations, nombres, directions, achats"
  ],
  f2: [
    "Vocabulary for university, work and daily life",
    "Vocabulário para a universidade, o trabalho e o dia a dia",
    "Vocabulario para la universidad, el trabajo y el día a día",
    "Vocabulaire pour l'université, le travail et la vie quotidienne"
  ],
  f3: [
    "Pronunciation practice",
    "Prática de pronúncia",
    "Práctica de pronunciación",
    "Pratique de la prononciation"
  ],
  f4: ["Phrase guide to keep", "Guia de frases para levar", "Guía de frases para llevar", "Guide de phrases à garder"],

  // Enroll form
  enroll_title: ["Sign up for the 2-day plan", "Inscreva-se no plano de 2 dias", "Inscríbete en el plan de 2 días", "Inscrivez-vous à la formule 2 jours"],
  l_name: ["Full name", "Nome completo", "Nombre completo", "Nom complet"],
  l_country: ["Country", "País", "País", "Pays"],
  l_contact: ["WhatsApp or e-mail", "WhatsApp ou e-mail", "WhatsApp o e-mail", "WhatsApp ou e-mail"],
  l_level: [
    "Your level",
    "Seu nível",
    "Tu nivel",
    "Votre niveau"
  ],
  lv1: ["Zero — total beginner", "Zero — iniciante total", "Cero — principiante total", "Zéro — grand débutant"],
  lv2: ["A little — I know some words", "Um pouco — sei algumas palavras", "Un poco — sé algunas palabras", "Un peu — je connais quelques mots"],
  lv3: ["Basic — simple conversations", "Básico — conversas simples", "Básico — conversaciones simples", "Basique — conversations simples"],
  l_start: ["Which week do you want to start?", "Em qual semana você quer começar?", "¿Qué semana quieres empezar?", "Quelle semaine voulez-vous commencer ?"],
  st1: ["This week", "Esta semana", "Esta semana", "Cette semaine"],
  st2: ["Next week", "Próxima semana", "La próxima semana", "La semaine prochaine"],
  st3: ["Not sure yet", "Ainda não sei", "Aún no sé", "Pas encore sûr"],
  btn_book: ["Sign up via WhatsApp", "Inscrever pelo WhatsApp", "Inscribirme por WhatsApp", "S'inscrire via WhatsApp"],

  // About
  about_p1: [
    "ChrisWorld was started by Chris, an international student at UFSM who knows what it's like to live in a new language every day.",
    "O ChrisWorld foi criado por Chris, estudante internacional da UFSM que sabe como é viver em um novo idioma todos os dias.",
    "ChrisWorld fue creado por Chris, estudiante internacional de la UFSM que sabe lo que es vivir en un idioma nuevo cada día.",
    "ChrisWorld a été créé par Chris, étudiant international à l'UFSM qui sait ce que c'est de vivre chaque jour dans une nouvelle langue."
  ],
  about_p2: [
    "We bring people together: foreigners learning Portuguese and Brazilians learning English, Spanish and French — in class and beyond.",
    "Unimos pessoas: estrangeiros aprendendo português e brasileiros aprendendo inglês, espanhol e francês — na aula e fora dela.",
    "Unimos personas: extranjeros aprendiendo portugués y brasileños aprendiendo inglés, español y francés — en clase y fuera de ella.",
    "Nous rassemblons les gens : des étrangers qui apprennent le portugais et des Brésiliens qui apprennent l'anglais, l'espagnol et le français — en cours et au-delà."
  ],

  // Teach
  teach_title: ["Want to teach with us?", "Quer ensinar com a gente?", "¿Quieres enseñar con nosotros?", "Envie d'enseigner avec nous ?"],
  teach_p: [
    "Speak Portuguese, English, Spanish or French well? Teach it to students who really need it.",
    "Fala bem português, inglês, espanhol ou francês? Ensine para estudantes que realmente precisam.",
    "¿Hablas bien portugués, inglés, español o francés? Enséñalo a estudiantes que realmente lo necesitan.",
    "Vous parlez bien portugais, anglais, espagnol ou français ? Enseignez-le à des étudiants qui en ont vraiment besoin."
  ],
  t1: ["Classes on Mondays & Saturdays at UFSM", "Aulas às segundas e sábados na UFSM", "Clases los lunes y sábados en la UFSM", "Cours les lundis et samedis à l'UFSM"],
  t2: ["Meet students from all over the world", "Conheça estudantes do mundo todo", "Conoce estudiantes de todo el mundo", "Rencontrez des étudiants du monde entier"],
  t3: [
    "Native speakers of English, Spanish and French are very welcome",
    "Falantes nativos de inglês, espanhol e francês são muito bem-vindos",
    "Hablantes nativos de inglés, español y francés son muy bienvenidos",
    "Les locuteurs natifs d'anglais, d'espagnol et de français sont les bienvenus"
  ],
  teach_form: ["Apply to be a teacher", "Candidate-se a professor", "Postúlate como profesor", "Postulez comme professeur"],
  l_city: ["City", "Cidade", "Ciudad", "Ville"],
  l_langs: ["Languages you speak", "Idiomas que você fala", "Idiomas que hablas", "Langues parlées"],
  l_exp: ["Teaching experience", "Experiência como professor", "Experiencia enseñando", "Expérience d'enseignement"],
  ph_exp: ["Tell us a little about yourself", "Conte um pouco sobre você", "Cuéntanos un poco sobre ti", "Parlez-nous un peu de vous"],
  btn_apply: ["Send application", "Enviar candidatura", "Enviar postulación", "Envoyer la candidature"],

  // Contact
  contact_p: [
    "Questions about the plan, schedules or anything else? We reply fast on WhatsApp.",
    "Dúvidas sobre o plano, horários ou outra coisa? Respondemos rápido no WhatsApp.",
    "¿Preguntas sobre el plan, horarios u otra cosa? Respondemos rápido por WhatsApp.",
    "Des questions sur la formule, les horaires ou autre ? Nous répondons vite sur WhatsApp."
  ],
  l_message: ["Message", "Mensagem", "Mensaje", "Message"],
  ph_message: [
    "Hi! I'd like to know more about the 2-day plan…",
    "Oi! Quero saber mais sobre o plano de 2 dias…",
    "¡Hola! Quiero saber más sobre el plan de 2 días…",
    "Bonjour ! J'aimerais en savoir plus sur la formule 2 jours…"
  ],
  btn_wa: ["Send on WhatsApp", "Enviar no WhatsApp", "Enviar por WhatsApp", "Envoyer sur WhatsApp"],
  btn_email: ["Send by e-mail", "Enviar por e-mail", "Enviar por e-mail", "Envoyer par e-mail"],
  i_phone: ["Phone / WhatsApp", "Telefone / WhatsApp", "Teléfono / WhatsApp", "Téléphone / WhatsApp"],
  i_address: ["Address", "Endereço", "Dirección", "Adresse"],

  // Report
  report_p: [
    "Something went wrong with a class, a teacher, a payment or this website? Tell us — we take every report seriously.",
    "Algo deu errado com uma aula, um professor, um pagamento ou este site? Conte para nós — levamos todo relato a sério.",
    "¿Algo salió mal con una clase, un profesor, un pago o este sitio? Cuéntanos — tomamos en serio cada reporte.",
    "Un problème avec un cours, un professeur, un paiement ou ce site ? Dites-le-nous — nous prenons chaque signalement au sérieux."
  ],
  l_type: ["What is it about?", "Sobre o que é?", "¿Sobre qué es?", "De quoi s'agit-il ?"],
  rt1: ["A class", "Uma aula", "Una clase", "Un cours"],
  rt2: ["A teacher", "Um professor", "Un profesor", "Un professeur"],
  rt3: ["Payment", "Pagamento", "Pago", "Paiement"],
  rt4: ["The website", "O site", "El sitio web", "Le site"],
  rt5: ["Other", "Outro", "Otro", "Autre"],
  l_details: ["What happened?", "O que aconteceu?", "¿Qué pasó?", "Que s'est-il passé ?"],
  l_contact_opt: ["Your contact (optional)", "Seu contato (opcional)", "Tu contacto (opcional)", "Votre contact (facultatif)"],
  btn_report: ["Send report", "Enviar relato", "Enviar reporte", "Envoyer le signalement"],

  // FAQ
  q1: ["Where exactly are the classes?", "Onde exatamente são as aulas?", "¿Dónde son exactamente las clases?", "Où ont lieu les cours exactement ?"],
  a1: [
    "In person at UFSM, in the School Arena — Rua Roraima, 1000, Santa Maria.",
    "Presencialmente na UFSM, na School Arena — Rua Roraima, 1000, Santa Maria.",
    "Presencialmente en la UFSM, en la School Arena — Rua Roraima, 1000, Santa Maria.",
    "En présentiel à l'UFSM, à la School Arena — Rua Roraima, 1000, Santa Maria."
  ],
  q2: ["When are the classes?", "Quando são as aulas?", "¿Cuándo son las clases?", "Quand ont lieu les cours ?"],
  a2: [
    "The 2-day plan is one class on Monday and one on Saturday.",
    "O plano de 2 dias tem uma aula na segunda e uma no sábado.",
    "El plan de 2 días tiene una clase el lunes y otra el sábado.",
    "La formule 2 jours comprend un cours le lundi et un le samedi."
  ],
  q3: ["How do I pay the R$ 50?", "Como pago os R$ 50?", "¿Cómo pago los R$ 50?", "Comment payer les 50 R$ ?"],
  a3: [
    "After you sign up, we'll send you the payment details on WhatsApp.",
    "Depois da inscrição, enviamos os dados de pagamento pelo WhatsApp.",
    "Después de inscribirte, te enviamos los datos de pago por WhatsApp.",
    "Après l'inscription, nous vous envoyons les informations de paiement sur WhatsApp."
  ],
  q4: [
    "I'm a total beginner. Can I join?",
    "Sou iniciante total. Posso participar?",
    "Soy principiante total. ¿Puedo participar?",
    "Je suis grand débutant. Puis-je participer ?"
  ],
  a4: [
    "Yes! The 2-day plan is made for beginners in any of our languages.",
    "Sim! O plano de 2 dias é feito para iniciantes em qualquer um dos nossos idiomas.",
    "¡Sí! El plan de 2 días está hecho para principiantes en cualquiera de nuestros idiomas.",
    "Oui ! La formule 2 jours est faite pour les débutants, dans toutes nos langues."
  ],

  // Location
  loc_p: ["Classes take place at UFSM – School Arena.", "As aulas acontecem na UFSM – School Arena.", "Las clases son en la UFSM – School Arena.", "Les cours ont lieu à l'UFSM – School Arena."],
  btn_map: ["Open in Google Maps", "Abrir no Google Maps", "Abrir en Google Maps", "Ouvrir dans Google Maps"],

  // Footer
  footer_tag: [
    "Language classes for international students and Brazilians.",
    "Aulas de idiomas para estudantes internacionais e brasileiros.",
    "Clases de idiomas para estudiantes internacionales y brasileños.",
    "Cours de langues pour étudiants internationaux et Brésiliens."
  ],
  footer_made: ["Made & hosted by", "Feito e hospedado pela", "Hecho y alojado por", "Conçu et hébergé par"],

  // Form messages
  err_required: ["Please fill in the required fields.", "Preencha os campos obrigatórios.", "Completa los campos obligatorios.", "Veuillez remplir les champs obligatoires."],
  ok_wa: ["Opening WhatsApp… just press send! ✅", "Abrindo o WhatsApp… é só enviar! ✅", "Abriendo WhatsApp… ¡solo envía! ✅", "Ouverture de WhatsApp… il suffit d'envoyer ! ✅"]
};
