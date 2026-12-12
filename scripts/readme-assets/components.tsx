/** README building blocks, each mirroring a component in the Figma file. */

import type { CSSProperties, ReactNode } from 'react';
import { Logo, Mark, render, Star } from './draw';
import {
  CYAN_INK,
  CYAN_TINT,
  FONT_FAMILY,
  INK,
  INK2,
  IRIS_TINT,
  type JACKET_COLOURS,
  type Kind,
  MINT,
  MINT_TINT,
  R_HERO,
  R_INSET,
  R_PANEL,
  RULE,
  SHAPES,
  SURFACE,
  W
} from './tokens';

// Satori follows CSS here: sizes exclude padding and borders unless told otherwise.
const box = { display: 'flex', boxSizing: 'border-box' } as const;
const root = { ...box, fontFamily: FONT_FAMILY, color: INK } as const;

const SIGNATURE: Kind[] = ['circle', 'triangle', 'pentagon', 'square'];

export function signature() {
  return render(
    <div style={{ ...root, gap: 4 }}>
      {SIGNATURE.map((kind) => (
        <Mark key={kind} kind={kind} size={12} />
      ))}
    </div>,
    { width: 60, height: 12 }
  );
}

/** Figma "LinkButton": Primary is ink, Tonal is surface. Tonal gets a rule border and
 * Primary a faint one so the pills still read on the README background. */
export function linkButton(
  label: string,
  icon: string,
  primary: boolean,
  onInk = false
) {
  const fill = primary ? INK : SURFACE;
  const stroke = primary ? (onInk ? INK2 : INK) : RULE;
  const fg = primary ? SURFACE : INK;
  return render(
    <div
      style={{
        ...root,
        height: 32,
        alignItems: 'center',
        gap: 7,
        padding: '0 15px',
        border: `1px solid ${stroke}`,
        borderRadius: 16,
        background: fill,
        color: fg,
        fontSize: primary ? 14 : 12,
        fontWeight: 700
      }}
    >
      <Logo name={icon} size={14} fg={primary ? fg : undefined} />
      {label}
    </div>,
    { height: 32 }
  );
}

/** Figma "FooterLink": icon 13 + Figtree Bold 13, padding 10/6, no fill. */
export function footerLink(label: string, icon: string, onInk = false) {
  const fg = onInk ? SURFACE : INK;
  return render(
    <div
      style={{
        ...root,
        height: 33,
        alignItems: 'center',
        gap: 6,
        padding: '0 10px',
        color: fg,
        fontSize: 13,
        fontWeight: 700
      }}
    >
      <Logo name={icon} size={13} fg={onInk ? fg : undefined} />
      {label}
    </div>,
    { height: 33 }
  );
}

function Chip({
  background,
  gap,
  children
}: {
  background: string;
  gap: number;
  children: ReactNode;
}) {
  return (
    <div
      style={{
        ...root,
        height: 25,
        alignItems: 'center',
        gap,
        padding: '0 10px 0 8px',
        borderRadius: 12.5,
        background,
        fontSize: 13,
        fontWeight: 700
      }}
    >
      {children}
    </div>
  );
}

/** Figma "AwardChip": cyan tint pill, trophy 13, Bold 13. */
export function awardChip(label: string) {
  return render(
    <Chip background={CYAN_TINT} gap={6}>
      <Logo name="icon-trophy" size={13} />
      {label}
    </Chip>,
    { height: 25 }
  );
}

/** Figma "StarChip": iris tint pill with the star count (built from the API, never by hand). */
export function starChip(count: number) {
  return render(
    <Chip background={IRIS_TINT} gap={5}>
      <div style={{ ...box, width: 13, justifyContent: 'center' }}>
        <Star r={6.2} />
      </div>
      {`${count.toLocaleString('en-US')} Stars`}
    </Chip>,
    { height: 25 }
  );
}

function StatPill({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <div
      style={{
        ...box,
        height: 30,
        alignItems: 'center',
        gap: 6,
        padding: '0 14px 0 12px',
        borderRadius: 15,
        background: SURFACE,
        fontSize: 13,
        fontWeight: 700
      }}
    >
      <div style={{ ...box, width: 14, justifyContent: 'center' }}>{icon}</div>
      {label}
    </div>
  );
}

