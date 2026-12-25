/* ==========================================================================
   EstateView PH — Interactive Listings, Real Photo Galleries & Viewing Form
   ========================================================================== */

const PROPERTIES = [
  {
    id: "north-olympus-qc",
    title: "Prime Commercial–Residential Property Along North Olympus Ave",
    location: "Lot 7 Block 26, Olympus Ave., North Olympus, Quezon City",
    region: "Quezon City",
    type: "Commercial-Residential",
    badge: "Price Reduced",
    badgeClass: "reduced",
    price: 16000000,
    oldPrice: 18000000,
    priceNote: "Cash Payment Only",
    lotSqm: 150,
    areaLabel: "Floor Area",
    areaValue: "Approx. 250 sqm",
    specLabel1: "Year Built",
    specValue1: "2015",
    specLabel2: "Parking",
    specValue2: "Up to 3 Vehicles",
    image: "Olympus Property/PRIMARY THUMBNAIL PICTURE.jpeg",
    gallery: [
      "Olympus Property/PRIMARY THUMBNAIL PICTURE.jpeg",
      "Olympus Property/2a37f8e2-933e-4685-a428-a0ac94f5f382.jpeg",
      "Olympus Property/098009ea-4c0b-4076-9a40-02e304dbca40.jpeg",
      "Olympus Property/163ac5bc-e46e-4c95-9969-3cf8bf8bd941.jpeg",
      "Olympus Property/3909d39c-77fa-4c84-b930-5bc1af2c61cd.jpeg",
      "Olympus Property/4c740c7d-8e68-4c71-bc16-af2123c1437c.jpeg",
      "Olympus Property/68357071-322c-4fce-b3b5-4eff2851109d.jpeg",
      "Olympus Property/68c56c12-0647-498f-8070-c8632168674a.jpeg",
      "Olympus Property/6f96d31e-ff29-43ae-92e9-bb2c2790203a.jpeg",
      "Olympus Property/7468ba7f-6969-4cad-804d-b680dacf7acb.jpeg",
      "Olympus Property/84fcac0c-3e35-4c0b-977f-a6cdc81eae11.jpeg",
      "Olympus Property/9027832d-f6e3-44d5-a852-791199416685.jpeg",
      "Olympus Property/a56a8e4d-ee84-473f-8867-8ba3525c2fee.jpeg",
      "Olympus Property/b782d87d-572c-4e46-ba56-6cf1608506f9.jpeg",
      "Olympus Property/b7a85249-07fa-4d43-ab69-8a49b926a7a9.jpeg",
      "Olympus Property/b7ac16fe-161a-4405-a9eb-3ad741608778.jpeg",
      "Olympus Property/c32b43d2-0d65-4ed6-8a1b-4cdbb3db3b38.jpeg",
      "Olympus Property/cd3e2228-8529-4cfc-baeb-54a553787165.jpeg",
      "Olympus Property/cf8b84d3-62d8-41d1-acb9-8403f28c48bb.jpeg",
      "Olympus Property/d542df97-9186-4eb9-9342-32081f231176.jpeg",
      "Olympus Property/ebac83de-0658-4c1e-a38a-3ef1f2222655.jpeg",
      "Olympus Property/eff57387-1f33-419f-b30f-1ccd73ffcd23.jpeg",
    ],
    mapUrl: "https://maps.app.goo.gl/YzSPqZi9Bs2fXeKt8?g_st=ifm",
    contactPhone: "0956-871-5265",
    summary:
      "Two-storey income-ready main-road property approx. 600m from Olympus Gate with 2 commercial spaces, rear studio, and 2nd-floor residence.",
    description:
      "A rare opportunity to own a high-value commercial–residential property strategically located along the main road of North Olympus—ideal for business income, excellent accessibility, and comfortable living in one address. Non-flood area, approx. 600 meters from Olympus Gate. Owner is moving to Tagaytay.",
    breakdownLeftTitle: "Ground & Second Floor Layout",
    breakdownLeft: [
      "Ground Floor: 2 commercial spaces fronting the main road (shops, offices, or rental income)",
      "Ground Floor: 1 covered car garage + spacious rear studio-type room",
      "Ground Floor: Kitchen / laundry area and 1 toilet & bath",
      "Second Floor: Open-concept living, dining, and kitchen + 2 toilet & bath",
      "Parking: 1 covered garage + space for up to 2 additional vehicles in front",
    ],
    breakdownRightTitle: "Nearby Landmarks & Terms",
    breakdownRight: [
      "Near S&R, Landers, Robinsons, Ayala Fairview Terraces & SM Fairview",
      "Close to fast-food chains, groceries, schools, and daily essentials",
      "Clean Title & Updated Real Property Tax (RPT)",
      "Capital Gains Tax (CGT) shouldered by Seller",
      "DST, registration, transfer tax & other fees shouldered by Buyer",
      "One-time cash payment only (no bank financing or installment)",
    ],
    viewingNote:
      "Direct buyers only (no viewing for brokers or agents). Valid government-issued ID required prior to viewing for security purposes. Call 0956-871-5265.",
  },
  {
    id: "pamahay-homes-qc",
    title: "Prime 3-Storey Corner House — Pamahay Homes",
    location: "Pamahay Homes, Pasong Putik, Quezon City",
    region: "Quezon City",
    type: "House & Lot",
    badge: "Save ₱6M",
    badgeClass: "reduced",
    price: 16000000,
    oldPrice: 22000000,
    priceNote: "Non-Nego • One-Time Payment",
    lotSqm: 181,
    areaLabel: "Floor Area",
    areaValue: "480 sqm",
    specLabel1: "Bedrooms / T&B",
    specValue1: "6 Beds + Maid/Office • 5 T&B",
    specLabel2: "Garage & Extras",
    specValue2: "2-Car Garage • Jacuzzi",
    image: "Pamahay Property/Primary Thumbnail.jpeg",
    gallery: [
      "Pamahay Property/Primary Thumbnail.jpeg",
      "Pamahay Property/2681ab74-b138-4e07-8a2a-4e8041de890c.jpeg",
      "Pamahay Property/067e41ef-9200-4e5d-97c2-cb12dce19404.jpeg",
      "Pamahay Property/0810c5c8-c6b9-4bce-a6cd-9dbadd0ac488.jpeg",
      "Pamahay Property/0ff90b9c-b370-40b0-bc5e-59829e7237a4.jpeg",
      "Pamahay Property/23382f9d-29b1-4a91-9dd0-c2a9081ac577.jpeg",
      "Pamahay Property/23ac5680-a011-403f-8ddb-4f6737e0c734.jpeg",
      "Pamahay Property/2a52d0cf-caf2-414a-84c0-600486210c0b.jpeg",
      "Pamahay Property/2cce3246-ef33-434f-8aea-a2d9a4d6c834.jpeg",
      "Pamahay Property/30bab9d8-6bf1-4281-b871-c0d433c1bde4.jpeg",
      "Pamahay Property/36438e1d-05d4-4f59-b016-6b68ab4eb1f0.jpeg",
      "Pamahay Property/44acdf73-d350-4d29-a866-9d26e6968c5a.jpeg",
      "Pamahay Property/463a802b-429b-4bb8-a7ec-b3f07ab382e7.jpeg",
      "Pamahay Property/4a6d57ad-11ca-4cfb-9d9a-5d406c18d852.jpeg",
      "Pamahay Property/4b8fe3cc-6250-4a36-877f-e88ba5ce3492.jpeg",
      "Pamahay Property/4e3ec0a1-6e88-496d-9b92-84cc8af9f67f.jpeg",
      "Pamahay Property/5421f268-d4c0-4e9d-8ecb-780dd4424b9b.jpeg",
      "Pamahay Property/6005f57f-8d1f-40ba-a608-063b60127c11.jpeg",
      "Pamahay Property/68a8ab2c-6bfa-465c-8d9c-ee7bd4b217b4.jpeg",
      "Pamahay Property/746bb0b6-3a17-42fb-af6e-d5cd636f3087.jpeg",
      "Pamahay Property/75db4c46-56b5-4b55-a44a-031ebc9cc1c8.jpeg",
      "Pamahay Property/76bb29e8-e9b6-4df8-8382-cdbff979421f.jpeg",
      "Pamahay Property/8b6b037b-fbde-4032-bacf-17bae58e2f6e.jpeg",
      "Pamahay Property/93382df4-7c0f-4527-954c-59b8a3a63a7f.jpeg",
      "Pamahay Property/9bd03d9b-630a-4637-a425-d15429ce77d8.jpeg",
      "Pamahay Property/9f7559ed-da8d-4f24-8bbd-9e7947b7b171.jpeg",
      "Pamahay Property/a2bff875-689b-414d-b92c-16c530698675.jpeg",
      "Pamahay Property/a2e8d4e3-d861-47c0-9316-3476c4766c76.jpeg",
      "Pamahay Property/ab86334e-8948-4ac8-bc21-995ca4183266.jpeg",
      "Pamahay Property/af6c9c9e-48ac-457c-ad58-3124a2d66206.jpeg",
      "Pamahay Property/b39b389d-4ed8-46f9-bc5f-28586ae1b64e.jpeg",
      "Pamahay Property/c0360f0c-4bd1-450d-8444-a4de56ecb601.jpeg",
      "Pamahay Property/c43bba95-c2af-4104-8350-e1a0482dce77.jpeg",
      "Pamahay Property/c72b8cf1-190c-4507-ac58-e1987f9ee765.jpeg",
      "Pamahay Property/c8e79553-5ecf-41d3-a0e4-572b59cb9b05.jpeg",
      "Pamahay Property/d205e4dd-e3d7-4eeb-9af0-dcc60c9520a4.jpeg",
      "Pamahay Property/d707bff1-5775-41b3-ae12-8b822fd94ee1.jpeg",
      "Pamahay Property/dbb5b83e-8a44-45d3-b355-d3b4920554f4.jpeg",
      "Pamahay Property/e23fb347-669d-45c5-a3a4-6cc0f824481c.jpeg",
      "Pamahay Property/ea16de07-f7fa-49ed-8354-25ad772326a2.jpeg",
      "Pamahay Property/f4abc793-bdf9-413f-9730-c9dd36be72d9.jpeg",
      "Pamahay Property/fcbedc76-cd63-41aa-a4f8-95cc9fc81d57.jpeg",
    ],
    mapUrl: null,
    contactPhone: "0956-871-5265 / 0905-251-2661",
    summary:
      "Well-maintained 3-storey corner home (~8 years old) with 6 bedrooms, maid's & office rooms, 5 T&B, jacuzzi, and CCTV lines beside Bloomfields.",
    description:
      "Spacious three-level corner home in the peaceful and high-security community of Pamahay Homes, Pasong Putik, Quezon City. Owner relocating abroad—priced aggressively for serious direct buyers ready to transact.",
    breakdownLeftTitle: "Property Features",
    breakdownLeft: [
      "181 sqm corner lot with 480 sqm floor area (including outdoor spaces)",
      "6 Bedrooms + 1 Maid's Room + 1 Office/Storage Room",
      "5 Toilet & Bath and 2-Car Garage",
      "Jacuzzi included & CCTV-Ready (lines installed)",
      "Approx. 8 years old, quiet & high-security neighborhood",
    ],
    breakdownRightTitle: "Prime Location & Terms",
    breakdownRight: [
      "2-min drive / walking distance to Ayala Terraces Fairview, SM Fairview & Robinsons",
      "Walking distance to upcoming MRT-7 Station; beside Bloomfields Subdivision",
      "Clean Title & Updated Real Property Tax",
      "Capital Gains Tax (CGT) by Seller; all transfer-related fees by Buyer",
      "One-Time Payment (Non-negotiable due to ₱6M price reduction)",
    ],
    viewingNote:
      "Strictly by appointment only—walk-ins and unverified inquiries will not be accommodated. Contact Brenda Tuazon at 0956-871-5265 or 0905-251-2661.",
  },
  {
    id: "amparo-lot-caloocan",
    title: "Prime Residential Lot — Amparo Subdivision",
    location: "Tibeg Street, Amparo Subdivision, Brgy. 179, Caloocan City",
    region: "Caloocan",
    type: "Residential Lot",
    badge: "₱14,500 / sqm",
    badgeClass: "reduced",
    price: 6974500,
    oldPrice: 7696000,
    priceNote: "Cash Sale Only",
    lotSqm: 481,
    areaLabel: "Frontage",
    areaValue: "18.1 meters",
    specLabel1: "Lot Shape",
    specValue1: "Regular • Non-Flood",
    specLabel2: "Sale Unit",
    specValue2: "Whole 481 sqm Lot",
    image: "Amparo Lot/Primary Thumbnail.jpeg",
    gallery: [
      "Amparo Lot/Primary Thumbnail.jpeg",
      "Amparo Lot/d11a2d7d-b080-47be-b6ca-95ea3f0a90e4.jpeg",
      "Amparo Lot/1dbbed1b-a7fa-4ee4-9808-8fb4f22ac199.jpeg",
      "Amparo Lot/650cc7b1-71fb-4dbd-b009-1b194d36de0b.jpeg",
      "Amparo Lot/73a937db-3d2c-4034-93c4-abd4744543a7.jpeg",
      "Amparo Lot/7ea2f87f-e312-487b-997a-93df39f8850d.jpeg",
      "Amparo Lot/96075ee4-349f-407c-86f9-2a29e5af7f7d.jpeg",
      "Amparo Lot/9d918b96-1cb8-4640-9210-3503e7993e84.jpeg",
      "Amparo Lot/ac0ebe56-add9-43c1-8b18-f9d9474c96f5.jpeg",
    ],
    mapUrl: null,
    contactPhone: "0956-871-5265 / 0905-251-2661",
    summary:
      "481 sqm regular-shaped residential lot with wide 18.1m frontage in a non-flood area near MRT-7, SM Fairview, and Quirino Highway. Save ₱721,500.",
    description:
      "Reduced from ₱16,000/sqm to only ₱14,500/sqm—one of the best-priced large residential lots (400 sqm+ category) in Amparo Subdivision. Ideal for a spacious dream home or multi-unit residential development.",
    breakdownLeftTitle: "Lot & Location Highlights",
    breakdownLeft: [
      "481 sqm regular-shaped lot with wide 18.1-meter frontage",
      "Non-flood, peaceful, and established residential neighborhood",
      "Near MRT-7 Station & minutes from SM Fairview, schools, churches & hospitals",
      "Convenient access to Quirino Highway and Commonwealth Avenue",
    ],
    breakdownRightTitle: "Terms & Viewing Policy",
    breakdownRight: [
      "Clean Transfer Certificate of Title (TCT) — ready for transfer",
      "CGT shouldered by Seller; transfer expenses only by Buyer",
      "Sold as one whole lot (481 sqm) only — no partial/subdivision sales",
      "Cash sale or equivalent funds only (no bank financing/loans)",
    ],
    viewingNote:
      "Direct buyers only—brokers, agents, and intermediaries are respectfully requested to refrain from inquiring or viewing. Call 0956-871-5265 or 0905-251-2661.",
  },
  {
    id: "plantacion-meridienne-lipa",
    title: "Plantacion Meridienne Fully Furnished House & Lot",
    location: "Plantacion Meridienne, Lipa City, Batangas",
    region: "Lipa",
    type: "House & Lot",
    badge: "Fully Furnished",
    badgeClass: "furnished",
    price: 9300000,
    oldPrice: null,
    priceNote: "Negotiable",
    lotSqm: 263,
    areaLabel: "Floor Area",
    areaValue: "Approx. 160 sqm",
    specLabel1: "Bedrooms / T&B",
    specValue1: "4 Beds • 2 T&B",
    specLabel2: "Garage",
    specValue2: "2-Car Garage",
    image: "Lipa Property/FRONT FACING.jpeg",
    gallery: [
      "Lipa Property/FRONT FACING.jpeg",
      "Lipa Property/0857f6b7-241c-4ce7-bd20-bbf36a6656ac.jpeg",
      "Lipa Property/0a7cdfa4-78e0-4501-998e-b26376d1be87.jpeg",
      "Lipa Property/120abf49-30fa-4bd3-84f3-7ae6f32471a4.jpeg",
      "Lipa Property/196bdbec-e1cb-4d7d-ba02-3c4f1e11db4e.jpeg",
      "Lipa Property/20f22c25-db8c-4cf2-93c1-09d2f0cc12ff.jpeg",
      "Lipa Property/292e8073-81c6-4541-b833-f2f5e30c32c1.jpeg",
      "Lipa Property/2d43b565-80ac-422f-873c-c97e1f1a3b25.jpeg",
      "Lipa Property/2e8238cb-0d1e-4774-8fae-4b49418f8b61.jpeg",
      "Lipa Property/3081c5ba-ec48-4279-8030-48a11bc9da4d.jpeg",
      "Lipa Property/326021be-59c6-42f0-9626-7739e3ad0b0c.jpeg",
      "Lipa Property/3367bd9b-5704-404f-8136-4b022249c0ec.jpeg",
      "Lipa Property/36ce9cd0-3133-4965-8909-2f8f0063bbd0.jpeg",
      "Lipa Property/385019d0-e1e9-4e90-8a93-1e4806941080.jpeg",
      "Lipa Property/39b38a01-8b07-4c8b-8dc0-c2be85ae81a7.jpeg",
      "Lipa Property/3b218a83-cb33-49ce-af8e-d24177b76cac.jpeg",
      "Lipa Property/4082c046-6206-486d-b2a7-bca13e25c4c3.jpeg",
      "Lipa Property/419f56b7-55e4-41f5-a2b3-92ee6f3e461a.jpeg",
      "Lipa Property/47e10a4a-cb0c-495a-a19c-340d6b460c1d.jpeg",
      "Lipa Property/4f09d08d-e4bd-4f79-9fb2-837c846dabfd.jpeg",
      "Lipa Property/50b4d92a-ab46-4c94-bb81-796ddbd8d461.jpeg",
      "Lipa Property/51370666-f4a1-4e6c-b55a-5ef3fea1f1b4.jpeg",
      "Lipa Property/516d8905-6948-4a40-92f4-d3c5f555e17c.jpeg",
      "Lipa Property/6204463a-2a54-4ecc-8544-14224f5007b6.jpeg",
      "Lipa Property/6c8f6936-d1b4-465d-aac6-60a051daeca1.jpeg",
      "Lipa Property/7274dfd5-b5c6-4d64-9f77-24b8a6833581.jpeg",
      "Lipa Property/77be00ed-1d69-4e44-8e63-c7bfb4043f62.jpeg",
      "Lipa Property/7d5a0431-7b3b-487f-8002-7a7909a6225e.jpeg",
      "Lipa Property/7d5a4a46-b6fb-46a5-af04-8c5267c23fbe.jpeg",
      "Lipa Property/81aa69c5-023f-40ae-aa0b-3132a71d86ed.jpeg",
      "Lipa Property/8275ec27-1569-4ea5-a41d-4f766aa75cb8.jpeg",
      "Lipa Property/8528fc52-8455-4de3-a4db-40cbd5c2d33e.jpeg",
      "Lipa Property/8c153bec-1e21-48fb-b882-e507e7b82614.jpeg",
      "Lipa Property/8ee52749-c5f9-4666-9ec3-9c64a518306c.jpeg",
      "Lipa Property/903e10df-fb2b-4b5e-8ee3-99e65b34a794.jpeg",
      "Lipa Property/9631fda3-2280-44a1-aa26-004571cbf9c8.jpeg",
      "Lipa Property/9ae74761-1298-4c8c-aef7-f4fcf49c5d72.jpeg",
      "Lipa Property/9b3d7fd9-7e1d-4e9a-8965-4d18554f942e.jpeg",
      "Lipa Property/9d8654a5-b48c-4a8c-956d-4183c7963c98.jpeg",
      "Lipa Property/a0abd16d-2e44-4d81-a140-9b35132479ba.jpeg",
      "Lipa Property/a1c48135-96de-441b-ad2f-0c30b7e1a3d3.jpeg",
      "Lipa Property/a7b3520e-8c14-4620-90e4-6d2232cb50d0.jpeg",
      "Lipa Property/af8b76b0-fb24-4a4b-827a-f778339b466a.jpeg",
      "Lipa Property/b43c796f-5e76-4f7f-b1db-ee13871b4ef6.jpeg",
      "Lipa Property/b484fe88-059c-4095-82bb-ef36125b9b73.jpeg",
      "Lipa Property/b997219e-57f4-4e01-ad0d-a39774b626b3.jpeg",
      "Lipa Property/be2b2216-a61b-4246-b722-24be2d3c8bf9.jpeg",
      "Lipa Property/bf07921d-1d99-4eb3-afb9-207dfdcbcf27.jpeg",
      "Lipa Property/c035c60d-85db-49df-92a6-6c001cef0016.jpeg",
      "Lipa Property/ca064d7c-2f14-4f17-9edb-46058acd1f97.jpeg",
      "Lipa Property/cc30e5d7-a853-4410-b7b6-693708bd7c56.jpeg",
      "Lipa Property/d02453a4-25fa-4076-80e2-092355054b6b.jpeg",
      "Lipa Property/d0532326-67ab-4e97-b3ad-1e478bd4583e.jpeg",
      "Lipa Property/d94828fd-989b-4994-a98a-39c0a9cd77e4.jpeg",
      "Lipa Property/da474e1d-2d8f-4043-ae76-fbaac056af6a.jpeg",
      "Lipa Property/dc482c2a-7e53-4b03-a79c-91d630bc0259.jpeg",
      "Lipa Property/dc94e290-a0ff-417a-be84-6bd7c93f7127.jpeg",
      "Lipa Property/dcd1c41f-f8f9-49e8-8977-0449fc13c4dc.jpeg",
      "Lipa Property/ddfde3eb-fa59-409e-bb70-95c4ee03fdea.jpeg",
      "Lipa Property/dfeb6a87-b405-4dcc-8016-98f651d51957.jpeg",
      "Lipa Property/e5a46db6-3dc1-44b8-9854-b4eb207c48dc.jpeg",
      "Lipa Property/e6264771-0996-4096-9024-f9d9a6457e6e.jpeg",
      "Lipa Property/e79c6433-acf2-4426-b7b8-638ec85bbf16.jpeg",
      "Lipa Property/e9eb261a-1a4f-43a9-9978-c2f681c08577.jpeg",
      "Lipa Property/f336a7be-bb66-4c80-8bb9-ba06a4c23d8c.jpeg",
      "Lipa Property/f64a8bb4-f652-4444-8a98-78b80c2b8ebc.jpeg",
    ],
    mapUrl: null,
    contactPhone: "+63 956 871 5265 / 0905-251-2661",
    summary:
      "263 sqm corner lot two-storey Floridian-inspired home in a 43-hectare gated Vista Land community. All furniture and appliances included.",
    description:
      "Spacious, move-in-ready two-storey residence inside Plantacion Meridienne—an established 43-hectare master-planned gated residential community by the Vista Land Group. Ideal for families, retirees, balikbayans, and OFWs seeking Lipa City's cooler climate away from Metro Manila congestion.",
    breakdownLeftTitle: "House & Lot Features",
    breakdownLeft: [
      "263 sqm corner lot with spacious yard, patio, and balcony",
      "Approx. 160 sqm floor area including outdoor spaces",
      "4 bedrooms and 2 toilets & baths",
      "2-car garage, full-size kitchen, and separate service kitchen",
      "Fully furnished — all furniture and appliances included",
    ],
    breakdownRightTitle: "Subdivision Amenities & Terms",
    breakdownRight: [
      "Gated community with 24/7 security, clubhouse, and swimming pool",
      "Basketball & tennis courts, parks, and children's playgrounds",
      "Accessible to shopping malls, hospitals, schools, and STAR Tollway",
      "Clean Title, ready to transfer",
      "Capital Gains Tax (CGT) shouldered by Seller; other transfer expenses by Buyer",
    ],
    viewingNote:
      "For inquiries and private viewing appointments, contact +63 956 871 5265 or 0905-251-2661.",
  },
  {
    id: "geneva-gardens-lot",
    title: "Prime Residential Lot — Geneva Gardens",
    location: "Waling-Waling St., Geneva Gardens, Quezon City",
    region: "Quezon City",
    type: "Residential Lot",
    badge: "Clean Title",
    badgeClass: "reduced",
    price: 12900000,
    oldPrice: null,
    priceNote: "₱43,000 / sqm",
    lotSqm: 300,
    areaLabel: "Lot Area",
    areaValue: "300 sqm",
    specLabel1: "Title",
    specValue1: "Clean Title",
    specLabel2: "Location",
    specValue2: "Non-Flood Area",
    image: "Geneva Gardens Lot/Thumbnail For Geneva Gardens .jpeg",
    gallery: ["Geneva Gardens Lot/Thumbnail For Geneva Gardens .jpeg", "Geneva Gardens Lot/0c6c61b0-4bfb-4b5a-b17e-7f27375a83bb.jpeg"],
    mapUrl: null,
    contactPhone: "0956-871-5265",
    summary: "Spacious 300 sqm clean-title lot in a peaceful, exclusive, non-flood community. Ideal for a home or investment.",
    description: "A great opportunity to own a spacious property in one of Quezon City's established residential communities. Perfect for building a home or for long-term investment.",
    breakdownLeftTitle: "Property Details",
    breakdownLeft: ["300 sqm lot area", "Selling price: ₱12,900,000 (approximately ₱43,000/sqm)", "Clean title", "Non-flood area", "Peaceful and exclusive community"],
    breakdownRightTitle: "Location Highlights",
    breakdownRight: ["Waling-Waling Street, Geneva Gardens", "Accessible to Commonwealth Avenue", "Near schools, malls, and hospitals", "Ideal for residential use or investment"],
    viewingNote: "Message or call Brenda Tuazon at 0956-871-5265 for inquiries or a site viewing.",
  },
  {
    id: "colinas-verdes-lot",
    title: "Prime Residential Lot — Colinas Verdes Phase 1",
    location: "Toledo Street, Colinas Verdes, Tungkong Mangga, San Jose del Monte, Bulacan",
    region: "Bulacan",
    type: "Residential Lot",
    badge: "Non-Flood Area",
    badgeClass: "reduced",
    price: 5356000,
    oldPrice: null,
    priceNote: "₱26,000 / sqm",
    lotSqm: 206,
    areaLabel: "Lot Area",
    areaValue: "206 sqm",
    specLabel1: "Subdivision",
    specValue1: "Phase 1",
    specLabel2: "Location",
    specValue2: "Elevated • Non-Flood",
    image: "Colinas Verdes Lot/Thumbnail For Colinas Verdes .jpeg",
    gallery: ["Colinas Verdes Lot/Thumbnail For Colinas Verdes .jpeg"],
    mapUrl: null,
    contactPhone: "0956-871-5265",
    summary: "206 sqm elevated residential lot along Toledo Street in a peaceful, established community, minutes from Quirino Highway.",
    description: "Build a home or invest in a desirable residential community in San Jose del Monte. This lot is in Phase 1, along Toledo Street, and offers convenient access to Metro Manila and nearby establishments.",
    breakdownLeftTitle: "Property Details",
    breakdownLeft: ["206 sqm lot area", "₱26,000 per sqm; total price ₱5,356,000", "Located in Phase 1 along Toledo Street", "Elevated location in a non-flood area", "Peaceful, secure, and established neighborhood"],
    breakdownRightTitle: "Location & Highlights",
    breakdownRight: ["Minutes from Quirino Highway", "Convenient access to Metro Manila and nearby establishments", "Wide roads and a well-planned community", "Ideal for a family home or long-term investment"],
    viewingNote: "Call Brenda Tuazon at 0956-871-5265 to schedule a site viewing.",
  },
  {
    id: "ohana-place-las-pinas",
    title: "3-Bedroom Corner Condo — Ohana Place Residences",
    location: "Kauai Building, Ohana Place Residences, Las Piñas City",
    region: "Las Piñas",
    type: "Condominium",
    badge: "Price Reduced",
    badgeClass: "reduced",
    price: 5900000,
    oldPrice: 6300000,
    priceNote: "Covered Parking Included",
    lotSqm: 81,
    areaLabel: "Floor Area",
    areaValue: "81 sqm incl. balconies",
    specLabel1: "Bedrooms / Baths",
    specValue1: "3 Bedrooms • 2 Baths",
    specLabel2: "Unit Type",
    specValue2: "End / Corner Unit",
    image: "Ohana Place/Thumbnail For Ohana Place.jpeg",
    gallery: ["Ohana Place/Thumbnail For Ohana Place.jpeg", "Ohana Place/fdf36290-9562-4f75-9550-2b438e647b7c.jpeg", "Ohana Place/abdd6507-489c-4faf-ac49-68930104af61.jpeg", "Ohana Place/8633e3d9-9265-4bf4-9066-b724da869013.jpeg", "Ohana Place/8452c4b5-5037-416c-8df0-99596f838bfe.jpeg", "Ohana Place/7930e757-9856-4397-af8d-040396edab5d.jpeg", "Ohana Place/57e9d361-9eff-4cbb-a07c-f054f2634a10.jpeg", "Ohana Place/4ea66869-d81a-4941-bb5e-d1f53596e9b2.jpeg", "Ohana Place/231af5bb-ff04-4189-b13b-6f02e18608ff.jpeg"],
    mapUrl: null,
    contactPhone: "0956-871-5265",
    summary: "Semi-furnished 3-bedroom corner condo with two balconies, covered parking, and resort-style community amenities.",
    description: "Rare resort-inspired corner unit in a peaceful, family-friendly low-rise community with covered parking. Semi-furnished and move-in ready, with strong rental demand.",
    breakdownLeftTitle: "Unit Details",
    breakdownLeft: ["81 sqm including balconies; end/corner unit in Kauai Building", "3 bedrooms, 2 bathrooms with water heaters, and 2 balconies", "Smart keyless entry and inverter air-conditioning", "Covered parking facing perimeter gardens", "Roof deck, laundry cage, and 10.5 sqm storage area", "Semi-furnished and move-in ready"],
    breakdownRightTitle: "Community & Terms",
    breakdownRight: ["Resort-style community with 24-hour security and CCTV", "Walking distance to SM Southmall, Village Square, Molito, and Alabang Town Center", "Near hospitals, schools, and major roads", "Association dues: ₱70 per sqm", "CGT by Seller; transfer fees, taxes, and registration expenses by Buyer", "Direct buyers only; viewing by appointment"],
    viewingNote: "Call Brenda Tuazon at 0956-871-5265 to arrange a viewing. Direct buyers only; appointment required.",
  },
  {
    id: "chateau-elysee-paranaque",
    title: "2-Bedroom Condominium — Chateau Elysee",
    location: "La Fayette Building, Chateau Elysee, Doña Soledad Ave. Ext., Parañaque City",
    region: "Parañaque",
    type: "Condominium",
    badge: "Cash Sale",
    badgeClass: "reduced",
    price: 2900000,
    oldPrice: null,
    priceNote: "Net • Cash Payment Only",
    lotSqm: 36,
    areaLabel: "Floor Area",
    areaValue: "36 sqm",
    specLabel1: "Bedrooms / Baths",
    specValue1: "2 Bedrooms • 1 Bath",
    specLabel2: "Floor",
    specValue2: "6th Floor • Elevator",
    image: "Chateau Elysee/Thumnail For Chateau Elysee.jpeg",
    gallery: ["Chateau Elysee/Thumnail For Chateau Elysee.jpeg", "Chateau Elysee/f89e7b3f-b1e2-4b9b-98a1-c033c31dca7f.jpeg", "Chateau Elysee/c550b806-a017-4189-bab5-d58aa059282c.jpeg", "Chateau Elysee/b1af79ee-c6f7-47f6-9ece-00780d29c89c.jpeg", "Chateau Elysee/aa795278-a9ce-4aec-926c-a9da8f6add8b.jpeg", "Chateau Elysee/7aac4553-2e66-484a-97c9-85bb3c93df99.jpeg", "Chateau Elysee/7a535af4-3f61-46ec-91fc-db8b3be8050b.jpeg", "Chateau Elysee/4f3e27e7-937b-4d39-9f9b-6512b9d40357.jpeg", "Chateau Elysee/43cb0e2a-acbe-4d0f-8509-117c2cc15dda.jpeg"],
    mapUrl: null,
    contactPhone: "0956-871-5265",
    summary: "Ready-for-occupancy 2-bedroom, 6th-floor condo in a secure resort-style community with elevator access.",
    description: "Functional two-bedroom unit in a landscaped, resort-inspired community, conveniently located near NAIA, malls, schools, hospitals, and major business districts.",
    breakdownLeftTitle: "Property Details",
    breakdownLeft: ["36 sqm floor area", "2 bedrooms and 1 toilet & bath", "6th floor with elevator access", "Clean title and ready for occupancy", "Cash buyers only; direct buyers preferred", "Viewing strictly by appointment"],
    breakdownRightTitle: "Community Amenities & Location",
    breakdownRight: ["Swimming pools, gym, basketball and tennis courts", "Clubhouse, playground, landscaped gardens, and 24/7 security", "Near NAIA, SM Bicutan, SM Sucat, Festival Mall, and Alabang", "Easy access to SLEX, Skyway, and C-5 Extension"],
    viewingNote: "Call Brenda Tuazon at 0956-871-5265 to schedule a private viewing.",
  },
];

