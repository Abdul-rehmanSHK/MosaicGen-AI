export interface GenerateMosaicParams {
  prompt: string;
  placement: string;
  referenceProductTitle?: string;
  referenceProductCategory?: string;
  referenceProductImageUrl?: string;
  inputImageUrl?: string;
  maskUrl?: string;
  inputImageBase64?: string;
  maskBase64?: string;
  finish?: string;
  groutColor?: string;
  surfaceDetection?: {
    detected?: boolean;
    surfaceName?: string;
    box_2d?: [number, number, number, number] | number[];
    polygon?: [number, number][] | number[][];
    description?: string;
    confidence?: number;
    architecturalGuideline?: string;
  };
  finderPreferences?: {
    style?: string;
    shape?: string;
    color?: string;
    space?: string;
  };
}

export interface GenerateMosaicResult {
  resultImageUrl: string;
  estimatedSqFt: number;
  estimatedTileCount: number;
  estimatedMaterialCost: number;
  promptApplied: string;
}

// Curated authentic luxury mosaic art pieces (Zakiah Mosaics bespoke portfolio & architectural installations)
const LUXURY_MOSAIC_PRESETS: Record<string, string[]> = {
  "Auto-detect": [
    "https://mecartworks.com/wp-content/uploads/2025/12/Medallion-Design-For-Gary-819x1024.webp",
    "https://mecartworks.com/wp-content/uploads/2025/10/Amber-Dusk-Mosaic.jpg",
    "https://mecartworks.ae/wp-content/uploads/2026/02/Mosaic-Wall-Art-Tropical-theme-1024x737.webp",
    "https://mecartworks.ae/wp-content/uploads/2025/06/Baroque-Symphony-Mosaic-Floor.jpg"
  ],
  "Floor Medallion": [
    "https://mecartworks.com/wp-content/uploads/2025/12/Medallion-Design-For-Gary-819x1024.webp",
    "https://mecartworks.ae/wp-content/uploads/2025/06/Baroque-Symphony-Mosaic-Floor.jpg",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1400&q=80"
  ],
  "Backsplash": [
    "https://mecartworks.com/wp-content/uploads/2025/10/Amber-Dusk-Mosaic.jpg",
    "https://mecartworks.com/wp-content/uploads/2019/09/x1.-RIAD-.jpg",
    "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1400&q=80"
  ],
  "Accent Wall": [
    "https://mecartworks.ae/wp-content/uploads/2026/02/Mosaic-Wall-Art-Tropical-theme-1024x737.webp",
    "https://mecartworks.com/wp-content/uploads/2025/10/Crimson-Mirage-Mosaic-796x1024.jpg",
    "https://mecartworks.com/wp-content/uploads/2026/02/Emerald-Wildlife-Mosaic-Wall-1-1024x1024.webp",
    "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1400&q=80"
  ],
  "Pool": [
    "https://mecartworks.com/wp-content/uploads/2026/01/Starfish-Pool-Mosaic-Medallion-565x1024.webp",
    "https://mecartworks.com/wp-content/uploads/2026/02/Emerald-Wildlife-Mosaic-Wall-1-1024x1024.webp",
    "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&w=1400&q=80"
  ],
  "Entryway": [
    "https://mecartworks.com/wp-content/uploads/2025/05/juniper-table-marble-mosaic-entrance-banner.jpg",
    "https://mecartworks.ae/wp-content/uploads/2025/06/Baroque-Symphony-Mosaic-Floor.jpg",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80"
  ]
};

const SURFACE_DETECTION_GUIDELINES: Record<string, string> = {
  "Auto-detect": "Analyze the room photo and automatically detect the most natural prominent architectural surface (such as the main floor plane, kitchen backsplash wall, bathroom wall, or patio ground). Seamlessly embed and inpaint the mosaic tile design onto that detected surface while keeping all other room architecture, lighting, and furniture intact.",
  "Floor Medallion": "Detect the primary floor plane in the room photo (such as the floor space in front of the bed, furniture, or entryway). Retain all walls, furniture, ceiling, and ambient lighting intact. Seamlessly inpaint and install an exquisite handcrafted architectural floor medallion mosaic tile artwork directly onto the floor plane in accurate floor perspective.",
  "Backsplash": "Detect the kitchen counter backsplash or bathroom vanity wall space (the vertical wall area directly above countertops, sinks, or behind ranges). Retain all cabinetry, countertops, fixtures, and appliances intact. Seamlessly inpaint an intricate architectural mosaic tile backsplash onto that wall surface.",
  "Accent Wall": "Detect the prominent architectural feature wall / main vertical accent wall in the room photo. Retain the room perspective, ceiling, floor, and furniture intact. Seamlessly inpaint a breathtaking luxury mosaic tile mural onto the accent wall.",
  "Pool": "Detect the swimming pool basin, pool floor, waterline edge, or surrounding wellness terrace. Retain all landscaping, water reflections, and architectural boundaries intact. Seamlessly inpaint an ultra-luxurious, moisture-grade architectural aquatic mosaic tile installation.",
  "Entryway": "Detect the entryway foyer floor, doorway threshold, or rotunda vestibule. Retain all entrance doors, arches, and structural columns intact. Seamlessly inpaint a grand entrance foyer mosaic rug or medallion in true floor perspective."
};

export const FINISH_ARCHITECTURAL_SPECS: Record<string, string> = {
  "Polished High-Gloss": "Ultra-reflective mirror polish, specular light highlights glistening on individual hand-cut tesserae chips, luminous glass and polished marble depth with reflective glaze.",
  "Satin Honed": "Soft-diffused elegant satin luster, zero glare, smooth velvety honed stone touch, refined matte architectural sheen that diffuses ambient room lighting smoothly.",
  "Antiqued Tumbled": "Weathered artisan edges, softened distressed corners, classical Roman tumbled texture with rich historical patina and slight textural height variations between tesserae.",
  "Textured Matte": "Natural tactile stone relief, cleft texture with rustic organic depth, non-reflective authentic artisan tilework with raw earthy appeal."
};

export const GROUT_ARCHITECTURAL_SPECS: Record<string, { promptSpec: string; hexColor: string; borderColor: string; highlightColor: string; opacity: number }> = {
  "Champagne Gold": {
    promptSpec: "Metallic luminous champagne gold grout lines with subtle warm glimmer framing each individual tile chip.",
    hexColor: "#D4AF37",
    borderColor: "#E5C378",
    highlightColor: "rgba(255, 235, 150, 0.45)",
    opacity: 0.95
  },
  "Pure Thassos White": {
    promptSpec: "Crisp, ultra-clean pure white minimalist grout lines providing sharp graphic definition and luminous high-contrast clarity.",
    hexColor: "#FFFFFF",
    borderColor: "#F0F4F8",
    highlightColor: "rgba(255, 255, 255, 0.65)",
    opacity: 0.98
  },
  "Charcoal Slate": {
    promptSpec: "Deep dramatic charcoal noir shadow grout joints creating dramatic depth, architectural shadow lines, and graphic delineation.",
    hexColor: "#1E2028",
    borderColor: "#2C303B",
    highlightColor: "rgba(90, 100, 120, 0.35)",
    opacity: 0.95
  },
  "Platinum Silver": {
    promptSpec: "Cool shimmering metallic silver grout joints reflecting ambient light with modern architectural elegance and subtle pearl iridescence.",
    hexColor: "#B0BEC5",
    borderColor: "#CFD8DC",
    highlightColor: "rgba(220, 230, 245, 0.55)",
    opacity: 0.92
  }
};

