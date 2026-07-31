(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  const canon = {
  "source": {
    "vaultName": "the quiet ledger.zip",
    "latestChangelogVersion": "0.7.0",
    "rootFrontMatterVersion": "0.6.0",
    "sourceSetting": "New York City — 2018",
    "sourceSystem": "Chronicles of Darkness (2nd Edition)",
    "status": "source-vault snapshot for adaptation; public browser-game setting date and IP translation remain unresolved",
    "sourceOnly": true
  },
  "sourceConflicts": [
    {
      "id": "atlas-index-z03-subtitle",
      "indexValue": "Trauma Saturation",
      "atomicZoneValue": "The White Noise",
      "resolution": "Use the active atomic Zone file for the subtitle; retain Trauma Saturation as primary pressure."
    },
    {
      "id": "atlas-index-z14-name",
      "indexValue": "JFK International",
      "atomicZoneValue": "JFK International Airport",
      "resolution": "Use the active atomic Zone file for the canonical name."
    }
  ],
  "atlasDoctrine": {
    "title": "The Calibration Atlas",
    "subtitle": "Twenty Zones of New York — Pressure Profiles",
    "zonePressure": "Zone Pressure is not an environmental hazard. It is an accumulation of consequence. The city does not punish presence. It records it.",
    "zonesAre": "pressure lenses, not scripts",
    "zonePressureIsNot": "an encounter",
    "visibleSurface": "streets, avenues, boroughs",
    "scarsVisibleByDefault": false,
    "scarRule": "Scars are not marked on any map. They are discovered through research, contact, and pressure evidence.",
    "baseZoneRule": "Every Base exists inside a Zone and inherits that Zone's Pressure load."
  },
  "tagLegend": {
    "pressure": "What the Zone does to characters within it",
    "influence": "What leverage the Zone offers to the embedded",
    "counter": "What resists or redirects pressure",
    "negative": "What the Zone erodes through sustained exposure"
  },
  "terminology": {
    "reservedBaseSystemLayers": {
      "Layer 1–2": "Common Merits and base foundations",
      "Layer 3": "Groups",
      "Layer 4": "Factions"
    },
    "cartographicArchitecture": {
      "mapFoundation": "permanent physical city and orientation context",
      "atlasOrnament": "frame, cartouche, coordinates, scale, compass",
      "zoneOverlay": "future gameplay geography and pressure lenses",
      "gameplayInterface": "future dossiers, menus, inventory, missions, and reports"
    }
  },
  "invisibleGeographies": [
    {
      "id": "underworld",
      "name": "The Underworld",
      "subtitle": "The Stygian Deep",
      "renderPolicy": "future conditional overlay; never part of the permanent surface map"
    },
    {
      "id": "astral",
      "name": "The Astral Realms",
      "subtitle": "The Inner Ocean",
      "renderPolicy": "future conditional overlay; meaning-driven, not ordinary geography"
    },
    {
      "id": "shadow",
      "name": "The Shadow",
      "subtitle": "The Mirror City",
      "renderPolicy": "future conditional overlay; parallel geography with zone-specific Gauntlet character"
    }
  ],
  "loadBearingZoneIds": [
    "Z06",
    "Z07",
    "Z08",
    "Z15",
    "Z16"
  ],
  "zones": [
    {
      "id": "Z01",
      "number": 1,
      "name": "Staten Island",
      "subtitle": "The Marginal Buffer",
      "code": "NYC-Z01-SI-MB",
      "primaryPressure": "Jurisdictional Ambiguity",
      "designation": "Outer Borough / Low-Density Residential and Industrial Periphery",
      "classification": "Transitional Zone / Ambiguous Sovereignty",
      "access": "Nominally Open (civic), Functionally Restricted (social)",
      "anchors": [
        "St. George Ferry Terminal",
        "Fresh Kills Greenbelt",
        "Richmond Terrace",
        "Kill Van Kull waterway"
      ],
      "keyLocations": [
        "St. George Ferry Terminal",
        "Fresh Kills Greenbelt",
        "Richmond Terrace Corridor",
        "Snug Harbor Cultural Center"
      ],
      "vibe": "Residential quiet over older industry. Salt air from the Kill Van Kull. Shuttered commercial strips where the same businesses have operated for decades under different names. Front porches. Eye contact that holds one beat too long. The ferry horn carrying further than it should.",
      "narrativeFunction": "The Marginal Buffer absorbs what the city cannot classify. Disposal, storage, the kind of business that requires space and discretion. Not lawless — a zone where law's attention is rationed. Threats are addressed slowly, if at all. Resolutions tend to be permanent and unremarkable.",
      "tags": [
        {
          "name": "Jurisdictional Ambiguity",
          "type": "pressure",
          "effect": "Authority operates inconsistently; responses are slower, less coordinated, harder to predict."
        },
        {
          "name": "Social Impermeability",
          "type": "pressure",
          "effect": "Outsiders are noted. Trust requires presence over time. Newcomers start at a social deficit that compounds with each mistake."
        },
        {
          "name": "Operational Opacity",
          "type": "counter",
          "effect": "Distance from scrutiny allows operations that would draw attention elsewhere. Paper trails thin naturally here."
        },
        {
          "name": "Institutional Neglect",
          "type": "negative",
          "effect": "Extended presence normalizes into invisibility — including supernatural presence. Being ignored long enough means no one notices when something changes."
        }
      ],
      "loadBearing": false,
      "sourceFile": "01_Calibration_Atlas/zones/Z01 Staten Island.md"
    },
    {
      "id": "Z02",
      "number": 2,
      "name": "University Campuses",
      "subtitle": "The Ideological Crucible",
      "code": "NYC-Z02-UC-IC",
      "primaryPressure": "Cognitive Attrition",
      "designation": "Academic Institution / Research and Cultural Complex",
      "classification": "Internally Governed Zone / Contested Ideological Territory",
      "access": "Open (public areas), Restricted (institutional), Credential-Gated (archives, networks)",
      "anchors": [
        "Columbia University (Morningside Heights)",
        "NYU (Washington Square)",
        "Fordham",
        "The New School",
        "CUNY system"
      ],
      "keyLocations": [
        "Butler Library (Columbia)",
        "Washington Square Park (NYU)",
        "The New School Research Facilities",
        "Medical Campus Archives"
      ],
      "vibe": "Permanent transitional state. Students moving through without settling. Ideas arriving with conviction and leaving as references. Architecture mixes aspiration and austerity: gleaming facades over underfunded departments. There is always a lecture, always a protest, always a seminar where someone is explaining the world to people who will shortly explain it back differently. Floor wax. Dust. The metallic smell of laboratories that have outlived their safety protocols.",
      "narrativeFunction": "The Ideological Crucible processes threat into discourse. Anomalies become research. Encounters become papers. The supernatural is absorbed into theoretical frameworks that make it professionally safer to discuss than to address. Recruitment is constant — for causes, for research, for networks that extend well beyond graduation.",
      "tags": [
        {
          "name": "Credential Gatekeeping",
          "type": "pressure",
          "effect": "Without institutional affiliation, access to resources, archives, and networks requires workarounds that leave traces."
        },
        {
          "name": "Cognitive Attrition",
          "type": "pressure",
          "effect": "Sustained inquiry accelerates fixation, sleep erosion, and identity blurring. Fatigue is culturally reframed as dedication."
        },
        {
          "name": "Resource Density",
          "type": "influence",
          "effect": "Libraries, laboratories, archives, and specialist networks accessible to those embedded in academic structures."
        },
        {
          "name": "Theoretical Containment",
          "type": "negative",
          "effect": "The compulsion to analyze and categorize delays response to immediate threat. Understanding becomes a substitute for action."
        }
      ],
      "loadBearing": false,
      "sourceFile": "01_Calibration_Atlas/zones/Z02 University Campuses.md"
    },
    {
      "id": "Z03",
      "number": 3,
      "name": "Major Hospitals",
      "subtitle": "The White Noise",
      "code": "NYC-Z03-MH-TS",
      "primaryPressure": "Trauma Saturation",
      "designation": "Emergency Medical Complex / Critical Infrastructure",
      "classification": "Internally Governed Zone / High-Flux Territory",
      "access": "Emergency (unrestricted), Controlled (standard admission), Administrative (credential-gated)",
      "anchors": [
        "Bellevue Hospital Center",
        "NYU Langone",
        "NY-Presbyterian",
        "Kings County Hospital",
        "Mount Sinai"
      ],
      "keyLocations": [
        "Bellevue Hospital Psychiatric Ward",
        "The Morgue (Kings County)",
        "Emergency Bay Loading Dock (NYU Langone)",
        "Long-Term Care Floors"
      ],
      "vibe": "Sterile overwhelm. Antiseptic layered over old blood. Recycled air carrying a faint metallic undertone that never quite leaves the lungs. Machines hum continuously, converting panic, grief, and hope into a single mechanical drone. Voices lower instinctively, even during emergencies. Emotion is flattened into protocol.",
      "narrativeFunction": "Normalization of trauma. The extraordinary becomes routine through repetition. Death loses spectacle but not gravity. This Zone does not reward compassion; it demands competence. Empathy erodes under sustained exposure, replaced by efficiency and distance.",
      "tags": [
        {
          "name": "Trauma Saturation",
          "type": "pressure",
          "effect": "Prolonged exposure accumulates psychological strain and dissociation; Humanity/Harmony rolls at −1 for actions taken within the Zone after extended presence."
        },
        {
          "name": "Procedural Momentum",
          "type": "pressure",
          "effect": "Once institutional interventions begin, interruption is costly; reversal attracts scrutiny, delay, and failure cascades."
        },
        {
          "name": "Institutional Authority",
          "type": "influence",
          "effect": "Medical hierarchy supersedes external claims unless challenged through formal channels; access to records, medications, and bodies is available to those embedded here."
        },
        {
          "name": "Emotional Numbing",
          "type": "negative",
          "effect": "Extended presence dulls affect, blunts attachment, and reframes suffering as data. Anchors that depend on emotional connection erode faster here."
        }
      ],
      "loadBearing": false,
      "sourceFile": "01_Calibration_Atlas/zones/Z03 Major Hospitals.md"
    },
    {
      "id": "Z04",
      "number": 4,
      "name": "Times Square",
      "subtitle": "The Neon Blindfold",
      "code": "NYC-Z04-TS-NB",
      "primaryPressure": "Sensory Overload",
      "designation": "Commercial Entertainment Core",
      "classification": "Open Civic Zone / Sensory-Saturated Territory",
      "access": "Fully Open (surface), Restricted (control rooms, sublevels, theater backstage)",
      "anchors": [
        "Times Square Plaza",
        "Broadway Theater District",
        "Port Authority Bus Terminal",
        "Duffy Square"
      ],
      "keyLocations": [
        "Port Authority Bus Terminal",
        "Theater Backstage Networks",
        "The Bow Tie (Center of the Square)",
        "TKTS Booth (Red Staircase)"
      ],
      "vibe": "Aggressive brightness. LED glare bleaching color from faces. Heat trapped between bodies regardless of season. Exhaust, sweat, cheap sugar, and burnt oil clinging to the air. The sensation is not surveillance, but exposure: the feeling of being watched without anyone actually looking at you. Sound arrives from every direction simultaneously and resolves into undifferentiated noise.",
      "narrativeFunction": "Obfuscation through excess. This Zone destroys significance by saturation. Secrets endure here not because they are hidden, but because they are drowned beneath spectacle. Violence, confession, and revelation lose gravity unless they rupture the rhythm of consumption. Even when they do, the city absorbs them quickly. Times Square is the best place in New York to do something terrible in front of thousands of witnesses and have none of them be able to describe you afterward.",
      "tags": [
        {
          "name": "Sensory Overload",
          "type": "pressure",
          "effect": "Prolonged exposure degrades focus, patience, and emotional regulation; Wits-based rolls at −1 after more than one scene in the Zone."
        },
        {
          "name": "Narrative Dissolution",
          "type": "pressure",
          "effect": "Events fracture unless deliberately reinforced; witness accounts conflict; continuity erodes rapidly without active effort to document."
        },
        {
          "name": "Crowd Anonymity",
          "type": "counter",
          "effect": "Individual actions are extremely difficult to track; surveillance footage is dense but confusing; pursuit through the crowd is penalized."
        },
        {
          "name": "Meaning Erosion",
          "type": "negative",
          "effect": "Truth struggles to persist when spectacle offers easier substitutes; Anchors to public-facing social identity are particularly vulnerable."
        }
      ],
      "loadBearing": false,
      "sourceFile": "01_Calibration_Atlas/zones/Z04 Times Square.md"
    },
    {
      "id": "Z05",
      "number": 5,
      "name": "Chinatown",
      "subtitle": "The Silent Maze",
      "code": "NYC-Z05-CT-SM",
      "primaryPressure": "Cultural Density",
      "designation": "Ethnic Enclave / Historic Commercial District",
      "classification": "Semi-Closed Civic Zone / Culturally Layered Territory",
      "access": "Open (commerce), Relational (community, language, custom), Opaque (institutional, organizational)",
      "anchors": [
        "Canal Street",
        "Mott Street",
        "Confucius Plaza",
        "Division Street",
        "the East Broadway corridor"
      ],
      "keyLocations": [
        "The Basement Networks (Canal Street)",
        "Confucius Plaza",
        "The Funeral Homes (Mulberry/Mott corridor)",
        "East Broadway Community Spaces"
      ],
      "vibe": "Steam rolling from grates and kitchen vents. Incense cutting through the smell of oil and rain-soaked concrete. Voices overlapping without rising. Arguments concluding without resolution. The sensation that something important is always happening just out of sight, and that noticing it would be a mistake. Fish markets. Paper goods. The specific quality of a street that has been continuously inhabited for over a century.",
      "narrativeFunction": "Containment through complexity. Information survives here by being redundant, fragmented, and buried inside tradition. Threats are not confronted directly — they are redirected, absorbed, diluted, or quietly misplaced. Power does not announce itself. Attempts to force clarity often produce the opposite.",
      "tags": [
        {
          "name": "Cultural Density",
          "type": "pressure",
          "effect": "Mistakes compound for those unfamiliar with local customs, obligations, and hierarchies; social missteps generate consequences that arrive through unexpected channels."
        },
        {
          "name": "Relational Gatekeeping",
          "type": "pressure",
          "effect": "External authority functions only through intermediaries already embedded in the community; direct institutional action is consistently rerouted."
        },
        {
          "name": "Embedded Continuity",
          "type": "counter",
          "effect": "Disruption is absorbed through social networks rather than escalation; the community's internal structures redirect pressure before it reaches critical mass."
        },
        {
          "name": "Opacity",
          "type": "negative",
          "effect": "Clear answers are structurally unavailable; information arrives incomplete, indirect, and requiring interpretation that outsiders cannot perform accurately."
        }
      ],
      "loadBearing": false,
      "sourceFile": "01_Calibration_Atlas/zones/Z05 Chinatown.md"
    },
    {
      "id": "Z06",
      "number": 6,
      "name": "Central Park",
      "subtitle": "The Green Wound",
      "code": "NYC-Z06-CP-GW",
      "primaryPressure": "Boundary Dissolution",
      "designation": "Metropolitan Parkland / Urban Wilderness Installation",
      "classification": "Open Civic Zone / Liminal Natural Territory",
      "access": "Open (daylight), Policed (night hours, uneven enforcement), Functionally Ungoverned (interior, after hours)",
      "anchors": [
        "The Ramble",
        "Bethesda Fountain",
        "The Lake",
        "North Woods",
        "the Reservoir",
        "Belvedere Castle"
      ],
      "keyLocations": [
        "The Ramble",
        "Belvedere Castle",
        "The North Woods",
        "The Reservoir",
        "The Bethesda Fountain (Angel of the Waters)"
      ],
      "vibe": "Unexpected silence immediately adjacent to constant traffic noise. The park absorbs sound differently than concrete — voices carry strangely, footsteps shift register. At the edges you can see the city; in the interior you cannot. The gradient between visibility and obscurity is steep and disorienting. At night, the ambient light from the surrounding buildings creates a false twilight that never becomes full dark.",
      "narrativeFunction": "Boundary dissolution. The Park does not represent nature versus civilization — it represents their unresolved relationship. Things that cannot survive the city's surface find accommodation here. Old agreements hold their shape here longer than they do elsewhere. The Park does not attack. It allows.",
      "tags": [
        {
          "name": "Boundary Dissolution",
          "type": "pressure",
          "effect": "The line between civic space and liminal territory shifts without announcement; characters lose situational orientation faster than they expect."
        },
        {
          "name": "Ecological Memory",
          "type": "pressure",
          "effect": "What is buried here has not been forgotten by everything; physical disturbance triggers responses from the landscape itself."
        },
        {
          "name": "Concealed Space",
          "type": "counter",
          "effect": "The interior provides cover the city's surface cannot match; surveillance is patchy, inconsistent, and overridden by topography."
        },
        {
          "name": "Temporal Instability",
          "type": "negative",
          "effect": "Duration in the interior is difficult to track; time spent here may not correspond to time elapsed outside. Characters should make Wits + Composure rolls to maintain accurate time sense after one hour inside."
        }
      ],
      "loadBearing": true,
      "sourceFile": "01_Calibration_Atlas/zones/Z06 Central Park.md",
      "loadBearingReason": "Spiritual boundary anchor for Manhattan's interior; disruption affects the Shadow ecology of the entire island"
    },
    {
      "id": "Z07",
      "number": 7,
      "name": "The Subway System",
      "subtitle": "The Underskin",
      "code": "NYC-Z07-SS-UI",
      "primaryPressure": "Liminal Drift",
      "designation": "Mass Transit Infrastructure / Subterranean Network",
      "classification": "Open Infrastructure Zone / Liminal Circulatory Territory",
      "access": "Open (platforms, trains), Restricted (tunnels, control rooms), Ungoverned (abandoned stations, service corridors)",
      "anchors": [
        "Times Square–42nd St interchange",
        "Union Square",
        "Atlantic Terminal",
        "168th St (deepest station)",
        "decommissioned lines"
      ],
      "keyLocations": [
        "The Abandoned Stations",
        "The Times Square Interchange",
        "Service Corridors (All Lines)",
        "168th Street Station"
      ],
      "vibe": "Oppressive heat regardless of season. Vibration through bone. Stale air thick with brake dust and metal particulate. Sound arriving from unpredictable directions — the roar of an approaching train collapsing suddenly into ringing silence. Eye contact that feels intrusive. The crowd pressing close without intimacy. The specific quality of a space that processes millions of people daily and remembers none of them.",
      "narrativeFunction": "Transit and disappearance. This Zone enables movement without ownership and presence without attachment. It is ideal for escape, pursuit, coincidence, and loss. Service corridors and abandoned stations form a second, unofficial map beneath the first — accessible to those who know it and dangerous to those who don't.",
      "tags": [
        {
          "name": "Liminal Drift",
          "type": "pressure",
          "effect": "Extended travel blurs time, intention, and memory; characters who spend more than two scenes in the subway without surfacing should roll Wits + Composure or lose track of elapsed time and purpose."
        },
        {
          "name": "Crowd Compression",
          "type": "pressure",
          "effect": "Personal space collapses during peak hours; stress, irritability, and aggression accumulate; frenzy checks for vampires at −1 during rush hours."
        },
        {
          "name": "Transit Anonymity",
          "type": "counter",
          "effect": "Individuals are extremely difficult to track without sustained, deliberate effort; surveillance footage exists but is voluminous and inconsistently archived."
        },
        {
          "name": "Directional Disorientation",
          "type": "negative",
          "effect": "The underground geography does not correspond cleanly to surface geography; characters without deep familiarity with a specific section make navigation mistakes."
        }
      ],
      "loadBearing": true,
      "sourceFile": "01_Calibration_Atlas/zones/Z07 The Subway System.md",
      "loadBearingReason": "Primary movement infrastructure for most supernatural factions; disrupting it affects every faction's operational capacity simultaneously"
    },
    {
      "id": "Z08",
      "number": 8,
      "name": "Large Cemeteries",
      "subtitle": "The Dormant Fields",
      "code": "NYC-Z08-LC-DF",
      "primaryPressure": "Thanatic Density",
      "designation": "Burial Grounds / Thanatic Infrastructure",
      "classification": "Open Civic Zone / Death-Saturated Territory",
      "access": "Open (daylight hours), Unmonitored (after hours), Restricted (chapels, administrative offices)",
      "anchors": [
        "Green-Wood Cemetery (Brooklyn)",
        "Woodlawn Cemetery (Bronx)",
        "Calvary Cemetery (Queens)",
        "Trinity Church Cemetery (Manhattan)"
      ],
      "keyLocations": [
        "Green-Wood Cemetery (Brooklyn)",
        "Woodlawn Cemetery (Bronx)",
        "Trinity Church Cemetery (Manhattan)",
        "Calvary Cemetery (Queens)"
      ],
      "vibe": "Pressurized stillness. Stone holding warmth long after the sun has shifted. Grass trimmed too carefully. Marble dust in the air, faint and dry. The calm is deliberate and conditional — maintained by habit rather than peace. Silence here is not empty. It is occupied. The scale of Green-Wood in particular, with over 560,000 interments across 478 acres, creates a spatial pressure that is almost architectural.",
      "narrativeFunction": "Containment. This Zone stabilizes death by refusing to let it progress. Grief accumulates without release. Spirits are subdued, heavy, and difficult to rouse — but equally difficult to remove. The cemeteries do not generate supernatural activity so much as they concentrate and preserve it. What enters here tends to remain.",
      "tags": [
        {
          "name": "Thanatic Density",
          "type": "pressure",
          "effect": "Death saturates the area; emotional weight accumulates rapidly; Humanity/Harmony rolls at −1 for extended presence; Anchors relying on hope or vitality erode."
        },
        {
          "name": "Spirit Sedation",
          "type": "counter",
          "effect": "Spiritual activity is muted and lethargic; hostile spirits manifesting here are at reduced effectiveness; active hauntings require more sustained effort to maintain."
        },
        {
          "name": "[[Ghost — The Unresolved (System)|Twilight]] Thickness",
          "type": "influence",
          "effect": "The border between living and dead is structurally thinner here; ghosts manifest more easily and with greater coherence than elsewhere in the city."
        },
        {
          "name": "Accumulated Grief",
          "type": "negative",
          "effect": "Extended presence intensifies unresolved personal grief, nostalgia, and attachment; characters with open grief Anchors should roll Resolve + Composure to avoid becoming preoccupied."
        }
      ],
      "loadBearing": true,
      "sourceFile": "01_Calibration_Atlas/zones/Z08 Large Cemeteries.md",
      "loadBearingReason": "Primary thanatic density anchor; disruption affects ghost ecology and Underworld access city-wide"
    },
    {
      "id": "Z09",
      "number": 9,
      "name": "The Penal Complex",
      "subtitle": "The Oubliette",
      "code": "NYC-Z09-PC-OB",
      "primaryPressure": "Carceral Stagnation",
      "designation": "Carceral Institutions / Detention Infrastructure",
      "classification": "Closed Civic Zone / Stagnation-Dense Territory",
      "access": "Restricted (controlled entry only), Credential-Gated (legal, official), Effectively Inaccessible (unauthorized)",
      "anchors": [
        "Rikers Island",
        "The Tombs (Manhattan Detention Complex)",
        "Vernon C. Bain Center (prison barge)",
        "court holding facilities"
      ],
      "keyLocations": [
        "Rikers Island",
        "The Tombs (Manhattan Detention Complex)",
        "The Tunnel (Tombs to Court)",
        "Vernon C. Bain Center"
      ],
      "vibe": "Institutional despair. Bleach layered over rust. Stagnant water trapped in concrete seams. The slam of steel doors reverberating too long. The prevailing sensation is submersion without drowning — pressure without release. Rooms are small. Ceilings feel lower than they are. Every space reminds its occupants that they are contained, observed, and replaceable.",
      "narrativeFunction": "Stagnation. This Zone arrests outcomes indefinitely. Nothing heals here — it is preserved in a state of unresolved tension. Entities shaped by this environment emerge dense, volatile, and resistant to removal. Once formed, they do not dissipate easily. The Zone's primary narrative function is not danger but delay: everything here takes longer, costs more, and leaves marks.",
      "tags": [
        {
          "name": "Carceral Stagnation",
          "type": "pressure",
          "effect": "Psychological and spiritual decay accelerates; characters confined here for more than one scene should roll Resolve + Composure daily or begin accumulating Conditions (Hopeless, Alienated, Institutionalized)."
        },
        {
          "name": "Fermented Violence",
          "type": "pressure",
          "effect": "Aggression here does not dissipate — it intensifies with proximity; frenzy and rage checks at −1; supernatural aggression draws supernatural response."
        },
        {
          "name": "Absolute Authority",
          "type": "influence",
          "effect": "Internal hierarchies override external claims; characters with institutional authority within the complex have near-total control over what happens inside it."
        },
        {
          "name": "No Release",
          "type": "negative",
          "effect": "Escape, resolution, or clean departure demands extraordinary cost; the institution resists endings; characters stuck here remain stuck until they pay significantly."
        }
      ],
      "loadBearing": false,
      "sourceFile": "01_Calibration_Atlas/zones/Z09 The Penal Complex.md"
    },
    {
      "id": "Z10",
      "number": 10,
      "name": "The Waterfront",
      "subtitle": "The Rust Belt",
      "code": "NYC-Z10-WF-RB",
      "primaryPressure": "Structural Decay",
      "designation": "Post-Industrial Shoreline / Maritime Infrastructure Remnant",
      "classification": "Semi-Abandoned Utility Zone / Decay-Dense Territory",
      "access": "Open (surface), Unmonitored (structures), Hazardous (piers, sublevels), Actively Dangerous (derelict industrial)",
      "anchors": [
        "Red Hook (Brooklyn)",
        "Gowanus Canal",
        "Sunset Park Waterfront",
        "Hunts Point (Bronx)",
        "derelict piers (West Side)"
      ],
      "keyLocations": [
        "The Gowanus Canal",
        "Red Hook Grain Terminal",
        "Sunset Park Pier Infrastructure",
        "Hunts Point Peninsula (Bronx)"
      ],
      "vibe": "Exposure and corrosion. Salt air eating at metal and skin alike. Oil sheens drifting across dark water. Wind moving freely through broken structures, rattling loose panels and chains. Nights feel unresolved — as if something was interrupted mid-act and never resumed. Solid ground gives way without warning. The sound of water against industrial infrastructure is different from water against natural rock.",
      "narrativeFunction": "Deferred consequence. This Zone holds what the city is unwilling to confront. Secrets are not buried here — they are layered, stacked, and left to leak into their surroundings. What festers long enough along the Waterfront eventually spreads inland. The Zone is ideal for disposal, discovery, and operations that need space without observation.",
      "tags": [
        {
          "name": "Structural Decay",
          "type": "pressure",
          "effect": "Buildings, piers, and surfaces fail prematurely and without announcement; environmental hazards accumulate; Stamina rolls for extended exposure to contaminated areas."
        },
        {
          "name": "Environmental Contamination",
          "type": "pressure",
          "effect": "The Gowanus and surrounding waterways carry toxins that have biological and metaphysical effects; extended exposure creates lasting Conditions."
        },
        {
          "name": "Jurisdictional Neglect",
          "type": "counter",
          "effect": "Oversight is fractured across multiple agencies with unclear boundaries; response times are slow; the abandoned structures are not formally monitored."
        },
        {
          "name": "Unstable Ground",
          "type": "negative",
          "effect": "Collapse, accidents, and sudden environmental failure are common and rarely isolated; what looks solid should be tested before weight is committed to it."
        }
      ],
      "loadBearing": false,
      "sourceFile": "01_Calibration_Atlas/zones/Z10 The Waterfront.md"
    },
    {
      "id": "Z11",
      "number": 11,
      "name": "Great Libraries",
      "subtitle": "The Memory Vaults",
      "code": "NYC-Z11-GL-MV",
      "primaryPressure": "Cognitive Saturation",
      "designation": "Major Archival Institutions / Cultural Memory Infrastructure",
      "classification": "Semi-Open Civic Zone / Knowledge-Dense Territory",
      "access": "Open (public reading rooms), Restricted (stacks, special collections), Credential-Gated (archives, conservation)",
      "anchors": [
        "New York Public Library (42nd St)",
        "NYPL Schwarzman Building",
        "NYPL Research Libraries",
        "Columbia Butler Library (overlaps Z02)",
        "New York Historical Society"
      ],
      "keyLocations": [
        "The Rose Main Reading Room (NYPL 42nd St)",
        "The Map Division",
        "The Berg Collection (7th Floor)",
        "The Rare Book Room"
      ],
      "vibe": "Oppressive stillness. Dust suspended in stale air. Paper, old glue, leather bindings warmed by bodies that never stay long. The sensation that too much has already been written, and none of it agrees with itself. Thought echoes here longer than sound. The vast reading rooms of the NYPL's 42nd Street building — designed to dwarf the individual — succeed at it. Lighting grows more careful as corridors narrow downward.",
      "narrativeFunction": "Accumulation without synthesis. This Zone hoards truth without mercy or organization. Answers are present, but never intact. Research here does not clarify — it binds. Obsession grows faster than comprehension, and certainty erodes under the volume of contradiction. What can be found here is real. What it means is left as an exercise.",
      "tags": [
        {
          "name": "Cognitive Saturation",
          "type": "pressure",
          "effect": "Prolonged research accelerates fixation, insomnia, and interpretive collapse; Investigation rolls succeed easily but each success makes it harder to stop; Resolve rolls to disengage from active research after 3+ hours."
        },
        {
          "name": "Archival Authority",
          "type": "influence",
          "effect": "Documented material here carries institutional legitimacy; well-sourced claims derived from these archives are treated as credible by institutional actors."
        },
        {
          "name": "Hidden Stacks",
          "type": "influence",
          "effect": "Deeper archives contain materials deliberately removed from public circulation; accessing them requires either institutional credentials or Larceny."
        },
        {
          "name": "Selective Record",
          "type": "negative",
          "effect": "What is missing is intentional; absence distorts conclusions as much as falsehood; research that relies solely on these archives will have systematic blind spots."
        }
      ],
      "loadBearing": false,
      "sourceFile": "01_Calibration_Atlas/zones/Z11 Great Libraries.md"
    },
    {
      "id": "Z12",
      "number": 12,
      "name": "Coney Island",
      "subtitle": "The Rusting Playground",
      "code": "NYC-Z12-CI-RP",
      "primaryPressure": "Structural Rot",
      "designation": "Defunct Leisure District / Seasonal Amusement Zone",
      "classification": "Open Civic Zone / Decay-Saturated Territory",
      "access": "Open (surface, seasonal), Unstable (structures), Ungoverned (off-season interiors)",
      "anchors": [
        "The Cyclone (still operating)",
        "The Wonder Wheel",
        "the Boardwalk",
        "the Aquarium",
        "Nathan's Famous",
        "Steeplechase Park remnants"
      ],
      "keyLocations": [
        "The Cyclone (1927)",
        "The Wonder Wheel (1920)",
        "The Boardwalk (Winter)",
        "The Steeplechase Remnants"
      ],
      "vibe": "Off-season: salt air and rust. Gulls crying like mockery. Canvas snapping against empty frames. Faded colors peeled down to raw metal and rot. Boards swelling and contracting with the humidity. The Atlantic wind cuts through skin, memory, and pretense without discrimination. In-season: crowds performing enjoyment without quite experiencing it. The gap between the spectacle's promise and its delivery is visible on every face.",
      "narrativeFunction": "False nostalgia. This Zone seduces through familiarity, encouraging characters to mistake decay for harmless spectacle. Danger here is framed as performance until it proves otherwise. Decline is not sudden or catastrophic — it is slow, observable, and impossible to deny.",
      "tags": [
        {
          "name": "Structural Rot",
          "type": "pressure",
          "effect": "Buildings, rides, and supports fail unpredictably; Dexterity rolls required in structurally compromised interiors; what appeared stable may not be."
        },
        {
          "name": "Emotional Residue",
          "type": "pressure",
          "effect": "Echoes of decades of forced joy curdle into fixation and distorted longing; characters with unresolved nostalgia-based Anchors find them under pressure here."
        },
        {
          "name": "Spectacle Shield",
          "type": "counter",
          "effect": "The aesthetic of entertainment makes violence and supernatural activity easy to dismiss as performance; witnesses are primed to expect theatrics."
        },
        {
          "name": "Seasonal Abandonment",
          "type": "negative",
          "effect": "Off-season presence means isolation; aid, witnesses, and services are absent when needed most; being trapped here in November is a different problem than being trapped in August."
        }
      ],
      "loadBearing": false,
      "sourceFile": "01_Calibration_Atlas/zones/Z12 Coney Island.md"
    },
    {
      "id": "Z13",
      "number": 13,
      "name": "Midtown",
      "subtitle": "The Gilded Mausoleums",
      "code": "NYC-Z13-MT-GM",
      "primaryPressure": "Institutional Inertia",
      "designation": "Corporate-Commercial Core / High-Density Business District",
      "classification": "Open Civic Zone / Power-Dense Territory",
      "access": "Open (surface, lobbies), Conditional (corporate interiors), Restricted (executive levels, subbasements)",
      "anchors": [
        "Corporate tower clusters (Park/Lex/6th Ave)",
        "law firm concentrations (Park Ave South)",
        "financial services HQs",
        "Grand Central Terminal"
      ],
      "keyLocations": [
        "Grand Central Terminal",
        "The Lever House / Seagram Building Corridor (Park Ave)",
        "Law Firm Row (Park Ave South, Lexington)",
        "The Subbasements"
      ],
      "vibe": "Sterile pressure. Conditioned air too cold for human comfort. Lighting calibrated to remove shadows and therefore remove the perceptual relief that shadow provides. Voices kept low not from secrecy but from habit. Every glance is evaluative. The lobbies are beautiful and unwelcoming. The corridors are efficient and hostile. The cafeterias are beige.",
      "narrativeFunction": "Inertia. Midtown transforms conflict into procedure and dissent into documentation. Violence becomes a liability to be managed. Truth becomes compliance language. Resistance is not destroyed — it is absorbed, slowed, and rendered administratively harmless. The Zone's primary function is to convert urgency into process.",
      "tags": [
        {
          "name": "Institutional Inertia",
          "type": "pressure",
          "effect": "Change is delayed, redirected, or buried beneath layers of process; direct action that bypasses institutional channels generates immediate counter-response."
        },
        {
          "name": "Corporate Gravity",
          "type": "influence",
          "effect": "Decisions made here propagate outward through contracts, policy, and obligation; characters with genuine institutional standing can leverage this reach."
        },
        {
          "name": "Financial Infrastructure",
          "type": "influence",
          "effect": "Access to resources is easier here than anywhere else in the city, but every transaction is logged, visible, and auditable by multiple parties."
        },
        {
          "name": "Emotional Sterilization",
          "type": "negative",
          "effect": "Extended exposure dulls urgency, empathy, and the capacity for risk or outrage; Humanity rolls at −1 for characters spending multiple stories operating primarily in this Zone."
        }
      ],
      "loadBearing": false,
      "sourceFile": "01_Calibration_Atlas/zones/Z13 Midtown.md"
    },
    {
      "id": "Z14",
      "number": 14,
      "name": "JFK International Airport",
      "subtitle": "The Transit Purgatory",
      "code": "NYC-Z14-JFK-TP",
      "primaryPressure": "Temporal Dislocation",
      "designation": "International Transit Hub / Federal Zone",
      "classification": "Open Civic Zone / Liminal Transit Territory",
      "access": "Open (terminals, pre-security), Restricted (post-security, tarmac), Controlled (cargo operations, federal facilities)",
      "anchors": [
        "Terminal clusters (1–8)",
        "JetBlue T5",
        "international arrivals (T4)",
        "cargo facilities",
        "the AirTrain connection"
      ],
      "keyLocations": [
        "Terminal 4 (International Arrivals)",
        "The TWA Hotel (Former TWA Terminal)",
        "Cargo Operations (Southern Complex)",
        "The AirTrain Loop"
      ],
      "vibe": "Perpetual motion without arrival. Recycled air heavy with fatigue, burned coffee, and jet fuel. Fluorescent light that drains color and suppresses the adrenal response. Announcements looping until they become texture rather than information. The specific acoustics of an enclosure designed to move people through it rather than welcome them. Terminal 4's international arrivals hall: the largest and strangest, where everyone has just crossed a significant boundary and no one has processed it yet.",
      "narrativeFunction": "Displacement. This Zone erodes continuity and weakens attachment. Names, plans, and identities lose cohesion under prolonged exposure. What passes through is altered by compression and delay. Nothing leaves unchanged, only redistributed. The Zone is ideal for arrivals, disappearances, exchanges, and operations that require the city's ordinary surveillance to be momentarily confused by federal jurisdiction overlap.",
      "tags": [
        {
          "name": "Temporal Dislocation",
          "type": "pressure",
          "effect": "Time perception fractures; characters who spend more than one scene here lose reliable track of elapsed time and may miss commitments elsewhere."
        },
        {
          "name": "Transitional Fatigue",
          "type": "pressure",
          "effect": "Extended presence rapidly drains physical stamina and mental clarity; −1 to all dice pools after 6 hours in the Zone."
        },
        {
          "name": "Jurisdictional Absolutism",
          "type": "influence",
          "effect": "Federal jurisdiction supersedes local authority here; characters with federal credentials or federal-adjacent Cover have amplified institutional access."
        },
        {
          "name": "Transit Anonymity",
          "type": "counter",
          "effect": "The constant flow of thousands of international travelers provides unusual cover; individuals are difficult to track through the crowd even with access to security footage."
        },
        {
          "name": "No Anchor",
          "type": "negative",
          "effect": "Establishing stability, privacy, or long-term presence in the Zone is extremely difficult; the entire environment is designed against it."
        }
      ],
      "loadBearing": false,
      "sourceFile": "01_Calibration_Atlas/zones/Z14 JFK Airport.md"
    },
    {
      "id": "Z15",
      "number": 15,
      "name": "The Courts",
      "subtitle": "The Docket",
      "code": "NYC-Z15-CT-DK",
      "primaryPressure": "Procedural Attrition",
      "designation": "Judicial Institutions / Procedural Dominion",
      "classification": "Semi-Closed Civic Zone / Institutional Authority Territory",
      "access": "Open (public areas, galleries), Restricted (chambers, jury areas), Controlled (records, holding)",
      "anchors": [
        "Manhattan Supreme Court (60 Centre St)",
        "Criminal Court (100 Centre St)",
        "Family Court",
        "Federal Court (Southern District)",
        "Surrogate's Court"
      ],
      "keyLocations": [
        "60 Centre Street (Manhattan Supreme Court)",
        "The Hall of Records (Surrogate's Court)",
        "The Underground Connection (100 Centre St to The Tombs)",
        "Night Court (100 Centre St, after hours)"
      ],
      "vibe": "Contained pressure. The smell of paper, old varnish, and disinfectant. Voices dropping without instruction, shaped by ceilings that echo mistakes longer than words. Speaking feels risky. Silence feels strategic. The stone facades built to endure accusation. Corridors that amplify footsteps and hesitation. Windows admitting light but offering no release.",
      "narrativeFunction": "Delay as harm. This Zone converts urgency into backlog and conflict into endurance. Damage is acknowledged, categorized, and postponed. Resolution becomes a test of stamina rather than justice. The longer one remains entangled, the more the process itself becomes the punishment.",
      "tags": [
        {
          "name": "Procedural Attrition",
          "type": "pressure",
          "effect": "Extended engagement drains resolve, resources, and momentum; each story arc spent navigating the courts generates one Resource expenditure and one Willpower loss."
        },
        {
          "name": "Deferred Outcome",
          "type": "pressure",
          "effect": "Consequences are inevitable but arrive only after relevance has eroded; characters who need resolution quickly will not get it here."
        },
        {
          "name": "Institutional Legitimacy",
          "type": "influence",
          "effect": "Judicial authority supersedes external power through process; characters operating within institutional channels here can access record-sealing, warrant issuance, and legitimate use of force."
        },
        {
          "name": "Time as Punishment",
          "type": "negative",
          "effect": "Waiting inflicts measurable damage; entanglement in the court system generates ongoing pressure that does not pause between sessions."
        }
      ],
      "loadBearing": true,
      "sourceFile": "01_Calibration_Atlas/zones/Z15 The Courts.md",
      "loadBearingReason": "Institutional legitimacy infrastructure used by multiple factions for legal Cover, record access, and political maneuvering"
    },
    {
      "id": "Z16",
      "number": 16,
      "name": "Religious Institutions",
      "subtitle": "The Sanctuaries",
      "code": "NYC-Z16-RI-SA",
      "primaryPressure": "Consecrated Weight",
      "designation": "Houses of Worship / Consecrated Civic Infrastructure",
      "classification": "Semi-Closed Civic Zone / Consecrated Territory",
      "access": "Open (public services, visiting hours), Conditional (administrative offices, archives), Restricted (clergy quarters, vaults)",
      "anchors": [
        "St. Patrick's Cathedral (Midtown)",
        "Trinity Church (Financial District)",
        "Cathedral of St. John the Divine (Morningside Heights)",
        "Central Synagogue (Midtown)",
        "Riverside Church (Morningside)",
        "Islamic Cultural Center (Upper East Side)"
      ],
      "keyLocations": [
        "Cathedral of St. John the Divine (Amsterdam Ave, 112th St)",
        "Trinity Church (Broadway at Wall St)",
        "St. Patrick's Cathedral (Fifth Ave, 50th St)",
        "The Islamic Cultural Center (Third Ave, 96th St)"
      ],
      "vibe": "Sacral heaviness. Wax smoke, incense, cold stone, wood polished by generations of hands. Silence pressing inward rather than outward. The sensation of being observed by something that is choosing not to intervene. Sound stretches and softens, as though reluctant to disturb what is being held. Vaulted ceilings that dwarf the body. The specific quality of light through old glass: colored, filtered, and not quite natural.",
      "narrativeFunction": "Containment of belief. This Zone stabilizes emotional collapse by suspending resolution. Faith is not rewarded here — it is endured. Confession offers relief without closure. Endurance replaces certainty, and doubt is managed rather than answered. The Zone is also a site of genuine political and social power; major religious institutions in New York are not merely spiritual — they are property holders, employers, and political actors.",
      "tags": [
        {
          "name": "Consecrated Weight",
          "type": "pressure",
          "effect": "Spiritual and emotional burdens intensify before any easing occurs; characters entering in a state of crisis should expect that crisis to surface before it subsides."
        },
        {
          "name": "Ritual Containment",
          "type": "counter",
          "effect": "Active supernatural disturbance is suppressed within actively consecrated spaces; hostile manifestations require additional effort to maintain inside major sanctuaries."
        },
        {
          "name": "Moral Authority",
          "type": "counter",
          "effect": "External institutional power hesitates at the threshold of religious spaces without explicit legal grounds; certain kinds of pressure cannot be applied here without political cost."
        },
        {
          "name": "Unanswered Prayer",
          "type": "negative",
          "effect": "Relief is partial; clarity is withheld; the institution outlasts every individual need; Anchors relying on divine intercession or spiritual resolution erode under repeated exposure to the gap between what is asked and what arrives."
        }
      ],
      "loadBearing": true,
      "sourceFile": "01_Calibration_Atlas/zones/Z16 Religious Institutions.md",
      "loadBearingReason": "Metaphysical anchor for multiple belief-dependent entities; consecrated space that suppresses hostile manifestation across the city"
    },
    {
      "id": "Z17",
      "number": 17,
      "name": "Museum Mile",
      "subtitle": "The Imperial Hoard",
      "code": "NYC-Z17-MM-IH",
      "primaryPressure": "Historical Weight",
      "designation": "Cultural Preservation District / Major Institutional Corridor",
      "classification": "Semi-Open Civic Zone / Accumulated Legacy Territory",
      "access": "Open (public galleries, visiting hours), Restricted (research access, archives), Credential-Gated (storage, conservation labs, private collections)",
      "anchors": [
        "The Metropolitan Museum of Art",
        "the Guggenheim",
        "the Frick Collection",
        "the Museum of Natural History (adjacent)",
        "the Jewish Museum",
        "El Museo del Barrio"
      ],
      "keyLocations": [
        "The Metropolitan Museum of Art",
        "The Frick Collection (70th St)",
        "Met Storage (Off-Site, Long Island City)",
        "The Guggenheim (88th St)"
      ],
      "vibe": "Quiet authority. Climate-controlled air creating an artificial permanence. Polished stone and the hush of voices that feel intrusive by default. The prevailing sensation is that everything of value has already been claimed and you arrived too late. Security systems track objects more closely than they track people. The infrastructure protects legacy, not life.",
      "narrativeFunction": "Accumulation without return. This Zone concentrates history and resists change by immobilizing it. The past is preserved at the cost of relevance. New stories struggle to assert themselves beneath the weight of what has already been canonized. Change is treated as contamination. What enters this Zone with significant history does not leave it unchanged.",
      "tags": [
        {
          "name": "Historical Weight",
          "type": "pressure",
          "effect": "Past events exert disproportionate influence; objects with supernatural history activate in proximity to their relevant context; characters with significant personal history find it surfacing in unexpected ways."
        },
        {
          "name": "Preservation Stasis",
          "type": "pressure",
          "effect": "Change encounters structural resistance; anything that threatens the Zone's accumulated order generates institutional counter-response that is patient and extremely well-resourced."
        },
        {
          "name": "Cultural Authority",
          "type": "influence",
          "effect": "Legitimacy here is derived from documented ownership and institutional narrative; characters who can work within these frameworks gain access to extraordinary historical resources."
        },
        {
          "name": "Extractive Memory",
          "type": "negative",
          "effect": "Context is lost as material is separated from origin; research conducted here produces conclusions that are systematically incomplete in ways that feel like completeness."
        }
      ],
      "loadBearing": false,
      "sourceFile": "01_Calibration_Atlas/zones/Z17 Museum Mile.md"
    },
    {
      "id": "Z18",
      "number": 18,
      "name": "The Brooklyn Bridge",
      "subtitle": "The Iron Web",
      "code": "NYC-Z18-BB-IW",
      "primaryPressure": "Threshold Stress",
      "designation": "Primary Interborough Crossing / Infrastructure Landmark",
      "classification": "Open Infrastructure Zone / Threshold Territory",
      "access": "Open (pedestrian walkway, vehicle lanes), Restricted (maintenance catwalks, cable access), Technically Prohibited (towers, anchorages)",
      "anchors": [
        "The main span",
        "the two Gothic towers",
        "the anchorages (Manhattan and Brooklyn)",
        "the pedestrian promenade"
      ],
      "keyLocations": [
        "The Pedestrian Promenade",
        "The Gothic Towers",
        "The Anchorages",
        "The Span Underside"
      ],
      "vibe": "Wind that does not correspond to street-level wind. The specific acoustics of cables under tension — a low harmonic felt more than heard. The height above the water. The towers as frames for sky. Being on the pedestrian promenade creates a particular exposure: the city visible in both directions, nowhere to shelter, everyone moving in one of two directions. Hesitation is noticed. People who are not crossing — who are simply standing — are remembered.",
      "narrativeFunction": "Threshold stress. The bridge amplifies decisions made in transit. Commitments spoken here carry different weight than the same commitments made on solid ground. Confrontations, farewells, and revelations that happen on the bridge acquire a quality that follows them afterward. The bridge does not change outcomes — it makes them difficult to take back.",
      "tags": [
        {
          "name": "Threshold Stress",
          "type": "pressure",
          "effect": "Actions taken in transit carry additional narrative weight; consequences of bridge-crossings extend beyond the physical passage; what is said or done here tends to stick."
        },
        {
          "name": "Liminal Visibility",
          "type": "pressure",
          "effect": "The open structure provides no concealment; everything on the bridge is visible from multiple angles; there is nowhere to have a private conversation without the wind carrying it."
        },
        {
          "name": "Symbolic Gravity",
          "type": "counter",
          "effect": "The bridge's accumulated symbolic weight can be invoked deliberately; oaths, agreements, and confrontations given here carry disproportionate force in supernatural politics."
        },
        {
          "name": "Transit Commitment",
          "type": "negative",
          "effect": "Once on the bridge, both retreat and advance carry equal exposure; there is no neutral position; characters who want to observe without committing cannot do so from the bridge itself."
        }
      ],
      "loadBearing": false,
      "sourceFile": "01_Calibration_Atlas/zones/Z18 The Brooklyn Bridge.md"
    },
    {
      "id": "Z19",
      "number": 19,
      "name": "The Deep Sewers",
      "subtitle": "The Intestinal Dark",
      "code": "NYC-Z19-DS-ID",
      "primaryPressure": "Digestive Attrition",
      "designation": "Water and Waste Infrastructure / Subterranean Network",
      "classification": "Restricted Infrastructure Zone / Digestive Attrition Territory",
      "access": "Officially Restricted (DEP authorization required), Practically Ungoverned (legacy tunnels, decommissioned sections), Inaccessible (deepest infrastructure)",
      "anchors": [
        "The combined sewer overflow system",
        "the water tunnel network",
        "the Newtown Creek Wastewater Treatment Plant",
        "decommissioned tunnel sections below midtown"
      ],
      "keyLocations": [
        "The Victorian Brick Tunnels (Lower Manhattan)",
        "The Newtown Creek Wastewater Treatment Plant (Greenpoint)",
        "The Disconnected Sections (Midtown Below 34th)",
        "Water Tunnel No. 3 (Active)"
      ],
      "vibe": "Wet heat and chemical cold simultaneously. A constant low-pressure breath from the system's respiration. The smell of iron, rot, detergent, and something faintly organic that should not still be alive. Sound behaves incorrectly — drips echo too far, footsteps lose direction, voices flatten and are absorbed by damp stone before they can carry meaning. Darkness is total where the light ends. Not dramatic. Not theatrical. Simply gone. There is no silence here. Only consumption.",
      "narrativeFunction": "Reduction. The Deep Sewers strip meaning from action. Plans unravel. Identities thin. This Zone is ideal for disappearance, disposal, transformation, and return without recognition. The Zone does not generate horror through threat — it generates it through inevitability. You are not hunted here. You are processed.",
      "tags": [
        {
          "name": "Digestive Attrition",
          "type": "pressure",
          "effect": "Prolonged exposure erodes structure, identity, and intent; characters who spend more than two scenes in the sewers should roll Resolve + Composure or begin losing track of their objective, their elapsed time, and eventually their sense of self."
        },
        {
          "name": "Residual Saturation",
          "type": "pressure",
          "effect": "Spiritual, chemical, and emotional residue accumulates; minor actions leave disproportionate traces in the metaphysical environment; things brought into the sewer do not come out clean."
        },
        {
          "name": "Jurisdictional Blindness",
          "type": "counter",
          "effect": "Authority fragments completely; responsibility is distributed across agencies that do not coordinate; unauthorized presence here is effectively invisible to institutional oversight."
        },
        {
          "name": "No Witnesses",
          "type": "counter",
          "effect": "Events in the deep sewers rarely surface intact; what happened here is known only to those who were there; physical evidence degrades or is carried away by the system."
        },
        {
          "name": "Environmental Hostility",
          "type": "negative",
          "effect": "The biological and chemical environment is not survivable for extended periods without protection; Stamina rolls for unprotected characters every hour of exposure; equipment degrades; electronics fail within minutes in wet sections."
        }
      ],
      "loadBearing": false,
      "sourceFile": "01_Calibration_Atlas/zones/Z19 The Deep Sewers.md"
    },
    {
      "id": "Z20",
      "number": 20,
      "name": "Governors Island",
      "subtitle": "The Administrative Void",
      "code": "NYC-Z20-GI-AV",
      "primaryPressure": "Bureaucratic Vacuum",
      "designation": "Former Military Installation / City-Managed Park and Arts District",
      "classification": "Isolated Civic Zone / Bureaucratic Vacuum Territory",
      "access": "Ferry-Dependent (seasonal schedule), Administrative (permit, off-season), Restricted (federal remnants), Effectively Inaccessible (November–April outside special events)",
      "anchors": [
        "Fort Jay (1812)",
        "Castle Williams (1811)",
        "former Coast Guard facilities",
        "arts programming spaces",
        "the undeveloped southern half"
      ],
      "keyLocations": [
        "Fort Jay",
        "Castle Williams",
        "The Undeveloped Southern Half",
        "The Ferry Terminal"
      ],
      "vibe": "The specific quality of an island that is not a destination but a container. The city is visible from every edge — close enough to hear, far enough to feel like another world. The scale of the fortification structures relative to the sparse current population creates a sense of institutional remnant: the forms of control without the population they were built to manage. Wide lawns over reinforced foundations. Repurposed barracks stripped of purpose but kept immaculate. Roads that curve without destination.",
      "narrativeFunction": "Containment of authority. This Zone isolates power from consequence and visibility. Responsibility is deferred here, archived, and buried under layers of procedure until it no longer belongs to anyone. When something must be held without resolution, it is brought to the island and left to wait. The island does not decay. It pauses.",
      "tags": [
        {
          "name": "Bureaucratic Vacuum",
          "type": "pressure",
          "effect": "Action stalls as responsibility diffuses across mandates and absent offices; characters attempting to accomplish tasks that require institutional authorization face doubled time estimates and missing chains of approval."
        },
        {
          "name": "Isolation",
          "type": "pressure",
          "effect": "Access and egress are controlled by ferry schedule; entrapment is structurally enabled; characters on the island when the last ferry leaves are on the island until morning."
        },
        {
          "name": "Institutional Remnant",
          "type": "pressure",
          "effect": "The former military installations carry their own accumulated presence; what was quartered and practiced here over two centuries did not fully leave when the troops did."
        },
        {
          "name": "Operational Deniability",
          "type": "counter",
          "effect": "The distance from civic oversight provides genuine cover; events here are not attributable through ordinary administrative channels; response to disturbance is slow and uncertain."
        }
      ],
      "loadBearing": false,
      "sourceFile": "01_Calibration_Atlas/zones/Z20 Governors Island.md"
    }
  ]
};

  const issues = [];
  const zoneIds = canon.zones.map(zone => zone.id);
  const zoneCodes = canon.zones.map(zone => zone.code);
  const loadBearingZones = canon.zones.filter(zone => zone.loadBearing);
  const validTagTypes = new Set(Object.keys(canon.tagLegend));

  if (canon.zones.length !== 20) issues.push(`Expected 20 zones, found ${canon.zones.length}.`);
  if (new Set(zoneIds).size !== zoneIds.length) issues.push('Zone IDs are not unique.');
  if (new Set(zoneCodes).size !== zoneCodes.length) issues.push('Zone codes are not unique.');
  if (loadBearingZones.length !== 5) issues.push(`Expected five load-bearing zones, found ${loadBearingZones.length}.`);

  canon.zones.forEach((zone, index) => {
    const expectedId = `Z${String(index + 1).padStart(2, '0')}`;
    if (zone.id !== expectedId) issues.push(`Expected zone ${expectedId} at registry position ${index + 1}, found ${zone.id}.`);
    if (!zone.tags.length) issues.push(`${zone.id} has no Zone Tags.`);
    if (!zone.tags.some(tag => tag.type === 'pressure' && tag.name === zone.primaryPressure)) {
      issues.push(`${zone.id} primary pressure does not match a Pressure Tag.`);
    }
    zone.tags.forEach(tag => {
      if (!validTagTypes.has(tag.type)) issues.push(`${zone.id} contains unknown tag type: ${tag.type}.`);
    });
    if (zone.loadBearing && !zone.loadBearingReason) issues.push(`${zone.id} is load-bearing but has no recorded reason.`);
  });

  const frozenZones = canon.zones.map(zone => Object.freeze({
    ...zone,
    anchors: Object.freeze([...zone.anchors]),
    keyLocations: Object.freeze([...zone.keyLocations]),
    tags: Object.freeze(zone.tags.map(tag => Object.freeze({ ...tag })))
  }));

  root.canon = Object.freeze({
    ...canon,
    source: Object.freeze({ ...canon.source }),
    sourceConflicts: Object.freeze(canon.sourceConflicts.map(item => Object.freeze({ ...item }))),
    atlasDoctrine: Object.freeze({ ...canon.atlasDoctrine }),
    tagLegend: Object.freeze({ ...canon.tagLegend }),
    zones: Object.freeze(frozenZones),
    loadBearingZoneIds: Object.freeze([...canon.loadBearingZoneIds]),
    invisibleGeographies: Object.freeze(canon.invisibleGeographies.map(item => Object.freeze({ ...item }))),
    validate: () => [...issues]
  });
})();