// State
const state = {
  search: "",
  type: "all",
  maxPrice: "all",
  sort: "featured",
  savedOnly: false,
  favorites: new Set(JSON.parse(localStorage.getItem("estateview_ph_favorites") || "[]")),
  activeGallery: [],
  galleryIndex: 0,
};

// Elements
const listingsGrid = document.getElementById("listingsGrid");
const emptyState = document.getElementById("emptyState");
const resultsSummary = document.getElementById("resultsSummary");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");
const emptyResetBtn = document.getElementById("emptyResetBtn");

const searchInput = document.getElementById("searchInput");
const typeSelect = document.getElementById("typeSelect");
const priceSelect = document.getElementById("priceSelect");
const sortSelect = document.getElementById("sortSelect");
const heroSearchForm = document.getElementById("heroSearchForm");

const filterPills = document.querySelectorAll(".pill[data-filter]");
const savedFilterBtn = document.getElementById("savedFilterBtn");
const savedCountBadge = document.getElementById("savedCountBadge");
const savedPillCount = document.getElementById("savedPillCount");
const navSavedBtn = document.getElementById("navSavedBtn");
const mobileSavedBtn = document.getElementById("mobileSavedBtn");

const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");

const propertyModal = document.getElementById("propertyModal");
const modalBody = document.getElementById("modalBody");
const modalCloseBtn = document.getElementById("modalCloseBtn");

