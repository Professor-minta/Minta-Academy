// Tout le texte des pages Formation tech, Practical English et Entreprises.
// Pour changer une date : modifie seulement les dates au format AAAA-MM-JJ, puis lance « npm run build ».

const PROMO = {
  debut: '2027-01-09',
  finInscriptions: '2027-01-07',
  horaire: 'le samedi et le dimanche, de 18 h à 20 h',
  prix: '75 000 FCFA',
  prixEtudiant: '50 000 FCFA',
  places: 15,
};

const ANGLAIS = {
  debut: '2027-01-09',
  fin: '2027-03-28',
  pause: null,
  prix: '15 000 FCFA',
  total: '45 000 FCFA',
  places: 20,
};

const TECH = {
  titre: 'La formation tech Minta Academy en présentiel',
  description: '8 séances de 2 heures en présentiel, le samedi et le dimanche, du {debutCourt} au {finCourt}, pour mettre en ligne votre site, votre serveur et votre IA locale, et faire travailler Claude sur votre machine. 75 000 FCFA, 15 places.',
  accroche: 'Formation tech <span class="ph-gold">en présentiel</span>, 100 % pratique.',
  intro: 'Une immersion pratique les samedis et dimanches pour acquérir les compétences clés du web et du cloud : gestion de domaines, administration de serveurs Linux via aaPanel et déploiement d\'intelligence artificielle locale, au sein d\'une promotion limitée à {places} places.',
  chiffres: [['8', 'séances en présentiel'], ['16 h', 'de pratique guidée'], ['15', 'places seulement'], ['1 mois', 'de suivi WhatsApp']],
  seances: [
    ['Gmail, sécurité et paiement en ligne', 'Un compte professionnel bien protégé, et la carte qu\'acceptent les services en ligne, utilisée sans risque.', 'Base'],
    ['Votre nom de domaine', 'Choisir et acheter votre domaine sur Namecheap, puis comprendre les DNS.', 'Web'],
    ['Votre serveur et votre VPN', 'Un serveur DigitalOcean, et votre VPN avec 3x-ui : VLESS, v2rayNG et V2Box.', 'Serveur'],
    ['aaPanel, sites PHP et Node.js', 'Vos sites en ligne avec HTTPS, et une vraie application qui reste en marche.', 'Serveur'],
    ['Le fichier .env et GitHub', 'Vos clés à l\'abri, votre code sauvegardé et versionné.', 'Code'],
    ['L\'IA locale, Claude et MCP', 'Mande-IA v3 ou v4 sur votre machine avec Ollama, puis Claude Code connecté à votre serveur avec MCP.', 'Nouveau'],
    ['WhatsApp Business et OSINT éthique', 'Brancher WhatsApp à vos outils, vérifier une information et protéger vos traces en ligne.', 'Business'],
    ['Votre projet final', 'Vous présentez ce que vous avez construit devant le groupe.', 'Projet'],
  ],
  acquis: [
    ['Votre nom de domaine', 'à votre nom, chez Namecheap'],
    ['Votre serveur VPS', 'sur DigitalOcean, que vous savez administrer'],
    ['Votre VPN personnel', 'avec 3x-ui, sur votre téléphone et votre PC'],
    ['Votre site en HTTPS', 'publié avec aaPanel'],
    ['Votre code sur GitHub', 'propre, avec vos clés à l\'abri'],
    ['Votre IA locale', 'Mande-IA v3 ou v4 qui tourne sans internet'],
    ['Claude à vos côtés', 'connecté à votre machine avec MCP'],
    ['Une attestation', 'Minta Academy, après votre projet final'],
  ],
  formules: [
    { nom: 'Formation complète', prix: '75 000', unite: 'FCFA', detail: '8 séances sur 4 semaines', points: ['Manuel de l\'élève', 'Attestation', 'Suivi WhatsApp d\'un mois'], vedette: true, option: 'Formation complète (75 000 FCFA)' },
    { nom: 'Étudiant', prix: '50 000', unite: 'FCFA', detail: '8 séances sur 4 semaines', points: ['La même formation', 'Sur photo de la carte d\'étudiant'], option: 'Formation complète, étudiant (50 000 FCFA)' },
    { nom: 'Atelier d\'un sujet', prix: '15 000', unite: 'FCFA', detail: '1 journée', points: ['Pratique guidée', 'Fichiers et groupe WhatsApp'], option: 'Atelier d\'un sujet (15 000 FCFA)' },
    { nom: 'En entreprise', prix: 'Dès 300 000', unite: 'FCFA', detail: 'Dans vos locaux', points: ['Jusqu\'à 10 personnes', 'Programme adapté, sur devis'], option: 'Formation en entreprise (sur devis)' },
  ],
  etapes: [
    ['Vous vous pré-inscrivez', 'Avec le formulaire en bas de cette page. Il ne vous engage à rien.'],
    ['Nous vous écrivons sur WhatsApp', 'Pour répondre à vos questions et vérifier qu\'il reste de la place.'],
    ['Vous payez par Mobile Money', 'Orange Money, Moov Money ou Wave, sur le numéro marchand envoyé par notre WhatsApp officiel. Votre place est réservée quand le paiement est vérifié, et vous recevez un reçu.'],
    ['Vous recevez le lieu et votre manuel', 'Le lieu de la formation vous est envoyé sur WhatsApp avant la première séance, avec votre manuel de l\'élève.'],
  ],
  faq: [
    ['Faut-il déjà savoir programmer ?', 'Non. On part du compte Gmail et on avance pas à pas. Il faut savoir utiliser un ordinateur et être motivé.'],
    ['Le domaine et le serveur sont-ils compris ?', 'Non. Chaque inscription et chaque paiement sont montrés à l\'écran. Si vous avez un ordinateur et une carte prête, vous créez vos comptes pendant la séance et vous payez vous-même : ils sont à votre nom. Sinon, vous notez chaque étape dans votre manuel et vous les refaites plus tard.'],
    ['Que se passe-t-il si je rate une séance ?', 'Vous retrouvez la page de la séance dans votre manuel, et nous répondons à vos questions sur WhatsApp pendant un mois.'],
    ['Quel matériel faut-il ?', 'Un ordinateur portable, que vous apportez à chaque séance. Un téléphone ne suffit pas : chaque séance est pratique.'],
    ['Comment savoir que je paie au bon numéro ?', 'Payez seulement sur un numéro envoyé par le WhatsApp officiel +223 77 29 52 59. Nous ne demandons jamais votre code secret.'],
  ],
};

