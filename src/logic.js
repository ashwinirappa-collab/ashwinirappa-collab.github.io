import { getItem, offerById } from './data';

export function money(value) {
  const n = Number(value) || 0;
  return `$${n.toFixed(2)}`;
}

export function lineKey(itemId, extras = []) {
  return `${itemId}:${extras.map((extra) => `${extra.id}x${extra.qty || 1}`).sort().join(',')}`;
}

export function lineTotal(line) {
  const extra = (line.extras || []).reduce((sum, item) => sum + item.price * (item.qty || 1), 0);
  return (line.price + extra) * line.qty;
}

export function cartCount(cart) {
  return cart.reduce((sum, line) => sum + line.qty, 0);
}

export function quote(state) {
  const subtotal = state.cart.reduce((sum, line) => sum + lineTotal(line), 0);
  const voucher = state.vouchers.find((entry) => entry.id === state.appliedVoucherId);
  const spec = offerById(state.appliedVoucherId);
  const allowed = !spec || spec.channel === 'all' || spec.channel === state.mode;
  const min = spec?.min || voucher?.min || 0;
  const amount = !allowed || voucher?.used ? 0 : spec?.amount || voucher?.amount || 0;
  const voucherAmount = subtotal >= min ? Math.min(subtotal, amount) : 0;
  const afterVoucher = Math.max(0, subtotal - voucherAmount);
  const pointsValue = state.pointsRedeem / 20;
  const pointsOff = Math.min(afterVoucher, pointsValue);
  const foodDue = Math.max(0, afterVoucher - pointsOff);
  const tip = Number(state.tip) || 0;
  const total = foodDue + tip;
  const earn = Math.floor(foodDue);
  const applied = voucherAmount > 0 ? voucher || spec : null;
  return { subtotal, voucher: applied, voucherAmount, pointsOff, tip, total, earn, foodDue };
}

export function redeemChoices(points) {
  if (points <= 0) return [0];
  const half = Math.floor(points / 2);
  const options = [0];
  if (half > 0 && half !== points) options.push(half);
  options.push(points);
  return options;
}

export function toMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

export function fmt12(hhmm) {
  let [h, m] = hhmm.split(':').map(Number);
  const ap = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')} ${ap}`;
}

export function sgParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Singapore',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const pick = (type) => parts.find((part) => part.type === type)?.value || '';
  const weekday = pick('weekday').slice(0, 3).toLowerCase();
  return { weekday, minutes: Number(pick('hour')) * 60 + Number(pick('minute')) };
}

export function outletStatus(outlet, date = new Date()) {
  const { weekday, minutes } = sgParts(date);
  const range = outlet.hours[weekday] || outlet.hours.mon;
  const [openAt, closeAt] = range;
  const start = toMinutes(openAt);
  let end = toMinutes(closeAt);
  if (closeAt === '00:00') end = 24 * 60;
  const allDay = openAt === '00:00' && closeAt === '00:00';
  const open = allDay || (end > start ? minutes >= start && minutes < end : minutes >= start || minutes < end);
  return { open, label: allDay ? 'Open 24 hours' : `${fmt12(openAt)} - ${fmt12(closeAt === '00:00' ? '00:00' : closeAt)}` };
}

export function distanceOf(outlet, locationAllowed) {
  return locationAllowed ? outlet.kmLocal : outlet.kmAway;
}

export function sortedOutlets(outlets, locationAllowed) {
  return [...outlets].sort((a, b) => distanceOf(a, locationAllowed) - distanceOf(b, locationAllowed));
}

export function nearestOutlet(outlets, locationAllowed, mode) {
  const list = sortedOutlets(outlets, locationAllowed).filter((outlet) =>
    mode === 'dinein' ? outlet.services.includes('Dine-in') : true,
  );
  return list[0];
}

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatStamp(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}, ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function formatShort(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getDate()} ${months[date.getMonth()]}, ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function dateChip(date = new Date()) {
  return `${months[date.getMonth()]} ${date.getDate()}`;
}

export function orderSummary(order) {
  const count = order.items.reduce((sum, line) => sum + line.qty, 0);
  const names = order.items.map((line) => `${line.qty}x ${line.name}`).join(' · ');
  return `${count} Item${count === 1 ? '' : 's'} · ${names}`;
}

export function firstName(user) {
  if (!user || user.guest) return 'THERE';
  return user.name.split(' ')[0].toUpperCase();
}

export function initials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

export function scheduleSlots() {
  const slots = [{ id: 'now', label: 'Pickup now' }];
  const start = new Date();
  start.setMinutes(start.getMinutes() + 30 - (start.getMinutes() % 30), 0, 0);
  for (let i = 0; i < 8; i += 1) {
    const when = new Date(start.getTime() + i * 30 * 60 * 1000);
    const label = `Today, ${when.toLocaleTimeString('en-SG', { hour: 'numeric', minute: '2-digit' })}`;
    slots.push({ id: `t-${i}`, label });
  }
  slots.push({ id: 'tm-am', label: 'Tomorrow, 8:00 AM' });
  slots.push({ id: 'tm-pm', label: 'Tomorrow, 6:00 PM' });
  return slots;
}

export function memberCanRedeem(state) {
  return Boolean(state.user && !state.user.guest);
}

export function visibleOrders(state, tab) {
  const owner = state.user?.guest ? 'guest' : state.user?.email;
  return state.orders.filter((order) => {
    if (order.owner !== owner) return false;
    if (tab === 'past') return order.status === 'Completed';
    return order.status !== 'Completed';
  });
}

export function coffeeQty(cart) {
  return cart.reduce((sum, line) => {
    const item = getItem(line.itemId);
    return sum + (item?.stamp ? line.qty : 0);
  }, 0);
}
