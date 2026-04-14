/**
 * Seed Data — Peak Comfort HVAC
 *
 * Fictional HVAC company serving the Dallas–Fort Worth metroplex.
 * Run `pnpm seed` from packages/sanity to import into your Sanity project.
 *
 * Document IDs use human-readable strings for easy reference.
 * Singleton documents use their type name as the ID.
 */

// ── Portable Text Helper ───────────────────────────────────────────────

let keyCounter = 0;
function key(): string {
	return `key${++keyCounter}`;
}

function pt(text: string) {
	return [
		{
			_type: 'block',
			_key: key(),
			style: 'normal',
			markDefs: [],
			children: [{ _type: 'span', _key: key(), marks: [], text }]
		}
	];
}

function ptMulti(...paragraphs: string[]) {
	return paragraphs.map((text) => ({
		_type: 'block',
		_key: key(),
		style: 'normal',
		markDefs: [],
		children: [{ _type: 'span', _key: key(), marks: [], text }]
	}));
}

// ── Document IDs ───────────────────────────────────────────────────────

const IDS = {
	siteSettings: 'siteSettings',
	navigation: 'mainNavigation',
	footerSettings: 'footerSettings',
	homePage: 'homePage',
	aboutPage: 'aboutPage',
	servicesIndexPage: 'servicesIndexPage',
	contactPage: 'contactPage',
	faqPage: 'faqPage',
	blogIndexPage: 'blogIndexPage',
	// Services
	acInstall: 'service-ac-installation',
	heatingRepair: 'service-heating-repair',
	airQuality: 'service-air-quality-testing',
	maintenance: 'service-maintenance-plans',
	// Service Areas
	fortWorth: 'area-fort-worth',
	arlington: 'area-arlington',
	mansfield: 'area-mansfield',
	burleson: 'area-burleson',
	// FAQs
	faq1: 'faq-1',
	faq2: 'faq-2',
	faq3: 'faq-3',
	faq4: 'faq-4',
	faq5: 'faq-5',
	faq6: 'faq-6',
	// Testimonials
	t1: 'testimonial-1',
	t2: 'testimonial-2',
	t3: 'testimonial-3',
	t4: 'testimonial-4',
	// Team
	mike: 'team-mike-rodriguez',
	sarah: 'team-sarah-chen',
	// Posts
	post1: 'post-1',
	post2: 'post-2',
	post3: 'post-3',
	// Categories
	catHvac: 'category-hvac-tips',
	catSeasonal: 'category-seasonal-guides'
} as const;

// ── Site Settings ─────────────────────────────────────────────────────

const siteSettings = {
	_id: IDS.siteSettings,
	_type: 'siteSettings',
	businessName: 'Peak Comfort HVAC',
	tagline: 'Your Comfort Is Our Priority',
	primaryPhone: '(817) 555-0147',
	email: 'service@peakcomforthvac.com',
	address: {
		street: '4821 Weatherford Hwy',
		city: 'Fort Worth',
		state: 'TX',
		zip: '76114',
		country: 'US'
	},
	businessHours: [
		{ _key: key(), day: 'Monday', openTime: '7:00 AM', closeTime: '7:00 PM', closed: false },
		{ _key: key(), day: 'Tuesday', openTime: '7:00 AM', closeTime: '7:00 PM', closed: false },
		{ _key: key(), day: 'Wednesday', openTime: '7:00 AM', closeTime: '7:00 PM', closed: false },
		{ _key: key(), day: 'Thursday', openTime: '7:00 AM', closeTime: '7:00 PM', closed: false },
		{ _key: key(), day: 'Friday', openTime: '7:00 AM', closeTime: '7:00 PM', closed: false },
		{ _key: key(), day: 'Saturday', openTime: '8:00 AM', closeTime: '5:00 PM', closed: false },
		{ _key: key(), day: 'Sunday', openTime: '', closeTime: '', closed: true }
	],
	serviceRadiusSummary: 'Serving the DFW Metroplex — Fort Worth, Arlington, Mansfield, Burleson and surrounding communities',
	socialProfiles: [
		{ _key: key(), platform: 'facebook', url: 'https://facebook.com/peakcomforthvac', label: 'Follow Peak Comfort HVAC on Facebook' },
		{ _key: key(), platform: 'google', url: 'https://g.page/peakcomforthvac', label: 'Leave us a review on Google' },
		{ _key: key(), platform: 'instagram', url: 'https://instagram.com/peakcomforthvac', label: 'Follow Peak Comfort HVAC on Instagram' }
	],
	defaultSeoTitle: 'Peak Comfort HVAC | Heating & Cooling Services in Fort Worth, TX',
	defaultMetaDescription: 'Expert HVAC installation, repair, and maintenance in Fort Worth, Arlington, Mansfield, and Burleson, TX. Call (817) 555-0147 for same-day service.',
	canonicalDomain: 'https://peakcomforthvac.com',
	primaryCtaLabel: 'Schedule Service',
	primaryCtaHref: '/contact',
	secondaryCtaLabel: 'Learn More',
	secondaryCtaHref: '/about',
	vercelAnalyticsEnabled: true
};

// ── Navigation ────────────────────────────────────────────────────────

