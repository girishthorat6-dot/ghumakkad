import heroIndiaImg from '../assets/images/hero-india.jpg';
import destMountainsImg from '../assets/images/dest-mountains.jpg';
import destDesertsImg from '../assets/images/dest-deserts.jpg';
import destBackwatersImg from '../assets/images/dest-backwaters.jpg';
import destWildImg from '../assets/images/dest-wild.jpg';
import hiddenGemImg from '../assets/images/hidden-gem.jpg';
import expHeritageImg from '../assets/images/exp-heritage.jpg';
import storyBazaarImg from '../assets/images/story-bazaar.jpg';

export const IMAGES = {
  heroIndia: heroIndiaImg,
  mountains: destMountainsImg,
  deserts: destDesertsImg,
  backwaters: destBackwatersImg,
  wild: destWildImg,
  hiddenGem: hiddenGemImg,
  heritage: expHeritageImg,
  bazaar: storyBazaarImg,
};

export const NAV_LINKS = [
  { label: 'Home', path: '/', description: 'Discover Ghumakkad' },
  { label: 'Destinations', path: '/destinations', description: 'Explore places across India' },
  { label: 'Experiences', path: '/experiences', description: 'Adventures, food, culture and more' },
  { label: 'Hidden Gems', path: '/hidden-gems', description: 'Lesser-known destinations' },
  { label: 'Travel Stories', path: '/stories', description: 'Experiences and travel guides' },
  { label: 'About Us', path: '/about', description: 'The story behind Ghumakkad' },
];

export const DADA_DIALOGUES = {
  load: 'Namaste, fellow explorer!',
  hero: 'Arre! Where are we going today?',
  left: 'Oye! Something interesting there?',
  right: "Come on, let's go that way!",
  destination: "I've heard amazing things about this place!",
  hiddenGem: "Shhh... I've got a secret for you!",
  stories: "Grab a chai. I've got stories!",
  footer: 'Already leaving? One more adventure!',
};

export const DESTINATION_WORLDS = [
  {
    id: 'mountains',
    title: 'The Mountains',
    tagline: 'Find peace above the clouds.',
    regionFilter: 'The Mountains',
    image: IMAGES.mountains,
    featuredId: 'spiti-valley',
  },
  {
    id: 'deserts',
    title: 'The Deserts',
    tagline: 'Discover stories written in the sand.',
    regionFilter: 'The Deserts',
    image: IMAGES.deserts,
    featuredId: 'thar-khuri',
  },
  {
    id: 'backwaters',
    title: 'The Backwaters',
    tagline: 'Slow down and sail through serenity.',
    regionFilter: 'The Backwaters',
    image: IMAGES.backwaters,
    featuredId: 'alappuzha',
  },
  {
    id: 'wild',
    title: 'The Wild Side',
    tagline: "Get closer to nature's wonders.",
    regionFilter: 'The Wild Side',
    image: IMAGES.wild,
    featuredId: 'meghalaya',
  },
];

