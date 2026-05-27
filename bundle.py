"""
Bundle all JS modules into a standalone index.html.
Reads each .js file, strips local imports/exports,
and creates a self-contained HTML file.
"""
import re
from pathlib import Path

BASE = Path(r"D:\CODE\solar-system")
JS_DIR = BASE / "js"

# Files in dependency order (not critical since main.js calls them in order,
# but we need to handle name collisions)
MODULE_ORDER = [
    "stars.js",
    "sun.js",
    "planets.js",
    "orbits.js",
    "rings.js",
    "moons.js",
    "effects.js",
    "controls.js",
    "ui.js",
]

def read_file(path):
    with open(path, "r", encoding="utf-8") as f:
        return f.read()

def strip_module_wrapper(code, module_name):
    """Strip import/export, resolve name conflicts, return isolated block."""
    lines = code.split("\n")
    result = []
    exported = []

    for line in lines:
        stripped = line.strip()

        # Skip Three.js CDN imports (will be at top of combined script)
        if stripped.startswith("import * as THREE from 'three'"):
            continue
        if stripped.startswith("import {") and (
            "from 'three" in stripped or "from 'three/addons" in stripped
        ):
            continue
        if stripped.startswith("import {") and "CSS2DObject" in stripped and "CSS2DRenderer" in stripped:
            continue

        # Skip local module imports
        if "from './" in stripped or "from './" in line:
            continue

        # Track exports, convert to window assignments
        if stripped.startswith("export function "):
            m = re.match(r"export function (\w+)", stripped)
            if m:
                exported.append(m.group(1))
                result.append(line.replace("export function ", "function ", 1))
                continue

        if stripped.startswith("export const "):
            m = re.match(r"export const (\w+)", stripped)
            if m:
                exported.append(m.group(1))
                result.append(line.replace("export const ", "const ", 1))
                continue

        # Keep the line
        result.append(line)

    # Append window exports at end of module
    if exported:
        result.append("")
        result.append("// ---- Exports to window ----")
        for name in exported:
            result.append(f"window.{name} = {name};")

    return "\n".join(result), exported

def build_standalone():
    """Build standalone index.html."""

    # Read original HTML
    html = read_file(BASE / "index.html")

    # Read main.js
    main_code = read_file(JS_DIR / "main.js")

    # Build combined module code
    combined_parts = []
    all_exports = {}

    for mod_file in MODULE_ORDER:
        code = read_file(JS_DIR / mod_file)
        processed, exports = strip_module_wrapper(code, mod_file)
        # Wrap in IIFE to isolate scope (prevent inner function name collisions)
        # But export declarations via window
        wrapped = f"""// ======== {mod_file} ========
(function() {{
{processed}
}})();
"""
        combined_parts.append(wrapped)
        for exp in exports:
            all_exports[exp] = mod_file

    combined_modules = "\n".join(combined_parts)

    # Process main.js: strip local imports, keep CDN imports
    main_lines = main_code.split("\n")
    main_result = []
    cdn_imports = []
    for line in main_lines:
        stripped = line.strip()
        # Collect CDN imports
        if stripped.startswith("import ") and ("from 'three" in stripped or 'from "three' in stripped):
            cdn_imports.append(line)
            continue
        # Skip local imports
        if "from './" in stripped:
            continue
        main_result.append(line)

    main_processed = "\n".join(main_result)

    # Build the standalone HTML
    # Find the import map and module script in original HTML
    import_map_match = re.search(
        r'<script type="importmap">.*?</script>',
        html, re.DOTALL
    )
    import_map = import_map_match.group(0) if import_map_match else ""

    # Replace the old module script with inline combined script
    # First, remove the error diagnostic script
    html = re.sub(
        r'<!-- ========== ERROR DIAGNOSTIC ========== -->.*?</script>\s*',
        '',
        html, flags=re.DOTALL
    )

    # Find the main module script tag
    old_module_tag = '<script type="module" src="js/main.js"></script>'

    # Build the new inline module
    cdn_import_block = "\n".join(cdn_imports)
    inline_module = f"""<!-- ========== STANDALONE MODULE (bundled from js/) ========== -->
<script type="module">
// ---- CDN imports ----
{cdn_import_block}

// ---- Bundled modules ----
{combined_modules}

// ---- Main ----
{main_processed}
</script>"""

    html = html.replace(old_module_tag, inline_module)

    # Write output
    output_path = BASE / "index.html"
    with open(output_path, "w", encoding="utf-8") as f:
        f.write(html)

    print(f"Written standalone HTML ({len(html)} bytes) to {output_path}")
    print(f"Exported symbols: {list(all_exports.keys())}")
    print(f"CDN imports: {len(cdn_imports)} lines")

if __name__ == "__main__":
    build_standalone()
