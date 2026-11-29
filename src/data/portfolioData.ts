export const portfolioData = {
  name: 'Alpha2.0', role: 'Développeur Fullstack Freelance',
  nav: [{ label: 'Accueil', href: '#accueil' }, { label: 'À propos', href: '#apropos' }, { label: 'Compétences', href: '#competences' }, { label: 'Projets', href: '#projets' }, { label: 'Parcours', href: '#parcours' }],
  hero: { eyebrow: 'Développeur indépendant · Disponible pour vos projets', title: 'Des idées ambitieuses,\ndes expériences web solides.', description: 'Je conçois des applications web et des logiciels sur mesure, performants et évolutifs — pour transformer vos besoins en outils qui font avancer votre activité.' },
  about: { title: 'Un partenaire technique,\nde la première idée à la mise en ligne.', paragraphs: ['Je suis Alpha2.0, développeur fullstack freelance. J’accompagne les entrepreneurs et les équipes dans la création de produits numériques utiles, clairs et fiables.', 'Mon approche est simple : comprendre votre objectif, choisir les bons outils et construire une solution adaptée à votre réalité. Je privilégie une collaboration directe, des échanges transparents et un code pensé pour durer.'], stats: [{ value: 'Sur mesure', label: 'Chaque projet part de vos besoins' }, { value: 'De bout en bout', label: 'Du cadrage à la livraison' }, { value: 'À vos côtés', label: 'Une collaboration claire et directe' }] },
  skills: [
    { title: 'Frontend', note: 'Des interfaces accessibles et réactives', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
    { title: 'Backend & logiciel', note: 'Une logique fiable, conçue pour durer', items: ['PHP', 'Python', 'C++', 'C'] },
    { title: 'Conception & outils', note: 'Structurer, concevoir et collaborer', items: ['UML', 'Git', 'GitHub'] }
  ],
  projects: Array.from({ length: 4 }, (_, i) => ({ number: `0${i + 1}`, title: 'Titre du projet à venir', description: 'La description de ce projet sera ajoutée prochainement. Revenez bientôt pour découvrir le résultat.', tags: ['Technologie', 'À compléter'], demo: '#', code: '#' })),
  experience: [
    { period: 'Aujourd’hui', title: 'Développeur Fullstack Freelance', place: 'Indépendant', description: 'J’accompagne mes clients dans la conception et le développement de solutions numériques adaptées à leurs besoins.' },
    { period: 'En cours', title: 'Projets & développement logiciel', place: 'Conception et réalisation', description: 'Exploration de nouvelles idées, réalisation de projets et perfectionnement continu de mes compétences techniques.' },
    { period: 'Au fil du parcours', title: 'Veille & apprentissage continu', place: 'Développement professionnel', description: 'Une pratique régulière pour approfondir les fondamentaux et suivre l’évolution des outils du web.' }
  ],
  contact: { email: 'bonjour@alpha2.dev', phone: '+33 6 00 00 00 00', links: [{ label: 'GitHub', href: '#' }, { label: 'LinkedIn', href: '#' }, { label: 'WhatsApp', href: '#' }] }
};
