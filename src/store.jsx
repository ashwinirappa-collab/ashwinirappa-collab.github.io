import { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import {
  DEMO_EMAIL,
  defaultOptions,
  demoHistory,
  demoPastOrder,
  extrasCost,
  itemById,
  lineKey,
  nearestOutlet,
  outlets,
} from "./data.js";

const KEY = "gyg-glass-v1";

const welcome = {
  id: "welcome",
  title: "FREE Welcome Voucher",
  detail: "$5 off your next order",
  amount: 5,
  used: false,
};

const blank = {
  stack: [{ name: "splash" }],
  slide: 0,
  user: null,
  guest: false,
  located: false,
  mode: "pickup",
  outletId: "east-coast",
  schedule: null,
  cart: [],
  favourites: [],
  points: 0,
  stamps: 0,
  history: [],
  vouchers: [],
  orders: [],
  payment: null,
  redeemPts: 0,
  voucherId: null,
  tip: 0,
  category: "kimchi",
  orderTab: "active",
  historyFilter: "all",
  sheet: null,
  toast: "",
  promoId: "avery",
  productId: null,
  doc: null,
  lastOrderId: null,
  directory: {},
  privacy: { location: true, offers: true, personalised: false },
  lang: "en",
};

function demoAccount() {
  return {
    user: { name: "Ashwin Irappa", email: DEMO_EMAIL, code: "1E86B4", phone: "" },
    points: 26,
    stamps: 0,
    history: demoHistory,
    orders: [demoPastOrder],
    vouchers: [welcome],
    payment: null,
    favourites: [],
  };
}

function codeFor(email) {
  if (email.toLowerCase() === DEMO_EMAIL) return "1E86B4";
  let n = 0;
  for (const c of email) n = (n * 33 + c.charCodeAt(0)) % 0xffffff;
  return n.toString(16).toUpperCase().padStart(6, "0");
}

function withWelcome(vouchers = []) {
  if (vouchers.some((v) => v.id === "welcome")) return vouchers;
  return [welcome, ...vouchers];
}

function snapshot(s) {
  return {
    user: s.user,
    points: s.points,
    stamps: s.stamps,
    history: s.history,
    orders: s.orders,
    vouchers: s.vouchers,
    payment: s.payment,
    favourites: s.favourites,
  };
}

function applyAccount(s, account) {
  return {
    ...s,
    ...account,
    guest: false,
    vouchers: withWelcome(account.vouchers),
    redeemPts: 0,
  };
}

export function totals(s) {
  const sub = s.cart.reduce((sum, line) => sum + line.price * line.qty, 0);
  const voucher = s.vouchers.find((v) => v.id === s.voucherId && !v.used);
  const vOff = voucher ? Math.min(voucher.amount, sub) : 0;
  const redeem = s.user ? s.redeemPts / 20 : 0;
  const discount = Math.min(sub, vOff + redeem);
  const total = Math.max(0, sub - discount) + (Number(s.tip) || 0);
  const earn = s.user ? Math.floor(Math.max(0, sub - discount)) : 0;
  const count = s.cart.reduce((sum, line) => sum + line.qty, 0);
  return { sub, vOff, redeem, discount, tip: Number(s.tip) || 0, total, earn, count, voucher };
}

function stamp(date = new Date()) {
  return date.toLocaleString("en-SG", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function shortWhen(date = new Date()) {
  return date.toLocaleString("en-SG", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", hour12: false });
}

function outletOf(s) {
  return outlets.find((o) => o.id === s.outletId) || outlets[0];
}

function reducer(state, action) {
  if (action.type === "fn") return action.fn(state);
  return state;
}

function init() {
  if (typeof window !== "undefined" && window.location.search.includes("reset=1")) {
    localStorage.removeItem(KEY);
  }
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...blank, ...JSON.parse(raw), toast: "", sheet: null };
  } catch {
    /* ignore broken saves */
  }
  return blank;
}

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

function bind(dispatch) {
  const fn = (recipe) => dispatch({ type: "fn", fn: recipe });
  return {
    fn,
    back: () => fn((s) => ({ ...s, sheet: null, stack: s.stack.length > 1 ? s.stack.slice(0, -1) : s.stack })),
    push: (name, patch = {}) => fn((s) => ({ ...s, ...patch, sheet: null, stack: [...s.stack, { name }] })),
    tab: (name) => fn((s) => ({ ...s, sheet: null, stack: [{ name }] })),
    set: (patch) => fn((s) => ({ ...s, ...patch })),
    toast: (toast) => fn((s) => ({ ...s, toast })),
    openSheet: (sheet) => fn((s) => ({ ...s, sheet })),
    closeSheet: () => fn((s) => ({ ...s, sheet: null })),
    start: () => fn((s) => ({ ...s, stack: [{ name: "onboard" }], slide: 0 })),
    continueGuest: () =>
      fn((s) => ({
        ...s,
        guest: true,
        user: null,
        points: 0,
        stamps: 0,
        history: [],
        orders: [],
        payment: null,
        vouchers: withWelcome([]),
        stack: [{ name: "location" }],
      })),
    signIn: ({ email, name, note }) =>
      fn((s) => {
        const clean = email.trim().toLowerCase();
        const saved = s.directory[clean];
        let account = saved;
        if (!account && clean === DEMO_EMAIL) account = demoAccount();
        if (!account) {
          const display = name?.trim() || clean.split("@")[0];
          account = {
            user: { name: display, email: clean, code: codeFor(clean), phone: "" },
            points: 0,
            stamps: 0,
            history: [],
            orders: [],
            vouchers: [],
            payment: null,
            favourites: s.favourites,
          };
        }
        const next = applyAccount(s, account);
        return { ...next, stack: [{ name: "location" }], toast: note || "" };
      }),
    signOut: () =>
      fn((s) => {
        const directory = s.user ? { ...s.directory, [s.user.email]: snapshot(s) } : s.directory;
        return {
          ...blank,
          directory,
          guest: true,
          stack: [{ name: "signin" }],
          toast: "Signed out",
          lang: s.lang,
        };
      }),
    deleteAccount: () =>
      fn((s) => {
        const directory = { ...s.directory };
        if (s.user) delete directory[s.user.email];
        return { ...blank, directory, stack: [{ name: "splash" }], toast: "Account deleted from this demo" };
      }),
    allowLocation: () => fn((s) => ({ ...s, located: true, outletId: nearestOutlet().id, stack: [{ name: "home" }] })),
    laterLocation: () => fn((s) => ({ ...s, located: false, stack: [{ name: "home" }] })),
    pickOutlet: (id) =>
      fn((s) => {
        const outlet = outlets.find((o) => o.id === id);
        if (s.mode === "dinein" && !outlet.dinein) return { ...s, toast: "That outlet is pickup only" };
        const stack = s.stack.length > 1 ? s.stack.slice(0, -1) : [{ name: "home" }];
        return { ...s, outletId: id, stack, sheet: null };
      }),
    switchNearest: () =>
      fn((s) => {
        const pool = outlets.filter((o) => (s.mode === "dinein" ? o.dinein : o.pickup));
        const next = [...pool].sort((a, b) => a.km - b.km)[0];
        return { ...s, outletId: next.id, toast: "Switched to the nearest outlet" };
      }),
    setMode: (mode) =>
      fn((s) => {
        const outlet = outletOf(s);
        if (mode === "dinein" && (!outlet.dinein || !s.located)) {
          return { ...s, mode, sheet: { type: "dine" } };
        }
        return { ...s, mode };
      }),
    toggleFav: (itemId) =>
      fn((s) => ({
        ...s,
        favourites: s.favourites.includes(itemId)
          ? s.favourites.filter((id) => id !== itemId)
          : [...s.favourites, itemId],
      })),
    addItem: (item, qty = 1, options) =>
      fn((s) => {
        const chosen = options || defaultOptions(item);
        const price = Math.round((item.price + extrasCost(chosen)) * 100) / 100;
        const key = lineKey(item.id, chosen);
        const existing = s.cart.find((line) => line.key === key);
        const cart = existing
          ? s.cart.map((line) => (line.key === key ? { ...line, qty: line.qty + qty } : line))
          : [
              ...s.cart,
              {
                key,
                itemId: item.id,
                name: item.name,
                price,
                qty,
                note: item.note,
                art: item.art,
                spicy: !!item.spicy,
                badge: item.badge || "",
                options: chosen,
              },
            ];
        return { ...s, cart, toast: "Added to order" };
      }),
    setQty: (key, qty) =>
      fn((s) => ({
        ...s,
        cart: qty <= 0 ? s.cart.filter((line) => line.key !== key) : s.cart.map((line) => (line.key === key ? { ...line, qty } : line)),
      })),
    saveLineOptions: (key, options) =>
      fn((s) => ({
        ...s,
        sheet: null,
        cart: s.cart.map((line) => {
          if (line.key !== key) return line;
          const item = itemById(line.itemId);
          const price = Math.round((item.price + extrasCost(options)) * 100) / 100;
          return { ...line, options, price, key: lineKey(line.itemId, options) };
        }),
      })),
    setRedeem: (pts) => fn((s) => ({ ...s, redeemPts: pts })),
    setVoucher: (id) => fn((s) => ({ ...s, voucherId: id, sheet: null })),
    setTip: (tip) => fn((s) => ({ ...s, tip })),
    addPayment: (payment) => fn((s) => ({ ...s, payment, stack: s.stack.filter((frame) => frame.name !== "pay"), toast: "Payment method saved" })),
    removePayment: () => fn((s) => ({ ...s, payment: null })),
    saveProfile: (userPatch) =>
      fn((s) => ({
        ...s,
        user: { ...s.user, ...userPatch },
        toast: "Profile saved",
        stack: s.stack.slice(0, -1),
      })),
    redeemCode: (code) =>
      fn((s) => {
        const token = code.trim().toUpperCase();
        if (!["WELCOME", "GYG5", "GOMEX"].includes(token)) return { ...s, toast: "That voucher code isn't valid" };
        if (s.vouchers.some((v) => v.id === "code-welcome" || (v.id === "welcome" && !v.used))) {
          return { ...s, toast: "That voucher is already in My Vouchers" };
        }
        return {
          ...s,
          vouchers: [{ id: "code-welcome", title: "App voucher", detail: "$5 off · code " + token, amount: 5, used: false }, ...s.vouchers],
          toast: "Voucher added",
        };
      }),
    reorder: (order) =>
      fn((s) => {
        let cart = s.cart.map((row) => ({ ...row }));
        for (const line of order.lines) {
          const item = itemById(line.itemId);
          if (!item) continue;
          const options = defaultOptions(item);
          const key = lineKey(item.id, options);
          const index = cart.findIndex((row) => row.key === key);
          if (index >= 0) cart[index] = { ...cart[index], qty: cart[index].qty + line.qty };
          else {
            cart.push({
              key,
              itemId: item.id,
              name: item.name,
              price: item.price,
              qty: line.qty,
              note: item.note,
              art: item.art,
              spicy: !!item.spicy,
              badge: item.badge || "",
              options,
            });
          }
        }
        return { ...s, cart, stack: [{ name: "checkout" }], toast: "Previous order added" };
      }),
    placeOrder: () =>
      fn((s) => {
        if (!s.cart.length) return { ...s, toast: "Your cart is empty" };
        if (!s.payment) return { ...s, toast: "Select a payment method" };
        const outlet = outletOf(s);
        if (s.mode === "dinein" && !outlet.dinein) return { ...s, sheet: { type: "dine" }, toast: "Choose an outlet that does dine-in" };
        const bill = totals(s);
        const id = String(100000 + Math.floor(Math.random() * 900000));
        const order = {
          id,
          status: "Preparing",
          when: shortWhen(),
          mode: s.mode === "dinein" ? "Dine-in" : "Pickup",
          timing: s.schedule || "ASAP",
          total: Math.round(bill.total * 100) / 100,
          outletId: s.outletId,
          lines: s.cart.map((line) => ({ itemId: line.itemId, name: line.name, qty: line.qty, price: line.price })),
        };
        let stamps = s.stamps;
        let vouchers = s.vouchers.map((v) => (v.id === s.voucherId ? { ...v, used: true } : v));
        const coffees = s.cart.filter((line) => itemById(line.itemId)?.stamp).reduce((n, line) => n + line.qty, 0);
        stamps += coffees;
        let coffeeNote = "";
        if (stamps >= 6) {
          const freebies = Math.floor(stamps / 6);
          stamps %= 6;
          for (let i = 0; i < freebies; i += 1) {
            vouchers = [...vouchers, { id: `coffee-${id}-${i}`, title: "Free barista coffee", detail: "Every 6th coffee is on us", amount: 4.8, used: false }];
          }
          coffeeNote = " Free coffee unlocked.";
        }
        const history =
          s.user && bill.earn
            ? [{ id: `h-${id}`, title: "Earned", detail: `${order.mode} #${id}`, when: stamp(), points: bill.earn, kind: "earned" }, ...s.history]
            : s.history;
        return {
          ...s,
          orders: [order, ...s.orders],
          cart: [],
          voucherId: null,
          redeemPts: 0,
          tip: 0,
          schedule: null,
          points: s.points + bill.earn,
          stamps,
          vouchers,
          history,
          lastOrderId: id,
          sheet: null,
          toast: s.user ? `You'll earn ${bill.earn} points.${coffeeNote}` : `Order placed.${coffeeNote}`,
          stack: [{ name: "status" }],
        };
      }),
  };
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, init);
  const api = useMemo(() => bind(dispatch), []);

  useEffect(() => {
    const { toast, sheet, ...rest } = state;
    localStorage.setItem(KEY, JSON.stringify(rest));
  }, [state]);

  useEffect(() => {
    if (!state.toast) return undefined;
    const id = setTimeout(() => dispatch({ type: "fn", fn: (s) => ({ ...s, toast: "" }) }), 2400);
    return () => clearTimeout(id);
  }, [state.toast]);

  return <Ctx.Provider value={{ state, ...api }}>{children}</Ctx.Provider>;
}

export function screenName(state) {
  return state.stack[state.stack.length - 1]?.name || "splash";
}