const navigation = {
	_id: IDS.navigation,
	_type: 'navigation',
	title: 'Main Navigation',
	items: [
		{ _key: key(), label: 'Home', href: '/' },
		{
			_key: key(),
			label: 'Services',
			href: '/services',
			children: [
				{ _key: key(), label: 'AC Installation', href: '/services/ac-installation' },
				{ _key: key(), label: 'Heating Repair', href: '/services/heating-repair' },
				{ _key: key(), label: 'Air Quality Testing', href: '/services/air-quality-testing' },
				{ _key: key(), label: 'Maintenance Plans', href: '/services/maintenance-plans' }
			]
		},
		{ _key: key(), label: 'Service Areas', href: '/service-areas' },
		{ _key: key(), label: 'About', href: '/about' },
		{ _key: key(), label: 'Blog', href: '/blog' },
		{ _key: key(), label: 'FAQ', href: '/faq' },
		{ _key: key(), label: 'Contact', href: '/contact' }
	]
};

// ── Footer Settings ───────────────────────────────────────────────────

const footerSettings = {
	_id: IDS.footerSettings,
	_type: 'footerSettings',
	columns: [
		{
			_key: key(),
			heading: 'Services',
			links: [
				{ _key: key(), label: 'AC Installation', href: '/services/ac-installation' },
				{ _key: key(), label: 'Heating Repair', href: '/services/heating-repair' },
				{ _key: key(), label: 'Air Quality Testing', href: '/services/air-quality-testing' },
				{ _key: key(), label: 'Maintenance Plans', href: '/services/maintenance-plans' },
				{ _key: key(), label: 'All Services', href: '/services' }
			]
		},
		{
			_key: key(),
			heading: 'Service Areas',
			links: [
				{ _key: key(), label: 'Fort Worth', href: '/service-areas/fort-worth' },
				{ _key: key(), label: 'Arlington', href: '/service-areas/arlington' },
				{ _key: key(), label: 'Mansfield', href: '/service-areas/mansfield' },
				{ _key: key(), label: 'Burleson', href: '/service-areas/burleson' }
			]
		},
		{
			_key: key(),
			heading: 'Company',
			links: [
				{ _key: key(), label: 'About Us', href: '/about' },
				{ _key: key(), label: 'Blog', href: '/blog' },
				{ _key: key(), label: 'FAQ', href: '/faq' },
				{ _key: key(), label: 'Contact', href: '/contact' }
			]
		}
	],
	copyrightText: 'Peak Comfort HVAC',
	bottomLinks: [
		{ _key: key(), label: 'Privacy Policy', href: '/privacy' },
		{ _key: key(), label: 'Terms of Service', href: '/terms' }
	]
};

// ── Team Members ──────────────────────────────────────────────────────

const teamMike = {
	_id: IDS.mike,
	_type: 'teamMember',
	name: 'Mike Rodriguez',
	role: 'Owner & Lead HVAC Technician',
	bio: ptMulti(
		'Mike founded Peak Comfort HVAC in 2012 after 8 years working for a regional HVAC company. A Fort Worth native, he set out to build a service company that treated customers the way he\'d want to be treated — honest pricing, skilled work, and showing up on time.',
		'Mike holds a Texas HVAC contractor license and is a certified NATE technician. Outside of work, he coaches his daughter\'s soccer team and volunteers with Habitat for Humanity.'
	),
	sortOrder: 1
};

const teamSarah = {
	_id: IDS.sarah,
	_type: 'teamMember',
	name: 'Sarah Chen',
	role: 'Operations Manager',
	bio: pt(
		'Sarah joined Peak Comfort in 2016 and keeps every installation and service call running smoothly. She manages scheduling, customer communications, and vendor relationships. If you\'ve called our office, you\'ve probably spoken with Sarah.'
	),
	sortOrder: 2
};

// ── Services ──────────────────────────────────────────────────────────

const serviceAC = {
	_id: IDS.acInstall,
	_type: 'service',
	title: 'AC Installation',
	slug: { _type: 'slug', current: 'ac-installation' },
	shortDescription: 'Energy-efficient air conditioning systems installed by factory-trained technicians. We carry leading brands including Carrier, Lennox, and Trane.',
	overviewHeadline: 'Stay Cool All Summer With a New AC System',
	overviewBody: ptMulti(
		'A new, properly sized air conditioning system can cut your cooling costs by up to 30% compared to a 10-year-old unit. Peak Comfort HVAC handles everything from load calculation and equipment selection to installation and first-year maintenance.',
		'Every installation includes a Manual J load calculation to ensure your new system is perfectly matched to your home\'s square footage, insulation, and sun exposure. An oversized or undersized unit will short-cycle, reducing efficiency and comfort.'
	),
	benefits: [
		{ _key: key(), headline: 'Lower Energy Bills', body: 'Modern SEER2-rated systems use significantly less electricity than equipment from 10+ years ago.' },
		{ _key: key(), headline: 'Manufacturer Warranty', body: 'All equipment comes with a 10-year parts warranty when registered. Labor warranty included.' },
		{ _key: key(), headline: 'Same-Week Installation', body: 'Most installations are completed within 3–5 business days of your equipment selection.' }
	],
	processHeadline: 'Our Installation Process',
	processSteps: [
		{ _key: key(), stepNumber: 1, headline: 'Free In-Home Assessment', body: 'A technician visits to measure your space, check ductwork, and recommend the right system.' },
		{ _key: key(), stepNumber: 2, headline: 'Equipment Selection', body: 'We present 2–3 options at different price points. No pressure — just clear information.' },
		{ _key: key(), stepNumber: 3, headline: 'Professional Installation', body: 'Our two-person crew completes most installations in 4–6 hours with minimal disruption.' },
		{ _key: key(), stepNumber: 4, headline: 'System Walk-Through', body: 'We show you how to operate your new system and smart thermostat, and register your warranty.' }
	],
	relatedFaqs: [
		{ _type: 'reference', _ref: IDS.faq1 },
		{ _type: 'reference', _ref: IDS.faq3 }
	],
	relatedTestimonials: [
		{ _type: 'reference', _ref: IDS.t1 }
	],
	publishedAt: '2024-03-01T00:00:00Z',
	featured: true,
	sortOrder: 1,
	seo: {
		seoTitle: 'AC Installation Fort Worth TX | Peak Comfort HVAC',
		metaDescription: 'Professional AC installation in Fort Worth and DFW. Carrier, Lennox & Trane systems. Free in-home estimate. Call (817) 555-0147.'
	}
};

