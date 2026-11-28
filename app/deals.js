// deals.js — the deal data for DealSleuth v4.
// Every price below was checked live on 28 Nov 2026 (14:30 UTC)
// at the store itself or in a deals roundup that names the store. Nothing here is
// invented: each deal carries its store link, sale and usual prices, the
// source that showed them, and an honest note. Discounts, dollars saved,
// verdicts and scores are computed from the two prices in rate.js — never
// typed per deal. Prices are USD.
//
// Row format: [product, store, category, sale, usual, url, source, note, flags]
// flags: A = all-time low (the source says so), E = ends today (28 Nov).
// Sources are short tags; the full source list is in index.html.
//
// What changed since v3 (28 Nov morning): MacBook Air M5 13" 512GB at Amazon
// ROSE to $1,049 (Best Buy still $999); MacBook Air M5 13" 1TB is $1,299 not
// $1,199; MacBook Pro M6 is $1,779 not $1,749; Watch Ultra 4 is $699 not
// $649; iPad Pro M5 11" stays $1,099 (a $899 figure elsewhere is another
// model). Dropped: Roborock F25 XT and Lenovo Legion 5i (could not verify).
// Added: AirPods 4, AirPods 4 ANC, Roborock Qrevo 2 Pro, iMac M6, Samsung
// 9100 PRO at Amazon, Hisense H5R1, Beats Solo 4, Kindle Paperwhite,
// Switch 2 bundle at Best Buy, iPad Pro M5 13" 512GB.
// Parent re-check 28 Nov ~14:45 UTC (live store pages): HyperX OMEN 16" is
// $1,399.99 not $1,450 (was $2,299.99), OMEN RTX 5070 is $1,449.98 not
// $1,299 — both corrected to the live prices; Echo Time moved to Best Buy,
// where the $99.99 price actually lives (Amazon has it at $149.99).

export const CHECKED_LABEL = '28 Nov 2026, 14:30 UTC';

