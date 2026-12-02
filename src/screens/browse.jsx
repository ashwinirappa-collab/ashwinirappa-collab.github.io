import { useEffect, useRef, useState } from 'react';
import { CATEGORIES, MENU, OFFER_VOUCHERS, PICKS, PROMOS, getCategory, getItem, groupChosen, itemsIn, optionGroups, optionQty, selectedExtras, setOptionQty } from '../data';
import { distanceOf, firstName, money, outletStatus, sortedOutlets } from '../logic';
import { AppleMark, BackButton, Empty, FoodArt, GoogleMark, Icon, PHOTOS, PROMO_PHOTO, PrimaryButton, ScreenHeader } from '../ui';

function qtyOf(cart, itemId) {
  return cart.filter((line) => line.itemId === itemId).reduce((sum, line) => sum + line.qty, 0);
}

export function ItemRow({ item, qty, onOpen, onAdd, onFav }) {
  return (
    <article className="item glass">
      {item.isNew ? <span className="badge">NEW</span> : null}
      <button className="food-hit" onClick={onOpen} aria-label={item.name}>
        <FoodArt kind={item.art} photo={item.photo} />
      </button>
      <button className="item-copy" onClick={onOpen}>
        <span className="item-main">
          <strong>{item.name}</strong>
          <span className="price">{item.price == null ? 'At the restaurant' : money(item.price)}</span>
        </span>
        {item.note ? <p>{item.note}</p> : null}
      </button>
      <span className="row-actions">
        {onFav ? (
          <button type="button" className="fav-heart" aria-label={`Remove ${item.name} from favourites`} onClick={onFav}>
            <Icon name="heart-fill" size={16} />
          </button>
        ) : null}
        {onAdd ? (
          <button className={qty ? 'add count' : 'add'} onClick={onAdd} aria-label={qty ? `${qty} in bag` : `Add ${item.name}`}>
            {qty || <Icon name="plus" size={18} />}
          </button>
        ) : null}
      </span>
    </article>
  );
}

export function Splash() {
  return (
    <section className="splash">
      <div>
        <img className="splash-logo" src="/images/texas-logo.png?v=2" alt="Texas Chicken" />
        <p>Welcome to the Texas Chicken app</p>
        <p>Earn points on every order</p>
      </div>
    </section>
  );
}

const slides = [
  {
    title: 'FREE Welcome Voucher',
    body: 'Welcome to Texas Chicken. Celebrate with a FREE credit of a Welcome Voucher. Redeem it on your next order.',
    photo: 'taco',
    headline: 'FREE',
    sub: 'WELCOME VOUCHER',
  },
  {
    title: 'Popcorn Chicken rewards',
    body: 'Buy 5 serves of Popcorn Chicken, get 1 free.',
    photo: 'meal',
    kicker: 'Texas Chicken',
    headline: 'BUY 5\nGET 1',
    sub: 'POPCORN CHICKEN',
  },
  {
    title: 'Earn 1 point per dollar spent',
    body: 'Every $1 rewards you with 1 point to spend on Texas Chicken.',
    photo: 'meal',
    kicker: 'Texas Chicken',
    headline: '1 POINT\nPER $1',
    sub: 'ON EVERY ORDER',
  },
];

export function Onboard({ api }) {
  const index = api.state.onboardIndex || 0;
  const setIndex = (next) => api.patch({ onboardIndex: next });
  const slide = slides[index];
  const last = index === slides.length - 1;
  return (
    <section className="onboard">
      <div className="slide-photo" style={{ backgroundImage: `url(${PHOTOS[slide.photo]})` }}>
        <div className="slide-shade" />
        <div className="slide-copy">
          {slide.kicker ? <div className="kicker">{slide.kicker}</div> : null}
          <h2>{slide.headline}</h2>
          <div className="subhead">{slide.sub}</div>
        </div>
      </div>
      <h3>{slide.title}</h3>
      <p className="blurb">{slide.body}</p>
      <div className="dots" role="tablist">
        {slides.map((entry, dot) => (
          <button key={entry.title} className={dot === index ? 'on' : ''} aria-label={`Slide ${dot + 1}`} onClick={() => setIndex(dot)} />
        ))}
      </div>
      <div style={{ marginTop: 'auto' }}>
        {last ? (
          <>
            <PrimaryButton onClick={() => api.finishOnboard({ name: 'signin' })}>Log in</PrimaryButton>
            <button className="btn text" style={{ width: '100%', marginTop: 8 }} onClick={() => api.guest()}>
              Continue as guest
            </button>
          </>
        ) : (
          <PrimaryButton onClick={() => setIndex(index + 1)}>Continue</PrimaryButton>
        )}
      </div>
    </section>
  );
}

function SocialSignIn({ api }) {
  const enter = () => api.signIn({ email: 'ashwin85j@gmail.com', name: 'Ashwin Irappa' });
  return (
    <>
      <button className="social" type="button" onClick={enter}>
        <GoogleMark /> Continue with Google
      </button>
      <button className="social apple" type="button" onClick={enter}>
        <AppleMark /> Continue with Apple
      </button>
    </>
  );
}

function AuthShell({ api, children, foot }) {
  return (
    <section className="page-pad fill auth">
      <BackButton onClick={api.back} />
      {children}
      {foot}
    </section>
  );
}