const serviceHeating = {
	_id: IDS.heatingRepair,
	_type: 'service',
	title: 'Heating Repair',
	slug: { _type: 'slug', current: 'heating-repair' },
	shortDescription: 'Fast, reliable furnace and heat pump repair for North Texas winters. We service all major brands and offer same-day emergency appointments.',
	overviewHeadline: 'Don\'t Get Left in the Cold',
	overviewBody: ptMulti(
		'When your heater stops working on a cold Texas morning, Peak Comfort HVAC is the team to call. Our technicians carry common replacement parts on every service truck, which means most repairs are completed on the first visit.',
		'We work on all brands of gas furnaces, heat pumps, and electric air handlers. Diagnostic fee is waived when you proceed with the repair.'
	),
	benefits: [
		{ _key: key(), headline: 'Same-Day Service Available', body: 'Call before noon and we\'ll usually have a tech at your door that afternoon.' },
		{ _key: key(), headline: 'Parts on Every Truck', body: 'We stock the most common components so you\'re not waiting on a parts order.' },
		{ _key: key(), headline: 'Honest Diagnosis', body: 'We\'ll always tell you the true cost to repair vs. replace so you can make an informed decision.' }
	],
	processSteps: [
		{ _key: key(), stepNumber: 1, headline: 'Diagnostic Visit', body: 'We identify the root cause and give you a flat-rate repair quote before any work begins.' },
		{ _key: key(), stepNumber: 2, headline: 'Repair or Replace', body: 'You decide whether to repair based on system age and repair cost vs. replacement value.' },
		{ _key: key(), stepNumber: 3, headline: 'Quality Repair', body: 'All repairs use OEM or quality aftermarket parts with a 1-year parts and labor warranty.' }
	],
	relatedFaqs: [
		{ _type: 'reference', _ref: IDS.faq2 }
	],
	relatedTestimonials: [
		{ _type: 'reference', _ref: IDS.t2 }
	],
	publishedAt: '2024-03-02T00:00:00Z',
	featured: true,
	sortOrder: 2,
	seo: {
		seoTitle: 'Heating Repair Fort Worth TX | Peak Comfort HVAC',
		metaDescription: 'Same-day furnace and heat pump repair in Fort Worth, TX. All brands serviced. Diagnostic fee waived with repair. Call (817) 555-0147.'
	}
};

const serviceAirQuality = {
	_id: IDS.airQuality,
	_type: 'service',
	title: 'Air Quality Testing',
	slug: { _type: 'slug', current: 'air-quality-testing' },
	shortDescription: 'Identify mold, allergens, and pollutants in your home\'s air. Professional testing with certified equipment and a written remediation plan.',
	overviewHeadline: 'Breathe Easier in Your Own Home',
	overviewBody: pt(
		'Poor indoor air quality can trigger allergies, asthma, and other respiratory issues. Peak Comfort HVAC uses calibrated testing equipment to measure particulates, VOCs, humidity, and biological contaminants. We follow up every test with a detailed report and a customized remediation plan.'
	),
	benefits: [
		{ _key: key(), headline: 'Certified Testing Equipment', body: 'EPA-approved meters and sampling kits that meet residential indoor air quality standards.' },
		{ _key: key(), headline: 'Written Report', body: 'You receive a detailed PDF report with readings, comparisons to EPA guidelines, and next steps.' },
		{ _key: key(), headline: 'Remediation Solutions', body: 'We offer whole-home air purifiers, UV lights, and dehumidifiers to address identified problems.' }
	],
	publishedAt: '2024-03-03T00:00:00Z',
	featured: false,
	sortOrder: 3,
	seo: {
		seoTitle: 'Indoor Air Quality Testing Fort Worth TX | Peak Comfort HVAC',
		metaDescription: 'Professional indoor air quality testing in Fort Worth and DFW. Mold, allergen & VOC testing. Written report included. Call (817) 555-0147.'
	}
};

const serviceMaintenance = {
	_id: IDS.maintenance,
	_type: 'service',
	title: 'Maintenance Plans',
	slug: { _type: 'slug', current: 'maintenance-plans' },
	shortDescription: 'Annual tune-up plans that keep your HVAC running efficiently and catch problems before they become breakdowns.',
	overviewHeadline: 'Prevent Problems Before They Start',
	overviewBody: ptMulti(
		'Regular HVAC maintenance extends equipment life by 5–8 years and reduces the likelihood of a mid-summer breakdown. Our Comfort Club members receive priority scheduling, discounted repairs, and an annual system tune-up.',
		'Maintenance plans are available for single systems, multi-zone homes, and commercial properties.'
	),
	benefits: [
		{ _key: key(), headline: 'Priority Scheduling', body: 'Members skip the line — we fit you in within 24 hours, even during peak demand.' },
		{ _key: key(), headline: '15% Repair Discount', body: 'All repairs are discounted for active Comfort Club members.' },
		{ _key: key(), headline: 'Annual System Check', body: 'Full 21-point inspection of your heating and cooling system each year.' }
	],
	publishedAt: '2024-03-04T00:00:00Z',
	featured: false,
	sortOrder: 4,
	seo: {
		seoTitle: 'HVAC Maintenance Plans Fort Worth TX | Peak Comfort HVAC',
		metaDescription: 'Annual HVAC maintenance plans in Fort Worth and DFW. Priority service, repair discounts, and full system tune-up. Call (817) 555-0147.'
	}
};

