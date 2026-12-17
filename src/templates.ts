export const types = [
  "Candidate outreach",
  "Interview invitation",
  "Interview follow-up",
  "Rejection email",
  "Job offer",
  "Application acknowledgement",
] as const;
export const languages = ["English", "Español", "Português"] as const;
export const locales = ["en", "es", "pt-BR"];
export const tones = ["Formal", "Neutral", "Casual"] as const;
export const sample = {
  candidate: "Sofia",
  company: "Acme Studio",
  job: "Product Designer",
  recruiter: "Alex Morgan",
  extra: "",
};
export type Details = typeof sample;
export type Settings = {
  language: 0 | 1 | 2;
  tone: 0 | 1 | 2;
  type: (typeof types)[number];
  details: Details;
};
export const initial: Settings = {
  language: 0,
  tone: 1,
  type: types[0],
  details: sample,
};
type Variants = [string, string, string];
type Catalogue = {
  greeting: Variants;
  closing: Variants;
  messages: Record<Settings["type"], [string, ...Variants]>;
};

const labels = [
  ["Candidate name", "Company", "Job title", "Your name"],
  ["Nombre", "Empresa", "Puesto", "Tu nombre"],
  ["Nome", "Empresa", "Cargo", "Seu nome"],
];

export function containsPlaceholder(
  text: string,
  language: Settings["language"],
) {
  return labels[language].some((label) => text.includes("[" + label + "]"));
}

