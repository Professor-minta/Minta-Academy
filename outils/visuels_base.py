import base64
import html
from pathlib import Path

SERIF = "Georgia, 'Noto Serif', 'Times New Roman', serif"
SANS = "'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
MONO = "ui-monospace, 'SF Mono', Menlo, Consolas, 'Roboto Mono', 'DejaVu Sans Mono', monospace"
FOND = "#07090f"
CARTE = "#0d121c"
BORD = "#1c2433"
TEXTE = "#e8ecf3"
DOUX = "#8a94a8"
CYAN = "#00e5ff"
OR = "#ffb700"
ORANGE = "#e8953a"
TEAL = "#3fa3a9"
VERT = "#25d366"
ROSE = "#f472b6"
VIOLET = "#a78bfa"
BLEU = "#60a5fa"
MALI = ("#14b53a", "#fcd116", "#ce1126")

ICONES = {
    "serveur": '<rect x="4" y="3.5" width="16" height="7" rx="1.6"/><rect x="4" y="13.5" width="16" height="7" rx="1.6"/><path d="M7.5 7h.01M7.5 17h.01M11 7h5.5M11 17h5.5"/>',
    "panneau": '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 13h3M8 16h6M15 13h1"/>',
    "bouclier": '<path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6z"/><path d="m8.8 12 2.3 2.3 4.3-4.6"/>',
    "site": '<rect x="3" y="4.5" width="18" height="15" rx="2"/><path d="M3 9h18M6.5 6.8h.01M9 6.8h.01M7 13h6M7 16h4M15.5 12.5h2.5v4h-2.5z"/>',
    "globe": '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 3.8 5.2 3.8 8.5s-1.2 6.1-3.8 8.5c-2.6-2.4-3.8-5.2-3.8-8.5S9.4 5.9 12 3.5z"/>',
    "onde": '<path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 10.5v3"/>',
    "academie": '<path d="M2.5 9 12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v5c1.5 1.6 3.4 2.4 5.5 2.4s4-.8 5.5-2.4v-5M21.5 9v5.5"/>',
    "fusee": '<path d="M12 3c3.5 2 5 5.6 4.5 10.5l-2 2.5h-5l-2-2.5C7 8.6 8.5 5 12 3z"/><circle cx="12" cy="9.5" r="1.6"/><path d="M9.5 16l-2.5 4M14.5 16l2.5 4M12 16v5"/>',
    "git": '<circle cx="6" cy="6" r="2.4"/><circle cx="6" cy="18" r="2.4"/><circle cx="18" cy="9" r="2.4"/><path d="M6 8.4v7.2M18 11.4c0 3.6-6 2.4-10.3 5.3"/>',
    "code": '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
    "puce": '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9.5 9.5h5v5h-5zM9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/>',
    "calendrier": '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M7.5 14h3M13.5 14h3M7.5 17h3"/>',
    "projet": '<path d="M4 20V9l8-5 8 5v11z"/><path d="M9.5 20v-6h5v6"/>',
    "mail": '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
}

STYLE_BARRES = (
    ".b{transform-box:fill-box;transform-origin:50% 100%;animation:p 1.2s ease-in-out infinite}"
    "@keyframes p{0%,100%{transform:scaleY(.45)}50%{transform:scaleY(1)}}"
    ".l{animation:l 2.4s ease-in-out infinite}@keyframes l{0%,100%{opacity:1}50%{opacity:.25}}"
    ".k{animation:k 1.1s steps(1) infinite}@keyframes k{50%{opacity:0}}"
    "@media (prefers-reduced-motion:reduce){.b,.l,.k{animation:none}}"
)


def esc(t):
    return html.escape(t, quote=True)


def svg(w, h, corps, defs="", style=STYLE_BARRES):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img">'
        f"<style>{style}</style><defs>{defs}</defs>{corps}</svg>\n"
    )


def barres(x, y, couleur, n=7, largeur=5, ecart=4, hmax=26):
    hs = [0.35, 0.7, 0.5, 1.0, 0.6, 0.85, 0.4, 0.75, 0.55, 0.9, 0.45, 0.65]
    out = []
    for i in range(n):
        h = hmax * hs[i % len(hs)]
        out.append(
            f'<rect class="b" style="animation-delay:-{(i * 0.17) % 1.2:.2f}s" x="{x + i * (largeur + ecart)}" y="{y - h:.1f}" width="{largeur}" height="{h:.1f}" rx="1.5" fill="{couleur}" opacity="{0.55 + 0.45 * hs[i % len(hs)]:.2f}"/>'
        )
    return "".join(out)


def icone(x, y, nom, couleur, taille=60):
    s = taille / 24 * 0.62
    d = (taille - 24 * s) / 2
    return (
        f'<rect x="{x}" y="{y}" width="{taille}" height="{taille}" rx="14" fill="{couleur}" fill-opacity="0.12" stroke="{couleur}" stroke-opacity="0.35"/>'
        f'<g transform="translate({x + d:.2f} {y + d:.2f}) scale({s:.3f})" fill="none" stroke="{couleur}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">{ICONES[nom]}</g>'
    )


