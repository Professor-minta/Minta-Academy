# Minta Academy

**Les supports de cours de la formation tech en direct de Minta Academy.**
Par **Minta Services**, Missira, Ségou, Mali.

Ce dépôt contient les supports remis aux **élèves inscrits** à la formation tech de Minta Academy, une formation **payante**, en présentiel, avec un formateur. Il contient aussi le code du site mintaservices.com/academy (pages de la formation tech, de Practical English et de l'offre entreprises).

Les supports de cours ne sont pas publics : ne les copie pas et ne les partage pas sans l'accord écrit de Minta Services.

## Les formations

| Formation | Format | Prix |
|---|---|---|
| Formation tech | 8 séances de 3 h en présentiel sur 4 semaines, du samedi 9 au dimanche 31 janvier 2027, le samedi et le dimanche de 15 h à 18 h (avec Claude, MCP et Claude Code) | 75 000 FCFA (50 000 FCFA pour les étudiants), 15 places |
| Practical English | 3 mois, du samedi 9 janvier au dimanche 28 mars 2027, en présentiel le samedi et le dimanche à 10 h, leçon du mercredi sur WhatsApp | 15 000 FCFA par mois |

Le domaine et le serveur ne sont pas compris : le formateur montre chaque inscription et chaque paiement à l'écran, et l'élève qui le souhaite crée et paie lui-même les siens.

Pour découvrir Minta Services avant de s'inscrire : nos vidéos sur WhatsApp et sur les réseaux sociaux, et la communauté WhatsApp ([+223 77 29 52 59](https://wa.me/22377295259)).

## Les 10 supports de cours

| # | Module | Durée |
|---|---|---|
| 1 | [Méthode de travail et sécurité](modules/01-methode-securite.md) | 2 h |
| 2 | [Git et GitHub](modules/02-git-github.md) | 3 h |
| 3 | [Domaines et DNS](modules/03-domaines-dns.md) | 2 h |
| 4 | [Ton serveur VPS sur DigitalOcean](modules/04-serveur-vps.md) | 3 h |
| 5 | [aaPanel, sites web et HTTPS](modules/05-aapanel.md) | 3 h |
| 6 | [Node.js, de ton ordinateur au serveur](modules/06-nodejs.md) | 4 h |
| 7 | [Python et automatisation](modules/07-python-automatisation.md) | 3 h |
| 8 | [IA locale avec Ollama et Mande-IA v3](modules/08-ollama-mande-ia.md) | 3 h |
| 9 | [Open WebUI, une IA hors ligne pour toute l'équipe](modules/09-open-webui.md) | 3 h |
| 10 | [Construire et présenter ton projet](modules/10-projet-final.md) | 1 à 2 semaines |

## Les fichiers prêts à l'emploi

| Dossier | Contenu | Module |
|---|---|---|
| [`ressources/nodejs-starter`](ressources/nodejs-starter) | Application Node.js de départ, avec `.env.example` et `.gitignore` | 6 |
| [`ressources/python`](ressources/python) | Scripts de sauvegarde, de surveillance de sites et de calcul sur CSV | 7 |
| [`ressources/ollama`](ressources/ollama) | `Modelfile` d'exemple et scripts pour lancer Open WebUI hors ligne | 8 et 9 |

## Changer les dates ou les prix

Tout le texte des pages Formation tech, Practical English et Entreprises est dans `scripts/contenu.js`. Pour changer une date, modifie seulement les dates au format AAAA-MM-JJ de `PROMO` et `ANGLAIS` (la fin de la formation tech et le calendrier des 8 séances du week-end se calculent tout seuls ; `PROMO.debut` doit être un samedi), puis lance `npm run build`. Le site généré ne contient pas les supports de cours.

## Pour les entreprises

Minta Services installe Mande-IA **dans les locaux** des entreprises, écoles et administrations : Ollama, le modèle Mande-IA v3, Open WebUI avec un compte par employé, vos documents et la formation de l'équipe. Tout fonctionne sans internet et les données ne quittent pas vos machines. Le prix est fixé sur devis. Voir [la page Entreprises](https://mintaservices.com/academy/entreprises.html) ou écrire sur [WhatsApp](https://wa.me/22377295259).

## Contact

WhatsApp [+223 77 29 52 59](https://wa.me/22377295259) · contact@mintaservices.com · [mintaservices.com](https://mintaservices.com)


## Paiement direct par Orange Money, Moov Money ou Wave (en service)

PayDunya ne traite plus les paiements au Mali depuis début décembre 2026 (perturbations avec les opérateurs maliens). En attendant, les élèves paient directement sur le numéro marchand de Minta Services.

1. Après confirmation de la pré-inscription sur WhatsApp, envoyez à l'élève le montant et le numéro marchand Orange Money, Moov Money ou Wave de Minta Services (jamais un numéro personnel).
2. Quand l'élève envoie sa capture, vérifiez le SMS de l'opérateur sur le téléphone marchand : montant exact et ID de transaction. Une capture seule ne suffit pas.
3. Lancez `npm run recu`, choisissez la formule et entrez l'ID de transaction. Le script refuse un ID déjà enregistré, puis affiche le reçu à copier sur WhatsApp et le nombre de places payées (15 pour la formation tech, 20 pour Practical English).
4. `npm run recu:liste` affiche tous les paiements enregistrés. Le registre est dans `~/minta-paiements/registre.csv` (hors du dépôt et du site, car il contient des noms et des numéros) ; changez l'emplacement avec la variable `REGISTRE_PAIEMENTS`.

## Demander et vérifier un paiement Minta Academy avec PayDunya DMP (suspendu pour le Mali)

Minta Academy fonctionne comme un site statique. Après avoir confirmé une pré-inscription sur WhatsApp, créez une demande PayDunya DMP depuis le dossier du dépôt, sur le serveur ou un ordinateur avec Node.js. Le script renvoie un lien que vous partagez vous-même sur WhatsApp. Le site ne prélève pas de paiement et ne crée pas automatiquement les inscriptions.

1. Après l’acceptation du compte marchand, créez une application PayDunya distincte pour Minta Academy et activez-la en production. Copiez le fichier .env.example vers .env, puis remplissez les trois clés de production de cette application. Le DMP exige le mode de production ; le script demande de taper CREER avant d’envoyer une vraie demande. Gardez .env privé.
2. Lancez npm run paydunya:dmp, choisissez la formation et qui prend en charge les frais PayDunya, puis saisissez le nom et l’e-mail ou le téléphone du client. Envoyez au client le lien et la référence affichés par le script.
3. Après le paiement, lancez npm run paydunya:check et entrez la référence. Confirmez la place uniquement après l’état completed.

Les montants sont fixés dans scripts/paydunya-dmp.js : formation tech complète 75 000 FCFA, tarif étudiant 50 000 FCFA (vérifiez l’inscription étudiante), atelier 15 000 FCFA et Practical English 15 000 FCFA par mois. Les offres sur devis se règlent après acceptation du devis, pas avec ces choix. Consultez les conditions sur https://mintaservices.com/academy/conditions.html et la politique de remboursement sur https://mintaservices.com/academy/remboursement.html.
