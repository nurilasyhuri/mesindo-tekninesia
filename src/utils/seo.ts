/**
 * SEO helper functions enforcing owner invariants (measured by rendered HTML length):
 * - Title: 55-70 chars, separator " - ", includes brand "MESINDO TEKNISIA"
 * - Description: 120-155 chars, ends with "."
 */

function htmlLength(str: string): number {
  let len = 0;
  for (const ch of str) {
    if (ch === '&') len += 5; // &amp; or &#38;
    else if (ch === '"') len += 6; // &quot;
    else if (ch === '<' || ch === '>') len += 4; // &lt; / &gt;
    else len += 1;
  }
  return len;
}

function cleanTrailingFragment(str: string): string {
  let s = str.trim();
  const lastOpen = s.lastIndexOf('(');
  const lastClose = s.lastIndexOf(')');
  if (lastOpen > lastClose) {
    s = s.slice(0, lastOpen).trim();
  }
  let prev = '';
  while (s !== prev) {
    prev = s;
    s = s.replace(/[\s,;:–—-]+$/g, '').replace(/\s+&$/g, '').trim();
    s = s.replace(/\s+(dan|di|ke|dari|untuk|dengan|serta|atau|yang)$/i, '').trim();
  }
  return s;
}

function trimToHtmlLength(str: string, maxHtmlLen: number, minHtmlLen = 20): string {
  if (htmlLength(str) <= maxHtmlLen) return str;

  let acc = 0;
  let cutIdx = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    const chLen = ch === '&' ? 5 : ch === '"' ? 6 : ch === '<' || ch === '>' ? 4 : 1;
    if (acc + chLen > maxHtmlLen) break;
    acc += chLen;
    cutIdx = i + 1;
  }

  let sliced = str.slice(0, cutIdx);
  const lastSpace = sliced.lastIndexOf(' ');
  if (lastSpace > 0 && htmlLength(sliced.slice(0, lastSpace)) >= minHtmlLen) {
    sliced = sliced.slice(0, lastSpace);
  }
  const cleaned = cleanTrailingFragment(sliced);
  return htmlLength(cleaned) >= minHtmlLen ? cleaned : sliced.trim();
}

export function formatTitle(title: string, defaultPadding = 'Industri'): string {
  const brand = 'MESINDO TEKNISIA';
  const brandSuffix = ` - ${brand}`;
  let cleanTitle = title.replace(/[|—]/g, '-').replace(/\s+/g, ' ').trim();

  // If brand is already present (e.g. homepage prefix) and length is compliant, keep as-is
  if (/mesindo teknisia/i.test(cleanTitle)) {
    // Remove any duplicate trailing brand suffixes first
    const stripped = cleanTitle.replace(/(\s*-\s*mesindo teknisia)+$/i, '').trim();
    if (/^mesindo teknisia\b/i.test(stripped)) {
      if (htmlLength(stripped) >= 55 && htmlLength(stripped) <= 70) {
        return stripped;
      }
      return trimToHtmlLength(stripped, 70, 55);
    }
    const normalized = `${stripped}${brandSuffix}`;
    if (htmlLength(normalized) >= 55 && htmlLength(normalized) <= 70) {
      return normalized;
    }
    cleanTitle = stripped;
  }

  const maxBaseHtml = 70 - htmlLength(brandSuffix);
  let base = cleanTitle;

  if (htmlLength(base) > maxBaseHtml) {
    base = base.replace(/\s+&\s+/g, ' dan ');
  }
  if (htmlLength(base) > maxBaseHtml) {
    // If title has a subtitle after ":", prefer the primary clause when it fits cleanly
    const colonIdx = base.indexOf(':');
    if (colonIdx > 25 && htmlLength(base.slice(0, colonIdx).trim()) <= maxBaseHtml) {
      base = base.slice(0, colonIdx).trim();
    } else {
      base = trimToHtmlLength(base, maxBaseHtml, 25);
    }
  }

  let candidate = `${base}${brandSuffix}`;

  const paddings = [
    defaultPadding,
    'Workshop Industri',
    'Standar ISO',
    'Engineering Industri',
    'Layanan Workshop',
    'Rekayasa Mesin Industri',
  ];

  if (htmlLength(candidate) < 55) {
    for (const pad of paddings) {
      const padded = `${base} ${pad}`.trim();
      const next = `${padded}${brandSuffix}`;
      if (htmlLength(next) >= 55 && htmlLength(next) <= 70) {
        candidate = next;
        break;
      }
    }
  }

  if (htmlLength(candidate) < 55) {
    const padded = `${base} Layanan Workshop Engineering Industri`;
    candidate = `${trimToHtmlLength(padded, maxBaseHtml, 36)}${brandSuffix}`;
  }
  if (htmlLength(candidate) > 70) {
    candidate = `${trimToHtmlLength(base, maxBaseHtml, 36)}${brandSuffix}`;
  }

  return candidate;
}

export function formatDescription(
  desc: string,
  defaultSuffix = 'Konsultasi teknis dan penawaran resmi workshop.'
): string {
  let clean = desc.replace(/\s+/g, ' ').trim();
  if (!clean.endsWith('.')) {
    clean += '.';
  }

  if (htmlLength(clean) > 155) {
    clean = clean.replace(/\s+&\s+/g, ' dan ');
  }

  if (htmlLength(clean) < 120) {
    const withoutDot = clean.replace(/\.+$/, '').trim();
    clean = `${withoutDot}. ${defaultSuffix}`;
  }

  if (htmlLength(clean) > 155) {
    const body = trimToHtmlLength(clean, 154, 80);
    const lastPeriod = body.lastIndexOf('.');
    if (lastPeriod >= 0 && htmlLength(body.slice(0, lastPeriod + 1)) >= 120) {
      clean = body.slice(0, lastPeriod + 1).trim();
    } else {
      const cleanedBody = cleanTrailingFragment(body.replace(/\.+$/, ''));
      if (htmlLength(cleanedBody) + 1 >= 120 && htmlLength(cleanedBody) + 1 <= 155) {
        clean = `${cleanedBody}.`;
      } else if (htmlLength(cleanedBody) + 1 < 120) {
        const shortSuffixes = [
          defaultSuffix,
          'Standar teknis presisi ISO dan IEEE.',
          'Layanan engineering workshop resmi.',
          'Standar teknis ISO/IEEE.',
        ];
        let matched = '';
        for (const sfx of shortSuffixes) {
          const candidate = `${cleanedBody}. ${sfx}`;
          if (htmlLength(candidate) >= 120 && htmlLength(candidate) <= 155) {
            matched = candidate;
            break;
          }
        }
        if (matched) {
          clean = matched;
        } else {
          const extra = `${cleanedBody}. ${defaultSuffix}`;
          const fitted = cleanTrailingFragment(trimToHtmlLength(extra, 154, 119).replace(/\.+$/, ''));
          clean = `${fitted}.`;
        }
      } else {
        clean = `${trimToHtmlLength(cleanedBody, 154, 119)}.`;
      }
    }
  }

  return clean;
}