/** Figma "Hero", scaled to the README column: iris tint, name in Figtree Black, avatar at right. */
export async function hero({
  name,
  role,
  intro,
  stars,
  repos,
  avatar
}: {
  name: string;
  role: string;
  intro: string;
  stars: number;
  repos: number;
  avatar: string;
}) {
  const png = Buffer.from(await Bun.file(avatar).arrayBuffer());
  return render(
    <div
      style={{
        ...root,
        width: W,
        height: 272,
        alignItems: 'center',
        gap: 48,
        padding: 40,
        borderRadius: R_HERO,
        background: IRIS_TINT
      }}
    >
      <div style={{ ...box, flex: 1, flexDirection: 'column' }}>
        <div
          style={{
            marginLeft: -4,
            fontSize: 100,
            fontWeight: 900,
            lineHeight: 0.85
          }}
        >
          {name}
        </div>
        <div
          style={{
            marginTop: 10,
            fontSize: 20,
            fontWeight: 500,
            lineHeight: 1.3
          }}
        >
          {role}
        </div>
        <div style={{ marginTop: 12, fontSize: 14, lineHeight: 1.75 }}>
          {intro}
        </div>
        {/* Surface pills so the stats read on the tinted hero. */}
        <div style={{ ...box, marginTop: 18, gap: 8 }}>
          <StatPill
            icon={<Star r={6.5} />}
            label={`${stars.toLocaleString('en-US')} stars`}
          />
          <StatPill
            icon={<Logo name="icon-globe" size={14} />}
            label={`${repos} public repos`}
          />
        </div>
      </div>
      <img
        src={`data:image/png;base64,${png.toString('base64')}`}
        width={200}
        height={200}
        style={{ borderRadius: 100 }}
      />
    </div>,
    { width: W, height: 272 }
  );
}

/** Figma "SectionBand" without its description line: section tint, big tilted mark at the top right, title. */
export function band(title: string, kind: Kind) {
  return render(
    <div
      style={{
        ...root,
        position: 'relative',
        width: W,
        padding: 28,
        borderRadius: R_PANEL,
        overflow: 'hidden',
        background: SHAPES[kind].tint
      }}
    >
      <Mark
        kind={kind}
        size={200}
        style={{
          position: 'absolute',
          left: W - 203,
          top: -10,
          transform: 'rotate(16deg)'
        }}
      />
      <div
        style={{
          marginLeft: -2,
          fontSize: 40,
          fontWeight: 700,
          lineHeight: 1.05
        }}
      >
        {title}
      </div>
    </div>,
    { width: W }
  );
}

/** Figma "Panel" (Mobile layout): a tinted entrance card with a preview and a small mark
 * tucked into the bottom-right corner. Panels in a row share a height, so render once
 * without `height` to measure, then again at the tallest; the preview sits on the bottom edge. */
export function panel(
  title: string,
  desc: string,
  kind: Kind,
  preview: ReactNode,
  width: number,
  height?: number
) {
  return render(
    <div
      style={{
        ...root,
        position: 'relative',
        flexDirection: 'column',
        width,
        height,
        padding: '20px 20px 22px',
        borderRadius: R_PANEL,
        overflow: 'hidden',
        background: SHAPES[kind].tint
      }}
    >
      <Mark
        kind={kind}
        size={110}
        style={{ position: 'absolute', right: -30.8, bottom: -41.8 }}
      />
      <div
        style={{
          marginLeft: -1,
          fontSize: 32,
          fontWeight: 700,
          lineHeight: 1.25
        }}
      >
        {title}
      </div>
      <div
        style={{
          marginTop: 12,
          marginRight: 48,
          fontSize: 14,
          lineHeight: 1.75
        }}
      >
        {desc}
      </div>
      <div style={{ ...box, flex: 1, minHeight: 12 }} />
      {/* Positioned so it paints over the mark, which is positioned too. */}
      <div style={{ ...box, position: 'relative', flexDirection: 'column' }}>
        {preview}
      </div>
      {/* "Go" affordance: the whole image is the link in the README. */}
      <div
        style={{
          ...box,
          position: 'absolute',
          top: 20,
          right: 20,
          width: 40,
          height: 40,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 20,
          background: SURFACE
        }}
      >
        <Logo name="icon-arrow-right" size={18} />
      </div>
    </div>,
    height ? { width, height } : { width }
  );
}