export interface MosaicStyleSpec {
  themeName: string;
  tileShape: "star_and_cross" | "fish_scale" | "hexagon" | "herringbone" | "wave" | "medallion" | "diamond" | "subway";
  material: "glass" | "marble" | "ceramic" | "stone" | "metallic";
  primaryColors: string[];
  accentColor: string;
  metallicColor: string;
}

export async function parseDesignPromptWithAI(
  prompt: string,
  placement: string,
  finderPreferences?: { style?: string; shape?: string; color?: string; space?: string }
): Promise<MosaicStyleSpec> {
  const p = (prompt || "").toLowerCase();

  // If explicit finderPreferences are supplied, use deterministic architectural palette & shape rules directly
  if (finderPreferences && (finderPreferences.color || finderPreferences.style || finderPreferences.shape)) {
    return parsePromptAndStyleRuleBased(p, placement, finderPreferences);
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey) {
    const parserModels = ["gemini-3.5-flash-lite", "gemini-3.8-flash", "gemini-3.5-flash"];
    const sysPrompt = `You are an elite architectural luxury mosaic tile designer.
Analyze the prompt and placement, and output the visual design parameters.
User Prompt: "${prompt}"
Placement: "${placement}"

Return ONLY valid JSON matching this schema:
{
  "themeName": "Descriptive title for this mosaic style",
  "tileShape": "one of: star_and_cross, fish_scale, hexagon, herringbone, wave, medallion, diamond, subway",
  "material": "one of: glass, marble, ceramic, stone, metallic",
  "primaryColors": ["#hex1", "#hex2", "#hex3"],
  "accentColor": "#hex",
  "metallicColor": "#hex"
}`;

    for (const parserModel of parserModels) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3500);

        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${parserModel}:generateContent?key=${apiKey}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            contents: [{ parts: [{ text: sysPrompt }] }],
            generationConfig: { responseMimeType: "application/json" }
          })
        });

        clearTimeout(timeoutId);

        if (res.ok) {
          const data = await res.json();
          const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) {
            const parsed = JSON.parse(text);
            if (Array.isArray(parsed.primaryColors) && parsed.primaryColors.length > 0) {
              console.log(`[AI DESIGN PARSER] ✨ ${parserModel} extracted mosaic design spec: Theme="${parsed.themeName}", Shape=${parsed.tileShape}`);
              return {
                themeName: parsed.themeName || "Bespoke Architectural Mosaic",
                tileShape: parsed.tileShape || getFallbackTileShape(p, placement),
                material: parsed.material || "glass",
                primaryColors: parsed.primaryColors,
                accentColor: parsed.accentColor || "#D4AF37",
                metallicColor: parsed.metallicColor || "#E5C378",
              };
            }
          }
        }
      } catch (err: any) {
        console.warn(`[AI DESIGN PARSER NOTICE] ${parserModel} fallback:`, err?.message || err);
      }
    }
  }

  return parsePromptAndStyleRuleBased(p, placement, finderPreferences);
}

function getFallbackTileShape(p: string, placement: string): MosaicStyleSpec["tileShape"] {
  if (p.includes("star") || p.includes("cross") || p.includes("zellige") || p.includes("moroccan") || p.includes("riad")) {
    return "star_and_cross";
  }
  if (p.includes("fish") || p.includes("scale") || p.includes("fan") || p.includes("scallop") || p.includes("seigaiha")) {
    return "fish_scale";
  }
  if (p.includes("hex") || p.includes("honeycomb") || p.includes("beehive")) {
    return "hexagon";
  }
  if (p.includes("herringbone") || p.includes("chevron") || p.includes("parquet")) {
    return "herringbone";
  }
  if (p.includes("medallion") || p.includes("sunburst") || p.includes("radial") || p.includes("rosette") || placement === "Floor Medallion") {
    return "medallion";
  }
  if (p.includes("subway") || p.includes("brick") || p.includes("staggered")) {
    return "subway";
  }
  if (p.includes("diamond") || p.includes("rhomb") || p.includes("argyle") || p.includes("lozenge")) {
    return "diamond";
  }
  return placement === "Floor Medallion" ? "medallion" : "wave";
}

