export const CARS_DATA = [
  {
    id: 'porsche-911-turbo-s',
    name: 'Porsche 911 Turbo S',
    price: 'From $225,000+',
    status: 'Build',
    isSold: false,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      { url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200', title: 'Front Exterior Three-Quarter' },
      { url: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200', title: 'Rear Aerodynamic Wing' },
      { url: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=1200', title: 'Side Profile Stance' },
      { url: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&q=80&w=1200', title: 'Cockpit & GT Steering' }
    ],
    alt: 'Porsche Luxury Performance',
    tagline: 'The Apex of Daily Supercar Engineering',
    description: 'Engineering benchmark combining brutal launch control acceleration with refined daily usability. Featuring active aerodynamics and ceramic composite brakes.',
    specs: {
      engine: '3.7L Twin-Turbocharged Flat-6',
      horsepower: '640 HP @ 6,750 RPM',
      torque: '590 lb-ft @ 2,500 - 4,000 RPM',
      acceleration: '0 - 60 mph in 2.6 sec',
      topSpeed: '205 mph (330 km/h)',
      transmission: '8-Speed Porsche Doppelkupplung (PDK)',
      drivetrain: 'All-Wheel Drive (PASM)',
      weight: '3,636 lbs (1,649 kg)'
    },
    features: [
      'Porsche Ceramic Composite Brakes (PCCB)',
      'Front Axle Lift System with GPS memory',
      'Adaptive Sports Seats Plus (18-way)',
      'Burmester® High-End Surround Sound System',
      'Sport Chrono Package with Mode Switch'
    ]
  },
  {
    id: 'mclaren-p1',
    name: 'McLaren P1',
    price: '$1,400,000',
    status: 'Sold',
    isSold: true,
    image: 'https://www.sportscarmarket.com/wp-content/uploads/2016/09/2014-mclaren-p1-coupe-drivers-front.jpg',
    gallery: [
      { url: 'https://www.sportscarmarket.com/wp-content/uploads/2016/09/2014-mclaren-p1-coupe-drivers-front.jpg', title: 'Front Track Stance' },
      { url: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&q=80&w=1200', title: 'Carbon Aero Bodywork' },
      { url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1200', title: 'Active DRS Wing Assembly' },
      { url: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=1200', title: 'Minimalist Lightweight Interior' }
    ],
    alt: 'Track Prototype Car',
    tagline: 'The Holy Trinity Hybrid Hypercar',
    description: 'Limited production hypercar limited to 375 units globally. Built around a carbon MonoCage with Formula 1-derived Instant Power Assist System (IPAS).',
    specs: {
      engine: '3.8L Twin-Turbo V8 + Electric Motor',
      horsepower: '903 HP (combined)',
      torque: '664 lb-ft',
      acceleration: '0 - 60 mph in 2.7 sec',
      topSpeed: '217 mph (350 km/h)',
      transmission: '7-Speed Dual-Clutch Seamless Shift',
      drivetrain: 'Rear-Wheel Drive',
      weight: '3,075 lbs (1,395 kg)'
    },
    features: [
      'Carbon Fiber MonoCage Chassis',
      'Drag Reduction System (DRS) Active Wing',
      'Race Active Chassis Control (RACC)',
      'Akebono Silicon Carbide Carbon-Ceramic Brakes',
      'Monocoque Integrated Racing Harness'
    ]
  },
  {
    id: 'porsche-911-gt3',
    name: 'Porsche 911 GT3',
    price: 'From $385,000+',
    status: 'Build',
    isSold: false,
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      { url: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200', title: 'Swan-Neck Rear Profile' },
      { url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200', title: 'Front Fascia & Air Intakes' },
      { url: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&q=80&w=1200', title: 'Forged Center-Lock Wheels' },
      { url: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1200', title: 'Alcantara Sport Bucket Cockpit' }
    ],
    alt: 'Vintage Modern Hypercar',
    tagline: 'Pure Motorsport DNA for the Road',
    description: 'Equipped with a double-wishbone front axle layout derived directly from the 911 RSR racecar and a high-revving 9,000 RPM atmospheric engine.',
    specs: {
      engine: '4.0L Naturally Aspirated Flat-6',
      horsepower: '502 HP @ 8,400 RPM',
      torque: '346 lb-ft @ 6,100 RPM',
      acceleration: '0 - 60 mph in 3.2 sec',
      topSpeed: '197 mph (317 km/h)',
      transmission: '7-Speed PDK / 6-Speed GT Sport Manual',
      drivetrain: 'Rear-Wheel Drive',
      weight: '3,164 lbs (1,435 kg)'
    },
    features: [
      'Swan-Neck Rear Wing with DRS Adjustment',
      'Full Bucket Carbon Fiber Seats',
      'Lightweight Stainless Steel Sport Exhaust',
      'Forged Alloy Center-Lock Wheels',
      'Track Precision App Integration'
    ]
  },
  {
    id: 'bugatti-divo',
    name: 'Bugatti Divo',
    price: '$5,000,000',
    status: 'Sold',
    isSold: true,
    image: 'https://www.topgear.com/sites/default/files/images/news-article/2020/04/bc75b00c26366ce1c72ca4f6e8d904bc/sopro_17.jpg',
    gallery: [
      { url: 'https://www.topgear.com/sites/default/files/images/news-article/2020/04/bc75b00c26366ce1c72ca4f6e8d904bc/sopro_17.jpg', title: 'Front Aero & Splitter' },
      { url: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&q=80&w=1200', title: 'Carbon Side Intake Channels' },
      { url: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=1200', title: 'Bespoke Rear Light Cluster' },
      { url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200', title: 'Custom Matte Divo Interior' }
    ],
    alt: 'Track Prototype Car',
    tagline: 'Ultra-Exclusive Track-Focused Coachbuilding',
    description: 'Strictly limited to 40 hand-crafted examples. Engineered for heightened lateral acceleration, sharper cornering dynamics, and bespoke aerodynamic bodywork.',
    specs: {
      engine: '8.0L Quad-Turbocharged W16',
      horsepower: '1,479 HP @ 6,700 RPM',
      torque: '1,180 lb-ft @ 2,000 - 6,000 RPM',
      acceleration: '0 - 60 mph in 2.4 sec',
      topSpeed: '236 mph (380 km/h)',
      transmission: '7-Speed Dual-Clutch Automatic',
      drivetrain: 'Permanent All-Wheel Drive',
      weight: '4,321 lbs (1,960 kg)'
    },
    features: [
      '90 kg Additional Downforce vs Chiron',
      '3D-Printed Fin Rear Light Cluster',
      'Full Carbon Fiber Bodywork & Diffuser',
      'NACA Duct Roof Air Inlet',
      'Custom Matte Divo Racing Blue Paintwork'
    ]
  },
  {
    id: 'ferrari-sf90-xx-spider',
    name: 'Ferrari SF90 XX SPIDER',
    price: 'From $650,000+',
    status: 'Build',
    isSold: false,
    image: 'https://cdn.ferrari.com/cms/network/media/img/resize/64998eb09148ac002333bfd1-ferrari-sf90-xx-spider-intro-social-card?width=1080',
    gallery: [
      { url: 'https://cdn.ferrari.com/cms/network/media/img/resize/64998eb09148ac002333bfd1-ferrari-sf90-xx-spider-intro-social-card?width=1080', title: 'Spider Open-Top Stance' },
      { url: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=1200', title: 'Scuderia Ferrari Aerodynamics' },
      { url: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1200', title: 'Quad Exhaust & Diffuser' },
      { url: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&q=80&w=1200', title: 'Carbon Racing Cockpit' }
    ],
    alt: 'Track Prototype Car',
    tagline: 'Extreme Special Version Open-Top Hybrid',
    description: 'First road-legal XX program vehicle from Maranello. Combines a screaming twin-turbo V8 with three electric motors and fixed rear wing aerodynamics.',
    specs: {
      engine: '4.0L Twin-Turbo V8 + 3 Electric Motors',
      horsepower: '1,016 HP (combined)',
      torque: '593 lb-ft @ 6,000 RPM',
      acceleration: '0 - 60 mph in 2.3 sec',
      topSpeed: '208 mph (335 km/h)',
      transmission: '8-Speed F1 Dual-Clutch',
      drivetrain: 'eAWD (Front Electric, Rear Hybrid)',
      weight: '3,660 lbs (1,660 kg)'
    },
    features: [
      'Retractable Hard Top (RHT) operable up to 45 km/h',
      'Fixed Rear Wing generating 530 kg at 250 km/h',
      'Extra Boost Control System',
      'Assetto Fiorano Lightweight Carbon Specification',
      'Alcantara & Carbon Racing Bucket Cockpit'
    ]
  },
  {
    id: 'mercedes-benz-amg-gt-black-series',
    name: 'Mercedes-Benz AMG GT Black Series',
    price: 'From $400,000+',
    status: 'Build',
    isSold: false,
    image: 'https://www.topgear.com/sites/default/files/cars-car/image/2020/09/_atf5691.jpeg?w=1280&h=720',
    gallery: [
      { url: 'https://www.topgear.com/sites/default/files/cars-car/image/2020/09/_atf5691.jpeg?w=1280&h=720', title: 'Track Aggressive Front Profile' },
      { url: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=1200', title: 'Dual-Blade Carbon Spoiler' },
      { url: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1200', title: 'Vented Carbon Bonnet' },
      { url: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&q=80&w=1200', title: 'AMG Performance Steering Wheel' }
    ],
    alt: 'Vintage Modern Hypercar',
    tagline: 'The Nürburgring Lap Record Master',
    description: 'Incorporates flat-plane crankshaft racing technology, active front splitter aero flaps, and carbon fiber dual rear spoiler blade for maximum track dominance.',
    specs: {
      engine: '4.0L Biturbo Flat-Plane Crank V8',
      horsepower: '720 HP @ 6,700 - 6,900 RPM',
      torque: '590 lb-ft @ 2,000 - 6,000 RPM',
      acceleration: '0 - 60 mph in 3.1 sec',
      topSpeed: '202 mph (325 km/h)',
      transmission: '7-Speed AMG SPEEDSHIFT DCT',
      drivetrain: 'Rear-Wheel Drive with Electronic LSD',
      weight: '3,395 lbs (1,540 kg)'
    },
    features: [
      'Two-Stage Adjustable Carbon Fiber Rear Wing',
      'Carbon Fiber Torque Tube & Drive Shaft',
      '9-Mode AMG Traction Control Switch',
      'Carbon Fiber Bonnet with Dual Outlet Vents',
      'Michelin Pilot Sport Cup 2 R MO Track Tires'
    ]
  }
];