const EN = {
  titre: 'Practical English, Minta Academy',
  description: 'Cours d\'anglais parlé en présentiel, 3 mois, 36 leçons. En salle le samedi et le dimanche à 10 h, WhatsApp chaque jour. 15 000 FCFA par mois, sans frais d\'inscription. Début le {debutCourt}.',
  accroche: 'Parle anglais <span class="grad">avec confiance</span>, en 3 mois.',
  intro: 'Tu comprends l\'anglais, mais tu bloques quand il faut parler ? Ici, on ne récite pas des règles : on parle, chaque semaine, sur de vraies situations.',
  chiffres: [['36', 'leçons en 3 mois'], ['2', 'séances en salle par semaine'], ['5 min', 'de défi chaque jour'], ['20', 'places par groupe']],
  semaine: [
    ['Samedi', 'En salle · 10 h', '55 minutes en présentiel. Chacun parle à chaque séance.'],
    ['Dimanche', 'En salle · 10 h', '55 minutes en présentiel, pour remettre la leçon en pratique.'],
    ['Mercredi', 'WhatsApp', 'La leçon de la semaine : une courte vidéo, les phrases clés, l\'audio et un devoir en message vocal.'],
    ['Chaque jour', 'WhatsApp', 'Un petit défi de 5 minutes pour pratiquer sans pression.'],
  ],
  mois: [
    ['Mois 1', 'Parler au quotidien', 'Te présenter, poser des questions, demander de répéter, décrire une personne ou un lieu, parler au présent, au passé et au futur.'],
    ['Mois 2', 'Parler au travail', 'Donner ton avis, être d\'accord ou non poliment, raconter une histoire, participer à une réunion, écrire un e-mail, parler d\'informatique.'],
    ['Mois 3', 'Convaincre', 'Présenter un projet devant un groupe, argumenter, négocier, répondre à un client, réussir un entretien, présenter ton idée d\'entreprise.'],
  ],
  programme: [
    'English and me : se présenter, ses objectifs',
    'Communiquer : questions, écoute, demander de répéter',
    'Vocabulaire et aisance : expressions courantes, décrire',
    'La grammaire pour parler : les temps, can, should, must',
    'Confiance au quotidien : donner son avis, raconter',
    'Anglais professionnel : réseau, réunions, e-mails',
    'Anglais de la technologie : ordinateur, internet, IA',
    'Leadership : responsabilité, décisions, encouragements',
    'Parler en public : préparer et présenter',
    'Débattre : argumenter et comparer des idées',
    'Communication professionnelle : négocier, service client',
    'En situation réelle : entretien, pitch, bilan final',
  ],
  pourQui: 'Pour les élèves, étudiants, enseignants, commerçants et travailleurs qui ont déjà des bases et veulent parler avec confiance. Avant l\'inscription, tu envoies un message vocal d\'une minute en anglais pour connaître ton niveau.',
  materiel: ['Un téléphone avec WhatsApp, pour la leçon et les défis de la semaine', 'Un cahier et un stylo pour les séances en salle', 'Des écouteurs pour écouter les audios de la leçon'],
  faq: [
    ['Je suis débutant complet, puis-je m\'inscrire ?', 'Ce cours est fait pour ceux qui ont déjà des bases. Envoie-nous un message vocal d\'une minute : nous te dirons honnêtement si le cours te convient.'],
    ['Comment se paie le cours ?', 'Mois par mois, avant le premier cours du mois, par Orange Money, Moov Money ou Wave. Aucun prélèvement automatique et aucun frais d\'inscription.'],
    ['Que se passe-t-il si je rate une séance ?', 'La leçon de la semaine reste sur WhatsApp, avec l\'audio et le devoir. Tu rattrapes à ton rythme.'],
    ['Reçoit-on une attestation ?', 'Oui, une attestation de participation est remise à la fin du cours.'],
  ],
};