function parsePromptAndStyleRuleBased(
  p: string,
  placement: string,
  finderPreferences?: { style?: string; shape?: string; color?: string; space?: string }
): MosaicStyleSpec {
  const colorPref = (finderPreferences?.color || "").toLowerCase();
  const stylePref = (finderPreferences?.style || "").toLowerCase();
  const shapePref = (finderPreferences?.shape || "").toLowerCase();

  let primaryColors = ["#48CAE4", "#0096C7", "#0077B6", "#90E0EF", "#00B4D8"];
  let accentColor = "#CAF0F8";
  let metallicColor = "#A0E7E5";
  let themeName = "Iridescent Sea-Glass";

  // Priority color evaluation: check specific color palettes before checking generic words like "gold"
  if (colorPref.includes("black") || p.includes("black color") || p.includes("nero") || p.includes("marquina") || (p.includes("black") && !p.includes("gold color"))) {
    primaryColors = ["#141416", "#1E1E22", "#2B2B30", "#383840", "#454550"];
    accentColor = "#FFFFFF";
    metallicColor = "#B0B0B8";
    themeName = "Nero Marquina & Obsidian Noir";
  } else if (colorPref.includes("white") || p.includes("white color") || p.includes("thassos") || p.includes("carrara")) {
    primaryColors = ["#FFFFFF", "#F8F9FA", "#EDEFEF", "#DDE0E2", "#CBD0D4"];
    accentColor = "#D4AF37";
    metallicColor = "#E5C378";
    themeName = "Pure Thassos & Carrara White";
  } else if (colorPref.includes("silver") || p.includes("silver color") || p.includes("platinum")) {
    primaryColors = ["#2B2D42", "#8D99AE", "#EDF2F4", "#CBD5E1", "#94A3B8"];
    accentColor = "#FFFFFF";
    metallicColor = "#E5E4E2";
    themeName = "Platinum Silver & Ice Smalti";
  } else if (colorPref.includes("blue") || p.includes("blue color") || p.includes("lapis") || p.includes("azure") || p.includes("cobalt") || p.includes("navy")) {
    primaryColors = ["#0A2540", "#1E3A8A", "#2563EB", "#60A5FA", "#BFDBFE"];
    accentColor = "#D4AF37";
    metallicColor = "#F3E5AB";
    themeName = "Lapis Lazuli & Azure Smalti";
  } else if (colorPref.includes("teal") || p.includes("teal color") || p.includes("turquoise") || p.includes("sea-glass")) {
    primaryColors = ["#005F73", "#0A9396", "#94D2BD", "#008080", "#E9D8A6"];
    accentColor = "#E9D8A6";
    metallicColor = "#A0E7E5";
    themeName = "Iridescent Sea-Glass & Teal";
  } else if (colorPref.includes("green") || p.includes("green color") || p.includes("emerald") || p.includes("jade") || p.includes("botanical")) {
    primaryColors = ["#1B4D3E", "#2D6A4F", "#40916C", "#52B788", "#74C69D"];
    accentColor = "#D4AF37";
    metallicColor = "#C5A059";
    themeName = "Emerald Botanical & Jade";
  } else if (colorPref.includes("purple") || p.includes("purple color") || p.includes("amethyst") || p.includes("byzantine")) {
    primaryColors = ["#240046", "#3C096C", "#5A189A", "#7B2CBF", "#9D4EDD"];
    accentColor = "#D4AF37";
    metallicColor = "#E0AAFF";
    themeName = "Byzantine Royal Amethyst";
  } else if (colorPref.includes("pink") || p.includes("pink color") || p.includes("rose") || p.includes("coral") || p.includes("ruby")) {
    primaryColors = ["#9F1239", "#BE123C", "#E11D48", "#FB7185", "#FDA4AF"];
    accentColor = "#FFE4E6";
    metallicColor = "#FFD700";
    themeName = "Venetian Rose & Rose Quartz";
  } else if (colorPref.includes("yellow") || p.includes("yellow color") || p.includes("amber") || p.includes("ochre")) {
    primaryColors = ["#D4A73C", "#E9C46A", "#F4A261", "#F6BD60", "#FFF3B0"];
    accentColor = "#996515";
    metallicColor = "#FFD700";
    themeName = "Amber Sunburst & Tuscan Ochre";
  } else if (colorPref.includes("earth") || colorPref.includes("terracotta") || p.includes("terracotta") || p.includes("earth color") || p.includes("sienna") || p.includes("marrakech")) {
    primaryColors = ["#8B4513", "#A8633F", "#C86D51", "#E76F51", "#F4A261"];
    accentColor = "#264653";
    metallicColor = "#E9C46A";
    themeName = "Moroccan Terracotta & Sienna";
  } else if (colorPref.includes("gold") || p.includes("gold color") || p.includes("calacatta gold")) {
    primaryColors = ["#D4AF37", "#C5A059", "#F3E5AB", "#B8860B", "#FDFBF7"];
    accentColor = "#996515";
    metallicColor = "#FFD700";
    themeName = "Calacatta Gold & 24k Inlay";
  } else if (colorPref.includes("multicolor") || p.includes("multicolor")) {
    primaryColors = ["#005F73", "#0A9396", "#94D2BD", "#E9D8A6", "#EE9B00", "#CA6702", "#BB3E03"];
    accentColor = "#D4AF37";
    metallicColor = "#FFD700";
    themeName = "Mediterranean Multi-Chromatic";
  }

  // Determine architectural tile shape
  let tileShape: MosaicStyleSpec["tileShape"] = "wave";
  if (shapePref.includes("round") || p.includes("round geometric") || placement === "Floor Medallion" || p.includes("medallion")) {
    tileShape = "medallion";
  } else if (stylePref.includes("geometric") || p.includes("geometric aesthetic") || p.includes("zellige") || p.includes("star")) {
    tileShape = "star_and_cross";
  } else if (stylePref.includes("floral") || p.includes("floral aesthetic") || p.includes("petal") || p.includes("fish")) {
    tileShape = "fish_scale";
  } else if (stylePref.includes("animal") || p.includes("wildlife")) {
    tileShape = "hexagon";
  } else if (stylePref.includes("abstract") || p.includes("abstract aesthetic")) {
    tileShape = shapePref.includes("portrait") ? "diamond" : "wave";
  } else {
    tileShape = getFallbackTileShape(p, placement);
  }

  return {
    themeName,
    tileShape,
    material: "glass",
    primaryColors,
    accentColor,
    metallicColor,
  };
}