export function SignIn({ api }) {
  const [email, setEmail] = useState('ashwin85j@gmail.com');
  const [password, setPassword] = useState('gygdemo');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const ready = email.includes('@') && password.length >= 4;
  const submit = (event) => {
    event.preventDefault();
    if (!ready) {
      setError('Enter your email and password.');
      return;
    }
    api.signIn({ email });
  };
  return (
    <AuthShell
      api={api}
      foot={
        <p className="legal">
          By continuing and creating an account, you agree to our{' '}
          <button className="btn text" type="button" onClick={() => api.go('doc', { doc: 'terms' })}>
            Terms & Conditions
          </button>{' '}
          and acknowledge that you have been informed of our{' '}
          <button className="btn text" type="button" onClick={() => api.go('doc', { doc: 'privacy' })}>
            Privacy Policy
          </button>
          .
        </p>
      }
    >
      <form onSubmit={submit}>
        <h1 className="hello">Hello</h1>
        <p className="muted">Please enter your email & password to sign in</p>
        <div className="field" style={{ marginTop: 16 }}>
          <input aria-label="Email" placeholder="Email" value={email} onChange={(event) => setEmail(event.target.value)} />
        </div>
        <div className="password">
          <input
            aria-label="Password"
            placeholder="Password"
            type={show ? 'text' : 'password'}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <button type="button" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow((value) => !value)}>
            <Icon name={show ? 'eye-off' : 'eye'} size={18} />
          </button>
        </div>
        <p className="right">
          <button className="btn text" type="button" onClick={() => api.go('forgot')}>
            Forgot password?
          </button>
        </p>
        {error ? <p className="form-error">{error}</p> : null}
        <PrimaryButton type="submit" disabled={!ready}>
          Sign in
        </PrimaryButton>
        <div className="or">or</div>
        <SocialSignIn api={api} />
        <p className="auth-switch">
          Don't have an account?{' '}
          <button className="btn text" type="button" onClick={() => api.go('signup')}>
            Sign up
          </button>
        </p>
      </form>
    </AuthShell>
  );
}

export function SignUp({ api }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const ready = name.trim().length > 1 && email.includes('@') && password.length >= 4;
  return (
    <AuthShell api={api}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (!ready) {
            setError('Add your name, email and a password of at least 4 characters.');
            return;
          }
          api.signIn({ email, name: name.trim() });
        }}
      >
        <h1 className="hello">Join Texas Chicken</h1>
        <p className="muted">Create an account and your welcome voucher is ready at checkout.</p>
        <div className="field" style={{ marginTop: 16 }}>
          <input aria-label="Name" placeholder="Name" value={name} onChange={(event) => setName(event.target.value)} />
        </div>
        <div className="field">
          <input aria-label="Email" placeholder="Email" value={email} onChange={(event) => setEmail(event.target.value)} />
        </div>
        <div className="field">
          <input aria-label="Password" placeholder="Password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
        </div>
        {error ? <p className="form-error">{error}</p> : null}
        <PrimaryButton type="submit" disabled={!ready}>
          Sign up
        </PrimaryButton>
        <div className="or">or</div>
        <SocialSignIn api={api} />
        <p className="center" style={{ marginTop: 16 }}>
          Already have an account?{' '}
          <button className="btn text" type="button" onClick={api.back}>
            Sign In
          </button>
        </p>
      </form>
    </AuthShell>
  );
}

export function Forgot({ api }) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  return (
    <AuthShell api={api}>
      <h1 className="hello">Reset</h1>
      <p className="muted">We'll email a reset link for this demo account. No message actually leaves your phone.</p>
      <div className="field" style={{ marginTop: 16 }}>
        <input aria-label="Email" placeholder="Email" value={email} onChange={(event) => setEmail(event.target.value)} />
      </div>
      {sent ? <p className="fine">Reset link noted for {email || 'your email'}.</p> : null}
      <PrimaryButton
        disabled={!email.includes('@')}
        onClick={() => {
          setSent(true);
          api.toast('Reset link sent');
        }}
      >
        Send link
      </PrimaryButton>
    </AuthShell>
  );
}

export function LocationAsk({ api }) {
  const name = firstName(api.state.user);
  return (
    <section className="location">
      <div className="location-body">
        <div>
          <div className="pin-wrap">
            <Icon name="pin" size={32} />
          </div>
          <h1>Hi, {name}</h1>
          <p className="muted">
            We need your background location to improve accuracy — like delivery time estimates and nearby offers tailored for you.
          </p>
        </div>
      </div>
      <PrimaryButton onClick={api.allowLocation}>Allow</PrimaryButton>
      <div style={{ height: 10 }} />
      <button className="btn ghost" onClick={api.skipLocation}>
        Do it later
      </button>
    </section>
  );
}