export function generate({ language, tone, type, details }: Settings) {
  const placeholders = labels[language];
  const rejection = type === "Rejection email";
  const [name, c, j, r] = [
    details.candidate,
    details.company,
    details.job,
    details.recruiter,
  ].map((s, i) => s.trim() || "[" + placeholders[i] + "]");
  const catalogues: Catalogue[] = [
    {
      greeting: [
        `Dear ${name},`,
        `Hi ${name},`,
        rejection ? `Hi ${name},` : `Hey ${name}!`,
      ],
      closing: ["Kind regards,", "Best regards,", "All the best,"],
      messages: {
        "Candidate outreach": [
          `${j} opportunity at ${c}`,
          `I am reaching out on behalf of ${c} regarding our ${j} position. Your professional background caught my attention, and I would welcome the opportunity to learn more about your experience.

Would you be available for a brief conversation next week to discuss the role and your career goals?`,
          `I came across your profile and thought your experience could be a great fit for the ${j} role at ${c}.

I’d love to share more about the team and learn what you’re looking for in your next role. Would you be open to a brief conversation this week?`,
          `Your profile caught my eye! We’re looking for someone to join ${c} in the ${j} role, and I’d love to hear what you’re working on.

Up for a quick chat about the team and the role this week?`,
        ],
        "Interview invitation": [
          `Interview invitation for ${j} at ${c}`,
          `Thank you for your interest in the ${j} position at ${c}. We would like to invite you to an interview to discuss your experience and the responsibilities of the role.

Please share a few suitable dates and times, including your time zone. Let us know if there is anything we can do to make the interview more accessible.`,
          `We’d like to invite you to interview for the ${j} role at ${c}. We’re looking forward to hearing about your experience and answering your questions.

Could you share a few times that work for you, along with your time zone?`,
          `We’d love to meet you and chat about the ${j} role at ${c}!

When would be a good time for an interview? We’d be happy to answer any questions about the team.`,
        ],
        "Interview follow-up": [
          `Following up on your ${j} interview at ${c}`,
          `Thank you for taking the time to interview for the ${j} position at ${c}. We appreciate the opportunity to learn about your experience.

We will contact you once we have an update. Please feel free to reach out with any questions in the meantime.`,
          `Thank you for speaking with us about the ${j} role at ${c}. It was a pleasure getting to know you.

We’ll be in touch as soon as we have an update. Is there anything else you’d like to know about the role?`,
          `It was great chatting with you about the ${j} role at ${c}! Thanks for making time for us.

We’ll let you know when we have news. If any questions come up, just reply here.`,
        ],
        "Rejection email": [
          `Your application for ${j} at ${c}`,
          `Thank you for the time you invested in applying for the ${j} position at ${c}. After careful consideration, we have decided not to proceed with your application.

We appreciate your interest and wish you every success in your career.`,
          `Thank you for your interest in the ${j} role at ${c}. We’ve decided not to move forward with your application for this position.

We appreciate the time you put into your application and wish you the best in your search.`,
          `Thanks for taking the time to apply for the ${j} role at ${c}. I’m sorry to share that we won’t be moving ahead with your application.

We appreciate your interest and wish you success in your search.`,
        ],
        "Job offer": [
          `Offer for the ${j} position at ${c}`,
          `On behalf of ${c}, I am pleased to offer you the position of ${j}.

Please let me know when you would be available to review the terms of the offer and discuss the next steps.`,
          `We’re delighted to offer you the ${j} role at ${c}. We’d be excited to have you on the team.

When would be a good time to go through the offer together and answer your questions?`,
          `Great news! We’d love for you to join ${c} in the ${j} role.

Can we set up a quick call to walk through the offer and talk about what comes next?`,
        ],
        "Application acknowledgement": [
          `Application received for ${j} at ${c}`,
          `We confirm receipt of your application for the ${j} position at ${c}.

Our team will review your qualifications and contact you if you are selected for the next stage. Thank you for your interest.`,
          `Thank you for applying for the ${j} role at ${c}. We’ve received your application.

Our team will review it and reach out if we’d like to schedule a conversation.`,
          `Thanks for applying for the ${j} role at ${c}! We’ve received your application.

We’ll take a look and get in touch if we’d like to set up a chat.`,
        ],
      },
    },
    {
      greeting: [
        `Buen día, ${name}:`,
        `Hola, ${name}:`,
        rejection ? `Hola, ${name}:` : `¡Hola, ${name}!`,
      ],
      closing: [
        "Atentamente,",
        "Un saludo,",
        rejection ? "Saludos," : "¡Saludos!",
      ],
      messages: {
        "Candidate outreach": [
          `Oportunidad profesional en ${c} — ${j}`,
          `Le escribo en nombre de ${c} para presentarle una oportunidad en el puesto de ${j}. Su trayectoria profesional nos ha llamado la atención.

¿Tendría disponibilidad para conversar sobre el puesto y sus objetivos profesionales?`,
          `He visto tu perfil y creo que tu experiencia podría encajar muy bien con el puesto de ${j} en ${c}.

Me gustaría contarte más sobre el equipo y conocer tus expectativas profesionales. ¿Tendrías tiempo para una breve llamada esta semana?`,
          `¡Me llamó la atención tu perfil! En ${c} estamos buscando a alguien para el puesto de ${j}.

¿Tienes un momento para hablar esta semana? Me encantaría contarte más y saber qué buscas en tu próximo trabajo.`,
        ],
        "Interview invitation": [
          `Invitación a una entrevista en ${c} — ${j}`,
          `Le agradecemos su interés en el puesto de ${j} en ${c}. Nos gustaría coordinar una entrevista para conocer mejor su trayectoria.

¿Podría indicarnos su disponibilidad y zona horaria? Si necesita algún ajuste para participar en la entrevista, puede comunicárnoslo.`,
          `Nos gustaría invitarte a una entrevista para el puesto de ${j} en ${c}. Será una oportunidad para conocer tu trayectoria y resolver tus dudas.

¿Qué días y horarios te convienen? Por favor, incluye tu zona horaria.`,
          `¡Nos encantaría conocerte! Queremos invitarte a una entrevista para el puesto de ${j} en ${c}.

¿Qué día y a qué hora te viene bien hablar?`,
        ],
        "Interview follow-up": [
          `Seguimiento de la entrevista en ${c} — ${j}`,
          `Le agradecemos el tiempo que nos dedicó durante la entrevista para el puesto de ${j} en ${c}.

Le informaremos en cuanto haya novedades sobre el proceso. Quedamos a su disposición para cualquier consulta.`,
          `Gracias por conversar con nosotros sobre el puesto de ${j} en ${c}. Fue un placer conocer más sobre tu trayectoria.

Te escribiremos en cuanto tengamos novedades. Si tienes alguna pregunta, puedes responder a este correo.`,
          `¡Qué gusto hablar contigo sobre el puesto de ${j} en ${c}! Gracias por tu tiempo.

Te avisaremos cuando haya novedades. Si te queda alguna duda, escríbeme cuando quieras.`,
        ],
        "Rejection email": [
          `Proceso de selección en ${c} — ${j}`,
          `Le agradecemos su interés en el puesto de ${j} en ${c}. Tras revisar su candidatura, hemos decidido no seguir adelante con su solicitud.

Valoramos el tiempo que nos ha dedicado y le deseamos mucho éxito profesional.`,
          `Gracias por tu interés en el puesto de ${j} en ${c}. Tras revisar tu perfil, hemos decidido no seguir adelante con tu candidatura para este puesto.

Agradecemos tu tiempo y te deseamos mucho éxito en tu búsqueda.`,
          `Gracias por tu interés en el puesto de ${j} en ${c}. Siento comunicarte que en esta ocasión no seguiremos adelante con tu candidatura.

Te deseamos lo mejor en tu búsqueda.`,
        ],
        "Job offer": [
          `Oferta de empleo en ${c} — ${j}`,
          `En nombre de ${c}, me complace ofrecerle el puesto de ${j}.

Le agradecería que me indicara su disponibilidad para revisar las condiciones de la oferta y los próximos pasos.`,
          `Nos alegra ofrecerte el puesto de ${j} en ${c}. Nos encantaría contar contigo en el equipo.

¿Cuándo podríamos hablar para repasar las condiciones de la oferta y resolver tus dudas?`,
          `¡Tenemos buenas noticias! Queremos ofrecerte el puesto de ${j} en ${c}.

¿Cuándo te viene bien hablar para que te cuente los detalles de la oferta?`,
        ],
        "Application acknowledgement": [
          `Candidatura recibida en ${c} — ${j}`,
          `Le confirmamos que hemos recibido su candidatura para el puesto de ${j} en ${c}.

Nuestro equipo revisará su perfil y se pondrá en contacto con usted si pasa a la siguiente etapa.`,
          `Gracias por postularte al puesto de ${j} en ${c}. Hemos recibido tu candidatura.

Revisaremos tu perfil y te contactaremos si avanzas a la siguiente etapa del proceso.`,
          `¡Gracias por tu interés en el puesto de ${j} en ${c}! Ya tenemos tu candidatura.

Vamos a revisar tu perfil y te escribiremos si pasas a la siguiente etapa.`,
        ],
      },
    },
    {
      greeting: [
        `Olá, ${name}.`,
        rejection ? `Olá, ${name},` : `Olá, ${name}! Tudo bem?`,
        rejection ? `Oi, ${name},` : `Oi, ${name}! Tudo bem?`,
      ],
      closing: ["Atenciosamente,", "Um abraço,", "Abraços,"],
      messages: {
        "Candidate outreach": [
          `Oportunidade na ${c} — ${j}`,
          `Entro em contato em nome da ${c} para apresentar uma oportunidade para o cargo de ${j}. Sua trajetória profissional chamou nossa atenção.

Teria disponibilidade para uma breve conversa sobre a posição e seus objetivos profissionais?`,
          `Vi seu perfil e acredito que sua experiência tem bastante a ver com a vaga de ${j} na ${c}.

Gostaria de contar um pouco mais sobre a equipe e entender o que você busca neste momento da carreira. Podemos conversar esta semana?`,
          `Seu perfil chamou minha atenção! Estamos com uma vaga de ${j} na ${c} e adoraria saber mais sobre o seu trabalho.

Topa bater um papo rápido esta semana? Posso te contar mais sobre a vaga e o time.`,
        ],
        "Interview invitation": [
          `Convite para entrevista na ${c} — ${j}`,
          `Agradecemos seu interesse na vaga de ${j} na ${c}. Gostaríamos de agendar uma entrevista para conhecer melhor sua experiência profissional.

Por gentileza, informe sua disponibilidade e seu fuso horário. Se precisar de algum recurso de acessibilidade para a entrevista, estamos à disposição.`,
          `Gostaríamos de convidar você para uma entrevista para a vaga de ${j} na ${c}. Será uma oportunidade para conhecer sua trajetória e esclarecer suas dúvidas.

Quais dias e horários seriam melhores para você? Por favor, inclua seu fuso horário.`,
          `Queremos te conhecer melhor! Vamos marcar uma entrevista para a vaga de ${j} na ${c}?

Quais horários funcionam melhor para você?`,
        ],
        "Interview follow-up": [
          `Retorno sobre a entrevista na ${c} — ${j}`,
          `Agradecemos sua participação na entrevista para a vaga de ${j} na ${c}. Foi um prazer conhecer sua trajetória.

Entraremos em contato assim que houver novidades sobre o processo seletivo. Permanecemos à disposição para esclarecer dúvidas.`,
          `Agradecemos a conversa sobre a vaga de ${j} na ${c}. Foi muito bom conhecer um pouco mais sobre sua experiência.

Assim que tivermos novidades, entraremos em contato. Se surgir alguma dúvida, é só responder a este e-mail.`,
          `Adoramos o papo sobre a vaga de ${j} na ${c}! Foi ótimo conhecer você.

Assim que tiver novidades, te aviso. Se quiser perguntar mais alguma coisa, pode me chamar por aqui.`,
        ],
        "Rejection email": [
          `Retorno sobre a vaga de ${j} na ${c}`,
          `Agradecemos seu interesse na vaga de ${j} na ${c}. Após uma análise cuidadosa, decidimos não dar continuidade à sua candidatura.

Valorizamos o tempo dedicado ao processo e desejamos sucesso em sua trajetória profissional.`,
          `Agradecemos sua participação no processo seletivo para a vaga de ${j} na ${c}. Neste momento, decidimos não seguir com sua candidatura para a próxima etapa.

Valorizamos o tempo que você dedicou ao processo e desejamos sucesso na sua busca.`,
          `Agradeço seu interesse na vaga de ${j} na ${c}. Sinto dizer que, desta vez, não vamos seguir com a sua candidatura.

Desejo muito sucesso nos seus próximos passos.`,
        ],
        "Job offer": [
          `Proposta de trabalho na ${c} — ${j}`,
          `Em nome da ${c}, tenho a satisfação de oferecer a você o cargo de ${j}.

Por gentileza, informe sua disponibilidade para conversarmos sobre as condições da proposta e os próximos passos.`,
          `É com alegria que oferecemos a você a vaga de ${j} na ${c}. Será um prazer ter você na equipe.

Quando podemos conversar sobre os detalhes da proposta e esclarecer suas dúvidas?`,
          `Temos uma ótima notícia! Queremos te oferecer a vaga de ${j} na ${c}.

Vamos marcar um papo para falar sobre a proposta e combinar os próximos passos?`,
        ],
        "Application acknowledgement": [
          `Candidatura recebida — ${j} na ${c}`,
          `Confirmamos o recebimento de sua candidatura à vaga de ${j} na ${c}.

Nossa equipe analisará seu perfil e entrará em contato caso você avance para a próxima etapa. Agradecemos seu interesse.`,
          `Recebemos sua candidatura para a vaga de ${j} na ${c}. Agradecemos seu interesse em fazer parte da nossa equipe.

Vamos analisar seu perfil e entraremos em contato se você passar para a próxima etapa.`,
          `Sua candidatura para a vaga de ${j} na ${c} chegou por aqui! Que bom saber do seu interesse.

Vamos analisar seu perfil e te chamar se você passar para a próxima etapa.`,
        ],
      },
    },
  ];
  const { greeting, closing, messages } = catalogues[language];
  const [subject, ...texts] = messages[type];
  return {
    subject,
    body: [
      greeting[tone],
      texts[tone],
      details.extra.trim(),
      closing[tone] + "\n" + r,
    ]
      .filter(Boolean)
      .join("\n\n"),
  };
}
