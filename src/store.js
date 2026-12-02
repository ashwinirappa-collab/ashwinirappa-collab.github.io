import {
  DEMO_EMAIL,
  DEMO_NAME,
  MEMBER_ID,
  OUTLETS,
  SEED_HISTORY,
  SEED_ORDERS,
  WELCOME_VOUCHER,
  getCategory,
  getItem,
  getOutlet,
  offerById,
  optionGroups,
} from './data';
import {
  coffeeQty,
  dateChip,
  formatShort,
  formatStamp,
  lineKey,
  money,
  nearestOutlet,
  quote,
} from './logic';

const KEY = 'gyg-glass-v1';

export function freshState() {
  return {
    stack: [{ name: 'splash' }],
    sheet: null,
    user: null,
    onboardSeen: false,
    demoSeeded: false,
    locationAllowed: false,
    mode: 'pickup',
    outletId: 'nex',
    schedule: null,
    categoryId: 'chicken',
    promoIndex: 0,
    cart: [],
    favs: [],
    favsSeeded: false,
    recentSearches: [],
    searchesSeeded: false,
    points: 0,
    stamps: 0,
    history: [],
    orders: [],
    vouchers: [],
    payment: null,
    payments: [],
    tip: 0,
    pointsRedeem: 0,
    appliedVoucherId: null,
    language: 'English',
    dark: false,
    privacy: { offers: true, email: false },
    walletNoted: false,
    dineConfirmed: false,
    tableNo: null,
    dinePhase: 'scan',
    trackId: null,
    trackOpen: false,
    toast: null,
    confetti: 0,
    historyFilter: 'All',
    outletQuery: '',
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      const blank = freshState();
      blank.favsStartEmpty = true;
      blank.searchesSeeded = true;
      blank.recentSearches = ['chicken', 'popcorn'];
      return blank;
    }
    const saved = JSON.parse(raw);
    const next = { ...freshState(), ...saved, sheet: null, toast: null };
    if (next.mode !== 'pickup' && next.mode !== 'dinein' && next.mode !== 'delivery') next.mode = 'pickup';
    if (next.user && !next.user.guest && next.user.email === DEMO_EMAIL) {
      next.orders = withExampleOrders(next.orders);
      next.history = withExampleHistory(next.history);
      if (next.stamps < 3) next.stamps = 3;
    }
    if (!getOutlet(next.outletId)) next.outletId = 'nex';
    if (!getCategory(next.categoryId)) next.categoryId = 'chicken';
    next.tableNo = null;
    next.dinePhase = 'scan';
    next.dineConfirmed = false;
    next.cart = Array.isArray(next.cart) ? next.cart.filter((line) => getItem(line.itemId)) : [];
    next.trackId = null;
    next.trackOpen = false;
    next.confetti = 0;
    next.appliedVoucherId = null;
    next.stack = next.user ? [{ name: 'home' }] : [{ name: 'splash' }];
    const savedFavs = Array.isArray(next.favs) ? next.favs.filter((id) => getItem(id)) : [];
    if (!next.favsStartEmpty) {
      next.favsStartEmpty = true;
      next.favs = [];
    } else {
      next.favs = savedFavs;
    }
    if (!next.searchesSeeded) {
      next.searchesSeeded = true;
      next.recentSearches = Array.isArray(next.recentSearches) && next.recentSearches.length ? next.recentSearches : ['chicken', 'popcorn'];
    } else if (!Array.isArray(next.recentSearches)) {
      next.recentSearches = [];
    }
    return next;
  } catch {
    return freshState();
  }
}

export function persistState(state) {
  try {
    const { stack, sheet, toast, trackOpen, trackId, confetti, ...rest } = state;
    localStorage.setItem(KEY, JSON.stringify(rest));
  } catch {
    /* ignore quota */
  }
}

function withWelcome(vouchers) {
  if (vouchers.some((voucher) => voucher.id === 'welcome')) return vouchers;
  return [{ ...WELCOME_VOUCHER }, ...vouchers];
}

function withExampleOrders(orders = []) {
  const rest = orders.filter((order) => !SEED_ORDERS.some((seed) => seed.id === order.id));
  return [...SEED_ORDERS, ...rest];
}

function withExampleHistory(history = []) {
  const rest = history.filter((entry) => !SEED_HISTORY.some((seed) => seed.id === entry.id));
  return [...SEED_HISTORY, ...rest];
}

