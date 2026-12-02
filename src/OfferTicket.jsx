export function OfferTicket({ offer, points = 0, onOpen, muted = false }) {
  const reward = offer.kind === 'reward';
  const short = reward && points < offer.points;
  return (
    <button type="button" className={muted ? 'offer-ticket is-muted' : 'offer-ticket'} onClick={() => onOpen(offer)}>
      <span className="offer-copy">
        <strong>{offer.shortTitle || offer.title}</strong>
        <em>{offer.shortDetail || offer.detail}</em>
        {reward ? (
          <span className="offer-meter">
            <span>
              {points} / {offer.points} pt
            </span>
            <i>
              <b style={{ width: `${Math.min(100, (points / offer.points) * 100)}%` }} />
            </i>
          </span>
        ) : null}
      </span>
      <span className="offer-side">
        {offer.mark === 'logo' ? (
          <span className="offer-logo-tint">
            <img className="offer-logo" src="/images/texas-logo.png?v=2" alt="" />
          </span>
        ) : offer.channel === 'delivery' ? (
          <span className="offer-icon-tint">
            <img className="offer-food" src={offer.image} alt="" />
          </span>
        ) : (
          <img className="offer-food" src={offer.image} alt="" />
        )}
        <span className={short ? 'offer-pill wait' : 'offer-pill'}>{reward ? 'Redeem' : 'Use Now'}</span>
      </span>
    </button>
  );
}
