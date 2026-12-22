/**
 * Everything business-specific lives here, so the site can be updated
 * without touching the components.
 */
export const business = {
	name: 'Mike Durham Auto',
	phone: '(864) 639-3400',
	phoneHref: 'tel:+18646393400',
	street: '224 W Main St',
	city: 'Central',
	state: 'SC',
	zip: '29630',
	directionsHref:
		'https://www.google.com/maps/dir/?api=1&destination=' +
		encodeURIComponent('Mike Durham Auto, 224 W Main St, Central, SC 29630'),
	/** Shown in the visit section. Keep `openingHours` (read by search engines) in step. */
	hours: [
		{ days: 'Monday to Friday', time: '8 am to 5 pm' },
		{ days: 'Saturday and Sunday', time: 'Closed' },
	],
	openingHours: 'Mo-Fr 08:00-17:00',
};

/**
 * True while this is an unsold concept. Hides the site from search engines and
 * shows a note in the footer. Set to false at launch.
 */
export const isDemo = true;

/** Customer reviews, word for word. Don't correct or shorten them. */
export const reviews = {
	featured:
		"I've never lived in Central, but Mike has done nearly all of my car and truck service for nearly 10 years. He's good, he's fair, and I've never had to go back a 2nd time for the same repair. I'm now in Greenville, and I still drive to Central for service because I trust him so much.",
	others: [
		"I've lived in the town of Central, SC for almost 30 years. I've taken my Ford F-150, a couple vans, a JEEP Cherokee, and my 1993 Cady, Coupe DeVille to Mike Durham Auto. No job is to big or too small, for him to take care of. Mike Durham Auto is the only shop I will use. I TRUST HIM!...",
		"The best and most honest service I've ever had! Mike will go out of his way to make sure your vehicle is fixed correctly while trying to keep the cost down and making you happy. It was a pleasure",
	],
};

/**
 * TODO (confirm with owner): general repair topics written for the demo.
 * Remove anything the shop doesn't take on.
 */
export const symptoms = [
	{
		sign: 'It squeals or grinds when I brake',
		cause:
			'A squeal is often worn brake pads. Grinding can mean the pads are gone and metal is touching metal, so stop driving it and call.',
		tell: 'Which end the noise comes from, and whether the pedal feels soft or shakes.',
	},
	{
		sign: 'The check engine light is on',
		cause:
			'It could be a loose gas cap or something serious. A steady light should be checked soon. If it is flashing, pull over when it is safe and call.',
		tell: 'Steady or flashing, when it came on, and whether the engine runs differently.',
	},
	{
		sign: "It won't start",
		cause:
			'Usually the battery, the starter or the charging system. What you hear when you turn the key narrows it down quickly.',
		tell: 'Whether it clicks, cranks or stays silent, and whether a jump start helped.',
	},
	{
		sign: "It's running hot",
		cause:
			'Low coolant, a leak, a stuck thermostat or a failed fan. Driving on can ruin the engine. Shut it off, and leave the radiator cap alone until it cools.',
		tell: 'Whether it heats up in traffic or on the highway, and any coolant on the ground.',
	},
	{
		sign: 'It pulls, shakes or clunks',
		cause:
			'Pulling can be alignment or tire pressure. Shaking at speed is often wheel balance. Clunks over bumps point to worn suspension or steering parts.',
		tell: 'The speed it happens at, and whether you recently hit a pothole or curb.',
	},
	{
		sign: "There's a spot under it",
		cause:
			'Clear water is normally just the air conditioning. Brown or black is likely oil, red is often transmission or power steering fluid, and green or orange is often coolant.',
		tell: 'The color, how big the spot is, and which part of the vehicle it sits under.',
	},
];
