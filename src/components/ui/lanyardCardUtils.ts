import { type TeamMember } from '../../data/teamData';

export const SDC_LOGO_URL = '/images/logo.png';

export function hexToRgba(hex: string, alpha: number = 1): string {
  if (!hex) return `rgba(17,14,27,${alpha})`;
  let h = hex.replace('#', '');
  if (h.length === 3) {
    h = h
      .split('')
      .map((c) => c + c)
      .join('');
  }
  const int = parseInt(h.slice(0, 6), 16) || 0;
  const r = (int >> 16) & 255;
  const g = (int >> 8) & 255;
  const b = int & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export const DIVISION_COLORS: Record<string, { bg: string; text: string; accent: string }> = {
  'Staff Advisors': { bg: '#7020B0', text: '#FFFFFF', accent: '#B4ECFF' },
  'Chief Architects': { bg: '#110E1B', text: '#FFFFFF', accent: '#D808C8' },
  'Executive Directors': { bg: '#583DF6', text: '#FFFFFF', accent: '#B4ECFF' },
  'Associate Directors': { bg: '#3D26C9', text: '#FFFFFF', accent: '#DFD0FF' },
  Treasurers: { bg: '#18A0E0', text: '#FFFFFF', accent: '#DFD0FF' },
  'External Affairs Lead': { bg: '#D808C8', text: '#FFFFFF', accent: '#FAD2F6' },
  'Heads of Technical Management': { bg: '#161326', text: '#B4ECFF', accent: '#18A0E0' },
  'Technical Consultants': { bg: '#261E4A', text: '#DFD0FF', accent: '#583DF6' },
  'Head of Public Relations': { bg: '#D808C8', text: '#FFFFFF', accent: '#DFD0FF' },
  'The Public Relations Team': { bg: '#9E0592', text: '#FFFFFF', accent: '#FAD2F6' },
  'Head of Design': { bg: '#7020B0', text: '#FFFFFF', accent: '#FAD2F6' },
  Designers: { bg: '#531587', text: '#FFFFFF', accent: '#B4ECFF' },
  'Head of Program Management': { bg: '#18A0E0', text: '#FFFFFF', accent: '#B4ECFF' },
  'The Program Managers': { bg: '#0E7BB0', text: '#FFFFFF', accent: '#DFD0FF' },
};

const DEFAULT_COLORS = { bg: '#583DF6', text: '#FFFFFF', accent: '#D808C8' };

export function getDivisionColors(div: string) {
  return DIVISION_COLORS[div] || DEFAULT_COLORS;
}

export const STRAP_COLORS: Record<string, string> = {
  'Staff Advisors': '#7020B0',
  'Chief Architects': '#110E1B',
  'Executive Directors': '#583DF6',
  'Associate Directors': '#3D26C9',
  Treasurers: '#18A0E0',
  'External Affairs Lead': '#D808C8',
  'Heads of Technical Management': '#161326',
  'Technical Consultants': '#261E4A',
  'Head of Public Relations': '#D808C8',
  'The Public Relations Team': '#9E0592',
  'Head of Design': '#7020B0',
  Designers: '#531587',
  'Head of Program Management': '#18A0E0',
  'The Program Managers': '#0E7BB0',
};

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function drawMemberCard(
  canvas: HTMLCanvasElement,
  member: TeamMember,
  avatarImg: HTMLImageElement | null,
  logoImg: HTMLImageElement | null,
  side: 'front' | 'back'
): string {
  const W = 400;
  const H = 560;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  const colors = getDivisionColors(member.division);

  ctx.fillStyle = '#F5F4F8';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = colors.bg;
  ctx.fillRect(0, 0, W, 10);

  if (side === 'front') {
    const photoH = 415;
    if (avatarImg) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, photoH);
      ctx.clip();
      const scale = Math.max(W / avatarImg.width, photoH / avatarImg.height);
      const sw = avatarImg.width * scale;
      const sh = avatarImg.height * scale;
      ctx.drawImage(avatarImg, (W - sw) / 2, (photoH - sh) / 2 - sh * 0.05, sw, sh);
      ctx.restore();

      const grad = ctx.createLinearGradient(0, photoH - 84, 0, photoH);
      grad.addColorStop(0, 'rgba(245,244,248,0)');
      grad.addColorStop(1, '#F5F4F8');
      ctx.fillStyle = grad;
      ctx.fillRect(0, photoH - 84, W, 84);
    } else {
      ctx.fillStyle = '#EAE8F2';
      ctx.fillRect(0, 0, W, photoH);
    }

    // Keep top pills clear of the centered lanyard punch-hole slot
    if (logoImg) ctx.drawImage(logoImg, 20, 21, 30, 30);
    ctx.fillStyle = 'rgba(245, 244, 248, 0.92)';
    roundRect(ctx, 56, 21, 90, 30, 15);
    ctx.fill();
    ctx.fillStyle = '#110E1B';
    ctx.font = 'bold 10.5px monospace';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.fillText('SDC CIT', 101, 36);

    ctx.fillStyle = 'rgba(245, 244, 248, 0.92)';
    roundRect(ctx, 294, 21, 86, 30, 15);
    ctx.fill();
    ctx.fillStyle = '#635E73';
    ctx.font = 'bold 10px monospace';
    ctx.fillText('2025–2026', 337, 36);
    ctx.textAlign = 'left';

    ctx.fillStyle = colors.bg;
    const badgeText = member.division.toUpperCase();
    ctx.font = 'bold 10.5px monospace';
    const badgeW = ctx.measureText(badgeText).width + 24;
    roundRect(ctx, 20, photoH - 30, badgeW, 24, 12);
    ctx.fill();
    ctx.fillStyle = colors.text;
    ctx.textBaseline = 'middle';
    ctx.fillText(badgeText, 32, photoH - 18);

    ctx.fillStyle = '#110E1B';
    ctx.font = 'bold 24px sans-serif';
    ctx.textBaseline = 'top';
    ctx.fillText(member.name, 22, photoH + 10);
    ctx.fillStyle = '#583DF6';
    ctx.font = '600 14px sans-serif';
    ctx.fillText(member.role, 22, photoH + 42);
    ctx.fillStyle = '#635E73';
    ctx.font = '12px sans-serif';
    ctx.fillText(member.program, 22, photoH + 63);
    ctx.fillStyle = '#94A3B8';
    ctx.font = '10px monospace';
    ctx.textAlign = 'right';
    ctx.fillText(member.id.toUpperCase(), W - 22, photoH + 65);
    ctx.textAlign = 'left';

    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, H - 32, W, 32);
    ctx.fillStyle = colors.text;
    ctx.font = 'bold 10px monospace';
    ctx.textBaseline = 'middle';
    ctx.fillText('SDC CIT OFFICIAL BUILDER', 22, H - 16);
    ctx.fillStyle = colors.accent;
    ctx.beginPath();
    ctx.arc(W - 22, H - 16, 4.5, 0, Math.PI * 2);
    ctx.fill();
  } else {
    if (logoImg) ctx.drawImage(logoImg, W / 2 - 42, 64, 84, 84);
    ctx.fillStyle = '#110E1B';
    ctx.font = 'bold 17px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('Student Developers Cell', W / 2, 168);
    ctx.fillStyle = '#635E73';
    ctx.font = '12px sans-serif';
    ctx.fillText('Coimbatore Institute of Technology', W / 2, 194);
    ctx.strokeStyle = 'rgba(17,14,27,0.12)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(72, 228);
    ctx.lineTo(W - 72, 228);
    ctx.stroke();

    ctx.fillStyle = '#583DF6';
    ctx.font = 'bold 13px monospace';
    ctx.fillText(member.id.toUpperCase(), W / 2, 258);
    ctx.fillStyle = '#110E1B';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(member.name, W / 2, 294);
    ctx.fillStyle = '#635E73';
    ctx.font = '13px sans-serif';
    ctx.fillText(member.role, W / 2, 328);
    ctx.font = '11px monospace';
    ctx.fillText(member.division.toUpperCase(), W / 2, 362);

    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, H - 44, W, 44);
    ctx.fillStyle = colors.text;
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('COIMBATORE INSTITUTE OF TECHNOLOGY', W / 2, H - 22);
  }

  return canvas.toDataURL('image/png');
}