function seedDemo(state) {
  if (state.demoSeeded) {
    return { ...state, orders: withExampleOrders(state.orders), history: withExampleHistory(state.history) };
  }
  return {
    ...state,
    demoSeeded: true,
    points: 26,
    stamps: 3,
    history: SEED_HISTORY,
    orders: withExampleOrders(state.orders.filter((order) => order.owner !== DEMO_EMAIL)),
  };
}

export function reducer(state, action) {
  switch (action.type) {
    case 'REPLACE':
      return { ...state, stack: [action.entry], sheet: null };
    case 'PUSH':
      return { ...state, stack: [...state.stack, action.entry] };
    case 'BACK': {
      if (state.sheet) return { ...state, sheet: null };
      if (state.stack.length <= 1) return state;
      return { ...state, stack: state.stack.slice(0, -1) };
    }
    case 'TAB':
      return { ...state, stack: [{ name: action.name }], sheet: null };
    case 'PATCH':
      return { ...state, ...action.patch };
    case 'TOAST':
      return { ...state, toast: action.message };
    case 'SHEET':
      return { ...state, sheet: action.sheet };
    case 'FINISH_ONBOARD':
      return {
        ...state,
        onboardSeen: true,
        vouchers: withWelcome(state.vouchers),
        stack: [action.entry],
      };
    case 'SIGN_IN': {
      const email = action.email.trim().toLowerCase();
      const demo = email === DEMO_EMAIL;
      const base = demo ? seedDemo(state) : state;
      const name = action.name || (demo ? DEMO_NAME : email.split('@')[0]);
      return {
        ...base,
        user: { name, email, guest: false, memberId: demo ? MEMBER_ID : email.slice(0, 6).toUpperCase() },
        vouchers: withWelcome(base.vouchers),
        onboardSeen: true,
        stack: [{ name: 'location' }],
        sheet: null,
      };
    }
    case 'GUEST':
      return {
        ...state,
        user: { name: 'Guest', email: '', guest: true, memberId: '' },
        onboardSeen: true,
        vouchers: withWelcome(state.vouchers),
        stack: [{ name: 'home' }],
      };
    case 'ALLOW_LOCATION': {
      const nearest = nearestOutlet(OUTLETS, true, state.mode);
      return {
        ...state,
        locationAllowed: true,
        outletId: nearest?.id || state.outletId,
        stack: [{ name: 'home' }],
      };
    }
    case 'SKIP_LOCATION':
      return { ...state, locationAllowed: false, stack: [{ name: 'home' }] };
    case 'SIGN_OUT':
      return {
        ...state,
        user: null,
        cart: [],
        payment: null,
        pointsRedeem: 0,
        appliedVoucherId: null,
        tip: 0,
        stack: [{ name: 'signin' }],
        sheet: null,
      };
    case 'DELETE_ACCOUNT':
      return {
        ...freshState(),
        stack: [{ name: 'onboard' }],
        onboardSeen: false,
      };
    case 'SET_MODE':
      if (action.mode === 'dinein') {
        const tableNo = typeof state.tableNo === 'number' ? state.tableNo : null;
        return { ...state, mode: 'dinein', tableNo, dinePhase: tableNo ? 'menu' : 'scan', sheet: null };
      }
      return { ...state, mode: action.mode, sheet: null };
    case 'SELECT_OUTLET': {
      const rest = state.stack.filter((entry) => entry.name !== 'outlets');
      return {
        ...state,
        outletId: action.id,
        sheet: null,
        stack: rest.length ? rest : [{ name: 'home' }],
      };
    }
    case 'ADD_LINE': {
      const item = getItem(action.itemId);
      if (!item) return state;
      const extras = action.extras || [];
      const key = lineKey(item.id, extras);
      const qty = action.qty || 1;
      const existing = state.cart.find((line) => line.key === key);
      const cart = existing
        ? state.cart.map((line) => (line.key === key ? { ...line, qty: line.qty + qty } : line))
        : [
            ...state.cart,
            { key, itemId: item.id, name: item.name, price: item.price, qty, extras },
          ];
      return { ...state, cart, toast: action.quiet ? state.toast : null };
    }
    case 'SET_QTY': {
      const cart = state.cart
        .map((line) => (line.key === action.key ? { ...line, qty: action.qty } : line))
        .filter((line) => line.qty > 0);
      const pointsRedeem = cart.length ? state.pointsRedeem : 0;
      return { ...state, cart, pointsRedeem };
    }
    case 'SET_EXTRAS': {
      const line = state.cart.find((entry) => entry.key === action.key);
      if (!line) return state;
      const catalog = optionGroups(getItem(line.itemId)).flatMap((entry) => entry.options);
      const extras = (action.extras || [])
        .map((extra) => {
          const option = catalog.find((item) => item.id === extra.id);
          if (!option || !(extra.qty > 0)) return null;
          return { id: option.id, name: option.name, price: option.price, qty: extra.qty };
        })
        .filter(Boolean);
      const nextKey = lineKey(line.itemId, extras);
      const cart = state.cart
        .filter((entry) => entry.key !== action.key)
        .concat([{ ...line, key: nextKey, extras }]);
      const merged = [];
      cart.forEach((entry) => {
        const found = merged.find((item) => item.key === entry.key);
        if (found) found.qty += entry.qty;
        else merged.push({ ...entry });
      });
      return { ...state, cart: merged, sheet: null };
    }
    case 'TOGGLE_FAV': {
      const favs = state.favs.includes(action.itemId)
        ? state.favs.filter((id) => id !== action.itemId)
        : [...state.favs, action.itemId];
      return { ...state, favs };
    }
    case 'APPLY_VOUCHER': {
      if (!action.id) return { ...state, appliedVoucherId: null, sheet: null, confetti: 0 };
      const spec = offerById(action.id);
      if (!spec) return state;
      if (spec.kind === 'reward' && state.points < (spec.points || 0)) {
        return { ...state, toast: `${spec.points} points to claim ${spec.shortTitle}`, sheet: null };
      }
      if (!spec.amount) {
        return { ...state, toast: `${spec.shortTitle} stays on the offer. It does not change this total.`, sheet: null };
      }
      let vouchers = state.vouchers;
      if (!vouchers.some((voucher) => voucher.id === spec.id)) {
        vouchers = [
          {
            id: spec.id,
            title: spec.title,
            detail: spec.detail,
            amount: spec.amount,
            min: spec.min || 0,
            used: false,
          },
          ...vouchers,
        ];
      }
      const stored = vouchers.find((voucher) => voucher.id === spec.id);
      if (stored?.used) return { ...state, toast: 'That voucher is already used', sheet: null };
      const next = { ...state, vouchers, appliedVoucherId: spec.id, sheet: null, toast: null, confetti: 0 };
      const priced = quote(next);
      if (priced.voucherAmount <= 0) {
        return { ...next, toast: `Minimum spend ${money(spec.min || 0)} for this voucher` };
      }
      return { ...next, confetti: Date.now() };
    }
    case 'REDEEM':
      return { ...state, pointsRedeem: action.points };
    case 'SET_TIP':
      return { ...state, tip: action.tip, sheet: action.close ? null : state.sheet };
    case 'ADD_PAYMENT':
      return {
        ...state,
        payment: action.payment,
        payments: state.payments.some((entry) => entry.id === action.payment.id)
          ? state.payments
          : [...state.payments, action.payment],
        sheet: null,
      };
    case 'PLACE_ORDER': {
      if (!state.cart.length) return state;
      const outlet = OUTLETS.find((entry) => entry.id === state.outletId);
      if (state.mode === 'dinein' && outlet && !outlet.services.includes('Dine-in')) {
        return { ...state, sheet: { type: 'dine-switch' } };
      }
      if (state.mode === 'dinein' && !action.confirmed && !state.dineConfirmed) {
        return { ...state, sheet: { type: 'dine-confirm' } };
      }
      const priced = quote(state);
      if (priced.total > 0 && !state.payment) {
        return { ...state, sheet: { type: 'payment' }, dineConfirmed: state.mode === 'dinein' };
      }
      const now = new Date();
      const number = String(Math.floor(100000 + Math.random() * 900000));
      const member = Boolean(state.user && !state.user.guest);
      const owner = state.user?.guest ? 'guest' : state.user?.email || 'guest';
      const order = {
        id: number,
        number,
        status: 'Preparing',
        placedAt: formatStamp(now),
        whenLabel: formatShort(now),
        dateChip: dateChip(now),
        mode: state.mode === 'dinein' ? 'Dine-in' : state.mode === 'delivery' ? 'Delivery' : 'Pickup',
        timing: state.schedule?.label || 'ASAP',
        outletId: state.outletId,
        tableNo: state.mode === 'dinein' ? state.tableNo : null,
        total: priced.total,
        paymentLabel: state.payment?.label || 'Pay at outlet',
        bill: {
          subtotal: priced.subtotal,
          voucherAmount: priced.voucherAmount,
          pointsOff: priced.pointsOff,
          tip: priced.tip,
          total: priced.total,
        },
        owner,
        items: state.cart.map((line) => ({ ...line })),
      };
      let stamps = state.stamps + (member ? coffeeQty(state.cart) : 0);
      let vouchers = state.vouchers.map((voucher) =>
        voucher.id === state.appliedVoucherId ? { ...voucher, used: true } : voucher,
      );
      if (member && stamps >= 6) {
        stamps %= 6;
        vouchers = [
          {
            id: `coffee-${number}`,
            title: 'Free Popcorn Chicken',
            detail: 'Your 6th serve is on us',
            amount: 6.3,
            used: false,
          },
          ...vouchers,
        ];
      }
      let points = state.points;
      let history = state.history;
      if (member) {
        points = Math.max(0, points - state.pointsRedeem) + priced.earn;
        if (state.pointsRedeem) {
          history = [
            {
              id: `r-${number}`,
              type: 'Redeemed',
              title: `Redeemed on #${number}`,
              at: order.placedAt,
              points: -state.pointsRedeem,
            },
            ...history,
          ];
        }
        if (priced.earn) {
          history = [
            {
              id: `e-${number}`,
              type: 'Earned',
              title: `${order.mode} #${number}`,
              at: order.placedAt,
              points: priced.earn,
            },
            ...history,
          ];
        }
      }
      return {
        ...state,
        orders: [order, ...state.orders],
        cart: [],
        tip: 0,
        pointsRedeem: 0,
        appliedVoucherId: null,
        schedule: null,
        points,
        stamps,
        vouchers,
        history,
        sheet: null,
        dineConfirmed: false,
        toast: `Order #${number} placed`,
        trackId: number,
        trackOpen: true,
        stack: [{ name: 'home' }],
      };
    }
    case 'TRACK':
      return { ...state, trackId: action.orderId, trackOpen: true, sheet: null };
    case 'TRACK_MIN':
      return { ...state, trackOpen: false };
    case 'TICK':
      return {
        ...state,
        orders: state.orders.map((order) =>
          order.status === 'Preparing' && !SEED_ORDERS.some((seed) => seed.id === order.id)
            ? { ...order, status: 'Ready' }
            : order,
        ),
      };
    case 'REORDER': {
      const order = state.orders.find((entry) => entry.id === action.orderId);
      if (!order) return state;
      return {
        ...state,
        cart: order.items.map((line) => ({ ...line, extras: line.extras || [] })),
        stack: [{ name: 'checkout' }],
        toast: 'Added your last order',
      };
    }
    case 'ENTER_CODE': {
      const code = action.code.trim().toUpperCase();
      if (!code) return { ...state, toast: 'Enter a voucher code' };
      if (code !== 'TEXAS' && code !== 'WELCOME') {
        return { ...state, toast: "That code isn't valid" };
      }
      if (code === 'WELCOME') {
        return {
          ...state,
          vouchers: withWelcome(state.vouchers),
          toast: 'Welcome voucher saved',
        };
      }
      if (state.vouchers.some((voucher) => voucher.id === 'gomex')) {
        return { ...state, toast: 'That code is already saved' };
      }
      return {
        ...state,
        vouchers: [
          {
            id: 'gomex',
            title: 'Texas Chicken $2 off',
            detail: 'App code TEXAS',
            amount: 2,
            used: false,
          },
          ...state.vouchers,
        ],
        toast: 'Code applied to your vouchers',
      };
    }
    case 'SAVE_PROFILE':
      return {
        ...state,
        user: state.user ? { ...state.user, name: action.name, email: action.email } : state.user,
        stack: state.stack.slice(0, -1),
        toast: 'Profile saved',
      };
    default:
      return state;
  }
}
