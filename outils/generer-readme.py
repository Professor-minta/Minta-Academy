from pathlib import Path

from visuels_base import (
    BLEU, BORD, CARTE, CYAN, DOUX, FOND, MONO, OR, ORANGE, ROSE, SANS, SERIF, TEAL, TEXTE, VERT, VIOLET,
    barres, carte, esc, fond_banniere, icone, logo_data, puces, svg, STYLE_BARRES,
)

RACINE = Path(__file__).resolve().parent.parent
SORTIE = RACINE / "assets" / "readme"
LOGO = SORTIE / "logo-academy.webp"

MODULES = [
    ("Méthode et sécurité", "2 h"),
    ("Git et GitHub", "3 h"),
    ("Domaines et DNS", "2 h"),
    ("Ton serveur VPS", "3 h"),
    ("aaPanel et HTTPS", "3 h"),
    ("Node.js en ligne", "4 h"),
    ("Python et scripts", "3 h"),
    ("IA locale avec Ollama", "3 h"),
    ("Open WebUI hors ligne", "3 h"),
    ("Ton projet final", "1-2 sem."),
]
COULEURS = [CYAN, VIOLET, BLEU, TEAL, VERT, OR, ORANGE, ROSE, CYAN, OR]


def ecran(x, y, w, h):
    c = [
        f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="18" fill="#0b1220" stroke="{OR}" stroke-opacity="0.45" stroke-width="2"/>',
        f'<rect x="{x}" y="{y}" width="{w}" height="38" rx="18" fill="#141b2b"/>',
        f'<rect x="{x}" y="{y + 20}" width="{w}" height="18" fill="#141b2b"/>',
    ]
    for i, col in enumerate(("#ff5f57", "#febc2e", "#28c840")):
        c.append(f'<circle cx="{x + 24 + i * 18}" cy="{y + 19}" r="5.5" fill="{col}"/>')
    c.append(f'<rect x="{x + 92}" y="{y + 9}" width="{w - 120}" height="20" rx="10" fill="#0b1220"/>')
    c.append(f'<text x="{x + 108}" y="{y + 24}" font-family="{MONO}" font-size="13" fill="{DOUX}">mintaservices.com/academy</text>')
    c.append(f'<text x="{x + 24}" y="{y + 74}" font-family="{MONO}" font-size="12" letter-spacing="2" fill="{OR}">PROGRAMME · 10 MODULES</text>')
    c.append(f'<rect x="{x + 24}" y="{y + 88}" width="{w - 48}" height="8" rx="4" fill="#1c2433"/>')
    c.append(f'<rect x="{x + 24}" y="{y + 88}" width="{(w - 48) * 0.4:.0f}" height="8" rx="4" fill="url(#t)"/>')
    for i, (t, d) in enumerate(MODULES):
        col = i % 2
        ligne = i // 2
        mx = x + 24 + col * ((w - 48) / 2 + 6)
        my = y + 114 + ligne * 50
        mw = (w - 48) / 2 - 6
        fait = i < 4
        coul = COULEURS[i]
        c.append(f'<rect x="{mx:.1f}" y="{my}" width="{mw:.1f}" height="40" rx="10" fill="{CARTE}" stroke="{coul}" stroke-opacity="{0.55 if fait else 0.25}"/>')
        c.append(f'<circle cx="{mx + 20:.1f}" cy="{my + 20}" r="10" fill="{coul}" fill-opacity="{0.9 if fait else 0.15}"/>')
        if fait:
            c.append(f'<path d="M{mx + 15:.1f} {my + 20}l3.5 3.5 6.5-7" fill="none" stroke="#07090f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>')
        else:
            c.append(f'<text x="{mx + 20:.1f}" y="{my + 24}" text-anchor="middle" font-family="{MONO}" font-size="11" font-weight="700" fill="{coul}">{i + 1}</text>')
        court = t if len(t) <= 21 else t[:20] + "…"
        c.append(f'<text x="{mx + 38:.1f}" y="{my + 25}" font-family="{SANS}" font-size="13" fill="{TEXTE}" fill-opacity="{1 if fait else 0.75}">{esc(court)}</text>')
    c.append(f'<rect x="{x + w / 2 - 70}" y="{y + h + 2}" width="140" height="16" fill="#1c2433"/>')
    c.append(f'<rect x="{x + w / 2 - 90}" y="{y + h + 18}" width="180" height="8" rx="4" fill="#1c2433"/>')
    return "".join(c)


