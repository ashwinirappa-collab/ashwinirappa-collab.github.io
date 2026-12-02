export const APP_VERSION = 'v1.14.0.1 (133)';
export const DEMO_EMAIL = 'ashwin85j@gmail.com';
export const DEMO_NAME = 'Ashwin Irappa';
export const MEMBER_ID = '1E86B4';

const days = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

export function allWeek(open, close) {
  return Object.fromEntries(days.map((d) => [d, [open, close]]));
}

export function weekdays(map) {
  return Object.fromEntries(days.map((d) => [d, map[d] || map.all]));
}

export const OUTLETS = [
  { id: 'junction-10', name: 'Texas Chicken - Junction 10', address: '1 Woodlands Road, #01-31 Junction 10, Singapore 677899', kmAway: 11.6, kmLocal: 11.6, phone: '6232 7803', services: ['Pickup', 'Dine-in', 'Delivery'], hours: allWeek('00:00', '00:00') },
  { id: 'downtown-east', name: 'Texas Chicken - Downtown East', address: '1 Pasir Ris Close, #01-K101-103 E!Hub, Singapore 519599', kmAway: 15.9, kmLocal: 15.9, services: ['Pickup', 'Dine-in', 'Delivery'], hours: allWeek('00:00', '00:00') },
  { id: 'singpost', name: 'Texas Chicken - SingPost Centre', address: '10 Eunos Road 5, #01-148 SingPost Centre, Singapore 408600', kmAway: 7.3, kmLocal: 7.3, phone: '6232 7803', services: ['Pickup', 'Dine-in', 'Delivery'], hours: allWeek('00:00', '00:00') },
  { id: 'punggol', name: 'Texas Chicken - 1 Punggol', address: '#01-10/11, 1 Punggol Drive, Singapore 828629', kmAway: 14.1, kmLocal: 14.1, phone: '6908 8762', services: ['Pickup', 'Dine-in', 'Delivery'], hours: allWeek('08:00', '23:00') },
  { id: 'causeway-point', name: 'Texas Chicken - Causeway Point', address: '1 Woodlands Square, #01-14/15 Causeway Point, Singapore 738099', kmAway: 15.5, kmLocal: 15.5, services: ['Pickup', 'Dine-in', 'Delivery'], hours: allWeek('00:00', '00:00') },
  { id: 'century-square', name: 'Texas Chicken - Century Square', address: '2 Tampines Central 5, #05-03 Century Square, Singapore 529509', kmAway: 13.5, kmLocal: 13.5, services: ['Pickup', 'Dine-in', 'Delivery'], hours: allWeek('00:00', '00:00') },
  { id: 'hougang-capeview', name: 'Texas Chicken - Hougang Capeview', address: 'Blk 476 Upper Serangoon View, #02-17 Hougang Capeview, Singapore 530476', kmAway: 11.3, kmLocal: 11.3, services: ['Pickup', 'Dine-in', 'Delivery'], hours: allWeek('00:00', '00:00') },
  { id: 'nex', name: 'Texas Chicken - Nex', address: '23 Serangoon Central, #04-18/19/20 Nex, Singapore 556083', kmAway: 6.8, kmLocal: 6.8, services: ['Pickup', 'Dine-in', 'Delivery'], hours: allWeek('08:00', '23:00') },
  { id: 'seletar', name: 'Texas Chicken - The Seletar Mall', address: '33 Sengkang Ave West, #B1-06/07 The Seletar Mall, Singapore 797653', kmAway: 10.8, kmLocal: 10.8, services: ['Pickup', 'Dine-in', 'Delivery'], hours: allWeek('00:00', '00:00') },
  { id: 'amk', name: 'Texas Chicken - 163 AMK', address: 'Blk 163 Ang Mo Kio Avenue 4, #01-444, Singapore 560163', kmAway: 7.7, kmLocal: 7.7, phone: '6592 2352', services: ['Pickup', 'Dine-in', 'Delivery'], hours: allWeek('11:00', '22:30') },
  { id: 'pioneer', name: 'Texas Chicken - Pioneer Mall', address: '638 Jurong West Street 61, #02-01 Pioneer Mall, Singapore 640638', kmAway: 15.7, kmLocal: 15.7, phone: '6518 3380', services: ['Pickup', 'Dine-in', 'Delivery'], hours: allWeek('00:00', '00:00') },
  { id: 'bukit-batok', name: 'Texas Chicken - 643 Bukit Batok', address: 'Blk 643 Bukit Batok Central, #01-42, Singapore 650643', kmAway: 10.2, kmLocal: 10.2, phone: '6513 8730', services: ['Pickup', 'Dine-in', 'Delivery'], hours: allWeek('00:00', '00:00') },
  { id: 'choa-chu-kang', name: 'Texas Chicken - Choa Chu Kang', address: '28 Choa Chu Kang Drive, #01-06, Singapore 689964', kmAway: 13.3, kmLocal: 13.3, services: ['Pickup', 'Dine-in', 'Delivery'], hours: allWeek('00:00', '00:00') },
  { id: 'terminal-4', name: 'Texas Chicken - Terminal 4', address: '10 Airport Boulevard, #02-86 Changi Airport Terminal 4, Singapore 819665', kmAway: 17.4, kmLocal: 17.4, services: ['Pickup', 'Dine-in'], hours: allWeek('00:00', '00:00') },
  { id: 'terminal-2', name: 'Texas Chicken - Terminal 2', address: 'Viewing Mall South, #03-22 Changi Airport Terminal 2, Singapore 819643', kmAway: 18.4, kmLocal: 18.4, services: ['Pickup', 'Dine-in'], hours: allWeek('00:00', '00:00') },
  { id: 'toa-payoh', name: 'Texas Chicken - Toa Payoh', address: 'Blk 190 Toa Payoh Lorong 6, #02-516, Singapore 310190', kmAway: 3.7, kmLocal: 3.7, services: ['Pickup', 'Dine-in', 'Delivery'], hours: allWeek('00:00', '00:00') },
];