export const DESTINATIONS = [
  {
    id: 'spiti-valley',
    name: 'Spiti Valley',
    state: 'Himachal Pradesh',
    region: 'North India',
    world: 'The Mountains',
    travelStyle: 'Adventure',
    isHiddenGem: false,
    tagline: 'Find peace above the clouds in India’s cold desert.',
    summary:
      'High mountain passes, thousand-year-old mud monasteries, and starry skies so bright you can read by them.',
    overview:
      'Tucked between Tibet and Ladakh at over 3,800 meters, Spiti feels like another planet altogether. Beyond the dramatic hairpin bends lie whitewashed villages like Kibber and Langza, where warmth comes in butter tea bowls and unhurried conversations.',
    bestTime: 'May to October',
    duration: '6 – 8 Days',
    image: IMAGES.mountains,
    gallery: [IMAGES.mountains, IMAGES.heroIndia, IMAGES.hiddenGem],
    highlights: [
      'Key Monastery perched above the Spiti River at dawn',
      'Fossil hunting and giant Buddha statue in Langza village',
      'Postcards from Hikkim, one of the world’s highest post offices',
      'Stargazing over the crystal-clear Pin Valley',
    ],
    dadaTip:
      'Skip rushing through in two days. Stay at a family homestay in Langza and drink sea-buckthorn tea on the roof at sunset.',
    gettingThere: 'Road trip via Shimla–Kinnaur for gradual acclimatization, or via Manali once Kunzum Pass opens.',
    experienceIds: ['mountain-adventures', 'offbeat-escapes'],
  },
  {
    id: 'tirthan-valley',
    name: 'Tirthan Valley',
    state: 'Himachal Pradesh',
    region: 'North India',
    world: 'The Mountains',
    travelStyle: 'Slow Travel',
    isHiddenGem: true,
    tagline: 'A quiet Himalayan river valley untouched by rush.',
    summary:
      'Wooden homestays beside emerald trout streams, cedar forests, and trails leading into the Great Himalayan National Park.',
    overview:
      'While crowds head to Manali and Kasol, Tirthan whispers. Mornings begin with river mist drifting past apple orchards and end by a wood-fired bukhari stove with local siddu bread.',
    bestTime: 'March to June & September to November',
    duration: '4 – 5 Days',
    image: IMAGES.heroIndia,
    gallery: [IMAGES.heroIndia, IMAGES.mountains, IMAGES.wild],
    highlights: [
      'Forest hikes into Great Himalayan National Park',
      'Chhoie Waterfall trail through pine and oak woods',
      'Village walks to Chehni Kothi tower temple',
      'Lazy afternoons reading along the Tirthan River',
    ],
    dadaTip:
      'Ask your host in Gushaini for a morning walk to the slate-roofed villages above the river — no GPS needed, just follow the cows!',
    gettingThere: 'Overnight Volvo bus toward Aut Tunnel from Delhi, followed by a scenic 1-hour taxi ride into the valley.',
    experienceIds: ['mountain-adventures', 'offbeat-escapes'],
  },
  {
    id: 'thar-khuri',
    name: 'Khuri & Thar Dunes',
    state: 'Rajasthan',
    region: 'West India',
    world: 'The Deserts',
    travelStyle: 'Culture',
    isHiddenGem: false,
    tagline: 'Discover stories written in golden desert sand.',
    summary:
      'Quiet singing dunes outside Jaisalmer where folk ballads echo beneath vast desert constellations.',
    overview:
      'Forty kilometers past Jaisalmer’s sandstone fort, the crowds fade and Khuri’s mud-plastered huts appear. Here the desert moves at camel pace, glowing copper at dusk and silver under midnight stars.',
    bestTime: 'November to February',
    duration: '3 – 4 Days',
    image: IMAGES.deserts,
    gallery: [IMAGES.deserts, IMAGES.heritage, IMAGES.bazaar],
    highlights: [
      'Sunset walk across wind-sculpted golden dunes',
      'Manganiyar folk music around a desert courtyard fire',
      'Exploring Kuldhara and golden sandstone stepwells',
      'Millet rotis and ker sangri cooked over ember hearths',
    ],
    dadaTip:
      'Walk ten minutes beyond the main camel stand at dusk — the sand turns completely silent and you can hear the wind hum.',
    gettingThere: 'Train or flight to Jaisalmer, then a 50-minute drive south to Khuri.',
    experienceIds: ['culture-heritage', 'offbeat-escapes'],
  },
  {
    id: 'nawalgarh',
    name: 'Nawalgarh Havelis',
    state: 'Rajasthan',
    region: 'West India',
    world: 'The Deserts',
    travelStyle: 'Heritage',
    isHiddenGem: true,
    tagline: 'An open-air art gallery of painted merchant mansions.',
    summary:
      'Hundreds of 19th-century Shekhawati havelis adorned with natural mineral frescoes, hidden courtyards, and quiet lanes.',
    overview:
      'Long before Rajasthan’s mega-palaces became famous, Shekhawati merchants commissioned artisans to paint every inch of their havelis with mythical tales, steam trains, and everyday street scenes.',
    bestTime: 'October to March',
    duration: '2 – 3 Days',
    image: IMAGES.heritage,
    gallery: [IMAGES.heritage, IMAGES.deserts, IMAGES.bazaar],
    highlights: [
      'Podar Haveli Museum’s restored fresco galleries',
      'Morarka Haveli’s ornate inner courtyards',
      'Early morning walk through copper-smith alleys',
      'Freshly pressed sugarcane juice & hot mirchi vadas',
    ],
    dadaTip:
      'Look up! The best painted stories — including early bicycles and flying angels — hide right beneath the carved wooden eaves.',
    gettingThere: '3 hours by road or rail from Jaipur in the Shekhawati region.',
    experienceIds: ['culture-heritage', 'food-trails'],
  },
  {
    id: 'alappuzha',
    name: 'Alappuzha Backwaters',
    state: 'Kerala',
    region: 'South India',
    world: 'The Backwaters',
    travelStyle: 'Slow Travel',
    isHiddenGem: false,
    tagline: 'Slow down and sail through palm-lined serenity.',
    summary:
      'Labyrinthine canals, emerald paddy fields below sea level, and gentle wooden boats gliding through coastal village life.',
    overview:
      'Life in Kuttanad flows along narrow canals where children paddle to school and fishermen cast nets at first light. Take a small wooden shikara down the side canals to feel the real heartbeat of Kerala.',
    bestTime: 'September to March',
    duration: '3 – 4 Days',
    image: IMAGES.backwaters,
    gallery: [IMAGES.backwaters, IMAGES.wild, IMAGES.bazaar],
    highlights: [
      'Dawn shikara ride into narrow village waterways',
      'Homestyle pearl-spot fish & appam breakfast by the canal',
      'Cycling along Kuttanad’s green bund roads',
      'Sunset over Vembanad Lake',
    ],
    dadaTip:
      'Book a small wooden canoe for sunrise — big houseboats cannot enter the quiet side canals where kingfishers fish!',
    gettingThere: '1.5 hours south of Kochi by train or coastal highway.',
    experienceIds: ['food-trails', 'offbeat-escapes'],
  },
  {
    id: 'majuli',
    name: 'Majuli River Island',
    state: 'Assam',
    region: 'Northeast India',
    world: 'The Backwaters',
    travelStyle: 'Culture',
    isHiddenGem: true,
    tagline: 'The Brahmaputra’s serene island of mask-makers and monasteries.',
    summary:
      'Bamboo stilted villages, centuries-old Satra monasteries, pottery hamlets, and golden sunsets over vast riverbanks.',
    overview:
      'Accessible by wooden ferry across the mighty Brahmaputra, Majuli moves at bicycle speed. Artisans still hand-paint theatrical Samaguri masks from bamboo and river clay while migratory birds wheel overhead.',
    bestTime: 'October to March',
    duration: '3 – 4 Days',
    image: IMAGES.hiddenGem,
    gallery: [IMAGES.hiddenGem, IMAGES.backwaters, IMAGES.wild],
    highlights: [
      'Mask-making workshops at Samaguri Satra',
      'Mising tribal bamboo stilt villages & handloom weaving',
      'Cycling past lotus ponds at golden hour',
      'Brahmaputra ferry crossing from Nimati Ghat',
    ],
    dadaTip:
      'Rent a bicycle right at Kamalabari and wave at everyone you pass — you will be invited for tea before noon!',
    gettingThere: 'Fly to Jorhat, then take the morning ferry from Nimati Ghat across the Brahmaputra.',
    experienceIds: ['culture-heritage', 'offbeat-escapes'],
  },
  {
    id: 'meghalaya',
    name: 'Meghalaya Cloudlands',
    state: 'Meghalaya',
    region: 'Northeast India',
    world: 'The Wild Side',
    travelStyle: 'Nature',
    isHiddenGem: false,
    tagline: "Get closer to nature's living bridges and mist-draped canyons.",
    summary:
      'Root bridges woven over generations, glass-clear rivers in Dawki, and waterfalls plunging into emerald gorges.',
    overview:
      'In the Khasi and Jaintia Hills, nature and community live in astonishing harmony. Walk trails carpeted with moss, descend stone steps into jungle canyons, and hear rain drum gently on tin roofs.',
    bestTime: 'October to April (and Monsoon for waterfall lovers)',
    duration: '5 – 7 Days',
    image: IMAGES.wild,
    gallery: [IMAGES.wild, IMAGES.hiddenGem, IMAGES.mountains],
    highlights: [
      'Double-decker living root bridge trek in Nongriat',
      'Crystal-clear Umngot River boat ride near Dawki',
      'Bamboo walkways above Mawlynnong forest canopy',
      'Laitlum Canyon clouds rolling beneath your feet',
    ],
    dadaTip:
      'Start the Nongriat steps at 6:30 AM — you will have the turquoise pools all to yourself with only hornbills for company.',
    gettingThere: 'Drive 3 hours uphill from Guwahati Airport via Shillong.',
    experienceIds: ['mountain-adventures', 'offbeat-escapes'],
  },
  {
    id: 'ziro-valley',
    name: 'Ziro Valley',
    state: 'Arunachal Pradesh',
    region: 'Northeast India',
    world: 'The Wild Side',
    travelStyle: 'Hidden Gem',
    isHiddenGem: true,
    tagline: 'Pine hills, rice-and-fish terraces, and Apatani hospitality.',
    summary:
      'A gentle high-altitude bowl of bamboo groves, mist-wrapped rice fields, and one of India’s most sustainable indigenous cultures.',
    overview:
      'Far from hurried highways, Ziro unfolds slowly in shades of emerald and morning fog. Walk between Apatani villages where fish are raised right inside flooded paddy terraces.',
    bestTime: 'March to May & September to November',
    duration: '4 – 5 Days',
    image: IMAGES.hiddenGem,
    gallery: [IMAGES.hiddenGem, IMAGES.wild, IMAGES.heroIndia],
    highlights: [
      'Hong Village bamboo alleys and traditional hearths',
      'Pine-shaded walks through Talley Valley fringes',
      'Local kiwi wine and smoked bamboo-shoot delicacies',
      'Sunrise mist lifting over terraced paddy fields',
    ],
    dadaTip:
      'Remember you need an Inner Line Permit (ILP) for Arunachal — easy to apply online, and totally worth every kilometer!',
    gettingThere: 'Overnight train or flight to Naharlagun/Hollongi, then a 3-hour mountain drive up to Ziro.',
    experienceIds: ['offbeat-escapes', 'culture-heritage'],
  },
];

