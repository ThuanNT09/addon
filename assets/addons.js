/* McNexus – edit only this file. Add an object to `addons`; cards, detail page, search and filters update by themselves.
   Fields: id, name, summary, description[], category, version, author, date (YYYY-MM-DD), download, cover (null = generated art),
   gallery[] (extra screenshots), featured, tags[], experimental */
window.MCN = {
	discord: "https://discord.gg/fXyzxDHM",
	cats: {
		Machines: {
			icon: "bi-gear-wide-connected",
			text: "Power, pipes and automation"
		},
		Tools: {
			icon: "bi-minecart-loaded",
			text: "Mining and utility gear"
		},
		Storage: {
			icon: "bi-box-seam",
			text: "Keep your base organised"
		},
		Farming: {
			icon: "bi-flower2",
			text: "Crops and resource growing"
		},
		Economy: {
			icon: "bi-coin",
			text: "Money, notes and trading"
		},
		Survival: {
			icon: "bi-shield-shaded",
			text: "Progression and endgame"
		}
	},
/*	addons: [{
		id: "mystical-agriculture",
		name: "Mystical Agriculture",
		summary: "Grow essence crops that yield minerals, mob drops and rare resources.",
		description: ["Mystical Agriculture adds a resource-generation system: mystical seeds, essence crops, special farmland and growth accelerators.", "Infusion and awakening altars, harvesters and other machines let you automate production."],
		category: "Farming",
		version: "1.21.x",
		author: "JakeF0xx",
		date: "2026-05-20",
		download: "addons/jakef0xx/mystical-agriculture/MysticalAgriculture_Bedrock.mcaddon",
		cover: "addons/jakef0xx/mystical-agriculture/cover.jpg",
		gallery: ["addons/jakef0xx/pipez-bedrock/shot-1.jpg", "addons/jakef0xx/pipez-bedrock/shot-2.jpg"],
		featured: true,
		tags: ["Automation"],
		experimental: true
	}, {
		id: "advanced-solar-panels",
		name: "Advanced Solar Panels",
		summary: "Four tiers of solar panels that generate and store energy for your machines.",
		description: ["Advanced, Hybrid, Ultimate Hybrid and higher tiers differ in generation rate, storage capacity and output limit.", "Works with machines that accept energy."],
		category: "Machines",
		version: "1.21.x",
		author: "JakeF0xx",
		date: "2026-05-12",
		download: "https://link-target.net/10228825/AkNjqlJLflzq",
		cover: "addons/jakef0xx/advanced-solar-panels/cover.jpg",
		gallery: [],
		featured: true,
		tags: ["Energy"],
		experimental: true
	}, {
		id: "endless-avaritia",
		name: "Endless Avaritia",
		summary: "Neutronium, singularities and Infinity gear, with a built-in recipe viewer.",
		description: ["Neutronium Collectors, Neutron Compressors and singularity crafting recreate the Java mod's long progression.", "An integrated JEI-style viewer shows how every item is crafted."],
		category: "Survival",
		version: "1.21.x",
		author: "JakeF0xx",
		date: "2026-05-08",
		download: "https://link-target.net/10228825/0Gh9MQXrti8M",
		cover: null,
		gallery: [],
		featured: true,
		tags: ["Endgame"],
		experimental: true
	}, {
		id: "mining-gadgets",
		name: "Mining Gadgets",
		summary: "Laser-powered mining tools with a Modification Table and seven upgrades.",
		description: ["Three Mining Gadget tiers break blocks with lasers instead of pickaxes.", "Install Fortune, Silk Touch, Efficiency, Range, Magnet, Freezing and Size upgrades at the Modification Table."],
		category: "Tools",
		version: "1.21.x",
		author: "JakeF0xx",
		date: "2026-04-28",
		download: "https://link-center.net/10228825/7ENhd1813R79",
		cover: "addons/jakef0xx/mining-gadgets/cover.jpg",
		gallery: [],
		featured: false,
		tags: ["Mining"],
		experimental: true
	}, {
		id: "pipez",
		name: "Pipez",
		summary: "Move items, fluids and energy between machines and storage with pipes.",
		description: ["Item, Fluid, Energy and Universal Pipes, plus upgrades and a Pipe Wrench to set connections and extraction.", "Other addon developers can add support through Pipez compatibility tags and scoreboards."],
		category: "Machines",
		version: "Bedrock",
		author: "JakeF0xx",
		date: "2026-04-15",
		download: "https://link-center.net/10228825/PhXWsk7cPbzc",
		cover: "addons/jakef0xx/pipez-bedrock/cover.jpg",
		gallery: [],
		featured: false,
		tags: ["Logistics"],
		experimental: false
	}, {
		id: "storage-drawers",
		name: "Storage Drawers",
		summary: "Compact drawers in every wood type that hold huge stacks of items.",
		description: ["Drawers come in Oak through Pale Oak, Crimson and Warped, with 1, 2 or 4 item types each.", "Built to keep large amounts of items tidy in a small space."],
		category: "Storage",
		version: "1.21.x",
		author: "JakeF0xx7",
		date: "2026-04-02",
		download: "addons/jakef0xx7/storage-drawers/StorageDrawers_Bedrock.mcaddon",
		cover: "addons/jakef0xx7/storage-drawers/cover.jpg",
		gallery: [],
		featured: false,
		tags: ["Organisation"],
		experimental: false
	}, {
		id: "vein-miner",
		name: "Vein Miner",
		summary: "Break a whole ore vein at once, limited by your tool's durability.",
		description: ["Look at an ore and break the connected vein in one go.", "Tool durability limits how much you can clear, so it stays fair in survival."],
		category: "Tools",
		version: "1.21.x",
		author: "JakeF0xx7",
		date: "2026-03-22",
		download: "addons/jakef0xx7/vein-miner/VeinMiner_Bedrock.mcaddon",
		cover: "addons/jakef0xx7/vein-miner/cover.jpg",
		gallery: [],
		featured: false,
		tags: ["Mining"],
		experimental: false
	}, {
		id: "basic-machines",
		name: "Basic Machines",
		summary: "Conveyors, harvesters, bone mealers and a BE-to-DE converter.",
		description: ["Compatible with UtilityCraft, so item conduits work on the machines. Harvesters and bone mealers work with UtilityCraft crops.", "Uses its own compressed blocks. Conveyor textures are reversed: forward means the arrow points back."],
		category: "Machines",
		version: "Bedrock",
		author: "Davigames60",
		date: "2026-03-10",
		download: "https://www.mediafire.com/file/bh3t2lfo65hyx5g/Basic_Machines_v1_3_1.zip/file",
		cover: "addons/davigames60/basic-machines/cover.jpg",
		gallery: ["addons/davigames60/basic-machines/shot-1.jpg"],
		featured: false,
		tags: ["Automation"],
		experimental: false
	}, {
		id: "ex-nihilo-expansion",
		name: "Ex Nihilo Expansion",
		summary: "5x5 multi sieve, barrel and crucible plus mega hammers and crooks.",
		description: ["Adds multi sieving, a multi barrel and a multi crucible, with upgrades for the stone crusher and auto sieve.", "Mega hammers and crooks break 3x3 areas. Requires the original Ex Nihilo addon."],
		category: "Survival",
		version: "Bedrock",
		author: "Davigames60",
		date: "2026-02-25",
		download: "https://www.mediafire.com/file/s6ig9lpldhygugo/ExNihilo_Expansion_v1.0.4.mcaddon/file",
		cover: "addons/davigames60/ex-nihilo-expansion/cover.jpg",
		gallery: [],
		featured: false,
		tags: ["Expansion"],
		experimental: false
	}, {
		id: "currency-bedrock",
		name: "Currency",
		summary: "Money notes you craft into any denomination, with a Bedrock-only interface.",
		description: ["Adds money notes. Put them in a crafting table to make the denomination you want.", "The interface is built for Bedrock rather than copied from Java. Note textures will be updated later."],
		category: "Economy",
		version: "Bedrock",
		author: "JakeF0xx",
		date: "2026-02-10",
		download: "https://linkvertise.com/10228825/jqc9oRyOuaPm",
		cover: null,
		gallery: [],
		featured: false,
		tags: ["Money"],
		experimental: false
	}]*/
};