// ── Service Areas ─────────────────────────────────────────────────────

const areaFortWorth = {
	_id: IDS.fortWorth,
	_type: 'serviceArea',
	title: 'Fort Worth',
	slug: { _type: 'slug', current: 'fort-worth' },
	state: 'TX',
	localHeadline: 'HVAC Services in Fort Worth, TX',
	localIntroBody: ptMulti(
		'Fort Worth\'s hot summers and occasional cold snaps put real demands on your HVAC system. Peak Comfort HVAC has been serving Fort Worth homeowners and businesses since 2012, with a team that knows the local climate, building styles, and utility rate structures.',
		'We offer same-day service in most Fort Worth zip codes and maintain a warehouse of common parts to keep first-visit repair rates high.'
	),
	relatedServices: [
		{ _type: 'reference', _ref: IDS.acInstall },
		{ _type: 'reference', _ref: IDS.heatingRepair },
		{ _type: 'reference', _ref: IDS.airQuality },
		{ _type: 'reference', _ref: IDS.maintenance }
	],
	localTrustSignals: [
		{ _key: key(), label: 'Years Serving Fort Worth', body: '12+' },
		{ _key: key(), label: 'Five-Star Google Reviews', body: '400+' },
		{ _key: key(), label: 'Same-Day Service Calls', body: '95% fulfilled' }
	],
	ctaHeadline: 'Need HVAC Help in Fort Worth Today?',
	seo: {
		seoTitle: 'HVAC Services Fort Worth TX | Peak Comfort HVAC',
		metaDescription: 'Expert AC installation, heating repair & maintenance in Fort Worth, TX. 12+ years serving the community. Call (817) 555-0147 for same-day service.'
	}
};

const areaArlington = {
	_id: IDS.arlington,
	_type: 'serviceArea',
	title: 'Arlington',
	slug: { _type: 'slug', current: 'arlington' },
	state: 'TX',
	localHeadline: 'Heating & Cooling Services in Arlington, TX',
	localIntroBody: pt(
		'From the neighborhoods near AT&T Stadium to the quiet streets of South Arlington, Peak Comfort HVAC provides trusted HVAC services throughout the city. We\'re a short drive away and offer afternoon appointments for most Arlington calls.'
	),
	relatedServices: [
		{ _type: 'reference', _ref: IDS.acInstall },
		{ _type: 'reference', _ref: IDS.heatingRepair },
		{ _type: 'reference', _ref: IDS.maintenance }
	],
	localTrustSignals: [
		{ _key: key(), label: 'Response Time', body: 'Under 2 hours for emergency calls' },
		{ _key: key(), label: 'Satisfied Customers', body: '500+ in Arlington' }
	],
	ctaHeadline: 'Ready to Schedule Your Arlington HVAC Service?',
	seo: {
		seoTitle: 'HVAC Services Arlington TX | Peak Comfort HVAC',
		metaDescription: 'AC repair, heating installation & maintenance in Arlington, TX. Licensed & insured. Call Peak Comfort HVAC at (817) 555-0147.'
	}
};

const areaMansfield = {
	_id: IDS.mansfield,
	_type: 'serviceArea',
	title: 'Mansfield',
	slug: { _type: 'slug', current: 'mansfield' },
	state: 'TX',
	localHeadline: 'HVAC Installation & Repair in Mansfield, TX',
	localIntroBody: pt(
		'Mansfield\'s newer subdivisions and established neighborhoods both count on Peak Comfort HVAC for reliable heating and cooling. We service all equipment types and offer Saturday appointments to work around your schedule.'
	),
	relatedServices: [
		{ _type: 'reference', _ref: IDS.acInstall },
		{ _type: 'reference', _ref: IDS.heatingRepair }
	],
	ctaHeadline: 'Get Expert HVAC Service in Mansfield Today',
	seo: {
		seoTitle: 'HVAC Services Mansfield TX | Peak Comfort HVAC',
		metaDescription: 'Professional HVAC services in Mansfield, TX. AC installation, heating repair & maintenance. Call (817) 555-0147 to schedule.'
	}
};

const areaBurleson = {
	_id: IDS.burleson,
	_type: 'serviceArea',
	title: 'Burleson',
	slug: { _type: 'slug', current: 'burleson' },
	state: 'TX',
	localHeadline: 'Trusted HVAC Services in Burleson, TX',
	localIntroBody: pt(
		'Burleson homeowners trust Peak Comfort HVAC for everything from new system installations to emergency repairs. Our technicians are familiar with the area\'s housing stock and provide honest recommendations without upselling you on unnecessary work.'
	),
	relatedServices: [
		{ _type: 'reference', _ref: IDS.acInstall },
		{ _type: 'reference', _ref: IDS.maintenance }
	],
	ctaHeadline: 'Schedule Your Burleson HVAC Service',
	seo: {
		seoTitle: 'HVAC Services Burleson TX | Peak Comfort HVAC',
		metaDescription: 'Heating and cooling services in Burleson, TX. Same-week installations and same-day repairs available. Call (817) 555-0147.'
	}
};

// ── FAQ Items ─────────────────────────────────────────────────────────