export function Reel({ api }) {
  const start = Math.max(0, PICKS.findIndex((pick) => pick.id === api.state.sheet.id));
  const [index, setIndex] = useState(start);
  const [muted, setMuted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const videoRef = useRef(null);
  const rootRef = useRef(null);
  const drag = useRef(null);
  const settleTimer = useRef(0);
  const pick = PICKS[index];
  const previous = PICKS[(index - 1 + PICKS.length) % PICKS.length];
  const next = PICKS[(index + 1) % PICKS.length];

  useEffect(() => () => window.clearTimeout(settleTimer.current), []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = muted;
    setPaused(false);
    setProgress(0);
    const attempt = video.play();
    if (attempt) {
      attempt.catch(() => {
        video.muted = true;
        setMuted(true);
        video.play().catch(() => {});
      });
    }
  }, [index]);

  useEffect(() => {
    const video = videoRef.current;
    if (video) video.muted = muted;
  }, [muted]);

  const finish = (dy, dt) => {
    const height = rootRef.current?.clientHeight || 700;
    const velocity = dy / Math.max(dt, 1);
    if (Math.abs(dy) < 14) {
      setDragging(false);
      setOffset(0);
      const video = videoRef.current;
      if (!video) return;
      if (video.paused) {
        video.play().catch(() => {});
        setPaused(false);
      } else {
        video.pause();
        setPaused(true);
      }
      return;
    }
    const goNext = dy < -Math.min(88, height * 0.16) || velocity < -0.45;
    const goPrev = dy > Math.min(88, height * 0.16) || velocity > 0.45;
    if (!goNext && !goPrev) {
      setDragging(false);
      setOffset(0);
      return;
    }
    const direction = goNext ? 1 : -1;
    setDragging(false);
    setOffset(direction === 1 ? -height : height);
    window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(() => {
      setIndex((current) => (current + direction + PICKS.length) % PICKS.length);
      setDragging(true);
      setOffset(0);
      window.requestAnimationFrame(() => setDragging(false));
    }, 240);
  };

  const onPointerDown = (event) => {
    if (event.target.closest('button')) return;
    window.clearTimeout(settleTimer.current);
    drag.current = { y: event.clientY, id: event.pointerId, t: performance.now() };
    setDragging(true);
    try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* untrusted events */ }
  };

  const onPointerMove = (event) => {
    const startPoint = drag.current;
    if (!startPoint || startPoint.id !== event.pointerId) return;
    setOffset(event.clientY - startPoint.y);
  };

  const onPointerUp = (event) => {
    const startPoint = drag.current;
    drag.current = null;
    if (!startPoint || startPoint.id !== event.pointerId) {
      setDragging(false);
      setOffset(0);
      return;
    }
    finish(event.clientY - startPoint.y, performance.now() - startPoint.t);
  };

  return (
    <div
      className="reel"
      ref={rootRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <div
        className="reel-stage"
        style={{
          transform: `translate3d(0, ${offset}px, 0)`,
          transition: dragging ? 'none' : 'transform 0.24s ease',
        }}
      >
        {[previous, pick, next].map((item, slot) => (
          <article key={`${item.id}-${slot}`} className="reel-slide" style={{ transform: `translateY(${(slot - 1) * 100}%)` }}>
            <video
              ref={slot === 1 ? videoRef : undefined}
              src={item.video}
              loop
              muted={slot !== 1 || muted}
              playsInline
              autoPlay
              preload="auto"
              onTimeUpdate={slot === 1 ? (event) => {
                const video = event.currentTarget;
                if (video.duration) setProgress(video.currentTime / video.duration);
              } : undefined}
            />
            <div className="reel-caption">
              <b>{item.caption}</b>
              {slot === 1 ? <span>Swipe up for the next reel</span> : null}
            </div>
          </article>
        ))}
      </div>
      <div className="reel-progress" aria-hidden="true">
        <i style={{ width: `${progress * 100}%` }} />
      </div>
      <div className="reel-top">
        <button className="reel-btn" aria-label="Close" onClick={() => api.sheet(null)}>
          <Icon name="close" size={20} />
        </button>
        <button className="reel-btn" aria-label={muted ? 'Unmute' : 'Mute'} onClick={() => setMuted((value) => !value)}>
          {muted ? 'Muted' : 'Sound'}
        </button>
      </div>
      {paused ? <span className="reel-pause">Paused</span> : null}
    </div>
  );
}

function ModeSwitch({ api }) {
  const mode = api.state.mode;
  return (
    <div className="mode-switch">
      <button type="button" className={mode === 'pickup' ? 'on' : ''} onClick={() => api.setMode('pickup')}>
        Pickup
      </button>
      <button type="button" className={mode === 'dinein' ? 'on' : ''} onClick={() => api.setMode('dinein')}>
        Dine-in
      </button>
      <button type="button" className={mode === 'delivery' ? 'on' : ''} onClick={() => api.setMode('delivery')}>
        Delivery
      </button>
    </div>
  );
}

const DEMO_TABLES = [14, 22, 8, 5, 19];

function nextTable(current) {
  const index = DEMO_TABLES.indexOf(current);
  return DEMO_TABLES[(index + 1) % DEMO_TABLES.length];
}

function menuLockTop(scroller) {
  if (!scroller) return 0;
  const next = scroller.querySelector('.mode-block') || scroller.querySelector('.home .mode-switch') || scroller.querySelector('.vouchers');
  if (!next) return 0;
  const status = scroller.closest('.phone')?.querySelector('.ios-status');
  const statusVisible = status && getComputedStyle(status).display !== 'none';
  const visibleTop = statusVisible ? Math.max(0, status.getBoundingClientRect().bottom - scroller.getBoundingClientRect().top) : 0;
  const nextTop = next.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
  return Math.max(0, nextTop - visibleTop);
}