export const DEALS = [
  // ---------------- Amazon ----------------
  ["Apple AirPods Pro 3", "Amazon", "Audio", 149, 249, "https://www.amazon.com/s?k=Apple+AirPods+Pro+3", "9to5Toys", "Lowest price yet — $100 off, live again on Day 6.", "A"],
  ["Apple AirPods 4", "Amazon", "Audio", 79.99, 169.99, "https://www.amazon.com/s?k=Apple+AirPods+4", "Verge", "Best price to date at Amazon, Walmart and Target.", ""],
  ["Apple AirPods 4 with ANC", "Amazon", "Audio", 99.99, 179.99, "https://www.amazon.com/s?k=Apple+AirPods+4+ANC", "Verge", "New all-time low on the noise-cancelling version.", "A"],
  ["Apple AirTag (2nd generation)", "Amazon", "Wearables", 18, 29, "https://www.amazon.com/s?k=Apple+AirTag+2", "9to5Mac", "Lowest price ever, per 9to5Mac.", "A"],
  ["Apple Pencil (USB-C)", "Amazon", "Computing", 49, 79, "https://www.amazon.com/s?k=Apple+Pencil+USB-C", "9to5Mac", "Best price of the year on the cheapest Pencil.", ""],
  ["Samsung Galaxy S26 Ultra 256GB", "Amazon", "Phones", 949.99, 1399.99, "https://www.amazon.com/s?k=Samsung+Galaxy+S26+Ultra+256GB", "9to5Toys", "$450 off the flagship phone.", ""],
  ["Samsung Galaxy S26 Ultra 512GB", "Amazon", "Phones", 1150, 1600, "https://www.amazon.com/s?k=Samsung+Galaxy+S26+Ultra+512GB", "9to5Toys", "$450 off the 512GB model.", ""],
  ["Samsung Galaxy S26 256GB", "Amazon", "Phones", 750, 1000, "https://www.amazon.com/s?k=Samsung+Galaxy+S26+256GB", "9to5Toys", "$250 off.", ""],
  ["Samsung Galaxy S26+ 256GB", "Amazon", "Phones", 850, 1200, "https://www.amazon.com/s?k=Samsung+Galaxy+S26+Plus+256GB", "9to5Toys", "$350 off.", ""],
  ["Samsung Galaxy Z Fold 8 256GB", "Amazon", "Phones", 1500, 1900, "https://www.amazon.com/s?k=Samsung+Galaxy+Z+Fold+8+256GB", "9to5Toys", "Amazon all-time low, $400 off the foldable.", "A"],
  ["Samsung Galaxy Tab S11 128GB", "Amazon", "Computing", 700, 1000, "https://www.amazon.com/s?k=Samsung+Galaxy+Tab+S11+128GB", "9to5Toys", "$300 off the tablet.", ""],
  ["Samsung Galaxy S26 FE 128GB", "Amazon", "Phones", 500, 700, "https://www.amazon.com/s?k=Samsung+Galaxy+S26+FE+128GB", "9to5Toys", "$200 off the FE.", ""],
  ["Beats 360 wireless headphones", "Amazon", "Audio", 249, 349, "https://www.amazon.com/s?k=Beats+360+headphones", "9to5Toys", "All-time low, $100 off.", "A"],
  ["Apple Watch Series 12 (42mm)", "Amazon", "Wearables", 299, 399, "https://www.amazon.com/s?k=Apple+Watch+Series+12+42mm", "9to5Mac", "All-time low — $100 off across the Series 12 line.", "A"],
  ["Apple Watch Series 12 (46mm)", "Amazon", "Wearables", 349, 449, "https://www.amazon.com/s?k=Apple+Watch+Series+12+46mm", "9to5Mac", "All-time low, $100 off.", "A"],
  ["Apple Watch SE 3 (40mm)", "Amazon", "Wearables", 179, 249, "https://www.amazon.com/s?k=Apple+Watch+SE+3+40mm", "9to5Mac", "$70 off the new SE 3.", ""],
  ["Apple Watch Ultra 4", "Amazon", "Wearables", 699, 799, "https://www.amazon.com/s?k=Apple+Watch+Ultra+4", "9to5Mac", "Back to all-time low pricing, $100 off.", "A"],
  ["Apple AirPods Max 2", "Amazon", "Audio", 419, 549, "https://www.amazon.com/s?k=Apple+AirPods+Max+2", "9to5Toys", "$130 off the newest Max.", ""],
  ["Apple MacBook Air M5 13-inch (16GB / 512GB)", "Amazon", "Computing", 1049, 1299, "https://www.amazon.com/s?k=Apple+MacBook+Air+M5+13-inch+512GB", "9to5Mac", "Was $999 yesterday — up $60. Best Buy still has it at $999.", ""],
  ["Apple MacBook Air M5 13-inch (16GB / 1TB)", "Amazon", "Computing", 1299, 1599, "https://www.amazon.com/s?k=Apple+MacBook+Air+M5+13-inch+1TB", "9to5Mac", "$300 off the 1TB config.", ""],
  ["Apple MacBook Air M5 15-inch (16GB / 512GB)", "Amazon", "Computing", 1199, 1499, "https://www.amazon.com/s?k=Apple+MacBook+Air+M5+15-inch+512GB", "9to5Mac", "$300 off, best in nearly 6 months.", ""],
  ["Apple MacBook Neo 256GB", "Amazon", "Computing", 599.99, 699.99, "https://www.amazon.com/s?k=Apple+MacBook+Neo+256GB", "TradingView", "$100 off; Target has it at $649.99.", ""],
  ["Apple Mac mini M6 (16GB / 256GB)", "Amazon", "Computing", 779, 899, "https://www.amazon.com/s?k=Apple+Mac+mini+M6+256GB", "9to5Toys", "$120 off the new mini.", ""],
  ["Apple Mac mini M6 (16GB / 512GB)", "Amazon", "Computing", 949, 1099, "https://www.amazon.com/s?k=Apple+Mac+mini+M6+512GB", "9to5Toys", "$150 off.", ""],
  ["Apple MacBook Pro M6 14-inch (16GB / 1TB)", "Amazon", "Computing", 1779, 1999, "https://www.amazon.com/s?k=Apple+MacBook+Pro+M6+14-inch+1TB", "9to5Mac", "New all-time low, $220 off with the on-page coupon.", "A"],
  ["Apple iPad mini A20 Pro 128GB (2026)", "Amazon", "Computing", 599, 699, "https://www.amazon.com/s?k=Apple+iPad+mini+A20+Pro+128GB", "9to5Mac", "All-time low on the new OLED mini.", "A"],
  ["Apple iPad Pro M5 11-inch (256GB)", "Amazon", "Computing", 1099, 1199, "https://www.amazon.com/dp/B0FWCXJVHN", "9to5Mac", "$100 off the new 11-inch Pro.", ""],
  ["Apple iPad Pro M5 13-inch (512GB)", "Amazon", "Computing", 1349, 1699, "https://www.amazon.com/s?k=Apple+iPad+Pro+M5+13-inch+512GB", "9to5Mac", "$350 off, one of the lowest ever.", ""],
  ["Apple iMac M6 24-inch (10-core, 16GB / 256GB)", "Amazon", "Computing", 1425, 1499, "https://www.amazon.com/s?k=Apple+iMac+M6+24-inch", "9to5Mac", "All-time low on the new iMac, $74 off.", "A"],
  ["Apple Studio Display (standard glass)", "Amazon", "Computing", 1399, 1599, "https://www.amazon.com/s?k=Apple+Studio+Display", "9to5Toys", "$200 off Apple's 5K display.", ""],
  ["Google Pixel 11 Pro XL", "Amazon", "Phones", 899.99, 1299, "https://www.amazon.com/s?k=Google+Pixel+11+Pro+XL", "WIRED", "$400 off the top Pixel.", ""],
  ["Google Pixel 11 Pro", "Amazon", "Phones", 749.99, 1099, "https://www.amazon.com/s?k=Google+Pixel+11+Pro", "9to5Toys", "$349 off.", ""],
  ["Google Pixel 11", "Amazon", "Phones", 692, 899, "https://www.amazon.com/s?k=Google+Pixel+11", "9to5Toys", "$207 off.", ""],
  ["Google Pixel Watch 5 (41mm, Wi-Fi)", "Amazon", "Wearables", 285, 400, "https://www.amazon.com/s?k=Google+Pixel+Watch+5+41mm", "9to5Google", "$115 off.", ""],
  ["Google Pixel Buds Pro 3", "Amazon", "Audio", 167, 229, "https://www.amazon.com/s?k=Google+Pixel+Buds+Pro+3", "9to5Toys", "$62 off.", ""],
  ["Samsung Galaxy Buds 4 Pro", "Amazon", "Audio", 169.99, 249.99, "https://www.amazon.com/dp/B0G1PJLWLZ", "Verge", "Lowest yet, $80 off the new Buds.", "A"],
  ["Amazon Fire TV Stick 4K", "Amazon", "Home", 19.99, 59.99, "https://www.amazon.com/s?k=Amazon+Fire+TV+Stick+4K", "Shortcut", "$40 off — the cheapest way to stream 4K.", ""],
  ["Amazon Echo Studio", "Amazon", "Home", 159.99, 219.99, "https://www.amazon.com/s?k=Amazon+Echo+Studio", "Shortcut", "$60 off the big Echo speaker.", ""],
  ["Amazon Echo Time", "Best Buy", "Home", 99.99, 199.99, "https://www.bestbuy.com/site/searchpage.jsp?st=Amazon+Echo+Time", "Shortcut", "Best Buy Black Friday price — half off the $199.99 list.", ""],
  ["PlayStation DualSense Edge controller", "Amazon", "Gaming", 169, 199.99, "https://www.amazon.com/s?k=PlayStation+DualSense+Edge+controller", "Shortcut", "$31 off the pro controller.", ""],
  ["Instant Pot Duo 6 Qt 7-in-1 pressure cooker", "Amazon", "Home", 49, 99, "https://www.amazon.com/s?k=Instant+Pot+Duo+6+Qt", "9to5Toys", "Half price on the 7-in-1 cooker.", ""],
  ["iRobot Roomba 105 robot vacuum", "Amazon", "Home", 149.99, 299.99, "https://www.amazon.com/s?k=iRobot+Roomba+105+vacuum", "9to5Toys", "Half price on the robot vacuum.", ""],
  ["iRobot Roomba Plus 415 Combo + AutoWash Dock", "Amazon", "Home", 379.99, 599.99, "https://www.amazon.com/s?k=iRobot+Roomba+Plus+415+Combo", "9to5Toys", "$220 off the combo with AutoWash dock.", ""],
  ["Roborock Qrevo S Pro robot cleaner", "Amazon", "Home", 379.99, 699.99, "https://www.amazon.com/s?k=Roborock+Qrevo+S+Pro", "Roborock", "Lowest in 90 days, per Amazon — $320 off.", ""],
  ["Roborock Qrevo 2 Pro robot vacuum and mop", "Amazon", "Home", 449.99, 799.99, "https://www.amazon.com/s?k=Roborock+Qrevo+2+Pro", "MakeUseOf", "44% off — never been cheaper, per MakeUseOf.", ""],
  ["Sony WH-1000XM6 headphones", "Amazon", "Audio", 348, 459, "https://www.amazon.com/s?k=Sony+WH-1000XM6+headphones", "Verge", "$111 off the newest flagship ANC.", ""],
  ["Bose QuietComfort wireless headphones", "Amazon", "Audio", 167, 329, "https://www.amazon.com/s?k=Bose+QuietComfort+wireless+headphones", "9to5Toys", "$162 off.", ""],
  ["Sonos Ace wireless headphones", "Amazon", "Audio", 229, 349, "https://www.amazon.com/s?k=Sonos+Ace+wireless+headphones", "Shortcut", "$120 off.", ""],
  ["Baseus Qi2 10,000mAh MagSafe power bank", "Amazon", "Computing", 20, 50, "https://www.amazon.com/s?k=Baseus+Qi2+10000mAh+MagSafe+power+bank", "9to5Toys", "60% off the MagSafe bank.", ""],
  ["Samsung 9100 PRO 2TB PCIe 5.0 SSD", "Amazon", "Computing", 349.99, 679.99, "https://www.amazon.com/s?k=Samsung+9100+PRO+2TB+SSD", "TradingView", "$330 off the fast PCIe 5.0 drive.", ""],

  // ---------------- Best Buy (doorbusters end tonight, 28 Nov) ----------------
  ["Yale Assure Lock 2 smart deadbolt", "Best Buy", "Home", 174.99, 299.99, "https://www.bestbuy.com/site/searchpage.jsp?st=Yale+Assure+Lock+2", "9to5Toys", "$125 off the smart deadbolt.", ""],
  ["Marshall Stanmore III Bluetooth speaker", "Best Buy", "Audio", 249.99, 399.99, "https://www.bestbuy.com/site/searchpage.jsp?st=Marshall+Stanmore+III", "9to5Toys", "$150 off the home speaker.", ""],
  ["Marshall Acton III Bluetooth speaker", "Best Buy", "Audio", 250, 300, "https://www.bestbuy.com/site/searchpage.jsp?st=Marshall+Acton+III", "9to5Toys", "$50 off.", ""],
  ["TCL 65\" S4CF 4K Fire TV (2026)", "Best Buy", "TVs", 229.99, 469.99, "https://www.bestbuy.com/site/-/6687112.p?skuId=6687112", "Shortcut", "Doorbuster — $240 off, ends tonight.", "E"],
  ["Sony WH-1000XM5 headphones", "Best Buy", "Audio", 169.99, 398, "https://www.bestbuy.com/product/sony-wh-1000xm5-wireless-noise-cancelling-over-the-ear-headphones-black/J7XSRH5CXG", "DealNews", "All-time low doorbuster, $228 off, ends tonight.", "AE"],
  ["HP OmniBook 5 14\" 2K OLED touchscreen laptop", "Best Buy", "Computing", 449.99, 799.99, "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14+OLED", "TradingView", "$350 off the OLED laptop, ends tonight.", "E"],
  ["Samsung Galaxy S26 FE 128GB (Unlocked)", "Best Buy", "Phones", 499.99, 699.99, "https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+Galaxy+S26+FE+128GB", "9to5Toys", "$200 off unlocked.", ""],
  ["Google Home Speaker", "Best Buy", "Home", 79.99, 99.99, "https://www.bestbuy.com/site/searchpage.jsp?st=Google+Home+Speaker", "9to5Toys", "All-time low, $20 off.", "A"],
  ["Hisense 98\" QD5 4K QLED TV (2026)", "Best Buy", "TVs", 799.99, 2499.99, "https://www.bestbuy.com/product/hisense-98-class-qd5-hi-qled-series-4k-uhd-smart-fire-tv-2026/J3Z9Z42FS4/sku/6685580", "Slickdeals", "Doorbuster — $1,700 off the 98-inch QLED, ends tonight.", "E"],
  ["LG 65\" C6 OLED evo 4K TV", "Best Buy", "TVs", 1399.99, 2699.99, "https://www.bestbuy.com/site/searchpage.jsp?st=LG+C6+OLED+65", "Shortcut", "$1,300 off the OLED evo.", ""],
  ["Apple iPhone Air 256GB", "Best Buy", "Phones", 799, 1099, "https://www.bestbuy.com/site/searchpage.jsp?st=iPhone+Air+256GB", "Shortcut", "$300 off.", ""],
  ["TCL 55\" QM8CG SQD-Mini LED 4K TV (2026)", "Best Buy", "TVs", 599.99, 2000, "https://www.bestbuy.com/product/tcl-55-class-qm8cg-series-4k-uhd-hdr-sqd-mini-led-smart-tv-with-google-tv-2026/J36QYTQW9K/sku/6687116", "Slickdeals", "Doorbuster — $1,400 off list, ends tonight.", "E"],
  ["Insignia 55\" QF Series QLED 4K Fire TV", "Best Buy", "TVs", 169.99, 399.99, "https://www.bestbuy.com/site/searchpage.jsp?st=Insignia+55+QF+QLED", "9to5Toys", "$230 off the Fire TV.", ""],
  ["Apple AirPods Pro 3", "Best Buy", "Audio", 149.99, 249.99, "https://www.bestbuy.com/site/searchpage.jsp?st=AirPods+Pro+3", "9to5Toys", "All-time low — a touch above Amazon's $149.", "A"],
  ["HyperX OMEN 16\" 165Hz 2.5K OLED gaming laptop (RTX 5060, 1TB)", "Best Buy", "Computing", 1399.99, 2299.99, "https://www.bestbuy.com/product/hyperx-hp-omen-16-165hz-2-5k-oled-gaming-laptop-amd-ryzen-9-8940hx-2025-16gb-memory-geforce-rtx-5060-1tb-storage-shadow-black/JJGWKSG2SQ", "Best Buy", "$900 off the 16-inch OLED gaming laptop, ends tonight.", "E"],
  ["ASUS V16 gaming laptop", "Best Buy", "Computing", 700, 1250, "https://www.bestbuy.com/site/searchpage.jsp?st=ASUS+V16+gaming+laptop", "9to5Toys", "$550 off, ends tonight.", "E"],
  ["Dell Intel Core i7 2K touchscreen laptop (16GB / 512GB)", "Best Buy", "Computing", 599.99, 1000, "https://www.bestbuy.com/site/searchpage.jsp?st=Dell+Core+i7+2K+touchscreen+laptop", "9to5Toys", "$400 off, ends tonight.", "E"],
  ["Yale Google Home Smart Lock with Matter", "Best Buy", "Home", 160, 190, "https://www.bestbuy.com/site/searchpage.jsp?st=Yale+Google+Home+Smart+Lock+Matter", "9to5Toys", "$30 off the Matter lock.", ""],
  ["HP Googlebook 14\" 3K OLED touchscreen laptop", "Best Buy", "Computing", 999, 1299, "https://www.bestbuy.com/site/searchpage.jsp?st=HP+Googlebook+14+OLED", "9to5Toys", "$300 off the OLED laptop.", ""],
  ["Lenovo Googlebook 15.3\" 3K OLED touchscreen laptop", "Best Buy", "Computing", 999, 1099, "https://www.bestbuy.com/site/searchpage.jsp?st=Lenovo+Googlebook+15.3+OLED", "9to5Toys", "$100 off.", ""],
  ["Google Nest Learning Thermostat (4th gen)", "Best Buy", "Home", 220, 280, "https://www.bestbuy.com/site/searchpage.jsp?st=Google+Nest+Learning+Thermostat+4th+gen", "9to5Toys", "$60 off.", ""],
  ["Apple MacBook Air M5 13-inch (16GB / 512GB)", "Best Buy", "Computing", 999, 1299, "https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Air+M5+13-inch", "Shortcut", "$300 off — $50 under Amazon right now.", ""],

  // ---------------- Target (sale ends Sun 29 Nov) ----------------
  ["Apple AirPods Pro 3", "Target", "Audio", 149.99, 249.99, "https://www.target.com/s?searchTerm=AirPods+Pro+3", "Shortcut", "$100 off.", ""],
  ["Apple iPad (A16) 128GB", "Target", "Computing", 379.99, 449.99, "https://www.target.com/s?searchTerm=iPad+A16", "Shortcut", "$70 off.", ""],
  ["Apple MacBook Neo 256GB", "Target", "Computing", 649.99, 699.99, "https://www.target.com/s?searchTerm=MacBook+Neo", "Shortcut", "$50 off; Amazon has it at $599.99.", ""],
  ["Apple Watch Series 12 (42mm)", "Target", "Wearables", 299.99, 399.99, "https://www.target.com/s?searchTerm=Apple+Watch+Series+12", "Shortcut", "All-time low, $100 off.", "A"],
  ["PlayStation DualSense wireless controller", "Target", "Gaming", 54.99, 74.99, "https://www.target.com/s?searchTerm=PlayStation+DualSense+controller", "Shortcut", "$20 off; Walmart has it at $54.", ""],
  ["Beats Solo 4 on-ear headphones", "Target", "Audio", 79.99, 199.99, "https://www.target.com/s?searchTerm=Beats+Solo+4", "TradingView", "$120 off the on-ear.", ""],
  ["Amazon Kindle Paperwhite", "Target", "Computing", 129.99, 199.99, "https://www.target.com/s?searchTerm=Kindle+Paperwhite", "TradingView", "$70 off.", ""],

  // ---------------- Walmart (sale ends Sun 29 Nov) ----------------
  ["Beats Studio Pro over-ear headphones", "Walmart", "Audio", 99, 299, "https://www.walmart.com/search?q=Beats+Studio+Pro+headphones", "DealNews", "Best price ever, $200 off — ends Nov 29.", ""],
  ["Nintendo Switch 2 + Mario Kart World bundle", "Walmart", "Gaming", 499, 549.99, "https://www.walmart.com/search?q=Nintendo+Switch+2+Mario+Kart+World+bundle", "Shortcut", "$51 off the bundle, through Dec 5.", ""],
  ["Meta Quest 3S 128GB VR headset", "Walmart", "Gaming", 297, 349.99, "https://www.walmart.com/search?q=Meta+Quest+3S+128GB", "Shortcut", "$53 off the VR headset.", ""],
  ["PlayStation DualSense wireless controller", "Walmart", "Gaming", 54, 74.99, "https://www.walmart.com/search?q=PlayStation+DualSense+controller", "Shortcut", "$21 off.", ""],
  ["onn. 43\" 1080p smart TV", "Walmart", "TVs", 89, 178, "https://www.walmart.com/search?q=onn+43+inch+1080p+smart+TV", "Shortcut", "Half price on the budget smart TV.", ""],
  ["HyperX OMEN 15.3\" gaming laptop (RTX 5070, 1TB)", "Walmart", "Computing", 1449.98, 2389, "https://www.walmart.com/ip/HyperX-OMEN-15-3-WQXGA-180Hz-2-5K-IPS-Gaming-Laptop-AMD-Ryzen-9-8940HX-NVIDIA-GeForce-RTX-5070-16GB-1TB-SSD-Black-Windows-11/18183070833", "Walmart", "$939 off the RTX 5070 gaming laptop.", ""],
  ["MSI Crosshair gaming laptop (RTX 5060)", "Walmart", "Computing", 1199, 2099, "https://www.walmart.com/search?q=MSI+Crosshair+gaming+laptop+RTX+5060", "9to5Toys", "$900 off.", ""],
  ["Hisense 65\" H5R1 4K Roku TV", "Walmart", "TVs", 228, 398, "https://www.walmart.com/search?q=Hisense+65+H5R1+4K+Roku+TV", "TradingView", "$170 off the 65-inch Roku TV.", ""],

  // ---------------- Newegg ----------------
  ["Samsung 9100 PRO 2TB PCIe 5.0 SSD", "Newegg", "Computing", 400, 680, "https://www.newegg.com/p/pl?d=Samsung+9100+PRO+2TB", "9to5Toys", "$280 off the PCIe 5.0 SSD.", ""],
  ["MSI Vector 16 HX gaming laptop (RTX 5070 Ti)", "Newegg", "Computing", 1599, 1999, "https://www.newegg.com/p/pl?d=MSI+Vector+16+HX+RTX+5070+Ti", "9to5Toys", "$400 off.", ""],

  // ---------------- B&H ----------------
  ["Lenovo Legion 5a gaming laptop (Ryzen 7 250, 15.3\")", "B&H", "Computing", 1249.99, 1800, "https://www.bhphotovideo.com/c/search?Ntt=Lenovo+Legion+5a+Ryzen+7", "9to5Toys", "$550 off.", ""],

  // ---------------- Dell ----------------
  ["Alienware 16 Aurora gaming laptop (Core 7 240H)", "Dell", "Computing", 1099.99, 1800, "https://www.dell.com/en-us/search/Alienware%2016%20Aurora", "9to5Toys", "$700 off.", ""],

  // ---------------- Lenovo ----------------
  ["Lenovo ThinkBook 14x 14\" laptop", "Lenovo", "Computing", 699, 1119, "https://www.lenovo.com/us/en/search?query=ThinkBook%2014x", "9to5Toys", "$420 off.", ""],
  ["Lenovo Legion Pro 5i Gen 10 16\" gaming laptop", "Lenovo", "Computing", 1650, 2667, "https://www.lenovo.com/us/en/search?query=Legion%20Pro%205i%20Gen%2010", "9to5Toys", "$1,017 off.", ""],
  ["Lenovo Legion 27\" OLED QHD gaming monitor", "Lenovo", "Computing", 400, 630, "https://www.lenovo.com/us/en/search?query=Legion%2027%20OLED%20QHD%20monitor", "9to5Toys", "$230 off.", ""],
];