const faqItems = [
	{
		_id: IDS.faq1,
		_type: 'faqItem',
		question: 'How do I know if my AC needs to be replaced or just repaired?',
		answer: ptMulti(
			'The general rule of thumb: if the repair costs more than 50% of the unit\'s remaining value, replacement is usually the smarter investment. Age is also a factor — systems over 12–15 years old are approaching the end of their reliable service life.',
			'We\'ll always give you a clear breakdown of repair cost vs. replacement cost so you can make an informed choice. There\'s no pressure to replace if a repair makes financial sense.'
		),
		category: 'General',
		relatedService: { _type: 'reference', _ref: IDS.acInstall },
		sortOrder: 1
	},
	{
		_id: IDS.faq2,
		_type: 'faqItem',
		question: 'My heater is blowing cold air. What should I check before calling?',
		answer: ptMulti(
			'Before calling, check three things: (1) Make sure the thermostat is set to "Heat" mode and the set temperature is above the current room temperature. (2) Check if your air filter is clogged — a dirty filter can cause the furnace to overheat and shut off. (3) Look at your circuit breaker panel and make sure the furnace breaker hasn\'t tripped.',
			'If those all look fine and the heater is still blowing cold air, it\'s time to call us. The most common causes are a faulty ignitor, a tripped high-limit switch, or a cracked heat exchanger.'
		),
		category: 'General',
		relatedService: { _type: 'reference', _ref: IDS.heatingRepair },
		sortOrder: 2
	},
	{
		_id: IDS.faq3,
		_type: 'faqItem',
		question: 'What SEER2 rating should I look for in a new AC system?',
		answer: ptMulti(
			'For Texas, we generally recommend a SEER2 rating of at least 15–17 for most homes. Higher SEER2 systems cost more upfront but deliver meaningful savings on your energy bill, especially given how long DFW cooling seasons run.',
			'The "right" SEER2 depends on how many hours per year you run your AC, your current electricity rate, and how long you plan to stay in your home. We\'ll help you calculate the payback period for each option we quote.'
		),
		category: 'Equipment',
		relatedService: { _type: 'reference', _ref: IDS.acInstall },
		sortOrder: 3
	},
	{
		_id: IDS.faq4,
		_type: 'faqItem',
		question: 'How often should I change my HVAC air filter?',
		answer: pt(
			'For standard 1-inch filters, every 30–60 days is typical for most homes. If you have pets, allergies, or a dusty environment, err toward 30 days. Thicker 4–5 inch media filters last 6–12 months. Check the filter monthly — if it looks visibly gray, replace it regardless of how recently you last changed it.'
		),
		category: 'Maintenance',
		sortOrder: 1
	},
	{
		_id: IDS.faq5,
		_type: 'faqItem',
		question: 'What does an HVAC tune-up include?',
		answer: ptMulti(
			'Our 21-point tune-up includes: checking refrigerant levels, cleaning the evaporator and condenser coils, inspecting and lubricating all moving parts, testing electrical connections, measuring airflow across the system, calibrating the thermostat, and cleaning the condensate drain.',
			'We also provide a written report of the system\'s condition and flag any concerns before they become bigger problems.'
		),
		category: 'Maintenance',
		relatedService: { _type: 'reference', _ref: IDS.maintenance },
		sortOrder: 2
	},
	{
		_id: IDS.faq6,
		_type: 'faqItem',
		question: 'Do you offer financing for new HVAC systems?',
		answer: pt(
			'Yes. We partner with a third-party financing company to offer 12–60 month payment plans. Many qualified applicants can get approval within minutes at the time of their installation estimate. Ask your technician for details during your free in-home assessment.'
		),
		category: 'Pricing',
		sortOrder: 1
	}
];

// ── Testimonials ──────────────────────────────────────────────────────

const testimonials = [
	{
		_id: IDS.t1,
		_type: 'testimonial',
		authorName: 'Jennifer Kowalski',
		authorTitle: 'Homeowner, Fort Worth',
		body: 'Our AC went out on a 103-degree day in July. Peak Comfort had someone at our door within two hours. Mike\'s team installed a new Carrier system the very next morning. I cannot recommend them enough — fair price, fast work, zero mess left behind.',
		rating: 5,
		source: 'Google',
		relatedService: { _type: 'reference', _ref: IDS.acInstall },
		featured: true
	},
	{
		_id: IDS.t2,
		_type: 'testimonial',
		authorName: 'David Thornton',
		authorTitle: 'Homeowner, Arlington',
		body: 'Called at 8 AM when our furnace stopped working. The tech was here by 11, diagnosed a bad inducer motor, and had the part on his truck. Heat was running again before noon. He explained everything clearly and didn\'t try to sell us a new system even though ours is 9 years old.',
		rating: 5,
		source: 'Google',
		relatedService: { _type: 'reference', _ref: IDS.heatingRepair },
		featured: true
	},
	{
		_id: IDS.t3,
		_type: 'testimonial',
		authorName: 'Maria Santos',
		authorTitle: 'Property Manager, Mansfield',
		body: 'I manage six rental properties and Peak Comfort handles all of my HVAC work. Their maintenance plan pricing is competitive and the priority scheduling means I\'m never leaving tenants in an uncomfortable house. Sarah in the office keeps everything organized.',
		rating: 5,
		source: 'Yelp',
		featured: false
	},
	{
		_id: IDS.t4,
		_type: 'testimonial',
		authorName: 'Robert & Linda Park',
		authorTitle: 'Homeowners, Burleson',
		body: 'We got three quotes for a new heat pump system. Peak Comfort was in the middle price-wise but by far the most thorough — Mike actually measured the house and calculated the correct size. The other companies just asked for the square footage. System has been flawless for two years.',
		rating: 5,
		source: 'Direct',
		featured: true
	}
];