const dish = (id, category, name, price, photo, note, extra = {}) => ({
  id,
  category,
  name,
  price,
  photo: `/images/tx/${photo}.jpg`,
  art: 'meal',
  note,
  ...extra,
});

export const MENU = [
  dish('bone-in', 'chicken', 'Bone-In Chicken', 5.9, 'bone-in', 'Hand-battered and fried crisp. Original or spicy. 1 piece.', { isNew: true, options: ['flavor'] }),
  dish('chicken-2', 'chicken', '2pcs Chicken Meal', 13.8, 'bone-in', 'Two pieces with a regular side, a Honey-Butter Biscuit and a drink.', { options: ['flavor', 'side', 'drink'] }),
  dish('chicken-3', 'chicken', '3pcs Chicken Meal', 18.3, 'bone-in', 'Three pieces with a regular side, a Honey-Butter Biscuit and a drink.', { options: ['flavor', 'side', 'drink'] }),
  dish('tender', 'chicken', 'Chicken Tender', 3.8, 'tenders', 'One crunchy tender. Original or spicy.', { options: ['flavor'] }),
  dish('tenders-meal', 'chicken', '3pcs Tenders Meal', 13.3, 'tenders', 'Three tenders with a regular side, a Honey-Butter Biscuit and a drink.', { options: ['flavor', 'side', 'drink'] }),
  dish('nuggets', 'chicken', '6 pc Nuggets', 7.1, 'nuggets', 'Six bite-sized pieces, fried golden.'),
  dish('nuggets-meal', 'chicken', '6pcs Nuggets Meal', 10.8, 'nuggets', 'Six nuggets with a regular side, a Honey-Butter Biscuit and a drink.', { options: ['side', 'drink'] }),
  dish('mexicana-burger', 'burgers', 'Mexicana Burger', 11.2, 'mexicana-burger', 'Crisp chicken fillet with the Mexicana topping.'),
  dish('tex-burger', 'burgers', 'Tex Supreme Burger', 8.8, 'star-tex-burger', 'The Tex burger, crisp chicken in a bun.'),
  dish('mexicana-wrap', 'burgers', 'Mexicana Wrap', 11.8, 'mexicana-wrap', 'Two pieces of spicy chicken in a wrap.'),
  dish('tex-wrap', 'burgers', 'Tex Wrap', 11.3, 'tex-wrap', 'Crisp chicken in a tortilla with mayo.'),
  dish('star-tenders', 'starbox', 'Chicken & Tenders Starbox', 16.8, 'star-tenders', '1 piece of chicken and 2 tenders, with a side, a Honey-Butter Biscuit and a drink.', { options: ['side', 'drink'] }),
  dish('star-mex-wrap', 'starbox', 'Chicken & Mexicana Wrap Starbox', 20.8, 'star-mex-wrap', '1 piece of chicken and a Mexicana Wrap, with a side, a biscuit and a drink.', { options: ['side', 'drink'] }),
  dish('star-tex-burger', 'starbox', 'Chicken & Tex Burger Starbox', 16.8, 'star-tex-burger', '1 piece of chicken and a Tex burger, with a side, a biscuit and a drink.', { options: ['side', 'drink'] }),
  dish('star-tex-wrap', 'starbox', 'Chicken & Tex Wrap Starbox', 19.2, 'star-tex-wrap', '1 piece of chicken and a Tex Wrap, with a side, a biscuit and a drink.', { options: ['side', 'drink'] }),
  dish('sampler', 'starbox', 'Tex Sampler Starbox', 16.8, 'sampler', '1 piece of chicken, 1 tender and 3 nuggets, with mashed potatoes, a Honey-Butter Biscuit and a drink.', { options: ['drink'] }),
  dish('biscuit', 'sides', 'Honey-Butter Biscuit', 2.6, 'biscuit', 'Warm Honey-Butter Biscuit.'),
  dish('fries', 'sides', 'Fries', 4.4, 'fries', 'Regular fries.'),
  dish('cheese-fries', 'sides', 'Cheese Fries', 7.4, 'cheese-fries', 'Fries with mayo, cheese and spring onion.'),
  dish('mashed', 'sides', 'Mashed Potatoes', 4.4, 'mashed', 'Mashed potatoes with gravy.'),
  dish('coleslaw', 'sides', 'Coleslaw', 4.4, 'coleslaw', 'Regular coleslaw.'),
  dish('onion-rings', 'sides', 'Onion Rings', 6, 'onion', 'Regular onion rings.'),
  dish('popcorn', 'sides', 'Popcorn Chicken', 6.3, 'popcorn', 'Bite-size crunchy chicken. One serve counts as a stamp.', { stamp: true }),
  dish('apple-pie', 'sweets', 'Apple Pie', 2.5, 'apple', 'Flaky crust with apple filling.'),
  dish('platter', 'breakfast', 'Sunny Breakfast Platter', null, 'platter', 'On the Texas Chicken breakfast menu. The site does not list a price.'),
  dish('pancake-sausage', 'breakfast', 'Sunny Pancake with Sausage', null, 'pancake', 'Pancake platter with sausage. The site does not list a price.'),
  dish('pancake', 'breakfast', 'Sunny Pancake without Sausage', null, 'pancake-plain', 'Pancake platter. The site does not list a price.'),
  dish('ham-burger', 'breakfast', 'Ham & Egg Fluffy Burger', null, 'ham-burger', 'Ham and egg on a fluffy bun. The site does not list a price.'),
  dish('sausage-burger', 'breakfast', 'Sausage Bacon & Egg Fluffy Burger', null, 'sausage-burger', 'Sausage, bacon and egg. The site does not list a price.'),
  dish('ham-muffin', 'breakfast', 'Ham & Egg Muffin', null, 'ham-muffin', 'Ham and egg muffin. The site does not list a price.'),
  dish('sausage-muffin', 'breakfast', 'Sausage & Egg Muffin', null, 'sausage-muffin', 'Sausage and egg muffin. The site does not list a price.'),
  dish('trio-wrap', 'breakfast', 'Hearty Trio Wrap', null, 'trio', 'Breakfast wrap. The site does not list a price.'),
  dish('sausage-wrap', 'breakfast', 'Sausage & Egg Wrap', null, 'sausage-wrap', 'Sausage and egg wrap. The site does not list a price.'),
  dish('porridge', 'breakfast', 'Chicken Porridge', null, 'porridge', 'Chicken porridge. The site does not list a price.'),
  dish('hashbrown', 'breakfast', 'Hashbrown', null, 'hashbrown', 'Fried until crisp. The site does not list a price.'),
];

