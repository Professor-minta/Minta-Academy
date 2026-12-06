// Tout le texte des pages Formation tech, Practical English et Entreprises.
// Pour changer une date : modifie seulement les dates au format AAAA-MM-JJ, puis lance « npm run build ».

const PROMO = {
  debut: '2027-01-11',
  finInscriptions: '2027-01-08',
  horaire: 'du lundi au jeudi, de 18 h à 20 h',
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
  titre: 'La formation Minta Academy en direct, depuis Ségou',
  description: '12 séances en direct sur Google Meet, depuis Ségou, du {debutCourt} au {finCourt}, depuis chez toi partout au Mali, pour mettre en ligne ton site, ton serveur et ton IA locale, et faire travailler Claude sur ta machine. 75 000 FCFA, 15 places.',
  accroche: 'Mets en ligne ton site, ton serveur et <span class="grad">ton IA</span>, en 3 semaines.',
  intro: 'Une formation payante, en direct sur Google Meet : le formateur partage son écran, tu pratiques sur ton ordinateur et tu avances avec un petit groupe. Tu la suis de chez toi, où que tu sois au Mali.',
  chiffres: [['12', 'séances en direct'], ['24 h', 'de pratique guidée'], ['15', 'places seulement'], ['1 mois', 'de suivi WhatsApp']],
  seances: [
    ['Gmail et sécurité', 'Un compte professionnel bien protégé : double authentification, mots de passe, récupération.', 'Base'],
    ['Payer en ligne depuis le Mali', 'La carte qu\'acceptent les services en ligne, et comment l\'utiliser sans risque.', 'Base'],
    ['Ton nom de domaine', 'Choisir et acheter ton domaine sur Namecheap, puis comprendre les DNS.', 'Web'],
    ['Ton serveur et ton VPN', 'Un serveur DigitalOcean, et ton VPN avec 3x-ui : VLESS, v2rayNG et V2Box.', 'Serveur'],
    ['aaPanel', 'Tes sites en ligne avec un panneau simple, et le cadenas HTTPS.', 'Serveur'],
    ['Sites PHP et Node.js', 'Déployer une vraie application sur ton serveur et la garder en marche.', 'Web'],
    ['Le fichier .env et GitHub', 'Tes clés à l\'abri, ton code sauvegardé et versionné.', 'Code'],
    ['L\'IA locale', 'Ollama et Mande-IA v3 : une IA qui répond sur ta machine, sans internet.', 'IA'],
    ['Claude, MCP et Claude Code', 'Connecter l\'IA à ta machine et à ton serveur, pour qu\'elle travaille avec toi en temps réel.', 'Nouveau'],
    ['Meta et WhatsApp Business', 'Vérifier ton entreprise et brancher WhatsApp à tes outils.', 'Business'],
    ['L\'OSINT éthique', 'Vérifier une information et protéger tes propres traces en ligne.', 'Sécurité'],
    ['Ton projet final', 'Tu présentes ce que tu as construit devant le groupe.', 'Projet'],
  ],
  acquis: [
    ['Ton nom de domaine', 'à ton nom, chez Namecheap'],
    ['Ton serveur VPS', 'sur DigitalOcean, que tu sais administrer'],
    ['Ton VPN personnel', 'avec 3x-ui, sur ton téléphone et ton PC'],
    ['Ton site en HTTPS', 'publié avec aaPanel'],
    ['Ton code sur GitHub', 'propre, avec tes clés à l\'abri'],
    ['Ton IA locale', 'Mande-IA v3 qui tourne sans internet'],
    ['Claude à tes côtés', 'connecté à ta machine avec MCP'],
    ['Une attestation', 'Minta Academy, après ton projet final'],
  ],
  formules: [
    { nom: 'Formation complète', prix: '75 000', unite: 'FCFA', detail: '12 séances sur 3 semaines', points: ['Manuel de l\'élève', 'Attestation', 'Suivi WhatsApp d\'un mois'], vedette: true, option: 'Formation complète (75 000 FCFA)' },
    { nom: 'Étudiant', prix: '50 000', unite: 'FCFA', detail: '12 séances sur 3 semaines', points: ['La même formation', 'Sur photo de la carte d\'étudiant'], option: 'Formation complète, étudiant (50 000 FCFA)' },
    { nom: 'Atelier d\'un sujet', prix: '15 000', unite: 'FCFA', detail: '1 journée', points: ['Pratique guidée', 'Fichiers et groupe WhatsApp'], option: 'Atelier d\'un sujet (15 000 FCFA)' },
    { nom: 'En entreprise', prix: 'Dès 300 000', unite: 'FCFA', detail: 'En ligne ou sur place', points: ['Jusqu\'à 10 personnes', 'Programme adapté, sur devis'], option: 'Formation en entreprise (sur devis)' },
  ],
  etapes: [
    ['Tu te pré-inscris', 'Avec le formulaire en bas de cette page. Il ne t\'engage à rien.'],
    ['Nous t\'écrivons sur WhatsApp', 'Pour répondre à tes questions et vérifier qu\'il reste de la place.'],
    ['Tu paies par Mobile Money', 'Orange Money, Moov Money ou Wave, sur le numéro marchand envoyé par notre WhatsApp officiel. Ta place est réservée quand le paiement est vérifié, et tu reçois un reçu.'],
    ['Tu reçois le lien Google Meet', 'Avant chaque séance, avec ton manuel de l\'élève.'],
  ],
  faq: [
    ['Faut-il déjà savoir programmer ?', 'Non. On part du compte Gmail et on avance pas à pas. Il faut savoir utiliser un ordinateur et être motivé.'],
    ['Le domaine et le serveur sont-ils compris ?', 'Non. Le formateur montre chaque inscription et chaque paiement à l\'écran. Si tu as un ordinateur et une carte prête, tu crées tes comptes pendant la séance et tu paies toi-même : ils sont à ton nom. Sinon, tu notes chaque étape dans ton manuel et tu les refais plus tard.'],
    ['Que se passe-t-il si je rate une séance ?', 'Tu retrouves la page de la séance dans ton manuel, et le formateur répond à tes questions sur WhatsApp pendant un mois.'],
    ['Quel matériel faut-il ?', 'Un ordinateur portable ou de bureau, et assez de forfait internet pour 2 heures de vidéo par séance. Un téléphone ne suffit pas : chaque séance est pratique.'],
    ['Comment savoir que je paie au bon numéro ?', 'Paie seulement sur un numéro envoyé par le WhatsApp officiel +223 77 29 52 59. Nous ne demandons jamais ton code secret.'],
  ],
};

