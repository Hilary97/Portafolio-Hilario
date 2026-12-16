#!/usr/bin/env python3
"""Build the CV PDF with the portfolio's Solaris Osaka design language.

Usage: python3 design/cv/build_cv.py [output.pdf]
Requires: reportlab (pip install reportlab)
"""
import sys
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.pdfbase.pdfmetrics import stringWidth

OUT = sys.argv[1] if len(sys.argv) > 1 else "public/CV_Hilario_Nava.pdf"

W, H = A4
HEADER_H = 96
RAIL_W = 172
FOOTER_H = 22

VOID = HexColor("#001419")
RAIL = HexColor("#00202b")
PAPER = HexColor("#fdf6e3")
INK = HexColor("#002b36")
MUTED = HexColor("#586e75")
BODY_ON_DARK = HexColor("#9eacad")
CYAN = HexColor("#2aa198")
GREEN = HexColor("#859900")
YELLOW = HexColor("#f0b429")
TEAL_DARK = HexColor("#0f5c6b")
OLIVE_DARK = HexColor("#4f5c00")
ORANGE_DARK = HexColor("#a03b12")

SANS = "Helvetica"
SANS_B = "Helvetica-Bold"
MONO = "Courier"
MONO_B = "Courier-Bold"


def wrap(text, font, size, max_w):
    words, lines, line = text.split(), [], ""
    for w in words:
        test = f"{line} {w}".strip()
        if stringWidth(test, font, size) <= max_w or not line:
            line = test
        else:
            lines.append(line)
            line = w
    if line:
        lines.append(line)
    return lines


c = canvas.Canvas(OUT, pagesize=A4)
c.setTitle("Hilario Nava — Ingeniero de Software Full Stack")
c.setAuthor("Hilario Nava")
c.setSubject("CV — Ingeniero de Software Full Stack (Web & iOS)")
c.setCreator("design/cv/build_cv.py")

# ---------- backgrounds
c.setFillColor(PAPER)
c.rect(0, 0, W, H, fill=1, stroke=0)
c.setFillColor(RAIL)
c.rect(0, 0, RAIL_W, H - HEADER_H, fill=1, stroke=0)
c.setFillColor(VOID)
c.rect(0, H - HEADER_H, W, HEADER_H, fill=1, stroke=0)

# ---------- header
import os
PHOTO = "design/cv/photo.jpg" if os.path.exists("design/cv/photo.jpg") else "public/MiFoto.png"
px, py, pw, ph = 32, H - 86, 60, 75
c.saveState()
p = c.beginPath()
p.roundRect(px, py, pw, ph, 7)
c.clipPath(p, stroke=0, fill=0)
c.drawImage(PHOTO, px, py, pw, ph, mask="auto", preserveAspectRatio=False, anchor="n")
c.restoreState()
c.setStrokeColor(HexColor("#0e4a58"))
c.setLineWidth(0.8)
c.roundRect(px, py, pw, ph, 7, stroke=1, fill=0)

tx = px + pw + 18
c.setFillColor(PAPER)
c.setFont(SANS_B, 26)
c.drawString(tx, H - 45, "Hilario Nava")
c.setFillColor(CYAN)
c.setFont(MONO, 10)
c.drawString(tx, H - 62, "Ingeniero de Software Full Stack · Web & iOS")
c.setFillColor(GREEN)
c.setFont(MONO, 8.4)
c.drawString(tx, H - 79, "~/hilario@solaris:~$ cat cv.txt")

c.setFont(MONO, 8.4)
c.setFillColor(PAPER)
c.drawRightString(W - 36, H - 40, "navahilario499@gmail.com")
c.setFillColor(BODY_ON_DARK)
c.drawRightString(W - 36, H - 53, "331 302 3706 · Cuquío, Jal. México")
c.setFillColor(GREEN)
c.drawRightString(W - 36, H - 66, "● disponible · remoto o presencial")

# ---------- rail helpers
rail_x = 34
rail_w = RAIL_W - rail_x - 14
y = H - HEADER_H - 34


def rail_label(text):
    global y
    c.setFillColor(CYAN)
    c.setFont(MONO, 8.4)
    c.drawString(rail_x, y, f"~/ {text}")
    c.setStrokeColor(HexColor("#0e4a58"))
    c.setLineWidth(0.6)
    c.line(rail_x, y - 5, RAIL_W - 16, y - 5)
    y -= 19


