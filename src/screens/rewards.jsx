import { useState } from 'react';
import { APP_VERSION, OFFER_VOUCHERS, stampItems } from '../data';
import { firstName, money } from '../logic';
import { OrderList } from './order';
import { OfferTicket } from '../OfferTicket';
import { Empty, Icon, MemberQr, PrimaryButton, ScreenHeader } from '../ui';

function Gate({ api, title, body }) {
  return (
    <section className="page-pad">
      <h1 className="page-title">{title}</h1>
      <Empty icon="user" title="Sign in to Texas Chicken" body={body} action="Log in" onAction={() => api.go('signin')} />
    </section>
  );
}

const OFFER_MODES = [
  ['pickup', 'Pickup'],
  ['dinein', 'Dine-in'],
  ['delivery', 'Delivery'],
];

export function Offers({ api }) {
  const [code, setCode] = useState('');
  const [channel, setChannel] = useState(api.state.mode === 'dinein' || api.state.mode === 'delivery' ? api.state.mode : 'pickup');
  const points = api.state.points;
  const open = (offer) => api.sheet({ type: 'offer', id: offer.id });
  const visible = OFFER_VOUCHERS.filter((offer) => offer.channel === 'all' || offer.channel === channel);
  return (
    <section className="offers">
      <h1 className="page-title">Offers</h1>
      <form
        className="offer-code"
        onSubmit={(event) => {
          event.preventDefault();
          api.enterCode(code);
          setCode('');
        }}
      >
        <Icon name="ticket" size={18} />
        <input
          aria-label="Voucher code"
          placeholder="Enter voucher code"
          value={code}
          onChange={(event) => setCode(event.target.value)}
        />
      </form>
      <div className="mode-switch offer-modes" role="tablist" aria-label="Voucher mode">
        {OFFER_MODES.map(([id, label]) => (
          <button key={id} type="button" className={channel === id ? 'on' : ''} onClick={() => setChannel(id)}>
            {label}
          </button>
        ))}
      </div>
      <div className="offer-stack">
        {visible.map((offer) => (
          <OfferTicket key={offer.id} offer={offer} points={points} onOpen={open} />
        ))}
      </div>
    </section>
  );
}

export function QrCode({ api }) {
  const user = api.state.user;
  if (!user || user.guest) {
    return <Gate api={api} title="QR CODE" body="Your Texas Chicken member card shows stamps, points and a code the restaurant can scan." />;
  }
  return (
    <section>
      <h1 className="page-title">QR CODE</h1>
      <div className="bento">
        <div className="tile span-2 qr-tile">
          <MemberQr value={`TEXAS ${user.memberId}`} />
          <p className="muted">{user.memberId}</p>
        </div>
        <div className="tile">
          <div className="muted">MEMBER</div>
          <strong>{user.name}</strong>
        </div>
        <div className="tile">
          <div className="muted">STAMPS</div>
          <strong className="tile-stat">{api.state.stamps}/6</strong>
          <div className="muted">POINTS</div>
          <strong className="tile-stat">{api.state.points}</strong>
        </div>
      </div>
      <button className="wallet-badge" type="button" aria-label="Add to Apple Wallet" onClick={() => api.toast(`Saved on this device · ${user.memberId}`)}>
        <img src="/brand/add-to-apple-wallet.svg" alt="" />
      </button>
    </section>
  );
}

