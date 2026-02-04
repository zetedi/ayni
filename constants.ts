import { ValueItem, Language } from './types';

export const VALUES_LIST: ValueItem[] = [
  { icon: '🔥', key: 'focus' },
  { icon: '🌙', key: 'grace' },
  { icon: '🦁', key: 'honor' },
  { icon: '⚖️', key: 'integrity' },
  { icon: '😝', key: 'joy' },
  { icon: '♥️', key: 'love' },
  { icon: '🌌', key: 'peace' },
  { icon: '⚛️', key: 'presence' },
  { icon: '✨️', key: 'prosperity' },
  { icon: '🙏', key: 'respect' },
  { icon: '🦚', key: 'royalty' },
  { icon: '🧬', key: 'sovereignty' },
  { icon: '🦚', key: 'wisdom' },
];

export const TRANSLATIONS = {
  [Language.EN]: {
    nav: {
      home: 'Home',
      stay: 'Stay',
      profile: 'Profile',
      gift: 'Gift',
      experience: 'Experience',
      temple: 'Temple',
      eat: 'Eat',
      login: 'Login',
      signOut: 'Sign Out',
      manageEvents: 'Manage Events'
    },
    login: {
      title: 'Welcome to Ayni Sanctuary',
      subtitle: 'Sign in to access your profile and community features',
      googleButton: 'Continue with Google',
      facebookButton: 'Continue with Facebook',
      appleButton: 'Continue with Apple',
      loading: 'Signing in...',
      error: 'Sign-in failed. Please try again.'
    },
    values: {
      integrity: 'Integrity',
      honor: 'Honor',
      sovereignty: 'Sovereignty',
      prosperity: 'Prosperity',
      grace: 'Grace',
      royalty: 'Royalty',
      respect: 'Respect',
      joy: 'Joy',
      presence: 'Presence',
      focus: 'Focus',
      love: 'Love',
      peace: 'Peace',
      wisdom: 'Wisdom',
      title: 'Our Core Values'
    },
    hero: {
      title: 'Where community, creativity and collective consciousness thrive',
      subtitle: 'Building a legacy of wisdom and light.',
      cta: 'Join Us',
      movement: 'The Movement',
      less: 'Less',
      p1: 'Ayni means sacred reciprocity and interconnectedness. It is the timeless principle that all of life thrives through balance, harmony, and mutual care. From this ancient Andean wisdom, the Ayni Foundation was born as a living movement dedicated to restoring right relationship between humanity, nature, and spirit.',
      p2: 'Under its guiding light, the Ayni Sanctuary emerged as a heart centered home in the Sacred Valley of Peru. It is a place where the teachings of Ayni are not only remembered but lived. Built upon the principles of regeneration, authenticity, and mastery, the Sanctuary serves as a space for deep healing, conscious evolution, and the embodiment of a new way of being.',
      p3: 'The Ayni Team is a constellation of practitioners and creatives including meditation and yoga guides, musicians, storytellers, hospitality stewards, digital visionaries, and wisdom keepers of ancestral plant traditions. Each brings a unique mastery that forms a living tapestry of healing, creativity, and grounded leadership. United in purpose, they hold the Sanctuary with integrity, presence, and the spirit of sacred reciprocity.',
      p4: 'Ayni Sanctuary is a living ecosystem where community, land, and spirit co-create a regenerative way of being. Through organic living, sacred arts, energy medicine, and self mastery, it invites each person to remember their true nature. Here, harmony is not just taught, it is lived.'
    },
    footer: {
      connect: 'Connect with us',
      rights: 'All rights reserved.'
    },
    stay: {
      title: 'Stay & Rest',
      subtitle: 'Your home in the Sacred Valley.',
      loungeTitle: 'The Lounge',
      loungeTag: 'Community Space',
      loungeText: 'Here, warmth, creativity, and community come alive in a vibrant environment made for sharing meals, relaxing by the fire, connecting with others, or simply unwinding in comfort. With cozy seating, inspiring books, and nourishing dishes made from local ingredients, the Lounge offers a welcoming home base for rest, celebration, and authentic connection.',
      roomsTitle: 'Rooms & Suites',
      roomsSubtitle: 'Comfortable accommodations designed for deep rest.',
      features: {
          wifi: 'Wi-Fi access',
          bath: 'Private bathroom with hot water',
          kitchen: 'Kitchenette',
          balcony: 'Private Balcony',
          beds: 'Beds'
      },
      types: {
          suite: {
              title: 'Classic Suite',
              desc: 'One Queen Bed (plus the option of an additional Twin or Full bed).'
          },
          deluxe: {
              title: 'Deluxe Suite',
              desc: 'Two separate sleeping spaces one with a Twin bed one with a Full bed.'
          },
          bungalow: {
              title: 'Classic Bungalow',
              desc: '2 Twin deluxe beds.'
          }
      }
    },
    experience: {
        title: 'Experience Ayni',
        subtitle: 'Events, activities, and sacred collaboration.',
    },
    activities: {
      title: 'Activities & Collaboration',
      subtitle: 'Join us in our mission to bring light to the world through various initiatives.',
      collabTitle: 'Ways to Collaborate',
      collabText: 'We offer various paths for collaboration including volunteering, donations, and community partnerships.',
      excursionsTitle: 'Sacred Sites & Excursions',
      excursionsSubtitle: 'Discover the profound energy of the Sacred Valley through these guided experiences.',
      featured: {
        tag: 'Featured Initiative',
        title: 'The Ayni Circle',
        desc: 'A global initiative bringing together members and locals to exchange knowledge, stories, and cultural heritage.',
        btn: 'Learn More'
      },
      types: {
        outreach: { title: 'Community Outreach', desc: 'Direct engagement with local communities to spread our core values and support those in need.' },
        sustainable: { title: 'Sustainable Projects', desc: 'Building long-term infrastructure for sovereignty and prosperity in under-served regions.' },
        partnerships: { title: 'Partnerships', desc: 'Strategic alliances with other organizations that share our vision of Integrity and Honor.' },
        volunteer: { title: 'Volunteer Program', desc: 'Hands-on opportunities to serve with Love and Presence in our daily operations.' }
      },
      items: {
        pitusiray: {
          title: 'Apu Pitusiray & Lake Qan Qan',
          desc: 'Mountain of wisdom and protection. Serene lakeside space ideal for meditation, ceremony, and reflection.'
        },
        urco: {
          title: 'Urco – Temple of Water',
          desc: 'Nearby Incan ceremonial site dedicated to water and fertility. Flowing channels for purification, renewal, and gratitude.'
        },
        chinchero: {
          title: 'Chinchero, Moray & Maras Salt Mines',
          desc: 'Moray’s ancient agricultural terraces. Maras’ pre-Incan salt pools. Chinchero’s traditional weaving and living culture.'
        },
        huchuy: {
          title: 'Huchuy Qosqo (Little Cusco)',
          desc: 'Gentle trek to an ancient Incan royal estate. Panoramic views, Incan terraces, and a strong historical presence.'
        },
        pisac: {
          title: 'Pisac & Ancient Citadel',
          desc: 'Star-aligned ceremonial temples. Artisan market with sacred crafts, textiles, and instruments.'
        },
        ollantaytambo: {
          title: 'Ollantaytambo & Gateway to Machu Picchu',
          desc: '“Living Inca City” with potent energetic architecture. Starting point for travel to Aguas Calientes and Machu Picchu.'
        }
      }
    },
    events: {
        title: 'Events & Gatherings',
        subtitle: 'Celebrate with us in sacred space and community.',
        zonesTitle: 'Event Zones',
        zonesText: 'Experience the flow of energy across our dedicated spaces.',
        featured: {
            tag: 'Upcoming Gathering',
            title: 'Ayni Powwow',
            subtitle: 'The Second Annual Gathering',
            p1: 'Join us for the second annual Ayni Powwow, a four-day gathering dedicated to the principle of sacred reciprocity. This immersive experience brings together wisdom keepers, artists, and community for days of weaving, presentations, workshops, and music.',
            p2: 'Deepen your connection to the land and each other through shared ceremony, traditional crafts, and the celebration of living culture in the heart of the Sacred Valley.',
            cta: 'Celebrate with us.',
            btn: 'Register Now'
        },
        past: {
            title: 'Past Events',
            ecstatic: {
                tag: 'New Year\'s Eve 2024',
                title: 'Ecstatic Dance Festival',
                subtitle: 'Featuring Liquid Bloom, Calagna & more.',
                soldOut: 'Sold Out'
            }
        },
        zones: {
            condor: { title: 'Condor Shala', desc: 'An immersive dance floor offering a distinct sonic journey elevating the spirit.' },
            puma: { title: 'Puma Hall', desc: 'A grounded space for movement, connecting us deeply to the rhythm of the earth.' },
            ukhu: { title: 'Ukhu Temple', desc: 'An acoustic tea space for rest, warmth, and gentle sound healing.' },
            garden: { title: 'Sanctuary Gardens', desc: 'Open spaces to breathe under the stars of the Sacred Valley.' }
        }
    },
    food: {
      title: 'Eat & Nourish',
      subtitle: 'At Ayni Sanctuary, food is ceremony.',
      featured: {
        tag: 'Nourishment',
        title: 'Conscious Cuisine',
        p1: 'Our dining experience centers on fresh, locally sourced ingredients prepared with intention, transforming each meal into nourishment for both body and spirit. Whether you’re attending a retreat, hosting an event, or enjoying a personal stay, our kitchen offers custom menus that support your journey, detoxifying, energizing, grounding, or comforting.',
        p2: 'We honor all dietary needs with vegan, vegetarian, gluten-free, dairy-free, and allergen-sensitive options, as well as balanced omnivorous dishes. Guests can dine in the Lodge or outdoors with mountain views, sharing meals that foster connection, gratitude, and wellbeing.',
        btn: 'View Sample Menu'
      },
      features: {
        local: { title: 'Locally Sourced', desc: 'Fresh ingredients sourced directly from local Sacred Valley farmers.' },
        dietary: { title: 'Dietary Inclusive', desc: 'Vegan, gluten-free, and allergen-sensitive options prepared with care.' },
        intention: { title: 'Prepared with Intention', desc: 'Transforming each meal into nourishment for both body and spirit.' },
        community: { title: 'Community Dining', desc: 'Sharing meals that foster connection, gratitude, and wellbeing.' }
      }
    },
    temple: {
      title: 'Ayni Temple',
      subtitle: 'A sacred space for contemplation, ceremony, and connection.',
      featured: {
        tag: 'Sacred Space',
        title: 'Sanctuary of Light',
        desc: 'Built with intention and aligned with the elements, our temple serves as the heart of spiritual practice, inviting deep silence and reverence.',
        btn: 'Visit Us'
      },
      offerings: {
        ceremonies: { title: 'Ceremonies', desc: 'Traditional Andean ceremonies honoring the earth and cosmos.' },
        meditation: { title: 'Meditation', desc: 'Daily guided and silent meditation sessions.' },
        workshops: { title: 'Workshops', desc: 'Educational gatherings on ancient wisdom and modern healing.' },
        healing: { title: 'Healing Arts', desc: 'Private sessions with holistic practitioners.' }
      }
    },
    shop: {
      title: 'Ayni Gift Shop',
      subtitle: 'Support our cause with these exclusive items.',
      addToCart: 'Add to Cart',
      productDesc: 'Beautifully crafted to represent the values of our foundation.'
    },
    profile: {
      title: 'Member Profile',
      welcome: 'Welcome back, seeker.',
      membership: 'Membership Status',
      active: 'Active',
      history: 'Contribution History',
      edit: 'Edit Profile',
      since: 'Member since',
      impact: 'Impact Score',
      favoritePlant: 'Favorite Plant',
      hours: 'Volunteer Hours',
      contribution: 'Community Contribution'
    }
  },
  [Language.ES]: {
    nav: {
      home: 'Inicio',
      stay: 'Alojamiento',
      profile: 'Perfil',
      gift: 'Regalos',
      experience: 'Experiencia',
      temple: 'Templo',
      eat: 'Comer',
      login: 'Entrar',
      signOut: 'Cerrar Sesión',
      manageEvents: 'Gestionar Eventos'
    },
    login: {
      title: 'Bienvenido a Ayni Sanctuary',
      subtitle: 'Inicia sesión para acceder a tu perfil y funciones de la comunidad',
      googleButton: 'Continuar con Google',
      facebookButton: 'Continuar con Facebook',
      appleButton: 'Continuar con Apple',
      loading: 'Iniciando sesión...',
      error: 'Error al iniciar sesión. Por favor, inténtalo de nuevo.'
    },
    values: {
      integrity: 'Integridad',
      honor: 'Honor',
      sovereignty: 'Soberanía',
      prosperity: 'Prosperidad',
      grace: 'Gracia',
      royalty: 'Realeza',
      respect: 'Respeto',
      joy: 'Alegría',
      presence: 'Presencia',
      focus: 'Enfoque',
      love: 'Amor',
      peace: 'Paz',
      wisdom: 'Sabiduría',
      title: 'Nuestros Valores'
    },
    hero: {
      title: 'Donde prosperan la comunidad, la creatividad y la conciencia colectiva',
      subtitle: 'Construyendo un legado de sabiduría y luz.',
      cta: 'Únete',
      movement: 'El Movimiento',
      less: 'Menos',
      p1: 'Ayni significa reciprocidad sagrada e interconexión. Es el principio atemporal de que toda la vida prospera a través del equilibrio, la armonía y el cuidado mutuo. De esta antigua sabiduría andina, nació la Fundación Ayni como un movimiento vivo dedicado a restaurar la relación correcta entre la humanidad, la naturaleza y el espíritu.',
      p2: 'Bajo su luz guía, el Santuario Ayni surgió como un hogar centrado en el corazón en el Valle Sagrado de Perú. Es un lugar donde las enseñanzas de Ayni no solo se recuerdan sino que se viven. Construido sobre los principios de regeneración, autenticidad y maestría, el Santuario sirve como un espacio para la sanación profunda, la evolución consciente y la encarnación de una nueva forma de ser.',
      p3: 'El Equipo Ayni es una constelación de practicantes y creativos que incluyen guías de meditación y yoga, músicos, narradores, administradores de hospitalidad, visionarios digitales y guardianes de la sabiduría de las tradiciones ancestrales de plantas. Cada uno aporta una maestría única que forma un tapiz vivo de sanación, creatividad y liderazgo fundamentado. Unidos en propósito, sostienen el Santuario con integridad, presencia y el espíritu de reciprocidad sagrada.',
      p4: 'El Santuario Ayni es un ecosistema vivo donde la comunidad, la tierra y el espíritu co-crean una forma regenerativa de ser. A través de la vida orgánica, las artes sagradas, la medicina energética y la automaestría, invita a cada persona a recordar su verdadera naturaleza. Aquí, la armonía no solo se enseña, se vive.'
    },
    footer: {
      connect: 'Conéctate con nosotros',
      rights: 'Todos los derechos reservados.'
    },
    stay: {
      title: 'Alojamiento y Descanso',
      subtitle: 'Tu hogar en el Valle Sagrado.',
      loungeTitle: 'El Salón',
      loungeTag: 'Espacio Comunitario',
      loungeText: 'Aquí, la calidez, la creatividad y la comunidad cobran vida en un entorno vibrante hecho para compartir comidas, relajarse junto al fuego, conectarse con otros o simplemente descansar con comodidad. Con asientos acogedores, libros inspiradores y platos nutritivos elaborados con ingredientes locales, el Salón ofrece una base acogedora para el descanso, la celebración y la conexión auténtica.',
      roomsTitle: 'Habitaciones y Suites',
      roomsSubtitle: 'Alojamiento confortable diseñado para un descanso profundo.',
      features: {
          wifi: 'Acceso Wi-Fi',
          bath: 'Baño privado con agua caliente',
          kitchen: 'Cocineta',
          balcony: 'Balcón Privado',
          beds: 'Camas'
      },
      types: {
          suite: {
              title: 'Suite Clásica',
              desc: 'Una cama Queen (más la opción de una cama adicional Twin o Full).'
          },
          deluxe: {
              title: 'Suite De Lujo',
              desc: 'Dos espacios separados para dormir, uno con cama Twin y otro con cama Full.'
          },
          bungalow: {
              title: 'Bungalow Clásico',
              desc: '2 camas Twin de lujo.'
          }
      }
    },
    experience: {
        title: 'Experiencia Ayni',
        subtitle: 'Eventos, actividades y colaboración sagrada.',
    },
    activities: {
      title: 'Actividades y Colaboración',
      subtitle: 'Únete a nuestra misión de traer luz al mundo a través de diversas iniciativas.',
      collabTitle: 'Formas de Colaborar',
      collabText: 'Ofrecemos varios caminos para la colaboración, incluyendo voluntariado, donaciones y asociaciones comunitarias.',
      excursionsTitle: 'Sitios Sagrados y Excursiones',
      excursionsSubtitle: 'Descubre la profunda energía del Valle Sagrado a través de estas experiencias guiadas.',
      featured: {
        tag: 'Iniciativa Destacada',
        title: 'El Círculo Ayni',
        desc: 'Una iniciativa global que reúne a miembros y locales para intercambiar conocimientos, historias y patrimonio cultural.',
        btn: 'Aprender Más'
      },
      types: {
        outreach: { title: 'Alcance Comunitario', desc: 'Compromiso directo con las comunidades locales para difundir nuestros valores fundamentales y apoyar a los necesitados.' },
        sustainable: { title: 'Proyectos Sostenibles', desc: 'Construcción de infraestructura a largo plazo para la soberanía y la prosperidad en regiones desatendidas.' },
        partnerships: { title: 'Alianzas', desc: 'Alianzas estratégicas con otras organizaciones que comparten nuestra visión de Integridad y Honor.' },
        volunteer: { title: 'Programa de Voluntariado', desc: 'Oportunidades prácticas para servir con Amor y Presencia en nuestras operaciones diarias.' }
      },
      items: {
        pitusiray: {
          title: 'Apu Pitusiray & Lake Qan Qan',
          desc: 'Mountain of wisdom and protection. Serene lakeside space ideal for meditation, ceremony, and reflection.'
        },
        urco: {
          title: 'Urco – Temple of Water',
          desc: 'Nearby Incan ceremonial site dedicated to water and fertility. Flowing channels for purification, renewal, and gratitude.'
        },
        chinchero: {
          title: 'Chinchero, Moray & Maras Salt Mines',
          desc: 'Moray’s ancient agricultural terraces. Maras’ pre-Incan salt pools. Chinchero’s traditional weaving and living culture.'
        },
        huchuy: {
          title: 'Huchuy Qosqo (Little Cusco)',
          desc: 'Gentle trek to an ancient Incan royal estate. Panoramic views, Incan terraces, and a strong historical presence.'
        },
        pisac: {
          title: 'Pisac & Ancient Citadel',
          desc: 'Star-aligned ceremonial temples. Artisan market with sacred crafts, textiles, and instruments.'
        },
        ollantaytambo: {
          title: 'Ollantaytambo & Gateway to Machu Picchu',
          desc: '“Living Inca City” with potent energetic architecture. Starting point for travel to Aguas Calientes and Machu Picchu.'
        }
      }
    },
    events: {
        title: 'Eventos y Reuniones',
        subtitle: 'Celebra con nosotros en espacio sagrado y comunidad.',
        zonesTitle: 'Zonas del Evento',
        zonesText: 'Experimenta el flujo de energía a través de nuestros espacios dedicados.',
        featured: {
            tag: 'Próxima Reunión',
            title: 'Ayni Powwow',
            subtitle: 'El Segundo Encuentro Anual',
            p1: 'Únase a nosotros para el segundo Ayni Powwow anual, una reunión de cuatro días dedicada al principio de la reciprocidad sagrada. Esta experiencia inmersiva reúne a guardianes de la sabiduría, artistas y la comunidad para días de tejido, presentaciones, talleres y música.',
            p2: 'Profundice su conexión con la tierra y entre sí a través de ceremonias compartidas, artesanías tradicionales y la celebración de la cultura viva en el corazón del Valle Sagrado.',
            cta: 'Celebra con nosotros.',
            btn: 'Registrarse Ahora'
        },
        past: {
            title: 'Eventos Pasados',
            ecstatic: {
                tag: 'Año Nuevo 2024',
                title: 'Festival de Danza Extática',
                subtitle: 'Con Liquid Bloom, Calagna y más.',
                soldOut: 'Agotado'
            }
        },
        zones: {
            condor: { title: 'Condor Shala', desc: 'Una pista de baile inmersiva que ofrece un viaje sonoro distinto elevando el espíritu.' },
            puma: { title: 'Puma Hall', desc: 'Un espacio conectado a tierra para el movimiento, conectándonos profundamente con el ritmo de la tierra.' },
            ukhu: { title: 'Templo Ukhu', desc: 'Un espacio acústico de té para el descanso, la calidez y la curación con sonido suave.' },
            garden: { title: 'Jardines del Santuario', desc: 'Espacios abiertos para respirar bajo las estrellas del Valle Sagrado.' }
        }
    },
    food: {
      title: 'Comer y Nutrir',
      subtitle: 'En el Santuario Ayni, la comida es ceremonia.',
      featured: {
        tag: 'Nutrición',
        title: 'Cocina Consciente',
        p1: 'Nuestra experiencia gastronómica se centra en ingredientes frescos y locales preparados con intención, transformando cada comida en nutrición tanto para el cuerpo como para el espíritu. Ya sea que asista a un retiro, organice un evento o disfrute de una estadía personal, nuestra cocina ofrece menús personalizados que apoyan su viaje, desintoxicando, energizando, conectando con la tierra o reconfortando.',
        p2: 'Honramos todas las necesidades dietéticas con opciones veganas, vegetarianas, sin gluten, sin lácteos y sensibles a los alérgenos, así como platos omnívoros equilibrados. Los huéspedes pueden cenar en el Lodge o al aire libre con vistas a la montaña, compartiendo comidas que fomentan la conexión, la gratitud y el bienestar.',
        btn: 'Ver Menú de Muestra'
      },
      features: {
        local: { title: 'Origen Local', desc: 'Ingredientes frescos obtenidos directamente de agricultores locales del Valle Sagrado.' },
        dietary: { title: 'Dieta Inclusiva', desc: 'Opciones veganas, sin gluten y sensibles a alérgenos preparadas con cuidado.' },
        intention: { title: 'Preparado con Intención', desc: 'Transformando cada comida en nutrición tanto para el cuerpo como para el espíritu.' },
        community: { title: 'Comida en Comunidad', desc: 'Compartir comidas que fomentan la conexión, la gratitud y el bienestar.' }
      }
    },
    temple: {
      title: 'El Templo Ayni',
      subtitle: 'Un espacio sagrado para la contemplación, la ceremonia y la conexión.',
      featured: {
        tag: 'Espacio Sagrado',
        title: 'Santuario de Luz',
        desc: 'Construido con intención y alineado con los elementos, nuestro templo sirve como el corazón de la práctica espiritual, invitando al silencio profundo y la reverencia.',
        btn: 'Visítanos'
      },
      offerings: {
        ceremonies: { title: 'Ceremonias', desc: 'Ceremonias andinas tradicionales honrando a la tierra y al cosmos.' },
        meditation: { title: 'Meditación', desc: 'Sesiones diarias de meditación guiada y silenciosa.' },
        workshops: { title: 'Talleres', desc: 'Reuniones educativas sobre sabiduría antigua y sanación moderna.' },
        healing: { title: 'Artes Curativas', desc: 'Sesiones privadas con practicantes holísticos.' }
      }
    },
    shop: {
      title: 'Tienda de Regalos Ayni',
      subtitle: 'Apoya nuestra causa con estos artículos exclusivos.',
      addToCart: 'Añadir al Carrito',
      productDesc: 'Hermosamente elaborado para representar los valores de nuestra fundación.'
    },
    profile: {
      title: 'Perfil de Miembro',
      welcome: 'Bienvenido de nuevo, buscador.',
      membership: 'Estado de Membresía',
      active: 'Activo',
      history: 'Historial de Contribuciones',
      edit: 'Editar Perfil',
      since: 'Miembro desde',
      impact: 'Puntaje de Impacto',
      favoritePlant: 'Planta Favorita',
      hours: 'Horas de Voluntariado',
      contribution: 'Contribución Comunitaria'
    }
  },
  [Language.QU]: {
    nav: {
      home: 'Qallariy',
      stay: 'Samana',
      profile: 'Runa',
      gift: 'Suñay',
      experience: 'Kawsay',
      temple: 'Willka Wasi',
      eat: 'Mikhuy',
      login: 'Yaykuy',
      signOut: 'Lluqsiy',
      manageEvents: 'Ruwaykuna Kamachiy'
    },
    login: {
      title: 'Allin Hamusqayki Ayni Sanctuary',
      subtitle: 'Yaykuy runaykita chaymanta ayllu ruwaykunata riqsinaykipaq',
      googleButton: 'Google nisqawan qatiy',
      facebookButton: 'Facebook nisqawan qatiy',
      appleButton: 'Apple nisqawan qatiy',
      loading: 'Yaykuchkan...',
      error: 'Mana atinichu yaykuyta. Hukwan ruwapuy.'
    },
    values: {
      integrity: 'Chiqan Kay',
      honor: 'Alli Kay',
      sovereignty: 'Qispikay',
      prosperity: 'Qapaq Kay',
      grace: 'Sumaq Kay',
      royalty: 'Inka Kay',
      respect: 'Yupaychay',
      joy: 'Kusikuy',
      presence: 'Kaypi Kay',
      focus: 'Yuyay',
      love: 'Munay',
      peace: 'Qasi Kay',
      wisdom: 'Yachay',
      title: 'Ñawpaqman Purinapaq'
    },
    hero: {
      title: 'Maypichus ayllu, kamay, huk yuyay ima wiñanku',
      subtitle: 'Yachaywan k\'anchaywan llamk\'aspa.',
      cta: 'Hukllawakuy',
      movement: 'Kuyuy',
      less: 'Pisi',
      p1: 'Ayni simiqa, ayninakuy niyta munan. Tukuy kawsayqa yanapanakuymanta paqarin. Kay ñawpa yachaymanta Ayni Tantanakuy paqarimurqa, runa, pacha, apukuna ima allinta kawsanankupaq.',
      p2: 'Sumaq k\'anchayninwan, Ayni Sanctuary paqarimurqa Valle Sagrado nisqapi. Kaypiqa Ayni yachaykuna mana yuyayllachu, kawsaymi. Hampiymanta, chiqan kaymanta, sumaq kawsaymanta ima yachachin.',
      p3: 'Ayni llamk\'aqkunaqa imaymana yachaqkunam kanku: yachachiqkuna, takiqkuna, willakuqkuna, hampi yachaqkuna ima. Sapa hukninku sumaq yachayninkuwan yanapakunku, Ayni sunquwan.',
      p4: 'Ayni Sanctuaryqa huk kawsay pacha, maypichus ayllu, allpa, apukuna ima kuska llamk\'anku. Hampiwan, k\'acha ruraykunwan, sumaq yuyaywan, sapa runata yanapan chiqan kayninta tarinankupaq.'
    },
    footer: {
      connect: 'Ñuqaykuwan tinkuy',
      rights: 'Llapallan hayñikuna waqaychasqa.'
    },
    stay: {
      title: 'Samana & Tiyay',
      subtitle: 'Wasiyki Valle Sagradopi.',
      loungeTitle: 'Tiyana Wasi',
      loungeTag: 'Ayllu Pacha',
      loungeText: 'Kaypiqa munay, kamay, ayllu kawsay ima k\'ancharin. Kuska mikhunapaq, nina qayllapi tiyanapaq, rimanakunapaq. Sumaq tiyanakunawan, librokunawan, allin mikhuykunawan ima, Tiyana Wasiqa sumaq samana pacha.',
      roomsTitle: 'Puñuna Wasikuna',
      roomsSubtitle: 'Sumaq puñunakuna samakuyta tarinapaq.',
      features: {
          wifi: 'Wi-Fi',
          bath: 'Bañu q\'uñi yakuwan',
          kitchen: 'Wayk\'una',
          balcony: 'Hawa warkuna',
          beds: 'Puñunakuna'
      },
      types: {
          suite: {
              title: 'Hatun Puñuna',
              desc: 'Huk hatun puñuna (huk huch\'uy puñunawanpas).'
          },
          deluxe: {
              title: 'Sumaq Hatun Puñuna',
              desc: 'Iskay puñuna pacha, huk huch\'uywan huk hatunwan.'
          },
          bungalow: {
              title: 'Huch\'uy Wasi',
              desc: 'Iskay huch\'uy sumaq puñunakuna.'
          }
      }
    },
    experience: {
        title: 'Ayni Kawsay',
        subtitle: 'Raymikuna, ruraykuna, ayninakuy ima.',
    },
    activities: {
      title: 'Ruraykuna & Ayninakuy',
      subtitle: 'Hukllawakuy kay hatun llamk\'aypi.',
      collabTitle: 'Imayna Yanapakuy',
      collabText: 'Imaymana ñankuna kan yanapanakuypaq, maki puririchiypaqpas.',
      excursionsTitle: 'Willka Suyukuna',
      excursionsSubtitle: 'Kawsay kallpata riqsiy kay suyukunapi.',
      featured: {
        tag: 'Hatun Ruray',
        title: 'Ayni Muyu',
        desc: 'Tukuy tiksimuyumanta runakuna huñunakunku yachayta, willakuyta, kawsayta ima ayninakunankupaq.',
        btn: 'Yachay'
      },
      types: {
        outreach: { title: 'Aylluwan Llamk\'ay', desc: 'Ayllukunawan kuskachakuspa yanapanakuy.' },
        sustainable: { title: 'Wiñaypaq Ruraykuna', desc: 'Allin kawsaypaq ruraykuna qispichiy.' },
        partnerships: { title: 'Masichakuy', desc: 'Huk tantanakuykunawan yanapanakuy.' },
        volunteer: { title: 'Maki Puririchiy', desc: 'Sunquwan llamk\'ay sapa p\'unchaw ruraykunapi.' }
      },
      items: {
        pitusiray: {
          title: 'Apu Pitusiray & Lake Qan Qan',
          desc: 'Mountain of wisdom and protection. Serene lakeside space ideal for meditation, ceremony, and reflection.'
        },
        urco: {
          title: 'Urco – Temple of Water',
          desc: 'Nearby Incan ceremonial site dedicated to water and fertility. Flowing channels for purification, renewal, and gratitude.'
        },
        chinchero: {
          title: 'Chinchero, Moray & Maras Salt Mines',
          desc: 'Moray’s ancient agricultural terraces. Maras’ pre-Incan salt pools. Chinchero’s traditional weaving and living culture.'
        },
        huchuy: {
          title: 'Huchuy Qosqo (Little Cusco)',
          desc: 'Gentle trek to an ancient Incan royal estate. Panoramic views, Incan terraces, and a strong historical presence.'
        },
        pisac: {
          title: 'Pisac & Ancient Citadel',
          desc: 'Star-aligned ceremonial temples. Artisan market with sacred crafts, textiles, and instruments.'
        },
        ollantaytambo: {
          title: 'Ollantaytambo & Gateway to Machu Picchu',
          desc: '“Living Inca City” with potent energetic architecture. Starting point for travel to Aguas Calientes and Machu Picchu.'
        }
      }
    },
    events: {
        title: 'Raymikuna & Huñunakuykuna',
        subtitle: 'Ñuqaykuwan raymichay ch\'uya pachapi.',
        zonesTitle: 'Raymi Suyukuna',
        zonesText: 'Kawsay kallpata riqsiy kay suyukunapi.',
        featured: {
            tag: 'Hamuq Huñunakuy',
            title: 'Ayni Powwow',
            subtitle: 'Iskay Kaq Hatun Huñunakuy',
            p1: 'Hamuy kay iskay kaq Ayni Powwowman, tawa p\'unchaw huñunakuy Ayni yuyaywan. Kaypiqa yachaqkuna, takiqkuna, ayllu ima huñunakunqa awanapaq, rimanakunapaq, yachachinakunapaq, takinapaq ima.',
            p2: 'Allpawan, runamasinchikwan ima aswan allinta tinkuy, raymichay ima Valle Sagrado sunqunpi.',
            cta: 'Raymichay ñuqaykuwan.',
            btn: 'Yachay'
        },
        past: {
            title: 'Ñawpaq Raymikuna',
            ecstatic: {
                tag: 'Musuq Wata 2024',
                title: 'Tusuy Raymi',
                subtitle: 'Liquid Bloom, Calagna, hukwan.',
                soldOut: 'Tukusqa'
            }
        },
        zones: {
            condor: { title: 'Condor Shala', desc: 'Tusuna wasi, sumaq takiwan nunanchikta uqarinapaq.' },
            puma: { title: 'Puma Hall', desc: 'Pachamamawan tinkunapaq tusuna wasi.' },
            ukhu: { title: 'Ukhu Temple', desc: 'Samana wasi, qasi kayta, hampi takita tarinapaq.' },
            garden: { title: 'Santuario Muya', desc: 'Ch\'askakunata qhawanapaq kichasqa pacha.' }
        }
    },
    food: {
      title: 'Mikhuy & Kallpachay',
      subtitle: 'Ayni Sanctuarypi, mikhuyqa huk raymim.',
      featured: {
        tag: 'Kawsay',
        title: 'Munay Mikhuna',
        p1: 'Ñuqaykupa mikhunaykuqa musuq, kay pachamanta rurasqa. Sapa mikhuyqa cuerpota nunatawan kallpachan.',
        p2: 'Tukuy laya mikhuytam rurayku: vegano, vegetariano, mana glutenyuq. Huñunakuspa, urqukunata qhawaspa mikhusunchik.',
        btn: 'Qhaway Mikhunata'
      },
      features: {
        local: { title: 'Kay Pachamanta', desc: 'Valle Sagrado chakrakunamanta musuq mikhuykuna.' },
        dietary: { title: 'Tukuy Laya', desc: 'Vegano, mana glutenyuq mikhuykuna k\'achalla rurasqa.' },
        intention: { title: 'Munaywan Rurasqa', desc: 'Mikhuyqa cuerpota nunatawan kallpachan.' },
        community: { title: 'Ayllu Mikhuy', desc: 'Kuska mikhuspa, sunqunchikta t\'ikarichisun.' }
      }
    },
    temple: {
      title: 'Ayni Willka Wasi',
      subtitle: 'Huk ch\'uya pacha yuyaymananapaq, raymichanapaq, tinkunapaq.',
      featured: {
        tag: 'Ch\'uya Pacha',
        title: 'K\'anchay Wasi',
        desc: 'Allin yuyaywan rurasqa, tawantin suyuman chiqanchasqa, kay wasiqa sunqunchikmi, ch\'inlla kayta yachachin.',
        btn: 'Rikumuy'
      },
      offerings: {
        ceremonies: { title: 'Raymikuna', desc: 'Pachamamaman Apukunaman haywarikuy.' },
        meditation: { title: 'Yuyaymanay', desc: 'Sapa p\'unchaw ch\'inlla kay, sunquta uyariypaq.' },
        workshops: { title: 'Yachachinakuy', desc: 'Ñawpa yachaykunamanta kunan hampiymantawan rimanakuy.' },
        healing: { title: 'Hampiy', desc: 'Hampi yachaqkunawan sapalla tinkuy.' }
      }
    },
    shop: {
      title: 'Ayni Suñay Qhatu',
      subtitle: 'Yanapakuy kay sumaq ruraykunawan.',
      addToCart: 'Qhatuman churay',
      productDesc: 'Sumaq rurasqa, wasinchikpa chaninkunata rikuchinapaq.'
    },
    profile: {
      title: 'Wasi Runa',
      welcome: 'Allinmi hamusqayki.',
      membership: 'Suyu',
      active: 'Kawsachkan',
      history: 'Yanapaykuna',
      edit: 'Allichay',
      since: 'Kaymanta pacha',
      impact: 'Yanapay Tupu',
      favoritePlant: 'Yura',
      hours: 'Llamk\'asqa Pachakuna',
      contribution: 'Ayllu Yanapay'
    }
  }
};