def rail_text(text, font=SANS, size=8.6, color=PAPER, lead=11.4, max_w=None, url=None):
    global y
    max_w = max_w or rail_w
    for ln in wrap(text, font, size, max_w):
        c.setFillColor(color)
        c.setFont(font, size)
        c.drawString(rail_x, y, ln)
        if url and ln.startswith("http"):
            pass
        y -= lead


rail_label("contacto")
for label, value, url in [
    ("linkedin", "linkedin.com/in/hilario-nava", "https://www.linkedin.com/in/hilario-nava"),
    ("github", "github.com/Hilary97", "https://github.com/Hilary97"),
    ("portafolio", "portafiliocv.netlify.app", "https://portafiliocv.netlify.app"),
]:
    c.setFillColor(GREEN)
    c.setFont(MONO, 7.4)
    c.drawString(rail_x, y, label)
    y -= 10.5
    start = y
    rail_text(value, MONO, 7.9, PAPER, 10.6)
    c.linkURL(url, (rail_x, y + 1, rail_x + stringWidth(value, MONO, 7.9), start + 8), relative=0)
    y -= 8

y -= 8
rail_label("stack")
for grupo, valor in [
    ("web", "React · TypeScript · JavaScript · Next.js · Tailwind · Vite · HTML5 · CSS3"),
    ("backend y datos", "Node.js · Supabase · MySQL"),
    ("apple", "Swift · SwiftUI · SwiftData · watchOS · Xcode"),
    ("entrega y pagos", "Git/GitHub · Vercel · PayPal · Mercado Pago · Neovim"),
    ("calidad e IA", "Vitest · XCTest · Claude · ChatGPT · Gentle AI"),
]:
    c.setFillColor(GREEN)
    c.setFont(MONO, 7.4)
    c.drawString(rail_x, y, grupo)
    y -= 10.8
    rail_text(valor, SANS, 8.5, PAPER, 11.4)
    y -= 9

rail_label("idiomas")
rail_text("Español — nativo", SANS, 8.6, PAPER, 11.6)
rail_text("Inglés — A2 certificado", SANS, 8.6, PAPER, 11.6)
rail_text("Utel · Cambridge University Press", SANS, 7.6, BODY_ON_DARK, 10.6)
y -= 8

rail_label("educación")
rail_text("Ingeniería en Sistemas Computacionales", SANS_B, 8.8, PAPER, 11.6)
rail_text("UTEL Universidad · 2022–2025", SANS, 8.4, BODY_ON_DARK, 11.2)

rail_end = y

# ---------- right column
x0 = RAIL_W + 28
x1 = W - 36
cw = x1 - x0
y = H - HEADER_H - 32


def section(text):
    global y
    c.setFillColor(OLIVE_DARK)
    c.setFont(MONO_B, 8.8)
    c.drawString(x0, y, f"~/ {text}")
    c.setStrokeColor(HexColor("#c9bd9c"))
    c.setLineWidth(0.7)
    c.line(x0, y - 6, x1, y - 6)
    y -= 22


def para(text, font=SANS, size=9.0, color=INK, lead=12.8, gap=8):
    global y
    for ln in wrap(text, font, size, cw):
        c.setFillColor(color)
        c.setFont(font, size)
        c.drawString(x0, y, ln)
        y -= lead
    y -= gap


def entry(title, meta, tag, bullets, tag_color=ORANGE_DARK):
    global y
    c.setFillColor(INK)
    c.setFont(SANS_B, 10.4)
    c.drawString(x0, y, title)
    c.setFillColor(MUTED)
    c.setFont(MONO, 7.6)
    c.drawRightString(x1, y, meta)
    y -= 12.4
    c.setFillColor(tag_color)
    c.setFont(MONO, 7.5)
    for ln in wrap(tag, MONO, 7.5, cw):
        c.drawString(x0, y, ln)
        y -= 10.4
    y -= 5
    for b in bullets:
        lines = wrap(b, SANS, 8.5, cw - 12)
        for i, ln in enumerate(lines):
            if i == 0:
                c.setFillColor(TEAL_DARK)
                c.setFont(SANS_B, 8.5)
                c.drawString(x0 + 1, y, "·")
            c.setFillColor(INK)
            c.setFont(SANS, 8.5)
            c.drawString(x0 + 10, y, ln)
            y -= 11.2
    y -= 11