export const CATEGORIES = [
  { id: 'chicken', name: 'Chicken', heading: 'CHICKEN' },
  { id: 'burgers', name: 'Burgers & Wraps', heading: 'BURGERS & WRAPS' },
  { id: 'starbox', name: 'Starbox', heading: 'STARBOX' },
  { id: 'sides', name: 'Classic Sides', heading: 'CLASSIC SIDES' },
  { id: 'sweets', name: 'Sweet Treats', heading: 'SWEET TREATS' },
  { id: 'breakfast', name: 'Breakfast', heading: 'BREAKFAST' },
];

export const EXTRAS = [
  { id: 'biscuit', name: 'Honey-Butter Biscuit', price: 2.6 },
  { id: 'fries', name: 'Fries', price: 4.4 },
  { id: 'gravy', name: 'Gravy', price: 0, tag: 'On mash' },
];

function opt(id, name, price = 0) {
  return { id, name, price };
}

function group(id, title, hint, kind, required, options) {
  return { id, title, hint, kind, required, options };
}

const FLAVOR = group('flavor', 'Choose a flavour', 'Required', 'single', true, [
  opt('flavor-original', 'Original'),
  opt('flavor-spicy', 'Spicy'),
]);

const SIDE = group('side', 'Choose a side', 'Required', 'single', true, [
  opt('side-fries', 'Fries'),
  opt('side-mash', 'Mashed potatoes'),
  opt('side-slaw', 'Coleslaw'),
  opt('side-rings', 'Onion rings'),
]);