def banniere():
    w, h = 1280, 520
    defs, corps = fond_banniere(w, h)
    defs += '<clipPath id="rond"><circle cx="96" cy="86" r="48"/></clipPath>'
    corps += [
        f'<circle cx="96" cy="86" r="51" fill="none" stroke="{OR}" stroke-opacity="0.6" stroke-width="2"/>',
        f'<image x="48" y="38" width="96" height="96" clip-path="url(#rond)" href="{logo_data(LOGO, "image/webp")}"/>',
        f'<text x="164" y="80" font-family="{SERIF}" font-size="34" fill="{TEXTE}">Minta Academy</text>',
        f'<text x="164" y="110" font-family="{MONO}" font-size="15" letter-spacing="3" fill="{DOUX}">PAR MINTA SERVICES</text>',
        barres(56, 196, OR, n=6, largeur=5, ecart=4, hmax=22),
        f'<text x="118" y="194" font-family="{MONO}" font-size="17" letter-spacing="4" fill="{DOUX}">FORMATION TECH · 2027</text>',
        f'<text x="56" y="266" font-family="{SERIF}" font-size="56" fill="{TEXTE}">Formation tech en présentiel,</text>',
        f'<text x="56" y="332" font-family="{SERIF}" font-size="56" font-style="italic" fill="url(#t)">100 % pratique.</text>',
        f'<text x="56" y="380" font-family="{SANS}" font-size="22" fill="{DOUX}">8 séances de 2 h, du samedi 9 au dimanche 31 janvier 2027,</text>',
        f'<text x="56" y="410" font-family="{SANS}" font-size="22" fill="{DOUX}">le samedi et le dimanche, de 18 h à 20 h.</text>',
        puces([("75 000 FCFA", OR), ("15 places", CYAN), ("Inscriptions jusqu'au 7 janvier", VERT)], 56, 444),
        ecran(756, 56, 476, 382),
    ]
    (SORTIE / "banniere.svg").write_text(svg(w, h, "".join(corps), defs), encoding="utf-8")


def cartes():
    carte(SORTIE, "carte-dates", "DATES ET HORAIRES", ["Du 9 au 31 janvier 2027,", "sam. et dim. de 18 h à 20 h."], CYAN, "calendrier", badge="8 × 2 H")
    carte(SORTIE, "carte-prix", "PRIX ET PLACES", ["75 000 FCFA, et 50 000 FCFA", "pour les étudiants."], OR, "academie", badge="15 PLACES")
    carte(SORTIE, "carte-pratique", "100 % PRATIQUE", ["Git, serveur, aaPanel, Node.js,", "Python, IA locale avec Ollama."], VERT, "code")
    carte(SORTIE, "carte-projet", "TON PROJET EN LIGNE", ["Tu repars avec un projet", "à toi, en ligne et présenté."], VIOLET, "fusee")


def contact():
    w, h = 1280, 240
    c = [f'<rect width="{w}" height="{h}" rx="26" fill="{FOND}" stroke="{BORD}" stroke-width="2"/>']
    c.append(f'<text x="48" y="62" font-family="{MONO}" font-size="20" letter-spacing="4" fill="{DOUX}">S\'INSCRIRE OU POSER UNE QUESTION</text>')
    blocs = [
        ("WhatsApp", "+223 77 29 52 59", VERT, "onde"),
        ("E-mail", "academy@mintaservices.com", OR, "mail"),
        ("Site", "mintaservices.com/academy", CYAN, "globe"),
    ]
    bw = (w - 96 - 2 * 24) / 3
    for i, (t, v, col, ic) in enumerate(blocs):
        x = 48 + i * (bw + 24)
        c.append(f'<rect x="{x:.1f}" y="90" width="{bw:.1f}" height="110" rx="18" fill="{CARTE}" stroke="{col}" stroke-opacity="0.4" stroke-width="2"/>')
        c.append(icone(x + 22, 119, ic, col, 52))
        c.append(f'<text x="{x + 92:.1f}" y="138" font-family="{MONO}" font-size="16" letter-spacing="2" fill="{col}">{esc(t.upper())}</text>')
        c.append(f'<text x="{x + 92:.1f}" y="168" font-family="{SANS}" font-size="18" fill="{TEXTE}">{esc(v)}</text>')
    (SORTIE / "contact.svg").write_text(svg(w, h, "".join(c), "", STYLE_BARRES), encoding="utf-8")


if __name__ == "__main__":
    SORTIE.mkdir(parents=True, exist_ok=True)
    banniere()
    cartes()
    contact()