function generateArtisanMosaicSvg(
  width: number,
  height: number,
  styles: MosaicStyleSpec,
  finish: string,
  groutHex: string,
  groutBorder: string
): string {
  const { primaryColors, accentColor, metallicColor, tileShape } = styles;
  const isHighGloss = finish === "Polished High-Gloss";
  const isTumbled = finish === "Antiqued Tumbled";
  const rx = isTumbled ? 4 : 2;

  const elements: string[] = [];

  if (tileShape === "star_and_cross") {
    // Authentic Moroccan Zellige Interlocking 8-Point Stars & Crosses
    const s = Math.max(34, Math.min(52, Math.round(width / 22)));
    for (let y = -s; y < height + s * 2; y += s) {
      const row = Math.floor(y / s);
      for (let x = -s; x < width + s * 2; x += s) {
        const col = Math.floor(x / s);
        const isStar = (row + col) % 2 === 0;
        const cx = x + s / 2;
        const cy = y + s / 2;

        if (isStar) {
          const starColor = primaryColors[0] || "#008080";
          const starSize = s * 0.7;
          elements.push(`
            <rect x="${cx - starSize / 2}" y="${cy - starSize / 2}" width="${starSize}" height="${starSize}" rx="${rx}"
                  fill="${starColor}" stroke="${groutBorder}" stroke-width="0.8" />
            <rect x="${cx - starSize / 2}" y="${cy - starSize / 2}" width="${starSize}" height="${starSize}" rx="${rx}"
                  transform="rotate(45 ${cx} ${cy})" fill="${starColor}" stroke="${groutBorder}" stroke-width="0.8" />
            <circle cx="${cx}" cy="${cy}" r="2.8" fill="${metallicColor}" opacity="0.9" />
            ${isHighGloss ? `<circle cx="${cx - 3}" cy="${cy - 3}" r="1.4" fill="#FFFFFF" opacity="0.5" />` : ''}
          `);
        } else {
          const crossColor = primaryColors[1] || primaryColors[0] || "#1C1C1C";
          const barLong = s * 0.74;
          const barShort = s * 0.28;
          elements.push(`
            <rect x="${cx - barShort / 2}" y="${cy - barLong / 2}" width="${barShort}" height="${barLong}" rx="${rx}"
                  fill="${crossColor}" stroke="${groutBorder}" stroke-width="0.8" />
            <rect x="${cx - barLong / 2}" y="${cy - barShort / 2}" width="${barLong}" height="${barShort}" rx="${rx}"
                  fill="${crossColor}" stroke="${groutBorder}" stroke-width="0.8" />
          `);
        }
      }
    }
  } else if (tileShape === "fish_scale") {
    // Scalloped Fan / Fish Scale Mosaic
    const r = Math.max(22, Math.min(36, Math.round(width / 26)));
    for (let y = -r; y < height + r * 2; y += r * 0.72) {
      const row = Math.floor(y / (r * 0.72));
      const xOffset = (row % 2 === 0) ? 0 : r;
      for (let x = -r + xOffset; x < width + r * 2; x += r * 2) {
        const colIdx = Math.abs((Math.floor(x / r) * 7 + row * 11)) % primaryColors.length;
        const color = primaryColors[colIdx];
        elements.push(`
          <path d="M ${x} ${y + r} C ${x} ${y} ${x + r} ${y - r * 0.3} ${x + r} ${y - r * 0.3} C ${x + r} ${y - r * 0.3} ${x + r * 2} ${y} ${x + r * 2} ${y + r} Z"
                fill="${color}" stroke="${groutBorder}" stroke-width="0.85" />
          ${isHighGloss ? `<circle cx="${x + r}" cy="${y + r * 0.3}" r="2" fill="#FFFFFF" opacity="0.4" />` : ''}
        `);
      }
    }
  } else if (tileShape === "hexagon") {
    // Honeycomb Hexagonal Tesserae
    const r = Math.max(16, Math.min(28, Math.round(width / 32)));
    const w = Math.sqrt(3) * r;
    for (let y = -r; y < height + r * 2; y += r * 1.5) {
      const row = Math.floor(y / (r * 1.5));
      const xOffset = (row % 2 === 0) ? 0 : w / 2;
      for (let x = -w + xOffset; x < width + w * 2; x += w) {
        const pts: string[] = [];
        for (let i = 0; i < 6; i++) {
          const angle = (i * Math.PI) / 3;
          pts.push(`${(x + r * Math.sin(angle)).toFixed(1)},${(y + r * Math.cos(angle)).toFixed(1)}`);
        }
        const colIdx = Math.abs((row * 7 + Math.floor(x / w) * 13)) % primaryColors.length;
        elements.push(`
          <polygon points="${pts.join(' ')}" fill="${primaryColors[colIdx]}" stroke="${groutBorder}" stroke-width="0.85" />
          ${isHighGloss ? `<circle cx="${x}" cy="${y}" r="2" fill="#FFFFFF" opacity="0.35" />` : ''}
        `);
      }
    }
  } else if (tileShape === "herringbone") {
    // 45-Degree Angled Architectural Herringbone Parquetry
    const tw = Math.max(12, Math.min(20, Math.round(width / 42)));
    const tl = tw * 3;
    for (let y = -tl; y < height + tl * 2; y += tl * 0.8) {
      for (let x = -tl; x < width + tl * 2; x += tl * 0.8) {
        const col1 = primaryColors[Math.abs(Math.floor(x / tl) + Math.floor(y / tl)) % primaryColors.length];
        const col2 = primaryColors[Math.abs(Math.floor(x / tl) + Math.floor(y / tl) + 1) % primaryColors.length];
        elements.push(`
          <rect x="${x}" y="${y}" width="${tw}" height="${tl}" rx="${rx}" transform="rotate(45 ${x} ${y})"
                fill="${col1}" stroke="${groutBorder}" stroke-width="0.75" />
          <rect x="${x + tw * 1.5}" y="${y}" width="${tw}" height="${tl}" rx="${rx}" transform="rotate(-45 ${x + tw * 1.5} ${y})"
                fill="${col2}" stroke="${groutBorder}" stroke-width="0.75" />
        `);
      }
    }
  } else if (tileShape === "medallion") {
    // Concentric Radial Opus Sectile Rings & Sunburst
    const cx = width / 2;
    const cy = height / 2;
    const maxRadius = Math.max(width, height) * 0.75;
    const ringSpacing = Math.max(16, Math.min(24, Math.round(width / 40)));

    for (let r = 8; r < maxRadius; r += ringSpacing) {
      const circumference = 2 * Math.PI * r;
      const chipSize = ringSpacing - 3;
      const count = Math.max(8, Math.floor(circumference / (ringSpacing + 1)));
      const ringIdx = Math.floor(r / ringSpacing);
      const ringColor = primaryColors[ringIdx % primaryColors.length];

      for (let i = 0; i < count; i++) {
        const angle = (i / count) * 2 * Math.PI;
        const tx = cx + Math.cos(angle) * r;
        const ty = cy + Math.sin(angle) * r;

        if (tx < -30 || tx > width + 30 || ty < -30 || ty > height + 30) continue;

        const deg = (angle * 180) / Math.PI;
        const isSpecial = (i % 6 === 0 && ringIdx % 2 === 0);
        const col = isSpecial ? metallicColor : ringColor;

        elements.push(`
          <rect x="${tx - chipSize / 2}" y="${ty - chipSize / 2}" width="${chipSize}" height="${chipSize}" rx="${rx}"
                transform="rotate(${deg} ${tx} ${ty})"
                fill="${col}" stroke="${groutBorder}" stroke-width="0.75" />
          ${isHighGloss ? `<circle cx="${tx - 2}" cy="${ty - 2}" r="1.6" fill="#FFF" opacity="0.4" />` : ''}
        `);
      }
    }
  } else if (tileShape === "subway") {
    // Classic Staggered Architectural Brick Tiles
    const tileW = Math.max(26, Math.min(48, Math.round(width / 24)));
    const tileH = Math.round(tileW * 0.5);

    for (let y = -tileH; y < height + tileH * 2; y += tileH) {
      const row = Math.floor(y / tileH);
      const offsetX = (row % 2 === 0) ? 0 : tileW / 2;
      for (let x = -tileW; x < width + tileW; x += tileW) {
        const colIdx = Math.abs((Math.floor(x / tileW) * 5 + row * 11)) % primaryColors.length;
        elements.push(`
          <rect x="${x + offsetX + 1.5}" y="${y + 1.5}" width="${tileW - 3}" height="${tileH - 3}" rx="${rx}"
                fill="${primaryColors[colIdx]}" stroke="${groutBorder}" stroke-width="0.8" />
          ${isHighGloss ? `<line x1="${x + offsetX + 4}" y1="${y + 4}" x2="${x + offsetX + tileW - 6}" y2="${y + 4}" stroke="#FFFFFF" stroke-width="1.2" opacity="0.35" />` : ''}
        `);
      }
    }
  } else if (tileShape === "diamond") {
    // Tilted Diamond / Rhombic Jewel Tiles
    const s = Math.max(22, Math.min(36, Math.round(width / 28)));
    for (let y = -s; y < height + s * 2; y += s) {
      const row = Math.floor(y / s);
      const xOffset = (row % 2 === 0) ? 0 : s / 2;
      for (let x = -s + xOffset; x < width + s * 2; x += s) {
        const colIdx = Math.abs((Math.floor(x / s) * 3 + row * 7)) % primaryColors.length;
        elements.push(`
          <rect x="${x}" y="${y}" width="${s * 0.7}" height="${s * 0.7}" rx="${rx}" transform="rotate(45 ${x} ${y})"
                fill="${primaryColors[colIdx]}" stroke="${groutBorder}" stroke-width="0.8" />
        `);
      }
    }
  } else {
    // Flowing Sinusoidal Wave Currents (Opus Vermiculatum)
    const tileSize = Math.max(16, Math.min(26, Math.round(width / 35)));
    const waveFreq = 0.012;
    const waveAmp = 28;

    for (let y = -tileSize; y < height + tileSize * 2; y += tileSize) {
      const rowIdx = Math.floor(y / tileSize);
      for (let x = -tileSize; x < width + tileSize; x += tileSize) {
        const waveOffset = Math.sin(x * waveFreq + rowIdx * 0.35) * waveAmp;
        const curY = y + waveOffset;
        if (curY < -tileSize || curY > height + tileSize) continue;

        const bandIdx = Math.abs(Math.floor((y + waveOffset * 1.4) / 40)) % primaryColors.length;
        const isAccent = (x * 7 + y * 3) % 19 === 0;
        const col = isAccent ? metallicColor : primaryColors[bandIdx];

        const jx = ((x * 17 + y * 11) % 5) - 2;
        const jy = ((x * 11 + y * 17) % 5) - 2;
        const w = tileSize - 3.2;
        const h = tileSize - 3.2;

        elements.push(`
          <rect x="${x + jx}" y="${curY + jy}" width="${w}" height="${h}" rx="${rx}"
                fill="${col}" stroke="${groutBorder}" stroke-width="0.75" />
          ${isHighGloss ? `<circle cx="${x + jx + 4}" cy="${curY + jy + 4}" r="1.8" fill="#FFFFFF" opacity="0.45" />` : ''}
        `);
      }
    }
  }

  return `
  <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="specularGleam" cx="35%" cy="30%" r="65%">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="${isHighGloss ? '0.35' : '0.1'}" />
        <stop offset="65%" stop-color="#FFFFFF" stop-opacity="0.0" />
        <stop offset="100%" stop-color="#000000" stop-opacity="${isHighGloss ? '0.32' : '0.15'}" />
      </radialGradient>
      <filter id="tileRelief">
        <feDropShadow dx="0.5" dy="0.8" stdDeviation="0.6" flood-color="#000000" flood-opacity="0.22" />
      </filter>
    </defs>
    <!-- Grout Matrix Bed -->
    <rect width="${width}" height="${height}" fill="${groutHex}" />
    <!-- Hand-cut Tesserae Layer -->
    <g filter="url(#tileRelief)">
      ${elements.join('\n')}
    </g>
    <!-- Architectural Light & Specular Vignette -->
    <rect width="${width}" height="${height}" fill="url(#specularGleam)" style="mix-blend-mode: overlay;" />
  </svg>
  `;
}