const DRINK = group('drink', 'Choose a drink', 'Required', 'single', true, [
  opt('drink-pepsi', 'Pepsi'),
  opt('drink-zero', 'Pepsi Zero Sugar'),
  opt('drink-7up', '7 Up'),
  opt('drink-root', 'Mug Root Beer'),
  opt('drink-water', 'Bottled water'),
]);

const TOPPINGS = group('toppings', 'Add toppings', 'Optional. Add a few, and more of the same.', 'multi', false, [
  opt('top-cheese', 'Cheese', 1.2),
  opt('top-jalapeno', 'Jalapeños', 0.8),
  opt('top-gravy', 'Gravy', 0.9),
  opt('top-bacon', 'Bacon', 1.5),
  opt('top-pickle', 'Pickles', 0.6),
]);

const GROUPS = { flavor: FLAVOR, side: SIDE, drink: DRINK, toppings: TOPPINGS };

export function optionGroups(item) {
  if (!item) return [];
  const ids = [...(item.options || [])];
  if (item.price != null && item.category !== 'sweets' && !ids.includes('toppings')) ids.push('toppings');
  return ids.map((id) => GROUPS[id]).filter(Boolean);
}

export function setOptionQty(picked, entry, optionId, qty) {
  const nextQty = Math.max(0, Math.min(9, qty));
  const current = { ...(picked[entry.id] || {}) };
  if (entry.kind === 'single') {
    if (!nextQty) {
      if (entry.required && current[optionId]) return picked;
      return { ...picked, [entry.id]: {} };
    }
    return { ...picked, [entry.id]: { [optionId]: 1 } };
  }
  if (!nextQty) delete current[optionId];
  else current[optionId] = nextQty;
  return { ...picked, [entry.id]: current };
}