export const NOTIFICATIONS = [
  {
    id: 'welcome',
    title: 'Welcome voucher',
    body: '$5 off is waiting in Offers.',
    time: 'Today',
    detail: 'Your welcome gift is $5 off your first order. It is saved in Offers and can be used at checkout.',
    facts: [
      ['Amount', '$5 off'],
      ['Minimum spend', '$15'],
      ['Valid', '26 Nov 2026 – 24 Jan 2027'],
      ['Where', 'Pickup, dine-in and delivery'],
    ],
    terms: [
      'Valid on your first order only.',
      'One welcome voucher per member.',
      'Cannot be combined with another dollar voucher.',
    ],
  },
  {
    id: 'points',
    title: 'Points',
    body: 'Earn 1 point per $1. 20 points is $1 off.',
    time: 'Yesterday',
    detail: 'Member orders earn 1 point for every $1. Redeem 20 points for $1 off at checkout.',
    facts: (state) => [
      ['Balance', `${state.points} points`],
      ['Earn', '1 point per $1'],
      ['Redeem', '20 points = $1 off'],
      ['Expires', '31 December 2026'],
    ],
    terms: [
      'Points are added when a member places an order.',
      'Points you redeem are taken off the balance at checkout.',
      'In this demo, points stay in this browser.',
    ],
  },
  {
    id: 'stamps',
    title: 'Popcorn Chicken stamps',
    body: 'Six stamps unlock a reward.',
    time: '12 Nov',
    detail: 'Buy a serve of Popcorn Chicken to collect a stamp. Six stamps add a free serve to My Vouchers.',
    facts: (state) => [
      ['Progress', `${state.stamps} of 6 stamps`],
      ['Each stamp', 'One serve of Popcorn Chicken'],
      ['Reward', 'Free Popcorn Chicken voucher'],
      ['Sent', '12 Nov'],
    ],
    terms: [
      'Only Popcorn Chicken counts.',
      'After the 6th stamp the count starts again.',
      'The reward lands in My Vouchers.',
    ],
  },
];

export function notificationById(id) {
  return NOTIFICATIONS.find((note) => note.id === id) || null;
}

export function Notifications({ api }) {
  return (
    <section>
      <h1 className="page-title">Notifications</h1>
      <div className="inbox">
        {NOTIFICATIONS.map((note) => (
          <button key={note.id} type="button" className="inbox-item" onClick={() => api.sheet({ type: 'note', id: note.id })}>
            <div>
              <strong>{note.title}</strong>
              <p>{note.body}</p>
            </div>
            <time>{note.time}</time>
          </button>
        ))}
      </div>
    </section>
  );
}

export function Loyalty({ api }) {
  const user = api.state.user;
  if (!user || user.guest) {
    return <Gate api={api} title="Loyalty" body="Members earn 1 point per $1 and a free serve of Popcorn Chicken on the 6th stamp." />;
  }
  const history = api.state.history;
  return (
    <section className="loyalty dock">
      <div className="pass">
        <div className="pass-name">{firstName(user)}</div>
        <div className="pass-qr">
          <MemberQr value={`TEXAS ${user.memberId}`} />
        </div>
        <div className="pass-mark">TEXAS CHICKEN</div>
      </div>

      <button type="button" className="panel dock-stamps" onClick={() => api.sheet({ type: 'stamps' })}>
        <h2>My stamps</h2>
        <span className="dock-marks">
          {[1, 2, 3, 4, 5, 6].map((stamp) => (
            <span key={stamp} className={api.state.stamps >= stamp ? 'dock-mark got' : 'dock-mark'}>
              {api.state.stamps >= stamp ? <img className="dock-logo" src="/images/texas-logo.png?v=2" alt="" /> : stamp}
            </span>
          ))}
        </span>
        <p>Collect all stamps to unlock your rewards!</p>
      </button>

      <button type="button" className="panel dock-points" onClick={() => api.sheet({ type: 'points' })}>
        <img className="dock-pig" src="/brand/piggy-yellow.png" alt="" />
        <span>
          <h2>My points</h2>
          <strong>{api.state.points} points</strong>
          <p>{api.state.points} points will expire on 31 December 2026</p>
        </span>
      </button>

      <article className="panel">
        <h2>Points history</h2>
        {history.length === 0 ? <p className="muted">Points land here after a member order.</p> : null}
        {history.map((entry) => (
          <div key={entry.id} className="history-line">
            <span className="round-ico">
              <Icon name={historyIcon(entry)} size={16} />
            </span>
            <span>
              <strong>{entry.title}</strong>
              <span className="muted">{entry.at}</span>
            </span>
            <b className={entry.points < 0 ? 'pts-out' : 'pts-in'}>
              {entry.points > 0 ? '+' : ''}
              {entry.points}
            </b>
          </div>
        ))}
      </article>

    </section>
  );
}

