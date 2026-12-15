import Image from "next/image";

const WHATSAPP_NUMBER = "524492876655";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hola, me gustaría agendar una cita en Sonriendo."
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;
const PHONE_DISPLAY = "449 287 6655";
const PHONE_TEL = "+524492876655";
const INSTAGRAM_URL =
  "https://www.instagram.com/sonrieendo?dmpr=MTJ0M2ZyN3huZmg0Mg==";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Mayor+Pablo+Garcia+117+Col+San+Pedro+Aguascalientes";

const services = [
  {
    title: "Limpiezas dentales",
    description:
      "Prevención profesional para mantener tus encías sanas, tu sonrisa fresca y una salud bucal impecable.",
    icon: "sparkle",
  },
  {
    title: "Endodoncia especializada",
    description:
      "Tratamiento preciso y cuidadoso para salvar piezas dentales, aliviar el dolor y devolver confort a tu sonrisa.",
    icon: "tooth",
  },
  {
    title: "Resinas estéticas",
    description:
      "Restauraciones naturales que recuperan la forma, función y armonía de tus dientes con un acabado discreto.",
    icon: "gem",
  },
  {
    title: "Extracciones",
    description:
      "Procedimientos seguros y atentos, con una valoración clara y el acompañamiento que necesitas en cada paso.",
    icon: "shield",
  },
  {
    title: "Urgencias dentales",
    description:
      "Atención oportuna cuando más lo necesitas, con un diagnóstico honesto y soluciones para recuperar tu tranquilidad.",
    icon: "clock",
  },
];

const testimonials = [
  {
    name: "Paciente satisfecha",
    text: "La Dra. Elsa me explicó todo con mucha paciencia y el tratamiento fue muy cómodo. Me dio mucha confianza desde la primera cita.",
    treatment: "Endodoncia",
  },
  {
    name: "Paciente satisfecha",
    text: "El lugar se siente limpio, tranquilo y muy profesional. El resultado de mi limpieza y resina superó lo que esperaba.",
    treatment: "Limpieza y resina",
  },
  {
    name: "Paciente satisfecha",
    text: "Llegué con una urgencia y me atendieron rápido. Excelente trato y mucha claridad en cada paso del procedimiento.",
    treatment: "Urgencia dental",
  },
];

const faqs = [
  {
    q: "¿Cómo puedo agendar una cita?",
    a: "Puedes agendar por WhatsApp o por llamada al 449 287 6655. Con gusto te ayudamos a encontrar el horario ideal de lunes a viernes, de 9:00 a 20:00.",
  },
  {
    q: "¿Atienden urgencias dentales?",
    a: "Sí. Si tienes dolor, una fractura o cualquier molestia urgente, contáctanos por WhatsApp o llamada para recibir atención lo antes posible.",
  },
  {
    q: "¿Qué puedo esperar en mi primera consulta?",
    a: "Realizamos una valoración cuidadosa, escuchamos tus molestias y objetivos, y te explicamos las opciones de tratamiento con claridad y honestidad.",
  },
  {
    q: "¿La endodoncia es dolorosa?",
    a: "La endodoncia moderna está diseñada para aliviar el dolor, no para causarlo. La Dra. Elsa se especializa en endodoncia y realiza el procedimiento con técnica precisa y un enfoque muy cuidadoso.",
  },
  {
    q: "¿Cada cuánto se recomienda una limpieza dental?",
    a: "En general se recomienda cada 6 meses, aunque puede variar según tus hábitos y necesidades. En tu valoración te daremos la recomendación ideal para ti.",
  },
];