// ── Post Categories ───────────────────────────────────────────────────

const categories = [
	{
		_id: IDS.catHvac,
		_type: 'postCategory',
		title: 'HVAC Tips',
		slug: { _type: 'slug', current: 'hvac-tips' },
		description: 'Practical advice for homeowners to get more out of their heating and cooling systems.'
	},
	{
		_id: IDS.catSeasonal,
		_type: 'postCategory',
		title: 'Seasonal Guides',
		slug: { _type: 'slug', current: 'seasonal-guides' },
		description: 'Seasonal preparation and maintenance guides for North Texas climate conditions.'
	}
];

// ── Blog Posts ────────────────────────────────────────────────────────

const posts = [
	{
		_id: IDS.post1,
		_type: 'post',
		title: '7 Signs Your AC System Needs to Be Replaced This Summer',
		slug: { _type: 'slug', current: '7-signs-ac-needs-replacing' },
		excerpt: 'Before the DFW heat peaks in July and August, it\'s worth knowing the warning signs that your air conditioning system is living on borrowed time. Here\'s what to look for.',
		body: ptMulti(
			'North Texas summers are no joke. When temperatures climb past 100°F, your air conditioning isn\'t just a comfort item — it\'s essential. That\'s why it\'s worth knowing the signs that your AC system might be heading toward a breakdown before it actually fails.',
			'Sign 1: Your system is 12+ years old. Modern air conditioners are significantly more efficient than systems built before 2015. If yours is approaching or past the 12-year mark, it\'s worth starting to plan for replacement.',
			'Sign 2: Increasing energy bills. If your electricity bills are climbing even though your usage hasn\'t changed, your AC system is losing efficiency. Dirty coils, refrigerant leaks, and worn components all reduce efficiency over time.',
			'Sign 3: Frequent repairs. One repair every few years is normal. If you\'re calling your HVAC company twice a summer, the repair costs are probably approaching the annual cost of a new system.'
		),
		categories: [{ _type: 'reference', _ref: IDS.catHvac }],
		author: { _type: 'reference', _ref: IDS.mike },
		publishedAt: '2024-06-10T09:00:00Z',
		featured: true,
		seo: {
			seoTitle: '7 Signs Your AC Needs Replacing | Peak Comfort HVAC Fort Worth',
			metaDescription: 'How do you know when it\'s time to replace your AC in North Texas? Learn the 7 signs your air conditioner is failing before it breaks down in summer heat.'
		}
	},
	{
		_id: IDS.post2,
		_type: 'post',
		title: 'Fall HVAC Checklist for Fort Worth Homeowners',
		slug: { _type: 'slug', current: 'fall-hvac-checklist-fort-worth' },
		excerpt: 'October is the perfect time to prepare your HVAC system for the winter heating season. This checklist covers everything Fort Worth homeowners should do before cold weather arrives.',
		body: ptMulti(
			'While North Texas winters are milder than most of the country, temperatures regularly drop below freezing in December and January. A furnace or heat pump that hasn\'t been maintained can leave you without heat on the coldest nights of the year.',
			'Here\'s the Fort Worth fall HVAC checklist our technicians recommend every October.',
			'Step 1: Replace your air filter. Fall is a natural time to start fresh. A clean filter ensures good airflow through your heating system and helps maintain air quality as windows close up for the season.',
			'Step 2: Test your heating system before you need it. Turn on your heat for the first time in early October, not in December. If anything\'s wrong, you\'ll have time to schedule a repair before the busy season.',
			'Step 3: Schedule a professional tune-up. A fall heating tune-up catches small problems — loose electrical connections, marginal ignitors, low refrigerant — before they cause a breakdown.'
		),
		categories: [{ _type: 'reference', _ref: IDS.catSeasonal }],
		author: { _type: 'reference', _ref: IDS.mike },
		publishedAt: '2024-10-01T09:00:00Z',
		featured: false,
		seo: {
			seoTitle: 'Fall HVAC Checklist for Fort Worth Homeowners | Peak Comfort HVAC',
			metaDescription: 'Get your HVAC system ready for winter with this Fort Worth fall checklist. Tips from the technicians at Peak Comfort HVAC.'
		}
	},
	{
		_id: IDS.post3,
		_type: 'post',
		title: 'What\'s the Right Size AC for My Fort Worth Home?',
		slug: { _type: 'slug', current: 'right-size-ac-fort-worth-home' },
		excerpt: 'Bigger isn\'t always better when it comes to air conditioning. An oversized AC will cost more to run and leave your home feeling clammy. Here\'s how proper sizing works.',
		body: ptMulti(
			'One of the most common mistakes homeowners make when replacing an AC system is assuming their old system was the right size. Many homes in Fort Worth are running oversized systems installed by contractors who used "rules of thumb" instead of proper load calculations.',
			'What is Manual J? Manual J is the industry-standard method for calculating how much heating and cooling capacity your home actually needs. It accounts for square footage, ceiling height, insulation levels, window area and orientation, local climate data, and occupancy.',
			'Why oversizing is a problem. An oversized AC cools your home so quickly that it short-cycles — turning on and off frequently without completing a full cycle. This wastes energy and, more importantly, doesn\'t allow enough time to remove humidity. In a humid climate like DFW, that means a cold but clammy house.',
			'How to check your contractor. When getting quotes for a new system, ask each contractor to show you their load calculation. Any reputable company will perform a Manual J before recommending equipment size. If they just ask for your square footage, consider it a red flag.'
		),
		categories: [
			{ _type: 'reference', _ref: IDS.catHvac },
			{ _type: 'reference', _ref: IDS.catSeasonal }
		],
		author: { _type: 'reference', _ref: IDS.mike },
		publishedAt: '2024-04-15T09:00:00Z',
		featured: false,
		seo: {
			seoTitle: 'What Size AC Do I Need? Fort Worth Guide | Peak Comfort HVAC',
			metaDescription: 'Learn how HVAC contractors properly size an AC system for Fort Worth homes, why bigger isn\'t better, and what Manual J means for your comfort.'
		}
	}
];

