import { Language } from '../models/language';
import { legalNoticeHtml, privacyPolicyHtml } from './legal-texts';

/**
 * Central translation dictionary for the portfolio.
 *
 * Components read labels, copy text and legal-page HTML from this object based
 * on the currently selected language.
 */
export const translations = {
  en: {
    header: {
      languageLabel: 'Language selection',
      navigationLabel: 'Main navigation',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      aboutMe: 'About me',
      skills: 'Skills',
      projects: 'Projects',
      homepageLabel: 'Go to the homepage',
    },
    hero: {
      role: 'Full-Stack Developer',
      title: 'Bastian Wollny',
      workButton: 'Check my work',
      contactButton: 'Contact me',
      contactLinksLabel: 'Contact links',
      githubLabel: 'GitHub profile',
      linkedinLabel: 'LinkedIn profile',
      emailLabel: 'Send an email',
      scrollLabel: 'Scroll to about me',
      marqueeItems: [
        'Available for remote work',
        'Full-stack Developer',
        'Based in Bottrop',
        'Open to work',
      ],
    },
    about: {
      imageAlt: 'Portrait of Bastian Wollny',
      label: 'Who I Am',
      title: 'About me',
      intro:
        "I'm Bastian, a qualified IT specialist in application development with a passion for modern web development. I'm particularly fascinated by how frontend, backend and databases work together, as well as the possibilities offered by AI and automation. I enjoy developing well-thought-out solutions and understanding the technology behind them.",
      location:
        'I am based in Bottrop and looking for an opportunity to work as a full-stack developer. I am open to working on-site, in hybrid teams or remotely.',
      mindset:
        'I am curious and analytical, and I like to question existing approaches. Challenges motivate me to explore new perspectives and continuously deepen my technical understanding.',
      quality:
        'My goal is to develop sustainable, high-quality software solutions. I place particular importance on a structured approach, clean code architecture and long-term maintainability. Analytical thinking, a strong commitment to quality and solution-oriented collaboration form the foundation of my work.',
    },
    skills: {
      label: 'Technologies',
      title: 'Skill Set',
      intro:
        'I build interfaces with Angular and APIs with Python and Django. For Quizzly, I connected speech recognition to a quiz generator. For Videoflix, I automated video conversion. I run Coderr and KanMind on my own Linux VPS.',
      questionStart: 'Do you need',
      questionHighlight: 'another skill?',
      contact: 'Technologies are constantly evolving. That is exactly what makes software development exciting to me. I enjoy exploring new topics and look forward to developing solutions together and contributing my skills.',
      button: "Let's Talk",
      learningInterest: 'I enjoy learning new things',
      categoriesLabel: 'Skill categories',
      sharedLabel: 'Collaboration and learning',
      categories: {
        frontend: 'Frontend',
        backend: 'Backend',
        security: 'Security',
        ai: 'AI & Automation',
        deployment: 'Deployment',
      },
      descriptions: {
        frontend: 'Responsive interfaces, reusable components and accessible interaction.',
        backend: 'I model data in PostgreSQL and SQLite, test REST APIs and use Redis for background jobs and caching.',
        security: 'I use token authentication, permissions and input validation. Videoflix and Quizzly store JWTs in HttpOnly cookies.',
        ai: 'I use Codex and Claude Code for development. Quizzly pairs Whisper with Gemini. Videoflix queues FFmpeg jobs with Django RQ.',
        deployment: 'I deploy Coderr and KanMind with Docker Compose on a Linux VPS. Caddy routes requests to both apps over HTTPS.',
      },
      names: {
        accessibility: 'Accessibility',
        dataModelling: 'Data modelling',
        apiTests: 'API tests',
        tokenAuth: 'Token auth',
        accessControl: 'Access control',
        validation: 'Input validation',
        passwordHashing: 'Password hashing',
        environment: 'Environment config',
        growthMindset: 'Growth mindset',
      },
    },
    projects: {
      label: 'Portfolio',
      title: 'Featured Projects',
      intro:
        'Explore my frontend and backend projects. Open a project for details, source code and available demos.',
      closeDialog: 'Close project dialog',
      aboutQuestion: 'What is this project about?',
      fallbackDescription: 'Project description will be added soon.',
      github: 'GitHub',
      liveTest: 'Live demo',
      documentation: 'Documentation',
      courseCredit: 'Developed during training at Developer Akademie GmbH. I built the backend. The academy supplied the frontend.',
      courseLicense: 'Frontend license',
      nextProject: 'Next project',
    },
    testimonials: {
      title: 'What my colleagues say about me',
      carouselLabel: 'Testimonials carousel',
      controlsLabel: 'Carousel controls',
      previousLabel: 'Show previous testimonial',
      nextLabel: 'Show next testimonial',
      selectLabel: 'Show testimonial',
      items: [
        {
          id: 1,
          quote:
            'Basti approached the project highly professionally. He brings extensive knowledge of JavaScript and frontend architecture. I particularly appreciated his calm personality. He always stays cool and gets precisely to the point. Working with him was incredibly fun and fostered a great, conflict-free team dynamic. Everyone’s ideas and feedback were valued, resulting in genuine, productive teamwork on equal footing.',
          author: 'Timo Böning',
          role: 'Project Partner',
        },
        {
          id: 2,
          quote: [
            'The collaboration with Bastian was very pleasant from the very beginning. He brought a clear and well-structured approach to the project and explained complex topics in a very understandable and comprehensive way.',
            'Bastian has an impressive amount of knowledge and thinks ahead, identifying potential issues early on. He finds solutions extremely quickly and fixes problems efficiently. Even in stressful situations, he remains calm and composed, creating a very reassuring and positive working atmosphere. His JavaScript skills are also excellent.',
            'All of these skills make Bastian an excellent team member. Thank you very much for the great collaboration!',
          ].join('\n\n'),
          author: 'Magdalena Laurisch',
          role: 'Project Partner',
        },
        {
          id: 3,
          quote: [
            'Working with Bastian during the JOIN project was fantastic. He significantly shaped the structural foundation of the project and always maintained a sharp focus on both quality and long-term vision.',
            'Due to his meticulous approach and strong grasp of logic, I could always rely on him to think tasks through thoroughly and implement them cleanly. I especially appreciate his thirst for knowledge, his focus, and the clear, efficient way we found solutions together. What stands out most in my memory are our long coding nights together, during which he demonstrated remarkable perseverance.',
          ].join('\n\n'),
          author: 'Nico Leiteritz',
          role: 'JOIN Project Partner',
        },
        {
          id: 4,
          quote:
            'Working with Bastian was a true asset, both technically and personally. With his deep backend expertise—especially around Supabase—and his excellent understanding of clean, scalable data structures, he served as the technical backbone of our development. Even when challenges grew complex, his tireless commitment (often working late into the night) ensured our foundation was rock solid. Without his foresight and reliability, the project would never have reached this level of quality. I would gladly work with Bastian again anytime!',
          author: 'Kevin Reinhold Triebe',
          role: 'JOIN Project Partner',
        },
      ],
    },
    contact: {
      label: 'Contact me',
      title: "Let's work together",
      problemTitle: 'Got a problem to solve?',
      intro:
        'Feel free to contact me if you need support with a project. I bring a structured approach, technical understanding and a practical, solution-oriented mindset.',
      needDeveloper: 'Looking for a Full-stack Developer?',
      talkLink: "Let's talk!",
      websiteLabel: 'Leave this field empty',
      nameLabel: "What's your name?",
      namePlaceholder: 'Your name goes here',
      nameError: 'Please enter your name.',
      emailLabel: "What's your email?",
      emailPlaceholder: 'youremail@email.com',
      emailError: 'Please enter a valid email address.',
      messageLabel: 'How can I help you?',
      messagePlaceholder: 'Hello Bastian, I am interested in...',
      messageError: 'Please enter a message with at least 10 characters.',
      privacyStart: "I've read the",
      privacyLink: 'privacy policy',
      privacyEnd: 'and agree to the processing of my data as outlined.',
      privacyError: 'Please accept the privacy policy.',
      sending: 'Sending...',
      submit: 'Say Hello ;)',
      success: 'Your message has been sent successfully.',
      error: 'Something went wrong. Please try again later.',
    },
    footer: {
      homepageLabel: 'Back to the homepage',
      role: 'Full-stack Developer',
      location: 'Bottrop, Germany',
      copyright: '© Bastian Wollny 2026',
      navigationLabel: 'Footer navigation',
      links: {
        github: 'GitHub',
        linkedin: 'LinkedIn',
        email: 'Email',
        legalNotice: 'Legal Notice',
        privacyPolicy: 'Privacy Policy',
      },
    },
    legalNotice: {
      back: 'Back to main page',
      html: legalNoticeHtml.en,
    },
    privacyPolicy: {
      back: 'Back to main page',
      html: privacyPolicyHtml.en,
    },
  },
  de: {
    header: {
      languageLabel: 'Sprachauswahl',
      navigationLabel: 'Hauptnavigation',
      menuOpen: 'Navigationsmenü öffnen',
      menuClose: 'Navigationsmenü schließen',
      aboutMe: 'Über mich',
      skills: 'Kenntnisse',
      projects: 'Projekte',
      homepageLabel: 'Zur Startseite',
    },
    hero: {
      role: 'Fullstack-Entwickler',
      title: 'Bastian Wollny',
      workButton: 'Meine Projekte',
      contactButton: 'Kontakt',
      contactLinksLabel: 'Kontaktlinks',
      githubLabel: 'GitHub-Profil',
      linkedinLabel: 'LinkedIn-Profil',
      emailLabel: 'E-Mail schreiben',
      scrollLabel: 'Zum Über-mich-Bereich scrollen',
      marqueeItems: [
        'Ortsunabhängig verfügbar',
        'Fullstack-Entwickler',
        'Aus Bottrop',
        'Offen für neue Möglichkeiten',
      ],
    },
    about: {
      imageAlt: 'Porträt von Bastian Wollny',
      label: 'Wer ich bin',
      title: 'Über mich',
      intro:
        'Ich bin Bastian. Als ausgebildeter Fachinformatiker für Anwendungsentwicklung entwickle ich gern Webanwendungen, die im Alltag nützlich sind. Dabei möchte ich verstehen, wie Frontend, Backend und Datenbanken zusammenspielen. Auch KI und Automatisierung interessieren mich, wenn sie einen echten Nutzen bieten.',
      location:
        'Ich komme aus Bottrop und suche eine berufliche Perspektive als Fullstack-Entwickler. Dabei bin ich offen für die Zusammenarbeit vor Ort, in hybriden Teams oder remote.',
      mindset:
        'Ich bin neugierig, analytisch und hinterfrage gerne bestehende Ansätze. Herausforderungen motivieren mich, neue Perspektiven einzunehmen und mein technisches Verständnis kontinuierlich zu vertiefen.',
      quality:
        'Mein Anspruch ist es, nachhaltige und qualitativ hochwertige Softwarelösungen zu entwickeln. Dabei lege ich besonderen Wert auf eine strukturierte Herangehensweise, saubere Codearchitektur und langfristige Wartbarkeit. Analytisches Denken, ein ausgeprägtes Qualitätsbewusstsein und eine lösungsorientierte Zusammenarbeit bilden die Grundlage meiner Arbeit.',
    },
    skills: {
      label: 'Technologien',
      title: 'Skill Set',
      intro:
        'Ich entwickle Oberflächen mit Angular und APIs mit Python und Django. Für Quizzly habe ich Spracherkennung mit einem Quizgenerator verbunden, für Videoflix die Videokonvertierung automatisiert. Coderr und KanMind betreibe ich auf meinem Linux-Server.',
      questionStart: 'Du brauchst',
      questionHighlight: 'einen anderen Skill?',
      contact:
        'Technologien entwickeln sich ständig weiter. Genau das macht Softwareentwicklung für mich spannend. Ich arbeite mich gerne in neue Themen ein und freue mich darauf, gemeinsam Lösungen zu entwickeln und meine Fähigkeiten einzubringen.',
      button: 'Kontakt aufnehmen',
      learningInterest: 'Ich lerne gerne Neues',
      categoriesLabel: 'Skill-Kategorien',
      sharedLabel: 'Zusammenarbeit und Lernen',
      categories: {
        frontend: 'Frontend',
        backend: 'Backend',
        security: 'Security',
        ai: 'KI & Automation',
        deployment: 'Deployment',
      },
      descriptions: {
        frontend: 'Responsive Oberflächen, wiederverwendbare Komponenten und zugängliche Bedienung.',
        backend: 'Ich modelliere Daten in PostgreSQL und SQLite, teste REST-APIs und nutze Redis für Hintergrundaufgaben und Caching.',
        security: 'Ich prüfe Zugriffsrechte und Eingaben in der API. Videoflix und Quizzly nutzen JWTs in HttpOnly-Cookies.',
        ai: 'Ich nutze Codex und Claude Code bei der Entwicklung. Quizzly verbindet Whisper mit Gemini. In Videoflix steuert Django RQ die FFmpeg-Aufträge.',
        deployment: 'Coderr und KanMind laufen mit Docker Compose auf meinem Linux-VPS. Caddy leitet HTTPS-Anfragen an die jeweilige Anwendung weiter.',
      },
      names: {
        accessibility: 'Barrierefreiheit',
        dataModelling: 'Daten\u00admodellierung',
        apiTests: 'API-Tests',
        tokenAuth: 'Token-Auth',
        accessControl: 'Zugriffsrechte',
        validation: 'Eingabevalidierung',
        passwordHashing: 'Passwort-Hashing',
        environment: 'Umgebungsvariablen',
        growthMindset: 'Freude am Lernen',
      },
    },
    projects: {
      label: 'Portfolio',
      title: 'Ausgewählte Projekte',
      intro:
        'Hier findest du meine Frontend- und Backend-Projekte. Öffne ein Projekt für Details, Quellcode und verfügbare Demos.',
      closeDialog: 'Projekt-Dialog schließen',
      aboutQuestion: 'Worum geht es in diesem Projekt?',
      fallbackDescription: 'Die Projektbeschreibung wird bald ergänzt.',
      github: 'GitHub',
      liveTest: 'Demo öffnen',
      documentation: 'Dokumentation',
      courseCredit: 'Entwickelt im Rahmen des Weiterbildungsprogramms der Developer Akademie GmbH. Das Backend stammt von mir, das Frontend von der Akademie.',
      courseLicense: 'Frontend-Lizenz',
      nextProject: 'Nächstes Projekt',
    },
    testimonials: {
      title: 'Was Kolleginnen und Kollegen über mich sagen',
      carouselLabel: 'Rückmeldungen zum Durchblättern',
      controlsLabel: 'Karussell-Steuerung',
      previousLabel: 'Vorherige Rückmeldung anzeigen',
      nextLabel: 'Nächste Rückmeldung anzeigen',
      selectLabel: 'Rückmeldung anzeigen',
      items: [
        {
          id: 1,
          quote:
            'Basti ging das Projekt äußerst professionell an. Er bringt enormes Wissen in JavaScript und Frontend-Architektur mit. Besonders geschätzt habe ich seine ruhige Art. Er bleibt immer gelassen und kommt präzise auf den Punkt. Die Zusammenarbeit mit ihm hat unglaublich viel Spaß gemacht und zu einer großartigen, konfliktfreien Teamdynamik beigetragen. Die Ideen und das Feedback aller wurden wertgeschätzt, sodass eine echte, produktive Zusammenarbeit auf Augenhöhe entstand.',
          author: 'Timo Böning',
          role: 'Projektpartner',
        },
        {
          id: 2,
          quote: [
            'Die Zusammenarbeit mit Bastian war von Anfang an sehr angenehm. Er brachte eine klare und gut strukturierte Vorgehensweise in das Projekt ein und erklärte komplexe Themen auf sehr verständliche und umfassende Weise.',
            'Bastian verfügt über beeindruckend viel Wissen und denkt voraus, sodass er potenzielle Probleme frühzeitig erkennt. Er findet äußerst schnell Lösungen und behebt Probleme effizient. Selbst in stressigen Situationen bleibt er ruhig und besonnen und sorgt damit für eine sehr beruhigende und positive Arbeitsatmosphäre. Auch seine JavaScript-Kenntnisse sind sehr ausgeprägt.',
            'All diese Fähigkeiten machen Bastian zu einem hervorragenden Teammitglied. Vielen Dank für die tolle Zusammenarbeit!',
          ].join('\n\n'),
          author: 'Magdalena Laurisch',
          role: 'Projektpartnerin',
        },
        {
          id: 3,
          quote: [
            'Die Zusammenarbeit mit Bastian während des JOIN-Projekts war fantastisch. Er hat die strukturelle Grundlage des Projekts maßgeblich mitgestaltet und dabei stets sowohl die Qualität als auch die langfristige Perspektive fest im Blick behalten.',
            'Dank seiner sorgfältigen Arbeitsweise und seines ausgeprägten logischen Verständnisses konnte ich mich immer darauf verlassen, dass er Aufgaben gründlich durchdenkt und sauber umsetzt. Besonders schätze ich seinen Wissensdurst, seine Konzentration und die klare, effiziente Art, wie wir gemeinsam Lösungen gefunden haben. Am stärksten in Erinnerung geblieben sind mir unsere langen gemeinsamen Coding-Nächte, in denen er bemerkenswerte Ausdauer bewiesen hat.',
          ].join('\n\n'),
          author: 'Nico Leiteritz',
          role: 'JOIN-Projektpartner',
        },
        {
          id: 4,
          quote:
            'Die Zusammenarbeit mit Bastian war sowohl fachlich als auch menschlich eine echte Bereicherung. Mit seinem fundierten Backend-Wissen – insbesondere rund um Supabase – und seinem hervorragenden Verständnis für saubere, skalierbare Datenstrukturen bildete er das technische Rückgrat unserer Entwicklung. Selbst als die Herausforderungen komplexer wurden, sorgte sein unermüdlicher Einsatz (oft bis spät in die Nacht) dafür, dass unser Fundament absolut solide war. Ohne seinen Weitblick und seine Zuverlässigkeit hätte das Projekt niemals dieses Qualitätsniveau erreicht. Ich würde jederzeit sehr gerne wieder mit Bastian zusammenarbeiten!',
          author: 'Kevin Reinhold Triebe',
          role: 'JOIN-Projektpartner',
        },
      ],
    },
    contact: {
      label: 'Kontakt',
      title: 'Lass uns zusammenarbeiten',
      problemTitle: 'Gibt es ein Problem zu lösen?',
      intro:
        'Kontaktiere mich gerne, wenn du Unterstützung bei einem Projekt brauchst. Ich bringe Struktur, technisches Verständnis und eine lösungsorientierte Arbeitsweise mit.',
      needDeveloper: 'Du suchst einen Fullstack-Entwickler?',
      talkLink: 'Lass uns sprechen!',
      websiteLabel: 'Dieses Feld bitte leer lassen',
      nameLabel: 'Wie ist dein Name?',
      namePlaceholder: 'Dein Name',
      nameError: 'Bitte gib deinen Namen ein.',
      emailLabel: 'Wie ist deine E-Mail?',
      emailPlaceholder: 'deinemail@email.com',
      emailError: 'Bitte gib eine gültige E-Mail-Adresse ein.',
      messageLabel: 'Wie kann ich dir helfen?',
      messagePlaceholder: 'Hallo Bastian, ich interessiere mich für …',
      messageError: 'Bitte gib eine Nachricht mit mindestens 10 Zeichen ein.',
      privacyStart: 'Ich habe die',
      privacyLink: 'Datenschutzerklärung',
      privacyEnd: 'gelesen und stimme der Verarbeitung meiner Daten zu.',
      privacyError: 'Bitte akzeptiere die Datenschutzerklärung.',
      sending: 'Wird gesendet …',
      submit: 'Nachricht senden',
      success: 'Deine Nachricht wurde erfolgreich gesendet.',
      error: 'Etwas ist schiefgelaufen. Bitte versuche es später erneut.',
    },
    footer: {
      homepageLabel: 'Zur Startseite',
      role: 'Fullstack-Entwickler',
      location: 'Bottrop, Deutschland',
      copyright: '© Bastian Wollny 2026',
      navigationLabel: 'Navigation im Fußbereich',
      links: {
        github: 'GitHub',
        linkedin: 'LinkedIn',
        email: 'E-Mail',
        legalNotice: 'Impressum',
        privacyPolicy: 'Datenschutz',
      },
    },

    legalNotice: {
      back: 'Zurück zur Hauptseite',
      html: legalNoticeHtml.de,
    },
    privacyPolicy: {
      back: 'Zurück zur Hauptseite',
      html: privacyPolicyHtml.de,
    },
  },
} as const satisfies Record<Language, object>;