/**
 * Helper: Calls Nano Banana 3 (`gemini-nano-banana-3` / `gemini-3-pro-image`)
 * to generate a bespoke high-resolution mosaic image or tile texture buffer strictly following user prompt & settings.
 */
async function generateWithNanoBanana3(params: {
  promptText: string;
  inputImageBase64?: string;
}): Promise<{ dataUrl: string; buffer: Buffer } | null> {
  const geminiApiKey = process.env.GEMINI_API_KEY;
  if (!geminiApiKey) return null;

  const rawEnvModel = process.env.GEMINI_IMAGE_MODEL?.trim();
  const preferredModel =
    rawEnvModel && !rawEnvModel.toLowerCase().includes("flash")
      ? rawEnvModel
      : "gemini-nano-banana-3";

  const candidateModels = Array.from(
    new Set([
      preferredModel,
      "gemini-nano-banana-3",
      "gemini-3-pro-image",
      "gemini-3-pro-image-preview",
    ])
  );

  const parts: any[] = [];
  if (params.inputImageBase64 && params.inputImageBase64.startsWith("data:image")) {
    const [header, base64Data] = params.inputImageBase64.split(",");
    const mimeType = header.match(/:(.*?);/)?.[1] || "image/jpeg";
    parts.push({
      inlineData: {
        mimeType,
        data: base64Data,
      },
    });
  }

  parts.push({ text: params.promptText });

  for (const nanoModel of candidateModels) {
    console.log(`[NANO BANANA 3] Dispatching synthesis to ${nanoModel}...`);
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 20000);

      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${nanoModel}:generateContent?key=${geminiApiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            contents: [{ parts }],
            generationConfig: {
              responseModalities: ["IMAGE"],
            },
          }),
        }
      );

      clearTimeout(timeoutId);
      const geminiData: any = await geminiRes.json();

      if (geminiRes.ok && geminiData.candidates?.[0]?.content?.parts) {
        const imagePart = geminiData.candidates[0].content.parts.find(
          (p: any) => p.inlineData?.data
        );
        if (imagePart) {
          const mime = imagePart.inlineData.mimeType || "image/png";
          const b64 = imagePart.inlineData.data;
          console.log(`[NANO BANANA 3 SUCCESS] ✅ Generated bespoke mosaic render with ${nanoModel}!`);
          return {
            dataUrl: `data:${mime};base64,${b64}`,
            buffer: Buffer.from(b64, "base64"),
          };
        }
      } else {
        console.warn(`[NANO BANANA 3 NOTICE] ${nanoModel}:`, geminiData.error?.message || "No image data returned.");
      }
    } catch (err: any) {
      console.warn(`[NANO BANANA 3 WARNING] Error querying ${nanoModel}:`, err?.message || err);
    }
  }

  return null;
}

