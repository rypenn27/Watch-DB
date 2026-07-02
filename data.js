// ── Watch database ─────────────────────────────────────────────────────────
// Curated, self-contained dataset so the app works out of the box with zero
// auth. Specs are manufacturer figures. `avgPrice` is an approximate AGGREGATE
// MARKET AVERAGE for a NEW / UNWORN example, reflecting Chrono24 / WatchCharts
// market levels. `priceAsOf` states when that snapshot was taken. `imageQuery`
// is the term used to pull a real photo from Wikimedia Commons (keyless, CORS).
// ─────────────────────────────────────────────────────────────────────────────

const PRICE_AS_OF = 'Jul 2026';
const PRICE_SOURCE = 'Aggregate market avg. (Chrono24 / WatchCharts)';

const WATCHES = [
  {
    brand: 'Rolex', model: 'Submariner Date', reference: '126610LN',
    movement: 'Automatic (Cal. 3235)', caseMaterial: 'Oystersteel', caseSize: '41 mm',
    year: '2020–present', waterResistance: '300 m',
    description: 'The definitive luxury dive watch. Unidirectional Cerachrom bezel, ' +
      'Chromalight display, and the 3235 movement with ~70h power reserve.',
    avgPrice: 14500, imageQuery: 'Rolex Submariner Date',
  },
  {
    brand: 'Rolex', model: 'Submariner (No Date)', reference: '124060',
    movement: 'Automatic (Cal. 3230)', caseMaterial: 'Oystersteel', caseSize: '41 mm',
    year: '2020–present', waterResistance: '300 m',
    description: 'The purist Submariner: no date, no Cyclops. Clean symmetric dial ' +
      'over the time-only 3230 calibre.',
    avgPrice: 11500, imageQuery: 'Rolex Submariner',
  },
  {
    brand: 'Rolex', model: 'Cosmograph Daytona', reference: '126500LN',
    movement: 'Automatic chronograph (Cal. 4131)', caseMaterial: 'Oystersteel', caseSize: '40 mm',
    year: '2023–present', waterResistance: '100 m',
    description: 'The icon of motorsport chronographs. Ceramic bezel with tachymetric ' +
      'scale; white or black lacquer dial.',
    avgPrice: 32000, imageQuery: 'Rolex Daytona Cosmograph',
  },
  {
    brand: 'Rolex', model: 'GMT-Master II "Batman"', reference: '126710BLNR',
    movement: 'Automatic (Cal. 3285)', caseMaterial: 'Oystersteel', caseSize: '40 mm',
    year: '2019–present', waterResistance: '100 m',
    description: 'Blue-and-black Cerachrom bezel with an independent 24-hour hand and ' +
      'Jubilee bracelet. A modern travel-watch favourite.',
    avgPrice: 18500, imageQuery: 'Rolex GMT-Master II',
  },
  {
    brand: 'Rolex', model: 'Datejust 41', reference: '126334',
    movement: 'Automatic (Cal. 3235)', caseMaterial: 'Oystersteel & white gold', caseSize: '41 mm',
    year: '2016–present', waterResistance: '100 m',
    description: 'The archetypal dress-sport watch. Fluted white-gold bezel, Cyclops ' +
      'date, endless dial and bracelet combinations.',
    avgPrice: 11000, imageQuery: 'Rolex Datejust',
  },
  {
    brand: 'Rolex', model: 'Explorer 36', reference: '124270',
    movement: 'Automatic (Cal. 3230)', caseMaterial: 'Oystersteel', caseSize: '36 mm',
    year: '2021–present', waterResistance: '100 m',
    description: 'The mountaineer’s tool watch, back to its classic 36 mm size with ' +
      'a highly legible 3-6-9 dial.',
    avgPrice: 8500, imageQuery: 'Rolex Explorer',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Rolex_Oyster_Perpetual_Explorer_Ref._114270_Cal._3130.png/960px-Rolex_Oyster_Perpetual_Explorer_Ref._114270_Cal._3130.png',
  },
  {
    brand: 'Rolex', model: 'Day-Date 40', reference: '228238',
    movement: 'Automatic (Cal. 3255)', caseMaterial: '18k yellow gold', caseSize: '40 mm',
    year: '2015–present', waterResistance: '100 m',
    description: 'The "President." Day fully spelled out at 12 o’clock, date at 3, on ' +
      'the President bracelet in solid gold.',
    avgPrice: 42000, imageQuery: 'Rolex Day-Date',
  },
  {
    brand: 'Omega', model: 'Speedmaster Professional Moonwatch', reference: '310.30.42.50.01.002',
    movement: 'Manual chronograph (Cal. 3861)', caseMaterial: 'Stainless steel', caseSize: '42 mm',
    year: '2021–present', waterResistance: '50 m',
    description: 'The first watch worn on the Moon. Hesalite crystal, Co-Axial Master ' +
      'Chronometer 3861 hand-wound movement.',
    avgPrice: 7000, imageQuery: 'Omega Speedmaster Moonwatch',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/OMEGA-Speedmaster-Professional-Front_%28cropped%29.jpg/960px-OMEGA-Speedmaster-Professional-Front_%28cropped%29.jpg',
  },
  {
    brand: 'Omega', model: 'Seamaster Diver 300M', reference: '210.30.42.20.03.001',
    movement: 'Automatic (Cal. 8800)', caseMaterial: 'Stainless steel', caseSize: '42 mm',
    year: '2018–present', waterResistance: '300 m',
    description: 'Laser-engraved wave dial, ceramic bezel and a helium escape valve. ' +
      'The definitive modern Bond Seamaster.',
    avgPrice: 5500, imageQuery: 'Omega Seamaster Diver 300M',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Omega_Seamaster_chronograph_watch_%28300_meters_water_resist%29_%28cropped%29.jpg/960px-Omega_Seamaster_chronograph_watch_%28300_meters_water_resist%29_%28cropped%29.jpg',
  },
  {
    brand: 'Omega', model: 'Seamaster Planet Ocean 600M', reference: '215.30.44.21.01.001',
    movement: 'Automatic (Cal. 8900)', caseMaterial: 'Stainless steel', caseSize: '43.5 mm',
    year: '2016–present', waterResistance: '600 m',
    description: 'A serious professional diver with orange or black bezel accents and ' +
      'Master Chronometer certification.',
    avgPrice: 6500, imageQuery: 'Omega Seamaster Planet Ocean',
  },
  {
    brand: 'Patek Philippe', model: 'Nautilus', reference: '5711/1A-010',
    movement: 'Automatic (Cal. 26-330 S C)', caseMaterial: 'Stainless steel', caseSize: '40 mm',
    year: '2006–2021 (discontinued)', waterResistance: '120 m',
    description: 'Gerald Genta’s porthole icon with the blue horizontally-embossed ' +
      'dial. Discontinued and heavily sought on the secondary market.',
    avgPrice: 120000, imageQuery: 'Patek Philippe Nautilus',
  },
  {
    brand: 'Patek Philippe', model: 'Aquanaut', reference: '5167A-001',
    movement: 'Automatic (Cal. 324 S C)', caseMaterial: 'Stainless steel', caseSize: '40 mm',
    year: '2007–present', waterResistance: '120 m',
    description: 'The sportier, tropical-strap sibling of the Nautilus with an ' +
      'embossed "grenade" dial.',
    avgPrice: 55000, imageQuery: 'Patek Philippe Aquanaut',
  },
  {
    brand: 'Patek Philippe', model: 'Calatrava', reference: '6119R-001',
    movement: 'Manual (Cal. 30-255 PS)', caseMaterial: '18k rose gold', caseSize: '39 mm',
    year: '2021–present', waterResistance: '30 m',
    description: 'The quintessential dress watch. Clous de Paris bezel, small seconds, ' +
      'understated elegance.',
    avgPrice: 40000, imageQuery: 'Patek Philippe Calatrava',
  },
  {
    brand: 'Audemars Piguet', model: 'Royal Oak Selfwinding', reference: '15500ST.OO.1220ST.01',
    movement: 'Automatic (Cal. 4302)', caseMaterial: 'Stainless steel', caseSize: '41 mm',
    year: '2019–present', waterResistance: '50 m',
    description: 'Genta’s octagonal masterpiece with the "Grande Tapisserie" dial and ' +
      'integrated bracelet.',
    avgPrice: 55000, imageQuery: 'Audemars Piguet Royal Oak',
  },
  {
    brand: 'Audemars Piguet', model: 'Royal Oak Offshore Chronograph', reference: '26470ST.OO.A027CA.01',
    movement: 'Automatic chronograph (Cal. 3126/3840)', caseMaterial: 'Stainless steel', caseSize: '42 mm',
    year: '2014–present', waterResistance: '100 m',
    description: 'The bold, oversized "Beast" chronograph with a rubber-clad crown and ' +
      'pushers.',
    avgPrice: 45000, imageQuery: 'Audemars Piguet Royal Oak Offshore',
  },
  {
    brand: 'Tudor', model: 'Black Bay Fifty-Eight', reference: '79030N',
    movement: 'Automatic (Cal. MT5402)', caseMaterial: 'Stainless steel', caseSize: '39 mm',
    year: '2018–present', waterResistance: '200 m',
    description: 'A vintage-proportioned 39 mm diver echoing Tudor’s 1958 references; ' +
      'COSC-certified in-house movement.',
    avgPrice: 3800, imageQuery: 'Tudor Black Bay',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Tudor_Black_Bay_Chrono_ref._79350.jpg/960px-Tudor_Black_Bay_Chrono_ref._79350.jpg',
  },
  {
    brand: 'Tudor', model: 'Pelagos', reference: '25600TN',
    movement: 'Automatic (Cal. MT5612)', caseMaterial: 'Titanium', caseSize: '42 mm',
    year: '2015–present', waterResistance: '500 m',
    description: 'A no-compromise titanium tool diver with a helium valve and an ' +
      'ingenious spring-loaded clasp.',
    avgPrice: 4700, imageQuery: 'Tudor Pelagos',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Tudor_Pelagos_for_Carolina_Watch_Club_Limited_Edition.jpg/960px-Tudor_Pelagos_for_Carolina_Watch_Club_Limited_Edition.jpg',
  },
  {
    brand: 'Tudor', model: 'Black Bay GMT', reference: '79830RB',
    movement: 'Automatic (Cal. MT5652)', caseMaterial: 'Stainless steel', caseSize: '41 mm',
    year: '2018–present', waterResistance: '200 m',
    description: 'A "Pepsi" bezel GMT with true traveler’s functionality at an ' +
      'accessible price point.',
    avgPrice: 4500, imageQuery: 'Tudor Black Bay GMT',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Tudor_Black_Bay_Chrono_ref._79350.jpg/960px-Tudor_Black_Bay_Chrono_ref._79350.jpg',
  },
  {
    brand: 'Cartier', model: 'Santos de Cartier (Large)', reference: 'WSSA0018',
    movement: 'Automatic (Cal. 1847 MC)', caseMaterial: 'Stainless steel', caseSize: '39.8 mm',
    year: '2018–present', waterResistance: '100 m',
    description: 'The aviator’s square, born 1904. QuickSwitch bracelet and exposed ' +
      'screws define its look.',
    avgPrice: 7500, imageQuery: 'Cartier Santos watch',
  },
  {
    brand: 'Cartier', model: 'Tank Must (Large)', reference: 'WSTA0053',
    movement: 'Quartz', caseMaterial: 'Stainless steel', caseSize: '33.7 x 25.5 mm',
    year: '2021–present', waterResistance: '30 m',
    description: 'The rectangular Tank in its purest, most accessible modern form.',
    avgPrice: 3400, imageQuery: 'Cartier Tank watch',
  },
  {
    brand: 'IWC', model: 'Portugieser Chronograph', reference: 'IW371617',
    movement: 'Automatic chronograph (Cal. 69355)', caseMaterial: 'Stainless steel', caseSize: '41 mm',
    year: '2020–present', waterResistance: '30 m',
    description: 'Clean Arabic-numeral dial, leaf hands and a refined in-house ' +
      'chronograph movement.',
    avgPrice: 8500, imageQuery: 'IWC Portugieser',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/IWC_Portuguese_Automatic.JPG/960px-IWC_Portuguese_Automatic.JPG',
  },
  {
    brand: 'IWC', model: 'Pilot’s Watch Mark XVIII', reference: 'IW327011',
    movement: 'Automatic (Cal. 35111)', caseMaterial: 'Stainless steel', caseSize: '40 mm',
    year: '2016–present', waterResistance: '60 m',
    description: 'A pared-back flieger with a soft-iron cage for magnetic resistance ' +
      'and superb legibility.',
    avgPrice: 4800, imageQuery: 'IWC Pilot Watch',
  },
  {
    brand: 'Jaeger-LeCoultre', model: 'Reverso Classic Medium', reference: 'Q2548440',
    movement: 'Manual (Cal. 822/2)', caseMaterial: 'Stainless steel', caseSize: '45.6 x 27.4 mm',
    year: '2016–present', waterResistance: '30 m',
    description: 'The 1931 Art-Deco polo watch whose case swivels to protect the ' +
      'crystal. A design landmark.',
    avgPrice: 8000, imageQuery: 'Jaeger-LeCoultre Reverso',
  },
  {
    brand: 'Grand Seiko', model: 'Heritage "Snowflake"', reference: 'SBGA211',
    movement: 'Spring Drive (Cal. 9R65)', caseMaterial: 'High-intensity titanium', caseSize: '41 mm',
    year: '2017–present', waterResistance: '100 m',
    description: 'The famous snow-textured dial with a gliding Spring Drive seconds ' +
      'hand and blued power-reserve needle.',
    avgPrice: 6300, imageQuery: 'Grand Seiko Snowflake',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Grand_Seiko_Automatic_Hi-Beat.jpg/960px-Grand_Seiko_Automatic_Hi-Beat.jpg',
  },
  {
    brand: 'Seiko', model: 'Prospex "62MAS" Diver', reference: 'SPB143',
    movement: 'Automatic (Cal. 6R35)', caseMaterial: 'Stainless steel', caseSize: '40.5 mm',
    year: '2020–present', waterResistance: '200 m',
    description: 'A modern reissue of Seiko’s 1965 first diver, with a ' +
      '70-hour movement and box-shaped sapphire.',
    avgPrice: 1000, imageQuery: 'Seiko Prospex diver',
  },
  {
    brand: 'Panerai', model: 'Luminor Marina', reference: 'PAM01312',
    movement: 'Automatic (Cal. P.9010)', caseMaterial: 'Stainless steel', caseSize: '44 mm',
    year: '2020–present', waterResistance: '300 m',
    description: 'Cushion case with the signature crown-protecting lever bridge and ' +
      'sandwich dial.',
    avgPrice: 8000, imageQuery: 'Panerai Luminor Marina',
  },
  {
    brand: 'Breitling', model: 'Navitimer B01 Chronograph 46', reference: 'AB0137211C1A1',
    movement: 'Automatic chronograph (Cal. B01)', caseMaterial: 'Stainless steel', caseSize: '46 mm',
    year: '2022–present', waterResistance: '30 m',
    description: 'The pilot’s chronograph with the famous circular slide-rule bezel ' +
      'for flight calculations.',
    avgPrice: 9000, imageQuery: 'Breitling Navitimer',
  },
  {
    brand: 'Zenith', model: 'Chronomaster Sport', reference: '03.3100.3600/69.M3100',
    movement: 'Automatic chronograph (El Primero 3600)', caseMaterial: 'Stainless steel', caseSize: '41 mm',
    year: '2021–present', waterResistance: '100 m',
    description: 'A high-beat El Primero measuring to 1/10th of a second on a ceramic ' +
      'tachymeter bezel.',
    avgPrice: 11000, imageQuery: 'Zenith Chronomaster El Primero',
  },
  {
    brand: 'TAG Heuer', model: 'Monaco Chronograph', reference: 'CBL2111.FC6453',
    movement: 'Automatic chronograph (Cal. Heuer 02)', caseMaterial: 'Stainless steel', caseSize: '39 mm',
    year: '2020–present', waterResistance: '100 m',
    description: 'The square racing chronograph made famous by Steve McQueen, with a ' +
      'blue sunburst dial.',
    avgPrice: 7500, imageQuery: 'TAG Heuer Monaco',
  },
  {
    brand: 'Vacheron Constantin', model: 'Overseas', reference: '4500V/110A-B128',
    movement: 'Automatic (Cal. 5100)', caseMaterial: 'Stainless steel', caseSize: '41 mm',
    year: '2016–present', waterResistance: '150 m',
    description: 'The luxury sports watch of the Maltese-cross house, with three ' +
      'interchangeable straps/bracelet.',
    avgPrice: 32000, imageQuery: 'Vacheron Constantin Overseas',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Vacheron_Constantin_Patrimony_gold_watch.jpg/960px-Vacheron_Constantin_Patrimony_gold_watch.jpg',
  },
];