export const EXPERIENCES = [
  {
    id: 'mountain-adventures',
    title: 'Mountain Adventures',
    subtitle: 'Trek, hike and chase the clouds.',
    category: 'Adventure',
    difficulty: 'Moderate to Challenging',
    bestSeason: 'May – October',
    duration: '4 – 9 Days',
    image: IMAGES.mountains,
    overview:
      'Lace up for high Himalayan ridge walks, hidden pine trails, and misty cloud-level crossings where every switchback reveals a wider horizon.',
    activities: [
      'High-altitude village-to-village treks in Spiti & Kinnaur',
      'Living root bridge canyon climbs in Meghalaya',
      'Forest trail walks in Great Himalayan National Park',
      'Sunrise ridge picnics with hot masala chai',
    ],
    recommendedIds: ['spiti-valley', 'tirthan-valley', 'meghalaya'],
    dadaNote:
      'Mountains reward slow feet, not fast schedules. Take an extra day just to watch the clouds change colour.',
  },
  {
    id: 'food-trails',
    title: 'Food Trails',
    subtitle: 'Taste your way through India.',
    category: 'Culinary',
    difficulty: 'Easy & Delicious',
    bestSeason: 'Year-round',
    duration: 'Half-day to 4 Days',
    image: IMAGES.bazaar,
    overview:
      'Follow the scent of cardamom, woodsmoke, and sizzling ghee from dawn kachori stalls in old bazaars to coastal fish curries served on banana leaves.',
    activities: [
      'Old-city morning chai & jalebi walks',
      'Spice market storytelling in historic Indian bazaars',
      'Homestyle kitchen sessions in Rajasthan & Kerala',
      'Regional street-food crawls led by local foodies',
    ],
    recommendedIds: ['nawalgarh', 'alappuzha', 'thar-khuri'],
    dadaNote:
      'Always follow the stall with the longest line of grandfathers and college kids — that is where the real magic simmers!',
  },
  {
    id: 'culture-heritage',
    title: 'Culture & Heritage',
    subtitle: 'Discover traditions and timeless stories.',
    category: 'Heritage',
    difficulty: 'Easy',
    bestSeason: 'October – March',
    duration: '2 – 6 Days',
    image: IMAGES.heritage,
    overview:
      'Step inside painted merchant havelis, island monasteries, and artisan courtyards where craftspeople keep centuries-old traditions breathing.',
    activities: [
      'Fresco walking tours through Shekhawati havelis',
      'Mask-making and satra music evenings in Majuli',
      'Desert folk ballad sessions under Thar stars',
      'Meeting weavers, potters, and brass-smiths in small towns',
    ],
    recommendedIds: ['nawalgarh', 'majuli', 'thar-khuri'],
    dadaNote:
      'Every carved archway has a story — ask the caretaker who painted it and watch the whole courtyard come alive.',
  },
  {
    id: 'offbeat-escapes',
    title: 'Offbeat Escapes',
    subtitle: 'Take the road less travelled.',
    category: 'Offbeat',
    difficulty: 'Easy to Moderate',
    bestSeason: 'October – May',
    duration: '3 – 7 Days',
    image: IMAGES.hiddenGem,
    overview:
      'Trade crowded checklists for slow mornings in bamboo villages, river islands, and forgotten mountain hamlets where hospitality is still personal.',
    activities: [
      'Staying in heritage mud and timber homestays',
      'Slow river journeys across Assam and Kerala backwaters',
      'Stargazing away from city light pollution',
      'Unscripted village walks with local storytellers',
    ],
    recommendedIds: ['ziro-valley', 'tirthan-valley', 'majuli'],
    dadaNote:
      'The best discoveries happen when you take the little unpaved turn the guidebook forgot to mention.',
  },
];