const ENT = {
  titre: 'Mande-IA chez vous, sans internet',
  description: 'Minta Services installe Mande-IA dans les entreprises, écoles et administrations du Mali. Vos documents et vos discussions ne quittent jamais vos locaux.',
  accroche: 'Votre IA, <span class="grad">chez vous</span>, sans internet.',
  intro: 'Votre propre assistant IA, installé dans vos locaux, qui répond en français et en bambara. Il fonctionne sans connexion, et vos documents ne quittent jamais votre réseau.',
  chiffres: [['0', 'donnée envoyée à l\'étranger'], ['100 %', 'hors ligne, dans vos locaux'], ['FR · BM', 'français et bambara'], ['1 compte', 'par employé']],
  pack: [
    ['Mande-IA v3 ou v4 sur vos machines', 'Installation d\'Ollama et du modèle professor-minta/mande-ia.v3 (léger) ou professor-minta/mande-ia.v4 (plus fort), choisi selon la mémoire de vos ordinateurs ou de votre serveur.'],
    ['Une interface pour toute l\'équipe', 'Open WebUI, avec un compte par employé, un administrateur et l\'historique des discussions.'],
    ['Vos documents', 'Règlement, procédures, catalogue ou textes officiels, pour que l\'assistant réponde à partir de vos sources.'],
    ['Un assistant à votre nom', 'Réglé pour votre activité, avec vos consignes et votre ton.'],
    ['La formation de vos équipes', 'Une séance pour les utilisateurs et une pour la personne qui gère l\'installation.'],
    ['Le suivi', 'Mises à jour du modèle et assistance par WhatsApp.'],
  ],
  pourQui: [
    ['Écoles et universités', 'Un assistant pour les enseignants et l\'administration, sur le réseau de l\'établissement.'],
    ['Administrations', 'Les textes et procédures consultables sans que rien ne sorte du bâtiment.'],
    ['Entreprises et PME', 'Catalogue, service client, rédaction : un collègue disponible à toute heure.'],
    ['ONG et cabinets', 'Des documents sensibles traités en toute confidentialité.'],
  ],
  etapes: [
    ['Un échange', 'Vos besoins, le nombre de personnes et le matériel disponible.'],
    ['Une proposition', 'Écrite, avec le devis.'],
    ['L\'installation', 'Sur place dans vos locaux, ou à distance.'],
    ['La formation', 'De vos utilisateurs et de votre administrateur.'],
    ['Le suivi', 'Aussi longtemps que vous le souhaitez.'],
  ],
  materiel: 'Nous vérifions votre matériel lors du premier échange. Souvent, un ordinateur récent avec 16 Go de mémoire suffit pour une petite équipe sur le même réseau. Pour une équipe plus grande, nous vous conseillons un serveur adapté.',
  prix: 'Le prix dépend du nombre de postes, du matériel et du suivi choisi : il est fixé sur devis. La formation de votre équipe fait partie du devis.',
  donnees: 'Tout tourne dans vos locaux. Les questions, les réponses et les documents restent sur vos machines : ni Minta Services, ni un service étranger n\'y ont accès.',
};

const NAMECHEAP = 'https://namecheap.pxf.io/KBDW6n';

module.exports = { PROMO, ANGLAIS, TECH, EN, ENT, NAMECHEAP };