def carte(sortie, nom, titre, lignes, couleur, ic, badge=None, w=560, h=300):
    defs = (
        f'<radialGradient id="g" cx="0.15" cy="0" r="1"><stop offset="0" stop-color="{couleur}" stop-opacity="0.16"/>'
        f'<stop offset="0.6" stop-color="{couleur}" stop-opacity="0"/></radialGradient>'
    )
    c = [
        f'<rect x="1" y="1" width="{w - 2}" height="{h - 2}" rx="22" fill="{CARTE}" stroke="{BORD}" stroke-width="2"/>',
        f'<rect x="1" y="1" width="{w - 2}" height="{h - 2}" rx="22" fill="url(#g)"/>',
        icone(32, 32, ic, couleur),
        f'<text x="32" y="138" font-family="{MONO}" font-size="25" font-weight="700" letter-spacing="1.5" fill="{TEXTE}">{esc(titre)}</text>',
    ]
    if badge:
        bw = 18 + len(badge) * 13
        c.append(
            f'<rect x="{w - 32 - bw}" y="44" width="{bw}" height="36" rx="18" fill="{couleur}" fill-opacity="0.14" stroke="{couleur}" stroke-opacity="0.5"/>'
            f'<text x="{w - 32 - bw / 2}" y="68" text-anchor="middle" font-family="{MONO}" font-size="19" font-weight="700" fill="{couleur}">{esc(badge)}</text>'
        )
    for i, l in enumerate(lignes):
        c.append(f'<text x="32" y="{184 + i * 34}" font-family="{SANS}" font-size="24" fill="{DOUX}">{esc(l)}</text>')
    c.append(barres(w - 120, h - 30, couleur, n=9, largeur=6, ecart=4, hmax=30))
    (sortie / f"{nom}.svg").write_text(svg(w, h, "".join(c), defs), encoding="utf-8")


def puces(liste, x, y):
    out = []
    for t, c in liste:
        bw = 30 + len(t) * 10.6
        out.append(
            f'<rect x="{x:.0f}" y="{y}" width="{bw:.0f}" height="40" rx="20" fill="{c}" fill-opacity="0.1" stroke="{c}" stroke-opacity="0.45"/>'
            f'<text x="{x + bw / 2:.0f}" y="{y + 26}" text-anchor="middle" font-family="{MONO}" font-size="17" fill="{c}">{esc(t)}</text>'
        )
        x += bw + 14
    return "".join(out)


def fond_banniere(w, h):
    defs = (
        '<radialGradient id="a" cx="0.82" cy="0.1" r="0.75"><stop offset="0" stop-color="#1e3a8a" stop-opacity="0.6"/><stop offset="1" stop-color="#1e3a8a" stop-opacity="0"/></radialGradient>'
        '<radialGradient id="c" cx="0.05" cy="1" r="0.7"><stop offset="0" stop-color="#7a3b1c" stop-opacity="0.45"/><stop offset="1" stop-color="#7a3b1c" stop-opacity="0"/></radialGradient>'
        f'<linearGradient id="t" x1="0" x2="1"><stop offset="0" stop-color="{OR}"/><stop offset="1" stop-color="{ORANGE}"/></linearGradient>'
        '<pattern id="q" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0v32" fill="none" stroke="#ffffff" stroke-opacity="0.035"/></pattern>'
    )
    tiers = w / 3
    c = [
        f'<rect width="{w}" height="{h}" rx="26" fill="{FOND}"/>',
        f'<rect width="{w}" height="{h}" rx="26" fill="url(#q)"/>',
        f'<rect width="{w}" height="{h}" rx="26" fill="url(#a)"/>',
        f'<rect width="{w}" height="{h}" rx="26" fill="url(#c)"/>',
        f'<clipPath id="r"><rect width="{w}" height="{h}" rx="26"/></clipPath>',
        '<g clip-path="url(#r)">' + "".join(f'<rect x="{i * tiers}" width="{tiers + 1}" height="6" fill="{col}"/>' for i, col in enumerate(MALI)) + "</g>",
    ]
    return defs, c


def baies(x, y, n=3, lignes=9):
    c = []
    cols = [CYAN, VERT, CYAN, OR, BLEU, VERT]
    for i in range(n):
        bx = x + i * 92
        c.append(f'<rect x="{bx}" y="{y}" width="78" height="{lignes * 26 + 20}" rx="8" fill="#0a1622" stroke="{BLEU}" stroke-opacity="0.45" stroke-width="2"/>')
        for j in range(lignes):
            yy = y + 12 + j * 26
            c.append(f'<rect x="{bx + 8}" y="{yy}" width="62" height="18" rx="3" fill="#101e33" stroke="#1d3557"/>')
            for k in range(2):
                col = cols[(i * 3 + j + k) % len(cols)]
                c.append(f'<circle class="l" style="animation-delay:-{((i * 7 + j * 3 + k) % 10) * 0.24:.2f}s" cx="{bx + 16 + k * 9}" cy="{yy + 9}" r="2.6" fill="{col}"/>')
            c.append(f'<rect x="{bx + 38}" y="{yy + 7}" width="{18 + (j * 5 + i * 3) % 10}" height="4" rx="2" fill="#2b4f7e"/>')
    return "".join(c)


def logo_data(chemin, mime):
    return f"data:{mime};base64,{base64.b64encode(Path(chemin).read_bytes()).decode()}"