export function loadMemberCardTextures(member: TeamMember): Promise<{ front: string; back: string }> {
  const canvas = document.createElement('canvas');

  const avatarP = member.avatar
    ? new Promise<HTMLImageElement | null>((res) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => res(img);
        img.onerror = () => {
          const fallback = new Image();
          fallback.onload = () => res(fallback);
          fallback.onerror = () => res(null);
          fallback.src = member.avatar;
        };
        img.src = member.avatar;
      })
    : Promise.resolve(null);

  const logoP = new Promise<HTMLImageElement | null>((res) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => res(img);
    img.onerror = () => res(null);
    img.src = SDC_LOGO_URL;
  });

  return Promise.all([avatarP, logoP]).then(([av, lo]) => {
    try {
      return {
        front: drawMemberCard(canvas, member, av, lo, 'front'),
        back: drawMemberCard(canvas, member, av, lo, 'back'),
      };
    } catch {
      return {
        front: drawMemberCard(canvas, member, null, lo, 'front'),
        back: drawMemberCard(canvas, member, null, lo, 'back'),
      };
    }
  });
}

export function filterInstagramLinkedIn(socials: TeamMember['socials']) {
  return socials.filter((s) => {
    const l = s.label.toLowerCase();
    return l.includes('linkedin') || l.includes('instagram');
  });
}