function historyIcon(entry) {
  const title = entry.title || '';
  if (entry.type === 'Redeemed' || title.startsWith('Redeemed')) return 'card';
  if (title.startsWith('Offline')) return 'store';
  if (title.startsWith('Delivery')) return 'pin';
  if (title.startsWith('Dine')) return 'store';
  return 'bag';
}

export function Points({ api }) {
  const filter = api.state.historyFilter;
  const rows = api.state.history.filter((entry) => filter === 'All' || entry.type === filter);
  return (
    <section>
      <ScreenHeader title="Points history" onBack={api.back} />
      <select className="filter" aria-label="Filter history" value={filter} onChange={(event) => api.patch({ historyFilter: event.target.value })}>
        <option>All</option>
        <option>Earned</option>
        <option>Redeemed</option>
      </select>
      {rows.length === 0 ? <Empty icon="star" title="No points yet" body="Points land here after a member order." /> : null}
      {rows.map((entry) => (
        <article key={entry.id} className="card glass points-line">
          <div>
            <strong>{entry.title}</strong>
            <p className="muted">{entry.at}</p>
          </div>
          <b className={entry.points < 0 ? 'pts-out' : 'pts-in'}>
            {entry.points > 0 ? '+' : ''}
            {entry.points}
          </b>
        </article>
      ))}
    </section>
  );
}

const docs = {
  terms: {
    title: 'Terms of service',
    body: [
      'This is an unofficial glass demo of the Texas Chicken Singapore ordering journey. It does not take payment, send orders to a restaurant, or connect to Texas Chicken.',
      'Menu names follow the public Texas Chicken Singapore menu. Chicken, burger, Starbox, side and apple pie prices follow the October 2026 foodpanda list for the NEX restaurant. Breakfast dishes are listed without a price because the website does not publish one.',
      'By tapping through this demo you are trying a local interface only.',
    ],
  },
  privacy: {
    title: 'Privacy policy',
    body: [
      'The demo keeps your session in this browser: name, cart, points and orders. Nothing is uploaded.',
      'Location is simulated. Allowing it picks a nearby Singapore outlet. Doing it later keeps the far East Coast example from the screenshots.',
      'Sign out or delete the demo account to clear that session.',
    ],
  },
  faq: {
    title: 'FAQ',
    body: [
      'How do points work? Members earn 1 point per $1 spent, and 20 points are $1 off.',
      'How do stamps work? Every serve of Popcorn Chicken adds a stamp. The 6th becomes a free Popcorn Chicken voucher.',
      'Why is East Coast so far? That matches the screenshot when location is skipped. Allow location to switch to a nearer outlet.',
      'What is the demo sign in? ashwin85j@gmail.com and password gygdemo, or continue as a guest.',
    ],
  },
  help: {
    title: 'Ask for help',
    body: [
      'This demo cannot contact a store. For the real restaurants, use the contact page on sg.texaschicken.com.',
      'In the demo, use Orders to track a pretend pickup, and Loyalty to see points and stamps.',
    ],
  },
  qualifying: {
    title: 'Qualifying items',
    body: ['Popcorn Chicken counts as one stamp each. The free reward lands in My Vouchers.'],
  },
};

