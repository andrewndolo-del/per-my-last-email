#!/usr/bin/env python3
"""Build the standalone arcade and office investigation using bundled inputs.

Run from any working directory with Python 3.8 or later. No package install,
network access, credentials, or machine-specific paths are required.
"""

import argparse
import base64
import hashlib
from pathlib import Path
import re
import sys


ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "src"
FONTS = ROOT / "assets" / "fonts"
LICENSES = ROOT / "licenses"
OUTPUT = ROOT / "public" / "index.html"
INVESTIGATION_OUTPUT = ROOT / "public" / "investigation" / "index.html"


def read_text(path):
    """Match the approved edition's UTF-8, universal-newline input handling."""
    return path.read_text(encoding="utf-8")


def build_html():
    faces = [
        ("Silkscreen", "silkscreen.woff", 400, "woff"),
        ("DM Sans", "dm-sans-latin-400-normal.woff2", 400, "woff2"),
        ("DM Sans", "dm-sans-latin-700-normal.woff2", 700, "woff2"),
        ("DM Mono", "dm-mono-latin-400-normal.woff2", 400, "woff2"),
    ]
    font_css = []
    for family, filename, weight, fmt in faces:
        encoded = base64.b64encode((FONTS / filename).read_bytes()).decode("ascii")
        font_css.append(
            f'@font-face{{font-family:"{family}";font-style:normal;'
            f'font-weight:{weight};font-display:swap;'
            f'src:url(data:font/{fmt};base64,{encoded}) format("{fmt}")}}'
        )

    replacements = {
        "/*__FONTS__*/": "\n".join(font_css),
        "/*__STYLES__*/": read_text(SOURCE / "styles.css") + "\n" + read_text(SOURCE / "polish.css"),
        "/*__DATA__*/": read_text(SOURCE / "game-data.js"),
        "/*__STORY__*/": read_text(SOURCE / "story-data.js"),
        "/*__ICONS__*/": read_text(SOURCE / "icons.js"),
        "/*__ENGINE__*/": read_text(SOURCE / "engine.js"),
    }
    html = read_text(SOURCE / "shell.html")
    for marker, content in replacements.items():
        if marker not in html:
            raise ValueError("Missing build marker: " + marker)
        html = html.replace(marker, content)

    # Font license text is also kept inside the standalone deliverable. Replace
    # double hyphens only in the HTML comment; the separate license files retain
    # their exact original text.
    license_text = "\n\n".join([
        "Silkscreen\n" + read_text(LICENSES / "Silkscreen-OFL.txt"),
        "dm-sans\n" + read_text(LICENSES / "DM-Sans-OFL.txt"),
        "dm-mono\n" + read_text(LICENSES / "DM-Mono-OFL.txt"),
    ]).replace("--", "—")
    html = html.replace("</head>", "<!-- Embedded font licenses\n" + license_text + "\n-->\n</head>")
    html = re.sub("\u2197(?!\ufe0e)", "\u2197\ufe0e", html)

    if re.search(r'<(?:script|link|img)[^>]+(?:src|href)=["\']https?://', html):
        raise ValueError("The build contains a remote runtime dependency")
    if re.search(r"/\*__[A-Z]+__\*/", html):
        raise ValueError("The build contains an unresolved source marker")
    return html.encode("utf-8")



def build_investigation_html():
    """Assemble the separate authored investigation with the same local fonts."""
    source = SOURCE / "investigation"
    # The approved arcade assembler remains the single font/license formatter.
    arcade = build_html().decode("utf-8")
    fonts = "\n".join(re.findall(r"@font-face\{[^}]+\}", arcade))
    license_match = re.search(r"<!-- Embedded font licenses\n.*?-->", arcade, re.S)
    replacements = {
        "/*__FONTS__*/": fonts,
        "/*__STYLES__*/": read_text(source / "styles.css"),
        "/*__ICONS__*/": read_text(SOURCE / "icons.js"),
        "/*__ART__*/": read_text(source / "art.js"),
        "/*__DATA__*/": read_text(source / "data.js"),
        "/*__ENGINE__*/": read_text(source / "engine.js"),
    }
    html = read_text(source / "shell.html")
    for marker, content in replacements.items():
        if marker not in html:
            raise ValueError("Missing investigation build marker: " + marker)
        html = html.replace(marker, content)
    if license_match:
        html = html.replace("</head>", license_match.group() + "\n</head>")
    if re.search(r"/\*__[A-Z]+__\*/", html):
        raise ValueError("Unresolved investigation source marker")
    if re.search(r'<(?:script|link|img)[^>]+(?:src|href)=["\']https?://', html):
        raise ValueError("The investigation contains a remote runtime dependency")
    return html.encode("utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--check", action="store_true",
        help="Verify that both generated HTML files match their sources without writing them.",
    )
    args = parser.parse_args()
    try:
        outputs = [(OUTPUT, build_html()), (INVESTIGATION_OUTPUT, build_investigation_html())]
        for path, content in outputs:
            relative = path.relative_to(ROOT).as_posix()
            if args.check:
                if not path.exists() or path.read_bytes() != content:
                    print(relative + " differs from the source. Run python3 build.py.", file=sys.stderr)
                    return 1
                action = "Verified"
            else:
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_bytes(content)
                action = "Built"
            print(f"{action} {relative} ({len(content):,} bytes)")
            print("SHA-256: " + hashlib.sha256(content).hexdigest())
    except (OSError, ValueError) as error:
        print("Build failed: " + str(error), file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
