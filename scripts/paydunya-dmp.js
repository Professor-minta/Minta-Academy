#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const readline = require('node:readline/promises');

function loadEnv() {
  const file = path.join(__dirname, '..', '.env');
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!match || Object.prototype.hasOwnProperty.call(process.env, match[1])) continue;
    let value = match[2].trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
    process.env[match[1]] = value;
  }
}
const products = [
  { label: 'Formation tech complète — 12 séances', amount: 75000 },
  { label: 'Formation tech — tarif étudiant (à vérifier)', amount: 50000 },
  { label: 'Atelier d’un sujet — 1 journée', amount: 15000 },
  { label: 'Practical English — 1 mois', amount: 15000 }
];

async function main() {
  loadEnv();
  const mode = process.argv[2] || 'create';
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const ask = async (question) => (await rl.question(question)).trim();
  try {
    const keys = ['PAYDUNYA_MASTER_KEY', 'PAYDUNYA_PRIVATE_KEY', 'PAYDUNYA_TOKEN'];
    if (keys.some((key) => !process.env[key])) throw new Error('Il manque une ou plusieurs clés PayDunya dans le fichier .env.');
    const headers = {
      'content-type': 'application/json',
      'PAYDUNYA-MASTER-KEY': process.env.PAYDUNYA_MASTER_KEY,
      'PAYDUNYA-PRIVATE-KEY': process.env.PAYDUNYA_PRIVATE_KEY,
      'PAYDUNYA-TOKEN': process.env.PAYDUNYA_TOKEN
    };
    const call = async (url, body) => {
      const response = await fetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(20000)
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || (data['response-code'] !== '00' && data.success !== true)) {
        const detail = data.description || data.message || ('HTTP ' + response.status);
        throw new Error('PayDunya : ' + detail + ' (code ' + (data['response-code'] || response.status) + ').');
      }
      return data;
    };

    if (mode === 'check') {
      const reference = process.argv[3] || await ask('Référence de la demande PayDunya : ');
      if (!reference) throw new Error('La référence est obligatoire.');
      const data = await call('https://app.paydunya.com/api/v1/dmp-api/check-status', { reference_number: reference });
      console.log('État PayDunya : ' + data.status);
      if (data.status === 'completed') console.log('Paiement confirmé. Vous pouvez confirmer la place du participant.');
      return;
    }
    if (mode !== 'create') throw new Error('Commande : node scripts/paydunya-dmp.js create|check [référence]');

    console.log('Formations Minta Academy :');
    products.forEach((product, index) => console.log((index + 1) + '. ' + product.label + ' — ' + product.amount.toLocaleString('fr-FR') + ' FCFA'));
    const productChoice = Number(await ask('Choisissez une formule (1–4) : '));
    const product = products[productChoice - 1];
    if (!product) throw new Error('Choix de formule incorrect.');
    const name = await ask('Nom du participant : ');
    if (!name) throw new Error('Le nom est obligatoire.');
    let label = product.label;
    if (productChoice === 4) {
      const month = await ask('Mois Practical English (1, 2 ou 3) : ');
      if (!['1', '2', '3'].includes(month)) throw new Error('Indiquez 1, 2 ou 3.');
      label += ' — mois ' + month;
    }
    const email = (await ask('E-mail du participant (facultatif si téléphone fourni) : ')).toLowerCase();
    let phone = await ask('Téléphone du participant avec indicatif pays (facultatif si e-mail fourni, ex. +22377295259) : ');
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Adresse e-mail incorrecte.');
    if (phone && !/^\+?[0-9 ()-]{8,20}$/.test(phone)) throw new Error('Téléphone incorrect : utilisez un numéro avec indicatif pays.');
    phone = phone.replace(/[ ()-]/g, '');
    if (!email && !phone) throw new Error('PayDunya demande au moins un e-mail ou un numéro de téléphone.');
    const feeChoice = await ask('Qui prend en charge les frais PayDunya ? 1 = client, 2 = Minta Services [1] : ');
    if (feeChoice && !['1', '2'].includes(feeChoice)) throw new Error('Choisissez 1 ou 2.');
    const supportFees = feeChoice === '2' ? 1 : 0;

    console.log('');
    console.log('DEMANDE RÉELLE : le DMP utilise les clés de production.');
    console.log('Formule : ' + label);
    console.log('Montant : ' + product.amount.toLocaleString('fr-FR') + ' FCFA' + (supportFees ? ' (frais PayDunya pris en charge par Minta Services)' : ' (frais PayDunya à la charge du client)'));
    const confirmation = await ask('Tapez CREER pour envoyer la demande de paiement : ');
    if (confirmation !== 'CREER') { console.log('Demande annulée. Aucun paiement créé.'); return; }

    const payload = { amount: product.amount, support_fees: supportFees, send_notification: 0 };
    if (email) payload.recipient_email = email;
    if (phone) payload.recipient_phone = phone;
    const data = await call('https://app.paydunya.com/api/v1/dmp-api', payload);
    if (!data.reference_number || !data.url) throw new Error('PayDunya n’a pas renvoyé la référence et le lien attendus. Vérifiez les demandes dans le tableau de bord avant de réessayer.');
    console.log('');
    console.log('Demande créée pour ' + name + ' — ' + label);
    console.log('Référence : ' + data.reference_number);
    console.log('Lien de paiement : ' + data.url);
    console.log('');
    console.log('Message WhatsApp à envoyer :');
    console.log('Bonjour ' + name + ', voici le lien PayDunya pour ' + label + ' (' + product.amount.toLocaleString('fr-FR') + ' FCFA). Ta place est confirmée après paiement : ' + data.url + ' — Référence ' + data.reference_number);
  } finally {
    rl.close();
  }
}
main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});