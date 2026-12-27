/* La pantalla del celular: una app de ejemplo dibujada en un canvas.
   La usan tanto el celular 3D (como textura) como el plano de respaldo. */
import { BIZ } from './data.js';

export const W = 390, H = 844, K = 2;
const INK = '#17153B', GREY = '#5F6078', LINE = '#E3E5EF';
const FONT = "'Mona Sans', system-ui, sans-serif";
const T = {
  es: { hi: 'Reserva tu turno', what: '¿Qué necesitas?', when: '¿A qué hora?', book: 'Reservar', booked: 'Reservado', days: ['Hoy', 'Mañana', 'Vie'],
    menu: 'Haz tu pedido', add: 'Toca + para agregar', send: 'Enviar pedido', sent: 'Pedido enviado', yours: 'Tu pedido',
    pts: 'Tu tarjeta', visits: n => n >= 8 ? '¡Completaste la tarjeta!' : n === 7 ? 'Te falta 1 visita' : `Te faltan ${8 - n} visitas`, prize: 'Tu premio', stamp: 'Sumar visita', redeem: 'Usar premio',
    num: 'Esta semana', sales: 'Ventas', top: 'Lo más vendido', wd: ['L', 'M', 'M', 'J', 'V', 'S', 'D'], wdf: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'], share: 'Ver el reporte', shared: 'Reporte listo',
    n: { book: 'Nueva reserva', order: 'Nuevo pedido', loyal: 'Un cliente volvió', numbers: 'Tu reporte semanal' }, loyalMsg: n => `Ya suma ${n} de 8 visitas`, repMsg: d => `Tu mejor día: ${d}` },
  en: { hi: 'Book your spot', what: 'What do you need?', when: 'What time?', book: 'Book', booked: 'Booked', days: ['Today', 'Tomorrow', 'Fri'],
    menu: 'Place your order', add: 'Tap + to add', send: 'Send order', sent: 'Order sent', yours: 'Your order',
    pts: 'Your card', visits: n => n >= 8 ? 'Your card is full!' : n === 7 ? '1 visit to go' : `${8 - n} visits to go`, prize: 'Your reward', stamp: 'Add a visit', redeem: 'Use reward',
    num: 'This week', sales: 'Sales', top: 'Best sellers', wd: ['M', 'T', 'W', 'T', 'F', 'S', 'S'], wdf: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], share: 'See the report', shared: 'Report ready',
    n: { book: 'New booking', order: 'New order', loyal: 'A customer came back', numbers: 'Your weekly report' }, loyalMsg: n => `${n} of 8 visits so far`, repMsg: d => `Your best day: ${d}` },
};
const HOURS = ['10:00', '10:30', '11:30', '12:00', '15:00', '16:30'], TAKEN = 3;
const WEEK = [.42, .5, .38, .66, .88, 1, .3];