export function Home({ api }) {
  const { state } = api;
  const promo = PROMOS[state.promoIndex % PROMOS.length];
  const promoPhoto = promo.photo || PHOTOS[PROMO_PHOTO[promo.id]] || '/images/texas-hero.jpg';
  const category = getCategory(state.categoryId) || CATEGORIES[0];
  const catsRef = useRef(null);
  const heroRef = useRef(null);
  const picksRef = useRef(null);
  const menuListRef = useRef(null);
  const skipPickClick = useRef(false);
  const openReel = useRef(() => {});
  const pinCat = useRef(null);
  openReel.current = (id) => api.sheet({ type: 'reel', id });
  useEffect(() => {
    const row = picksRef.current;
    if (!row) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let last = performance.now();
    let paused = false;
    let pos = 0;
    let drag = null;
    let resumeTimer = 0;
    const apply = () => {
      const half = row.scrollWidth / 2;
      if (half > 1) {
        while (pos < 0) pos += half;
        while (pos >= half) pos -= half;
      }
      row.scrollLeft = pos;
    };
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!reduce && !paused) {
        const half = row.scrollWidth / 2;
        if (half > 0) pos += (half / 44) * dt;
      }
      apply();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    const hold = () => {
      paused = true;
      window.clearTimeout(resumeTimer);
    };
    const release = () => {
      if (reduce) return;
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => {
        paused = false;
        last = performance.now();
      }, 700);
    };
    const onPointerDown = (event) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      skipPickClick.current = false;
      hold();
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY, origin: pos, moved: false, axis: null };
    };
    const onPointerMove = (event) => {
      if (!drag || drag.id !== event.pointerId) return;
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      if (!drag.axis) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        drag.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      }
      if (drag.axis !== 'x') return;
      if (!drag.moved) {
        try { row.setPointerCapture(event.pointerId); } catch { /* untrusted events */ }
      }
      drag.moved = true;
      if (event.cancelable) event.preventDefault();
      pos = drag.origin - dx;
      apply();
    };
    const onPointerUp = (event) => {
      if (!drag || drag.id !== event.pointerId) return;
      const moved = drag.moved;
      try { row.releasePointerCapture(event.pointerId); } catch { /* already released */ }
      drag = null;
      release();
      if (moved) {
        skipPickClick.current = true;
        return;
      }
      const hit = document.elementFromPoint(event.clientX, event.clientY);
      const button = hit?.closest?.('.pick');
      const id = button?.dataset.pickId;
      if (id && row.contains(button)) {
        skipPickClick.current = true;
        openReel.current(id);
      }
    };
    const onWheel = (event) => {
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : 0;
      if (!delta) return;
      event.preventDefault();
      hold();
      pos += delta;
      apply();
      release();
    };
    row.addEventListener('pointerdown', onPointerDown);
    row.addEventListener('pointermove', onPointerMove);
    row.addEventListener('pointerup', onPointerUp);
    row.addEventListener('pointercancel', onPointerUp);
    row.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(resumeTimer);
      row.removeEventListener('pointerdown', onPointerDown);
      row.removeEventListener('pointermove', onPointerMove);
      row.removeEventListener('pointerup', onPointerUp);
      row.removeEventListener('pointercancel', onPointerUp);
      row.removeEventListener('wheel', onWheel);
    };
  }, [state.mode, state.dinePhase]);
  useEffect(() => {
    const video = heroRef.current;
    if (!video) return undefined;
    video.currentTime = 0;
    const play = video.play();
    if (play?.catch) play.catch(() => {});
    return undefined;
  }, [promo.id, state.dinePhase]);
  useEffect(() => {
    const row = catsRef.current;
    const chosen = row?.querySelector('[aria-selected="true"]');
    if (!row || !chosen) return;
    const left = chosen.offsetLeft - (row.clientWidth - chosen.offsetWidth) / 2;
    row.scrollTo({ left: Math.max(0, left) });
  }, [category.id]);
  useEffect(() => {
    if (!state.menuFocus || (state.mode === 'dinein' && state.dinePhase !== 'menu')) return;
    const scroller = document.querySelector('.phone .scroll');
    const list = menuListRef.current;
    if (scroller) scroller.scrollTo({ top: menuLockTop(scroller) });
    if (list) list.scrollTop = 0;
    api.patch({ menuFocus: 0 });
  }, [state.menuFocus, state.mode, state.dinePhase]);
  useEffect(() => {
    const scroller = document.querySelector('.phone .scroll');
    const list = menuListRef.current;
    const picks = picksRef.current;
    const bar = catsRef.current;
    if (!scroller || !list || !picks || !bar) return undefined;

    const measure = () => {
      const stop = menuLockTop(scroller);
      const catsBottom = bar.getBoundingClientRect().bottom - scroller.getBoundingClientRect().top + scroller.scrollTop;
      const height = Math.max(220, scroller.clientHeight - (catsBottom - stop));
      list.style.height = `${Math.round(height)}px`;
    };
    const pageStop = () => menuLockTop(scroller);

    const syncCategory = () => {
      const sections = [...list.querySelectorAll('[data-menu-cat]')];
      if (!sections.length) return;
      const line = list.getBoundingClientRect().top + 12;
      let current = sections[0].dataset.menuCat;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) current = section.dataset.menuCat;
      }
      if (pinCat.current) {
        if (current === pinCat.current) pinCat.current = null;
        return;
      }
      if (current && current !== state.categoryId) api.patch({ categoryId: current });
    };

    measure();
    const observer = new ResizeObserver(() => measure());
    observer.observe(scroller);

    let touch = null;
    const onTouchStart = (event) => {
      const point = event.touches[0];
      if (!point) return;
      touch = { x: point.clientX, y: point.clientY, axis: null };
    };
    const onTouchMove = (event) => {
      const point = event.touches[0];
      if (!touch || !point) return;
      const dx = point.clientX - touch.x;
      const dy = touch.y - point.clientY;
      touch.x = point.clientX;
      touch.y = point.clientY;
      if (!touch.axis) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        touch.axis = Math.abs(dy) > Math.abs(dx) ? 'y' : 'x';
      }
      if (touch.axis !== 'y') return;
      const stop = pageStop();
      if (dy > 0 && scroller.scrollTop >= stop - 1) {
        scroller.scrollTop = stop;
        list.scrollTop += dy;
        if (event.cancelable) event.preventDefault();
      } else if (dy < 0 && list.scrollTop > 0) {
        list.scrollTop = Math.max(0, list.scrollTop + dy);
        if (event.cancelable) event.preventDefault();
      }
    };
    const onTouchEnd = () => {
      touch = null;
    };
    const onWheel = (event) => {
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      const stop = pageStop();
      if (event.deltaY > 0 && scroller.scrollTop >= stop - 1) {
        scroller.scrollTop = stop;
        list.scrollTop += event.deltaY;
        event.preventDefault();
      } else if (event.deltaY < 0 && list.scrollTop > 0) {
        list.scrollTop = Math.max(0, list.scrollTop + event.deltaY);
        event.preventDefault();
      }
    };
    const clampPage = () => {
      const stop = pageStop();
      if (scroller.scrollTop > stop + 1) scroller.scrollTop = stop;
    };

    list.addEventListener('scroll', syncCategory, { passive: true });
    scroller.addEventListener('scroll', clampPage, { passive: true });
    scroller.addEventListener('touchstart', onTouchStart, { passive: true });
    scroller.addEventListener('touchmove', onTouchMove, { passive: false });
    scroller.addEventListener('touchend', onTouchEnd);
    scroller.addEventListener('touchcancel', onTouchEnd);
    scroller.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      observer.disconnect();
      list.removeEventListener('scroll', syncCategory);
      scroller.removeEventListener('scroll', clampPage);
      scroller.removeEventListener('touchstart', onTouchStart);
      scroller.removeEventListener('touchmove', onTouchMove);
      scroller.removeEventListener('touchend', onTouchEnd);
      scroller.removeEventListener('touchcancel', onTouchEnd);
      scroller.removeEventListener('wheel', onWheel);
    };
  }, [state.mode, state.categoryId, state.dinePhase]);
  const outlet = api.outlet;
  const place = outlet.name.replace(/^Texas Chicken -\s*/, '');
  if (state.mode === 'dinein' && state.dinePhase === 'ticket') {
    const room = outlet.name.replace(/\s*-\s*/, ' ');
    return (
      <section className="home table-ticket">
        <div className="table-ticket-copy">
          <p className="table-ticket-kicker">{room}</p>
          <strong className="table-ticket-num">{state.tableNo}</strong>
          <p className="table-ticket-label">Table {state.tableNo}</p>
        </div>
        <button
          type="button"
          className="btn primary"
          onClick={() => api.patch({ dinePhase: 'menu', dineConfirmed: true, menuFocus: Date.now() })}
        >
          Order now
        </button>
      </section>
    );
  }
  if (state.mode === 'dinein' && state.dinePhase !== 'menu') {
    const changing = Boolean(state.tableNo);
    return (
      <section className="home dine-scan">
        <ModeSwitch api={api} />
        <div className="scan-stage">
          <div className="scan-frame">
            <span />
            <span />
            <span />
            <span />
            <button
              type="button"
              className="scan-hit"
              aria-label={changing ? 'Scan again' : 'Scan QR code'}
              onClick={() => {
                if (!state.tableNo) {
                  api.patch({ tableNo: DEMO_TABLES[0], dinePhase: 'ticket' });
                  return;
                }
                api.patch({ tableNo: nextTable(state.tableNo), dinePhase: 'menu', menuFocus: Date.now() });
              }}
            >
              <Icon name="qr" size={72} />
            </button>
          </div>
          <h1>{changing ? 'Scan again' : 'Scan QR code'}</h1>
          <p>{changing ? 'Tap the code to switch tables.' : 'Point the camera at the code on your table.'}</p>
        </div>
      </section>
    );
  }
  return (
    <section className="home">
      <div className="hero" style={promo.video ? undefined : { backgroundImage: `url(${promoPhoto})` }}>
        {promo.video ? (
          <video
            key={promo.id}
            ref={heroRef}
            className="hero-video"
            src={promo.video}
            poster={promoPhoto}
            muted
            playsInline
            autoPlay
            onEnded={() => {
              if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
              api.patch({ promoIndex: (state.promoIndex + 1) % PROMOS.length });
            }}
          />
        ) : null}
        <div className="hero-shade" />
        <div className="hero-bar">
          <button className="hero-loc-hit" onClick={() => api.go('outlets')}>
            <span className="hero-loc-title">
              <Icon name="pin" size={16} />
              <b>{place}</b>
              <Icon name="chevron" size={16} />
            </span>
          </button>
          <button className="hero-schedule" onClick={() => api.go('outlets')}>
            Schedule
          </button>
          <span className="hero-icons">
            <button className="icon-btn plain" aria-label="Search" onClick={() => api.go('search')}>
              <Icon name="search" size={20} />
            </button>
            <button className="icon-btn plain" aria-label="Favourites" onClick={() => api.go('favourites')}>
              <Icon name="heart" size={20} />
            </button>
          </span>
        </div>
      </div>
      <article className="promo-card glass">
        <div>
          <h3>{promo.cardTitle}</h3>
          <p>{promo.cardSub}</p>
        </div>
        <button className="btn primary" onClick={() => api.go('promo', { promoId: promo.id })}>
          Read more
        </button>
      </article>
      <div className="dots">
        {PROMOS.map((entry, index) => (
          <button key={entry.id} className={index === state.promoIndex % PROMOS.length ? 'on' : ''} aria-label={entry.cardTitle} onClick={() => api.patch({ promoIndex: index })} />
        ))}
      </div>
      <div className="picks">
        <div className="picks-row" ref={picksRef}>
          <div className="picks-track">
            {[...PICKS, ...PICKS].map((pick, index) => (
              <button
                key={`${pick.id}-${index}`}
                className="pick"
                data-pick-id={pick.id}
                aria-hidden={index >= PICKS.length}
                tabIndex={index >= PICKS.length ? -1 : undefined}
                onClick={(event) => {
                  if (skipPickClick.current) {
                    skipPickClick.current = false;
                    event.preventDefault();
                    return;
                  }
                  api.sheet({ type: 'reel', id: pick.id });
                }}
              >
                <video src={pick.video} muted loop playsInline autoPlay preload="auto" />
                <span>{pick.caption}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="vouchers">
        {OFFER_VOUCHERS.map((offer) => (
          <button
            key={offer.id}
            type="button"
            className={offer.id === 'six' ? 'voucher hot' : 'voucher'}
            onClick={() => api.sheet({ type: 'offer', id: offer.id })}
          >
            <span className="voucher-top">
              {offer.kind === 'reward' ? (
                <svg className="voucher-ticket" viewBox="0 0 18 14" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M1.2 3.1A1.6 1.6 0 0 1 2.8 1.5h12.4A1.6 1.6 0 0 1 16.8 3.1v1.2a1.7 1.7 0 0 0 0 3.2v1.4a1.6 1.6 0 0 1-1.6 1.6H2.8a1.6 1.6 0 0 1-1.6-1.6V7.5a1.7 1.7 0 0 0 0-3.2V3.1z"
                  />
                  <path stroke="#fff" strokeWidth="1" strokeDasharray="1.15 1.25" d="M9 3.1v7.6" />
                </svg>
              ) : (
                <span className="voucher-badge">%</span>
              )}
              <b>{offer.shortTitle}</b>
            </span>
            <span className="voucher-foot">{offer.shortDetail}</span>
          </button>
        ))}
      </div>
      <div id="home-menu">
      <div className="mode-block">
        {state.mode === 'dinein' && state.tableNo ? (
          <div className="table-patch">
            <Icon name="table" size={26} />
            <span>Table {state.tableNo}</span>
            <button type="button" aria-label="Scan again" onClick={() => api.patch({ dinePhase: 'scan' })}>
              <Icon name="qr" size={16} />
            </button>
          </div>
        ) : null}
        <ModeSwitch api={api} />
      </div>
      <div className="cat-sticky">
      <div className="cat-row" ref={catsRef} role="tablist" aria-label="Menu">
        {CATEGORIES.map((entry) => (
          <button
            key={entry.id}
            type="button"
            role="tab"
            aria-selected={entry.id === category.id}
            className={entry.id === category.id ? 'on' : ''}
            onClick={() => {
              const scroller = document.querySelector('.phone .scroll');
              const list = menuListRef.current;
              const section = document.getElementById(`menu-cat-${entry.id}`);
              pinCat.current = entry.id;
              window.setTimeout(() => {
                if (pinCat.current === entry.id) pinCat.current = null;
              }, 800);
              api.patch({ categoryId: entry.id });
              if (scroller) scroller.scrollTo({ top: menuLockTop(scroller), behavior: 'smooth' });
              if (list && section) {
                const top = section.getBoundingClientRect().top - list.getBoundingClientRect().top + list.scrollTop;
                list.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
              }
            }}
          >
            {entry.name}
          </button>
        ))}
      </div>
      </div>
      <div className="menu-list" ref={menuListRef}>
      {CATEGORIES.map((entry) => {
        const group = itemsIn(entry.id);
        return (
          <section key={entry.id} id={`menu-cat-${entry.id}`} data-menu-cat={entry.id}>
            <div className="section-label">
              {entry.name}
              <span>
                {group.length} {group.length === 1 ? 'item' : 'items'}
              </span>
            </div>
            {group.map((item) => (
              <ItemRow
                key={item.id}
                item={item}
                qty={qtyOf(state.cart, item.id)}
                onOpen={() => api.go('product', { itemId: item.id })}
                onAdd={() => (item.price == null ? api.toast('This one is priced at the restaurant') : api.add(item.id))}
              />
            ))}
          </section>
        );
      })}
      </div>
      </div>
    </section>
  );
}

export function OutletCard({ api, when = null }) {
  const outlet = api.outlet;
  const modeLabel = api.state.mode === 'dinein' ? 'Dine in at' : api.state.mode === 'delivery' ? 'Delivery from' : 'Pickup at';
  return (
    <div className="outlet-card glass">
      <button type="button" className="outlet-main" onClick={() => api.go('outlets')}>
        <span className="store-badge">
          <Icon name="store" size={18} />
        </span>
        <span className="outlet-copy">
          <p className="kicker-row">
            {modeLabel} • {distanceOf(outlet, api.state.locationAllowed).toFixed(1)} km
          </p>
          <strong>{outlet.name}</strong>
        </span>
        <Icon name="chevron" size={18} />
      </button>
      {when}
    </div>
  );
}

export function Outlets({ api }) {
  const query = api.state.outletQuery.toLowerCase();
  const list = sortedOutlets(api.outlets, api.state.locationAllowed).filter((outlet) => {
    const blob = `${outlet.name} ${outlet.address}`.toLowerCase();
    if (query && !blob.includes(query)) return false;
    if (api.state.mode === 'dinein' && !outlet.services.includes('Dine-in')) return false;
    return true;
  });
  return (
    <section>
      <ScreenHeader
        title="Outlets"
        onBack={api.back}
        extra={
          <button className="icon-btn" aria-label="Search outlets" onClick={() => api.patch({ outletQuery: api.state.outletQuery ? '' : ' ' })}>
            <Icon name="search" size={18} />
          </button>
        }
      />
      <div className="searchbar">
        <input
          aria-label="Search outlets"
          placeholder="Search outlets"
          value={api.state.outletQuery.trim()}
          onChange={(event) => api.patch({ outletQuery: event.target.value })}
        />
      </div>
      <div className="outlet-head">
        <h2>{api.state.mode === 'dinein' ? 'DINE-IN' : api.state.mode === 'delivery' ? 'DELIVERY' : 'PICKUP'}</h2>
        <span>{list.length} Outlets</span>
      </div>
      {list.map((outlet) => {
        const status = outletStatus(outlet);
        const km = distanceOf(outlet, api.state.locationAllowed);
        const nearest = list[0]?.id === outlet.id;
        return (
          <article key={outlet.id} className="outlet-block glass">
            <button className="outlet-top" style={{ width: '100%', background: 'none', border: 0, padding: 0, textAlign: 'left' }} onClick={() => api.selectOutlet(outlet.id)}>
              <strong>{outlet.name}</strong>
              <span className="near">
                {km.toFixed(1)} km
                {nearest ? <><br />Nearest</> : null}
              </span>
            </button>
            <p className="muted">{outlet.address}</p>
            <div className="tag">
              <Icon name="bag" size={14} /> {outlet.services.join(' · ')}
            </div>
            <div className="inline">
              <span className={status.open ? 'open-pill' : 'open-pill closed'}>{status.open ? 'Open' : 'Closed'}</span>
              <span className="muted">{status.label}</span>
              <button className="icon-btn plain" aria-label={`Info for ${outlet.name}`} onClick={() => api.sheet({ type: 'outlet', id: outlet.id })}>
                <Icon name="info" size={18} />
              </button>
            </div>
          </article>
        );
      })}
    </section>
  );
}

export function OptionList({ groups, picked, onQty }) {
  return groups.map((entry) => (
    <div key={entry.id} id={`opt-${entry.id}`} className="opt-group">
      <div className="opt-head">
        {entry.title}
        <span>{entry.hint}</span>
      </div>
      {entry.options.map((option) => {
        const count = optionQty(picked, entry.id, option.id);
        const countable = entry.kind === 'multi' && option.price > 0;
        if (countable) {
          return (
            <div key={option.id} className="opt-row">
              <span className="opt-name">{option.name}</span>
              <span className="opt-price">+{money(option.price)}</span>
              <span className="opt-qty">
                {count > 1 ? (
                  <button type="button" className="add count" aria-label={`Less ${option.name}`} onClick={() => onQty(entry, option.id, count - 1)}>
                    <Icon name="minus" size={14} />
                  </button>
                ) : null}
                {count === 1 ? (
                  <button type="button" className="add count" aria-label={`Remove ${option.name}`} onClick={() => onQty(entry, option.id, 0)}>
                    <Icon name="trash" size={14} />
                  </button>
                ) : null}
                {count > 0 ? <span className="opt-count">{count}</span> : null}
                <button
                  type="button"
                  className="add"
                  aria-label={`Add ${option.name}`}
                  disabled={count >= 9}
                  onClick={() => onQty(entry, option.id, count + 1)}
                >
                  <Icon name="plus" size={16} />
                </button>
              </span>
            </div>
          );
        }
        return (
          <button
            key={option.id}
            type="button"
            className={count ? 'opt-row on' : 'opt-row'}
            aria-pressed={count > 0}
            onClick={() => onQty(entry, option.id, count ? 0 : 1)}
          >
            <span className="opt-name">{option.name}</span>
            {option.price ? <span className="opt-price">+{money(option.price)}</span> : null}
            <i className={entry.kind === 'single' ? 'opt-radio' : 'opt-box'} aria-hidden="true" />
          </button>
        );
      })}
    </div>
  ));
}

export function Product({ api }) {
  const item = getItem(api.screen.itemId);
  const [qty, setQty] = useState(1);
  const [picked, setPicked] = useState({});
  if (!item) return null;
  const groups = optionGroups(item);
  const extras = selectedExtras(groups, picked);
  const extraCost = extras.reduce((sum, option) => sum + option.price * option.qty, 0);
  const total = item.price == null ? null : (item.price + extraCost) * qty;
  const loved = api.state.favs.includes(item.id);
  return (
    <section className="fill product">
      <div style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', top: 14, left: 14, zIndex: 2 }}>
          <BackButton onClick={api.back} />
        </div>
        <button className="icon-btn heart-float" aria-label="Favourite" onClick={() => api.toggleFav(item.id)}>
          <Icon name={loved ? 'heart-fill' : 'heart'} size={18} />
        </button>
        {item.isNew ? <span className="badge">NEW</span> : null}
        <FoodArt kind={item.art} photo={item.photo} large />
      </div>
      <div className="product-copy">
        <div className="item-main">
          <h2>{item.name}</h2>
          <strong className="price">{item.price == null ? 'At the restaurant' : money(item.price)}</strong>
        </div>
        {item.note ? <p className="muted">{item.note}</p> : null}
        <OptionList groups={groups} picked={picked} onQty={(entry, optionId, next) => setPicked((current) => setOptionQty(current, entry, optionId, next))} />
      </div>
      <div className="dock">
        <div className="pdp-bar">
          <div className="qty">
            <button onClick={() => setQty((value) => Math.max(1, value - 1))} aria-label="Decrease">−</button>
            <span>{qty}</span>
            <button onClick={() => setQty((value) => value + 1)} aria-label="Increase">+</button>
          </div>
          <PrimaryButton
            onClick={() => {
              const missing = groups.find((entry) => entry.required && !groupChosen(picked, entry.id));
              if (missing) {
                document.getElementById(`opt-${missing.id}`)?.scrollIntoView({ block: 'center' });
                api.toast(missing.title);
                return;
              }
              if (item.price == null) {
                api.toast('This one is priced at the restaurant');
                return;
              }
              api.add(item.id, qty, extras);
              api.back();
            }}
          >
            <span>Add</span>
            <span>{total == null ? 'At the restaurant' : money(total)}</span>
          </PrimaryButton>
        </div>
      </div>
    </section>
  );
}

function openPickupMenu(api) {
  api.patch({ mode: 'pickup', categoryId: CATEGORIES[0].id, menuFocus: Date.now() });
  api.tab('home');
}

export function Favourites({ api }) {
  const items = api.state.favs.map((id) => getItem(id)).filter(Boolean);
  return (
    <section className="favourites">
      <ScreenHeader title="Favourites" onBack={api.back} />
      {items.length === 0 ? (
        <Empty icon="heart" title="No favourites yet" body="Open a dish and tap the heart. It stays on this phone." />
      ) : (
        <div className="fav-list">
          {items.map((item) => (
            <ItemRow
              key={item.id}
              item={item}
              onOpen={() => api.go('product', { itemId: item.id })}
              onFav={() => api.toggleFav(item.id)}
            />
          ))}
        </div>
      )}
      <div className="fav-dock">
        <button type="button" className="fav-browse" onClick={() => openPickupMenu(api)}>
          Browse menu
        </button>
      </div>
    </section>
  );
}

function rememberSearch(api, term) {
  const clean = term.trim();
  if (clean.length < 2) return;
  const recent = api.state.recentSearches || [];
  const next = [clean, ...recent.filter((entry) => entry.toLowerCase() !== clean.toLowerCase())].slice(0, 8);
  api.patch({ recentSearches: next });
}

export function Search({ api }) {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const recent = api.state.recentSearches || [];
  const matches = q ? MENU.filter((item) => item.name.toLowerCase().includes(q)).slice(0, 8) : [];
  return (
    <section className="search-page">
      <ScreenHeader title="Search" onBack={api.back} />
      <form
        className="searchbar"
        onSubmit={(event) => {
          event.preventDefault();
          rememberSearch(api, query);
        }}
      >
        <Icon name="search" size={18} />
        <input
          autoFocus
          aria-label="Search the menu"
          placeholder="Search burritos, tacos, coffee"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </form>
      {!q && recent.length ? (
        <>
          <div className="suggest-label">Recent</div>
          {recent.map((term) => (
            <button key={term} type="button" className="suggest" onClick={() => setQuery(term)}>
              <Icon name="clock" size={16} />
              <span>{term}</span>
            </button>
          ))}
        </>
      ) : null}
      {q && matches.length === 0 ? <Empty icon="search" title="No matches" body="Try chicken, popcorn, starbox or wrap." /> : null}
      {matches.map((item) => (
        <button
          key={item.id}
          type="button"
          className="suggest"
          onClick={() => {
            rememberSearch(api, query);
            api.go('product', { itemId: item.id });
          }}
        >
          <Icon name="search" size={16} />
          <span>{item.name}</span>
          <em>{money(item.price)}</em>
        </button>
      ))}
    </section>
  );
}

export function PromoArticle({ api }) {
  const promo = PROMOS.find((entry) => entry.id === api.screen.promoId) || PROMOS[0];
  return (
    <article className="article">
      <ScreenHeader title={promo.articleTitle} onBack={api.back} />
      <div className="hero article-photo" style={{ backgroundImage: `url(${promo.photo || PHOTOS[PROMO_PHOTO[promo.id]] || '/images/texas-hero.jpg'})` }} />
      <h2>{promo.headline || promo.cardTitle}</h2>
      <p className="date">{promo.date}</p>
      {promo.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <h3>Terms and conditions</h3>
      <ul className="terms">
        {promo.terms.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </article>
  );
}