export function optionQty(picked, groupId, optionId) {
  return picked[groupId]?.[optionId] || 0;
}

export function groupChosen(picked, groupId) {
  return Object.values(picked[groupId] || {}).some((qty) => qty > 0);
}

export function selectedExtras(groups, picked) {
  return groups.flatMap((entry) =>
    entry.options.flatMap((option) => {
      const qty = optionQty(picked, entry.id, option.id);
      if (!qty) return [];
      return [{ id: option.id, name: option.name, price: option.price, qty }];
    }),
  );
}

export const UPSELLS = ['popcorn', 'fries', 'apple-pie', 'tender'];

export const PICKS = [
  { id: 'bites', caption: 'Chicken bites', video: '/videos/bites.mp4?v=5' },
  { id: 'pan', caption: 'On the heat', video: '/videos/pan.mp4?v=5' },
  { id: 'fry', caption: 'In the fryer', video: '/videos/fry.mp4?v=5' },
  { id: 'plate', caption: 'Crispy chicken', video: '/videos/plate.mp4?v=5' },
  { id: 'hero', caption: 'Texas Chicken', video: '/videos/texas-hero.mp4?v=1' },
];

export const PROMOS = [
  {
    id: 'crunch',
    theme: 'sun',
    kicker: 'TEXAS CHICKEN',
    title: 'The crunch',
    cardTitle: 'Fresh, crunchy chicken',
    cardSub: 'The film from the top of texaschicken.com.',
    articleTitle: 'Fresh, crunchy chicken',
    headline: 'Crunch, straight off the rack',
    date: 'Now showing',
    categoryId: 'chicken',
    photo: '/images/texas-hero.jpg',
    video: '/videos/texas-hero.mp4?v=1',
    paragraphs: [
      'This is the hero film on the Texas Chicken Singapore homepage, fried chicken landing on the rack.',
      'Bone-in chicken, tenders and nuggets are on the menu underneath, original or spicy.',
      'Order it for pickup, dine-in or delivery from a Singapore restaurant.',
    ],
    terms: [
      'The film is the public homepage video from Texas Chicken Singapore.',
      'Menu prices for chicken, burgers, Starbox, sides and apple pie follow the October 2026 foodpanda list for the NEX restaurant.',
      'Breakfast dishes are listed from the website, which does not publish a price for them.',
      'Demo only. Nothing is charged and no order is sent.',
    ],
  },
  {
    id: 'starbox',
    theme: 'ink',
    kicker: 'STARBOX',
    title: 'Starbox',
    cardTitle: 'Chicken & Tenders Starbox',
    cardSub: 'Chicken, tenders, a side and a drink. $16.80.',
    articleTitle: 'Starbox',
    headline: 'A box built around the crunch',
    date: 'On the menu',
    categoryId: 'starbox',
    photo: '/images/tx/star-tenders.jpg',
    paragraphs: [
      'A Starbox pairs crisp chicken with a burger, wrap, tenders or the Tex Sampler.',
      'Each box comes with a side and a drink.',
      'Chicken & Tenders and the Tex Sampler are $16.80 on the October 2026 delivery list.',
    ],
    terms: [
      'Prices are the October 2026 foodpanda prices for Texas Chicken at NEX.',
      'Pickup, dine-in and delivery at participating restaurants.',
      'Demo only. Nothing is charged and no order is sent.',
    ],
  },
  {
    id: 'morning',
    theme: 'sky',
    kicker: 'BREAKFAST',
    title: 'Sunny breakfast',
    cardTitle: 'Sunny breakfast',
    cardSub: 'Platters, pancakes, muffins and porridge.',
    articleTitle: 'Breakfast at Texas Chicken',
    headline: 'Start with the sunny menu',
    date: 'On the menu',
    categoryId: 'breakfast',
    photo: '/images/tx/platter.jpg',
    paragraphs: [
      'The breakfast menu on the Texas Chicken Singapore site runs from the Sunny Breakfast Platter to pancakes, fluffy burgers, muffins, wraps, chicken porridge and a hashbrown.',
      'That page names the dishes and does not publish a price, so they stay visible here and are not added to the bag.',
    ],
    terms: [
      'Names and photos are from the Texas Chicken Singapore breakfast menu.',
      'The website does not list a price for these dishes.',
      'Demo only. Nothing is charged and no order is sent.',
    ],
  },
];