export function Doc({ api }) {
  const doc = docs[api.screen.doc] || docs.faq;
  return (
    <section className="page-pad">
      <ScreenHeader title={doc.title} onBack={api.back} />
      {doc.body.map((paragraph) => (
        <p key={paragraph} style={{ marginBottom: 12, lineHeight: 1.5 }}>
          {paragraph}
        </p>
      ))}
      {api.screen.doc === 'qualifying'
        ? stampItems().map((item) => (
            <button key={item.id} className="row glass" style={{ borderRadius: 12, marginBottom: 8 }} onClick={() => api.add(item.id)}>
              <span>{item.name}</span>
              <em>{money(item.price)}</em>
            </button>
          ))
        : null}
    </section>
  );
}

export function Profile({ api }) {
  const page = api.screen.page || 'menu';
  const user = api.state.user;
  if (!user || user.guest) {
    return (
      <section>
        <h1 className="page-title">Profile</h1>
        <Empty icon="user" title="You're a guest" body="Sign in to edit a profile, keep vouchers and manage payment." action="Sign in" onAction={() => api.go('signin')} />
      </section>
    );
  }
  if (page === 'edit') return <EditProfile api={api} />;
  if (page === 'vouchers') return <Vouchers api={api} />;
  if (page === 'payments') return <Payments api={api} />;
  if (page === 'language') return <Language api={api} />;
  if (page === 'privacy') return <Privacy api={api} />;
  return (
    <section className="profile">
      <h1 className="page-title">Profile</h1>
      <div className="bento">
        <div className="tile span-2 identity">
          <img className="avatar-lg" src="/images/profile.jpg" alt="" />
          <div>
            <h2>{user.name}</h2>
            <p className="muted">{user.email}</p>
            <p className="muted">{user.memberId}</p>
          </div>
        </div>
      </div>
      <div className="section-label">Orders</div>
      <OrderList api={api} />
      <div className="card glass profile-menu">
        <div className="section-label">Account</div>
        <Row icon="user" label="Edit Profile" onClick={() => api.go('profile', { page: 'edit' })} />
        <Row icon="ticket" label="My Vouchers" onClick={() => api.go('profile', { page: 'vouchers' })} />
        <Row icon="card" label="Manage Payment Methods" onClick={() => api.go('profile', { page: 'payments' })} />
      </div>
      <div className="card glass profile-menu">
        <div className="section-label">Preferences</div>
        <div className="deal">
          <span className="round-ico">
            <Icon name="moon" size={18} />
          </span>
          <span>
            <strong>Dark mode</strong>
          </span>
          <button
            type="button"
            className={api.state.dark ? 'toggle on' : 'toggle'}
            aria-pressed={!!api.state.dark}
            aria-label="Dark mode"
            onClick={() => api.patch({ dark: !api.state.dark })}
          >
            <i />
          </button>
        </div>
        <Row icon="language" label="Set Language" value={api.state.language} onClick={() => api.go('profile', { page: 'language' })} />
        <Row icon="gear" label="Privacy Settings" onClick={() => api.go('profile', { page: 'privacy' })} />
        <Row icon="help" label="Ask for Help" onClick={() => api.go('doc', { doc: 'help' })} />
        <Row icon="book" label="Terms of Service" onClick={() => api.go('doc', { doc: 'terms' })} />
        <Row icon="doc" label="Privacy Policy" onClick={() => api.go('doc', { doc: 'privacy' })} />
        <Row icon="faq" label="FAQ" onClick={() => api.go('doc', { doc: 'faq' })} />
      </div>
      <div className="card glass profile-menu">
        <Row icon="logout" label="Sign Out" onClick={api.signOut} />
      </div>
      <p className="center">
        <button className="btn text" onClick={() => api.sheet({ type: 'delete' })}>
          Delete Account
        </button>
      </p>
      <p className="fine">{APP_VERSION} · Glass demo</p>
    </section>
  );
}

function Row({ icon, label, onClick, value }) {
  return (
    <button className="deal" onClick={onClick}>
      <span className="round-ico">
        <Icon name={icon} size={18} />
      </span>
      <span>
        <strong>{label}</strong>
      </span>
      <span className="deal-side">
        {value ? <em>{value}</em> : null}
        <Icon name="chevron" size={18} />
      </span>
    </button>
  );
}

