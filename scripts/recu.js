#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const readline = require('node:readline');

const FILE = process.env.REGISTRE_PAIEMENTS || path.join(os.homedir(), 'minta-paiements', 'registre.csv');
const HEADER = 'reference,date,nom,whatsapp,formule,montant,operateur,transaction';
const PLACES = { tech: 15, anglais: 20 };
const FORMULES = [
  { id: 'tech', label: 'Formation tech complète (8 séances, 9–31 janv. 2027)', montant: 75000, places: 'tech' },
  { id: 'tech-etudiant', label: 'Formation tech, tarif étudiant (carte vérifiée)', montant: 50000, places: 'tech' },
  { id: 'atelier', label: 'Atelier d’un sujet, 1 journée', montant: 15000 },
  { id: 'anglais', label: 'Practical English, 1 mois', montant: 15000, places: 'anglais' }
];
const OPERATEURS = ['Orange Money', 'Moov Money', 'Wave', 'Espèces'];

const fcfa = (n) => `${Number(n).toLocaleString('fr-FR').replace(/ | /g, ' ')} FCFA`;
const csv = (v) => `"${String(v).replace(/"/g, '""')}"`;
const today = () => new Date().toLocaleDateString('fr-CA', { timeZone: 'Africa/Bamako' });

function lire() {
  if (!fs.existsSync(FILE)) return [];
  return fs.readFileSync(FILE, 'utf8').split(/\r?\n/).slice(1).filter(Boolean).map((line) => {
    const cols = [...line.matchAll(/"((?:[^"]|"")*)"/g)].map((m) => m[1].replace(/""/g, '"'));
    const [reference, date, nom, whatsapp, formule, montant, operateur, transaction] = cols;
    return { reference, date, nom, whatsapp, formule, montant: Number(montant), operateur, transaction };
  });
}

function places(rows) {
  return Object.entries(PLACES).map(([groupe, total]) => {
    const pris = rows.filter((r) => FORMULES.find((f) => f.id === r.formule)?.places === groupe).length;
    return `${groupe === 'tech' ? 'Formation tech' : 'Practical English'} : ${pris}/${total} places payées`;
  }).join('\n');
}

async function ajouter() {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: process.stdin.isTTY });
  const lines = rl[Symbol.asyncIterator]();
  const ask = async (q) => { process.stdout.write(q); const { value, done } = await lines.next(); if (done) throw new Error('Saisie interrompue.'); return String(value).trim(); };
  try {
    console.log('Vérifie d’abord le SMS de l’opérateur : montant exact et numéro de l’expéditeur.\n');
    FORMULES.forEach((f, i) => console.log(`  ${i + 1}. ${f.label} — ${fcfa(f.montant)}`));
    const formule = FORMULES[Number(await ask('Formule (numéro) : ')) - 1];
    if (!formule) throw new Error('Formule inconnue.');
    const nom = await ask('Nom de l’élève : ');
    const whatsapp = (await ask('Numéro WhatsApp de l’élève : ')).replace(/[^\d+]/g, '');
    OPERATEURS.forEach((o, i) => console.log(`  ${i + 1}. ${o}`));
    const operateur = OPERATEURS[Number(await ask('Moyen de paiement (numéro) : ')) - 1];
    if (!nom || !operateur) throw new Error('Nom ou moyen de paiement manquant.');
    const transaction = operateur === 'Espèces' ? '' : await ask('ID de transaction (dans le SMS de l’opérateur) : ');
    const rows = lire();
    if (transaction && rows.some((r) => r.transaction === transaction)) throw new Error(`L’ID ${transaction} est déjà enregistré : double paiement ou erreur.`);
    const jour = today();
    const numero = rows.filter((r) => r.date === jour).length + 1;
    const reference = `MA-${jour.replace(/-/g, '')}-${String(numero).padStart(3, '0')}`;
    fs.mkdirSync(path.dirname(FILE), { recursive: true, mode: 0o700 });
    if (!fs.existsSync(FILE)) fs.writeFileSync(FILE, `${HEADER}\n`);
    fs.appendFileSync(FILE, `${[reference, jour, nom, whatsapp, formule.id, formule.montant, operateur, transaction].map(csv).join(',')}\n`);
    const recu = [
      '*Reçu de paiement — Minta Academy*',
      `Référence : ${reference}`,
      `Date : ${new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Bamako' })}`,
      `Élève : ${nom}`,
      `Formule : ${formule.label}`,
      `Montant reçu : ${fcfa(formule.montant)} (${operateur}${transaction ? `, transaction ${transaction}` : ''})`,
      '',
      'Ta place est confirmée. Le lieu de la formation t’est envoyé ici avant la première séance.',
      'Conditions : https://mintaservices.com/academy/conditions.html',
      'Remboursement : https://mintaservices.com/academy/remboursement.html',
      'Minta Services · Missira, Ségou · contact@mintaservices.com'
    ].join('\n');
    console.log(`\n--- Reçu à copier sur WhatsApp ---\n${recu}\n---\n\n${places(lire())}`);
  } finally { rl.close(); }
}

function liste() {
  const rows = lire();
  if (!rows.length) return console.log('Aucun paiement enregistré.');
  for (const r of rows) console.log(`${r.reference}  ${fcfa(r.montant).padStart(11)}  ${r.formule.padEnd(13)}  ${r.operateur.padEnd(12)}  ${r.nom}`);
  console.log(`\nTotal : ${fcfa(rows.reduce((s, r) => s + r.montant, 0))} (${rows.length} paiements)\n${places(rows)}`);
}

(process.argv[2] === 'liste' ? Promise.resolve(liste()) : ajouter()).catch((error) => { console.error(error.message); process.exitCode = 1; });