export function createScreen() {
  const canvas = document.createElement('canvas');
  canvas.width = W * K; canvas.height = H * K;
  const c = canvas.getContext('2d');
  const s = { biz: 'barber', need: 'book', lang: 'es', name: '' };
  let ui, hits = [], born = 0, instant = false;
  const listeners = { change: [], notify: [] };
  const emit = (k, v) => listeners[k].forEach(f => f(v));
  const reset = () => { ui = { item: 0, hour: 1, day: 0, qty: [1, 0, 0], stamps: 5, bar: 5, done: false }; };
  reset();

  const box = (x, y, w, h, r, fill, stroke) => {
    c.beginPath(); c.roundRect(x, y, w, h, r);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = 2; c.stroke(); }
  };
  const text = (t, x, y, size, weight = 500, color = INK, align = 'left', max) => {
    c.font = `${weight} ${size}px ${FONT}`; c.fillStyle = color; c.textAlign = align; c.textBaseline = 'alphabetic';
    if (max) while (size > 12 && c.measureText(t).width > max) { size -= 1; c.font = `${weight} ${size}px ${FONT}`; }
    c.fillText(t, x, y);
  };
  const check = (x, y, r, color) => {
    c.strokeStyle = color; c.lineWidth = r * .28; c.lineCap = c.lineJoin = 'round';
    c.beginPath(); c.moveTo(x - r * .45, y + r * .02); c.lineTo(x - r * .1, y + r * .36); c.lineTo(x + r * .48, y - r * .34); c.stroke();
  };
  const hit = (x, y, w, h, fn) => hits.push({ x, y, w, h, fn });

  function draw(now = performance.now()) {
    const b = BIZ[s.biz], L = b[s.lang], t = T[s.lang], money = n => '$' + n.toLocaleString('en-US');
    const age = instant ? 9e9 : now - born;
    let order = 0;
    // cada bloque entra un poco después que el anterior
    const block = fn => {
      const p = Math.min(1, Math.max(0, (age - order++ * 75) / 420)), e = 1 - Math.pow(1 - p, 4);
      if (p <= 0) return;
      c.save(); c.globalAlpha = Math.min(1, p * 2); c.translate(0, (1 - e) * 46); fn(); c.restore();
    };
    hits = [];
    c.setTransform(K, 0, 0, K, 0, 0);
    c.fillStyle = '#fff'; c.fillRect(0, 0, W, H);

    // cabecera con el nombre del negocio
    c.fillStyle = b.bg; c.fillRect(0, 0, W, 214);
    const d = new Date();
    text(`${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`, 40, 42, 16, 700, b.ink);
    box(W / 2 - 52, 20, 104, 30, 15, INK);
    box(326, 30, 25, 13, 4, null, b.ink); box(329, 33, 16, 7, 1.5, b.ink);
    const name = s.name || L.name;
    block(() => {
      box(28, 78, 48, 48, 14, b.ink);
      text(name.trim()[0].toUpperCase(), 52, 111, 27, 800, b.bg, 'center');
      text(name, 90, 110, 22, 700, b.ink, 'left', 270);
      text({ book: t.hi, order: t.menu, loyal: t.pts, numbers: t.num }[s.need], 28, 180, 33, 800, b.ink, 'left', 334);
    });

    let cta;
    if (s.need === 'book') {
      block(() => text(t.what, 28, 256, 18, 700));
      (L.book || L.items.map(i => i[0])).forEach((n, i) => block(() => {
        const y = 272 + i * 66, on = ui.item === i;
        box(28, y, 334, 56, 14, on ? b.soft : '#fff', on ? b.bg : LINE);
        text(n, 46, y + 35, 18, 600, INK, 'left', 220);
        if (!L.book) text(money(L.items[i][1]), 344, y + 35, 18, 700, INK, 'right');
        hit(28, y, 334, 56, () => { ui.item = i; ui.done = false; });
      }));
      block(() => {
        t.days.forEach((n, i) => { const x = 28 + i * 113, on = ui.day === i; box(x, 490, 107, 42, 21, on ? INK : '#fff', on ? INK : LINE); text(n, x + 53, 517, 16, 600, on ? '#fff' : INK, 'center'); hit(x, 488, 107, 46, () => { ui.day = i; ui.done = false; }); });
      });
      block(() => text(t.when, 28, 568, 18, 700));
      HOURS.forEach((h, i) => block(() => {
        const x = 28 + (i % 3) * 113, y = 584 + Math.floor(i / 3) * 60, on = ui.hour === i, no = i === TAKEN;
        box(x, y, 107, 50, 12, on ? b.bg : no ? '#EEF0F7' : '#fff', on ? b.bg : no ? '#EEF0F7' : LINE);
        text(h, x + 53, y + 32, 18, 600, on ? b.ink : no ? '#9395A8' : INK, 'center');
        if (no) { c.fillStyle = '#9395A8'; c.fillRect(x + 28, y + 25, 50, 2); }
        else hit(x, y, 107, 54, () => { ui.hour = i; ui.done = false; });
      }));
      cta = ui.done ? t.booked : `${t.book} ${HOURS[ui.hour]}`;
    }
    if (s.need === 'order') {
      block(() => text(t.add, 28, 256, 17, 500, GREY));
      L.items.forEach(([n, p], i) => block(() => {
        const y = 274 + i * 100;
        box(28, y, 334, 88, 18, b.soft);
        text(n, 46, y + 38, 19, 700, INK, 'left', 178); text(money(p), 46, y + 64, 17, 500, GREY);
        const q = ui.qty[i];
        if (q) { box(236, y + 24, 40, 40, 20, '#fff'); c.fillStyle = INK; c.fillRect(248, y + 42.5, 16, 3); text(String(q), 296, y + 51, 20, 700, INK, 'center'); hit(228, y + 14, 54, 60, () => { ui.qty[i]--; ui.done = false; }); }
        box(308, y + 24, 40, 40, 20, b.bg); c.fillStyle = b.ink; c.fillRect(320, y + 42.5, 16, 3); c.fillRect(326.5, y + 36, 3, 16);
        hit(302, y + 12, 60, 64, () => { ui.qty[i] = Math.min(9, q + 1); ui.done = false; });
      }));
      block(() => {
        const n = ui.qty.reduce((a, q) => a + q, 0), total = L.items.reduce((a, it, i) => a + it[1] * ui.qty[i], 0);
        c.fillStyle = LINE; c.fillRect(28, 610, 334, 2);
        text(`${t.yours} (${n})`, 28, 662, 18, 600); text(money(total), 362, 668, 34, 800, INK, 'right');
      });
      cta = ui.done ? t.sent : t.send;
    }
    if (s.need === 'loyal') {
      block(() => {
        box(28, 242, 334, 296, 24, b.soft);
        for (let i = 0; i < 8; i++) {
          const x = 76 + (i % 4) * 80, y = 306 + Math.floor(i / 4) * 86, on = i < ui.stamps;
          c.beginPath(); c.arc(x, y, 31, 0, 7); c.fillStyle = on ? b.bg : '#fff'; c.fill();
          if (on) check(x, y, 28, b.ink); else text(String(i + 1), x, y + 7, 20, 600, '#7C7E94', 'center');
        }
        text(t.visits(ui.stamps), W / 2, 500, 21, 700, INK, 'center');
      });
      block(() => {
        const on = ui.stamps >= 8;
        box(28, 558, 334, 108, 24, on ? INK : '#fff', on ? INK : LINE);
        text(t.prize, 52, 600, 17, 500, on ? '#fff' : GREY); text(L.prize, 52, 636, 26, 800, on ? '#fff' : INK, 'left', 286);
      });
      cta = ui.stamps >= 8 ? t.redeem : t.stamp;
    }
    if (s.need === 'numbers') {
      const unit = L.items[1][1] * 14, val = i => Math.round(unit * WEEK[i]), sum = WEEK.reduce((a, _, i) => a + val(i), 0);
      block(() => { text(t.sales, 28, 256, 17, 500, GREY); text(money(sum), 28, 306, 46, 800, INK, 'left', 334); });
      block(() => {
        const g = instant ? 1 : Math.min(1, age / 900), e = 1 - Math.pow(1 - g, 3);
        WEEK.forEach((v, i) => {
          const x = 28 + i * 49, h = 150 * v * e, on = ui.bar === i;
          box(x, 512 - h, 40, h, [8, 8, 2, 2], on ? b.bg : b.soft);
          text(t.wd[i], x + 20, 536, 16, on ? 700 : 500, on ? INK : GREY, 'center');
          hit(x - 4, 350, 48, 192, () => { ui.bar = i; ui.done = false; });
          if (on && e > .95) text(money(val(i)), Math.min(332, Math.max(58, x + 20)), 502 - h, 17, 700, INK, 'center');
        });
      });
      block(() => text(t.top, 28, 584, 18, 700));
      L.items.slice(0, 2).forEach(([n], i) => block(() => {
        const y = 614 + i * 42; text(n, 28, y, 17, 500, INK, 'left', 200);
        box(238, y - 11, 124, 10, 5, '#EEF0F7'); box(238, y - 11, [112, 74][i], 10, 5, b.bg);
      }));
      cta = ui.done ? t.shared : t.share;
    }
    block(() => {
      box(28, 726, 334, 62, 18, ui.done ? '#0B7A5B' : INK);
      text(cta, W / 2, 764, 20, 700, '#fff', 'center', 290);
      hit(28, 720, 334, 74, act);
    });
    box(W / 2 - 62, 818, 124, 5, 3, INK);
    return age < 1500;
  }

  function act() {
    const L = BIZ[s.biz][s.lang], t = T[s.lang];
    if (s.need === 'order' && !ui.qty.some(Boolean)) return;
    let msg;
    if (s.need === 'book') msg = `${(L.book || L.items.map(i => i[0]))[ui.item]}, ${t.days[ui.day].toLowerCase()} ${HOURS[ui.hour]}`;
    if (s.need === 'order') msg = '$' + L.items.reduce((a, it, i) => a + it[1] * ui.qty[i], 0) + ', ' + L.items.filter((_, i) => ui.qty[i]).map(i => i[0]).join(', ');
    if (s.need === 'loyal') { ui.stamps = ui.stamps >= 8 ? 0 : ui.stamps + 1; msg = ui.stamps ? t.loyalMsg(ui.stamps) : L.prize; }
    if (s.need === 'numbers') msg = t.repMsg(t.wdf[5]);
    ui.done = s.need !== 'loyal';
    emit('notify', { title: t.n[s.need], msg, biz: s.biz });
  }

  return {
    canvas, draw, state: s,
    on: (k, f) => listeners[k].push(f),
    set(next, assemble) { Object.assign(s, next); if (assemble) { reset(); born = performance.now(); } emit('change', assemble); },
    begin(delay = 0) { born = performance.now() + delay; },
    still(v) { instant = v; },
    at: (x, y) => hits.find(h => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h),
    tap(x, y) { const h = this.at(x, y); if (h) { h.fn(); emit('change', false); } return !!h; },
  };
}

/* Aviso que le llega al dueño */
export function drawNotice(c, w, h, { title, msg, biz }) {
  const b = BIZ[biz];
  c.clearRect(0, 0, w, h);
  c.fillStyle = '#fff'; c.beginPath(); c.roundRect(4, 4, w - 8, h - 8, 44); c.fill();
  c.fillStyle = b.bg; c.beginPath(); c.roundRect(34, 38, 96, 96, 28); c.fill();
  c.strokeStyle = b.ink; c.lineWidth = 11; c.lineCap = c.lineJoin = 'round';
  c.beginPath(); c.moveTo(60, 87); c.lineTo(76, 103); c.lineTo(106, 70); c.stroke();
  c.fillStyle = INK; c.textAlign = 'left';
  c.font = `800 38px ${FONT}`; c.fillText(title, 156, 78, w - 190);
  c.font = `500 32px ${FONT}`;
  let m = msg; while (c.measureText(m).width > w - 190 && m.length > 4) m = m.slice(0, -2);
  c.fillText(m === msg ? m : m.trimEnd() + '…', 156, 124);
}