// ── Page Documents ────────────────────────────────────────────────────

const homePage = {
	_id: IDS.homePage,
	_type: 'homePage',
	hero: {
		headline: 'Fort Worth\'s Trusted HVAC Company',
		subheadline: 'Fast, honest AC and heating services for homes and businesses across the DFW Metroplex. Same-day appointments available.',
		primaryCtaLabel: 'Schedule Service',
		primaryCtaHref: '/contact',
		secondaryCtaLabel: 'See Our Services',
		secondaryCtaHref: '/services'
	},
	trustSignals: [
		{ _key: key(), icon: 'star', label: 'Google Rating', value: '4.9 Stars' },
		{ _key: key(), icon: 'users', label: 'Customers Served', value: '2,400+' },
		{ _key: key(), icon: 'clock', label: 'In Business', value: '12+ Years' },
		{ _key: key(), icon: 'check', label: 'Licensed & Insured', value: 'TX #TACLA12345E' }
	],
	featuredServices: [
		{ _type: 'reference', _ref: IDS.acInstall },
		{ _type: 'reference', _ref: IDS.heatingRepair },
		{ _type: 'reference', _ref: IDS.airQuality },
		{ _type: 'reference', _ref: IDS.maintenance }
	],
	valuePropHeadline: 'Why Fort Worth Families Choose Peak Comfort',
	valueProps: [
		{ _key: key(), icon: 'clock', headline: 'Same-Day Service', body: 'Call before noon and we\'ll typically have a technician at your home that afternoon — even on weekends.' },
		{ _key: key(), icon: 'shield', headline: 'Upfront Pricing', body: 'No surprises on your bill. We quote flat-rate prices before any work begins and we stick to the quote.' },
		{ _key: key(), icon: 'award', headline: 'NATE-Certified Technicians', body: 'Every technician on our team holds NATE certification — the industry\'s highest standard for HVAC excellence.' },
		{ _key: key(), icon: 'heart', headline: 'Local & Family-Owned', body: 'We live in the communities we serve. Our reputation in Fort Worth depends on every job we do.' }
	],
	processHeadline: 'How Peak Comfort Works',
	processSteps: [
		{ _key: key(), stepNumber: 1, headline: 'Call or Book Online', body: 'Describe your problem or request and pick a time that works. Most calls are answered in under 2 minutes.' },
		{ _key: key(), stepNumber: 2, headline: 'Diagnosis & Quote', body: 'Your technician diagnoses the issue and provides a flat-rate quote. You approve before we do any work.' },
		{ _key: key(), stepNumber: 3, headline: 'Professional Repair or Install', body: 'We complete the work with the least disruption to your home or business, usually in a single visit.' },
		{ _key: key(), stepNumber: 4, headline: 'Follow-Up', body: 'We follow up 24 hours after every service call to make sure everything is working perfectly.' }
	],
	testimonialsHeadline: 'What Our Customers Say',
	featuredTestimonials: [
		{ _type: 'reference', _ref: IDS.t1 },
		{ _type: 'reference', _ref: IDS.t2 },
		{ _type: 'reference', _ref: IDS.t4 }
	],
	serviceAreaPreviewHeadline: 'Serving the DFW Metroplex',
	faqPreviewHeadline: 'Frequently Asked Questions',
	faqPreviewItems: [
		{ _type: 'reference', _ref: IDS.faq1 },
		{ _type: 'reference', _ref: IDS.faq2 },
		{ _type: 'reference', _ref: IDS.faq4 }
	],
	finalCtaHeadline: 'Ready to Get Comfortable?',
	finalCtaBody: 'Call us today or book online. Same-day appointments available in most service areas.',
	seo: {
		seoTitle: 'Peak Comfort HVAC | Fort Worth Heating & Cooling Services',
		metaDescription: 'Fort Worth\'s trusted HVAC company. AC installation, heating repair & maintenance. Same-day service, upfront pricing, NATE-certified techs. Call (817) 555-0147.'
	}
};

