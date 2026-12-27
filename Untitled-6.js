// Sample package catalogue. All prices are illustrative KES per person.
window.TOUR_PACKAGES = [
  {
    id: "maasai-mara", title: "Maasai Mara Safari", country: "Kenya", type: "safari",
    duration: 4, price: 98500, childPrice: 74000,
    description: "A classic wildlife escape across the open plains of the Maasai Mara.",
    image: "Maasai Mara savannah",
    highlights: ["Game drives", "Mara plains", "Sunrise safari"],
    itinerary: ["Arrival and transfer to the reserve", "Morning and afternoon game drives", "Full day exploring the Mara", "Breakfast and return transfer"],
    inclusions: ["Sample lodge accommodation", "Ground transfers", "Selected meals", "Scheduled game drives"],
    exclusions: ["Flights", "Travel insurance", "Personal expenses", "Optional activities"]
  },
  {
    id: "amboseli", title: "Amboseli & Kilimanjaro Views", country: "Kenya", type: "safari",
    duration: 3, price: 72000, childPrice: 54000,
    description: "Look for elephants and wide mountain views in Amboseli National Park.",
    image: "Amboseli elephants and mountain",
    highlights: ["Elephant herds", "Kilimanjaro views", "Game drives"],
    itinerary: ["Transfer to Amboseli", "Game drive and lodge stay", "Morning drive and return"],
    inclusions: ["Sample accommodation", "Park transfers", "Selected meals"],
    exclusions: ["Flights", "Insurance", "Personal expenses"]
  },
  {
    id: "diani-beach", title: "Diani Beach Getaway", country: "Kenya", type: "beach",
    duration: 5, price: 68000, childPrice: 51000,
    description: "Take time to unwind on Kenya's warm Indian Ocean coast.",
    image: "Diani Beach shoreline",
    highlights: ["Beach time", "Coastal dining", "Optional water activities"],
    itinerary: ["Arrival and coastal transfer", "Three days at leisure", "Breakfast and departure"],
    inclusions: ["Sample hotel stay", "Breakfast", "Airport transfer"],
    exclusions: ["Flights", "Water activities", "Lunch and dinner", "Insurance"]
  },
  {
    id: "mount-kenya", title: "Mount Kenya Foothills", country: "Kenya", type: "mountain",
    duration: 4, price: 89500, childPrice: 67000,
    description: "Explore forest trails and highland scenery around Mount Kenya.",
    image: "Mount Kenya highland trail",
    highlights: ["Guided walks", "Mountain scenery", "Highland lodge"],
    itinerary: ["Travel to the highlands", "Guided forest walk", "Scenic day hike", "Return to Nairobi"],
    inclusions: ["Sample lodge accommodation", "Local guide", "Selected meals"],
    exclusions: ["Technical climbing", "Flights", "Insurance", "Personal gear"]
  },
  {
    id: "lake-nakuru", title: "Lake Nakuru Wildlife Escape", country: "Kenya", type: "safari",
    duration: 2, price: 46500, childPrice: 35000,
    description: "A short, easy-to-reach safari in the Rift Valley.",
    image: "Lake Nakuru and Rift Valley",
    highlights: ["Rift Valley views", "Wildlife drives", "Short getaway"],
    itinerary: ["Drive to the park and afternoon safari", "Morning drive and return"],
    inclusions: ["Sample accommodation", "Transfers", "Selected meals"],
    exclusions: ["Park fees if not specified in final quote", "Insurance", "Personal expenses"]
  },
  {
    id: "kakamega", title: "Kakamega Forest & Culture", country: "Kenya", type: "culture",
    duration: 3, price: 54000, childPrice: 40500,
    description: "Discover forest walks and nearby community heritage.",
    image: "Kakamega Forest canopy",
    highlights: ["Guided forest walk", "Birdlife", "Cultural visit"],
    itinerary: ["Arrive and settle in", "Forest walk with local guide", "Community visit and departure"],
    inclusions: ["Sample accommodation", "Local guide", "Selected meals"],
    exclusions: ["Long-distance transport", "Insurance", "Personal expenses"]
  },
  {
    id: "serengeti-zanzibar", title: "Serengeti & Zanzibar", country: "Tanzania", type: "safari",
    duration: 8, price: 285000, childPrice: 214000,
    description: "Pair wildlife-rich plains with a few restorative days on Zanzibar.",
    image: "Serengeti plains and Zanzibar coast",
    highlights: ["Serengeti safari", "Island stay", "Wildlife and coast"],
    itinerary: ["Arrive in Tanzania", "Three safari days in the Serengeti", "Travel to Zanzibar", "Two days at leisure", "Departure"],
    inclusions: ["Sample stays", "Selected transfers", "Selected meals"],
    exclusions: ["International flights", "Insurance", "Some park fees", "Personal expenses"]
  },
  {
    id: "bwindi", title: "Bwindi Gorilla Trekking", country: "Uganda", type: "gorilla trekking",
    duration: 4, price: 325000, childPrice: 244000,
    description: "A guided forest journey in Uganda, subject to permit availability.",
    image: "Bwindi Impenetrable Forest",
    highlights: ["Guided forest trek", "Forest lodge", "Small-group experience"],
    itinerary: ["Transfer to Bwindi", "Gorilla trekking day", "Rest and local experience", "Return transfer"],
    inclusions: ["Sample accommodation", "Ground transfers", "Selected meals"],
    exclusions: ["Gorilla permit unless stated in quote", "Flights", "Insurance", "Personal expenses"]
  },
  {
    id: "volcanoes", title: "Volcanoes National Park", country: "Rwanda", type: "gorilla trekking",
    duration: 3, price: 310000, childPrice: 232500,
    description: "Explore Rwanda's mountain landscapes and forest conservation stories.",
    image: "Volcanoes National Park mountains",
    highlights: ["Mountain scenery", "Guided nature walk", "Conservation visit"],
    itinerary: ["Arrive and transfer", "Guided park-area experience", "Return to Kigali"],
    inclusions: ["Sample accommodation", "Transfers", "Selected meals"],
    exclusions: ["Gorilla permit unless stated in quote", "Flights", "Insurance", "Personal expenses"]
  },
  {
    id: "zanzibar", title: "Zanzibar Island Break", country: "Tanzania", type: "beach",
    duration: 6, price: 118000, childPrice: 88500,
    description: "Slow down with Indian Ocean beaches and the historic streets of Stone Town.",
    image: "Zanzibar beach and Stone Town",
    highlights: ["Beach stay", "Stone Town", "Island pace"],
    itinerary: ["Arrive and transfer", "Two days at leisure", "Stone Town visit", "Departure"],
    inclusions: ["Sample hotel stay", "Breakfast", "Selected transfers"],
    exclusions: ["Flights", "Some meals", "Insurance", "Personal expenses"]
  }
];