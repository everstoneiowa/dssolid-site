// Each photo is paired with the description at the same position in alt.
const PLANS = {
  "azalea-i": {
    "name": "Azalea I",
    "type": "Azalea series",
    "blurb": "",
    "specs": {
      "beds": 5,
      "baths": 3,
      "sqft": "2,750",
      "garage": 3
    },
    "features": [
      "Covered deck",
      "Main level fireplace",
      "Basement fireplace",
      "LVP flooring"
    ],
    "images": [
      "azalea-i-1.webp",
      "azalea-i-2.webp",
      "azalea-i-3.webp",
      "azalea-i-4.webp",
      "azalea-i-5.webp",
      "azalea-i-6.webp",
      "azalea-i-7.webp"
    ],
    "alt": [
      "Front exterior",
      "Living area with picture windows",
      "Fireplace and living room",
      "Kitchen island and stainless appliances",
      "White cabinets and island seating",
      "Dining room and deck access",
      "Finished lower level"
    ]
  },
  "azalea-ii": {
    "name": "Azalea II",
    "type": "Azalea series",
    "blurb": "",
    "specs": {
      "beds": 5,
      "baths": 3,
      "sqft": "2,800",
      "garage": 3
    },
    "features": [
      "Covered deck",
      "Main level fireplace",
      "Basement fireplace",
      "LVP flooring"
    ],
    "images": [
      "azalea-ii-1.webp",
      "azalea-ii-2.webp",
      "azalea-ii-3.webp",
      "azalea-ii-4.webp",
      "azalea-ii-5.webp",
      "azalea-ii-6.webp",
      "azalea-ii-7.webp",
      "azalea-ii-8.webp",
      "azalea-ii-9.webp",
      "azalea-ii-10.webp",
      "azalea-ii-11.webp",
      "azalea-ii-12.webp",
      "azalea-ii-13.webp",
      "azalea-ii-14.webp",
      "azalea-ii-15.webp"
    ],
    "alt": [
      "Front exterior",
      "Great room and kitchen",
      "Stone fireplace and picture window",
      "Living and dining areas",
      "Kitchen and four-seat island",
      "Kitchen sink facing the great room",
      "Kitchen and dining space",
      "Primary bedroom",
      "Bathroom vanity",
      "Tiled walk-in shower",
      "Office",
      "Walk-in pantry",
      "Finished basement and fireplace",
      "Basement wet bar",
      "Back of home and covered deck"
    ]
  },
  "azalea-iv": {
    "name": "Azalea IV",
    "type": "Azalea series",
    "blurb": "",
    "specs": {
      "beds": 5,
      "baths": 3,
      "sqft": "3,203",
      "garage": 5
    },
    "features": [
      "Covered deck",
      "Extra deep garage",
      "Main level fireplace",
      "Basement fireplace",
      "LVP flooring",
      "10' & 11' ceilings",
      "Luxury trim package"
    ],
    "images": [
      "azalea-iv-1.webp",
      "azalea-iv-2.webp",
      "azalea-iv-3.webp",
      "azalea-iv-4.webp",
      "azalea-iv-5.webp",
      "azalea-iv-6.webp",
      "azalea-iv-7.webp",
      "azalea-iv-8.webp",
      "azalea-iv-9.webp",
      "azalea-iv-10.webp"
    ],
    "alt": [
      "Front exterior",
      "Open-plan dining area",
      "Living room with built-in shelving",
      "Kitchen with wood and white cabinets",
      "Dining room and deck access",
      "Primary bedroom",
      "Double vanity",
      "Tiled shower",
      "Guest bedroom",
      "Home office"
    ]
  },
  "bismarck": {
    "name": "Bismarck",
    "type": "DS Solid floor plan",
    "blurb": "",
    "specs": {
      "beds": 5,
      "baths": 3,
      "sqft": "2,853",
      "garage": 3
    },
    "features": [
      "Covered deck",
      "Main level fireplace",
      "Basement fireplace",
      "LVP flooring"
    ],
    "images": [
      "bismarck-1.webp",
      "bismarck-2.webp",
      "bismarck-3.webp",
      "bismarck-4.webp",
      "bismarck-5.webp",
      "bismarck-6.webp",
      "bismarck-7.webp",
      "bismarck-8.webp",
      "bismarck-9.webp",
      "bismarck-10.webp",
      "bismarck-11.webp",
      "bismarck-12.webp",
      "bismarck-13.webp",
      "bismarck-14.webp",
      "bismarck-15.webp",
      "bismarck-16.webp",
      "bismarck-17.webp",
      "bismarck-18.webp"
    ],
    "alt": [
      "Front exterior",
      "Living room facing kitchen",
      "Great room",
      "Fireplace and picture window",
      "Stone fireplace",
      "Dining and living areas",
      "Island seating",
      "Kitchen and pantry",
      "Kitchen facing living room",
      "Kitchen with pendant lights",
      "Dining area and tray ceiling",
      "Range and backsplash",
      "Walk-in pantry",
      "Front entrance",
      "Foyer and staircase",
      "Double vanity",
      "Bedroom with ceiling fan",
      "Bedroom windows"
    ]
  },
  "lilly-ii": {
    "name": "Lilly II",
    "type": "DS Solid floor plan",
    "blurb": "",
    "specs": {
      "beds": 5,
      "baths": 3,
      "sqft": "3,000",
      "garage": 3
    },
    "features": [
      "Covered deck",
      "Main level fireplace",
      "Basement fireplace",
      "LVP flooring"
    ],
    "images": [
      "lilly-ii-1.webp",
      "lilly-ii-2.webp",
      "lilly-ii-3.webp",
      "lilly-ii-4.webp",
      "lilly-ii-5.webp",
      "lilly-ii-6.webp",
      "lilly-ii-7.webp",
      "lilly-ii-8.webp",
      "lilly-ii-9.webp"
    ],
    "alt": [
      "Front exterior",
      "Living area facing kitchen",
      "Dining room",
      "Living room with stone fireplace",
      "Living room seating",
      "Kitchen and dining areas",
      "Kitchen island",
      "Bedroom",
      "Bathroom vanity and tub"
    ]
  },
  "poppe": {
    "name": "Poppe",
    "type": "DS Solid floor plan",
    "blurb": "",
    "specs": {
      "beds": 5,
      "baths": 3,
      "sqft": "2,900",
      "garage": 3
    },
    "features": [
      "Covered deck",
      "Main level fireplace",
      "Basement fireplace",
      "LVP flooring"
    ],
    "images": [
      "poppe-1.webp",
      "poppe-2.webp",
      "poppe-3.webp",
      "poppe-4.webp",
      "poppe-5.webp",
      "poppe-6.webp",
      "poppe-7.webp",
      "poppe-8.webp"
    ],
    "alt": [
      "Front exterior",
      "Open-plan great room",
      "Living room fireplace",
      "Kitchen with pendant lights",
      "Island and breakfast bar",
      "Dining room",
      "Bedroom",
      "Bathroom and dark tile shower"
    ]
  }
};
