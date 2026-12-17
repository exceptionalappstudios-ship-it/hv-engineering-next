export type Family = 'conveyor' | 'lift' | 'rack' | 'work';

export const FAMILIES: Record<Family, string> = {
  conveyor: 'Conveyors',
  lift: 'Goods lifts',
  rack: 'Racks & storage',
  work: 'Workstations & trolleys',
};

export type Product = {
  slug: string;
  family: Family;
  name: string;
  blurb: string;
  specs: [string, string][];
  uses: string[];
};

export const PRODUCTS: Product[] = [
  { slug: 'belt-conveyors', family: 'conveyor', name: 'Belt Conveyors', blurb: 'Flat or inclined belts on aluminium or MS frames for cartons, parts and packed goods between stations.', specs: [['Belt', 'PVC / PU, 2-ply'], ['Width', '300 to 1200 mm'], ['Drive', 'Geared motor, VFD on request'], ['Frame', 'Aluminium profile or MS']], uses: ['Packing lines', 'Inclined transfer between floors', 'Inspection and sorting'] },
  { slug: 'roller-conveyors', family: 'conveyor', name: 'Roller & Flexible Roller Conveyors', blurb: 'Gravity or powered rollers, plus expandable flexible sections that fold away when the line is idle.', specs: [['Rollers', 'MS, SS or PVC-sleeved'], ['Pitch', '75 to 150 mm'], ['Type', 'Gravity or motorised'], ['Flexible', 'Extends up to 3x']], uses: ['Truck loading bays', 'Carton accumulation', 'Dispatch and receiving'] },
  { slug: 'overhead-conveyors', family: 'conveyor', name: 'Over Head Conveyors', blurb: 'Enclosed-track chain conveyors that carry parts above the floor through paint, wash or assembly zones.', specs: [['Track', 'I-beam or enclosed'], ['Load', 'Up to 150 kg / hanger'], ['Route', 'Curves, inclines, loops'], ['Use', 'Paint shops, assembly']], uses: ['Powder coating and paint shops', 'Washing and drying ovens', 'Part storage loops'] },
  { slug: 'towline-conveyors', family: 'conveyor', name: 'Tow Line Floor Conveyors', blurb: 'In-floor or on-floor chain that tows trolleys and carts along a fixed route at a steady, paced speed.', specs: [['Chain', 'In-floor track'], ['Speed', '1 to 6 m/min'], ['Carts', 'Standard or custom'], ['Use', 'Paced assembly']], uses: ['Paced final assembly', 'Engine and pump build lines', 'Kit delivery loops'] },
  { slug: 'chain-slat-conveyors', family: 'conveyor', name: 'Chain & Slat Conveyors', blurb: 'Steel slats on heavy chains for drums, pallets, hot or oily parts that a belt cannot carry.', specs: [['Slats', 'MS or SS'], ['Load', 'Up to 1000 kg / m'], ['Chain', 'Duplex roller chain'], ['Use', 'Drums, heavy parts']], uses: ['Drum filling lines', 'Hot forgings and castings', 'Pallet transfer'] },
  { slug: 'truck-loading-conveyors', family: 'conveyor', name: 'Truck Loading & Unloading Conveyors', blurb: 'Telescopic or inclined boom conveyors that reach into the truck body and cut loading time and manual lifting.', specs: [['Reach', 'Up to 6 m into truck'], ['Lift', 'Hydraulic incline'], ['Belt', 'Rough-top PVC'], ['Mobility', 'Castor-mounted']], uses: ['Bag and carton dispatch', 'Container stuffing', 'Warehouse receiving'] },
  { slug: 'ball-tables', family: 'conveyor', name: 'Ball Conveyors & Tables', blurb: 'Ball-transfer tops let an operator turn and align heavy boxes or sheets in any direction with one hand.', specs: [['Balls', 'SS or MS, 25 mm'], ['Load', 'Up to 500 kg'], ['Top', 'Flat or curved'], ['Use', 'Turning stations']], uses: ['Sheet metal handling', 'Turning stations on lines', 'Packing tables'] },
  { slug: 'palletize-conveyors', family: 'conveyor', name: 'Palletize Conveyors', blurb: 'Heavy roller and chain sections that move loaded pallets into stacking, wrapping and dispatch areas.', specs: [['Load', 'Up to 2000 kg / pallet'], ['Rollers', '60 to 89 mm dia'], ['Transfer', 'Chain or 90° turntable'], ['Control', 'PLC, sensors']], uses: ['Palletiser infeed and outfeed', 'Stretch-wrap stations', 'Dispatch buffers'] },
  { slug: 'assembly-line-conveyors', family: 'conveyor', name: 'Assembly Line Conveyors', blurb: 'Complete assembly lines with belt, workstations, lighting, tool rails and bins, built around your takt time.', specs: [['Stations', 'Any number, both sides'], ['Frame', 'Aluminium profile'], ['Extras', 'Lights, air, tool rails'], ['Use', 'Electronics, appliances']], uses: ['Electronics and appliance assembly', 'Pharma secondary packing', 'Kitting and testing'] },
  { slug: 'workstations', family: 'work', name: 'Industrial Work Station & Assembly Tables', blurb: 'Ergonomic aluminium-profile tables with shelves, bins, lighting and ESD tops for assembly and testing.', specs: [['Frame', '40x40 aluminium profile'], ['Top', 'ESD, HPL or SS'], ['Height', 'Fixed or adjustable'], ['Add-ons', 'Bins, lights, drawers']], uses: ['Manual assembly cells', 'Quality and test benches', 'Repair stations'] },
  { slug: 'wire-rope-lifts', family: 'lift', name: 'Wire Rope Goods Lifts', blurb: 'Cage-type goods lifts on wire rope with enclosure, gates and interlocks for mezzanines and multi-floor plants.', specs: [['Capacity', '250 kg to 3000 kg'], ['Travel', 'Up to 4 floors'], ['Cage', 'MS, mesh enclosure'], ['Safety', 'Gate interlocks, limit switches']], uses: ['Multi-storey factories', 'Mezzanine access', 'Warehouse floors'] },
  { slug: 'hydraulic-lifts', family: 'lift', name: 'Hydraulic Goods Lifts', blurb: 'Hydraulic cylinder lifts for low-rise moves: smooth, quiet, and simple to maintain with no machine room.', specs: [['Capacity', '500 kg to 5000 kg'], ['Travel', 'Up to 12 m'], ['Power', 'Hydraulic pack'], ['Use', 'Warehouses, mezzanines']], uses: ['Low-rise warehouses', 'Heavy pallet moves', 'Retail back-of-house'] },
  { slug: 'fifo-racks', family: 'rack', name: 'FIFO Racks', blurb: 'Gravity flow racks on roller tracks: load at the back, pick at the front, first-in first-out every time.', specs: [['Tracks', 'Roller or wheel'], ['Levels', '2 to 5'], ['Bin', 'Carton or crate'], ['Use', 'Line-side feeding']], uses: ['Line-side part supply', 'Pharma batch control', 'Kanban supermarkets'] },
  { slug: 'trolleys', family: 'work', name: 'Material Handling Trolleys', blurb: 'Platform, shelf, cage and custom trolleys on castors for moving parts, bins and WIP between stations.', specs: [['Load', '100 to 1000 kg'], ['Castors', 'PU, nylon or SS'], ['Types', 'Platform, cage, shelf'], ['Finish', 'Powder-coated or SS']], uses: ['WIP movement', 'Tool and die transport', 'Clean-room supply'] },
  { slug: 'hydraulic-trolleys', family: 'work', name: 'Hydraulic Trolleys & Tables', blurb: 'Scissor lift tables and hydraulic pallet trucks that bring loads to working height and move them safely.', specs: [['Capacity', '150 to 2500 kg'], ['Lift', 'Foot pump or electric'], ['Platform', 'Standard or custom'], ['Use', 'Die change, loading']], uses: ['Die and mould changes', 'Ergonomic loading', 'Pallet moves'] },
  { slug: 'industrial-racks', family: 'rack', name: 'Industrial Racks', blurb: 'Heavy-duty pallet, long-span and slotted-angle racks sized to your pallet, load and building height.', specs: [['Types', 'Pallet, long-span, cantilever'], ['Load', 'Up to 3000 kg / level'], ['Height', 'Up to 10 m'], ['Finish', 'Powder-coated']], uses: ['Raw material stores', 'Finished goods warehouses', 'Long pipe and bar storage'] },
  { slug: 'mezzanine-floors', family: 'rack', name: 'Mezzanine Floors', blurb: 'Structural steel floors that add a second level for storage or offices without touching the building.', specs: [['Deck', 'Chequered plate, panel'], ['Load', '250 to 1000 kg / m²'], ['Access', 'Stairs, goods lift'], ['Structure', 'Bolted, relocatable']], uses: ['Extra storage without new build', 'Offices above the shop floor', 'Rack-supported platforms'] },
  { slug: 'ladders', family: 'work', name: 'Aluminium Ladders & Scaffoldings', blurb: 'Light, rigid aluminium ladders, platforms and mobile scaffold towers for safe work at height.', specs: [['Material', 'Aluminium alloy'], ['Types', 'Step, extension, tower'], ['Height', 'Up to 12 m'], ['Safety', 'Rated, non-slip treads']], uses: ['Maintenance at height', 'Rack picking', 'Site installation'] },
];

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const CONTACT = {
  phone1: '+91 95742 21355', phone1Raw: '919574221355',
  phone2: '+91 96015 08327',
  email: 'info@hvengineering.in',
  address: 'Plot No. 485/486/A-38, Astamangal Industrial Estate, Near Himalaya Char Rasta, Makarpura GIDC, Vadodara 390014, Gujarat',
};