export const TRAVEL_STORIES = [
  {
    id: 'roads-less-travelled',
    title: 'Roads Less Travelled',
    subtitle: 'Adventures beyond the usual routes.',
    category: 'Offbeat Journeys',
    readTime: '5 min read',
    location: 'Spiti & Tirthan, Himachal Pradesh',
    author: 'Aarav Mehta & Ghumakkad Dada',
    image: IMAGES.mountains,
    quote: 'When the tarmac ends, the real stories usually begin.',
    paragraphs: [
      'Most maps treat high mountain roads as lines between two famous dots. Yet somewhere past the twelfth hairpin bend above the Sutlej, you realize the road itself is the destination. Prayer flags flutter against slate skies, and a roadside dhaba serves rajma-chawal that tastes better than any five-star dining room.',
      'In villages like Langza and Gushaini, time stops measuring itself in hours. Instead, it follows the warmth of noon sun on mud walls, the arrival of the afternoon bus, and the sudden chill that brings everyone indoors around a crackling stove.',
      'Ghumakkad Dada always packs two extra sweaters and zero rigid itineraries here — because the mountain always knows a better detour than your calendar does.',
    ],
  },
  {
    id: 'people-and-places',
    title: 'People & Places',
    subtitle: 'Stories that make destinations special.',
    category: 'Culture & Bazaars',
    readTime: '4 min read',
    location: 'Shekhawati & Old Bazaars, Rajasthan',
    author: 'Meera Nair',
    image: IMAGES.bazaar,
    quote: 'A city is never just stone and mortar — it is the warmth of its tea-sellers and storytellers.',
    paragraphs: [
      'Walk into an Indian bazaar just before dusk and your senses wake up all at once. Brass lanterns blink alive beside pyramids of turmeric and crimson chilies, while bicycle bells weave melodies through narrow sandstone lanes.',
      'Behind a heavy teak door in Nawalgarh, eighty-year-old caretaker Bhawani Singh showed us frescoes painted with crushed lapis lazuli and pomegranate rind. Every wall held a family memory — weddings, camel caravans, and even a 19th-century artist’s playful guess at what a London train looked like.',
      'Long after you forget the exact name of a monument, you remember the laughter of the shopkeeper who insisted you try one more piece of hot ghevar before heading home.',
    ],
  },
  {
    id: 'monsoon-in-meghalaya',
    title: 'Listening to Rain in the Cloudlands',
    subtitle: 'Why Meghalaya’s living bridges teach patience.',
    category: 'Nature & Hidden Gems',
    readTime: '6 min read',
    location: 'Nongriat & Mawlynnong, Meghalaya',
    author: 'Rohan Das',
    image: IMAGES.wild,
    quote: 'Generations coaxed fig roots across rushing rivers — one patient decade at a time.',
    paragraphs: [
      'Nothing prepares you for the moment you step onto a living root bridge. Cool mist hangs over emerald pools while rubber-fig roots — guided across betel-nut trunks by Khasi elders over decades — feel sturdy and alive beneath your shoes.',
      'Instead of conquering nature with concrete, the villages here grew architecture directly out of the rainforest. Every monsoon flood makes those interwoven roots stronger rather than washing them away.',
      'Sit quietly on the mossy bank with a cup of black lakadong-spiced tea, and you understand why some journeys are meant to slow your pulse down to forest speed.',
    ],
  },
  {
    id: 'dawn-on-backwaters',
    title: 'Before the Houseboats Wake',
    subtitle: 'A fisherman’s-hour paddle through Kuttanad.',
    category: 'Slow Travel',
    readTime: '4 min read',
    location: 'Alappuzha, Kerala',
    author: 'Kavya Menon',
    image: IMAGES.backwaters,
    quote: 'At 6 AM, the backwaters are a mirror reflecting only palm fronds and quiet oars.',
    paragraphs: [
      'By midday, the wide lakes hum with big wooden houseboats. But slip onto a narrow country canoe at dawn, and Kerala’s backwaters reveal an intimate, everyday grace.',
      'A baker paddles past delivering warm buns wrapped in newspaper; an elderly grandmother sweeps red hibiscus petals into the water; purple kingfishers hover like jewels over lily pads. Here, water is road, backyard, and rhythm of life all at once.',
    ],
  },
];

export const BRAND_PILLARS = [
  {
    title: 'Curious',
    description: 'Always looking for something new beyond the obvious postcard.',
  },
  {
    title: 'Adventurous',
    description: 'Never afraid to take the road less travelled.',
  },
  {
    title: 'Friendly',
    description: 'Makes every traveller feel welcomed like an old friend.',
  },
  {
    title: 'Cultural',
    description: "Celebrates India's rich diversity, craft, food, and traditions.",
  },
  {
    title: 'Playful',
    description: 'Makes discovering India joyful, interactive, and full of wonder.',
  },
];