export function getItem(id) {
  return MENU.find((item) => item.id === id);
}

export function getOutlet(id) {
  return OUTLETS.find((outlet) => outlet.id === id);
}

export function getCategory(id) {
  return CATEGORIES.find((category) => category.id === id);
}

export function itemsIn(categoryId) {
  return MENU.filter((item) => item.category === categoryId);
}

export const SEED_HISTORY = [
  { id: 'h-546050', type: 'Earned', title: 'Pickup #546050', at: '30 Jun 2026, 07:38', points: 14 },
  { id: 'h-redeem-10', type: 'Redeemed', title: 'Redeemed at checkout', at: '29 Jun 2026, 18:20', points: -10 },
  { id: 'h-redeem-jun', type: 'Redeemed', title: 'Redeemed at checkout', at: '28 Jun 2026, 12:15', points: -20 },
  { id: 'h-offline', type: 'Earned', title: 'Offline Order', at: '15 Apr 2026, 10:56', points: 12 },
  { id: 'h-redeem-mar', type: 'Redeemed', title: 'Redeemed at checkout', at: '3 Mar 2026, 19:04', points: -13 },
  { id: 'h-redeem-feb', type: 'Redeemed', title: 'Redeemed at checkout', at: '14 Feb 2026, 11:47', points: -40 },
  { id: 'h-redeem-jan', type: 'Redeemed', title: 'Redeemed at checkout', at: '18 Jan 2026, 13:22', points: -26 },
];

export const SEED_ORDERS = [
  {
    id: '812441',
    number: '812441',
    status: 'Preparing',
    placedAt: '26 Nov 2026, 12:40',
    whenLabel: '26 Nov, 12:40',
    dateChip: 'Nov 26',
    mode: 'Pickup',
    timing: 'ASAP',
    outletId: 'nex',
    total: 18.2,
    owner: DEMO_EMAIL,
    items: [
      { key: 'chicken-2:', itemId: 'chicken-2', name: '2pcs Chicken Meal', price: 13.8, qty: 1, extras: [] },
      { key: 'fries:', itemId: 'fries', name: 'Fries', price: 4.4, qty: 1, extras: [] },
    ],
  },
  {
    id: '812102',
    number: '812102',
    status: 'Ready',
    placedAt: '26 Nov 2026, 12:05',
    whenLabel: '26 Nov, 12:05',
    dateChip: 'Nov 26',
    mode: 'Pickup',
    timing: 'ASAP',
    outletId: 'singpost',
    total: 6.3,
    owner: DEMO_EMAIL,
    items: [{ key: 'popcorn:', itemId: 'popcorn', name: 'Popcorn Chicken', price: 6.3, qty: 1, extras: [] }],
  },
  {
    id: '546050',
    number: '546050',
    status: 'Completed',
    placedAt: '30 Jun 2026, 07:23',
    whenLabel: '30 Jun, 07:23',
    dateChip: 'Jun 30',
    mode: 'Pickup',
    timing: 'ASAP',
    outletId: 'junction-10',
    total: 17.1,
    owner: DEMO_EMAIL,
    items: [
      { key: 'tender:', itemId: 'tender', name: 'Chicken Tender', price: 3.8, qty: 1, extras: [] },
      { key: 'nuggets-meal:', itemId: 'nuggets-meal', name: '6pcs Nuggets Meal', price: 10.8, qty: 1, extras: [] },
      { key: 'apple-pie:', itemId: 'apple-pie', name: 'Apple Pie', price: 2.5, qty: 1, extras: [] },
    ],
  },
  {
    id: '441220',
    number: '441220',
    status: 'Completed',
    placedAt: '12 Nov 2026, 13:10',
    whenLabel: '12 Nov, 13:10',
    dateChip: 'Nov 12',
    mode: 'Dine-in',
    timing: 'ASAP',
    outletId: 'toa-payoh',
    total: 15.6,
    owner: DEMO_EMAIL,
    items: [
      { key: 'mexicana-burger:', itemId: 'mexicana-burger', name: 'Mexicana Burger', price: 11.2, qty: 1, extras: [] },
      { key: 'fries:', itemId: 'fries', name: 'Fries', price: 4.4, qty: 1, extras: [] },
    ],
  },
];