const aboutPage = {
	_id: IDS.aboutPage,
	_type: 'aboutPage',
	headline: 'Built on Trust. Driven by Expertise.',
	subheadline: 'Peak Comfort HVAC has been keeping Fort Worth families comfortable since 2012.',
	storyHeadline: 'Our Story',
	storyBody: ptMulti(
		'Peak Comfort HVAC was founded in 2012 by Mike Rodriguez, a Fort Worth native who spent eight years as a technician for a large regional company before deciding to go out on his own.',
		'The inspiration was simple: Mike was tired of seeing customers overcharged for repairs they didn\'t need, and he believed a small company with honest values could outcompete the big players on service quality and trust.',
		'Today, Peak Comfort is a team of seven — four technicians, one installation crew, and two in the office. We\'ve served more than 2,400 households and businesses across the DFW area, and we still call back every customer within 24 hours of a service visit.'
	),
	team: [
		{ _type: 'reference', _ref: IDS.mike },
		{ _type: 'reference', _ref: IDS.sarah }
	],
	credentialsHeadline: 'Licensed, Certified & Insured',
	credentials: [
		{ _key: key(), label: 'Texas HVAC Contractor License', body: 'TACLA12345E — issued by the Texas Department of Licensing and Regulation.' },
		{ _key: key(), label: 'NATE Certification', body: 'All technicians hold current North American Technician Excellence (NATE) certification.' },
		{ _key: key(), label: 'EPA 608 Certified', body: 'Certified for safe handling and recovery of refrigerants per EPA Section 608.' }
	],
	philosophyHeadline: 'The Peak Comfort Standard',
	philosophyBody: ptMulti(
		'We believe the HVAC industry has a transparency problem. Too many customers get hit with bait-and-switch pricing, unnecessary upsells, and technicians who diagnose problems they\'re not qualified to fix.',
		'At Peak Comfort, we operate differently. Every quote is flat-rate and locked in before work begins. Every technician is certified and background-checked. And we\'ll always tell you honestly when a repair makes more sense than a replacement.'
	),
	ctaHeadline: 'Ready to Experience the Difference?',
	seo: {
		seoTitle: 'About Peak Comfort HVAC | Fort Worth HVAC Company',
		metaDescription: 'Learn about Peak Comfort HVAC — Fort Worth\'s honest, family-owned HVAC company. Founded 2012. NATE-certified technicians. Licensed & insured.'
	}
};

const servicesIndexPage = {
	_id: IDS.servicesIndexPage,
	_type: 'servicesIndexPage',
	headline: 'Our HVAC Services',
	subheadline: 'From new system installations to emergency repairs, we handle all your heating and cooling needs.',
	introBody: 'Peak Comfort HVAC offers a complete range of residential and light commercial HVAC services across Fort Worth, Arlington, Mansfield, and Burleson. All work is performed by NATE-certified technicians with flat-rate pricing quoted before the job begins.',
	seo: {
		seoTitle: 'HVAC Services in Fort Worth, TX | Peak Comfort HVAC',
		metaDescription: 'AC installation, heating repair, air quality testing & maintenance plans in Fort Worth and DFW. NATE-certified technicians. Call (817) 555-0147.'
	}
};

const contactPage = {
	_id: IDS.contactPage,
	_type: 'contactPage',
	headline: 'Contact Peak Comfort HVAC',
	subheadline: 'Schedule a service call, request an estimate, or just ask us a question.',
	formHeadline: 'Send Us a Message',
	availabilityNote: 'We respond to all inquiries within one business hour. For urgent service, please call (817) 555-0147 directly.',
	showMap: false,
	seo: {
		seoTitle: 'Contact Peak Comfort HVAC | Fort Worth, TX',
		metaDescription: 'Contact Peak Comfort HVAC in Fort Worth. Request a quote, schedule service, or ask a question. Call (817) 555-0147 or use our online form.'
	}
};

const faqPage = {
	_id: IDS.faqPage,
	_type: 'faqPage',
	headline: 'Frequently Asked Questions',
	subheadline: 'Honest answers to the HVAC questions Fort Worth homeowners ask us most.',
	ctaHeadline: 'Still Have Questions?',
	seo: {
		seoTitle: 'HVAC FAQs | Peak Comfort HVAC Fort Worth',
		metaDescription: 'Answers to common HVAC questions from Peak Comfort HVAC in Fort Worth, TX. Learn about AC sizing, repair vs. replace, maintenance, and more.'
	}
};

const blogIndexPage = {
	_id: IDS.blogIndexPage,
	_type: 'blogIndexPage',
	headline: 'HVAC Tips & Insights',
	subheadline: 'Practical advice for Fort Worth homeowners from the Peak Comfort HVAC team.',
	seo: {
		seoTitle: 'HVAC Blog | Peak Comfort HVAC Fort Worth',
		metaDescription: 'HVAC tips, seasonal guides, and expert advice from Peak Comfort HVAC in Fort Worth, TX. Written by NATE-certified technicians.'
	}
};

// ── Aggregated Export ─────────────────────────────────────────────────

export const seedDocuments = [
	// Configuration
	siteSettings,
	navigation,
	footerSettings,
	// Pages
	homePage,
	aboutPage,
	servicesIndexPage,
	contactPage,
	faqPage,
	blogIndexPage,
	// Team
	teamMike,
	teamSarah,
	// Services
	serviceAC,
	serviceHeating,
	serviceAirQuality,
	serviceMaintenance,
	// Service Areas
	areaFortWorth,
	areaArlington,
	areaMansfield,
	areaBurleson,
	// FAQ
	...faqItems,
	// Testimonials
	...testimonials,
	// Post categories & posts
	...categories,
	...posts,
	// AI Assist — brand voice context document
	{
		_type: 'assist.instruction.context',
		_id: 'aiContext.brandVoice',
		title: 'Brand Voice & Style Guide',
		context: `
Business type: Local home service business (HVAC, plumbing, roofing, electrical, etc.)

Tone: Friendly, direct, and professional. Speak like a trusted local expert, not a corporate brand.

Voice guidelines:
- Use "we" and "our" — this is a local business with a team behind it
- Avoid jargon unless the customer would use it themselves
- Lead with customer outcomes, not technical features
- Keep sentences short and scannable
- Never use phrases like "look no further," "one-stop shop," or "second to none"
- Do not use exclamation points except sparingly

Audience: Homeowners and local businesses in the DFW area who need reliable, professional service. They value trust, responsiveness, and clear pricing over flashy language.

CTA style: Soft and action-oriented. Examples: "Get a free estimate," "Schedule your service today," "Give us a call."
		`.trim()
	}
];