async function compositeMosaicOntoRoomPhoto(params: {
  inputImageBase64: string;
  maskBase64?: string;
  placement: string;
  prompt: string;
  finish: string;
  groutColor: string;
  box_2d?: [number, number, number, number] | number[];
  polygon?: [number, number][] | number[][];
  referenceProductImageUrl?: string;
}): Promise<string | null> {
  try {
    const sharp = (await import("sharp")).default;
    const base64Data = params.inputImageBase64.includes(",")
      ? params.inputImageBase64.split(",")[1]
      : params.inputImageBase64;
    const rawInputBuffer = Buffer.from(base64Data, "base64");
    const initialMeta = await sharp(rawInputBuffer).metadata();
    if (!initialMeta.width || !initialMeta.height) return null;

    // Normalize resolution to max 1600px to ensure serverless memory safety, fast execution, and retina quality
    let imageBuffer = rawInputBuffer;
    let imgWidth = initialMeta.width;
    let imgHeight = initialMeta.height;

    if (imgWidth > 1600 || imgHeight > 1600) {
      imageBuffer = await sharp(rawInputBuffer)
        .resize(1600, 1600, { fit: "inside", withoutEnlargement: true })
        .jpeg({ quality: 92 })
        .toBuffer();
      const scaledMeta = await sharp(imageBuffer).metadata();
      imgWidth = scaledMeta.width || imgWidth;
      imgHeight = scaledMeta.height || imgHeight;
    }

    const finishKey = params.finish in FINISH_ARCHITECTURAL_SPECS ? params.finish : "Polished High-Gloss";
    const finishDetail = FINISH_ARCHITECTURAL_SPECS[finishKey];
    const groutConfig = GROUT_ARCHITECTURAL_SPECS[params.groutColor] || GROUT_ARCHITECTURAL_SPECS["Champagne Gold"];
    const grout = groutConfig.hexColor;
    const groutBorder = groutConfig.borderColor;

    const styles = await parseDesignPromptWithAI(params.prompt, params.placement);

    // Build strict texture synthesis prompt incorporating every user instruction & setting
    const texturePrompt = `Pure seamless flat architectural mosaic tile texture artwork ONLY (no room walls, no furniture, edge-to-edge mosaic tesserae pattern). Design specification: ${params.prompt}. Placement style: ${params.placement}. Surface Finish: ${finishKey} (${finishDetail}). Grout Line Specification: ${params.groutColor} (${groutConfig.promptSpec}). Authentic hand-cut marble, glass, or ceramic tesserae chips with crisp grout lines, 8k macro photorealistic artisan craftsmanship.`;

    // =========================================================================
    // CASE A: User painted a Manual Mask OR AI detected a surface mask
    // Strictly confine mosaic pixels 100% inside masked photo coordinates!
    // =========================================================================
    if (params.maskBase64) {
      console.log("[COMPOSITOR] 🎨 Synthesizing mosaic texture strictly for masked photo region...");

      let mosaicBuffer: Buffer = Buffer.alloc(0);
      let hasTexture = false;

      // 1. Try Nano Banana 3 bespoke mosaic texture generation first!
      const nanoTexture = await generateWithNanoBanana3({ promptText: texturePrompt });
      if (nanoTexture) {
        mosaicBuffer = await sharp(nanoTexture.buffer)
          .resize(imgWidth, imgHeight, { fit: "cover" })
          .png()
          .toBuffer();
        hasTexture = true;
      }

      // 2. If user explicitly picked an inspiration reference item (and Nano Banana didn't return), use reference
      if (!hasTexture && params.referenceProductImageUrl) {
        try {
          let refBuffer: Buffer | null = null;
          if (params.referenceProductImageUrl.startsWith("data:image")) {
            refBuffer = Buffer.from(params.referenceProductImageUrl.split(",")[1], "base64");
          } else if (params.referenceProductImageUrl.startsWith("http")) {
            const res = await fetch(params.referenceProductImageUrl);
            if (res.ok) refBuffer = Buffer.from(await res.arrayBuffer());
          }
          if (refBuffer) {
            mosaicBuffer = await sharp(refBuffer).resize(imgWidth, imgHeight, { fit: "cover" }).png().toBuffer();
            hasTexture = true;
          }
        } catch (err) {
          console.warn("[COMPOSITOR REFERENCE IMAGE NOTICE]:", err);
        }
      }

      // 3. Resilient AI-parsed Artisan Tesserae SVG Synthesizer (strictly reflects prompt colors, motif, finish & grout)
      if (!hasTexture) {
        const svgString = generateArtisanMosaicSvg(imgWidth, imgHeight, styles, finishKey, grout, groutBorder);
        mosaicBuffer = await sharp(Buffer.from(svgString)).png().toBuffer();
      }

      // Decode and resize user painted inpainting mask strictly to photo dimensions (imgWidth x imgHeight)
      const maskRawBase64 = params.maskBase64.includes(",")
        ? params.maskBase64.split(",")[1]
        : params.maskBase64;
      const userMaskBuffer = Buffer.from(maskRawBase64, "base64");

      const resizedMask = await sharp(userMaskBuffer)
        .resize(imgWidth, imgHeight, { fit: "fill" })
        .ensureAlpha()
        .raw()
        .toBuffer();

      const rawMosaic = await sharp(mosaicBuffer)
        .resize(imgWidth, imgHeight, { fit: "fill" })
        .removeAlpha()
        .raw()
        .toBuffer();

      // Interleave mosaic RGB with mask Alpha:
      // White / gold painted strokes = 255 (mosaic visible strictly inside mask)
      // Black / unpainted pixels = 0 (original uploaded photo 100% untouched, zero spill outside!)
      const rgbaBuffer = Buffer.alloc(imgWidth * imgHeight * 4);
      let maskedPixelCount = 0;

      for (let i = 0; i < imgWidth * imgHeight; i++) {
        const mr = resizedMask[i * 4];
        const mg = resizedMask[i * 4 + 1];
        const mb = resizedMask[i * 4 + 2];
        const ma = resizedMask[i * 4 + 3];

        const isMasked = ma > 25 && (mr > 30 || mg > 30 || mb > 30);
        if (isMasked) maskedPixelCount++;

        rgbaBuffer[i * 4] = rawMosaic[i * 3];
        rgbaBuffer[i * 4 + 1] = rawMosaic[i * 3 + 1];
        rgbaBuffer[i * 4 + 2] = rawMosaic[i * 3 + 2];
        rgbaBuffer[i * 4 + 3] = isMasked ? 255 : 0;
      }

      console.log(`[COMPOSITOR] Strict mask applied to ${maskedPixelCount} pixels (${Math.round((maskedPixelCount / (imgWidth * imgHeight)) * 100)}% inside space photo)`);

      const maskedMosaic = await sharp(rgbaBuffer, {
        raw: { width: imgWidth, height: imgHeight, channels: 4 }
      }).png().toBuffer();

      const composited = await sharp(imageBuffer)
        .composite([{ input: maskedMosaic, blend: "over" }])
        .jpeg({ quality: 92 })
        .toBuffer();

      return `data:image/jpeg;base64,${composited.toString("base64")}`;
    }

    // =========================================================================
    // CASE B: No manual mask drawn - target detected polygon / box_2d strictly clamped inside photo
    // =========================================================================
    if (params.polygon && params.polygon.length >= 3) {
      // Build exact SVG polygon mask strictly clamped to [0..imgWidth, 0..imgHeight]
      const polyPoints = params.polygon
        .map((pt) => {
          const px = Math.max(0, Math.min(imgWidth, Math.round((Number(pt[0]) / 1000) * imgWidth)));
          const py = Math.max(0, Math.min(imgHeight, Math.round((Number(pt[1]) / 1000) * imgHeight)));
          return `${px},${py}`;
        })
        .join(" ");

      const polyMaskSvg = `<svg width="${imgWidth}" height="${imgHeight}" xmlns="http://www.w3.org/2000/svg"><rect width="${imgWidth}" height="${imgHeight}" fill="#000000"/><polygon points="${polyPoints}" fill="#FFFFFF"/></svg>`;
      const polyMaskBase64 = `data:image/png;base64,${(await sharp(Buffer.from(polyMaskSvg)).png().toBuffer()).toString("base64")}`;

      return compositeMosaicOntoRoomPhoto({
        ...params,
        maskBase64: polyMaskBase64,
      });
    }

    let top = 0;
    let left = 0;
    let width = imgWidth;
    let height = imgHeight;

    if (params.box_2d && params.box_2d.length === 4) {
      const cYmin = Math.max(0, Math.min(980, Number(params.box_2d[0]) || 0));
      const cXmin = Math.max(0, Math.min(980, Number(params.box_2d[1]) || 0));
      const cYmax = Math.max(cYmin + 20, Math.min(1000, Number(params.box_2d[2]) || 1000));
      const cXmax = Math.max(cXmin + 20, Math.min(1000, Number(params.box_2d[3]) || 1000));

      top = Math.round((cYmin / 1000) * imgHeight);
      left = Math.round((cXmin / 1000) * imgWidth);
      height = Math.min(imgHeight - top, Math.max(30, Math.round(((cYmax - cYmin) / 1000) * imgHeight)));
      width = Math.min(imgWidth - left, Math.max(30, Math.round(((cXmax - cXmin) / 1000) * imgWidth)));
    } else {
      // Architectural perspective bounds strictly inside photo dimensions
      if (params.placement === "Floor Medallion" || params.placement.toLowerCase().includes("floor")) {
        top = Math.round(imgHeight * 0.52);
        left = Math.round(imgWidth * 0.18);
        width = Math.round(imgWidth * 0.64);
        height = Math.round(imgHeight * 0.42);
      } else if (params.placement === "Backsplash") {
        top = Math.round(imgHeight * 0.28);
        left = Math.round(imgWidth * 0.08);
        width = Math.round(imgWidth * 0.84);
        height = Math.round(imgHeight * 0.44);
      } else if (params.placement === "Pool") {
        top = Math.round(imgHeight * 0.44);
        left = Math.round(imgWidth * 0.10);
        width = Math.round(imgWidth * 0.80);
        height = Math.round(imgHeight * 0.50);
      } else {
        top = Math.round(imgHeight * 0.14);
        left = Math.round(imgWidth * 0.10);
        width = Math.round(imgWidth * 0.80);
        height = Math.round(imgHeight * 0.66);
      }
    }

    let mosaicBuffer: Buffer = Buffer.alloc(0);
    let hasTexture = false;

    const nanoTexture = await generateWithNanoBanana3({ promptText: texturePrompt });
    if (nanoTexture) {
      mosaicBuffer = await sharp(nanoTexture.buffer).resize(width, height, { fit: "cover" }).png().toBuffer();
      hasTexture = true;
    }

    if (!hasTexture && params.referenceProductImageUrl) {
      try {
        let refBuffer: Buffer | null = null;
        if (params.referenceProductImageUrl.startsWith("data:image")) {
          refBuffer = Buffer.from(params.referenceProductImageUrl.split(",")[1], "base64");
        } else if (params.referenceProductImageUrl.startsWith("http")) {
          const res = await fetch(params.referenceProductImageUrl);
          if (res.ok) refBuffer = Buffer.from(await res.arrayBuffer());
        }
        if (refBuffer) {
          mosaicBuffer = await sharp(refBuffer).resize(width, height, { fit: "cover" }).png().toBuffer();
          hasTexture = true;
        }
      } catch (err) {
        console.warn("[COMPOSITOR REAL IMAGE NOTICE]:", err);
      }
    }

    if (!hasTexture) {
      const svgPattern = generateArtisanMosaicSvg(width, height, styles, finishKey, grout, groutBorder);
      mosaicBuffer = await sharp(Buffer.from(svgPattern)).resize(width, height).png().toBuffer();
    }

    // Apply soft feathered edge mask to blend seamlessly into the room photo without harsh rectangular cuts
    const cornerRadius = Math.max(8, Math.min(24, Math.round(Math.min(width, height) * 0.05)));
    const featherSvg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="featherSoft" cx="50%" cy="50%" r="50%">
          <stop offset="78%" stop-color="#FFFFFF" stop-opacity="1" />
          <stop offset="94%" stop-color="#FFFFFF" stop-opacity="0.88" />
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="${width}" height="${height}" rx="${cornerRadius}" fill="url(#featherSoft)" />
    </svg>
    `;
    const featherMaskBuffer = await sharp(Buffer.from(featherSvg)).resize(width, height).png().toBuffer();

    const featheredMosaic = await sharp(mosaicBuffer)
      .ensureAlpha()
      .composite([{ input: featherMaskBuffer, blend: "dest-in" }])
      .png()
      .toBuffer();

    const composited = await sharp(imageBuffer)
      .composite([
        {
          input: featheredMosaic,
          top,
          left,
          blend: "over",
        },
      ])
      .jpeg({ quality: 92 })
      .toBuffer();

    return `data:image/jpeg;base64,${composited.toString("base64")}`;
  } catch (err) {
    console.warn("[COMPOSITOR ERROR]:", err);
    return null;
  }
}

export async function processMosaicGeneration(
  params: GenerateMosaicParams
): Promise<GenerateMosaicResult> {
  const {
    prompt,
    placement,
    finish = "Polished High-Gloss",
    groutColor = "Champagne Gold",
    inputImageBase64
  } = params;

  const isRoomInpainting = Boolean(inputImageBase64 || params.inputImageUrl);
  const detectedGuideline = params.surfaceDetection?.architecturalGuideline
    ? `${params.surfaceDetection.description || ""}. ${params.surfaceDetection.architecturalGuideline}`
    : null;
  const surfaceGuideline = detectedGuideline || SURFACE_DETECTION_GUIDELINES[placement] || `Target and identify the ${placement} architectural feature in the room. Seamlessly inpaint the mosaic tile design into that area while retaining room structure.`;

  const finishDetail = FINISH_ARCHITECTURAL_SPECS[finish] || `${finish} finish`;
  const groutConfig = GROUT_ARCHITECTURAL_SPECS[groutColor] || GROUT_ARCHITECTURAL_SPECS["Champagne Gold"];
  const groutDetail = groutConfig.promptSpec;

  // Strict architectural mosaic prompt engineering:
  // Instruct AI to detect the specific surface and seamlessly inpaint the mosaic tile design into that area while retaining room structure.
  const fullPrompt = isRoomInpainting
    ? `[ARCHITECTURAL INPAINTING & SPACE VISUALIZATION] You are an elite architectural visualization AI. Look at the provided room photo. ${surfaceGuideline} The mosaic tile artwork must be: ${prompt}. Surface Finish Specification: ${finish} (${finishDetail}). Grout Line Specification: ${groutColor} (${groutDetail}). The mosaic must be laid in precise perspective matching the room's surface plane and ambient lighting, made of realistic hand-cut tesserae chips and detailed grout. Photorealistic 8k interior design rendering.`
    : `Ultra-luxurious handcrafted architectural mosaic tile installation, ${placement} placement. Surface finish: ${finish} (${finishDetail}). Grout Accent: ${groutColor} (${groutDetail}). Pure mosaic art made of hand-cut glass, marble, or ceramic tesserae tiles. Motif & artistic details: ${prompt}. Photorealistic 8k architectural rendering, high contrast, pristine artisan tilework detail, zero generic non-mosaic imagery.`;

  let resultImageUrl = "";

  // 1. Strict Photo Mask / Surface Inpainting Pipeline:
  // When user uploads a room photo (with a manual drawn mask OR a detected surface polygon/box),
  // synthesize the bespoke mosaic texture (via Nano Banana 3 -> AI Vector Synthesizer) and composite
  // strictly inside the masked pixels so ZERO changes occur outside the mask or photo bounds!
  if (isRoomInpainting && inputImageBase64) {
    const isSameAsReference = Boolean(
      !params.maskBase64 &&
      params.referenceProductImageUrl &&
      params.inputImageUrl &&
      (params.referenceProductImageUrl === params.inputImageUrl ||
        params.referenceProductImageUrl.includes(params.inputImageUrl) ||
        params.inputImageUrl.includes(params.referenceProductImageUrl))
    );

    if (!isSameAsReference) {
      console.log(`[INPAINTING] Executing strict photo-locked composite (Placement="${placement}", ManualMask=${Boolean(params.maskBase64)})...`);
      const composited = await compositeMosaicOntoRoomPhoto({
        inputImageBase64,
        maskBase64: params.maskBase64,
        placement,
        prompt,
        finish,
        groutColor,
        box_2d: params.surfaceDetection?.box_2d,
        polygon: params.surfaceDetection?.polygon,
        referenceProductImageUrl: params.referenceProductImageUrl,
      });
      if (composited) {
        resultImageUrl = composited;
        console.log("[INPAINTING] Strict photo-locked composite completed successfully.");
      }
    }
  }

  // 2. Direct Nano Banana 3 Image Synthesis (when generating from scratch / without an uploaded room photo)
  if (!resultImageUrl) {
    const nanoDirect = await generateWithNanoBanana3({
      promptText: `You are an elite architectural mosaic specialist. Create an ultra-luxurious, handcrafted architectural mosaic tile installation strictly matching this design prompt and settings: ${fullPrompt}. Must ONLY generate a true mosaic tile design composed of individual hand-cut tesserae chips and visible grout lines.`,
      inputImageBase64,
    });
    if (nanoDirect) {
      resultImageUrl = nanoDirect.dataUrl;
    }
  }

  // 5. From-Scratch Artisan Mosaic Generator: When no photo uploaded, synthesize high-resolution artisan mosaic artwork
  if (!resultImageUrl && !isRoomInpainting) {
    try {
      const sharp = (await import("sharp")).default;
      const styles = await parseDesignPromptWithAI(prompt, placement, params.finderPreferences);

      // Determine canvas aspect ratio & resolution based on requested shape
      let canvasW = 1024;
      let canvasH = 1024;
      const shapeStr = (params.finderPreferences?.shape || "").toLowerCase();
      const pLower = prompt.toLowerCase();

      if (shapeStr.includes("landscape") || pLower.includes("landscape geometric")) {
        canvasW = 1200;
        canvasH = 750;
      } else if (shapeStr.includes("portrait") || pLower.includes("portrait geometric")) {
        canvasW = 750;
        canvasH = 1200;
      }

      const isBlackPalette = styles.primaryColors[0] === "#141416";
      const groutConfig = isBlackPalette
        ? GROUT_ARCHITECTURAL_SPECS["Charcoal Slate"]
        : (GROUT_ARCHITECTURAL_SPECS[groutColor] || GROUT_ARCHITECTURAL_SPECS["Champagne Gold"]);

      const svgArt = generateArtisanMosaicSvg(canvasW, canvasH, styles, finish, groutConfig.hexColor, groutConfig.borderColor);
      const artBuf = await sharp(Buffer.from(svgArt)).jpeg({ quality: 92 }).toBuffer();
      resultImageUrl = `data:image/jpeg;base64,${artBuf.toString("base64")}`;
      console.log(`[MOSAIC PIPELINE] 🎨 Synthesized ${canvasW}x${canvasH} bespoke artisan mosaic render for '${styles.themeName}' (${styles.tileShape})!`);
    } catch (artErr) {
      console.warn("[MOSAIC PIPELINE SYNTHESIS NOTICE]:", artErr);
    }
  }

  // 6. Fallback: If user selected an authentic reference mosaic design, serve that design!
  if (!resultImageUrl && params.referenceProductImageUrl) {
    resultImageUrl = params.referenceProductImageUrl;
    console.log(`[MOSAIC PIPELINE] 🎨 Served selected authentic mosaic design '${params.referenceProductTitle || params.placement}'!`);
  }

  // 7. Fallback: Curated authentic mosaic tile artworks based strictly on the user's prompt & placement
  if (!resultImageUrl) {
    const pLower = prompt.toLowerCase();
    // If prompt is Moroccan Zellige / Terracotta / Indigo in bedroom/floor/backsplash space:
    if (
      (pLower.includes("zellige") || pLower.includes("moroccan") || pLower.includes("terracotta") || pLower.includes("indigo")) &&
      (placement.toLowerCase().includes("floor") || placement === "Backsplash" || isRoomInpainting)
    ) {
      if (placement === "Backsplash") {
        resultImageUrl = "https://mecartworks.com/wp-content/uploads/2019/09/x1.-RIAD-.jpg";
      } else {
        resultImageUrl = "/images/moroccan-zellige-bedroom-render.jpg";
      }
      console.log(`[MOSAIC PIPELINE] 🎨 Served authentic Moroccan Zellige render for '${placement}'!`);
    } else {
      const key = placement in LUXURY_MOSAIC_PRESETS ? placement : "Floor Medallion";
      const presets = LUXURY_MOSAIC_PRESETS[key] || LUXURY_MOSAIC_PRESETS["Floor Medallion"];
      const hash = Math.abs(hashString(prompt + placement + finish + groutColor));
      const selectedIndex = hash % presets.length;
      resultImageUrl = presets[selectedIndex];
      console.log(`[MOSAIC PIPELINE] 🎨 Served prompt-curated authentic mosaic design #${selectedIndex + 1} for '${placement}'`);
    }
  }

  // Calculate material estimate stats
  let estimatedSqFt = 45;
  if (placement === "Floor Medallion") estimatedSqFt = 64;
  if (placement === "Backsplash") estimatedSqFt = 35;
  if (placement === "Accent Wall") estimatedSqFt = 120;
  if (placement === "Pool") estimatedSqFt = 250;
  if (placement === "Entryway") estimatedSqFt = 95;

  const estimatedTileCount = Math.round(estimatedSqFt * 144); // ~144 1x1 inch chips per sq ft
  const pricePerSqFt = 85; // luxury baseline
  const estimatedMaterialCost = Math.round(estimatedSqFt * pricePerSqFt);

  return {
    resultImageUrl,
    estimatedSqFt,
    estimatedTileCount,
    estimatedMaterialCost,
    promptApplied: fullPrompt,
  };
}

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}