function ServiceIcon({ name }: { name: string }) {
  const common = "h-6 w-6";
  switch (name) {
    case "sparkle":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
        </svg>
      );
    case "tooth":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-1.8 0-2.7.9-4.2.9S5.1 3 3.9 3C2.1 3 1.5 4.8 1.5 6.6c0 2.7.9 5.4 1.8 7.5.6 1.5 1.2 3.9 2.4 5.7.6.9 1.2 1.2 1.8 1.2.9 0 1.2-.9 1.5-2.1.3-1.5.9-3.9 2.1-3.9s1.8 2.4 2.1 3.9c.3 1.2.6 2.1 1.5 2.1.6 0 1.2-.3 1.8-1.2 1.2-1.8 1.8-4.2 2.4-5.7.9-2.1 1.8-4.8 1.8-7.5 0-1.8-.6-3.6-2.4-3.6-1.2 0-2.1.9-3.9.9S13.8 3 12 3Z" />
        </svg>
      );
    case "gem":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M18.375 3.75 19.5 6l2.25 1.125L19.5 8.25 18.375 10.5 17.25 8.25 15 7.125 17.25 6l1.125-2.25Z" />
        </svg>
      );
    case "shield":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
        </svg>
      );
    case "clock":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2m6-2a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z" />
        </svg>
      );
    default:
      return null;
  }
}

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="min-h-full bg-background text-foreground">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-line/70 bg-[#faf8f5]/90 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between overflow-visible px-6 lg:h-24 lg:px-8">
          <a href="#inicio" className="relative flex items-center gap-3">
            <div className="relative top-5 rounded-full bg-[#faf8f5] p-1.5 shadow-sm ring-1 ring-line/70 lg:top-8">
              <Image
                src="/logo-sonriendo.png"
                alt="Logo Sonriendo"
                width={320}
                height={320}
                className="h-28 w-28 object-contain sm:h-36 sm:w-36 lg:h-52 lg:w-52"
                priority
              />
            </div>
            <div className="hidden leading-none pt-4 sm:block">
              <p className="font-serif text-2xl font-semibold tracking-wide text-foreground">
                Sonriendo
              </p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-muted">
                Clínica Dental
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-[13px] font-medium tracking-wide text-muted lg:flex">
            <a href="#servicios" className="transition-colors hover:text-primary">Servicios</a>
            <a href="#doctora" className="transition-colors hover:text-primary">La Doctora</a>
            <a href="#testimonios" className="transition-colors hover:text-primary">Testimonios</a>
            <a href="#resultados" className="transition-colors hover:text-primary">Resultados</a>
            <a href="#faq" className="transition-colors hover:text-primary">Preguntas</a>
            <a href="#contacto" className="transition-colors hover:text-primary">Contacto</a>
          </nav>

          <div className="flex items-center gap-4">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary !px-5 !py-3 !text-[12px]">
              <WhatsAppIcon className="h-4 w-4" />
              <span className="hidden sm:inline">Agendar cita</span>
              <span className="sm:hidden">Agendar</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="inicio" className="hero-pattern relative overflow-hidden pt-36 lg:pt-44">
        <div className="absolute -top-24 right-0 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-16 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div className="relative z-10">
            <p className="section-eyebrow fade-up">Clínica dental en Aguascalientes</p>
            <h1 className="fade-up-delay-1 mt-6 font-serif text-5xl leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Aquí comienza tu{" "}
              <span className="relative inline-block text-primary">
                mejor sonrisa
                <span className="absolute -bottom-1 left-0 h-[6px] w-full bg-accent/30" />
              </span>
              .
            </h1>
            <p className="fade-up-delay-2 mt-8 max-w-xl text-lg leading-8 text-muted">
              En <span className="font-medium text-foreground">Sonriendo</span>, la{" "}
              <span className="font-medium text-foreground">Dra. Elsa Jazmin Hernández Martínez</span>{" "}
              te brinda una atención dental cálida, honesta y de alta calidad, en un espacio
              pensado para tu comodidad y confianza.
            </p>
            <div className="fade-up-delay-3 mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <WhatsAppIcon className="h-4 w-4" />
                Agenda tu cita por WhatsApp
              </a>
              <a href="#servicios" className="btn-outline">
                Conoce nuestros servicios
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-10 gap-y-5 border-t border-line pt-8">
              <div>
                <p className="font-serif text-2xl font-semibold text-primary">Lun – Vie</p>
                <p className="mt-1 text-sm text-muted">09:00 a 20:00 hrs</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-primary">Atención cálida</p>
                <p className="mt-1 text-sm text-muted">Cuidado personalizado</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-primary">Urgencias</p>
                <p className="mt-1 text-sm text-muted">Respuesta oportuna</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="absolute -inset-4 rounded-[2.5rem] border border-accent/25" />
            <div className="absolute -right-6 -top-6 hidden h-28 w-28 rounded-full border border-primary/15 lg:block" />
            <div className="relative overflow-hidden rounded-[2rem] border border-line bg-white p-10 shadow-[0_20px_60px_rgba(30,43,43,0.08)] sm:p-14">
              <div className="absolute right-0 top-0 h-40 w-40 bg-primary/[0.04]" style={{ borderBottomLeftRadius: "100%" }} />
              <div className="relative flex flex-col items-center text-center">
                <div className="mb-8 flex h-56 w-56 items-center justify-center rounded-full bg-[#fbf9f6] p-6 ring-1 ring-line sm:h-72 sm:w-72">
                  <Image
                    src="/logo-sonriendo.png"
                    alt="Sonriendo - Clínica Dental"
                    width={438}
                    height={438}
                    className="h-full w-full object-contain"
                    priority
                  />
                </div>
                <p className="font-serif text-3xl text-foreground">Sonriendo</p>
                <div className="gold-line my-4" />
                <p className="max-w-xs text-sm leading-7 tracking-wide text-muted">
                  Dra. Elsa Jazmin Hernández Martínez
                </p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Especialista en Endodoncia
                </p>
              </div>
            </div>
            <div className="relative mx-auto mt-5 w-fit rounded-2xl border border-line bg-white px-6 py-4 shadow-lg sm:absolute sm:-bottom-5 sm:-left-6 sm:mx-0 sm:mt-0">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-light text-primary">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Tu sonrisa, en buenas manos</p>
                  <p className="text-xs text-muted">Atención profesional y cercana</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-10 sm:grid-cols-3 lg:px-8">
          {[
            { title: "Diagnóstico honesto", text: "Te explicamos cada opción con claridad para que tomes la mejor decisión." },
            { title: "Ambiente cómodo", text: "Un espacio cuidado para que tu visita sea tranquila y segura." },
            { title: "Enfoque en tu bienestar", text: "Tratamientos pensados para tu salud, función y estética dental." },
          ].map((item) => (
            <div key={item.title} className="flex gap-4">
              <div className="mt-1 h-2 w-2 flex-none rounded-full bg-accent" />
              <div>
                <p className="font-serif text-xl text-foreground">{item.title}</p>
                <p className="mt-2 text-sm leading-7 text-muted">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="servicios" className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:items-end">
            <div>
              <p className="section-eyebrow">Nuestros servicios</p>
              <h2 className="section-heading mt-5">
                Cuidado dental integral, con un toque humano.
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-muted lg:justify-self-end">
              Tratamientos diseñados para resolver tus necesidades con precisión, estética y
              comodidad. Desde una limpieza de rutina hasta una urgencia, estamos aquí para ti.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="card-lift group rounded-3xl border border-line bg-white p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-light text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <ServiceIcon name={service.icon} />
                  </div>
                  <span className="font-serif text-3xl text-line">0{index + 1}</span>
                </div>
                <h3 className="mt-8 font-serif text-2xl text-foreground">{service.title}</h3>
                <p className="mt-4 text-[15px] leading-7 text-muted">{service.description}</p>
              </div>
            ))}
            <div className="card-lift flex flex-col justify-between rounded-3xl border border-primary/20 bg-primary p-8 text-white">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                  Atención personalizada
                </p>
                <h3 className="mt-5 font-serif text-3xl leading-tight">
                  ¿No estás seguro de qué tratamiento necesitas?
                </h3>
                <p className="mt-4 text-[15px] leading-7 text-white/80">
                  Agenda una valoración. Te orientaremos con honestidad y un plan adecuado para ti.
                </p>
              </div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 self-start rounded-full bg-white px-6 py-3 text-sm font-semibold tracking-wide text-primary transition-transform hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Hablar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Doctor */}
      <section id="doctora" className="bg-surface-alt py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <div className="relative">
            <div className="absolute -left-4 -top-4 h-full w-full rounded-[2rem] border border-accent/30" />
            <div className="relative overflow-hidden rounded-[2rem] border border-line bg-white p-10 shadow-[0_20px_60px_rgba(30,43,43,0.06)] sm:p-14">
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <div className="mb-8 flex h-36 w-36 items-center justify-center rounded-full bg-primary-light text-primary">
                  <svg className="h-16 w-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                  </svg>
                </div>
                <p className="font-serif text-4xl text-foreground">Dra. Elsa Jazmin</p>
                <p className="mt-2 font-serif text-2xl text-primary">Hernández Martínez</p>
                <div className="gold-line my-6" />
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted">
                  Especialista en Endodoncia
                </p>
                <p className="mt-6 max-w-sm text-sm leading-7 text-muted">
                  Comprometida con una odontología precisa, ética y cercana, donde cada paciente se
                  siente escuchado y seguro.
                </p>
              </div>
            </div>
          </div>

          <div>
            <p className="section-eyebrow">Conoce a tu doctora</p>
            <h2 className="section-heading mt-5">
              Una atención profesional que se siente cercana.
            </h2>
            <p className="mt-8 text-lg leading-8 text-muted">
              La <span className="font-medium text-foreground">Dra. Elsa Jazmin Hernández Martínez</span> lidera
              Sonriendo con una visión clara: ofrecer tratamientos dentales de alto nivel, con
              calidez humana y resultados que inspiran confianza.
            </p>
            <p className="mt-5 text-lg leading-8 text-muted">
              Su especialidad en endodoncia, junto con un enfoque cuidadoso en cada procedimiento,
              permite atender desde cuidados preventivos hasta tratamientos que requieren precisión
              y delicadeza.
            </p>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {[
                { title: "Especialista en endodoncia", text: "Experiencia y precisión para salvar y proteger tus dientes." },
                { title: "Trato humano", text: "Escuchamos tus inquietudes y te acompañamos en todo momento." },
                { title: "Claridad y confianza", text: "Diagnósticos honestos y explicaciones sencillas." },
                { title: "Calidad en cada detalle", text: "Cuidado estético y funcional para una sonrisa duradera." },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-line bg-white/70 p-5">
                  <div className="flex items-start gap-3">
                    <span className="mt-1 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-primary/10 text-primary">
                      <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                    </span>
                    <div>
                      <p className="font-semibold text-foreground">{item.title}</p>
                      <p className="mt-1 text-sm leading-6 text-muted">{item.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Conoce tu mejor versión
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonios" className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-eyebrow justify-center">Testimonios</p>
            <h2 className="section-heading mt-5">Personas que ya están sonriendo con confianza.</h2>
            <p className="mt-6 text-lg leading-8 text-muted">
              La mejor carta de presentación es la experiencia de quienes confían en nosotros.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <div key={i} className="card-lift flex h-full flex-col rounded-3xl border border-line bg-white p-8">
                <div className="flex gap-1 text-accent" aria-label="5 de 5 estrellas">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <svg key={s} className="h-4 w-4 fill-current" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M10 15.27 16.18 19l-1.64-7.03L20 7.24l-7.19-.61L10 0 7.19 6.63 0 7.24l5.46 4.73L3.82 19z" />
                    </svg>
                  ))}
                </div>
                <p className="mt-6 flex-1 text-[15px] leading-8 text-muted">“{t.text}”</p>
                <div className="mt-8 flex items-center gap-4 border-t border-line pt-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-light font-serif text-lg text-primary">
                    S
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted">{t.treatment}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-muted">
            * Testimonios representativos de la experiencia de atención. Puedes ver más novedades en nuestro Instagram.
          </p>
        </div>
      </section>

      {/* Before / After */}
      <section id="resultados" className="bg-surface-alt py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-end">
            <div>
              <p className="section-eyebrow">Antes y después</p>
              <h2 className="section-heading mt-5">Resultados que se notan, sonrisas que se sienten.</h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-muted">
              Cada tratamiento se planifica con un enfoque estético y funcional. Aquí algunos de los
              cambios que más buscan nuestros pacientes.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Resinas estéticas",
                desc: "Recupera la forma y armonía de piezas dañadas o desgastadas con un acabado natural.",
                before: "Pieza dañada / desgaste",
                after: "Sonrisa armónica y natural",
              },
              {
                title: "Limpieza profunda",
                desc: "Elimina sarro y manchas para devolver brillo y salud a tus encías.",
                before: "Sarro y manchas",
                after: "Sensación fresca y limpia",
              },
              {
                title: "Endodoncia + restauración",
                desc: "Alivia el dolor y conserva tu diente, devolviendo su función y apariencia.",
                before: "Dolor / infección",
                after: "Diente funcional y sano",
              },
            ].map((item) => (
              <div key={item.title} className="card-lift overflow-hidden rounded-3xl border border-line bg-white">
                <div className="grid grid-cols-2">
                  <div className="flex min-h-[170px] flex-col items-center justify-center bg-[#efeae4] p-6 text-center">
                    <span className="mb-3 rounded-full border border-[#d8cec2] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">Antes</span>
                    <p className="font-serif text-lg leading-snug text-foreground/70">{item.before}</p>
                  </div>
                  <div className="flex min-h-[170px] flex-col items-center justify-center bg-primary-light p-6 text-center">
                    <span className="mb-3 rounded-full border border-primary/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">Después</span>
                    <p className="font-serif text-lg leading-snug text-primary">{item.after}</p>
                  </div>
                </div>
                <div className="p-7">
                  <h3 className="font-serif text-2xl text-foreground">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-6 rounded-3xl border border-line bg-white p-8 sm:flex-row">
            <div>
              <p className="font-serif text-2xl text-foreground">¿Quieres ver más resultados?</p>
              <p className="mt-2 text-sm leading-7 text-muted">Síguenos en Instagram para conocer casos reales, consejos y novedades de Sonriendo.</p>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline whitespace-nowrap"
            >
              Ver Instagram
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-background py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1fr_1.5fr] lg:px-8">
          <div>
            <p className="section-eyebrow">Preguntas frecuentes</p>
            <h2 className="section-heading mt-5">Resolvemos tus dudas con claridad.</h2>
            <p className="mt-6 text-lg leading-8 text-muted">
              Sabemos que ir al dentista puede generar preguntas. Aquí encontrarás respuestas a las más comunes.
            </p>
            <div className="mt-10 rounded-3xl border border-line bg-primary-light/50 p-8">
              <p className="font-serif text-2xl text-foreground">¿Tienes otra pregunta?</p>
              <p className="mt-3 text-sm leading-7 text-muted">Escríbenos y con gusto te atendemos personalmente.</p>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                <WhatsAppIcon className="h-4 w-4" />
                Enviar mensaje por WhatsApp
              </a>
            </div>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="group rounded-2xl border border-line bg-white p-6 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-foreground">
                  <span className="font-serif text-xl leading-snug">{faq.q}</span>
                  <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full border border-line text-primary transition-transform group-open:rotate-45">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-4 pr-10 text-[15px] leading-8 text-muted">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / CTA */}
      <section id="contacto" className="bg-surface-alt py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="rounded-[2rem] bg-primary p-10 text-white sm:p-12">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">Agenda tu cita</p>
              <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
                Tu mejor sonrisa comienza hoy.
              </h2>
              <p className="mt-6 max-w-lg text-lg leading-8 text-white/80">
                Escríbenos por WhatsApp o llámanos. Será un gusto atenderte y resolver tus dudas.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold uppercase tracking-[0.08em] text-primary transition-transform hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Agendar por WhatsApp
                </a>
                <a
                  href={PHONE_TEL}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/35 px-7 py-4 text-sm font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-white/10"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                  </svg>
                  Llamar ahora
                </a>
              </div>

              <div className="mt-12 border-t border-white/20 pt-8">
                <p className="text-sm text-white/70">Horario de atención</p>
                <p className="mt-2 font-serif text-2xl">Lunes a Viernes, 9:00 AM – 8:00 PM</p>
              </div>
            </div>

            <div className="rounded-[2rem] border border-line bg-white p-10 sm:p-12">
              <p className="section-eyebrow">Contacto</p>
              <h3 className="mt-5 font-serif text-3xl text-foreground">Visítanos o contáctanos</h3>

              <div className="mt-10 space-y-7">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-primary-light text-primary">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Dirección</p>
                    <p className="mt-1 text-sm leading-7 text-muted">
                      Mayor Pablo García #117, Col. San Pedro,<br />
                      Aguascalientes, Aguascalientes
                    </p>
                    <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-medium text-primary hover:underline">
                      Ver en Google Maps
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-primary-light text-primary">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Teléfono / WhatsApp</p>
                    <a href={PHONE_TEL} className="mt-1 block text-sm leading-7 text-muted hover:text-primary">
                      {PHONE_DISPLAY}
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-primary-light text-primary">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Horario</p>
                    <p className="mt-1 text-sm leading-7 text-muted">Lunes a Viernes: 9:00 AM – 8:00 PM</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-primary-light text-primary">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5Zm4.25 3.25a5.25 5.25 0 1 1 0 10.5 5.25 5.25 0 0 1 0-10.5Zm0 1.5a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5Zm5.1-3.55a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Instagram</p>
                    <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="mt-1 block text-sm leading-7 text-muted hover:text-primary">
                      @sonrieendo
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-line bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-8">
          <div>
            <div className="flex items-center gap-3">
              <Image src="/logo-sonriendo.png" alt="Logo Sonriendo" width={48} height={48} className="h-12 w-12 object-contain" />
              <div>
                <p className="font-serif text-2xl font-semibold text-foreground">Sonriendo</p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-muted">Clínica Dental</p>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-sm leading-7 text-muted">
              Aquí comienza tu mejor sonrisa. Atención dental profesional, cálida y de confianza en Aguascalientes.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">Navegación</p>
            <nav className="mt-5 flex flex-col gap-3 text-sm text-muted">
              <a href="#servicios" className="hover:text-primary">Servicios</a>
              <a href="#doctora" className="hover:text-primary">La Doctora</a>
              <a href="#testimonios" className="hover:text-primary">Testimonios</a>
              <a href="#resultados" className="hover:text-primary">Antes y después</a>
              <a href="#contacto" className="hover:text-primary">Contacto</a>
            </nav>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">Contacto</p>
            <div className="mt-5 space-y-3 text-sm leading-7 text-muted">
              <p>Mayor Pablo García #117, Col. San Pedro, Aguascalientes, Ags.</p>
              <p><a href={PHONE_TEL} className="hover:text-primary">{PHONE_DISPLAY}</a></p>
              <p><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-primary">@sonrieendo</a></p>
            </div>
          </div>
        </div>
        <div className="border-t border-line">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-xs text-muted sm:flex-row lg:px-8">
            <p>© 2026 Sonriendo. Todos los derechos reservados.</p>
            <p>Dra. Elsa Jazmin Hernández Martínez · Aguascalientes, México</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar cita por WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_25px_rgba(37,211,102,0.35)] transition-transform hover:scale-105 hover:bg-[#1fb85a]"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