const inset: CSSProperties = {
  ...box,
  borderRadius: R_INSET,
  background: SURFACE
};

/** Surface inset listing the latest entries: date in cyan ink, title in bold. */
export function HistoryPreview({ entries }: { entries: [string, string][] }) {
  return (
    <div
      style={{
        ...inset,
        flexDirection: 'column',
        gap: 6,
        padding: '12px 14px',
        fontSize: 13,
        fontWeight: 700,
        lineHeight: 1.6
      }}
    >
      {entries.map(([date, title]) => (
        <div key={date} style={{ ...box, gap: 12 }}>
          <div style={{ width: 46, color: CYAN_INK }}>{date}</div>
          <div>{title}</div>
        </div>
      ))}
    </div>
  );
}

/** Surface inset with the post's jacket (cropped like the site) and its caption. */
export function BlogPreview({
  title,
  date,
  colour
}: {
  title: string;
  date: string;
  colour: (typeof JACKET_COLOURS)[number];
}) {
  return (
    <div
      style={{
        ...inset,
        alignItems: 'center',
        gap: 12,
        padding: '8px 12px 8px 8px'
      }}
    >
      <div style={{ ...box, borderRadius: 10, overflow: 'hidden' }}>
        {/* The site shows the left-middle part of the 300x100 jacket at 0.912 scale. */}
        <Logo
          name={`jacket-${colour}`}
          size={[112, 76]}
          viewBox="19.7 8.8 122.8 83.3"
        />
      </div>
      <div style={{ ...box, flex: 1, flexDirection: 'column', gap: 2 }}>
        <div
          style={{
            fontSize: 13,
            fontWeight: 700,
            lineHeight: 1.4,
            color: INK2
          }}
        >
          {date}
        </div>
        <div
          style={{
            display: 'block',
            lineClamp: 3,
            fontSize: 14,
            fontWeight: 700,
            lineHeight: 1.25
          }}
        >
          {title}
        </div>
      </div>
    </div>
  );
}

function LevelDots({ level }: { level: number }) {
  return (
    <div style={{ ...box, gap: 4 }}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            width: 12,
            height: 12,
            borderRadius: 3,
            background: i < level ? MINT : RULE
          }}
        />
      ))}
    </div>
  );
}

/** One proficiency row of the Skills page: mint side panel + wrapped SkillChips. */
export function skillsRow(
  level: number,
  title: string,
  desc: string,
  chips: [label: string, icon: string][]
) {
  return render(
    <div
      style={{
        ...root,
        width: W,
        border: `1px solid ${RULE}`,
        borderRadius: R_PANEL,
        overflow: 'hidden',
        background: SURFACE
      }}
    >
      <div
        style={{
          ...box,
          flexDirection: 'column',
          width: 225,
          padding: '19px 20px 19px 19px',
          background: MINT_TINT
        }}
      >
        <LevelDots level={level} />
        <div
          style={{
            marginTop: 10,
            fontSize: 18,
            fontWeight: 700,
            lineHeight: 1.25
          }}
        >
          {title}
        </div>
        <div
          style={{ marginTop: 8, fontSize: 13, lineHeight: 1.6, color: INK2 }}
        >
          {desc}
        </div>
      </div>
      <div
        style={{
          ...box,
          flex: 1,
          flexWrap: 'wrap',
          alignContent: 'flex-start',
          gap: 8,
          padding: '19px 20px'
        }}
      >
        {chips.map(([label, icon]) => (
          <div
            key={label}
            style={{
              ...box,
              height: 36,
              alignItems: 'center',
              gap: 8,
              padding: '0 13px 0 9px',
              border: `1px solid ${RULE}`,
              borderRadius: 18,
              background: SURFACE,
              fontSize: 14,
              fontWeight: 700
            }}
          >
            {/* The Orca logo is drawn white for dark backgrounds. */}
            <Logo
              name={icon}
              size={18}
              recolor={icon === 'orca' ? { '#ffffff': INK } : undefined}
            />
            {label}
          </div>
        ))}
      </div>
    </div>,
    { width: W }
  );
}
