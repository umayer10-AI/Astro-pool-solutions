import {
  BadgeCheck,
  Bubbles,
  Building2,
  Calculator,
  Droplets,
  Filter,
  Leaf,
  LifeBuoy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Waves,
  Wrench,
} from '@lucide/astro';

export const company = {
  name: 'Aqua Pool Solutions',
  phone: '+65 8123 4567',
  whatsapp: '+65 8183 6772',
  email: 'hello@aquapoolsolutions.com.sg',
  address: '18 Sin Ming Lane, Singapore 573960',
  description:
    'Premium swimming pool contractor in Singapore for pool maintenance, repair, construction, waterproofing, equipment, spa systems, water features, and pond services.',
  url: 'https://www.aquapoolsolutions.com.sg',
  logo: 'https://www.aquapoolsolutions.com.sg/logo.svg',
  sameAs: ['https://www.aquapoolsolutions.com.sg'],
};

export const serviceAreas = ['Sentosa', 'Bukit Timah', 'Orchard', 'East Coast', 'Marina Bay', 'Holland Village', 'Tanglin', 'Novena', 'River Valley', 'Serangoon'];

export const heroImage =
  'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?auto=format&fit=crop&w=1800&q=82';

export function slugifyService(title) {
  return title.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export const serviceCategories = [
  {
    title: 'Pool Repair',
    slug: 'pool-repair',
    icon: Wrench,
    description: 'Precise diagnostics and lasting repairs for residential and commercial pools.',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
    subServices: [
      'Swimming Pool Leak Repair',
      'Pool Pump Repair',
      'Pool Filter Repair',
      'Pool Plumbing Repair',
      'Underwater Pool Repair',
      'Pool Deck Repair',
      'Pool Liner Repair',
      'Pool Retiling',
      'Fibreglass Pool Coating',
      'Pool Light Installation & Replacement',
    ],
  },
  {
    title: 'Pool Equipment',
    slug: 'pool-equipment',
    icon: Filter,
    description: 'Efficient pumps, filtration, water testing, and equipment upgrades.',
    image: 'https://images.unsplash.com/photo-1560089000-7433a4ebbd64?auto=format&fit=crop&w=1200&q=80',
    subServices: [
      'Pool Pump Installation',
      'Pool Filtration Systems',
      'Water Treatment Systems',
      'Pool Equipment Installation',
      'Pool Equipment Repair',
      'Pool Water Testing',
      'Pool Inspection',
    ],
  },
  {
    title: 'Pool Maintenance',
    slug: 'pool-maintenance',
    icon: Sparkles,
    description: 'Scheduled cleaning and chemical care that keeps water clear and safe.',
    image: 'https://images.unsplash.com/photo-1604014238170-4def1e4e6fcf?auto=format&fit=crop&w=1200&q=80',
    subServices: [
      'Swimming Pool Cleaning',
      'Weekly Pool Maintenance',
      'Monthly Pool Maintenance',
      'Green Pool Restoration',
      'Chemical Balancing',
    ],
  },
  {
    title: 'Pool Construction',
    slug: 'pool-construction',
    icon: Building2,
    description: 'Custom pool design, waterproofing, renovation, tiling, and full builds.',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
    subServices: [
      'Swimming Pool Construction',
      'Swimming Pool Renovation',
      'Pool Refurbishment',
      'Swimming Pool Design',
      'Pool Waterproofing',
      'Flooring & Tiling',
    ],
  },
  {
    title: 'Spa & Wellness',
    slug: 'spa-wellness',
    icon: Bubbles,
    description: 'Jacuzzi, spa pool, sauna, and steam room systems for luxury wellness.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    subServices: ['Jacuzzi Installation', 'Spa Pool', 'Sauna Room', 'Steam Room'],
  },
  {
    title: 'Water Features',
    slug: 'water-features',
    icon: Waves,
    description: 'Statement water features, fountains, mist systems, water play, and aqua gyms.',
    image: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1200&q=80',
    subServices: [
      'Water Feature Installation',
      'Water Fountain',
      'Musical Fountain',
      'Mist & Fog System',
      'Water Play',
      'Aqua Gym',
    ],
  },
  {
    title: 'Pond Systems',
    slug: 'pond-systems',
    icon: Leaf,
    description: 'Balanced bio ponds, lily ponds, filtration, and ongoing pond maintenance.',
    image: 'https://images.unsplash.com/photo-1596701062351-8c2c14d1fdd0?auto=format&fit=crop&w=1200&q=80',
    subServices: ['Bio Pond', 'Lily Pond', 'Biological Filtration System', 'Pond Maintenance'],
  },
];

export const serviceNavigation = serviceCategories.map((category) => ({
  ...category,
  subServices: category.subServices.map((title) => ({
    title,
    slug: slugifyService(title),
  })),
}));

const serviceCopy = {
  'swimming-pool-leak-repair': {
    intro: 'Targeted leak tracing for pools that are losing water, staining finishes, or affecting nearby structures.',
    benefits: ['Pressure and dye checks reduce unnecessary hacking.', 'Findings are documented for owners, MCST teams, and insurers.', 'Repair recommendations consider waterproofing, pipework, and tile movement.'],
    process: ['Confirm water-loss pattern and site access.', 'Test suspected lines, fittings, shell areas, and balance tanks.', 'Repair the confirmed failure point with minimal disruption.', 'Retest and issue practical monitoring guidance.'],
    faq: ['How do I know if evaporation is not the cause?', 'Can you repair leaks without draining the full pool?'],
  },
  'pool-pump-repair': {
    intro: 'Pump diagnosis and repair for noisy motors, tripped breakers, weak circulation, overheating, and inconsistent filtration.',
    benefits: ['Protects filtration performance and water clarity.', 'Checks electrical load, seals, bearings, and impeller condition.', 'Clear advice on repair versus replacement when lifecycle cost matters.'],
    process: ['Inspect pump, valves, electrical supply, and pressure readings.', 'Isolate worn seals, bearings, clogs, or motor faults.', 'Repair or replace affected components.', 'Commission flow and hand over care notes.'],
    faq: ['Why is my pool pump getting loud?', 'When is replacement better than repair?'],
  },
  'pool-filter-repair': {
    intro: 'Filter repair for cloudy water, pressure issues, media failure, cracked tanks, and inefficient backwash cycles.',
    benefits: ['Improves clarity without overusing chemicals.', 'Extends equipment life with correct media and seal care.', 'Suitable for sand, cartridge, and commercial filtration setups.'],
    process: ['Review pressure, backwash, and water clarity history.', 'Inspect media, laterals, cartridges, valves, and seals.', 'Repair, clean, or renew failed parts.', 'Balance flow and advise maintenance frequency.'],
    faq: ['Why does my pool stay cloudy after cleaning?', 'How often should filter media be changed in Singapore?'],
  },
  'pool-plumbing-repair': {
    intro: 'Pool plumbing repair for leaking pipework, valve faults, drainage issues, suction problems, and plant-room upgrades.',
    benefits: ['PUB-aware planning for drainage and water handling.', 'Reduces pressure loss and repeated equipment strain.', 'Works are planned for condo, commercial, and landed property constraints.'],
    process: ['Map visible plant-room and pool line symptoms.', 'Pressure test and isolate pipe or valve failures.', 'Coordinate compliant repair access and reinstatement.', 'Test water movement under normal operating load.'],
    faq: ['Do plumbing works require licensed plumber coordination?', 'Can you repair concealed pool pipe leaks?'],
  },
  'underwater-pool-repair': {
    intro: 'Underwater repair for selected tile, grout, fitting, and leak issues where draining the pool is costly or disruptive.',
    benefits: ['Reduces downtime for condos, hotels, and clubs.', 'Useful for targeted repairs while facilities remain operational.', 'Avoids unnecessary water discharge when the issue is localized.'],
    process: ['Assess visibility, depth, defect type, and safety controls.', 'Prepare underwater-compatible repair materials.', 'Complete the repair under controlled conditions.', 'Monitor adhesion, sealing, and water quality after works.'],
    faq: ['Can every repair be done underwater?', 'Is underwater repair suitable for commercial pools?'],
  },
  'pool-deck-repair': {
    intro: 'Pool deck repair for cracked tiles, unsafe edges, loose coping, drainage problems, and tired outdoor finishes.',
    benefits: ['Improves slip safety and guest experience.', 'Addresses water runoff before it damages nearby surfaces.', 'Finish selections suit Singapore heat, rain, and barefoot use.'],
    process: ['Inspect tiles, coping, falls, drains, and movement joints.', 'Identify safety and waterproofing risks.', 'Repair, replace, or regrade affected areas.', 'Seal and hand over cleaning recommendations.'],
    faq: ['Which pool deck finishes are less slippery?', 'Can deck works be staged around operating hours?'],
  },
  'pool-liner-repair': {
    intro: 'Pool liner repair for punctures, wrinkles, separation, fading, and water loss in liner-based pools.',
    benefits: ['Extends liner life where replacement is not yet required.', 'Prevents small tears from becoming major water-loss issues.', 'Includes practical advice on chemical balance and liner care.'],
    process: ['Inspect liner seams, fittings, steps, and visible damage.', 'Confirm whether repair or replacement is appropriate.', 'Patch, reseal, or correct localized failure points.', 'Check waterline and aftercare requirements.'],
    faq: ['Can a pool liner tear be patched?', 'What causes liners to wrinkle or pull away?'],
  },
  'pool-retiling': {
    intro: 'Pool retiling for loose tiles, sharp edges, stained grout, dated finishes, and full visual upgrades.',
    benefits: ['Restores a premium resort feel.', 'Improves surface safety and ease of cleaning.', 'Tile and grout choices are matched to water chemistry and usage.'],
    process: ['Review existing tile adhesion, grout, and waterproofing.', 'Select tiles suitable for submerged pool use.', 'Prepare substrate and complete tiling works.', 'Cure, refill, balance water, and inspect finish.'],
    faq: ['How long does pool retiling take?', 'Do you need to waterproof before retiling?'],
  },
  'fibreglass-pool-coating': {
    intro: 'Fibreglass pool coating for worn shells, surface blistering, staining, and smooth waterproof finish restoration.',
    benefits: ['Creates a clean, durable swimming surface.', 'Useful for refurbishing ageing fibreglass pools.', 'Reduces rough surfaces that trap dirt and algae.'],
    process: ['Assess shell condition, moisture, cracks, and existing coating.', 'Prepare surface by cleaning, sanding, and repairing defects.', 'Apply compatible coating system.', 'Cure, refill, and balance pool water.'],
    faq: ['How long does fibreglass coating last?', 'Can coating fix structural cracks?'],
  },
  'pool-light-installation-and-replacement': {
    intro: 'Pool light installation and replacement for safer night swimming, upgraded ambiance, and efficient LED systems.',
    benefits: ['Improves pool safety and evening presentation.', 'LED upgrades reduce running cost and heat.', 'Electrical works are scoped with waterproofing and access in mind.'],
    process: ['Inspect niches, cabling routes, transformers, and controls.', 'Recommend suitable white or color LED fixtures.', 'Install with correct sealing and electrical coordination.', 'Test light output, switching, and waterproof integrity.'],
    faq: ['Can old pool lights be changed to LED?', 'Do lights require draining the pool?'],
  },
  'pool-pump-installation': {
    intro: 'Pool pump installation sized for correct turnover, energy use, pipework, and filtration performance.',
    benefits: ['Correct sizing avoids weak flow and wasted electricity.', 'Variable-speed options can reduce operating cost.', 'Commissioning includes valves, pressure, and timer setup.'],
    process: ['Calculate pool volume, head loss, and filtration needs.', 'Select pump type and installation layout.', 'Install pump, unions, valves, and controls.', 'Commission flow and train the owner or facility team.'],
    faq: ['What size pool pump do I need?', 'Are variable-speed pumps worth it in Singapore?'],
  },
  'pool-filtration-systems': {
    intro: 'Filtration system design, repair, and upgrades for cleaner water with less operational friction.',
    benefits: ['Improves clarity and chemical efficiency.', 'Supports residential, condo, hotel, and wellness pools.', 'System choices consider usage load and maintenance staffing.'],
    process: ['Review pool volume, bather load, and plant-room setup.', 'Specify filter type, pump pairing, and valve layout.', 'Install or upgrade equipment with clean access.', 'Tune flow and maintenance intervals.'],
    faq: ['Which pool filter type is best?', 'Can filtration upgrades reduce chemical use?'],
  },
  'water-treatment-systems': {
    intro: 'Water treatment systems for safer, clearer pool water using chlorination, dosing, UV, ozone, and monitoring options.',
    benefits: ['Stabilizes water quality in Singapore heat and rain.', 'Reduces manual chemical guesswork.', 'Supports commercial reporting and maintenance routines.'],
    process: ['Assess current chemistry, dosing habits, and usage patterns.', 'Recommend suitable treatment and monitoring equipment.', 'Install, calibrate, and test the system.', 'Train users on readings and maintenance.'],
    faq: ['Can automation control chlorine and pH?', 'Is UV or ozone suitable for my pool?'],
  },
  'pool-equipment-installation': {
    intro: 'Professional installation for pumps, filters, heaters, dosing systems, controllers, lights, and plant-room upgrades.',
    benefits: ['Equipment is installed for service access and longevity.', 'Reduces premature failure from poor pipework or setup.', 'Clear handover helps owners understand system operation.'],
    process: ['Audit existing equipment, power, drainage, and pipe routes.', 'Plan layout and installation sequence.', 'Install equipment with labeled valves and neat connections.', 'Commission and document operating settings.'],
    faq: ['Can you upgrade an old plant room?', 'Do you supply equipment or install owner-purchased units?'],
  },
  'pool-equipment-repair': {
    intro: 'Repair for pool equipment faults affecting circulation, filtration, lighting, dosing, heating, and controls.',
    benefits: ['Restores performance before water quality deteriorates.', 'Identifies root causes instead of only replacing parts.', 'Supports scheduled and priority response needs.'],
    process: ['Collect fault history and inspect the equipment train.', 'Test mechanical, electrical, and control components.', 'Repair or replace failed parts.', 'Verify performance under normal operating conditions.'],
    faq: ['Why does pool equipment fail repeatedly?', 'Can you service multiple equipment brands?'],
  },
  'pool-water-testing': {
    intro: 'Professional pool water testing for pH, chlorine, alkalinity, calcium hardness, cyanuric acid, and clarity issues.',
    benefits: ['Removes guesswork from chemical treatment.', 'Protects swimmers, equipment, grout, and finishes.', 'Useful for MCST reporting and handover documentation.'],
    process: ['Collect water samples and operating observations.', 'Measure key chemistry and visual indicators.', 'Recommend balancing actions and dosing changes.', 'Set a testing frequency for ongoing stability.'],
    faq: ['How often should pool water be tested?', 'Why does my water look clear but test poorly?'],
  },
  'pool-inspection': {
    intro: 'Pool inspection for property purchases, MCST reviews, renovation planning, safety concerns, and recurring water issues.',
    benefits: ['Gives decision-makers a clear condition snapshot.', 'Highlights safety, waterproofing, equipment, and maintenance risks.', 'Useful before budgeting major upgrades.'],
    process: ['Inspect pool shell, deck, plant room, water quality, and safety items.', 'Document defects and operational risks.', 'Prioritize urgent, medium-term, and optional works.', 'Provide quote-ready recommendations.'],
    faq: ['Do you inspect pools before home purchase?', 'What is included in a pool inspection?'],
  },
  'swimming-pool-cleaning': {
    intro: 'Swimming pool cleaning for clear water, tidy surfaces, balanced chemicals, and a consistently presentable pool area.',
    benefits: ['Removes debris, algae risk, and surface staining.', 'Keeps pools guest-ready between deeper maintenance visits.', 'Combines physical cleaning with water-quality checks.'],
    process: ['Skim, brush, vacuum, and inspect visible surfaces.', 'Clean baskets and check waterline buildup.', 'Test water and adjust basic chemistry.', 'Report concerns before they become repairs.'],
    faq: ['How often should a pool be cleaned?', 'Do cleaning visits include chemical checks?'],
  },
  'weekly-pool-maintenance': {
    intro: 'Weekly pool maintenance for homes, condos, hotels, clubs, and wellness facilities that need consistent water quality.',
    benefits: ['Prevents algae growth during hot and rainy weeks.', 'Creates predictable reporting for property managers.', 'Reduces emergency repair risk through routine checks.'],
    process: ['Clean pool and visible deck interface.', 'Test and balance water chemistry.', 'Inspect pump, filter, valves, and water level.', 'Send service notes and recommendations.'],
    faq: ['Is weekly maintenance necessary in Singapore?', 'Can visits be scheduled outside guest hours?'],
  },
  'monthly-pool-maintenance': {
    intro: 'Monthly maintenance for lower-use private pools and supplementary technical checks alongside owner cleaning.',
    benefits: ['Keeps equipment and chemistry reviewed by a specialist.', 'Suitable for private homes with lighter usage.', 'Identifies wear before it affects the whole pool system.'],
    process: ['Inspect equipment, water clarity, and surface condition.', 'Test and adjust chemistry.', 'Clean key areas and review owner care routine.', 'Recommend any seasonal corrections.'],
    faq: ['Who is monthly maintenance best for?', 'Can I switch from monthly to weekly later?'],
  },
  'green-pool-restoration': {
    intro: 'Green pool restoration for algae blooms, cloudy water, neglected pools, and post-rain water quality crashes.',
    benefits: ['Restores safe clarity through controlled treatment.', 'Protects filters and pumps during recovery.', 'Includes prevention advice for Singapore weather patterns.'],
    process: ['Test water and assess algae severity.', 'Remove debris and protect filtration system.', 'Shock, brush, filter, and rebalance in stages.', 'Confirm clarity and set prevention schedule.'],
    faq: ['How long does green pool recovery take?', 'Can a green pool damage equipment?'],
  },
  'chemical-balancing': {
    intro: 'Chemical balancing for comfortable swimming, stable sanitation, protected equipment, and fewer recurring water problems.',
    benefits: ['Protects grout, tile, metal fittings, and pumps.', 'Improves swimmer comfort and water clarity.', 'Reduces over-dosing and avoidable chemical spend.'],
    process: ['Test pH, sanitizer, alkalinity, hardness, and stabilizer.', 'Calculate controlled dosing adjustments.', 'Circulate and retest where needed.', 'Recommend maintenance thresholds.'],
    faq: ['Why does pool pH keep drifting?', 'Can bad chemical balance damage tiles?'],
  },
  'swimming-pool-construction': {
    intro: 'Swimming pool construction for landed homes, boutique hospitality, wellness spaces, and premium outdoor environments.',
    benefits: ['Designs balance aesthetics, structure, waterproofing, and maintenance.', 'Coordination considers BCA/HDB/MCST site requirements where relevant.', 'Equipment and finishes are selected for long-term operation.'],
    process: ['Develop concept, budget, and site feasibility.', 'Coordinate structural, waterproofing, M&E, and authority considerations.', 'Build, tile, equip, and commission the pool.', 'Handover with operating and maintenance guidance.'],
    faq: ['How long does pool construction take?', 'Do pool builds need approvals in Singapore?'],
  },
  'swimming-pool-renovation': {
    intro: 'Pool renovation for outdated finishes, inefficient systems, leaks, lighting upgrades, and improved guest experience.',
    benefits: ['Raises property appeal without starting from scratch.', 'Combines technical repair with visual renewal.', 'Can be staged to reduce downtime for commercial pools.'],
    process: ['Audit structure, waterproofing, equipment, and finishes.', 'Prioritize repair scope and design upgrades.', 'Execute works with clear staging and protection.', 'Refill, rebalance, and recommission the pool.'],
    faq: ['What can be upgraded during renovation?', 'Can renovation fix recurring leaks?'],
  },
  'pool-refurbishment': {
    intro: 'Pool refurbishment for ageing pools that need surface renewal, equipment improvement, and a cleaner premium presentation.',
    benefits: ['Refreshes appearance and function together.', 'Targets high-impact repairs before cosmetic work.', 'Ideal for condos, clubs, hotels, and private homes.'],
    process: ['Identify safety, finish, and equipment priorities.', 'Confirm materials, schedule, and access plan.', 'Complete refurbishment works in controlled phases.', 'Inspect finish and restart maintenance plan.'],
    faq: ['What is the difference between refurbishment and renovation?', 'Can refurbishment be done in phases?'],
  },
  'swimming-pool-design': {
    intro: 'Swimming pool design that brings together architecture, lifestyle, water movement, lighting, safety, and maintenance access.',
    benefits: ['Creates a pool that looks refined and operates sensibly.', 'Early planning avoids expensive plant-room and drainage mistakes.', 'Design decisions suit Singapore climate and property context.'],
    process: ['Define usage, site constraints, and design direction.', 'Plan size, depth, finishes, lighting, and equipment.', 'Coordinate drawings, budget, and build sequence.', 'Support handover into construction.'],
    faq: ['Can you design pools for small landed homes?', 'Do you design equipment rooms too?'],
  },
  'pool-waterproofing': {
    intro: 'Pool waterproofing for new builds, renovations, leak remediation, tanking defects, and wet-area interfaces.',
    benefits: ['Protects structure and nearby interiors from water migration.', 'Critical before retiling or major refurbishment.', 'Compatible systems are selected for submerged conditions.'],
    process: ['Assess substrate, cracks, joints, and previous failures.', 'Prepare surfaces and detail penetrations.', 'Apply waterproofing system to specification.', 'Test, cure, and proceed with finish works.'],
    faq: ['When should a pool be waterproofed?', 'Can waterproofing stop all leaks?'],
  },
  'flooring-and-tiling': {
    intro: 'Pool flooring and tiling for submerged finishes, coping, wet decks, feature walls, and surrounding leisure areas.',
    benefits: ['Improves safety, cleaning, and design quality.', 'Material choices account for slip resistance and heat.', 'Works can align with waterproofing and drainage upgrades.'],
    process: ['Inspect substrate, drainage, and existing tile condition.', 'Select suitable tiles, grout, and movement joint details.', 'Install with pool-appropriate preparation.', 'Clean, cure, seal where needed, and inspect.'],
    faq: ['Which tiles are suitable around pools?', 'Can you match existing pool tiles?'],
  },
  'jacuzzi-installation': {
    intro: 'Jacuzzi installation for private homes, spa suites, wellness clubs, and hospitality spaces.',
    benefits: ['Integrates hydrotherapy, heating, filtration, and controls.', 'Designs for comfort, access, and maintenance.', 'Can be paired with sauna, steam, or pool renovation works.'],
    process: ['Review location, power, water, drainage, and user needs.', 'Specify jacuzzi system and finish details.', 'Install shell, equipment, controls, and safety items.', 'Commission heat, jets, water quality, and handover care.'],
    faq: ['Can a jacuzzi be added beside an existing pool?', 'What maintenance does a jacuzzi need?'],
  },
  'spa-pool': {
    intro: 'Spa pool design, installation, repair, and care for warm-water relaxation spaces with premium operating standards.',
    benefits: ['Balances comfort, hygiene, heating, and circulation.', 'Suitable for homes, hotels, and wellness operators.', 'Creates a cohesive experience with pool and sauna facilities.'],
    process: ['Define usage, temperature, seating, and circulation needs.', 'Plan equipment, finishes, and controls.', 'Install or refurbish the spa pool system.', 'Commission water treatment and maintenance schedule.'],
    faq: ['How is a spa pool different from a swimming pool?', 'Can spa pools be automated?'],
  },
  'sauna-room': {
    intro: 'Sauna room planning and installation for wellness suites, private residences, gyms, and hospitality amenities.',
    benefits: ['Considers heat performance, ventilation, timber, and user comfort.', 'Coordinates neatly with nearby pool and shower areas.', 'Supports premium wellness positioning for properties.'],
    process: ['Assess room location, ventilation, power, and moisture control.', 'Select heater, timber, seating, lighting, and controls.', 'Build and install sauna components.', 'Test performance and safety controls.'],
    faq: ['Can a sauna be installed beside a pool?', 'What power supply does a sauna need?'],
  },
  'steam-room': {
    intro: 'Steam room installation and refurbishment with attention to waterproofing, drainage, ventilation, and user comfort.',
    benefits: ['Creates a refined wellness amenity with controlled moisture.', 'Protects surrounding spaces through proper tanking and ventilation.', 'Pairs well with pool, spa, and shower-zone upgrades.'],
    process: ['Review room envelope, falls, drainage, and services.', 'Plan steam generator, finishes, seating, and controls.', 'Waterproof, tile, install, and ventilate the room.', 'Commission temperature, steam output, and safety.'],
    faq: ['Does a steam room need waterproofing?', 'Can an existing shower room become a steam room?'],
  },
  'water-feature-installation': {
    intro: 'Water feature installation for residences, commercial entrances, hotels, gardens, and poolside statement areas.',
    benefits: ['Creates a strong first impression and acoustic softness.', 'Includes pump, filtration, drainage, and access planning.', 'Designs can be low-maintenance and water-efficient.'],
    process: ['Define visual concept, sound level, and site constraints.', 'Plan waterproofing, pump, controls, and service access.', 'Build and install feature components.', 'Commission flow, lighting, and care routine.'],
    faq: ['Can water features be water-efficient?', 'Do water features need filtration?'],
  },
  'water-fountain': {
    intro: 'Water fountain design, installation, and repair for homes, hotels, offices, schools, and public-facing landscapes.',
    benefits: ['Improves arrival experience and cooling ambience.', 'System design accounts for wind, splash, and maintenance.', 'Lighting and automation can be integrated cleanly.'],
    process: ['Assess location, wind exposure, drainage, and power.', 'Specify basin, pump, nozzle, filtration, and lighting.', 'Install fountain system and finishes.', 'Tune water pattern and maintenance settings.'],
    faq: ['How much maintenance does a fountain need?', 'Can fountains be automated?'],
  },
  'musical-fountain': {
    intro: 'Musical fountain systems with coordinated water movement, lighting, controls, and sound for destination-style features.',
    benefits: ['Creates memorable experiences for hospitality and commercial sites.', 'Sequencing balances visual impact with reliable operation.', 'Maintenance planning is built into the control strategy.'],
    process: ['Define show scale, audience position, and operating schedule.', 'Design pump, nozzle, lighting, audio, and control systems.', 'Install and program sequences.', 'Test, tune, and train operators.'],
    faq: ['Where are musical fountains suitable?', 'Can shows be changed after installation?'],
  },
  'mist-and-fog-system': {
    intro: 'Mist and fog systems for cooling, atmosphere, water features, garden areas, and outdoor hospitality spaces.',
    benefits: ['Adds comfort and visual drama in Singapore heat.', 'Nozzle and pump selection reduces dripping and mess.', 'Can support poolside, landscape, and event environments.'],
    process: ['Assess coverage area, wind, power, and water quality.', 'Specify pump pressure, filtration, nozzles, and controls.', 'Install lines neatly with service access.', 'Tune output and maintenance schedule.'],
    faq: ['Can mist systems cool outdoor areas?', 'Do mist nozzles clog easily?'],
  },
  'water-play': {
    intro: 'Water play systems for schools, family clubs, condos, hotels, and child-friendly recreation spaces.',
    benefits: ['Designs prioritize safety, durability, and easy supervision.', 'Water treatment and drainage are planned from the start.', 'Play elements can be scaled for compact or larger sites.'],
    process: ['Define age group, capacity, safety, and site conditions.', 'Plan splash features, surfacing, filtration, and drainage.', 'Install fixtures and controls.', 'Test water quality, operation, and safety details.'],
    faq: ['What safety issues matter for water play?', 'Can water play be added to an existing pool area?'],
  },
  'aqua-gym': {
    intro: 'Aqua gym planning and installation for wellness, rehabilitation, hospitality, and private fitness environments.',
    benefits: ['Supports low-impact training and premium wellness programs.', 'Equipment selection considers water depth and user profiles.', 'Can integrate with spa, pool, and changing-room upgrades.'],
    process: ['Define training goals, user types, and pool conditions.', 'Select suitable aqua equipment and layout.', 'Install fixtures or movable equipment systems.', 'Train operators on care and storage.'],
    faq: ['What pool depth is best for aqua gym?', 'Can aqua gym equipment be removable?'],
  },
  'bio-pond': {
    intro: 'Bio pond systems that use balanced planting, circulation, and biological filtration for natural water clarity.',
    benefits: ['Creates a calm landscape feature with ecological character.', 'Reduces reliance on harsh chemical treatment.', 'Suitable for gardens, boutique hospitality, and wellness settings.'],
    process: ['Review sun, shade, planting, and water-volume needs.', 'Design circulation, planting zones, and biological filtration.', 'Build pond structure and filtration system.', 'Balance water and set maintenance routine.'],
    faq: ['Does a bio pond need a pump?', 'Can fish live in a bio pond?'],
  },
  'lily-pond': {
    intro: 'Lily pond design and maintenance for peaceful gardens, entrances, courtyards, and resort-style landscapes.',
    benefits: ['Adds texture, shade, and a refined garden focal point.', 'Planting is selected for local climate and water depth.', 'Maintenance plans keep water healthy and visually clean.'],
    process: ['Assess location, sunlight, depth, and desired planting.', 'Plan pond lining, circulation, and biological balance.', 'Install plants, filtration, and finishing details.', 'Guide feeding, pruning, and water care.'],
    faq: ['How much sun do lilies need?', 'How do you prevent stagnant water?'],
  },
  'biological-filtration-system': {
    intro: 'Biological filtration systems for ponds and natural water features that need stable clarity without over-chemical treatment.',
    benefits: ['Supports healthier pond ecology.', 'Improves clarity by encouraging beneficial bacteria.', 'Can be retrofitted to many existing pond systems.'],
    process: ['Measure pond size, load, plants, fish, and circulation.', 'Specify filter media, pump flow, and maintenance access.', 'Install or upgrade the filtration system.', 'Seed, monitor, and tune biological performance.'],
    faq: ['How long does biological filtration take to mature?', 'Can it clear a green pond?'],
  },
  'pond-maintenance': {
    intro: 'Pond maintenance for clear water, healthy plants, reliable pumps, balanced filtration, and attractive landscape presentation.',
    benefits: ['Prevents sludge, odour, algae, and pump blockage.', 'Protects fish, lilies, and biological filter health.', 'Keeps commercial and residential water gardens guest-ready.'],
    process: ['Remove debris and inspect water condition.', 'Check pumps, filters, plants, and pond edges.', 'Clean or service filtration components.', 'Recommend seasonal care and corrective work.'],
    faq: ['How often should a pond be maintained?', 'Can you restore a neglected pond?'],
  },
};

export const flatServices = serviceCategories.flatMap((category) => [
  {
    title: category.title,
    slug: category.slug,
    category: category.title,
    description: category.description,
    intro: `${category.title} services for Singapore homes, condos, hotels, and commercial facilities with senior-led assessment and premium workmanship.`,
    benefits: [
      'Clear scope and transparent reporting before work begins.',
      'Singapore site practices for MCST, commercial, and landed property environments.',
      'Neat execution, durable materials, and practical handover guidance.',
    ],
    process: ['Assess site and system condition.', 'Confirm scope, access, and compliance needs.', 'Deliver works with tidy site controls.', 'Report completion and maintenance recommendations.'],
    serviceFaqs: [
      { question: `Do you provide ${category.title.toLowerCase()} across Singapore?`, answer: `Yes. We support ${category.title.toLowerCase()} needs across key Singapore districts including ${serviceAreas.slice(0, 5).join(', ')} and surrounding areas.` },
      { question: 'Can you work with MCST or property managers?', answer: 'Yes. We prepare clear scopes, access plans, and service notes suitable for condo and commercial property teams.' },
    ],
    image: category.image,
    parentSlug: null,
  },
  ...category.subServices.map((title) => ({
    title,
    slug: slugifyService(title),
    category: category.title,
    description: serviceCopy[slugifyService(title)]?.intro || `${title} by specialist Singapore pool technicians with clean workmanship, dependable scheduling, and clear reporting.`,
    intro: serviceCopy[slugifyService(title)]?.intro,
    benefits: serviceCopy[slugifyService(title)]?.benefits,
    process: serviceCopy[slugifyService(title)]?.process,
    serviceFaqs: (serviceCopy[slugifyService(title)]?.faq || []).map((question, index) => ({
      question,
      answer: index === 0
        ? `Our technicians assess ${title.toLowerCase()} conditions on site, explain the cause, and recommend the most practical fix for Singapore pool environments.`
        : `Yes. The scope is planned around access, downtime, water quality, and property requirements before work begins.`,
    })),
    image: category.image,
    parentSlug: category.slug,
  })),
]);

export const projects = [
  {
    title: 'Sentosa Cove Infinity Pool',
    category: 'Luxury Residence',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Orchard Hotel Pool Refurbishment',
    category: 'Hospitality',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Condo Filtration Upgrade',
    category: 'Residential Estate',
    image: 'https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Wellness Spa Hydro Suite',
    category: 'Spa & Wellness',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
  },
];

export const testimonials = [
  {
    name: 'Elaine Tan',
    role: 'Condo MCST Chairperson',
    quote: 'The team solved a recurring filtration issue with calm professionalism and left our facility cleaner than before.',
  },
  {
    name: 'Marcus Lim',
    role: 'Homeowner, Bukit Timah',
    quote: 'Aqua Pool Solutions gave clear options, respected the design of our home, and delivered a pool renovation that feels resort-grade.',
  },
  {
    name: 'Nadia Rahman',
    role: 'Hotel Operations Manager',
    quote: 'Their maintenance reporting is excellent. We always know the water condition, tasks completed, and next recommendations.',
  },
];

export const faqs = [
  {
    question: 'Do you provide emergency pool repair in Singapore?',
    answer: 'Yes. Urgent leak, pump, filtration, and water quality issues can be assessed quickly, with priority scheduling for commercial facilities.',
  },
  {
    question: 'Can you maintain condo and hotel pools?',
    answer: 'Yes. We support residential estates, hotels, schools, gyms, wellness facilities, and private homes with documented maintenance plans.',
  },
  {
    question: 'Do you handle design and construction?',
    answer: 'Yes. We manage pool design, construction, renovation, waterproofing, tiling, equipment selection, and handover support.',
  },
  {
    question: 'Can my website content be managed in Sanity?',
    answer: 'Yes. This build includes Sanity schemas for services, projects, blog posts, FAQs, testimonials, settings, navigation, SEO, and page content.',
  },
];

export const blogPosts = [
  {
    title: 'How Often Should a Singapore Pool Be Serviced?',
    slug: 'how-often-should-a-singapore-pool-be-serviced',
    excerpt: 'A practical guide to water testing, cleaning frequency, and equipment checks in Singapore weather.',
    date: '2026-07-12',
    image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Signs Your Pool Pump Needs Professional Attention',
    slug: 'signs-your-pool-pump-needs-professional-attention',
    excerpt: 'Noise, pressure changes, warm motors, and cloudy water can all point to equipment problems.',
    date: '2026-06-24',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Pool Renovation Choices That Raise Property Appeal',
    slug: 'pool-renovation-choices-that-raise-property-appeal',
    excerpt: 'Tiling, lighting, waterproofing, and water features that make an older pool feel premium again.',
    date: '2026-05-18',
    image: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=1200&q=80',
  },
];

export const industries = [
  'Private Residences',
  'Condominiums',
  'Hotels & Resorts',
  'Schools',
  'Wellness Clubs',
  'Commercial Facilities',
];

export const stats = [
  ['14+', 'Years of specialist pool work'],
  ['1,200+', 'Service jobs completed'],
  ['24h', 'Priority response available'],
  ['98%', 'Client retention on maintenance plans'],
];

export const contactItems = [
  { label: company.phone, icon: Phone, href: `tel:${company.phone.replace(/\s/g, '')}` },
  { label: company.email, icon: Mail, href: `mailto:${company.email}` },
  { label: company.address, icon: MapPin, href: '/contact' },
];

export const trustBadges = [
  { title: 'BizSAFE Level 3 / Star Ready', icon: ShieldCheck },
  { title: 'PUB Water Efficiency & Licensed Plumber Coordination', icon: Droplets },
  { title: 'HDB / BCA / MCST Site Compliance', icon: BadgeCheck },
  { title: 'WhatsApp Business Response', icon: MessageCircle },
  { title: 'Premium Workmanship', icon: Sparkles },
  { title: 'Instant Cost Estimator', icon: Calculator },
];
