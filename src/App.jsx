import { useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { OFFER_VOUCHERS, OUTLETS, PROMOS, getItem, getOutlet, offerById, optionGroups, selectedExtras, setOptionQty, stampItems } from './data';
import {
  cartCount,
  distanceOf,
  money,
  nearestOutlet,
  quote,
  scheduleSlots,
  sortedOutlets,
  visibleOrders,
} from './logic';
import { OfferTicket } from './OfferTicket';
import { Checkout, OrderDetail, OrderDock, Orders } from './screens/order';
import { Doc, Loyalty, Notifications, Offers, Points, Profile, notificationById } from './screens/rewards';
import {
  Favourites,
  Forgot,
  Home,
  LocationAsk,
  Reel,
  Onboard,
  Outlets,
  OptionList,
  Product,
  PromoArticle,
  Search,
  SignIn,
  SignUp,
  Splash,
} from './screens/browse';
import { BrandPanel } from './BrandPanel';
import { loadState, persistState, reducer } from './store';
import { Icon, PrimaryButton, Sheet, TabBar } from './ui';
import './styles.css';

const PAYMENTS = [
  { id: 'paynow', label: 'PayNow', detail: 'Demo only · nothing is charged' },
  { id: 'visa', label: 'Visa ···· 4242', detail: 'Demo card' },
  { id: 'apple', label: 'Apple Pay', detail: 'Demo only · nothing is charged' },
];

const TABS = new Set(['home', 'offers', 'loyalty', 'notifications', 'profile']);
const CART_SCREENS = new Set(['home', 'search', 'favourites', 'offers', 'loyalty', 'notifications', 'profile']);

export default function App() {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);
  const screen = state.stack[state.stack.length - 1];

  useEffect(() => {
    persistState(state);
  }, [state]);

  useEffect(() => {
    if (screen.name !== 'splash') return undefined;
    const timer = setTimeout(() => {
      const name = state.user ? 'home' : state.onboardSeen ? 'signin' : 'onboard';
      dispatch({ type: 'REPLACE', entry: { name } });
    }, 1000);
    return () => clearTimeout(timer);
  }, [screen.name, state.user, state.onboardSeen]);

  useEffect(() => {
    if (screen.name !== 'home') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const promo = PROMOS[state.promoIndex % PROMOS.length];
    if (promo?.video) return undefined;
    const timer = setInterval(() => {
      dispatch({ type: 'PATCH', patch: { promoIndex: (state.promoIndex + 1) % PROMOS.length } });
    }, 2000);
    return () => clearInterval(timer);
  }, [screen.name, state.promoIndex]);

  useEffect(() => {
    const timer = setInterval(() => dispatch({ type: 'TICK' }), 8000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!state.toast) return undefined;
    const timer = setTimeout(() => dispatch({ type: 'TOAST', message: null }), 2200);
    return () => clearTimeout(timer);
  }, [state.toast]);

  const api = useMemo(() => {
    const outlet = getOutlet(state.outletId) || OUTLETS[0];
    const nearest = nearestOutlet(OUTLETS, state.locationAllowed, state.mode);
    return {
      state,
      screen,
      outlet,
      nearest,
      outlets: sortedOutlets(OUTLETS, state.locationAllowed),
      pastOrders: visibleOrders(state, 'past'),
      activeOrders: visibleOrders(state, 'active'),
      go: (name, extra = {}) => dispatch({ type: 'PUSH', entry: { name, ...extra } }),
      back: () => dispatch({ type: 'BACK' }),
      tab: (name) => dispatch({ type: 'TAB', name }),
      patch: (patch) => dispatch({ type: 'PATCH', patch }),
      toast: (message) => dispatch({ type: 'TOAST', message }),
      sheet: (sheet) => dispatch({ type: 'SHEET', sheet }),
      finishOnboard: (entry) => dispatch({ type: 'FINISH_ONBOARD', entry }),
      signIn: (payload) => dispatch({ type: 'SIGN_IN', ...payload }),
      guest: () => dispatch({ type: 'GUEST' }),
      allowLocation: () => dispatch({ type: 'ALLOW_LOCATION' }),
      skipLocation: () => dispatch({ type: 'SKIP_LOCATION' }),
      toggleLocation: () => {
        if (state.locationAllowed) {
          dispatch({ type: 'PATCH', patch: { locationAllowed: false } });
          return;
        }
        const next = nearestOutlet(OUTLETS, true, state.mode);
        dispatch({ type: 'PATCH', patch: { locationAllowed: true, outletId: next.id } });
      },
      signOut: () => dispatch({ type: 'SIGN_OUT' }),
      deleteAccount: () => dispatch({ type: 'DELETE_ACCOUNT' }),
      setMode: (mode) => dispatch({ type: 'SET_MODE', mode }),
      selectOutlet: (id) => dispatch({ type: 'SELECT_OUTLET', id }),
      add: (itemId, qty = 1, extras = []) => dispatch({ type: 'ADD_LINE', itemId, qty, extras }),
      setQty: (key, qty) => dispatch({ type: 'SET_QTY', key, qty }),
      toggleFav: (itemId) => dispatch({ type: 'TOGGLE_FAV', itemId }),
      redeem: (points) => dispatch({ type: 'REDEEM', points }),
      setTip: (tip) => dispatch({ type: 'SET_TIP', tip }),
      addPayment: (payment) => dispatch({ type: 'ADD_PAYMENT', payment }),
      track: (orderId) => dispatch({ type: 'TRACK', orderId }),
      minimiseTrack: () => dispatch({ type: 'TRACK_MIN' }),
      placeOrder: () => dispatch({ type: 'PLACE_ORDER' }),
      confirmDine: () => dispatch({ type: 'PLACE_ORDER', confirmed: true }),
      reorder: (orderId) => dispatch({ type: 'REORDER', orderId }),
      enterCode: (code) => dispatch({ type: 'ENTER_CODE', code }),
      saveProfile: (name, email) => dispatch({ type: 'SAVE_PROFILE', name, email }),
      applyVoucher: (id) => dispatch({ type: 'APPLY_VOUCHER', id }),
      setExtras: (key, extras) => dispatch({ type: 'SET_EXTRAS', key, extras }),
    };
  }, [state, screen]);

  const pages = {
    splash: Splash,
    onboard: Onboard,
    signin: SignIn,
    signup: SignUp,
    forgot: Forgot,
    location: LocationAsk,
    home: Home,
    outlets: Outlets,
    product: Product,
    favourites: Favourites,
    search: Search,
    promo: PromoArticle,
    checkout: Checkout,
    orders: Orders,
    order: OrderDetail,
    offers: Offers,
    qr: Loyalty,
    loyalty: Loyalty,
    notifications: Notifications,
    points: Points,
    doc: Doc,
    profile: Profile,
  };
  const name = screen.name === 'qr' ? 'loyalty' : screen.name;
  const Page = pages[name] || Home;
  const onTableTicket = name === 'home' && state.mode === 'dinein' && state.dinePhase === 'ticket';
  const showTabs = TABS.has(name) && !onTableTicket;
  const count = cartCount(state.cart);
  const dineGate = screen.name === 'home' && state.mode === 'dinein' && state.dinePhase !== 'menu';
  const showCart = CART_SCREENS.has(name) && count > 0 && !dineGate && !state.trackOpen;
  const [statusOnPhoto, setStatusOnPhoto] = useState(screen.name === 'home');
  useEffect(() => {
    setStatusOnPhoto(!state.trackOpen && screen.name === 'home' && !dineGate);
  }, [screen.name, state.trackOpen, dineGate]);

  useEffect(() => {
    if (!state.confetti) return undefined;
    const timer = setTimeout(() => dispatch({ type: 'PATCH', patch: { confetti: 0 } }), 5200);
    return () => clearTimeout(timer);
  }, [state.confetti]);

  return (
    <main className="stage">
      <div className="device">
        <span className="hw silent" />
        <span className="hw vol-up" />
        <span className="hw vol-down" />
        <span className="hw power" />
        <div className={['phone', state.dark ? 'dark' : '', state.sheet?.type === 'reel' ? 'reel-open' : '', statusOnPhoto ? 'photo-status' : '', showCart ? 'has-cart' : ''].filter(Boolean).join(' ')}>
        <div className="ios-status" aria-hidden="true">
          <span>9:41</span>
          <span className="ios-status-icons">
            <svg viewBox="0 0 16 12" width="17" height="12" aria-hidden="true">
              <rect x="0.3" y="8.1" width="2.5" height="3.5" rx="1.25" />
              <rect x="4.3" y="5.4" width="2.5" height="6.2" rx="1.25" />
              <rect x="8.3" y="2.7" width="2.5" height="8.9" rx="1.25" />
              <rect x="12.3" y="0.3" width="2.5" height="11.3" rx="1.25" />
            </svg>
            <svg viewBox="0 0 15.4 12" width="16" height="12" aria-hidden="true">
              <path d="M2.57 4.93A6.9 6.9 0 0 1 12.83 4.93L11.60 6.04A5.25 5.25 0 0 0 3.80 6.04Z" />
              <path d="M4.47 6.64A4.35 4.35 0 0 1 10.93 6.64L9.74 7.71A2.75 2.75 0 0 0 5.66 7.71Z" />
              <path d="M6.29 8.28A1.9 1.9 0 0 1 9.11 8.28L8.41 8.91A0.95 0.95 0 0 0 6.99 8.91Z" />
              <circle cx="7.7" cy="10.85" r="0.9" />
            </svg>
            <svg viewBox="0 0 27 13" width="25" height="12" aria-hidden="true">
              <rect x="0.7" y="0.7" width="21.6" height="11.6" rx="3.2" fill="none" stroke="currentColor" strokeWidth="1.3" />
              <rect x="2.15" y="2.15" width="18.7" height="8.7" rx="1.5" />
              <path d="M23.2 4.35c.85.15 1.45.85 1.45 1.7v.9c0 .85-.6 1.55-1.45 1.7V4.35z" />
            </svg>
          </span>
        </div>
        <div className="island" aria-hidden="true" />
        <div className="mesh" />
        <div
          className="scroll"
          onScroll={(event) => {
            if (state.trackOpen || screen.name !== 'home' || dineGate) return;
            const onPhoto = event.currentTarget.scrollTop < 120;
            setStatusOnPhoto((current) => (current === onPhoto ? current : onPhoto));
          }}
        >
          <Page key={`${name}:${screen.itemId || ''}:${screen.promoId || ''}`} api={api} />
        </div>
        {showCart ? (
          <CartButton count={count} total={money(quote(state).total)} onOpen={() => api.go('checkout')} />
        ) : null}
        {showTabs && state.trackId && !state.trackOpen ? <OrderDock api={api} /> : null}
        {showTabs ? <TabBar current={name} onChange={api.tab} /> : null}
        {state.trackOpen ? (
          <div className="track-layer">
            <OrderDetail api={api} onMinimize={api.minimiseTrack} />
          </div>
        ) : null}
        {state.toast ? <div className="toast">{state.toast}</div> : null}
        {state.confetti ? <Confetti /> : null}
        {state.sheet?.type === 'reel' ? <Reel api={api} /> : null}
        {state.sheet && state.sheet.type !== 'reel' ? <Sheets api={api} /> : null}
        <div className="home-bar" aria-hidden="true" />
        </div>
      </div>
      <BrandPanel />
    </main>
  );
}

