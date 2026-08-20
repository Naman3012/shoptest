const PRODUCTS = [
    {
        "id":  1,
        "code":  "LN-001",
        "name":  "Spiral Grace Desktop Planter for - Office Desk, H...",
        "price":  5.87,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/A9915ED5-5D1A-4F9F-BE3A-F5A655875EED.jpg?v=1758113817",
        "cat":  "desk",
        "mat":  "PLA+",
        "badge":  ""
    },
    {
        "id":  2,
        "code":  "LN-002",
        "name":  "3D Printed Cactus Jewelry Tray \u0026 Catch-All Organizer",
        "price":  5.87,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/IMG-7551.jpg?v=1757340041",
        "cat":  "accessories",
        "mat":  "PLA+",
        "badge":  ""
    },
    {
        "id":  3,
        "code":  "LN-003",
        "name":  "3D Printed Bubble-Shaped Planter Pot",
        "price":  11.75,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/BubblePlanter.jpg?v=1757853496",
        "cat":  "planters",
        "mat":  "PLA+",
        "badge":  ""
    },
    {
        "id":  4,
        "code":  "LN-004",
        "name":  "3D Printed Geometric Fuzzy Pen Stand",
        "price":  5.87,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/DSC08896-7.jpg?v=1758369258",
        "cat":  "desk",
        "mat":  "PLA+",
        "badge":  ""
    },
    {
        "id":  5,
        "code":  "LN-005",
        "name":  "Zig-Zag Vase",
        "price":  8.81,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/Gemini_Generated_redvase.jpg?v=1758695900",
        "cat":  "planters",
        "mat":  "PLA+",
        "badge":  ""
    },
    {
        "id":  6,
        "code":  "LN-006",
        "name":  "Cute Cloud Polaroid Holder",
        "price":  5.13,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/DSC08941-2.jpg?v=1758696053",
        "cat":  "desk",
        "mat":  "PLA+",
        "badge":  ""
    },
    {
        "id":  7,
        "code":  "LN-007",
        "name":  "3D Printed Spiral Pen Stand",
        "price":  7.34,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/Gemini_Generated_purplestand.jpg?v=1758696190",
        "cat":  "desk",
        "mat":  "PLA+",
        "badge":  ""
    },
    {
        "id":  8,
        "code":  "LN-008",
        "name":  "UNO Card Storage Box",
        "price":  5.87,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/DSC08921.jpg?v=1758696259",
        "cat":  "desk",
        "mat":  "PLA+",
        "badge":  ""
    },
    {
        "id":  9,
        "code":  "LN-009",
        "name":  "Dual Planter with Tray",
        "price":  10.28,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/Gemini_Generated_Image_ip7htlip7htlip7h_1.jpg?v=1758709268",
        "cat":  "planters",
        "mat":  "PLA+",
        "badge":  ""
    },
    {
        "id":  10,
        "code":  "LN-010",
        "name":  "Striped Dual Storage Toothbrush Holder with Tray",
        "price":  10.28,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/Gemini_Generated_Image_ava6jwava6jwava6.jpg?v=1758710349",
        "cat":  "accessories",
        "mat":  "PLA+",
        "badge":  ""
    },
    {
        "id":  11,
        "code":  "LN-011",
        "name":  "Bubble Tea Light Holder",
        "price":  5.87,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/DSC09081.jpg?v=1759076040",
        "cat":  "accessories",
        "mat":  "PLA+",
        "badge":  "SET OF 3"
    },
    {
        "id":  12,
        "code":  "LN-012",
        "name":  "Spilled Coffee Bookmark Set of 2",
        "price":  3.66,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/DSC08974.jpg?v=1759076215",
        "cat":  "accessories",
        "mat":  "PLA+",
        "badge":  "SET OF 2"
    },
    {
        "id":  13,
        "code":  "LN-013",
        "name":  "Cute Flower Key Ring Set of 5",
        "price":  3.66,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/DSC09036.jpg?v=1759076263",
        "cat":  "accessories",
        "mat":  "PLA+",
        "badge":  "SET OF 5"
    },
    {
        "id":  14,
        "code":  "LN-014",
        "name":  "Cute Animal Bookmark",
        "price":  3.66,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/DSC09033-Edit.jpg?v=1759076351",
        "cat":  "accessories",
        "mat":  "PLA+",
        "badge":  ""
    },
    {
        "id":  15,
        "code":  "LN-015",
        "name":  "6 Slot-Camera Battery Case",
        "price":  16.16,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/Gemini_Generated_Image_of3lbpof3lbpof3l.png?v=1774249944",
        "cat":  "gear",
        "mat":  "PETG",
        "badge":  "BEST SELLER"
    },
    {
        "id":  16,
        "code":  "LN-016",
        "name":  "Rear Camera Lens Cap",
        "price":  5.13,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageDec20_2025_10_08_54PM.png?v=1766248813",
        "cat":  "gear",
        "mat":  "PETG",
        "badge":  "BEST SELLER"
    },
    {
        "id":  17,
        "code":  "LN-017",
        "name":  "Camera Body Cap",
        "price":  5.13,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageDec20_2025_10_56_42PM.png?v=1766251946",
        "cat":  "gear",
        "mat":  "PETG",
        "badge":  "BEST SELLER"
    },
    {
        "id":  18,
        "code":  "LN-018",
        "name":  "CF Express- Type A",
        "price":  8.81,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/IMG_9372_04d549d9-1ff4-4516-94ad-4eed191b0461.png?v=1768928203",
        "cat":  "gear",
        "mat":  "PETG",
        "badge":  ""
    },
    {
        "id":  19,
        "code":  "LN-019",
        "name":  "CF Express-Type A (4 Slot) + SD Card (8 Slot)",
        "price":  11.01,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/AC338DD6-2915-48A3-BD7A-4BDC07C8670B.png?v=1769445446",
        "cat":  "gear",
        "mat":  "PETG",
        "badge":  "BEST SELLER"
    },
    {
        "id":  20,
        "code":  "LN-020",
        "name":  "SD Card Case",
        "price":  11.01,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPT_Image_Jan_26_2026_11_37_25_PM.png?v=1769451141",
        "cat":  "gear",
        "mat":  "PETG",
        "badge":  ""
    },
    {
        "id":  21,
        "code":  "LN-021",
        "name":  "CF Express- Type B (8 Slot)",
        "price":  11.75,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPT_Image_Jan_26_2026_11_49_59_PM.png?v=1769451619",
        "cat":  "gear",
        "mat":  "PETG",
        "badge":  ""
    },
    {
        "id":  22,
        "code":  "LN-022",
        "name":  "CF Express Type A (6 Slot) + Type B (6 Slot)",
        "price":  11.75,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJan27_2026_12_00_59AM.png?v=1769453834",
        "cat":  "gear",
        "mat":  "PETG",
        "badge":  ""
    },
    {
        "id":  23,
        "code":  "LN-023",
        "name":  "CFexpress Type B- (2 Slot) + SD cards (8 Slot)",
        "price":  11.75,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageFeb2_2026_11_29_11AM.png?v=1770011972",
        "cat":  "gear",
        "mat":  "PETG",
        "badge":  ""
    },
    {
        "id":  24,
        "code":  "LN-024",
        "name":  "AAA Cell case",
        "price":  11.01,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageFeb11_2026_03_39_00PM.png?v=1770804668",
        "cat":  "gear",
        "mat":  "PETG",
        "badge":  ""
    },
    {
        "id":  25,
        "code":  "LN-025",
        "name":  "AA Cell case",
        "price":  11.75,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageFeb11_2026_03_44_13PM.png?v=1770805685",
        "cat":  "gear",
        "mat":  "PETG",
        "badge":  ""
    },
    {
        "id":  26,
        "code":  "LN-026",
        "name":  "Hard Drive \u0026 SSD Organizer",
        "price":  10.28,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageFeb28_2026_04_54_55PM.png?v=1772278449",
        "cat":  "gear",
        "mat":  "PETG",
        "badge":  ""
    },
    {
        "id":  27,
        "code":  "LN-027",
        "name":  "SD Card Case 24 Slot",
        "price":  23.51,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/WhatsAppImage2026-03-07at6.46.46PM.jpg?v=1772889582",
        "cat":  "gear",
        "mat":  "PETG",
        "badge":  "BEST SELLER"
    },
    {
        "id":  28,
        "code":  "LN-028",
        "name":  "CF Express Type B ( 4 Slot) + SD Card (6 Slot)",
        "price":  11.75,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageMar7_2026_10_34_04PM.png?v=1772903063",
        "cat":  "gear",
        "mat":  "PETG",
        "badge":  ""
    },
    {
        "id":  29,
        "code":  "LN-029",
        "name":  "Customised Name Tag",
        "price":  4.40,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageMar13_2026_06_19_15PM.png?v=1773406357",
        "cat":  "accessories",
        "mat":  "PLA+",
        "badge":  "BEST SELLER"
    },
    {
        "id":  30,
        "code":  "LN-030",
        "name":  "2 Slot-Camera Battery Case",
        "price":  11.01,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPT_Image_Jan_11_2026_07_48_26_PM.png?v=1774250036",
        "cat":  "gear",
        "mat":  "PETG",
        "badge":  "BEST SELLER"
    },
    {
        "id":  31,
        "code":  "LN-031",
        "name":  "4 Slot-Camera Battery Case",
        "price":  11.75,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/IMG_1951.png?v=1783919263",
        "cat":  "gear",
        "mat":  "PETG",
        "badge":  "BEST SELLER"
    },
    {
        "id":  32,
        "code":  "LN-032",
        "name":  "Godox V1 Flash- Battery Case- 2 Battery Slot+Char...",
        "price":  13.22,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageApr2_2026_11_07_13PM.png?v=1775153673",
        "cat":  "gear",
        "mat":  "PETG",
        "badge":  ""
    },
    {
        "id":  33,
        "code":  "LN-033",
        "name":  "2 Slot-Camera Battery + 5 SD Slots",
        "price":  11.75,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/IMG-5344.png?v=1777050922",
        "cat":  "gear",
        "mat":  "PETG",
        "badge":  ""
    },
    {
        "id":  34,
        "code":  "LN-034",
        "name":  "3 Slot-Camera Battery + 3 SD + 2 Type A Slots",
        "price":  13.22,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/IMG-5340.png?v=1777050978",
        "cat":  "gear",
        "mat":  "PETG",
        "badge":  ""
    },
    {
        "id":  35,
        "code":  "LN-035",
        "name":  "3 Slot-Camera Battery + 4 SD Slots",
        "price":  13.22,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/IMG-5342.png?v=1777051407",
        "cat":  "gear",
        "mat":  "PETG",
        "badge":  ""
    },
    {
        "id":  36,
        "code":  "LN-036",
        "name":  "Battery Case PRO- 4 Slot Battery + 1 Charger Slot",
        "price":  22.04,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/22DADD8B-5077-4641-83CF-7A2B06FCD927.png?v=1777295456",
        "cat":  "gear",
        "mat":  "PETG",
        "badge":  ""
    },
    {
        "id":  37,
        "code":  "LN-037",
        "name":  "Build Your Dream Memory Card Case",
        "price":  7.34,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/Asset_4-100.jpg?v=1779022601",
        "cat":  "gear",
        "mat":  "PETG",
        "badge":  ""
    },
    {
        "id":  38,
        "code":  "LN-038",
        "name":  "Pen Drive Case",
        "price":  3.51,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/IMG_1166.png?v=1779559140",
        "cat":  "accessories",
        "mat":  "PLA+",
        "badge":  ""
    },
    {
        "id":  39,
        "code":  "LN-039",
        "name":  "Set of 5 Hot Shoe Cover",
        "price":  4.40,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/IMG-1232.png?v=1779741311",
        "cat":  "gear",
        "mat":  "PETG",
        "badge":  "SET OF 5"
    },
    {
        "id":  40,
        "code":  "LN-040",
        "name":  "Personalised Wall Posters",
        "price":  1.01,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul6_2026_06_20_33PM.png?v=1783342256",
        "cat":  "cards-frames",
        "mat":  "PVC / MDF",
        "badge":  ""
    },
    {
        "id":  41,
        "code":  "LN-041",
        "name":  "2 Slot Pocket SD Card Case",
        "price":  2.65,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/IMG_7523.png?v=1782810969",
        "cat":  "gear",
        "mat":  "PETG",
        "badge":  ""
    },
    {
        "id":  42,
        "code":  "LN-042",
        "name":  "Personalised Photo Frames",
        "price":  2.19,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul6_2026_07_26_46PM.png?v=1783346226",
        "cat":  "cards-frames",
        "mat":  "PVC / MDF",
        "badge":  ""
    },
    {
        "id":  43,
        "code":  "LN-043",
        "name":  "Personalised Premium PVC Wallet Card",
        "price":  2.19,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/IMG_1856.png?v=1783415586",
        "cat":  "cards-frames",
        "mat":  "PVC / MDF",
        "badge":  ""
    },
    {
        "id":  44,
        "code":  "LN-044",
        "name":  "Chill Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/AF73A7FA-5A11-497E-ACF1-202F38C42E46_2ae299c0-1727-4888-82d3-e66001cc8b03.jpg?v=1783752221",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  45,
        "code":  "LN-045",
        "name":  "Serial Chiller Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_10_44_28AM.png?v=1783752268",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  46,
        "code":  "LN-046",
        "name":  "What The Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_10_52_14AM_d35aecb1-b4ac-47e8-b20d-4951a9a61f89.png?v=1783753006",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  47,
        "code":  "LN-047",
        "name":  "Hello Cow Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPT_Image_Jul_11_2026_11_02_31_AM_e6960ed5-572d-459b-b2ac-00349fae8410.png?v=1783752166",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  48,
        "code":  "LN-048",
        "name":  "More Coffee Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_12_49_54PM.png?v=1783754446",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  49,
        "code":  "LN-049",
        "name":  "Black Cat Drinking Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_12_52_49PM.png?v=1783754594",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  50,
        "code":  "LN-050",
        "name":  "More Espresso Less Depresso Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_12_59_29PM.png?v=1783754994",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  51,
        "code":  "LN-051",
        "name":  "Good Vibes Only Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_01_02_54PM.png?v=1783755186",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  52,
        "code":  "LN-052",
        "name":  "Girl You Got This Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_01_06_12PM.png?v=1783755401",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  53,
        "code":  "LN-053",
        "name":  "Good Vibes Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_01_09_32PM.png?v=1783755584",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  54,
        "code":  "LN-054",
        "name":  "Good Vibes Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPT_Image_Jul_11_2026_01_14_19_PM.png?v=1783755873",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  55,
        "code":  "LN-055",
        "name":  "Cool Dog Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_01_17_25PM.png?v=1783756060",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  56,
        "code":  "LN-056",
        "name":  "Peace Bro Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_01_20_01PM.png?v=1783756219",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  57,
        "code":  "LN-057",
        "name":  "Good Vibes Only Evil Eye Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_01_28_20PM.png?v=1783756828",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  58,
        "code":  "LN-058",
        "name":  "Good Things Are Coming Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_01_33_34PM.png?v=1783757039",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  59,
        "code":  "LN-059",
        "name":  "But First Coffee Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_01_36_51PM.png?v=1783757233",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  60,
        "code":  "LN-060",
        "name":  "Energy = Milk × Coffee² (E=MC²) Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_01_49_30PM.png?v=1783757992",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  61,
        "code":  "LN-061",
        "name":  "In Case of Monday Morning, Break Glass Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_01_55_12PM.png?v=1783758326",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  62,
        "code":  "LN-062",
        "name":  "Mr. Bean Car Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_02_07_52PM.png?v=1783759091",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  63,
        "code":  "LN-063",
        "name":  "Need Coffee Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_01_58_47PM_6b96778b-704d-4ccb-90d8-71561a38e199.png?v=1783759149",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  64,
        "code":  "LN-064",
        "name":  "Mercedes Illustration Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_02_15_15PM.png?v=1783759531",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  65,
        "code":  "LN-065",
        "name":  "BMW M4 Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_02_21_25PM.png?v=1783759897",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  66,
        "code":  "LN-066",
        "name":  "Dodge SRT Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_02_24_29PM.png?v=1783760085",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  67,
        "code":  "LN-067",
        "name":  "Porsche GT3 RS Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPT_Image_Jul_11_2026_02_31_16_PM.png?v=1783760494",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  68,
        "code":  "LN-068",
        "name":  "BMW M4 Competition Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_02_38_46PM.png?v=1783760961",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  69,
        "code":  "LN-069",
        "name":  "Mercedes-AMG Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_02_41_32PM.png?v=1783761108",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  70,
        "code":  "LN-070",
        "name":  "Red Mercedes-AMG Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPT_Image_Jul_11_2026_02_46_05_PM.png?v=1783761383",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  71,
        "code":  "LN-071",
        "name":  "Yellow Porsche Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_02_49_52PM.png?v=1783761611",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  72,
        "code":  "LN-072",
        "name":  "Nissan Sports Car Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_02_53_07PM.png?v=1783761814",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  73,
        "code":  "LN-073",
        "name":  "Range Rover Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPT_Image_Jul_11_2026_02_58_23_PM.png?v=1783762128",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  74,
        "code":  "LN-074",
        "name":  "Lamborghini Urus Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_03_09_43PM.png?v=1783762802",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  75,
        "code":  "LN-075",
        "name":  "Wander More Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_04_29_50PM.png?v=1783767617",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  76,
        "code":  "LN-076",
        "name":  "Formula 1 Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_04_39_13PM.png?v=1783768673",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  77,
        "code":  "LN-077",
        "name":  "Adventure Traveller Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul11_2026_04_51_07PM.png?v=1783768882",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  78,
        "code":  "LN-078",
        "name":  "McLaren Formula 1 Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul13_2026_05_56_33PM.png?v=1783945625",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  79,
        "code":  "LN-079",
        "name":  "If You Started It, Finish It Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul13_2026_06_00_16PM_ae13f89f-2756-49d8-b27d-c4a10e5d46be.png?v=1783945904",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  80,
        "code":  "LN-080",
        "name":  "Just One More Level Wall Plank",
        "price":  1.90,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul13_2026_06_14_07PM.png?v=1783946683",
        "cat":  "wall-art",
        "mat":  "MDF",
        "badge":  ""
    },
    {
        "id":  81,
        "code":  "LN-081",
        "name":  "Dictionary Style- Personalised Premium PVC Wallet...",
        "price":  2.19,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul22_2026_09_55_37AM.png?v=1784694404",
        "cat":  "cards-frames",
        "mat":  "PVC / MDF",
        "badge":  ""
    },
    {
        "id":  82,
        "code":  "LN-082",
        "name":  "Special Date- Personalised Premium PVC Wallet Card",
        "price":  2.19,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPT_Image_Jul_21_2026_05_19_46_PM.png?v=1784636299",
        "cat":  "cards-frames",
        "mat":  "PVC / MDF",
        "badge":  ""
    },
    {
        "id":  83,
        "code":  "LN-083",
        "name":  "Spotify Player- Personalised Premium PVC Wallet Card",
        "price":  2.19,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul22_2026_09_42_20AM.png?v=1784693566",
        "cat":  "cards-frames",
        "mat":  "PVC / MDF",
        "badge":  ""
    },
    {
        "id":  84,
        "code":  "LN-084",
        "name":  "Dictionary Rakhi Personalised Premium PVC Wallet...",
        "price":  2.19,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPT_Image_Jul_21_2026_05_09_57_PM.png?v=1784634016",
        "cat":  "cards-frames",
        "mat":  "PVC / MDF",
        "badge":  ""
    },
    {
        "id":  85,
        "code":  "LN-085",
        "name":  "Love Bank- Personalised Premium PVC Wallet Card",
        "price":  2.19,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul22_2026_10_54_55AM.png?v=1784697956",
        "cat":  "cards-frames",
        "mat":  "PVC / MDF",
        "badge":  ""
    },
    {
        "id":  86,
        "code":  "LN-086",
        "name":  "Love Bank- Personalised Premium PVC Wallet Card",
        "price":  2.19,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/Gemini_Generated_Image_j1bupoj1bupoj1bu.png?v=1784702663",
        "cat":  "cards-frames",
        "mat":  "PVC / MDF",
        "badge":  ""
    },
    {
        "id":  87,
        "code":  "LN-087",
        "name":  "Google Search- Personalised Photo Frame",
        "price":  7.34,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/GoogleFrame.jpg?v=1784786550",
        "cat":  "cards-frames",
        "mat":  "PVC / MDF",
        "badge":  ""
    },
    {
        "id":  88,
        "code":  "LN-088",
        "name":  "Special Date- Personalised Photo Frame",
        "price":  7.34,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/SpecialDate_f025a198-0714-4787-b236-b5a3047fe196.jpg?v=1784794133",
        "cat":  "cards-frames",
        "mat":  "PVC / MDF",
        "badge":  ""
    },
    {
        "id":  89,
        "code":  "LN-089",
        "name":  "Birthday Aesthetic- Personalised Photo Frame",
        "price":  7.34,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/birthday.jpg?v=1784780424",
        "cat":  "cards-frames",
        "mat":  "PVC / MDF",
        "badge":  ""
    },
    {
        "id":  90,
        "code":  "LN-090",
        "name":  "Spotify Player- Personalised Photo Frame",
        "price":  7.34,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/Spotify.jpg?v=1784779595",
        "cat":  "cards-frames",
        "mat":  "PVC / MDF",
        "badge":  ""
    },
    {
        "id":  91,
        "code":  "LN-091",
        "name":  "Gingham Polaroid Photo- Personalised Photo Frame",
        "price":  7.34,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/ChatGPTImageJul22_2026_08_14_48PM.png?v=1784731917",
        "cat":  "cards-frames",
        "mat":  "PVC / MDF",
        "badge":  ""
    },
    {
        "id":  92,
        "code":  "LN-092",
        "name":  "Calendar Special Date- Personalised Photo Frame",
        "price":  7.34,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/Calander2.jpg?v=1784823087",
        "cat":  "cards-frames",
        "mat":  "PVC / MDF",
        "badge":  ""
    },
    {
        "id":  93,
        "code":  "LN-093",
        "name":  "Classic Playing Card- Personalised Photo Frame",
        "price":  7.34,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/PlayingCard.jpg?v=1784814271",
        "cat":  "cards-frames",
        "mat":  "PVC / MDF",
        "badge":  ""
    },
    {
        "id":  94,
        "code":  "LN-094",
        "name":  "Cute Playing Card- Personalised Photo Frame",
        "price":  7.34,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/CardNew.jpg?v=1784815659",
        "cat":  "cards-frames",
        "mat":  "PVC / MDF",
        "badge":  ""
    },
    {
        "id":  95,
        "code":  "LN-095",
        "name":  "Friends- Personalised Photo Frame",
        "price":  7.34,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/FriendsFrame.jpg?v=1784822021",
        "cat":  "cards-frames",
        "mat":  "PVC / MDF",
        "badge":  ""
    },
    {
        "id":  96,
        "code":  "LN-096",
        "name":  "Netflix Style- Personalised Photo Frame",
        "price":  7.34,
        "img":  "https://cdn.shopify.com/s/files/1/0692/8377/4624/files/Netflix2.jpg?v=1784813479",
        "cat":  "cards-frames",
        "mat":  "PVC / MDF",
        "badge":  ""
    }
];