// Same product, compared across stores — the cheapest price wins.
// [product, usual, [[store, sale], ...], takeaway]
// Every price here is one of the deals above or a price a named roundup
// showed on 27–28 Nov 2026 (The Shortcut, 9to5Mac, 9to5Toys, The Verge).
export const COMPARE = [
  ["Apple AirPods Pro 3", 249, [["Amazon", 149], ["Walmart", 149], ["Best Buy", 149.99], ["Target", 149.99]], "Amazon and Walmart win — $0.99 under Best Buy and Target."],
  ["Beats Studio Pro", 299, [["Walmart", 99], ["Amazon", 139.95], ["Best Buy", 139.95]], "Walmart wins by $40.95 — the best price anyone has seen."],
  ["Apple MacBook Air M5 13\" (16GB / 512GB)", 1299, [["Best Buy", 999], ["Amazon", 1049]], "Best Buy wins by $50 — Amazon's price jumped $60 since yesterday."],
  ["Apple MacBook Neo 256GB", 699.99, [["Amazon", 599.99], ["Target", 649.99]], "Amazon wins by $50."],
  ["PlayStation DualSense controller", 74.99, [["Walmart", 54], ["Target", 54.99]], "Walmart wins by $0.99."],
];

// Sale windows, as the stores announced them (The Shortcut, 28 Nov 2026).
export const WINDOWS = [
  ["Best Buy", "Doorbusters end tonight, 28 Nov"],
  ["Walmart", "Ends Sun 29 Nov · Cyber Mon 30 Nov–2 Dec"],
  ["Target", "Ends Sun 29 Nov · Cyber Mon from 30 Nov"],
  ["Amazon", "Runs through Cyber Mon 30 Nov"],
];