const CART_POS_KEY = 'gyg-cart-pos';

function readCartPos() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_POS_KEY) || 'null');
    if (raw && Number.isFinite(raw.right) && Number.isFinite(raw.bottom)) return raw;
  } catch {
    /* keep the default corner */
  }
  return null;
}

function clampCart(right, bottom, phone, button) {
  const inset = 8;
  const maxRight = Math.max(inset, phone.clientWidth - button.offsetWidth - inset);
  const maxBottom = Math.max(inset, phone.clientHeight - button.offsetHeight - inset);
  return {
    right: Math.min(maxRight, Math.max(inset, right)),
    bottom: Math.min(maxBottom, Math.max(inset, bottom)),
  };
}

function CartButton({ count, total, onOpen }) {
  const ref = useRef(null);
  const drag = useRef(null);
  const skipClick = useRef(false);
  const posRef = useRef(readCartPos());
  const [pos, setPos] = useState(posRef.current);
  const [dragging, setDragging] = useState(false);

  function commit(next, save) {
    posRef.current = next;
    setPos(next);
    if (save) localStorage.setItem(CART_POS_KEY, JSON.stringify(next));
  }

  useEffect(() => {
    const button = ref.current;
    const phone = button?.offsetParent;
    const current = posRef.current;
    if (button && phone && current) {
      const next = clampCart(current.right, current.bottom, phone, button);
      if (next.right !== current.right || next.bottom !== current.bottom) commit(next, true);
    }
    const onResize = () => {
      const placed = posRef.current;
      const frame = ref.current?.offsetParent;
      const node = ref.current;
      if (!placed || !frame || !node) return;
      const fitted = clampCart(placed.right, placed.bottom, frame, node);
      if (fitted.right === placed.right && fitted.bottom === placed.bottom) return;
      commit(fitted, true);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  function onPointerDown(event) {
    if (event.button !== 0) return;
    const rect = event.currentTarget.getBoundingClientRect();
    drag.current = {
      id: event.pointerId,
      dx: event.clientX - rect.left,
      dy: event.clientY - rect.top,
      x: event.clientX,
      y: event.clientY,
      moved: false,
    };
    try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* synthetic pointers cannot capture */ }
    const move = (ev) => {
      const current = drag.current;
      const button = ref.current;
      const phone = button?.offsetParent;
      if (!current || current.id !== ev.pointerId || !button || !phone) return;
      if (!current.moved && Math.hypot(ev.clientX - current.x, ev.clientY - current.y) < 6) return;
      current.moved = true;
      const parent = phone.getBoundingClientRect();
      const left = ev.clientX - parent.left - current.dx;
      const top = ev.clientY - parent.top - current.dy;
      setDragging(true);
      commit(clampCart(
        phone.clientWidth - left - button.offsetWidth,
        phone.clientHeight - top - button.offsetHeight,
        phone,
        button,
      ), false);
    };
    const end = (ev) => {
      const current = drag.current;
      if (!current || current.id !== ev.pointerId) return;
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
      drag.current = null;
      setDragging(false);
      if (!current.moved) return;
      skipClick.current = true;
      setTimeout(() => { skipClick.current = false; }, 0);
      if (posRef.current) localStorage.setItem(CART_POS_KEY, JSON.stringify(posRef.current));
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
  }

  return (
    <button
      ref={ref}
      className={['cartbar', dragging ? 'dragging' : ''].filter(Boolean).join(' ')}
      style={pos ? { right: pos.right, bottom: pos.bottom } : undefined}
      aria-label={`Checkout, ${count} item${count === 1 ? '' : 's'}, ${total}. Drag to move.`}
      onPointerDown={onPointerDown}
      onClick={(event) => {
        if (skipClick.current) {
          skipClick.current = false;
          event.preventDefault();
          return;
        }
        onOpen();
      }}
    >
      <Icon name="tote" size={22} />
      <b>{total}</b>
      <span>{count}</span>
    </button>
  );
}

function voucherReady(offer, state, subtotal) {
  if (offer.channel !== 'all' && offer.channel !== state.mode) return false;
  if (state.vouchers.some((voucher) => voucher.id === offer.id && voucher.used)) return false;
  if (offer.channel === 'all' && offer.kind !== 'reward') return true;
  if (offer.kind === 'reward') return state.points >= (offer.points || 0);
  if (offer.amount) return subtotal >= (offer.min || 0);
  return true;
}

function Sheets({ api }) {
  const { sheet } = api.state;
  const close = () => api.sheet(null);
  if (sheet.type === 'schedule') {
    const later = scheduleSlots().filter((slot) => slot.id !== 'now');
    const choose = (mode, slot) => {
      if (mode === 'dinein' && !api.outlet.services.includes('Dine-in')) {
        api.setMode('dinein');
        return;
      }
      const label = slot
        ? `${mode === 'dinein' ? 'Dine in' : 'Pickup'} · ${slot.label}`
        : mode === 'dinein'
          ? 'Dine in now'
          : 'Pickup now';
      api.setMode(mode);
      api.patch({ schedule: slot ? { ...slot, id: `${mode}-${slot.id}`, label } : null, sheet: null });
    };
    return (
      <Sheet title="Schedule" onClose={close}>
        <p className="muted">Pickup</p>
        <button className="sheet-option" onClick={() => choose('pickup', null)}>
          Pickup now
        </button>
        {later.map((slot) => (
          <button key={`pickup-${slot.id}`} className="sheet-option" onClick={() => choose('pickup', slot)}>
            {slot.label}
          </button>
        ))}
        <p className="muted">Dine in</p>
        <button className="sheet-option" onClick={() => choose('dinein', null)}>
          Dine in now
        </button>
        {later.map((slot) => (
          <button key={`dinein-${slot.id}`} className="sheet-option" onClick={() => choose('dinein', slot)}>
            {slot.label}
          </button>
        ))}
      </Sheet>
    );
  }
  if (sheet.type === 'payment') {
    return (
      <Sheet title="Payment method" onClose={close}>
        <p className="muted">Demo methods only. Nothing is charged.</p>
        {PAYMENTS.map((payment) => (
          <button key={payment.id} className="pay-option" onClick={() => api.addPayment(payment)}>
            <strong>{payment.label}</strong>
            <div className="muted">{payment.detail}</div>
          </button>
        ))}
      </Sheet>
    );
  }
  if (sheet.type === 'tip') {
    return (
      <Sheet title="Custom tip" onClose={close}>
        <TipForm
          onSave={(tip) => {
            api.setTip(tip);
            close();
          }}
        />
      </Sheet>
    );
  }
  if (sheet.type === 'promo') {
    const promo = PROMOS.find((entry) => entry.id === sheet.id) || PROMOS[0];
    return (
      <Sheet title={promo.headline || promo.cardTitle} onClose={close}>
        <div className="promo-sheet">
          <img className="promo-sheet-photo" src={promo.photo || '/images/texas-hero.jpg'} alt="" />
          <p className="muted promo-sheet-date">{promo.date}</p>
          {promo.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <h3>Terms and conditions</h3>
          <ul className="terms">
            {promo.terms.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </Sheet>
    );
  }
  if (sheet.type === 'offer') {
    const offer = offerById(sheet.id);
    if (!offer) return null;
    const points = api.state.points;
    const reward = offer.kind === 'reward';
    const ready = !reward || points >= offer.points;
    return (
      <Sheet title={offer.title} onClose={close}>
        <div className="program">
          <p>{offer.detail}</p>
          <p className="muted">{offer.mode}</p>
          {offer.min ? <p>Minimum spend {money(offer.min)}.</p> : null}
          {offer.from ? (
            <p className="muted">
              Available from {offer.from}. Valid until {offer.until}.
            </p>
          ) : null}
          {!offer.from && offer.until ? <p className="muted">Valid until {offer.until}.</p> : null}
          {reward ? (
            <p>
              {points} of {offer.points} points.
            </p>
          ) : null}
          <h3>Terms</h3>
          {offer.terms.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        {reward ? (
          <button type="button" className="offer-use" disabled={!ready}>
            Redeem
          </button>
        ) : offer.amount ? (
          <button type="button" className="offer-use" onClick={() => api.applyVoucher(offer.id)}>
            Use Now
          </button>
        ) : (
          <button
            type="button"
            className="offer-use"
            onClick={() => {
              close();
              api.toast(`${offer.title} saved on this offer`);
            }}
          >
            Use Now
          </button>
        )}
      </Sheet>
    );
  }
  if (sheet.type === 'voucher') {
    const mode = api.state.mode;
    const subtotal = quote(api.state).subtotal;
    const offers = OFFER_VOUCHERS.filter((offer) => offer.channel === 'all' || offer.channel === mode);
    return (
      <Sheet title="Use vouchers" onClose={close} half>
        <div className="sheet-offers">
          {offers.map((offer) => (
            <OfferTicket
              key={offer.id}
              offer={offer}
              points={api.state.points}
              muted={!voucherReady(offer, api.state, subtotal)}
              onOpen={(item) => api.applyVoucher(item.id)}
            />
          ))}
        </div>
      </Sheet>
    );
  }
  if (sheet.type === 'extras') {
    const line = api.state.cart.find((entry) => entry.key === sheet.key);
    return (
      <Sheet title="Customise" onClose={close}>
        <ExtrasForm
          line={line}
          onSave={(extras) => api.setExtras(sheet.key, extras)}
        />
      </Sheet>
    );
  }
  if (sheet.type === 'outlet') {
    const outlet = getOutlet(sheet.id);
    if (!outlet) return null;
    return (
      <Sheet title={outlet.name} onClose={close}>
        <p>{outlet.address}</p>
        <p className="muted">{outlet.services.join(' · ')}</p>
        {outlet.phone ? <p>Phone {outlet.phone}</p> : null}
        <p className="muted">{distanceOf(outlet, api.state.locationAllowed).toFixed(1)} km away</p>
        <PrimaryButton onClick={() => api.selectOutlet(outlet.id)}>Order from here</PrimaryButton>
      </Sheet>
    );
  }
  if (sheet.type === 'dine-confirm') {
    return (
      <Sheet title="Confirm dine-in" onClose={close}>
        <p>You're ordering to eat in at {api.outlet.name}. We'll send this pretend order to that outlet.</p>
        <PrimaryButton onClick={api.confirmDine}>Confirm and order</PrimaryButton>
      </Sheet>
    );
  }
  if (sheet.type === 'dine-switch') {
    return (
      <Sheet title="Pickup only" onClose={close}>
        <p>{api.outlet.name} doesn't take dine-in orders. Switch to a dining room, or stay on pickup.</p>
        <PrimaryButton
          onClick={() => {
            close();
            api.go('outlets');
          }}
        >
          SWITCH OUTLET
        </PrimaryButton>
        <div style={{ height: 8 }} />
        <button className="btn ghost" onClick={() => api.setMode('pickup') || close()}>
          KEEP PICKUP
        </button>
      </Sheet>
    );
  }
  if (sheet.type === 'points') {
    const { points } = api.state;
    return (
      <Sheet title="My points" half onClose={close}>
        <div className="program">
          <p>You have {points} points.</p>
          <p>Earn 1 point for every $1 spent on a member order. Redeem 20 points for $1 off at checkout.</p>
          <p className="muted">{points} points will expire on 31 December 2026.</p>
          <h3>Terms</h3>
          <p>Points in this demo stay in this browser. Nothing is charged and no order is sent to a restaurant.</p>
          <p>Points are added when a member places an order. Points you redeem are taken off the balance at checkout.</p>
        </div>
      </Sheet>
    );
  }
  if (sheet.type === 'stamps') {
    const { stamps } = api.state;
    return (
      <Sheet title="My stamps" half onClose={close}>
        <div className="program">
          <p>You have {stamps} of 6 stamps.</p>
          <p>Earn 1 stamp for every serve of Popcorn Chicken. Collect all 6 and the reward lands in My Vouchers.</p>
          <h3>Qualifying items</h3>
          <ul>
            {stampItems().map((item) => (
              <li key={item.id}>
                {item.name}
                <em>{money(item.price)}</em>
              </li>
            ))}
          </ul>
          <h3>Terms</h3>
          <p>Only Popcorn Chicken counts. After the 6th stamp the count starts again and the reward is added to your vouchers.</p>
          <p>Stamps in this demo stay on this device.</p>
        </div>
      </Sheet>
    );
  }
  if (sheet.type === 'note') {
    const note = notificationById(sheet.id);
    if (!note) return null;
    const facts = typeof note.facts === 'function' ? note.facts(api.state) : note.facts;
    return (
      <Sheet title={note.title} onClose={close} half>
        <div className="sheet-note">
          <p className="note-when">{note.time}</p>
          <div className="program">
            <p>{note.detail}</p>
            <ul>
              {facts.map(([label, value]) => (
                <li key={label}>
                  {label}
                  <em>{value}</em>
                </li>
              ))}
            </ul>
            {note.id === 'stamps' ? (
              <>
                <h3>Qualifying items</h3>
                <ul>
                  {stampItems().map((item) => (
                    <li key={item.id}>
                      {item.name}
                      <em>{money(item.price)}</em>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
            <h3>Details</h3>
            {note.terms.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>
      </Sheet>
    );
  }
  if (sheet.type === 'delete') {
    return (
      <Sheet title="Delete account" onClose={close}>
        <p>This clears the demo profile, points and orders stored in this browser.</p>
        <PrimaryButton onClick={api.deleteAccount}>Delete</PrimaryButton>
      </Sheet>
    );
  }
  return null;
}

function TipForm({ onSave }) {
  const [value, setValue] = useReducer((_, next) => next, '');
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSave(Math.max(0, Number(value) || 0));
      }}
    >
      <div className="field">
        <input inputMode="decimal" aria-label="Tip amount" placeholder="0.00" value={value} onChange={(event) => setValue(event.target.value)} />
      </div>
      <PrimaryButton type="submit">Save tip</PrimaryButton>
    </form>
  );
}

function ExtrasForm({ line, onSave }) {
  const groups = optionGroups(getItem(line?.itemId));
  const initial = {};
  groups.forEach((entry) => {
    initial[entry.id] = {};
    entry.options.forEach((option) => {
      const found = line?.extras?.find((extra) => extra.id === option.id);
      if (found) initial[entry.id][option.id] = found.qty || 1;
    });
  });
  const [picked, setPicked] = useState(initial);
  return (
    <div>
      <OptionList groups={groups} picked={picked} onQty={(entry, optionId, qty) => setPicked((current) => setOptionQty(current, entry, optionId, qty))} />
      <PrimaryButton onClick={() => onSave(selectedExtras(groups, picked))}>Save</PrimaryButton>
    </div>
  );
}

function Confetti() {
  const colors = ['#fff6c8', '#ffe56b', '#ffd000', '#ffb000', '#fff', '#ffd000', '#ffe56b', '#ff7a3c', '#6ee07a', '#fff'];
  const crown = Array.from({ length: 120 }, (_, index) => {
    const spread = ((index * 37) % 120) / 119;
    const edge = spread ** 1.45;
    const side = index % 2 === 0 ? 1 : -1;
    return {
      x: `${(side * (5 + edge * 38)).toFixed(1)}%`,
      apex: `${(-4 + edge * 40 + (index % 5) * 1.6).toFixed(1)}%`,
      fall: `${(side * (6 + edge * 18)).toFixed(1)}%`,
      tilt: `${(side * edge * 32).toFixed(1)}deg`,
      delay: `${((index % 14) * 0.08).toFixed(2)}s`,
      time: `${(2.2 + (index % 6) * 0.16).toFixed(2)}s`,
      color: colors[index % colors.length],
      kind: index % 5 === 0 ? 'streak' : '',
    };
  });
  const jet = Array.from({ length: 84 }, (_, index) => {
    const side = index % 2 === 0 ? 1 : -1;
    const wobble = ((index * 13) % 17) / 16;
    return {
      x: `${(side * wobble * 6.5).toFixed(1)}%`,
      apex: `${(-8 + wobble * 10 + (index % 4) * 1.2).toFixed(1)}%`,
      fall: `${(side * (2 + wobble * 7)).toFixed(1)}%`,
      tilt: `${(side * wobble * 8).toFixed(1)}deg`,
      delay: `${((index % 7) * 0.07).toFixed(2)}s`,
      time: `${(2.05 + (index % 5) * 0.14).toFixed(2)}s`,
      color: colors[index % 6],
      kind: index % 3 === 0 ? 'streak' : 'core',
    };
  });
  const sparks = [...jet, ...crown];
  return (
    <div className="confetti" aria-hidden="true">
      <span className="anar-mouth" />
      {sparks.map((spark, index) => (
        <i
          key={index}
          className={spark.kind || undefined}
          style={{
            background: spark.color,
            '--c': spark.color,
            '--x': spark.x,
            '--apex': spark.apex,
            '--fall': spark.fall,
            '--tilt': spark.tilt,
            '--delay': spark.delay,
            '--time': spark.time,
          }}
        />
      ))}
    </div>
  );
}