export const OFFER_VOUCHERS = [
  {
    id: 'welcome',
    kind: 'discount',
    title: '[WELCOME GIFT] $5 Voucher',
    shortTitle: '$5 off',
    shortDetail: 'Welcome voucher. Min. order $15.',
    detail: 'Voucher applies to first order only, with minimum spend of $15',
    mode: 'All modes',
    channel: 'all',
    mark: 'logo',
    amount: 5,
    min: 15,
    from: '26 Nov 2026',
    until: '24 Jan 2027',
    terms: [
      'Valid on your first order only.',
      'Minimum spend $15 before this voucher.',
      'One welcome voucher per member.',
      'Cannot be combined with another dollar voucher.',
      'Demo only. Nothing is charged and no order is sent.',
    ],
  },
  {
    id: 'six',
    kind: 'discount',
    title: '$6 off',
    shortTitle: '$6 off',
    shortDetail: 'Min. order $30. Valid for all items.',
    detail: 'Valid for all items. Minimum spend of $30.',
    mode: 'All modes',
    channel: 'all',
    mark: 'logo',
    amount: 6,
    min: 30,
    until: '13 Dec 2026',
    terms: [
      'Minimum spend $30.',
      'Valid on pickup, dine-in and delivery.',
      'One dollar voucher per order.',
      'Demo only. Nothing is charged and no order is sent.',
    ],
  },
  {
    id: 'protein',
    kind: 'perk',
    title: 'Free Popcorn Chicken',
    shortTitle: 'Free popcorn chicken',
    shortDetail: 'With a chicken meal. Until 13 December.',
    detail: 'A serve of Popcorn Chicken with a chicken meal, until 13 December.',
    mode: 'All modes',
    channel: 'all',
    image: '/images/tx/popcorn.jpg',
    until: '13 Dec 2026',
    terms: [
      'Free Popcorn Chicken with a chicken meal.',
      'Valid on pickup, dine-in and delivery.',
      'One serve per order.',
      'Show this offer at checkout. The demo does not change the item price.',
    ],
  },
  {
    id: 'pickup-4',
    kind: 'discount',
    title: '$4 off pickup',
    shortTitle: '$4 off pickup',
    shortDetail: 'Pickup only. Min. order $18.',
    detail: 'Pickup orders only. Minimum spend of $18.',
    mode: 'Pickup',
    channel: 'pickup',
    image: '/images/offer-pickup.jpg',
    amount: 4,
    min: 18,
    until: '31 Dec 2026',
    terms: [
      'Valid on pickup orders only.',
      'Minimum spend $18.',
      'Not valid for dine-in or delivery.',
      'Demo only. Nothing is charged and no order is sent.',
    ],
  },
  {
    id: 'dine-chips',
    kind: 'perk',
    title: 'Free Popcorn Chicken',
    shortTitle: 'Free popcorn chicken',
    shortDetail: 'Dine-in with a main.',
    detail: 'Free Popcorn Chicken with a dine-in main.',
    mode: 'Dine-in',
    channel: 'dinein',
    image: '/images/tx/popcorn.jpg',
    until: '31 Dec 2026',
    terms: [
      'Valid on dine-in orders only.',
      'Add a main and a serve of Popcorn Chicken is on the house.',
      'One serve per order.',
      'Show this offer at the restaurant. The demo does not add the item.',
    ],
  },
  {
    id: 'delivery-5',
    kind: 'discount',
    title: '$5 off delivery',
    shortTitle: '$5 off delivery',
    shortDetail: 'Delivery only. Min. order $25.',
    detail: 'Delivery orders only. Minimum spend of $25.',
    mode: 'Delivery',
    channel: 'delivery',
    image: '/images/offer-delivery.jpg',
    amount: 5,
    min: 25,
    until: '31 Jan 2027',
    terms: [
      'Valid on delivery orders only.',
      'Minimum spend $25.',
      'Not valid for pickup or dine-in.',
      'Demo only. Nothing is charged and no order is sent.',
    ],
  },
  {
    id: 'reward-fries',
    kind: 'reward',
    title: 'Fries',
    shortTitle: 'Fries',
    shortDetail: '200 points to claim.',
    detail: '200 points to claim free fries',
    mode: 'All modes',
    channel: 'all',
    points: 200,
    image: '/images/tx/fries.jpg',
    terms: [
      'Costs 200 points.',
      'One regular serve of fries.',
      'Valid on pickup, dine-in and delivery once you have the points.',
      'Points in this demo stay in this browser.',
    ],
  },
  {
    id: 'reward-toast',
    kind: 'reward',
    title: 'Apple Pie',
    shortTitle: 'Apple Pie',
    shortDetail: '160 points to claim.',
    detail: '160 points to claim an apple pie',
    mode: 'All modes',
    channel: 'all',
    points: 160,
    image: '/images/tx/apple.jpg',
    terms: [
      'Costs 160 points.',
      'One apple pie.',
      'Valid on pickup, dine-in and delivery.',
      'Points in this demo stay in this browser.',
    ],
  },
  {
    id: 'reward-coffee',
    kind: 'reward',
    title: 'Cheese Fries',
    shortTitle: 'Cheese Fries',
    shortDetail: '120 points to claim.',
    detail: '120 points to claim cheese fries',
    mode: 'All modes',
    channel: 'all',
    points: 120,
    image: '/images/tx/cheese-fries.jpg',
    terms: [
      'Costs 120 points.',
      'One serve of cheese fries.',
      'Valid on pickup, dine-in and delivery.',
      'Points in this demo stay in this browser.',
    ],
  },
  {
    id: 'reward-churros',
    kind: 'reward',
    title: 'Popcorn Chicken',
    shortTitle: 'Popcorn Chicken',
    shortDetail: '250 points to claim.',
    detail: '250 points to claim popcorn chicken',
    mode: 'All modes',
    channel: 'all',
    points: 250,
    image: '/images/tx/popcorn.jpg',
    terms: [
      'Costs 250 points.',
      'One serve of popcorn chicken.',
      'Valid on pickup, dine-in and delivery once you have the points.',
      'Points in this demo stay in this browser.',
    ],
  },
];

export function offerById(id) {
  return OFFER_VOUCHERS.find((offer) => offer.id === id) || null;
}

export const WELCOME_VOUCHER = {
  id: 'welcome',
  title: '[WELCOME GIFT] $5 Voucher',
  detail: 'Voucher applies to first order only, with minimum spend of $15',
  amount: 5,
  min: 15,
  used: false,
};

export function stampItems() {
  return MENU.filter((item) => item.stamp);
}