// Helpers
const formatPHP = (amount) =>
  new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0,
  }).format(amount);

function persistFavorites() {
  localStorage.setItem("estateview_ph_favorites", JSON.stringify([...state.favorites]));
  const count = state.favorites.size;
  savedCountBadge.textContent = count;
  savedPillCount.textContent = count;
}

function getFilteredProperties() {
  const query = state.search.trim().toLowerCase();

  const filtered = PROPERTIES.filter((item) => {
    const searchable = [
      item.title,
      item.location,
      item.region,
      item.type,
      item.summary,
      item.description,
      ...item.breakdownLeft,
      ...item.breakdownRight,
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = !query || searchable.includes(query);
    const matchesType = state.type === "all" || item.type === state.type;
    const matchesPrice = state.maxPrice === "all" || item.price <= Number(state.maxPrice);
    const matchesSaved = !state.savedOnly || state.favorites.has(item.id);

    return matchesSearch && matchesType && matchesPrice && matchesSaved;
  });

  if (state.sort === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (state.sort === "lot-desc") {
    filtered.sort((a, b) => b.lotSqm - a.lotSqm);
  }

  return filtered;
}

function syncFilterUI() {
  filterPills.forEach((pill) => {
    pill.classList.toggle("active", !state.savedOnly && pill.dataset.filter === state.type);
  });
  savedFilterBtn.classList.toggle("active", state.savedOnly);
  typeSelect.value = state.type;
  priceSelect.value = state.maxPrice;
  searchInput.value = state.search;

  const hasActiveFilters =
    state.search.trim() !== "" ||
    state.type !== "all" ||
    state.maxPrice !== "all" ||
    state.savedOnly;
  resetFiltersBtn.hidden = !hasActiveFilters;
}

function renderListings() {
  const items = getFilteredProperties();
  syncFilterUI();

  resultsSummary.textContent =
    items.length === 1 ? "Showing 1 property" : `Showing ${items.length} properties`;

  if (items.length === 0) {
    listingsGrid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  listingsGrid.innerHTML = items
    .map((item) => {
      const isSaved = state.favorites.has(item.id);
      return `
        <article class="property-card" data-id="${item.id}">
          <div class="card-media">
            <img src="${encodeURI(item.image)}" alt="${item.title}" loading="lazy" />
            <div class="card-badges">
              <span class="status-badge ${item.badgeClass}">${item.badge}</span>
              <span class="status-badge">${item.type}</span>
            </div>
            <button
              type="button"
              class="favorite-btn ${isSaved ? "saved" : ""}"
              data-fav-id="${item.id}"
              aria-label="${isSaved ? "Remove from saved" : "Save property"}"
              aria-pressed="${isSaved}"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </button>
            <span class="photo-count-pill">${item.gallery.length} Photos</span>
          </div>
          <div class="card-body">
            <div class="card-price-row">
              <span class="card-price">${formatPHP(item.price)}</span>
              ${item.oldPrice ? `<span class="card-old-price">${formatPHP(item.oldPrice)}</span>` : ""}
              <span class="card-price-note">${item.priceNote}</span>
            </div>
            <h3 class="card-title">${item.title}</h3>
            <p class="card-location">${item.location}</p>
            <p class="card-summary">${item.summary}</p>
            <div class="card-specs">
              <span>Lot: ${item.lotSqm} sqm</span>
              <span>&bull;</span>
              <span>${item.areaLabel}: ${item.areaValue}</span>
              <span>&bull;</span>
              <span>${item.specValue2}</span>
            </div>
            <div class="card-actions">
              <button type="button" class="btn btn-outline btn-sm view-details-btn" data-view-id="${item.id}">
                View Photos &amp; Details
              </button>
              ${
                item.mapUrl
                  ? `<a href="${item.mapUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Google Maps</a>`
                  : `<button type="button" class="btn btn-primary btn-sm quick-book-btn" data-book-id="${item.id}">Inquire</button>`
              }
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function updateModalGallery(index) {
  if (!state.activeGallery.length) return;
  const total = state.activeGallery.length;
  state.galleryIndex = ((index % total) + total) % total;

  const mainImg = document.getElementById("galleryMainImg");
  const counter = document.getElementById("galleryCounter");
  if (mainImg) {
    mainImg.src = encodeURI(state.activeGallery[state.galleryIndex]);
  }
  if (counter) {
    counter.textContent = `${state.galleryIndex + 1} / ${total}`;
  }

  const thumbs = modalBody.querySelectorAll(".gallery-thumb");
  thumbs.forEach((thumb, i) => {
    thumb.classList.toggle("active", i === state.galleryIndex);
    if (i === state.galleryIndex) {
      thumb.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  });
}

function openPropertyModal(propertyId) {
  const item = PROPERTIES.find((p) => p.id === propertyId);
  if (!item) return;

  state.activeGallery = item.gallery;
  state.galleryIndex = 0;
  const isSaved = state.favorites.has(item.id);

  modalBody.innerHTML = `
    <div class="modal-gallery">
      <div class="gallery-stage">
        <img
          id="galleryMainImg"
          src="${encodeURI(item.gallery[0])}"
          alt="${item.title}"
          class="gallery-main-img"
        />
        <button type="button" class="gallery-nav-btn gallery-prev" id="galleryPrevBtn" aria-label="Previous photo">&lsaquo;</button>
        <button type="button" class="gallery-nav-btn gallery-next" id="galleryNextBtn" aria-label="Next photo">&rsaquo;</button>
        <span class="gallery-counter" id="galleryCounter">1 / ${item.gallery.length}</span>
      </div>
      <div class="gallery-thumbs">
        ${item.gallery
          .map(
            (src, i) => `
              <button
                type="button"
                class="gallery-thumb ${i === 0 ? "active" : ""}"
                data-thumb-index="${i}"
                aria-label="View photo ${i + 1}"
              >
                <img src="${encodeURI(src)}" alt="${item.title} photo ${i + 1}" loading="lazy" />
              </button>
            `
          )
          .join("")}
      </div>
    </div>

    <div class="modal-details">
      <div class="modal-header-row">
        <div>
          <p class="eyebrow">${item.type} &bull; ${item.region}</p>
          <h2 id="modalTitle">${item.title}</h2>
          <p class="card-location">${item.location}</p>
        </div>
        <div>
          <div class="modal-price">${formatPHP(item.price)}</div>
          ${item.oldPrice ? `<div class="card-old-price">From ${formatPHP(item.oldPrice)}</div>` : ""}
          <span class="card-price-note">${item.priceNote}</span>
        </div>
      </div>

      <p>${item.description}</p>

      <div class="modal-specs-grid">
        <div class="modal-spec">
          <span>Lot Area</span>
          <strong>${item.lotSqm} sqm</strong>
        </div>
        <div class="modal-spec">
          <span>${item.areaLabel}</span>
          <strong>${item.areaValue}</strong>
        </div>
        <div class="modal-spec">
          <span>${item.specLabel1}</span>
          <strong>${item.specValue1}</strong>
        </div>
        <div class="modal-spec">
          <span>${item.specLabel2}</span>
          <strong>${item.specValue2}</strong>
        </div>
      </div>

      <div class="modal-sections-grid">
        <div class="modal-box">
          <h4>${item.breakdownLeftTitle}</h4>
          <ul class="modal-list">
            ${item.breakdownLeft.map((line) => `<li>${line}</li>`).join("")}
          </ul>
        </div>
        <div class="modal-box">
          <h4>${item.breakdownRightTitle}</h4>
          <ul class="modal-list">
            ${item.breakdownRight.map((line) => `<li>${line}</li>`).join("")}
          </ul>
        </div>
      </div>

      <div class="modal-notice">
        <strong>Viewing &amp; Inquiry Notes:</strong> ${item.viewingNote}
      </div>

      <div class="modal-actions">
        <button type="button" class="btn btn-primary" id="modalBookTourBtn" data-book-id="${item.id}">
          Contact Brenda
        </button>
        ${
          item.mapUrl
            ? `<a href="${item.mapUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Open Google Maps</a>`
            : ""
        }
        <button type="button" class="btn btn-outline" id="modalFavBtn" data-fav-id="${item.id}">
          ${isSaved ? "Saved" : "Save Property"}
        </button>
      </div>
    </div>
  `;

  propertyModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closePropertyModal() {
  propertyModal.hidden = true;
  document.body.style.overflow = "";
}

function toggleFavorite(id) {
  if (state.favorites.has(id)) {
    state.favorites.delete(id);
  } else {
    state.favorites.add(id);
  }
  persistFavorites();
  renderListings();
}

function resetAllFilters() {
  state.search = "";
  state.type = "all";
  state.maxPrice = "all";
  state.savedOnly = false;
  renderListings();
}

// Event Listeners
heroSearchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  state.search = searchInput.value;
  state.type = typeSelect.value;
  state.maxPrice = priceSelect.value;
  state.savedOnly = false;
  renderListings();
  document.getElementById("listings").scrollIntoView({ behavior: "smooth" });
});

filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    state.savedOnly = false;
    state.type = pill.dataset.filter;
    renderListings();
  });
});

savedFilterBtn.addEventListener("click", () => {
  state.savedOnly = !state.savedOnly;
  renderListings();
});

[navSavedBtn, mobileSavedBtn].forEach((btn) => {
  btn.addEventListener("click", () => {
    state.savedOnly = true;
    renderListings();
    mobileNav.hidden = true;
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    document.getElementById("listings").scrollIntoView({ behavior: "smooth" });
  });
});

sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  renderListings();
});

[resetFiltersBtn, emptyResetBtn].forEach((btn) => {
  btn.addEventListener("click", resetAllFilters);
});

document.querySelectorAll(".neighborhood-card").forEach((card) => {
  card.addEventListener("click", () => {
    state.search = card.dataset.region;
    state.type = "all";
    state.savedOnly = false;
    renderListings();
    document.getElementById("listings").scrollIntoView({ behavior: "smooth" });
  });
});

listingsGrid.addEventListener("click", (e) => {
  const favBtn = e.target.closest("[data-fav-id]");
  if (favBtn) {
    toggleFavorite(favBtn.dataset.favId);
    return;
  }

  const viewBtn = e.target.closest("[data-view-id]");
  if (viewBtn) {
    openPropertyModal(viewBtn.dataset.viewId);
    return;
  }

  const quickBookBtn = e.target.closest("[data-book-id]");
  if (quickBookBtn) {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  }
});

modalBody.addEventListener("click", (e) => {
  if (e.target.closest("#galleryPrevBtn")) {
    updateModalGallery(state.galleryIndex - 1);
    return;
  }

  if (e.target.closest("#galleryNextBtn")) {
    updateModalGallery(state.galleryIndex + 1);
    return;
  }

  const thumbBtn = e.target.closest("[data-thumb-index]");
  if (thumbBtn) {
    updateModalGallery(Number(thumbBtn.dataset.thumbIndex));
    return;
  }

  const favBtn = e.target.closest("#modalFavBtn");
  if (favBtn) {
    const id = favBtn.dataset.favId;
    toggleFavorite(id);
    favBtn.textContent = state.favorites.has(id) ? "Saved" : "Save Property";
    return;
  }

  const bookBtn = e.target.closest("#modalBookTourBtn");
  if (bookBtn) {
    closePropertyModal();
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  }
});

modalCloseBtn.addEventListener("click", closePropertyModal);
propertyModal.addEventListener("click", (e) => {
  if (e.target === propertyModal) closePropertyModal();
});
document.addEventListener("keydown", (e) => {
  if (propertyModal.hidden) return;
  if (e.key === "Escape") {
    closePropertyModal();
  } else if (e.key === "ArrowLeft") {
    updateModalGallery(state.galleryIndex - 1);
  } else if (e.key === "ArrowRight") {
    updateModalGallery(state.galleryIndex + 1);
  }
});

mobileMenuBtn.addEventListener("click", () => {
  const isExpanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
  mobileMenuBtn.setAttribute("aria-expanded", String(!isExpanded));
  mobileNav.hidden = isExpanded;
});

document.querySelectorAll(".mobile-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.hidden = true;
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  });
});

// Initialize
document.getElementById("yearSpan").textContent = new Date().getFullYear();
persistFavorites();
renderListings();