function EditProfile({ api }) {
  const [name, setName] = useState(api.state.user.name);
  const [email, setEmail] = useState(api.state.user.email);
  return (
    <section className="page-pad">
      <ScreenHeader title="Edit profile" onBack={api.back} />
      <div className="field">
        <input aria-label="Name" value={name} onChange={(event) => setName(event.target.value)} />
      </div>
      <div className="field">
        <input aria-label="Email" value={email} onChange={(event) => setEmail(event.target.value)} />
      </div>
      <PrimaryButton
        disabled={name.trim().length < 2 || !email.includes('@')}
        onClick={() => api.saveProfile(name.trim(), email.trim())}
      >
        SAVE
      </PrimaryButton>
    </section>
  );
}

function Vouchers({ api }) {
  const vouchers = api.state.vouchers;
  return (
    <section>
      <ScreenHeader title="My vouchers" onBack={api.back} />
      {vouchers.length === 0 ? <Empty icon="ticket" title="No vouchers" body="Your welcome credit shows up here." /> : null}
      {vouchers.map((voucher) => (
        <article key={voucher.id} className="card glass">
          <strong>{voucher.title}</strong>
          <p className="muted">{voucher.detail}</p>
          <p>{voucher.used ? 'Used' : `${money(voucher.amount)} ready at checkout`}</p>
        </article>
      ))}
    </section>
  );
}

function Payments({ api }) {
  return (
    <section>
      <ScreenHeader title="Payment methods" onBack={api.back} />
      {api.state.payments.length === 0 ? <Empty icon="card" title="No cards yet" body="Add a demo method. Nothing is charged." /> : null}
      {api.state.payments.map((payment) => (
        <button key={payment.id} className="card glass" style={{ display: 'block', width: 'calc(100% - 32px)', textAlign: 'left' }} onClick={() => api.addPayment(payment)}>
          <strong>{payment.label}</strong>
          <p className="muted">{api.state.payment?.id === payment.id ? 'Selected' : 'Tap to select'}</p>
        </button>
      ))}
      <div className="page-pad">
        <PrimaryButton onClick={() => api.sheet({ type: 'payment' })}>Add method</PrimaryButton>
      </div>
    </section>
  );
}

function Language({ api }) {
  return (
    <section>
      <ScreenHeader title="Language" onBack={api.back} />
      {['English', '中文'].map((language) => (
        <button key={language} className="card glass" style={{ display: 'block', width: 'calc(100% - 32px)', textAlign: 'left' }} onClick={() => api.patch({ language })}>
          <strong>{language}</strong>
          <p className="muted">{api.state.language === language ? 'Selected' : 'Tap to select'}</p>
        </button>
      ))}
      <p className="fine">This demo stays in English so the journey matches the Singapore app.</p>
    </section>
  );
}

function Privacy({ api }) {
  const privacy = api.state.privacy;
  const toggle = (key) => api.patch({ privacy: { ...privacy, [key]: !privacy[key] } });
  return (
    <section>
      <ScreenHeader title="Privacy" onBack={api.back} />
      <div className="group glass">
        <div className="row">
          <span>Offers and promos</span>
          <button className={privacy.offers ? 'toggle on' : 'toggle'} aria-pressed={privacy.offers} onClick={() => toggle('offers')}>
            <i />
          </button>
        </div>
        <div className="row">
          <span>Email receipts</span>
          <button className={privacy.email ? 'toggle on' : 'toggle'} aria-pressed={privacy.email} onClick={() => toggle('email')}>
            <i />
          </button>
        </div>
        <div className="row">
          <span>Location</span>
          <button className={api.state.locationAllowed ? 'toggle on' : 'toggle'} aria-pressed={api.state.locationAllowed} onClick={api.toggleLocation}>
            <i />
          </button>
        </div>
      </div>
    </section>
  );
}
