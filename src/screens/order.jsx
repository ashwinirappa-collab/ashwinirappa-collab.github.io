import { useState } from 'react';
import { EXTRAS, UPSELLS, getItem, getOutlet, offerById } from '../data';
import { lineTotal, memberCanRedeem, money, quote, redeemChoices } from '../logic';
import { BackButton, Empty, FoodArt, Icon, PrimaryButton, Qty, ScreenHeader } from '../ui';
import { OutletCard } from './browse';

export function Checkout({ api }) {
  const { state } = api;
  if (!state.cart.length) {
    return (
      <section>
        <ScreenHeader className="scrolls" title="Checkout" onBack={api.back} />
        <Empty icon="bag" title="Your bag is empty" body="Add a burrito, taco or coffee to check out." action="Browse menu" onAction={() => api.tab('home')} />
      </section>
    );
  }
  const priced = quote(state);
  const member = memberCanRedeem(state);
  const chosen = offerById(state.appliedVoucherId);
  const chosenFits = chosen && (chosen.channel === 'all' || chosen.channel === state.mode);
  const choices = member ? redeemChoices(state.points) : [0];
  const upsells = UPSELLS.map((id) => getItem(id)).filter(Boolean);
  return (
    <section className="checkout">
      <ScreenHeader className="scrolls" title="Checkout" onBack={api.back} />
      <div className="bento">
      <div className="card glass span-2">
        <div className="section-label" style={{ margin: '0 0 8px' }}>
          {state.mode === 'dinein' ? 'DINE IN AT' : state.mode === 'delivery' ? 'DELIVERY' : 'PICKUP AT'}
        </div>
        <OutletCard api={api} />
      </div>
      <div className="card glass span-2">
        <div className="section-label" style={{ margin: '0 0 8px' }}>
          ORDER ITEMS
          <button className="btn text" onClick={() => api.tab('home')}>
            + Add More
          </button>
        </div>
        {state.cart.map((line) => (
          <div key={line.key} className="item line">
            <FoodArt kind={getItem(line.itemId)?.art || 'meal'} photo={getItem(line.itemId)?.photo} />
            <div className="line-copy">
              <strong>{line.name}</strong>
              {line.extras?.length ? <p className="muted">{line.extras.map((extra) => (extra.qty > 1 ? `${extra.name} ×${extra.qty}` : extra.name)).join(', ')}</p> : null}
              <button className="btn text" onClick={() => api.sheet({ type: 'extras', key: line.key })}>
                Customise
              </button>
            </div>
            <div className="line-side">
              <div className="price">{money(lineTotal(line))}</div>
              <Qty value={line.qty} onChange={(qty) => api.setQty(line.key, qty)} />
            </div>
          </div>
        ))}
      </div>
      <div className="card glass span-2">
        <div className="section-label">Others also bought</div>
        <div className="upsell-row">
          {upsells.map((item) => (
            <button key={item.id} className="upsell" onClick={() => api.add(item.id)}>
              <span className="upsell-photo">
                <FoodArt kind={item.art} photo={item.photo} />
                <span className="upsell-add" aria-hidden="true">+</span>
              </span>
              <b>{item.name}</b>
              <span>{money(item.price)}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="card glass span-2">
        <div className="section-label">Order discount</div>
        <button className="deal" onClick={() => api.sheet({ type: 'voucher' })}>
          <span className="round-ico">
            <Icon name="percent" size={18} />
          </span>
          <span>
            <strong>Use Vouchers</strong>
            <small>
              {priced.voucher
                ? `${chosen?.shortTitle || priced.voucher.title} · −${money(priced.voucherAmount)}`
                : chosenFits && chosen.min && priced.subtotal < chosen.min
                  ? `${chosen.shortTitle} · minimum ${money(chosen.min)}`
                  : 'Save more with discounts'}
            </small>
          </span>
          <Icon name="chevron" size={18} />
        </button>
        <div className="deal">
          <span className="round-ico">
            <Icon name="points" size={18} />
          </span>
          <span>
            <strong>Redeem points</strong>
          </span>
        </div>
        <div className="chips">
          {choices.map((points) => (
            <button key={points} className={state.pointsRedeem === points ? 'chip on' : 'chip'} onClick={() => api.redeem(points)} disabled={!member && points > 0}>
              {points === 0 ? 'None' : `${money(points / 20)} (${points} Pts)`}
            </button>
          ))}
        </div>
        {!member ? <p className="muted">Sign in to redeem the 26 points on the demo profile.</p> : null}
      </div>
      <div className="card glass span-2">
        <div className="section-label">Extras</div>
        <div className="deal">
          <span className="round-ico">
            <Icon name="tip" size={18} />
          </span>
          <span>Add Tip</span>
          <button className="deal-edit" aria-label="Custom tip" onClick={() => api.sheet({ type: 'tip' })}>
            <Icon name="pencil" size={16} />
          </button>
        </div>
        <div className="chips">
          {[0, 1, 3, 5].map((amount) => (
            <button key={amount} className={state.tip === amount ? 'chip on' : 'chip'} onClick={() => api.setTip(amount)}>
              {amount === 0 ? 'No Tip' : money(amount)}
            </button>
          ))}
          <button className={![0, 1, 3, 5].includes(state.tip) ? 'chip on' : 'chip'} onClick={() => api.sheet({ type: 'tip' })}>
            {![0, 1, 3, 5].includes(state.tip) ? money(state.tip) : '$'}
          </button>
        </div>
      </div>
      <div className="card glass span-2">
        <div className="section-label">Payment summary</div>
        <div className="sum-row">
          <span>Subtotal</span>
          <span>{money(priced.subtotal)}</span>
        </div>
        {priced.voucherAmount > 0 ? (
          <div className="sum-row voucher-line">
            <span className="voucher-name">
              <Icon name="ticket" size={14} />
              <span>{chosen?.title || priced.voucher?.title || 'Voucher'}</span>
            </span>
            <span>−{money(priced.voucherAmount)}</span>
          </div>
        ) : null}
        {priced.pointsOff > 0 ? (
          <div className="sum-row">
            <span>Points</span>
            <span>−{money(priced.pointsOff)}</span>
          </div>
        ) : null}
        {priced.tip > 0 ? (
          <div className="sum-row">
            <span>Tip</span>
            <span>{money(priced.tip)}</span>
          </div>
        ) : null}
        <div className="hline" />
        <div className="sum-row">
          <strong>Total</strong>
          <strong>{money(priced.total)}</strong>
        </div>
        <div className="earn">
          <span className="earn-star">
            <Icon name="star" size={14} />
          </span>
          {member ? `You'll earn ${priced.earn} points for this purchase` : 'Sign in to earn points for this purchase'}
        </div>
      </div>
      </div>
      <p className="legal">
        By placing the order, you agree to our{' '}
        <button className="btn text" onClick={() => api.go('doc', { doc: 'terms' })}>
          Terms & Conditions
        </button>{' '}
        and acknowledge that you have been informed of our{' '}
        <button className="btn text" onClick={() => api.go('doc', { doc: 'privacy' })}>
          Privacy Policy
        </button>
        .
      </p>
      <div className="dock">
        <div className="pay-row">
          <div>
            <strong>Payment Method</strong>
            <div className="muted">{state.payment ? state.payment.label : 'Select payment method'}</div>
          </div>
          <button onClick={() => api.sheet({ type: 'payment' })}>+ Add</button>
        </div>
        <PrimaryButton onClick={api.placeOrder}>
          <span className="sticky-order">
            Order now <span>{money(priced.total)}</span>
          </span>
        </PrimaryButton>
      </div>
    </section>
  );
}

export function OrderList({ api }) {
  const [tab, setTab] = useState('active');
  const rows = tab === 'past' ? api.pastOrders : api.activeOrders;
  return (
    <div className="order-list">
      <div className="seg">
        <button className={tab === 'active' ? 'on' : ''} onClick={() => setTab('active')}>
          Active
        </button>
        <button className={tab === 'past' ? 'on' : ''} onClick={() => setTab('past')}>
          Past
        </button>
      </div>
      {rows.length === 0 ? (
        <Empty
          icon="orders"
          title={tab === 'past' ? 'No past orders' : 'No active orders'}
          body={
            tab === 'past'
              ? 'Completed pickup and dine-in orders will show here.'
              : 'No active orders at the moment. Explore our menu and pick your favourite to begin!'
          }
        />
      ) : (
        rows.map((order) => <OrderCard key={order.id} order={order} api={api} />)
      )}
    </div>
  );
}

export function Orders({ api }) {
  return (
    <section>
      <h1 className="page-title">Orders</h1>
      <OrderList api={api} />
    </section>
  );
}

export function OrderCard({ order, api }) {
  const open = () => (
    order.status === 'Completed' ? api.go('order', { orderId: order.id }) : api.track(order.id)
  );
  return (
    <article className="order-card glass">
      <button type="button" className="order-hit" onClick={open}>
        <FoodArt kind={getItem(order.items[0]?.itemId)?.art || 'meal'} photo={getItem(order.items[0]?.itemId)?.photo} />
        <span className="order-copy">
          <span className="order-top">
            <strong>#{order.number}</strong>
            <span className={`status ${order.status === 'Ready' ? 'ready' : ''} ${order.status === 'Completed' ? 'done' : ''}`}>{order.status}</span>
          </span>
          {order.items.map((line) => (
            <p key={line.key} className="order-item">{line.qty}× {line.name}</p>
          ))}
          <span className="order-meta">
            <span>{order.whenLabel}</span>
            <span>{order.mode} · {money(order.total)}</span>
          </span>
        </span>
      </button>
      {order.status === 'Completed' ? (
        <button type="button" className="order-cta" onClick={() => api.reorder(order.id)}>
          Reorder
        </button>
      ) : (
        <button type="button" className="order-cta" onClick={open}>
          Track
        </button>
      )}
    </article>
  );
}

const DEMO_DROP = '88 Marine Parade, Singapore 449269';

function outletShort(name = 'Texas Chicken') {
  const parts = name.split(' - ');
  return parts.length > 1 ? parts.slice(1).join(' - ') : name;
}

function trackCopy(order) {
  const ready = order.status === 'Ready';
  const done = order.status === 'Completed';
  if (order.mode === 'Delivery') {
    if (done) return { title: 'Order delivered', eta: 'Delivered', note: 'Left at the address you gave us.' };
    if (ready) return { title: 'Order is on the way', eta: 'Arriving in 3 mins', note: 'The rider is nearby.' };
    return { title: 'Order is on the way', eta: 'Arriving in 25 mins', note: 'The kitchen is preparing your order.' };
  }
  if (order.mode === 'Dine-in') {
    if (done) return { title: 'Thanks for dining in', eta: 'Served', note: 'Cleared from your table.' };
    if (ready) return { title: 'On the way to your table', eta: 'Arriving now', note: 'A teammate is bringing this over.' };
    return { title: 'Preparing for your table', eta: 'Ready in 12 mins', note: 'We’ll bring this to the table you scanned.' };
  }
  if (done) return { title: 'Pickup complete', eta: 'Collected', note: 'Thanks for coming in.' };
  if (ready) return { title: 'Ready for pickup', eta: 'Ready now', note: 'Show your order number at the counter.' };
  return { title: 'Preparing your pickup', eta: 'Ready in 12 mins', note: 'We’ll hold it at the counter.' };
}

export function OrderDock({ api }) {
  const order = api.state.orders.find((entry) => entry.id === api.state.trackId);
  if (!order || order.status === 'Completed') return null;
  const copy = trackCopy(order);
  return (
    <button type="button" className="order-dock" onClick={() => api.track(order.id)}>
      <FoodArt kind={getItem(order.items[0]?.itemId)?.art || 'meal'} photo={getItem(order.items[0]?.itemId)?.photo} />
      <span className="order-dock-copy">
        <strong>{copy.title}</strong>
        <em>{copy.eta} · {order.mode}</em>
      </span>
      <span className="order-dock-chevron" aria-hidden="true"><Icon name="chevron" size={18} /></span>
    </button>
  );
}

function DeliveryMap({ label }) {
  return (
    <div className="track-map">
      <svg viewBox="0 0 360 188" role="img" aria-label={`Route from ${label} to home`}>
        <rect className="water" x="0" y="156" width="360" height="32" />
        <rect className="block" x="14" y="14" width="72" height="46" rx="6" />
        <rect className="block" x="112" y="16" width="78" height="42" rx="6" />
        <rect className="block" x="214" y="12" width="58" height="50" rx="6" />
        <rect className="block" x="292" y="18" width="54" height="40" rx="6" />
        <rect className="block" x="16" y="96" width="86" height="46" rx="6" />
        <rect className="park" x="128" y="98" width="64" height="44" rx="8" />
        <rect className="block" x="214" y="104" width="130" height="40" rx="6" />
        <path className="road" d="M0 78 H360 M0 150 H360 M100 0 V156 M206 0 V156 M284 0 V156" />
        <path className="route" d="M72 128 C 112 118, 148 102, 186 86 S 248 58, 292 46" />
        <circle className="pin" cx="72" cy="128" r="8" />
        <circle className="pin-core" cx="72" cy="128" r="3" />
        <circle className="pin home" cx="292" cy="46" r="8" />
        <circle className="pin-core" cx="292" cy="46" r="3" />
      </svg>
      <span className="track-map-label from">{label}</span>
      <span className="track-map-label to">Home</span>
    </div>
  );
}

const PICKUP_STEPS = ['Order accepted', 'Preparing order', 'Ready for pickup'];

function PickupMilestones({ status }) {
  const current = status === 'Completed' ? 3 : status === 'Ready' ? 2 : 1;
  return (
    <ol className="miles">
      {PICKUP_STEPS.map((label, index) => {
        const state = index < current ? 'done' : index === current ? 'now' : '';
        return (
          <li key={label} className={state} aria-current={index === current ? 'step' : undefined}>
            <span className="miles-dot" />
            <span className="miles-label">{label}</span>
          </li>
        );
      })}
    </ol>
  );
}

export function OrderDetail({ api, onMinimize }) {
  const orderId = onMinimize ? api.state.trackId : api.screen.orderId;
  const order = api.state.orders.find((entry) => entry.id === orderId);
  if (!order) return null;
  const outlet = getOutlet(order.outletId);
  const copy = trackCopy(order);
  const name = api.state.user?.name || 'Guest';
  const itemTotal = order.items.reduce((sum, line) => sum + lineTotal(line), 0);
  const bill = order.bill || {
    subtotal: itemTotal,
    voucherAmount: 0,
    pointsOff: 0,
    tip: 0,
    total: order.total,
  };
  const placeLabel = order.mode === 'Delivery' ? 'Delivery address' : order.mode === 'Dine-in' ? 'Table' : 'Pickup at';
  const placeText = order.mode === 'Delivery'
    ? DEMO_DROP
    : order.mode === 'Dine-in'
      ? (order.tableNo ? `Table ${order.tableNo} · ${outletShort(outlet?.name)}` : outletShort(outlet?.name))
      : outlet?.address;
  return (
    <section className="track">
      <header className="topbar">
        {onMinimize ? (
          <button type="button" className="icon-btn" aria-label="Minimise" onClick={onMinimize}>
            <span className="track-min"><Icon name="chevron" /></span>
          </button>
        ) : (
          <BackButton onClick={api.back} />
        )}
        <h1>{outletShort(outlet?.name)}</h1>
        <button type="button" className="icon-btn" aria-label="Share" onClick={() => api.toast('Sharing is a demo')}>
          <Icon name="share" size={18} />
        </button>
      </header>
      {order.mode === 'Delivery' ? <DeliveryMap label={outletShort(outlet?.name)} /> : null}
      {order.mode === 'Pickup' ? null : (
        <>
          <h2 className="page-title">{copy.title}</h2>
          <div className="track-lead">
            <p>{copy.eta}</p>
            {order.mode === 'Delivery' ? null : (
              <button type="button" className="btn text" onClick={() => api.toast(copy.note)}>Refresh</button>
            )}
          </div>
        </>
      )}

      <div className="track-body">
        {order.mode === 'Pickup' ? (
          <>
            <p className="pickup-when">Pick up at 10:10 am</p>
            <PickupMilestones status={order.status} />
          </>
        ) : null}
        {order.mode === 'Delivery' ? (
          <article className="track-card">
            <div className="track-person">
              <span className="track-avatar" aria-hidden="true"><Icon name="user" size={18} /></span>
              <span>
                <strong>Texas Chicken rider</strong>
                <em>Your delivery partner</em>
              </span>
            </div>
            <div className="track-chat">
              <span>Chat is not available</span>
              <button type="button" aria-label="Call rider" onClick={() => api.toast('Calling is a demo')}>
                <Icon name="phone" size={16} />
              </button>
            </div>
            <button type="button" className="track-link" onClick={() => api.go('doc', { doc: 'faq' })}>
              <Icon name="shield" size={18} />
              <span>Learn about delivery partner safety</span>
              <Icon name="chevron" size={16} />
            </button>
          </article>
        ) : order.mode === 'Pickup' ? (
          <article className="track-card track-pickup-no">
            <h2>Pick up # - 126</h2>
            <p>Show your order number at the counter</p>
          </article>
        ) : (
          <article className="track-card track-hold">
            <span className="track-avatar" aria-hidden="true"><Icon name="store" size={18} /></span>
            <span>
              <strong>For your table</strong>
              <em>{copy.note}</em>
            </span>
            <b>#{order.number}</b>
          </article>
        )}

        {order.mode === 'Delivery' ? (
          <article className="track-card">
            <p className="track-kicker">All your delivery details in one place</p>
            <div className="track-place">
              <Icon name="phone" size={18} />
              <span>
                <strong>{name}</strong>
                <em>Delivery partner may call this number</em>
              </span>
            </div>
            <div className="track-place">
              <Icon name="home" size={18} />
              <span>
                <strong>Delivery at home</strong>
                <em>{DEMO_DROP}</em>
              </span>
              <button type="button" className="btn text" onClick={() => api.toast('Address edits are a demo')}>Edit</button>
            </div>
          </article>
        ) : null}

        <article className="track-card">
          <div className="track-person">
            <FoodArt kind={getItem(order.items[0]?.itemId)?.art || 'meal'} photo={getItem(order.items[0]?.itemId)?.photo} />
            <span>
              <strong>{outlet?.name}</strong>
              <em>{outlet?.address}</em>
            </span>
            <button type="button" aria-label="Call outlet" onClick={() => api.toast(outlet?.phone ? `Call ${outlet.phone}` : 'No phone on this outlet')}>
              <Icon name="phone" size={16} />
            </button>
          </div>
          <button type="button" className="track-orderid" onClick={() => api.toast(`Order #${order.number}`)}>
            <span>Order #{order.number}</span>
          </button>
          <ul className="track-lines">
            {order.items.map((line) => (
              <li key={line.key}>
                <span>- {line.qty}× {line.name}</span>
                <b>{money(lineTotal(line))}</b>
              </li>
            ))}
          </ul>
        </article>

        <button type="button" className="track-card track-help" onClick={() => api.go('doc', { doc: 'faq' })}>
          <span className="track-avatar"><Icon name="help" size={18} /></span>
          <span>
            <strong>Need help with your order?</strong>
            <em>Get help and support</em>
          </span>
          <Icon name="chevron" size={16} />
        </button>

        <article className="track-card">
          <div className="section-label">Bill summary</div>
          <div className="sum-row"><span>Item total</span><span>{money(bill.subtotal)}</span></div>
          {bill.voucherAmount > 0 ? <div className="sum-row"><span>Voucher</span><span>−{money(bill.voucherAmount)}</span></div> : null}
          {bill.pointsOff > 0 ? <div className="sum-row"><span>Points</span><span>−{money(bill.pointsOff)}</span></div> : null}
          {bill.tip > 0 ? <div className="sum-row"><span>Tip</span><span>{money(bill.tip)}</span></div> : null}
          <div className="hline" />
          <div className="sum-row"><strong>{order.status === 'Completed' ? 'Paid' : 'To pay'}</strong><strong>{money(bill.total)}</strong></div>
        </article>

        <article className="track-card">
          <div className="track-person">
            <span className="track-avatar"><Icon name="user" size={18} /></span>
            <span>
              <strong>{name}</strong>
              <em>Texas Chicken member</em>
            </span>
          </div>
          <div className="track-place">
            <Icon name="card" size={18} />
            <span>
              <strong>Payment method</strong>
              <em>{order.paymentLabel || 'Paid in app'}</em>
            </span>
          </div>
          <div className="track-place">
            <Icon name="clock" size={18} />
            <span>
              <strong>Payment date</strong>
              <em>{order.placedAt}</em>
            </span>
          </div>
          <div className="track-place">
            <Icon name={order.mode === 'Delivery' ? 'home' : order.mode === 'Dine-in' ? 'qr' : 'store'} size={18} />
            <span>
              <strong>{placeLabel}</strong>
              <em>{placeText}</em>
            </span>
          </div>
        </article>

        {order.status === 'Completed' ? (
          <PrimaryButton onClick={() => api.reorder(order.id)}>Reorder</PrimaryButton>
        ) : null}
      </div>
    </section>
  );
}

export function extraIdsOf(line) {
  return new Set((line?.extras || []).map((extra) => extra.id));
}

export { EXTRAS };