const EN = {
  titre: 'Practical English, avec le Professeur Issa Minta',
  description: 'Cours d\'anglais parlé en ligne depuis Ségou, 3 mois, 36 leçons. Google Meet le samedi et le dimanche à 10 h, WhatsApp chaque jour. 15 000 FCFA par mois, sans frais d\'inscription. Début le {debutCourt}.',
  accroche: 'Parle anglais <span class="grad">avec confiance</span>, en 3 mois.',
  intro: 'Tu comprends l\'anglais, mais tu bloques quand il faut parler ? Ici, on ne récite pas des règles : on parle, chaque semaine, sur de vraies situations.',
  chiffres: [['36', 'leçons en 3 mois'], ['2', 'séances Meet par semaine'], ['5 min', 'de défi chaque jour'], ['20', 'places par groupe']],
  semaine: [
    ['Samedi', 'Google Meet · 10 h', '55 minutes en direct. Chacun parle à chaque séance.'],
    ['Dimanche', 'Google Meet · 10 h', '55 minutes en direct, pour remettre la leçon en pratique.'],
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
  formateur: 'Le Professeur Issa Minta a vécu plus de six ans en Afrique du Sud, où il a parlé anglais chaque jour, au travail comme dans la vie. Il continue lui-même à apprendre chaque jour, et enseigne l\'anglais qui sert vraiment : celui qu\'on parle.',
  pourQui: 'Pour les élèves, étudiants, enseignants, commerçants et travailleurs qui ont déjà des bases et veulent parler avec confiance. Avant l\'inscription, tu envoies un message vocal d\'une minute en anglais pour connaître ton niveau.',
  materiel: ['Un téléphone ou un ordinateur, avec WhatsApp et Google Meet', 'Des écouteurs avec micro', 'Assez de forfait internet pour une heure de vidéo, le samedi et le dimanche'],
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
    ['Mande-IA v3 sur vos machines', 'Installation d\'Ollama et du modèle professor-minta/mande-ia.v3 sur un ordinateur ou un serveur de vos locaux.'],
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
    ['L\'installation', 'Sur place à Bamako ou Ségou, ou à distance.'],
    ['La formation', 'De vos utilisateurs et de votre administrateur.'],
    ['Le suivi', 'Aussi longtemps que vous le souhaitez.'],
  ],
  materiel: 'Nous vérifions votre matériel lors du premier échange. Souvent, un ordinateur récent avec 16 Go de mémoire suffit pour une petite équipe sur le même réseau. Pour une équipe plus grande, nous vous conseillons un serveur adapté.',
  prix: 'Le prix dépend du nombre de postes, du matériel et du suivi choisi : il est fixé sur devis. La formation de votre équipe fait partie du devis.',
  donnees: 'Tout tourne dans vos locaux. Les questions, les réponses et les documents restent sur vos machines : ni Minta Services, ni un service étranger n\'y ont accès.',
};

module.exports = { PROMO, ANGLAIS, TECH, EN, ENT };