section("perfil")
para(
    "Ingeniero en Sistemas Computacionales con experiencia práctica en desarrollo web full stack "
    "y apps iOS nativas. Construí un punto de venta web en uso real en una pizzería local y "
    "publico apps de SwiftUI para iOS y watchOS. Trabajo con React, TypeScript y Supabase del "
    "lado web, Swift, SwiftUI y SwiftData del lado Apple, con arquitectura clara y agentes de "
    "IA delegados en el flujo de desarrollo.",
    gap=8,
)

section("experiencia y proyectos")
entry(
    "Punto de venta para pizzería",
    "en producción",
    "★ destacado · React · TypeScript · Supabase · Tailwind · Vitest",
    [
        "POS web en uso en una pizzería local: catálogo, ventas en efectivo con cálculo de cambio, devoluciones y corte de caja.",
        "Sincronizado entre tablets y celulares con Supabase.",
    ],
)
entry(
    "ChambaFlow — pipeline de clientes para eventos",
    "iOS · swiftui",
    "SwiftUI · SwiftData · Swift 6 · iOS 26",
    [
        "App iOS nativa para DJs y proveedores de eventos: embudo de leads, recordatorios locales y persistencia con SwiftData.",
    ],
    tag_color=MUTED,
)
entry(
    "Cambio — calculadora de cambio",
    "iOS · watchOS",
    "SwiftUI · Swift · watchOS · Swift Testing",
    [
        "Calculadora para el mostrador en pesos: total y efectivo recibido, desglose exacto de billetes y monedas y división de cuenta. También corre en Apple Watch.",
    ],
    tag_color=MUTED,
)
entry(
    "Precisión — entrenador de tipeo",
    "iOS · swiftui",
    "SwiftUI · Swift · XCTest",
    [
        "App iPhone de mecanografía en español rioplatense: drills estrictos, modo arcade, test de tiempo y perfil de errores por tecla, con suite de tests del core.",
    ],
    tag_color=MUTED,
)
entry(
    "Neo — de solo efectivo a vender online",
    "web · pagos",
    "React · PayPal · Mercado Pago · IA",
    [
        "Landing de Hot Sale con PayPal y Mercado Pago integrados, construida en días con agentes de IA en el flujo de desarrollo.",
    ],
    tag_color=MUTED,
)
entry(
    "Plataforma RuralNet · Hackathon ASUS",
    "2025 · UTEL",
    "React · Vite · TypeScript · Tailwind",
    [
        "Plataforma web entregada en el Hackathon UTEL y participación en equipo en el Hackathon ASUS, con certificación y reconocimiento por la solución presentada.",
    ],
    tag_color=MUTED,
)
entry(
    "Aplicación CRUD con React · Landing page interactiva",
    "Ucamp · 2023–2024",
    "React · Firebase · CSS Grid",
    [
        "App web de gestión de tareas con React y Firebase y diseño responsive con CSS Grid; landing page interactiva como proyecto personal.",
    ],
    tag_color=MUTED,
)

section("certificados")
certs = [
    "Diplomado en Análisis en Sistemas Computacionales · UTEL Universidad",
    "Diplomado en Asesoría en Ingeniería en Computación · UTEL Universidad",
    "Inglés A2 · Utel · Cambridge University Press",
    "Desarrollo con IA · BIG school",
    "Full Stack · JavaScript · Hackathon · Insignias CRUD y First Page",
]
for cert in certs:
    for i, ln in enumerate(wrap(cert, SANS, 8.5, cw - 10)):
        if i == 0:
            c.setFillColor(TEAL_DARK)
            c.setFont(SANS_B, 8.5)
            c.drawString(x0 + 1, y, "·")
        c.setFillColor(INK)
        c.setFont(SANS, 8.5)
        c.drawString(x0 + 10, y, ln)
        y -= 11.4

right_end = y

# ---------- footer over the paper column
fy = 16
c.setFillColor(HexColor("#e6dcc0"))
c.rect(RAIL_W, 0, W - RAIL_W, FOOTER_H, fill=1, stroke=0)
c.setFillColor(HexColor("#4f5c00"))
c.setFont(MONO_B, 7.4)
c.drawString(x0, fy, "NORMAL")
c.setFillColor(MUTED)
c.setFont(MONO, 7.4)
c.drawString(x0 + 42, fy, "CV Hilario Nava · solaris-osaka · navahilario499@gmail.com")

c.showPage()
c.save()

print(f"rail ends at y={rail_end:.1f}pt, right column ends at y={right_end:.1f}pt (footer top={FOOTER_H}pt)")
if rail_end < 8 or right_end < FOOTER_H + 6:
    raise SystemExit("OVERFLOW: content does not fit on one page")
print("ok:", OUT)
