// LapMatch laptop catalogue: real models, read from the makers' own shops on the date below.
//
// One laptop per line, fields split by "|":
// brand | name | model | maker's code | price | cpu | gpu | ram GB | ssd GB | inch | kg | flags
// Leave kg empty when the maker doesn't list it. "Built-in graphics" means the maker doesn't name them. Flags:
//   A accurate colours listed (100% sRGB or better)   N weak colours listed   (neither: not listed)
//   U memory can be upgraded                          H low-resolution 1366x768 screen
//   M macOS   C ChromeOS or Googlebook                R Windows on Arm   L Linux

const PRICES_CHECKED = "23 to 30 December 2026";

const COUNTRIES = {
  IN: { name: "India", currency: "INR", locale: "en-IN", min: 30000, max: 360000, step: 5000, start: 60000 },
  US: { name: "United States", currency: "USD", locale: "en-US", min: 400, max: 5000, step: 50, start: 800 },
  GB: { name: "United Kingdom", currency: "GBP", locale: "en-GB", min: 400, max: 4500, step: 50, start: 800 },
  CA: { name: "Canada", currency: "CAD", locale: "en-CA", min: 400, max: 4000, step: 50, start: 1100 },
  AU: { name: "Australia", currency: "AUD", locale: "en-AU", min: 600, max: 5000, step: 100, start: 1300 },
  SG: { name: "Singapore", currency: "SGD", locale: "en-SG", min: 400, max: 9000, step: 100, start: 1300 },
  MY: { name: "Malaysia", currency: "MYR", locale: "ms-MY", min: 2000, max: 26000, step: 250, start: 4000 },
  DE: { name: "Germany", currency: "EUR", locale: "de-DE", min: 500, max: 5500, step: 50, start: 900 },
  FR: { name: "France", currency: "EUR", locale: "fr-FR", min: 500, max: 4500, step: 50, start: 900 },
  ES: { name: "Spain", currency: "EUR", locale: "es-ES", min: 500, max: 3500, step: 50, start: 900 },
  IT: { name: "Italy", currency: "EUR", locale: "it-IT", min: 500, max: 4000, step: 50, start: 900 },
  NL: { name: "Netherlands", currency: "EUR", locale: "nl-NL", min: 500, max: 3500, step: 50, start: 900 },
  PL: { name: "Poland", currency: "PLN", locale: "pl-PL", min: 3000, max: 16000, step: 250, start: 4500 },
  IE: { name: "Ireland", currency: "EUR", locale: "en-IE", min: 500, max: 5100, step: 50, start: 900 },
};

const CATALOGUE = {
  IN: `
Acer|Aspire 3|A311-45|UN.354SI.014|29999|Intel Celeron N4500|Intel UHD Graphics|8|128|11.6|1|
Acer|Aspire 3|A311-45|UN.354SI.00Q|32999|Intel Celeron N4500|Intel UHD Graphics|8|256|11.6|1|H
Acer|Aspire One 14|A114-45|UN.371SI.00A|35999|Intel Celeron N4500|Intel UHD Graphics|12|256|14|1.3|H
Acer|Aspire 3|A325-45|UN.36FSI.00N|35999|Intel Celeron N4500|Intel UHD Graphics|8|256|15.6|1.5|
Acer|Aspire One|A114-45|UN.371SI.00G|35999|Intel Celeron N4500|Intel UHD Graphics|8|256|14|1.3|
Acer|Aspire 3|A325-45|UN.36FSI.00S|35999|Intel Celeron N4500|Intel UHD Graphics|8|128|15.6|1.5|
Acer|Aspire 3|A325-45|UN.344SI.011|36999|Intel Celeron N4500|Intel UHD Graphics|12|256|15.6|1.5|H
Acer|Aspire 3|A325-45|UN.36FSI.007|38000|Intel Pentium Silver N6000|Built-in graphics|12|512|15.6|1.5|
Acer|Aspire 3|A325-39|UN.382SI.00E|39999|AMD Ryzen 3 3200U|AMD Radeon Vega Graphics|8|256|15.6|1.7|U
Acer|Aspire 15|AS15-39|UN.38BSI.008|39999|AMD Ryzen 3 3200U|AMD Radeon Vega Graphics|8|256|15.6|1.58|U
Acer|Aspire 14|AS14-39|UN.37ZSI.00K|39999|AMD Ryzen 3 3200U|AMD Radeon Vega Graphics|8|256|14|1.45|
Acer|Aspire 3|A311-45|UN.354SI.00P|39999|Intel Celeron N4500|Intel UHD Graphics|8|512|11.6|1|
Acer|Aspire 3|A325-42|UN.37GSI.001|41999|AMD Ryzen 3 5300U|AMD Radeon Graphics|8|256|15.6|1.79|N
Acer|Aspire 14|AS14-39|UN.37ZSI.007|44999|AMD Ryzen 5 3500U|AMD Radeon Vega Graphics|8|256|14|1.45|U
Acer|Aspire 15|AS15-39|UN.38BSI.007|44999|AMD Ryzen 3 3200U|AMD Radeon Vega Graphics|8|512|15.6|1.58|U
Acer|Aspire One 14|A114-43|UN.37HSI.002|44999|AMD Ryzen 5 40|AMD Radeon 610M|8|256|14|1.48|
Acer|Aspire 14|AS14-39|UN.37ZSI.006|44999|AMD Ryzen 3 3200U|AMD Radeon Vega Graphics|8|512|14|1.45|
Acer|Aspire Lite|AL15-42|UN.378SI.00E|46999|AMD Ryzen 3 7330U|AMD Radeon Graphics|8|256|15.6|1.65|
Acer|Aspire 3|A325-39|UN.382SI.00K|46999|AMD Ryzen 5 3500U|AMD Radeon Vega Graphics|8|256|15.6|1.78|
Acer|Aspire One 14|A114-43|UN.37HSI.004|47999|AMD Ryzen 5 40|AMD Radeon 610M|8|512|14|1.48|H
Acer|Aspire 14|AS14-39|UN.37ZSI.008|49999|AMD Ryzen 5 3500U|AMD Radeon Vega Graphics|8|512|14|1.45|U
Acer|Aspire 3|A325-42|UN.34QSI.00X|49999|AMD Ryzen 3 5400U|AMD Radeon Graphics|8|512|15.6|1.79|
Acer|Aspire 3|A325-39|UN.382SI.00D|49999|AMD Ryzen 5 3500U|AMD Radeon Vega Graphics|8|512|15.6|1.7|
Acer|Aspire 3|A325-45|UN.36FSI.00B|49999|Intel Celeron N4500|Intel UHD Graphics|12|512|15.6|1.5|
Acer|Aspire Lite|AL15-42|UN.378SI.00D|51999|AMD Ryzen 3 7330U|AMD Radeon Graphics|8|512|15.6|1.65|
Acer|Aspire Lite|AL15-53|UN.34ESI.02X|51999|Intel Core 3 100U|Intel UHD Graphics|8|256|15.6|1.59|
Acer|Aspire 3|A325-53|UN.34YSI.01X|53999|Intel Core i3-1305U|Intel UHD Graphics|8|500|15.6|1.7|
Acer|Aspire 15|AS15-39|UN.38BSI.005|54999|AMD Ryzen 5 3500U|AMD Radeon Vega Graphics|8|512|15.6|1.58|
Acer|Aspire 14|AS14-39|UN.37ZSI.00N|55999|AMD Ryzen 5 3500U|AMD Radeon Vega Graphics|16|512|14|1.45|
Acer|Aspire 15|AS15-42|UN.35MSI.01S|55999|AMD Ryzen 3 7330U|AMD Radeon Graphics|8|512|15.6|1.79|N
Acer|Aspire 3|A324-53|UN.34RSI.021|56999|Intel Core i3-1315U|Intel UHD Graphics|8|512|14|1.45|N
Acer|Aspire 3|A324-53|UN.34RSI.01R|56999|Intel Core 3 100U|Intel UHD Graphics|8|512|14|1.45|
Acer|Aspire Lite|AL15-53|UN.34ESI.02P|57999|Intel Core 3 100U|Intel UHD Graphics|8|512|15.6|1.59|
Acer|Aspire Lite|AL15-53|UN.34ESI.02T|57999|Intel Core i3-1305U|Intel UHD Graphics|8|512|15.6|1.59|
Acer|Aspire Lite|AL15-53|UN.34ESI.031|57999|Intel Core i3-1315U|Intel UHD Graphics|8|512|15.6|1.59|
Acer|Aspire 3|A325-53|UN.34YSI.01W|59999|Intel Core i5-1334U|Intel UHD Graphics|8|500|15.6|1.7|N
Acer|Aspire Vero 14|AV14-52P|NX.KJSSI.002|62599|Intel Core i5-1335U|Intel Iris Xe Graphics|16|512|14|1.5|
HP|OmniBook 3 16|16-by0113AU||63999|AMD Ryzen 3 30|AMD Radeon 610M|8|512|16|1.64|N
Acer|Aspire Lite|AL15-42|UN.378SI.00K|64999|AMD Ryzen 7 5825U|AMD Radeon Graphics|8|512|15.6|1.65|N
Acer|Aspire 15|AS15-42|UN.35MSI.00D|66999|AMD Ryzen 7 7730U|AMD Radeon Graphics|16|512|15.6|1.79|N
Acer|Aspire 14|AS14H-53|UN.36CSI.00F|66999|Intel Core 5 210H|Intel Graphics|12|512|14|1.44|
Acer|Aspire 3|A325-42|UN.37GSI.009|67990|AMD Ryzen 7 7730U|AMD Radeon Graphics|16|512|15.6|1.79|N
Acer|Aspire Lite|AL15-42|UN.378SI.00J|67999|AMD Ryzen 7 5825U|AMD Radeon Graphics|16|512|15.6|1.65|
Acer|Aspire 14|AS14H-53|UN.36CSI.009|69999|Intel Core 5 210H|Intel Graphics|16|512|14|1.44|
Acer|Aspire Lite|AL15-52H|UN.383SI.002|69999|Intel Core 5 210H|Intel UHD Graphics|12|512|15.6|1.7|
Acer|Swift Neo|SFN14-57|UN.38FSI.002|69999|Intel Core 3 304|Intel Graphics|8|512|14|1.25|
Acer|Aspire Lite|AL15-57|UN.38HSI.003|69999|Intel Core 3 304|Intel Graphics|8|512|15.6|1.6|N
Acer|Aspire Pro|AP14-55|UN.37SSI.002|69999|Intel Core Ultra 5 125H|Intel UHD Graphics|8|512|14|1.3|
Acer|Aspire Vero|AV14-52P|NX.KJSSI.001|71799|Intel Core i5-1335U|Intel Iris Xe Graphics|8|512|14|1.5|
HP|OmniBook 3 14|14-ht0218TU||72999|Intel Core 3 304|Intel Graphics|8|512|14|1.4|N
Acer|Aspire Pro 14|AP14-55|UN.37SSI.003|74999|Intel Core Ultra 5 125H|Intel UHD Graphics|16|512|14|1.3|
Acer|Aspire 14|AS14H-53|UN.36CSI.005|76699|Intel Core i7-13620H|Intel UHD Graphics|16|512|14|1.44|
Acer|TravelLite 14|TL14-52M|UN.35ASI.0K8|78499|Intel Core i3-1315U|Intel UHD Graphics|8|512|14|1.35|
Acer|Swift Neo|SFN14-54H|UN.35GSI.006|78799|Intel Core Ultra 5 115U|Intel Graphics|16|512|14|1.3|A
Apple|MacBook Neo 13|||79900|Apple A18 Pro|Apple 5-core GPU|8|256|13|1.23|M
Acer|Aspire 14|AS14H-53|UN.36CSI.00B|79999|Intel Core 7 240H|Intel Graphics|16|512|14|1.44|
Acer|Swift Pro 14|SFP14-55|UN.37TSI.005|79999|Intel Core Ultra 5 125H|Intel Arc Graphics|16|512|14|1.2|
Acer|Aspire 3|A325-55|UN.388SI.002|79999|Intel Core Ultra 5 115U|Intel Graphics|8|512|15.6|1.72|N
Acer|Swift Neo|SFN14-56|UN.38GSI.004|89999|Intel Core Ultra 5 226V|Intel Arc Graphics|16|512|14|1.25|
Acer|Swift Air 14|SFA14-I31|NX.W4BSI.001|89999|Intel Core 3 304|Intel Graphics|8|512|14|1.19|A
Acer|TravelLite 15|TL15-43M|UN.37LSI.005|93499|AMD Ryzen 7 7730U|AMD Radeon Graphics|16|512|15.6|1.58|
Acer|Swift Go 14|SFG14-73T|NX.KSMSI.002|94399|Intel Core Ultra 5 125H|Intel Arc Graphics|16|512|14|1.3|A
Acer|Swift Air 14|SFA14-I31|NX.W4BSI.002|94999|Intel Core 5 320|Intel Graphics|8|512|14|1.19|A
Acer|Swift Neo|SFN14-56|UN.38GSI.005|94999|Intel Core Ultra 5 226V|Intel Arc Graphics|16|512|14|1.25|A
Acer|Aspire 5|A514-55|UN.37RSI.007|94999|Intel Core Ultra 5 226V|Intel Arc Graphics|16|512|14|1.2|
Acer|Aspire 5|A514-55|UN.37RSI.003|97999|Intel Core Ultra 5 226V|Intel UHD Graphics|16|512|14|1.2|
Acer|Swift Pro 14|SFP14-56|UN.38DSI.001|99999|Intel Core Ultra 5 226V|Intel Arc Graphics|16|512|14|1.2|A
Acer|Alg|AL15G-53|UN.DL9SI.00A|100299|Intel Core 5 210H|NVIDIA GeForce RTX 3050 6GB|16|512|15.6|1.99|N
Acer|Aspire 5|A514-55|UN.37RSI.004|104999|Intel Core Ultra 7 256V|Intel UHD Graphics|16|512|14|1.2|
Acer|TravelLite 14|TL24-54M|UN.37FSI.00C|105499|Intel Core 5 315|Intel Graphics|16|512|14|1.22|
Acer|Swift 14 AI|SF14-51|NX.J2HSI.002|106199|Intel Core Ultra 5 226V|Built-in graphics|16|512|14||A
Acer|ALG Gaming|AL15G-53|UN.DW0SI.002|106299|Intel Core 7 240H|NVIDIA GeForce RTX 3050 4GB|16|512|15.6|1.99|
HP|OmniBook 5 14|14-mh0061TU||107999|Intel Core 5 320|Intel Graphics|8|512|14|1.16|A
Acer|Aspire 14 AI|A16-11M|NX.JP3SI.001|109899|Qualcomm Snapdragon X X1-26-100|Qualcomm Adreno X1-45|16|512|14|1.26|R
Acer|TravelLite 14|TL24-54M|UN.37FSI.00B|110999|Intel Core 3 304|Intel Graphics|16|512|14|1.22|
Acer|TravelLite 14|TL44-53M|UN.35LSI.03C|113499|Intel Core Ultra 5 125H|Intel Graphics|16|512|14|1.38|
HP|ProBook 4 G2iS 14|E8KU2PT||127499|Intel Core 5 320|Intel Graphics|16|512|14|1.18|A
HP|OmniBook 5 14|14-mh0068TU||127799|Intel Core 5 320|Intel Graphics|16|512|14|1.16|A
HP|Victus 15|15-fa2688TX||128999|Intel Core i5-14500HX|NVIDIA GeForce RTX 3050 6GB|16|1024|15.6|2.29|N
HP|OmniBook 5 14 Next Gen AI|14-hh0082TU||131999|Intel Core Ultra 5 322|Intel Graphics|16|1024|14|1.33|A
HP|OmniBook 5 14 Touch|14-mh0047TU||132799|Intel Core 5 320|Intel Graphics|16|512|14|1.16|A
Acer|Nitro 5 Pro||UN.U7BSI.003|139990|Intel Core i5-14450HX|NVIDIA GeForce RTX 4050 6GB|16|1024|16|2.5|
Acer|Nitro 5|AN516-73G1|UN.U7CSI.003|139990|Intel Core i5-14450HX|NVIDIA GeForce RTX 4050 6GB|16|512|16|2.5|A
HP|Victus 15|15-fb3385AX||142990|AMD Ryzen 7 7445HS|NVIDIA GeForce RTX 4050 6GB|16|512|15.6|2.29|N
Acer|Nitro 5||UN.U7CSI.007|144990|Intel Core i5-14450HX|NVIDIA GeForce RTX 4050 6GB|16|1024|16|2.5|
Apple|MacBook Air 13 M5|||149900|Apple M5|Apple 8-core GPU|16|512|13.6|1.23|AM
Acer|Nitro 5 Pro||UN.U7BSI.004|149990|Intel Core i7-14650HX|NVIDIA GeForce RTX 4050 6GB|16|512|16|2.5|A
Acer|Googlebook 14|GP714-91N|NX.JWJSI.001|149999|Intel Core Ultra 5 325|Intel Graphics|16|512|14|1.14|AC
Acer|Nitro 5||UN.U7CSI.008|154990|Intel Core i7-14650HX|NVIDIA GeForce RTX 4050 6GB|16|1024|16|2.5|
Acer|Nitro 5 Pro||UN.U7BSI.008|154990|Intel Core i7-14650HX|NVIDIA GeForce RTX 4050 6GB|16|1024|16|2.5|
HP|Victus 15|15-fb3096AX||154999|AMD Ryzen 7 260|NVIDIA GeForce RTX 5050 8GB|16|512|15.6|2.29|N
Acer|Nitro 5|AN516-74G1|UN.U7PSI.004|159990|Intel Core i7-14650HX|NVIDIA GeForce RTX 5050 8GB|16|512|16|2.5|A
Acer|Nitro 5|AN516-74G1|UN.U7PSI.007|159990|Intel Core i5-14450HX|NVIDIA GeForce RTX 5050 8GB|16|1024|16|2.5|
Acer|Nitro 5 Pro||UN.U7MSI.007|159990|Intel Core i5-14450HX|NVIDIA GeForce RTX 5050 8GB|16|1024|16|2.5|
Acer|Nitro 5|AN516-74G1|UN.U7PSI.008|164990|Intel Core i7-14650HX|NVIDIA GeForce RTX 5050 8GB|16|1024|16|2.5|
Acer|Googlebook 14|GP714-91N|NX.JWJSI.003|164999|Intel Core Ultra 7 355|Intel Graphics|16|512|14|1.14|AC
Acer|Nitro 5 Pro||UN.U7MSI.008|169990|Intel Core i7-14650HX|NVIDIA GeForce RTX 5050 8GB|16|1024|16|2.5|
HP|OmniBook 3 16|16-bu0273TU||169999|Intel Core Ultra 9 285H|Intel Arc 140T|16|1024|16|1.64|A
Apple|MacBook Air 15 M5|||179900|Apple M5|Apple 10-core GPU|16|512|15.3|1.51|AM
Acer|Predator Helios 16|PH16-72|NH.QNXSI.004|224499|Intel Core i7-14700HX|NVIDIA GeForce RTX 4070 8GB|32|1024|16|2.65|
HP|HyperX OMEN 16|16-ap1096AX||229999|AMD Ryzen 9 9955HX|NVIDIA GeForce RTX 5060 8GB|16|1024|16|2.47|A
Apple|MacBook Pro 14 M6|||239900|Apple M6|Apple 12-core GPU|16|1024|14.2|1.55|AM
Acer|Predator Helios Neo 16|PHN16-I31|UN.U4RSI.004|254999|Intel Core i5-14450HX|NVIDIA GeForce RTX 5060 8GB|16|1024|16|2.5|A
Acer|Predator Helios Neo 16|PHN16-I31|UN.U4RSI.006|264999|Intel Core i7-14650HX|NVIDIA GeForce RTX 5060 8GB|16|1024|16|2.5|A
Acer|Predator Helios Neo 16|PHN16-I31|UN.U4QSI.003|279999|Intel Core i7-14650HX|NVIDIA GeForce RTX 5070 8GB|16|1024|16|2.5|A
Acer|Predator Helios Neo 16|PHN16-I31|UN.U65SI.006|292990|Intel Core i9-14900HX|NVIDIA GeForce RTX 5070|16|1024|16|2.5|A
Acer|Predator Helios Neo 16 AI|PHN16-I71|UN.U42SI.006|307999|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 8GB|32|1024|16|2.7|A
Apple|MacBook Pro 16 M5 Pro|||359900|Apple M5 Pro|Apple 20-core GPU|24|1024|16.2|2.14|AM
Lenovo|V15 Gen 4||83CQ000FIN|59990|AMD Ryzen 5 7520U|AMD Radeon 610M|16|512|15.6||N
HP|Laptop|15-fd0624TU|BV2W3PA|59999|Intel Core i3-1315U|Intel UHD Graphics|8|512|15.6|1.59|
Lenovo|IdeaPad Slim 3 Gen 8||82XQ01S3IN|60991|AMD Ryzen 3 7320U|AMD Radeon 610M|8|512|15.6||N
HP|OmniBook 3|14-hy0030AU|D88PPPA|61999.01|AMD Ryzen 3 30|AMD Radeon 610M|8|512|14|1.42|
Lenovo|IdeaPad Slim 3i 13th Gen||82X700M6IN|66991|Intel Core i3-1315U|Intel UHD Graphics|8|512|15.6||N
Lenovo|IdeaPad Slim 3i Gen 11||83RR00TXIN|73991|Intel Core 3 304|Intel Graphics|8|512|15.3||NU
Samsung|Galaxy Book6|NP740VJK-KC1||80990|Intel Core 3 304|Intel Graphics|8|256|14|1.35|
Samsung|Galaxy Book6|NP740VJK-KG1||80990|Intel Core 3 304|Intel Graphics|8|256|14|1.35|
Samsung|Galaxy Book4 Edge|NP750XQB-KA1||84490|Qualcomm Snapdragon X|Qualcomm Adreno GPU|16|512|15.6|1.5|R
Lenovo|ThinkPad E16 Gen 3||21STS0A500|84991|AMD Ryzen 5 220|AMD Radeon 740M|16|512|16||NU
Lenovo|ThinkBook 14 Gen 9||21V0A08AIG|84991|AMD Ryzen 5 220|AMD Radeon 740M|16|512|14||NU
HP|OmniBook 3|14-hu0062TU|DW0R1PA|89999|Intel Core 5 120U|Intel Graphics|16|512|14|1.4|
Lenovo|LOQ Essential 15ARP10||83S00072IN|90991|AMD Ryzen 5 7535HS|NVIDIA GeForce RTX 3050 6GB|16|512|15.6||AU
HP|OmniBook 3|16-by0091AU|DR0Y4PA|90999|AMD Ryzen 5 40|AMD Radeon 610M|16|1024|16|1.64|
Lenovo|ThinkPad E14 Gen 7||21T9S01N00|91990|Intel Core 3 100U|Intel Graphics|8|512|14||NU
Lenovo|ThinkBook 16 Gen 9||21UTA076IG|93991|AMD Ryzen 7 250|AMD Radeon 780M|16|512|16||NU
Lenovo|ThinkBook 14 Gen 9||21V0A085IG|94491|AMD Ryzen 7 250|AMD Radeon 780M|16|512|14||NU
Lenovo|IdeaPad Slim 3i Gen 10||83K100S2IN|94990|Intel Core i7-13620H|Intel UHD Graphics|16|512|15.3||NU
Samsung|Galaxy Book6|NP740VJK-KC4||94990|Intel Core 5 315|Intel Graphics|8|512|14|1.35|
Samsung|Galaxy Book6|NP740VJK-KG4||94990|Intel Core 5 315|Intel Graphics|8|512|14|1.35|
HP|OmniBook 3|14-hv0052AU|DR0Y0PA|94999|AMD Ryzen AI 5 330|AMD Radeon 820M|16|1024|14|1.42|
HP|200 G2i 14 inch||DK8N3PT|94999|Intel N355|Intel Graphics|8|512|14|1.38|
Lenovo|IdeaPad Slim 3i Gen 11||83RR00R3IN|95490|Intel Core 5 320|Intel Graphics|16|512|15.3||NU
Samsung|Galaxy Book6|NP740VJK-KC3||106990|Intel Core 5 315|Intel Graphics|16|512|14|1.35|
Samsung|Galaxy Book6|NP740VJK-KG3||106990|Intel Core 5 315|Intel Graphics|16|512|14|1.35|
HP|OmniBook 5|16-ba1124TU|BH4K6PA|109998.42|Intel Core i5-1334U|Intel Iris Xe Graphics|16|1024|16|1.77|
HP|OmniBook 3|14-hu0123TU|DW0R8PA|109999|Intel Core 5 120U|Intel Graphics|16|1024|14|1.4|
Lenovo|IdeaPad Slim 5 Gen 10||83J2006BIN|110991|AMD Ryzen 7 7735HS|AMD Radeon 680M|16|512|13.3||A
HP|OmniBook 3|14-ht0138TU|DR0X8PA|114999|Intel Core Ultra 5 225U|Intel Graphics|16|1024|14|1.4|
HP|OmniBook 3|16-bu0286TU|DR0Y1PA|115999|Intel Core Ultra 5 225H|Intel Arc 130T|16|1024|16|1.64|
Lenovo|Yoga 7 2-in-1 Gen 10||83JR00C3IN|116991|AMD Ryzen AI 7 350|AMD Radeon 860M|16|512|14||A
Lenovo|ThinkPad E14 Gen 7||21U2S08000|116991|Intel Core Ultra 5 226V|Intel Arc 130V|16|512|14||N
Lenovo|ThinkBook 14 Gen 9||21UYA00HIG|119991|Intel Core 5 210H|Intel Graphics|16|512|14||NU
HP|200 G2i 14 inch||DK8N2PT|119999|Intel N355|Intel Graphics|16|512|14|1.38|
HP|OmniBook 5|14-kf0021TU|DJ6M8PA|122999|Intel Core 5 320|Intel Graphics|16|512|14|1.33|
Lenovo|ThinkPad E14 Gen 7||21T0S0L500|124990|AMD Ryzen 5 220|AMD Radeon 740M|16|512|14||NU
HP|OmniBook 5 Flip 2-in-1|14-fp0990TU|D7KQ0PA|124990|Intel Core 5 120U|Intel Graphics|16|1024|14|1.62|
HP|OmniBook 3|16-bu0287TU|DR0Y2PA|124999|Intel Core Ultra 7 255H|Intel Arc 140T|16|1024|16|1.64|
HP|OmniBook 3|14-ht0139TU|DR0X9PA|124999|Intel Core Ultra 7 255U|Intel Graphics|16|1024|14|1.4|
Lenovo|IdeaPad Slim 5 Gen 10||83HX00DCIN|129991|AMD Ryzen AI 5 330|AMD Radeon 820M|16|512|14||NU
Lenovo|IdeaPad Slim 3i Gen 11||83UR009GIN|130991|Intel Core Ultra 7 355|Intel Graphics|16|512|15.3||NU
HP|200 G2a 16 inch||DK8N4PT|130999|AMD Ryzen 5 220|AMD Radeon 740M|16|512|16|1.7|
Lenovo|Yoga Slim 7i Aura Edition Gen 10||83JX00EMIN|132490|Intel Core Ultra 5 226V|Intel Arc 130V|16|512|14||A
Lenovo|ThinkPad E14 Gen 7||21U2S07Q00|134991|Intel Core Ultra 5 226V|Intel Arc 130V|16|512|14||N
Lenovo|Yoga 7i 2-in-1 Gen 10||83JQ00DUIN|135491|Intel Core Ultra 5 226V|Intel Arc 130V|16|512|14||A
Lenovo|ThinkPad E14 Gen 7||21SYS1AC00|137601|Intel Core Ultra 5 225H|Intel Arc 130T|16|512|14||NU
Lenovo|Yoga Slim 7i Aura Edition Gen 10||83JX00EPIN|138491|Intel Core Ultra 5 226V|Intel Arc 130V|16|1024|14||A
Lenovo|ThinkPad E14 Gen 7||21SX007UIG|139990|Intel Core Ultra 5 225U|Intel Graphics|16|512|14||NU
Lenovo|ThinkPad E14 Gen 7||21T0S0DR00|139990|AMD Ryzen 7 250|AMD Radeon 780M|16|512|14||NU
HP|OmniBook 7|14-fr0789TU|C58RFPA|139999|Intel Core Ultra 5 225H|Intel Arc 130T|16|1024|14|1.41|
HP|200 G2i 14 inch||DK7S7PT|140999|Intel Core 5 120U|Intel Graphics|16|512|14|1.38|
HP|200 G2i 16 inch||DK7T0PT|141999.01|Intel Core 5 120U|Intel Graphics|16|512|16|1.72|
Lenovo|ThinkPad L14 Gen 6||21S6S1AM00|142990|Intel Core Ultra 5 225U|Intel Graphics|16|512|14||NU
Lenovo|ThinkPad L14 Gen 6||21S6S00K00|142990|Intel Core Ultra 5 225U|Intel Graphics|16|512|14||NU
Lenovo|IdeaPad Slim 5i Gen 11||83S5005LIN|143991|Intel Core Ultra 5 322|Intel Graphics|16|512|14||AU
Lenovo|IdeaPad Slim 5a Gen 11||83S1005VIN|144990|AMD Ryzen AI 7 445|AMD Radeon 840M|16|512|14||AU
Lenovo|IdeaPad Slim 5a Gen 11||83S2005SIN|146990|AMD Ryzen AI 7 445|AMD Radeon 840M|16|512|16||AU
Lenovo|Yoga Slim 7i Aura Edition Gen 10||83JX00EVIN|146990|Intel Core Ultra 7 256V|Intel Arc 140V|16|512|14||A
Lenovo|Yoga Slim 9i Gen 10||83CX003KIN|149991|Intel Core Ultra 7 256V|Intel Arc 140V|16|1024|14||A
Lenovo|ThinkPad E14 Gen 7||21T0S0L600|149991|AMD Ryzen 7 250|AMD Radeon 780M|16|512|14||NU
Lenovo|IdeaPad 5i 2-in-1 Gen 11||83UG000HIN|150990|Intel Core Ultra 5 322|Intel Graphics|16|512|14||NU
Lenovo|Yoga Slim 7a Gen 11||83QS003SIN|151991|AMD Ryzen AI 7 445|AMD Radeon 840M|16|512|14||A
Lenovo|ThinkPad L14 Gen 6||21S6S00G00|151991|Intel Core Ultra 7 255U|Intel Graphics|16|512|14||NU
Lenovo|Yoga Slim 7i Gen 11 Aura Edition||83QM0047IN|153990|Intel Core Ultra 5 322|Intel Graphics|16|512|14||A
HP|200 G2i 14 inch||DK7S8PT|154998.99|Intel Core 7 150U|Intel Graphics|16|512|14|1.38|
HP|ZBook 8 G1i 14 inch Mobile Workstation||DF3H9PA|155999|Intel Core Ultra 5 225U|Intel Graphics|16|1024|14|1.45|
HP|OmniBook 5|14-hh0030TU|D5DJ7PA|155999|Intel Core Ultra 7 355|Intel Graphics|16|1024|14|1.33|
Lenovo|IdeaPad Slim 5i Gen 10||83V6005LIN|156991|Intel Core Ultra 9 185H|Intel Arc Graphics|16|512|14||AU
Lenovo|Yoga 7a 2-in-1 Gen 11||83TD007WIN|157990|AMD Ryzen AI 7 445|AMD Radeon 840M|16|512|14||A
Lenovo|ThinkPad E14 Gen 7||21U3S1FB00|157990|Intel Core Ultra 7 258V|Intel Arc 140V|32|512|14||N
HP|ProBook 4 G1i 14 inch||DK7S0PT|157999|Intel Core Ultra 5 225U|Intel Graphics|16|512|14|1.39|
Lenovo|Yoga 7i 2-in-1 Gen 11 Aura Edition||83TC005MIN|160991|Intel Core Ultra 5 322|Intel Graphics|16|512|14||A
Lenovo|LOQ 15IRX9||83DV01K7IN|161990|Intel Core i5-13450HX|NVIDIA GeForce RTX 4050 6GB|16|512|15.6||AU
HP|ProBook 4 G2i 14 inch||DK7S2PT|161999|Intel Core Ultra 5 325|Intel Graphics|16|512|14|1.39|
Lenovo|IdeaPad Slim 5i Gen 11||83S5005KIN|166990|Intel Core Ultra 7 355|Intel Graphics|16|512|14||AU
HP|ProBook 4 G2i 14 inch||DK7S1PT|175998.99|Intel Core Ultra 7 355|Intel Graphics|16|512|14|1.39|
Lenovo|Yoga Slim 7i Gen 11 Aura Edition||83QM0048IN|176991|Intel Core Ultra 7 355|Intel Graphics|16|512|14||A
Lenovo|Yoga 7i 2-in-1 Gen 11 Aura Edition||83TC005LIN|179990|Intel Core Ultra 7 355|Intel Graphics|16|1024|14||A
HP|OmniBook 7|14-fr0116TU|BK6N6PA|179999.01|Intel Core Ultra 7 255H|Intel Arc 140T|32|1024|14|1.41|
HP|EliteBook 6 G1i 16 inch||DK7R6PT|182999|Intel Core Ultra 5 225U|Intel Graphics|16|1024|16|1.75|
Lenovo|Yoga 7i 2-in-1 Gen 11 Aura Edition||83TC007YIN|183990|Intel Core Ultra 7 355|Intel Graphics|16|512|14||A
HP|EliteBook 8 G1a 14 inch||DK7Q9PT|183999|AMD Ryzen AI 7 PRO 350|AMD Radeon 860M|16|512|14|1.39|
HP|ProBook 4 G1i 14 inch||DK7R9PT|186999|Intel Core Ultra 7 255H|Intel Arc Graphics|16|1024|14|1.39|
HP|OmniBook X|14-ka0068TU|D7NC7PA|189999|Intel Core Ultra 7 356H|Intel Graphics|16|1024|14|1.3|
HP|EliteBook 6 G1i 14 inch||DK7R7PT|189999|Intel Core Ultra 7 255H|Intel Arc 140T|16|1024|14|1.4|
HP|EliteBook 8 G1i 14 inch||DM6M5PT|195999|Intel Core Ultra 5 225H|Intel Arc 130T|16|1024|14|1.39|
Lenovo|ThinkPad P14s Gen 6||21QMS17F00|199991|AMD Ryzen AI 7 PRO 350|AMD Radeon 860M|32|1024|14||NU
HP|OMEN Gaming|16-am0076TX|BL2D8PA|199999|Intel Core i7-14650HX|NVIDIA GeForce RTX 5060 8GB|16|1024|16|2.43|
Lenovo|ThinkPad P14s Gen 6||21QMS3CB00|202490|AMD Ryzen AI 7 PRO 350|AMD Radeon 860M|32|1024|14||NU
HP|ZBook 8 G1ak 14 inch Mobile Workstation||DF3P2PA|208999|AMD Ryzen AI 7 PRO 350|AMD Radeon 860M|16|1024|14|1.44|
Lenovo|Yoga Slim 7i Gen 11 Aura Edition||83QM0049IN|209990|Intel Core Ultra 7 355|Intel Graphics|32|1024|14||A
HP|ZBook 8 G1i 14 inch Mobile Workstation||DF3J0PA|213998.99|Intel Core Ultra 7 255H|Intel Arc 140T|16|1024|14|1.45|
HP|ZBook 8 G1i 16 inch Mobile Workstation||DF3J4PA|215999|Intel Core Ultra 7 255H|Intel Arc 140T|16|1024|16|1.76|
HP|OmniBook Ultra|14-kd0081TU|DE8P3PA|229999|Intel Core Ultra 7 356H|Intel Graphics|16|1024|14|1.27|
HP|EliteBook 8 G2i 14 inch||DK7P4PT|229999|Intel Core Ultra 7 366H|Intel Graphics|16|1024|14|1.39|
HP|OmniBook Ultra|14-kd0083TU|DG0V4PA|229999|Intel Core Ultra 7 356H|Intel Graphics|16|1024|14|1.27|
Lenovo|Legion 5i Gen 10||83LY0105IN|230991|Intel Core i7-13650HX|NVIDIA GeForce RTX 5050 8GB|16|512|15.3||AU
Lenovo|ThinkPad P14s Gen 7||21X1S0RA00|234991|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|32|1024|14||NU
HP|HyperX OMEN 16 inch Valorant Gaming|16-ap1010AX|DL5J5PA|234998.99|AMD Ryzen 7 8745HX|NVIDIA GeForce RTX 5060 8GB|16|1024|16|2.47|
Lenovo|ThinkPad P14s Gen 6||21QUS5H600|239490|Intel Core Ultra 7 255H|Intel Arc 140T|32|1024|14.5||NU
HP|ZBook 8 G1i 14 inch Mobile Workstation||DF3J1PA|239999|Intel Core Ultra 7 255H|NVIDIA RTX 500 Ada 4GB|16|1024|14|1.45|
HP|OMEN Gaming|16-ap0231AX|DW8L0PA|244990|AMD Ryzen 9 8940HX|NVIDIA GeForce RTX 5070 8GB|16|1024|16|2.45|
HP|ZBook 8 G1i 16 inch Mobile Workstation||DF3M6PA|244999|Intel Core Ultra 7 255H|NVIDIA RTX 500 Ada 4GB|16|1024|16|1.76|
HP|EliteBook 8 G2i 14 inch||DK7P6PT|244999|Intel Core Ultra 5 335|Intel Graphics|32|1024|14|1.39|
HP|EliteBook 8 Flip G2i 13 inch||DK7P3PT|245999|Intel Core Ultra 7 355|Intel Graphics|16|1024|13.3|1.39|
HP|EliteBook 8 G1i 14 inch||DM6M8PT|247999|Intel Core Ultra 7 255H|Intel Arc 140T|32|1024|14|1.39|
HP|ZBook 8 G1i 14 inch Mobile Workstation||DF3K0PA|249999|Intel Core Ultra 7 255H|Intel Arc 140T|32|1024|14|1.45|
HP|OmniBook 7|14-hg0062TU|DR5G8PA|249999|Intel Core Ultra X7 358H|Intel Arc B390|32|1024|14|1.43|
HP|ZBook 8 G1i 16 inch Mobile Workstation||DF3K6PA|249999|Intel Core Ultra 7 255H|Intel Arc 140T|32|1024|16|1.76|
Lenovo|Yoga Pro 7i Gen 11 Aura Edition||83SN000HIN|254491|Intel Core Ultra 7 356H|NVIDIA GeForce RTX 5050 8GB|32|1024|15.3||A
HP|EliteBook 8 G2i 14 inch||DK7P5PT|268999|Intel Core Ultra 7 366H|Intel Graphics|32|1024|14|1.39|
HP|OMEN Gaming|16-am0208TX|DV2S1PA|270999|Intel Core i9-14900HX|NVIDIA GeForce RTX 5060 8GB|16|1024|16|2.43|
Lenovo|Legion 5i Gen 10||83F000BSIN|275990|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5070 8GB|16|512|15.1||AU
Lenovo|ThinkPad X1 Carbon Gen 13 Aura Edition||21NTS61000|276991|Intel Core Ultra 7 258V|Intel Arc 140V|32|1024|14||A
Lenovo|ThinkPad P16s i Gen 5||21XFS1RP00|284990|Intel Core Ultra 7 356H|Intel Graphics|32|1024|16||N
HP|ZBook 8 G1i 14 inch Mobile Workstation||DF3J2PA|286999|Intel Core Ultra 7 255H|NVIDIA RTX 500 Ada 4GB|32|1024|14|1.45|
HP|ZBook 8 G1i 16 inch Mobile Workstation||DF3M5PA|289998.99|Intel Core Ultra 7 255H|NVIDIA RTX 500 Ada 4GB|32|1024|16|1.76|
HP|ZBook X G1i 16 inch Mobile Workstation||DF3L8PA|295999|Intel Core Ultra 7 255H|NVIDIA RTX PRO 1000 8GB|16|1024|16|2.04|
HP|EliteBook X G2i 14 inch||DK7Q8PT|311999|Intel Core Ultra 7 356H|Built-in graphics|32|1024|14|0.99|
Lenovo|ThinkPad P16s i Gen 5||21XFS1RN00|315991|Intel Core Ultra 7 356H|NVIDIA RTX PRO 500 6GB|32|1024|16||N
Lenovo|ThinkPad P14s Gen 7||21XKS1DE00|316490|Intel Core Ultra 7 356H|NVIDIA RTX PRO 500 6GB|32|1024|14.5||N
Lenovo|Legion Pro 5i Gen 10||83F300D8IN|320991|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 12GB|24|512|16||AU
HP|EliteBook X G2a 14 inch||DK7P8PT|328999|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|32|1024|14|1.11|
HP|EliteBook X Flip G2i 14 inch||DK7P7PT|329999|Intel Core Ultra 7 356H|Intel Graphics|32|1024|14|1.29|
HP|EliteBook X G2i 14 inch||DK7Q7PT|330999|Intel Core Ultra 7 356H|Built-in graphics|32|1024|14|0.99|
HP|ZBook X G1i 16 inch Mobile Workstation||DF3M2PA|334999|Intel Core Ultra 7 255H|NVIDIA RTX PRO 1000 8GB|32|1024|16|2.04|
Lenovo|Legion 7i Gen 10||83KY008UIN|349990|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5060 8GB|32|1024|16||AU
HP|ZBook X G1i 16 inch Mobile Workstation||DF3J6PA|361999|Intel Core Ultra 7 255H|NVIDIA RTX PRO 2000 8GB|32|1024|16|2.04|
HP|ZBook Ultra 14 inch G1a Mobile Workstation||DF3Q3PA|367999|AMD Ryzen AI Max+ PRO 395|AMD Radeon Graphics|32|1024|14|1.57|
Lenovo|Legion Pro 5i Gen 10||83LU006WIN|380990|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5070 Ti 12GB|32|1024|16||AU
HP|ZBook X G1i 16 inch Mobile Workstation||DF3N3PA|409999|Intel Core Ultra 9 285H|NVIDIA RTX PRO 2000 8GB|32|1024|16|2.04|
Lenovo|Legion Pro 7i Gen 10||83F500Q4IN|410990|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 Ti 12GB|32|1024|16||AU
HP|ZBook X G1i 16 inch Mobile Workstation||DF3N8PA|489999|Intel Core Ultra 9 285H|NVIDIA RTX PRO 2000 8GB|64|1024|16|2.04|
HP|ZBook Fury G1i 16 inch Mobile Workstation||DF3P3PA|619999|Intel Core Ultra 7 255HX|NVIDIA RTX PRO 3000 12GB|32|1024|16|2.43|
HP|ZBook Fury G1i 16 inch Mobile Workstation||DF3P4PA|675999|Intel Core Ultra 7 255HX|NVIDIA RTX PRO 4000 16GB|32|1024|16|2.43|
HP|ZBook Fury G1i 16 inch Mobile Workstation||DF3P5PA|774999|Intel Core Ultra 7 255HX|NVIDIA RTX PRO 4000 16GB|64|1024|16|2.43|
HP|ZBook Fury G1i 16 inch Mobile Workstation||DF3N9PA|874999|Intel Core Ultra 9 285HX|NVIDIA RTX PRO 4000 16GB|64|1024|16|2.43|
`,
  US: `
Acer|Aspire Go 15|AG15-32PT-3188|NX.JQHAA.002|469.99|Intel Core 3 N355|Built-in graphics|8|128|15.6||
Acer|Aspire Go 15|AG15-21PT-R9TL|NX.JJJAA.008|599.99|AMD Ryzen 3 30|Built-in graphics|8|256|15.6||
Apple|MacBook Neo 13|||699|Apple A18 Pro|Apple 5-core GPU|8|256|13|1.23|M
Acer|Swift Air 14|SFA14-I31-58V8|NX.SHYAA.001|699.99|Intel Core 5 320|Built-in graphics|8|512|14||
Acer|Aspire Go 16|AG16-71P-59X8|NX.W37AA.001|749.99|Intel Core 5 120U|Built-in graphics|8|512|16||
Acer|Aspire 14 AI|A14-52M-51S1|NX.J8LAA.002|849.99|Intel Core Ultra 5 226V|Intel Arc 130V|16|512|14||
Acer|Aspire 16|A16-71MT-53WM|NX.JVYAA.003|869.99|Intel Core Ultra 5 115U|Built-in graphics|16|512|16||
Acer|Googlebook 14|GP714-91N|NX.JWJAA.001|899.99|Intel Core Ultra 5 325|Built-in graphics|16|512|14||C
Acer|Aspire Go 15|AG15-72P-78JR|NX.JXSAA.001|949.99|Intel Core 7 150U|Built-in graphics|16|512|15.6||
Acer|Swift Go 16 AI|SFG16-I71T-51LC|NX.JYAAA.002|1059.99|Intel Core Ultra 5 322|Intel Graphics|16|512|16||
Acer|Aspire Go 15|AG15-72P-96FC|NX.JSDAA.003|1149.99|Intel Core i9-13900H|Intel Iris Xe Graphics|16|1024|15.6||
Acer|Swift Go 16 AI|SFG16-A71T-R5UY|NX.JXKAA.001|1249.99|AMD Ryzen AI 7 445|AMD Radeon 840M|16|1024|16||
Apple|MacBook Air 13 M5|||1299|Apple M5|Apple 8-core GPU|16|512|13.6|1.23|AM
Apple|MacBook Air 15 M5|||1499|Apple M5|Apple 10-core GPU|16|512|15.3|1.51|AM
Acer|Swift Spin 14 AI|SFSP14-Q51T-X867|NX.W0KAA.002|1499.99|Qualcomm Snapdragon X2 Elite X2E-78-100|Qualcomm Adreno Graphics|16|512|14||R
Acer|Swift Go 16 AI|SFG16-I71T-79Q6|NX.JYAAA.001|1599.99|Intel Core Ultra 7 355|Intel Graphics|32|1024|16||
Acer|Swift X 14|SFX14-73G-71XL|NX.JSLAA.001|1599.99|Intel Core Ultra 7 255H|NVIDIA GeForce RTX 5050 8GB|16|1024|14.5||
Acer|Swift 16 AI|SF16-71T-70PN|NX.JWWAA.001|1599.99|Intel Core Ultra X7 358H|Intel Arc B390|16|1024|16||
Acer|Predator Triton 14|PT14-51-7979|NH.QLQAA.001|1599.99|Intel Core i7-13700H|NVIDIA GeForce RTX 4070 8GB|16|1024|14||
Acer|Aspire X 16 AI|AX16-I71M-969N|NX.JZNAA.001|1649.99|Intel Core Ultra X9 388H|Intel Arc B390|16|512|16||
Acer|Nitro 16S AI|AN16S-61-R5FY|NH.U18AA.002|1849.99|AMD Ryzen 7 350|NVIDIA GeForce RTX 5070 Ti|16|1024|16||
Acer|Nitro V 16|ANV16-I31-75HB|NH.U7SAA.006|1899.99|Intel Core 7 240H|NVIDIA GeForce RTX 5050 8GB|8|1024|16||
Acer|Predator Helios Neo 14 AI|PHN14-71-906J|NH.U1BAA.001|1999.99|Intel Core Ultra 9 285H|NVIDIA GeForce RTX 5070 8GB|32|1024|14.5||
Acer|Aspire 3D 15 SpatialLabs|A3D15-71GM-79ZM|NH.QNHAA.001|1999.99|Intel Core i7-13620H|NVIDIA GeForce RTX 4050 6GB|16|1024|15.6||
Acer|Nitro V 16|ANV16-I31-79GA|NH.U5EAA.006|2199.99|Intel Core 7 240H|NVIDIA GeForce RTX 5060 8GB|16|1024|16||
Acer|Nitro V 16S AI|ANV16S-I51-79L7|NH.U4MAA.001|2199.99|Intel Core Ultra 7 355|NVIDIA GeForce RTX 5060 8GB|16|512|16||
Acer|Nitro V 16|ANV16-I31-72SP|NH.U8DAA.001|2249.99|Intel Core 7 240H|NVIDIA GeForce RTX 5070 8GB|16|1024|16||
Acer|Swift 16 AI|SF16-71T|NX.JWWAA.003|2299.99|Intel Core Ultra X7 358H|Intel Arc Graphics|32|1024|16||
Acer|Predator Helios Neo 16 AI|PHN16-I71-756V|NH.U42AA.001|2399.99|Intel Core Ultra 7 270HX Plus|NVIDIA GeForce RTX 5070 8GB|16|1024|16||
Acer|Predator Helios Neo 16 AI|PHN16-I71-905P|NH.U44AA.004|2549.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 Ti 12GB|16|512|16||
Acer|Nitro 16|AN16-A91-R3N8|NH.U73AA.001|3199.99|AMD Ryzen 9 9955HX|NVIDIA GeForce RTX 5070 Ti 12GB|16|1024|16||
Acer|Predator Helios Neo 16 AI OLED|PHN16-I71-95FY|NH.U5TAA.001|3399.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5080 16GB|16|1024|16||
Acer|Predator Helios 18 AI|PH18-I72|NH.U8LAA.002|4999.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5090 24GB|32|1024|18||
Lenovo|Chromebook i and Chromebook Plus i||83SU0001US|319.99|Intel N150|Intel Graphics|4|64|14||C
Asus|ExpertBook BM1 15|BM1503CDA-XS53|90NX0821-M02JD0|349.99|AMD Ryzen 5 7535U|AMD Radeon 660M|8|256|15.6|1.6|
Lenovo|Chromebook i and Chromebook Plus i||83T10001US|359.99|Intel N150|Intel Graphics|4|128|15.3||C
Lenovo|Chromebook Duet Gen 9||83HH0000US|369.99|MediaTek Kompanio 838|Arm Mali-G57|4|64|11||C
Asus|ExpertBook P1 Business|PM1503CDA-XS54|90NX09D1-M00CM0|449.99|AMD Ryzen 5 150|AMD Radeon Graphics|16|512|15.6|1.6|U
Lenovo|Chromebook m||83T0S0AB00|469|MediaTek Kompanio 540|Arm Mali-G57|4|64|14||C
Lenovo|Chromebook 500e 2-in-1||83TBS0TD00|489|MediaTek Kompanio 540|Arm Mali-G57|4|64|11.6||C
Dell|14|DC14250||499.99|Intel Core 5 120U|Intel Graphics|8|512|14|1.56|
Asus|ExpertBook P1 Business|PM1403CDA-XS74|90NX09C1-M00910|549.99|AMD Ryzen 7 170|AMD Radeon Graphics|16|512|14|1.4|U
Asus|Chromebook CR11 11|CR1104CTA-YZ84|90NX08X2-M00230|559.99|Intel N150|Intel UHD Graphics|8|64|11.6|1.33|C
Lenovo|Chromebook 500e 2-in-1||83TBS0TC00|579|MediaTek Kompanio 540|Arm Mali-G57|8|64|11.6||C
Lenovo|Chromebook Plus 2-in-1||83LN0005US|599.99|Intel N355|Intel Graphics|8|128|14||C
Dell|XPS 13|DX13260||599.99|Intel Core 5 320|Intel Graphics|8|256|13.4|1|
Asus|Chromebook CM3206 Detachable|CM3206DM4A-YZ44T||599.99|MediaTek Kompanio 540|Arm Mali-G57|4|64|12.1|0.61|C
Asus|Chromebook CR11 11|CR1104CTA-YZ84T|90NX08X2-M004W0|599.99|Intel N150|Intel UHD Graphics|8|64|11.6|1.33|C
Asus|Chromebook Plus CX15||90NX0925-M006A0|609.99|Intel N355|Intel UHD Graphics|8|128|15.6|1.59|C
Asus|ExpertBook B1 15|B1503CTA-XH14|90NX09P1-M00030|629.99|Intel N150|Intel UHD Graphics|4|128|15.6|1.52|
Asus|Chromebook CR11 11|CR1104FTA-YZ84T|90NX08W2-M00570|629.99|Intel N150|Intel UHD Graphics|8|64|11.6|1.45|C
Lenovo|Chromebook Plus||83MY000VUS|659.99|MediaTek Kompanio Ultra 910|Arm Immortalis|12|128|14||C
Lenovo|IdeaPad Slim 3i||83KD000KUS|669.99|Intel Core 3 100U|Intel Graphics|8|512|15.3||
Asus|Chromebook CX14|CX1405CTA-DS388P-GR|90NX0936-M01330|669.99|Intel N355|Intel UHD Graphics|8|128|14|1.39|C
Asus|ExpertBook BM1 15|BM1503CDA-XH53|90NX0821-M02JC0|699.99|AMD Ryzen 5 7535U|AMD Radeon 660M|8|256|15.6|1.6|
Asus|Chromebook CX14|CX1405CTA-DS388P-GR|90NX0936-M01370|709.99|Intel N355|Intel UHD Graphics|8|128|14|1.39|C
Lenovo|IdeaPad Slim 3i||83K4000QUS|749.99|Intel Core 5 210H|Intel Graphics|8|512|15.3||
Asus|Vivobook 15|F1504MA-SS51|90NB17I1-M01Z90|749.99|Intel Core 5 320|Intel Graphics|8|256|15.6|1.7|NU
Lenovo|IdeaPad 5i 2-in-1||83KS0012US|799.99|Intel Core Ultra 7 255U|Intel Graphics|16|1024|16||
Asus|Zenbook 14|UX3480QA-ZB|90NB19K2-M00FB0|799.99|Qualcomm Snapdragon X|Qualcomm Adreno GPU|8|256|14|1.3|AR
Dell|XPS 13|DX13260||849.99|Intel Core 5 320|Intel Graphics|8|512|13.4|1|
Dell|XPS 13|DX13260||899.99|Intel Core Ultra 7 355|Intel Graphics|16|512|13.4|1|
Asus|Vivobook 15|F1504MA-SS73|90NB17I1-M00W10|899.99|Intel Core 7 350|Intel Graphics|8|512|15.6|1.7|NU
Asus|Vivobook S14|S5408QA-DH51|90NB19B1-M00V50|899.99|Qualcomm Snapdragon X|Qualcomm Adreno GPU|8|256|14|1.28|NR
Asus|Vivobook S14 Flip|TP5408QA-DH51|90NB19P1-M005J0|949.99|Qualcomm Snapdragon X|Qualcomm Adreno GPU|8|256|14|1.39|AR
Lenovo|Chromebook m||83T0S0AC00|985|MediaTek Kompanio 540|Arm Mali-G57|8|64|14||C
Lenovo|ThinkBook 14 Gen 9||21UY000CUS|999|Intel Core 7 240H|Intel Graphics|16|512|14||U
Lenovo|Yoga 7 2-in-1||83JR0003US|999.99|AMD Ryzen AI 5 340|AMD Radeon 840M|16|1024|14||
Lenovo|IdeaPad Slim 3i||83UR0014US|999.99|Intel Core Ultra 7 355|Intel Graphics|16|512|15.3||U
Lenovo|Yoga 7 2-in-1||83JR0004US|999.99|AMD Ryzen AI 7 350|AMD Radeon 860M|16|1024|14||
Asus|Vivobook 16|M1607KA-DH54|90NB15F1-M00HT0|999.99|AMD Ryzen AI 5 330|Built-in graphics|16|512|16|1.89|N
Lenovo|IdeaPad 5i 2-in-1||83KR001TUS|1019.99|Intel Core Ultra 7 255U|Intel Graphics|16|512|14||
Lenovo|IdeaPad Slim 3x||83N30002US|1039.99|Qualcomm Snapdragon X|Qualcomm Adreno GPU|16|512|15.3||R
Dell|XPS 13|DX13260||1049.99|Intel Core 5 320|Intel Graphics|16|512|13.4|1|
Asus|ExpertBook P1 Business|P1403CVAY-XB54|90NX0871-M02SM0|1049.99|Intel Core 5 210H|Intel Graphics|16|512|14|1.4|
Asus|ExpertBook P1 Business|P1503CVAY-XB54|90NX0881-M03XC0|1049.99|Intel Core 5 210H|Intel Graphics|16|512|15.6|1.61|
Lenovo|ThinkPad E14 Gen 8||21Y80010US|1099|Intel Core 5 320|Intel Graphics|16|512|14||U
Lenovo|IdeaPad Pro 5||83JN000XUS|1099.99|AMD Ryzen AI 5 340|NVIDIA GeForce RTX 5050 8GB|16|512|16||
Asus|Vivobook 17|F1704VAP-ES77|90NB13X1-M00LM0|1099.99|Intel Core 7 150U|Intel Graphics|16|1024|17.3|2.1|NU
Lenovo|Yoga Slim 7x||83QR000BUS|1119.99|Qualcomm Snapdragon X2 Plus|Qualcomm Adreno GPU|16|1024|14||R
Lenovo|Yoga 7a 2-in-1||83TF0004US|1119.99|AMD Ryzen AI 5 430|AMD Radeon 840M|16|1024|16||
Lenovo|ThinkPad E14 Gen 7||21T9002HUS|1129|Intel Core 5 210H|Intel Graphics|16|512|14||U
Lenovo|ThinkPad P14s Gen 6||21QL0021US|1139|AMD Ryzen AI 7 PRO 350|AMD Radeon 860M|16|512|14||U
Lenovo|IdeaPad 5a 2-in-1||83UH0001US|1139.99|AMD Ryzen AI 5 430|AMD Radeon 840M|16|512|14||U
Lenovo|Yoga 7 2-in-1||83JU0000US|1139.99|AMD Ryzen AI 5 340|AMD Radeon 840M|16|1024|16||
Lenovo|IdeaPad 5i 2-in-1||83UL0002US|1139.99|Intel Core Ultra 5 322|Intel Graphics|16|512|15.3||U
Lenovo|ThinkBook 14 Gen 9||21UX000HUS|1149|Intel Core Ultra 7 355|Intel Graphics|16|512|14||U
Lenovo|IdeaPad 5i 2-in-1||83UG0001US|1149.99|Intel Core Ultra 7 355|Intel Graphics|16|1024|14||U
Lenovo|IdeaPad 5i 2-in-1||83KR000JUS|1149.99|Intel Core Ultra 5 225U|Intel Graphics|8|512|14||
Asus|TUF Gaming F17|FX707VJB-OB51|90NR0MY5-M004M0|1149.99|Intel Core 5 210H|NVIDIA GeForce RTX 3050 6GB|8|512|17.3|2.6|U
Asus|Vivobook S14|S3407AA-SS53|90NB1761-M00700|1149.99|Intel Core Ultra 5 325|Intel Graphics|16|512|14|1.4|A
Dell|XPS 13|DX13260||1199.99|Intel Core Ultra 7 355|Intel Graphics|16|1024|13.4|1|
Asus|Vivobook 16|F1605VAP-MS97|90NB13W2-M00W50|1199.99|Intel Core 9 270H|Intel Graphics|16|1024|16|1.88|AU
Lenovo|Yoga 7 2-in-1||83JU0004US|1219.99|AMD Ryzen AI 7 350|AMD Radeon 860M|16|1024|16||
Lenovo|IdeaPad Slim 3x||83N3005TUS|1249.99|Qualcomm Snapdragon X|Qualcomm Adreno GPU|16|512|15.3||R
Lenovo|IdeaPad Slim 5i||83J1002LUS|1249.99|Intel Core 5 210H|Intel Graphics|16|512|16||U
Asus|ExpertBook P1 Business|P1503CVAY-XB74|90NX0881-M03XD0|1249.99|Intel Core 7 240H|Intel Graphics|16|512|15.6|1.61|
Lenovo|Chromebook Plus||83MY0001US|1269.99|MediaTek Kompanio Ultra 910|Arm Immortalis|16|256|14||C
Asus|Vivobook 17|F1704MA-DS74|90NB17V2-M003K0|1299.99|Intel Core 7 350|Intel Graphics|16|512|17.3|2.1|NU
Asus|Vivobook S16|S3607AA-SS76T|90NB1732-M00BU0|1299.99|Intel Core Ultra 7 355|Intel Graphics|16|512|16|1.7|N
Asus|Vivobook 15|F1504MA-BS76|90NB17I2-M00LU0|1299.99|Intel Core 7 350|Intel Graphics|16|1024|15.6|1.7|NU
Lenovo|ThinkPad X13 Gen 7||21YH0016US|1309|Intel Core Ultra 5 325|Intel Graphics|16|512|13.3||
Lenovo|ThinkBook 14 Gen 9||21UY000DUS|1339|Intel Core 5 210H|Intel Graphics|16|512|14||U
Lenovo|ThinkBook 16 Gen 9||21US0004US|1339|Intel Core 5 210H|Intel Graphics|16|512|16||U
Asus|ExpertBook P5 G2 14|P5405CAA-XS54||1349.99|Intel Core Ultra 5 325|Intel Graphics|16|512|14|1.38|
Asus|ExpertBook B1||90NX0811-M00VE0|1369.99|Intel Core i7-1355U|Intel UHD Graphics|16|512|14|1.4|
Lenovo|ThinkPad X9 Aura Edition||21Q6002AUS|1399|Intel Core Ultra 5 226V|Intel Arc 130V|16|512|15.3||
Lenovo|ThinkPad P14s Gen 7||21X0000AUS|1399|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|16|512|14||U
Lenovo|IdeaPad Pro 5i||83JM001GUS|1399.99|Intel Core Ultra 7 255H|NVIDIA GeForce RTX 5050 8GB|16|1024|16||
Lenovo|IdeaPad 5a 2-in-1 Gen 11||83UM0003US|1399.99|AMD Ryzen AI 7 445|AMD Radeon 840M|16|1024|15.3||U
Lenovo|Slim 7i Aura Edition||83MC0000US|1399.99|Intel Core Ultra 5 226V|Intel Arc 130V|16|1024|14||
Dell|14 Plus|DB14250||1399.99|Intel Core Ultra 7 258V|Intel Arc Graphics|32|1024|14|1.55|
Asus|Vivobook 16|F1607CA-DS96|90NB15A1-M00MD0|1399.99|Intel Core Ultra 9 285H|Intel Graphics|16|1024|16|1.88|N
Asus|ExpertBook P5 G2 16|P5605CAA-XS54|90NX0AC1-M00H00|1399.99|Intel Core Ultra 5 325|Intel Graphics|16|512|16|1.79|
Asus|Vivobook S16|S3607NA-DB74|90NB17P5-M005V0|1399.99|Qualcomm Snapdragon X2 Elite|Qualcomm Adreno GPU|16|512|16|1.68|AR
Asus|ExpertBook A7 14|A7406CMA-DS74|90NX0AS2-M008C0|1399.99|Intel Core 7 350|Intel Graphics|16|512|14|1.2|
Asus|Vivobook 16|F1607CA-NS96|90NB15A2-M00MN0|1399.99|Intel Core Ultra 9 285H|Intel Graphics|16|1024|16|1.88|N
Lenovo|IdeaPad Slim 5x||83RL0000US|1419.99|Qualcomm Snapdragon X2 Plus|Qualcomm Adreno GPU|16|512|15.3||R
Dell|16 Plus|DB16250||1429.99|Intel Core Ultra 7 258V|Intel Arc Graphics|32|1024|16|1.87|
Lenovo|ThinkPad X9 14 Aura Edition||21QA0037US|1449|Intel Core Ultra 5 226V|Intel Arc 130V|16|512|14||
Dell|14 Plus|DB14250||1449.99|Intel Core Ultra 5 226V|Intel Arc Graphics|16|512|14|1.55|
Dell|16 Plus|DB16250||1459.99|Intel Core Ultra 7 256V|Intel Arc Graphics|16|1024|16|1.87|
Lenovo|ThinkPad E14 Gen 8||21Y8000XUS|1469|Intel Core 7 350|Intel Graphics|16|512|14||U
Lenovo|Yoga 7i 2-in-1 Aura Edition||83TC0006US|1469.99|Intel Core Ultra 5 322|Intel Graphics|16|1024|14||
Lenovo|ThinkPad E14 Gen 8||21Y2005DUS|1499|AMD Ryzen AI 7 345|AMD Radeon 840M|16|512|14||U
Dell|Alienware 16 Aurora|AC16250||1499.99|Intel Core 7 240H|NVIDIA GeForce RTX 5060|16|512|16|2.49|
Asus|Vivobook 16 Flip|TP3607AA-DS74T|90NB17B1-M004R0|1499.99|Intel Core Ultra 7 355|Intel Graphics|16|512|16|1.8|A
Asus|ExpertBook A7 14|A7406CMA-XS54|90NX0AS2-M00890|1499.99|Intel Core 5 320|Intel Graphics|16|512|14|1.2|
Asus|ExpertBook B1 15|B1503CVA-XB54||1499.99|Intel Core 5 120U|Intel UHD Graphics|16|512|15.6|1.64|
Lenovo|ThinkPad T16 Gen 5||21WX0003US|1519|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|16|512|16||U
Lenovo|ThinkBook 16 Gen 9||21US0003US|1539|Intel Core 7 240H|Intel Graphics|16|512|16||U
Lenovo|ThinkBook 16 Gen 9||21UR0009US|1549|Intel Core Ultra 5 325|Intel Graphics|16|512|16||U
Lenovo|ThinkPad T14 Gen 7||21WV0007US|1549|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|16|512|14||U
Asus|TUF Gaming A16|FA608UHI-OB73|90NR0KS1-M00DZ0|1549.99|AMD Ryzen 7 260|NVIDIA GeForce RTX 5050 8GB|16|512|16|2.2|U
Lenovo|ThinkBook 14 Gen 9||21UX000GUS|1559|Intel Core Ultra 5 325|Intel Graphics|16|512|14||U
Lenovo|ThinkPad E16 Gen 3||21ST0005US|1559|AMD Ryzen 5 230|AMD Radeon 760M|16|512|16||U
Asus|ExpertBook CX54 Chromebook Plus 14|CX5403CMA-DB562|90NX0791-M01RC0|1569.99|Intel Core Ultra 5 115U|Intel Graphics|16|512|14|1.3|C
Lenovo|ThinkPad L14 Gen 6||21S8001UUS|1579|AMD Ryzen 7 PRO 250|AMD Radeon 780M|16|512|14||U
Lenovo|IdeaPad 5i 2-in-1||83UL0005US|1579.99|Intel Core Ultra 7 355|Intel Graphics|32|1024|15.3||U
Dell|14 Plus|DB14250||1579.99|Intel Core Ultra 7 256V|Intel Arc Graphics|16|1024|14|1.55|
Lenovo|ThinkPad T16 Gen 5||21WT0068US|1589|Intel Core Ultra 7 355|Intel Graphics|16|512|16||
Lenovo|ThinkPad E16 Gen 3||21TF001NUS|1599|Intel Core 5 210H|Intel Graphics|16|512|16||U
Asus|ExpertBook B5 14|B5404CMA-XS74|90NX06R1-M002E0|1599.99|Intel Core Ultra 7 155H|Intel Arc Graphics|16|512|14|1.29|U
Asus|ExpertBook CX54 Chromebook Plus 14|CX5403CMA-DB562-T|90NX0791-M01RD0|1599.99|Intel Core Ultra 5 115U|Intel Graphics|16|512|14|1.3|C
Asus|Vivobook S16|S3607NA-DS76|90NB17P5-M00440|1599.99|Qualcomm Snapdragon X2 Elite|Qualcomm Adreno GPU|16|1024|16|1.68|AR
Lenovo|ThinkPad E16 Gen 3||21SR0032US|1609|Intel Core Ultra 5 225U|Intel Graphics|16|512|16||U
Lenovo|ThinkPad E14 Gen 8||21Y8006LUS|1619|Intel Core 7 350|Intel Graphics|24|512|14||U
Dell|16 Plus|DB16250||1629.99|Intel Core Ultra 7 256V|Intel Arc Graphics|16|1024|16|1.87|
Asus|ExpertBook B3 14|B3406CCA-XS54|90NX0AP2-M001Y0|1629.99|Intel Core Ultra 5 225H|Intel Graphics|16|512|14|1.44|
Lenovo|ThinkPad L14 Gen 6||21S6003NUS|1639|Intel Core Ultra 5 225U|Intel Graphics|16|512|14||U
Lenovo|ThinkPad E14 Gen 8||21Y6001GUS|1639|Intel Core Ultra 5 325|Intel Graphics|16|512|14||U
Asus|ExpertBook B5 14|B5405CCA-XS76|90NX08I1-M00M20|1639.99|Intel Core Ultra 7 255H|Intel Graphics|32|512|14|1.38|U
Asus|ExpertBook B3405 14|B3406CCA-XS74|90NX08L1-M00WE0|1639.99|Intel Core Ultra 7 255H|Intel Graphics|16|512|14|1.45|
Lenovo|ThinkBook 14 Gen 8||21SJ00P0US|1644|Intel Core Ultra 9 185H|Intel Arc Graphics|16|512|14||U
Lenovo|ThinkPad E16 Gen 4||21YC001MUS|1659|Intel Core Ultra 5 325|Intel Graphics|16|512|16||U
Lenovo|ThinkPad E16 Gen 3||21TF003FUS|1699|Intel Core 7 240H|Intel Graphics|16|512|16||U
Asus|Vivobook S16|S3607NA-DS79|90NB17P5-M00450|1699.99|Qualcomm Snapdragon X2 Elite|Qualcomm Adreno GPU|32|1024|16|1.68|AR
Asus|Vivobook S14|S3407AA-DS77|90NB1762-M005X0|1699.99|Intel Core Ultra 7 355|Intel Graphics|16|1024|14|1.4|A
Lenovo|ThinkPad T14s Gen 7||21YU0027US|1709|Intel Core Ultra 5 325|Intel Graphics|16|512|14||
Lenovo|ThinkPad E14 Gen 7||21T0000CUS|1729|AMD Ryzen 7 250|AMD Radeon 780M|16|1024|14||U
Lenovo|ThinkPad L16 Gen 2||21SC001AUS|1729|AMD Ryzen 7 PRO 250|AMD Radeon 780M|16|512|16||U
Asus|ExpertBook B3 14|B3405CAA-XS54|90NX0A01-M00230|1739.99|Intel Core Ultra 5 325|Intel Graphics|16|512|14|1.45|
Dell|14|DC14250||1749.99|Intel Core 7 150U|Intel Graphics|32|1024|14|1.56|
Asus|Zenbook 14|UX3405CA-ES99T|90NB14W4-M022F0|1799.99|Intel Core Ultra 9 285H|Intel Arc Graphics|32|1024|14|1.2|A
Asus|Vivobook 16 Flip|TP3607AA-DS79T|90NB17B1-M004T0|1799.99|Intel Core Ultra 7 355|Intel Graphics|32|1024|16|1.8|A
Asus|Vivobook S16|S3607AA-DS99T|90NB1732-M009V0|1799.99|Intel Core Ultra 9 386H|Intel Graphics|16|1024|16|1.7|N
Asus|ROG Strix G16|G615JHR-DB73||1799.99|Intel Core i7-14650HX|NVIDIA GeForce RTX 5050|64|512|16|2.65|
Asus|TUF Gaming A16|FA608UMI-NB73|90NR0KV1-M00FB0|1799.99|AMD Ryzen 7 260|NVIDIA GeForce RTX 5060 8GB|16|512|16|2.2|U
Asus|ROG Strix G16|G615JHR-DB73|90NR0LL1-M00740|1799.99|Intel Core i7-14650HX|NVIDIA GeForce RTX 5050|64|512|16|2.65|
Asus|Zenbook A16|UX3607QA-PS76|90NB18L1-M00280|1799.99|Qualcomm Snapdragon X|Qualcomm Adreno GPU|32|1024|16|1.1|AR
Asus|Vivobook 18|M1807GA-DB99|90NB17Y1-M006D0|1799.99|AMD Ryzen AI 9 465|AMD Radeon Graphics|16|1024|18|2.6|
Asus|Zenbook 14|UX3480AA-PB97T|90NB1943-M00PC0|1799.99|Intel Core Ultra 9 386H|Intel Graphics|24|512|14|1.3|A
Lenovo|ThinkPad E14 Gen 8||21Y6001HUS|1809|Intel Core Ultra 7 355|Intel Graphics|16|512|14||U
Lenovo|LOQ||83JG000JUS|1835.99|AMD Ryzen 5 220|NVIDIA GeForce RTX 5050 8GB|16|512|15.6||U
Lenovo|ThinkPad T14s 2-in-1 Gen 2||21YY0018US|1859|Intel Core Ultra 7 365|Intel Graphics|16|512|14||
Lenovo|Yoga Slim 7i Ultra Aura Edition||83QK0000US|1859.99|Intel Core Ultra 7 355|Intel Graphics|32|1024|14||
Lenovo|ThinkPad E16 Gen 4||21YC001NUS|1889|Intel Core Ultra 7 355|Intel Graphics|16|512|16||U
Lenovo|Legion 5 Gen 10||83F10005US|1899.99|AMD Ryzen AI 7 350|NVIDIA GeForce RTX 5070 8GB|16|1024|15.1||U
Asus|Zenbook DUO|UX8406CA-DB91T|90NB14X1-M00WX0|1899.99|Intel Core Ultra 9 285H|Intel Arc Graphics|16|512|14|1.65|A
Asus|Vivobook 14 Flip|TP3407AA-DS96T|90NB17C1-M00630|1899.99|Intel Core Ultra 9 386H|Intel Graphics|32|1024|14|1.57|A
Lenovo|ThinkBook 14 Gen 9||21UX000JUS|1904|Intel Core Ultra 7 355|Intel Graphics|32|512|14||U
Asus|ExpertBook B5 Flip 14|B5406FMA-XS54T-S||1979.99|Intel Core 5 320|Intel Graphics|16|512|14|1.34|
Lenovo|LOQ||83JG000FUS|1987.99|AMD Ryzen 7 250|NVIDIA GeForce RTX 5050 8GB|16|1024|15.6||U
Asus|Zenbook A14|UX3407NA-PS77|90NB1711-M008X0|1999.99|Qualcomm Snapdragon X2 Elite|Qualcomm Adreno GPU|32|1024|14|0.99|AR
Asus|Zenbook S16|UM5606GA-XS79T|90NB17H4-M00KA0|1999.99|AMD Ryzen AI 7 445|AMD Radeon Graphics|32|1024|16|1.5|A
Asus|Zenbook S14|UX5406AA-XS79T|90NB16Q5-M00E00|1999.99|Intel Core Ultra 7 356H|Intel Graphics|32|1024|14|1.2|A
Lenovo|LOQ||83JH000GUS|2010.99|Intel Core i5-13450HX|NVIDIA GeForce RTX 5050 8GB|16|1024|17.3||U
Lenovo|ThinkPad E14 Gen 7||21U200BSUS|2029|Intel Core Ultra 7 258V|Intel Arc 140V|32|1024|14||
Lenovo|Legion 5i Gen 10||83F00006US|2031.99|Intel Core Ultra 7 255HX|NVIDIA GeForce RTX 5070 8GB|16|1024|15.1||U
Lenovo|ThinkPad X1 Carbon Gen 14 Aura Edition||21V7006DUS|2049|Intel Core Ultra 5 335|Intel Graphics|32|512|14||
Lenovo|Slim 7i Aura Edition||83QN0000US|2049.99|Intel Core Ultra 7 355|Intel Graphics|32|1024|14||
Asus|ROG Strix G18|G814FM-DS95|90NR0KZ8-M002Z0|2049.99|AMD Ryzen 9 9955HX|NVIDIA GeForce RTX 5060|16|2048|18|3|U
Lenovo|ThinkPad T14 Gen 7||21WN00BVUS|2059|Intel Core Ultra 5 325|Intel Graphics|16|512|14||
Lenovo|Legion 5i Gen 11||83VK0003US|2075.99|Intel Core Ultra 7 251HX|NVIDIA GeForce RTX 5060 8GB|16|1024|15.3||U
Dell|Alienware 16X Aurora|AC16251||2079.99|Intel Core Ultra 7 270HX Plus|NVIDIA GeForce RTX 5060|16|512|16|2.57|
Dell|16 Plus|DB16250||2079.99|Intel Core Ultra 7 258V|Intel Arc Graphics|32|1024|16|1.87|
Lenovo|ThinkPad E16 Gen 4||21YC0091US|2089|Intel Core Ultra 7 355|Intel Graphics|24|512|16||U
Lenovo|Yoga Slim 7x||83QR0000US|2099.99|Qualcomm Snapdragon X2 Elite|Qualcomm Adreno GPU|32|1024|14||R
Dell|Alienware 16 Aurora|AC16250||2099.99|Intel Core 7 240H|NVIDIA GeForce RTX 4050|16|1024|16|2.49|
Asus|ExpertBook B5 Flip 14|B5406FMA-XS74T-S||2099.99|Intel Core 7 350|Intel Graphics|16|512|14|1.34|
Asus|ExpertBook CX54 Chromebook Plus 14|CX5403CMA-DB722|90NX0791-M010T0|2139.99|Intel Core Ultra 7 155U|Intel Graphics|32|512|14|1.3|C
Lenovo|Legion 5a Gen 11||83Q60001US|2169.99|AMD Ryzen AI 9 465|NVIDIA GeForce RTX 5060 8GB|16|1024|15.3||U
Lenovo|Legion Pro 5i Gen 10||83NN0039US|2189.99|Intel Core i7-14650HX|NVIDIA GeForce RTX 5060 8GB|16|1024|16||U
Lenovo|Yoga 7i 2-in-1 Aura Edition||83TE0002US|2199.99|Intel Core Ultra 7 355|Intel Graphics|24|1024|16||
Dell|XPS 13|DX13260||2199.99|Intel Core Ultra 7 355|Intel Graphics|32|1024|13.4|1|
Asus|TUF Gaming A14|FA401EA-DS96|90NR0PM1-M000M0|2199.99|AMD Ryzen AI Max+ 392|AMD Radeon 8060S|32|1024|14|1.48|
Asus|ExpertBook CX54 Chromebook Plus|CX5403CMA-DB588|90NX0791-M01EX0|2199.99|Intel Core Ultra 7 155U|Intel Graphics|32|512|14|1.3|C
Asus|Zenbook A16|UX3607OA-XS99|90NB17W1-M004S0|2199.99|Qualcomm Snapdragon X2 Elite Extreme|Qualcomm Adreno GPU|48|1024|16|1.2|AR
Asus|TUF Gaming A18|FA808PP-NB94|90NR0MG1-M000S0|2199.99|AMD Ryzen 9 8940HX|NVIDIA GeForce RTX 5070 8GB|16|1024|18|2.7|U
Asus|ROG Strix G16|G615JMR-DS94|90NR0LB1-M000N0|2199.99|Intel Core i9-14900HX|NVIDIA GeForce RTX 5060|16|1024|16|2.65|U
Lenovo|Legion 5 Gen 10||83M00002US|2226.99|AMD Ryzen 7 260|NVIDIA GeForce RTX 5060 8GB|16|1024|15.1||U
Dell|16 Plus|DB16250||2229.99|Intel Core Ultra 7 258V|Intel Arc Graphics|32|1024|16|1.87|
Dell|Alienware 16 Aurora|AC16250||2249.99|Intel Core 7 240H|NVIDIA GeForce RTX 5050|16|1024|16|2.49|
Lenovo|ThinkPad P16s Gen 4||21QR001VUS|2259|AMD Ryzen AI 7 PRO 350|AMD Radeon 860M|16|512|16||U
Lenovo|ThinkPad E14 Gen 8||21Y8000YUS|2259|Intel Core 7 350|Intel Graphics|32|1024|14||U
Asus|Zenbook S16|UM5606GA-PS99T|90NB17H4-M00KC0|2299.99|AMD Ryzen AI 9 HX 470|Built-in graphics|32|1024|16|1.5|A
Razer|Blade 14||RZ09-05305ES3-R3U1|2299.99|AMD Ryzen AI 9 365|NVIDIA GeForce RTX 5060|16|1024|14||
Asus|ExpertBook B3 16|B3605CAA-XB75|90NX0A11-M00HC0|2339.99|Intel Core Ultra 7 355|Intel Graphics|32|512|16|1.83|
Lenovo|ThinkPad T14 Gen 7||21WN005SUS|2359|Intel Core Ultra 7 365|Intel Graphics|32|1024|14||
Lenovo|Legion 5i Gen 10||83F00005US|2373.99|Intel Core Ultra 7 255HX|NVIDIA GeForce RTX 5060 8GB|16|512|15.1||U
Lenovo|Legion 7 Gen 11||83Q80003US|2389.99|AMD Ryzen AI 9 HX 470|NVIDIA GeForce RTX 5060 8GB|32|1024|16||
Asus|ROG Strix G16|G614FP-TB94|90NR0L47-M00750|2399.99|AMD Ryzen 9 9955HX|NVIDIA GeForce RTX 5070|16|1024|16|2.5|U
Asus|ROG Flow Z13 2-in-1 Gaming Tablet|GZ302EA-XS96|90NR0JY1-M00EC0|2399.99|AMD Ryzen AI Max+ 395|AMD Radeon 8060S|32|1024|13.4|1.2|
Asus|TUF Gaming F16|FX608LPG-BB94|90NR0K11-M000Y0|2399.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 8GB|16|1024|16|2.2|U
Razer|Blade 16||RZ09-05285EN3-R3U1|2399.99|AMD Ryzen AI 9 365|NVIDIA GeForce RTX 5060|16|1024|16||
Lenovo|ThinkPad P14s Gen 7||21X00004US|2419|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|32|1024|14||U
Lenovo|ThinkPad T14 Gen 7||21WN00BUUS|2449|Intel Core Ultra 7 365|Intel Graphics|32|1024|14||
Asus|ExpertBook P5 G2 14|PM5406CGA-XS96|90NX0AA1-M003A0|2459.99|AMD Ryzen AI 9 HX 470|AMD Radeon 890M|32|1024|14|1.29|
Lenovo|ThinkPad X9 15p Aura Edition||21VV002AUS|2469|Intel Core Ultra X7 358H|Intel Arc B390|32|1024|15.3||
Lenovo|ThinkPad E16 Gen 3||21TF006XUS|2499|Intel Core 7 240H|Intel Graphics|32|1024|16||U
Lenovo|Yoga 9i 2-in-1 Aura Edition||83SE0000US|2499.99|Intel Core Ultra 7 355|Intel Graphics|32|1024|14||
Asus|ROG Zephyrus G14|GA403UP-CB94|90NR0LV1-M00270|2499.99|AMD Ryzen 9 270|NVIDIA GeForce RTX 5070|16|1024|14|1.5|
Asus|ROG Strix Scar 17 SE|G733CX-XS97|90NR08S3-M000K0|2499.99|Intel Core i9-12950HX|NVIDIA GeForce RTX 3080 Ti|32|1024|17.3|3|U
Asus|ExpertBook P5 G2 16|PM5606CGA-XS96|90NX0AB1-M002E0|2499.99|AMD Ryzen AI 9 HX 470|AMD Radeon 890M|32|1024|16|1.62|
Asus|ROG Strix G18|G815JPR-SB94|90NR0LM1-M00630|2499.99|Intel Core i9-14900HX|NVIDIA GeForce RTX 5070|64|1024|18|3.2|
Asus|ProArt PZ14|HT7407NA-PB99T|90NB1861-M002T0|2499.99|Qualcomm Snapdragon X2 Elite|Qualcomm Adreno GPU|32|1024|14|0.79|AR
Lenovo|ThinkPad P16s Gen 5||21XG003DUS|2529|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|64|2048|16||
Lenovo|ThinkPad T14s Gen 7||21YU0028US|2549|Intel Core Ultra 7 365|Intel Graphics|32|1024|14||
Dell|Alienware 16X Aurora|AC16251||2549.99|Intel Core Ultra 7 270HX Plus|NVIDIA GeForce RTX 5060|16|1024|16|2.57|
Dell|Alienware 16X Aurora|AC16251||2579.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5060|32|1024|16|2.57|
Lenovo|ThinkPad P14s Gen 7||21XJ0037US|2599|Intel Core Ultra 7 356H|NVIDIA RTX PRO 500 6GB|32|1024|14.5||
Lenovo|Legion Pro 5i Gen 10||83F300BBUS|2619.99|Intel Core Ultra 7 251HX|NVIDIA GeForce RTX 5070 12GB|32|1024|16||U
Lenovo|ThinkPad T14s Gen 7||21YW001KUS|2639|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|32|1024|14||
Asus|ExpertBook B3 14|BM3406CGAZ-XV76|90NX0AD1-M002A0|2639.99|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|32|1024|14|1.41|
Lenovo|Legion 5 Gen 10||83F10002US|2647.99|AMD Ryzen AI 7 350|NVIDIA GeForce RTX 5060 8GB|32|1024|15.1||U
Dell|Alienware 16X Aurora|AC16251||2649.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070|32|512|16|2.57|
Dell|Alienware 16 Aurora|AC16250||2649.99|Intel Core 9 270H|NVIDIA GeForce RTX 5070|16|1024|16|2.49|
Lenovo|Legion Pro 5i Gen 10||83F300BAUS|2666.99|Intel Core Ultra 7 251HX|NVIDIA GeForce RTX 5060 8GB|16|1024|16||U
Asus|ExpertBook B3 16|BM3606CGAZ-XV76|90NX0AE1-M000Z0|2679.99|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|32|1024|16|1.76|
Dell|Alienware 16 Aurora|AC16250||2699.99|Intel Core 7 240H|NVIDIA GeForce RTX 5060|32|1024|16|2.49|
Asus|Zenbook DUO|UX8407AA-DS99T|90NB16V1-M00J80|2699.99|Intel Core Ultra 9 386H|Intel Graphics|32|1024|14|1.65|A
Lenovo|ThinkPad P14s Gen 7||21XJ0039US|2709|Intel Core Ultra 7 356H|NVIDIA RTX PRO 500 6GB|64|2048|14.5||
Lenovo|ThinkPad P16s Gen 5||21XG003HUS|2749|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|32|1024|16||
Lenovo|ThinkPad P16s Gen 4||21QV004KUS|2749|Intel Core Ultra 7 255H|NVIDIA RTX PRO 500 6GB|64|2048|16||U
Asus|ROG Strix G18|G815JPR-IS96|90NR0LM1-M00070|2799.99|Intel Core i9-14900HX|NVIDIA GeForce RTX 5070|64|1024|18|3.2|
Asus|ProArt PX13 13||90NB17X1-M008S0|2799.99|AMD Ryzen AI Max+ 395|AMD Radeon Graphics|64|1024|13.3|1.39|A
Lenovo|ThinkPad X9 Aura Edition||21Q6002BUS|2829|Intel Core Ultra 7 268V|Intel Arc 140V|32|1024|15.3||
Lenovo|Legion Pro 5 Gen 10||83F20027US|2870.99|AMD Ryzen 9 9955HX|NVIDIA GeForce RTX 5060 8GB|16|2048|16||U
Asus|ROG Strix SCAR 17|G733PY-XS96|90NR0DB4-M000A0|2899.99|AMD Ryzen 9 7945HX|NVIDIA GeForce RTX 4090|32|1024|17.3|3|U
Asus|Zenbook DUO|UX8407AA-PSX9T|90NB16V1-M00J90|2899.99|Intel Core Ultra X9 388H|Intel Arc Graphics|32|1024|14|1.65|A
Lenovo|ThinkPad P16s Gen 5||21XG002XUS|2909|AMD Ryzen AI 7 PRO 450|NVIDIA RTX PRO 1000 8GB|64|2048|16||
Lenovo|ThinkPad T16 Gen 5||21WT000EUS|2929|Intel Core Ultra 7 365|Intel Graphics|32|1024|16||
Asus|ExpertBook B5 14|B5405CAA-XS76T|90NX0A21-M00450|2939.99|Intel Core Ultra 7 356H|Intel Graphics|32|1024|14|1.38|
Asus|ExpertBook B5 16|B5605CAA-XS76T|90NX09Z1-M002M0|2959.99|Intel Core Ultra 7 356H|Intel Graphics|32|1024|16|1.79|
Razer|Blade 16||RZ09-05286EN3-R3U1|2999.99|AMD Ryzen AI 9 365|NVIDIA GeForce RTX 5070|32|1024|16||
Lenovo|ThinkPad P14s Gen 6||21QT0025US|3009|Intel Core Ultra 7 255H|NVIDIA RTX PRO 500 6GB|64|2048|14.5||U
Lenovo|ThinkPad P14s Gen 6||21QT0023US|3029|Intel Core Ultra 7 265H|NVIDIA RTX PRO 1000 8GB|64|2048|14.5||U
Lenovo|ThinkPad P14s Gen 6||21QL001WUS|3039|AMD Ryzen AI 7 PRO 350|AMD Radeon 860M|32|1024|14||U
Lenovo|ThinkPad P16s Gen 4||21QR0020US|3049|AMD Ryzen AI 7 PRO 350|AMD Radeon 860M|32|1024|16||U
Asus|ExpertBook B5 14|B5405CAA-XB76||3059.99|Intel Core Ultra 7 356H|Intel Graphics|32|1024|14|1.38|
Lenovo|ThinkPad P14s Gen 7||21XJ0038US|3119|Intel Core Ultra 7 366H|NVIDIA RTX PRO 1000 8GB|64|2048|14.5||
Asus|ExpertBook B5 16|B5605CAA-XB76||3119.99|Intel Core Ultra 7 356H|Intel Graphics|32|1024|16|1.79|
Lenovo|ThinkPad P16s Gen 4||21QV002HUS|3139|Intel Core Ultra 7 255H|NVIDIA RTX PRO 500 6GB|96|2048|16||U
Lenovo|ThinkPad T1g Gen 8||21TD000KUS|3149|Intel Core Ultra 9 285H|NVIDIA GeForce RTX 5070 8GB|64|2048|16||
Lenovo|Legion Pro 5i Gen 10||83LU0007US|3189.99|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5070 Ti 12GB|32|1024|16||U
Lenovo|ThinkPad T16g Gen 3||21V50017US|3219|Intel Core Ultra 7 255HX|NVIDIA GeForce RTX 5080 16GB|32|1024|16||U
Lenovo|Legion 7i Gen 10||83KY0001US|3287.99|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5070 8GB|32|1024|16||U
Dell|Alienware 16X Aurora|AC16251||3299.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070|32|1024|16|2.57|
Asus|ROG Strix G16|G615FR-DB96|90NR0NK7-M00NR0|3299.99|AMD Ryzen 9 9955HX3D|NVIDIA GeForce RTX 5070 Ti|32|1024|16|2.5|U
Asus|ROG Strix G18|G815LR-DB96|90NR0LT1-M00KA0|3299.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 Ti|32|1024|18|3.2|U
Lenovo|ThinkPad X1 2-in-1 Gen 11 Aura Edition||21V9001AUS|3349|Intel Core Ultra 7 365|Intel Graphics|32|1024|14||
Lenovo|ThinkPad P1 Gen 7||21KV0046US|3389|Intel Core Ultra 7 165H|NVIDIA RTX 3000 Ada 8GB|32|2048|16||
Lenovo|ThinkPad P16s Gen 4||21QR001EUS|3399|AMD Ryzen AI 7 PRO 350|AMD Radeon 860M|32|1024|16||U
Lenovo|Yoga Pro 9i Aura Edition||83L00001US|3399.99|Intel Core Ultra 9 285H|NVIDIA GeForce RTX 5060 8GB|32|1024|16||
Lenovo|ThinkPad P14s Gen 6||21QT0024US|3449|Intel Core Ultra 7 265H|NVIDIA RTX PRO 1000 8GB|96|2048|14.5||U
Lenovo|ThinkPad T16g Gen 3||21V50016US|3479|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5090 24GB|64|2048|16||U
Asus|ROG Strix G16|G615LW-MB96|90NR0LG1-M00F30|3499.99|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5080|32|1024|16|2.65|U
Razer|Blade 16||RZ09-05817EN3-R3U1|3499.99|Intel Core Ultra 9 386H|NVIDIA GeForce RTX 5070 Ti|32|1024|16||
Lenovo|ThinkPad P14s Gen 7||21XJ003AUS|3539|Intel Core Ultra 9 386H|NVIDIA RTX PRO 1000 8GB|96|2048|14.5||
Dell|Alienware 16X Aurora|AC16251||3549.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 Ti|32|1024|16|2.57|
Lenovo|ThinkPad X1 Carbon Gen 14 Aura Edition||21V7006GUS|3579|Intel Core Ultra 7 365|Intel Graphics|32|1024|14||
Lenovo|ThinkPad P14s Gen 7||21X00007US|3579|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|64|1024|14||U
Lenovo|ThinkPad P14s Gen 7||21X0000EUS|3589|AMD Ryzen AI 9 HX PRO 470|AMD Radeon 890M|64|1024|14||U
Asus|ROG Zephyrus G14|GU405AR-XB96|90NR0P94-M00450|3599.99|Intel Core Ultra 9 386H|NVIDIA GeForce RTX 5070 Ti|32|1024|14|1.58|
Asus|ExpertBook Ultra 14|B9406CAA-XSP76T-GR|90NX09J1-M011S0|3599.99|Intel Core Ultra X7 358H|Intel Arc B390|32|1024|14|0.99|
Asus|ROG Zephyrus G14|GU405AR-XB96|90NR0P94-M005V0|3599.99|Intel Core Ultra 9 386H|NVIDIA GeForce RTX 5070 Ti|32|1024|14|1.58|
Asus|ExpertBook Ultra 14|B9406CAA-XSP76T||3599.99|Intel Core Ultra X7 358H|Intel Arc B390|32|1024|14|0.99|
Lenovo|ThinkPad P16s i Gen 5||21XE003CUS|3649|Intel Core Ultra 7 366H|NVIDIA RTX PRO 1000 8GB|96|2048|16||
Lenovo|ThinkPad P1 Gen 8||21Q80026US|3649|Intel Core Ultra 9 285H|NVIDIA RTX PRO 2000 8GB|64|2048|16||
Lenovo|ThinkPad P16s Gen 4||21QV004NUS|3659|Intel Core Ultra 7 265H|NVIDIA RTX PRO 1000 8GB|96|2048|16||U
Lenovo|ThinkPad T1g Gen 9||21UG000CUS|3659|Intel Core Ultra 7 366H|NVIDIA GeForce RTX 5060 8GB|64|2048|16||
Lenovo|Legion 7i Gen 10||83KY0002US|3672.99|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5070 8GB|32|2048|16||U
Dell|Alienware 16X Aurora|AC16251||3699.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 Ti|32|2048|16|2.57|
Asus|ROG Zephyrus G16|GU606AR-XB96|90NR0PC1-M006M0|3699.99|Intel Core Ultra 9 386H|NVIDIA GeForce RTX 5070 Ti|32|1024|16|1.95|
Asus|ProArt P14|H7407BA-XB97T|90NB16H3-M00EN0|3699.99|NVIDIA RTX Spark N1X|NVIDIA RTX Spark graphics|48|1024|14|1.48|AR
Asus|ROG Zephyrus G16|GU606AR-XB96|90NR0PC1-M007U0|3699.99|Intel Core Ultra 9 386H|NVIDIA GeForce RTX 5070 Ti|32|1024|16|1.95|
Lenovo|ThinkPad P1 Gen 9||21UE000SUS|3919|Intel Core Ultra X7 368H|Intel Arc B390|32|1024|16||
Lenovo|ThinkPad T1g Gen 8||21TD0015US|3939|Intel Core Ultra 7 265H|NVIDIA GeForce RTX 5070 8GB|64|2048|16||
Lenovo|ThinkPad P14s Gen 6||21QT0022US|3949|Intel Core Ultra 7 255H|NVIDIA RTX PRO 500 6GB|32|1024|14.5||U
Lenovo|ThinkPad P14s Gen 6||21QL0020US|3999|AMD Ryzen AI 7 PRO 350|AMD Radeon 860M|64|1024|14||U
Asus|ProArt P16|H7606WP-PB99T|90NB15K1-M00RP0|3999.99|AMD Ryzen AI 9 HX 370|NVIDIA GeForce RTX 5070|64|2048|16|1.85|A
Razer|Blade 16||RZ09-05818EN3-R3U1|3999.99|Intel Core Ultra 9 386H|NVIDIA GeForce RTX 5080|32|1024|16||
Lenovo|ThinkPad P14s Gen 6||21RV000NUS|4029|AMD Ryzen AI 9 HX PRO 370|AMD Radeon 890M|64|1024|14||U
Lenovo|ThinkPad T16g Gen 3||21V50014US|4039|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5090 24GB|128|4096|16||U
Lenovo|ThinkPad P16s Gen 5||21XG0034US|4039|AMD Ryzen AI 9 HX PRO 470|NVIDIA RTX PRO 2000 8GB|96|2048|16||
Lenovo|ThinkPad P1 Gen 8||21Q80025US|4139|Intel Core Ultra 7 265H|NVIDIA RTX PRO 2000 8GB|64|2048|16||
Lenovo|ThinkPad P16s i Gen 5||21XE0043US|4149|Intel Core Ultra 9 386H|NVIDIA RTX PRO 2000 8GB|96|2048|16||
Asus|ROG Strix SCAR 18|G835LWG-DB96|90NR0LI1-M00D70|4299.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5080|32|1024|18|3.7|
Asus|ROG Strix SCAR 16|G635LX-DS96|90NR0L81-M00BB0|4299.99|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5090|32|1024|16|2.8|U
Dell|Pro Precision 7 Series 16|PW716260||4319|Intel Core Ultra 7 356H|NVIDIA RTX PRO 1000|32|1024|16|2.17|
Lenovo|ThinkPad P16s Gen 4||21RX000MUS|4329|AMD Ryzen AI 9 HX PRO 370|AMD Radeon 890M|64|1024|16||U
Asus|ProArt P16|H7607BA-PB97T|90NB16A3-M00SA0|4499.99|NVIDIA RTX Spark N1X|NVIDIA RTX Spark graphics|64|1024|16|1.77|AR
Asus|ROG Zephyrus Duo|GX651AR-DB96|90NR0NR2-M003P0|4499.99|Intel Core Ultra 9 386H|NVIDIA GeForce RTX 5070 Ti|32|1024|16|2.82|
Asus|ROG Strix SCAR 16|G635LX-XS97|90NR0L81-M005P0|4499.99|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5090|32|2048|16|2.8|U
Lenovo|ThinkPad T16g Gen 3||21V50013US|4549|Intel Core Ultra 7 255HX|NVIDIA GeForce RTX 5080 16GB|64|2048|16||U
Lenovo|Legion Pro 7 Gen 10||83RU0002US|4562.99|AMD Ryzen 9 9955HX|NVIDIA GeForce RTX 5070 Ti 12GB|32|2048|16||U
Lenovo|ThinkPad T1g Gen 8||21TD000LUS|4649|Intel Core Ultra 7 255H|NVIDIA GeForce RTX 5060 8GB|32|1024|16||
Razer|Blade 16||RZ09-05818EN4-R3U1|4699.99|Intel Core Ultra 9 386H|NVIDIA GeForce RTX 5080|64|1024|16||
Asus|ROG Zephyrus G16|GU606AW-XB97|90NR0PG1-M007V0|4799.99|Intel Core Ultra 9 386H|NVIDIA GeForce RTX 5080|64|1024|16|1.95|
Lenovo|Legion Pro 7i Gen 10||83F50080US|4814.99|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5080 16GB|32|1024|16||U
Razer|Blade 16||RZ09-05819EN4-R3U1|4899.99|Intel Core Ultra 9 386H|NVIDIA GeForce RTX 5090|32|2048|16||
Lenovo|ThinkPad T1g Gen 8||21TD0014US|4929|Intel Core Ultra 7 265H|NVIDIA GeForce RTX 5060 8GB|64|2048|16||
Asus|ROG Strix SCAR 18|G835LXG-DB96|90NR0LF1-M00WU0|4999.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5090|32|1024|18|3.73|A
Lenovo|Legion Pro 7i Gen 10||83F500M0US|5094.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5080 16GB|32|1024|16||U
Lenovo|ThinkPad T1g Gen 9||21UG000EUS|5179|Intel Core Ultra 7 356H|NVIDIA GeForce RTX 5060 8GB|32|1024|16||
Asus|ROG Strix SCAR 18|G835LXG-XB97||5299.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5090|32|2048|18|3.73|
Lenovo|ThinkPad T1g Gen 9||21UG000BUS|5349|Intel Core Ultra 7 366H|NVIDIA GeForce RTX 5070 12GB|64|2048|16||
Lenovo|Legion Pro 7i Gen 10||83F50014US|5454.99|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5080 16GB|32|2048|16||U
Lenovo|Legion Pro 7i Gen 10||83F500JSUS|5471.99|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5080 16GB|32|2048|16||U
Asus|ROG Zephyrus Duo|GX651AX-DB96|90NR0NT2-M005U0|5499.99|Intel Core Ultra 9 386H|NVIDIA GeForce RTX 5090|32|1024|16|2.82|
Asus|ProArt P16||90NB17E1-M004E0|5499.99|AMD Ryzen AI 9 HX 370|NVIDIA GeForce RTX 5090|64|2048|16|1.95|A
Razer|Blade 16||RZ09-05819EN9-R3U1|5599.99|Intel Core Ultra 9 386H|NVIDIA GeForce RTX 5090|64|2048|16||
Lenovo|ThinkPad T16g Gen 3||21V50015US|5939|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5090 24GB|128|4096|16||U
Dell|Pro Precision 7 Series 16|PW716260||6284|Intel Core Ultra 9 386H|NVIDIA RTX PRO 2000|64|1024|16|2.17|
Asus|ProArt P14|H7407BA-XB99T|90NB16H3-M00FT0|6499.99|NVIDIA RTX Spark N1X|NVIDIA RTX Spark graphics|128|1024|14|1.48|AR
Asus|ProArt P16|H7607BA-XP99T|90NB16A1-M00L30|6999.99|NVIDIA RTX Spark N1X|NVIDIA RTX Spark graphics|128|2048|16|1.77|AR
Dell|Pro Precision 7 Series 16|PW716260||7006|Intel Core Ultra 7 366H|NVIDIA RTX PRO 2000|64|1024|16|2.17|
Lenovo|ThinkPad P1 Gen 9||21UE0015US|7219|Intel Core Ultra 7 366H|NVIDIA RTX PRO 2000 8GB|64|2048|16||
Lenovo|ThinkPad P1 Gen 9||21UE0010US|7299|Intel Core Ultra 9 386H|NVIDIA RTX PRO 2000 8GB|64|2048|16||
Lenovo|ThinkPad P16 Gen 3||21RQ001HUS|7549|Intel Core Ultra 7 255HX|NVIDIA RTX PRO 3000 12GB|64|2048|16||U
Lenovo|ThinkPad P1 Gen 8||21Q80015US|7639|Intel Core Ultra 9 285H|NVIDIA RTX PRO 2000 8GB|64|2048|16||
Lenovo|ThinkPad P1 Gen 9||21UE0014US|7719|Intel Core Ultra 9 386H|NVIDIA RTX PRO 2000 8GB|64|2048|16||
Lenovo|ThinkPad T1g Gen 9||21UG000DUS|7779|Intel Core Ultra 9 386H|NVIDIA GeForce RTX 5070 12GB|64|2048|16||
Lenovo|ThinkPad P16 Gen 3||21RQ001MUS|8359|Intel Core Ultra 9 275HX|NVIDIA RTX PRO 4000 16GB|64|2048|16||U
Lenovo|ThinkPad P16 Gen 3||21RQ002XUS|11439|Intel Core Ultra 9 275HX|NVIDIA RTX PRO 4000 16GB|128|4096|16||U
Lenovo|ThinkPad P16 Gen 3||21RQ001BUS|12799|Intel Core Ultra 9 275HX|NVIDIA RTX PRO 5000 24GB|128|4096|16||U
System76|Adder Pro|addp6||2649|Intel Core Ultra 7 356H|NVIDIA GeForce RTX 5060 8GB|16|1024|15.3|1.53|AUL
System76|Bonobo WS|bonw16||6519|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5080 16GB|32|1024|18|3.9|UL
System76|Darter Pro 14|darp11||1899|Intel Core Ultra 5 225H|Built-in graphics|16|1024|14|1.59|UL
System76|Gazelle|gaze20||2249|Intel Core 7 250H|NVIDIA GeForce RTX 5050 8GB|16|1024|15.6|2.25|UL
System76|Lemur Pro 14|lemp14||1999|Intel Core Ultra 5 325|Intel Graphics|32|1024|14|1|L
System76|Oryx Pro|oryp14||2649|AMD Ryzen AI 7 450|NVIDIA GeForce RTX 5060 8GB|16|1024|16|2.09|UL
System76|Pangolin Pro|panp16||1799|AMD Ryzen AI 7 350|AMD Radeon 860M|16|500|16|1.65|UL
System76|Serval WS|serw14||4099|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5070 Ti 12GB|32|1024|16|2.25|UL
Microsoft|Surface Pro 13 inch (keyboard not included)|12th Edition||1299.99|Qualcomm Snapdragon X2 Plus|Qualcomm Adreno GPU|16|512|13||R
Microsoft|Surface Laptop 13.8 inch|8th Edition||1599.99|Qualcomm Snapdragon X2 Plus|Qualcomm Adreno GPU|16|512|13.8||R
Microsoft|Surface Laptop 15 inch|8th Edition||1699.99|Qualcomm Snapdragon X2 Plus|Qualcomm Adreno GPU|16|512|15||R
Microsoft|Surface Laptop 15 inch|8th Edition||1799.99|Qualcomm Snapdragon X2 Elite|Qualcomm Adreno GPU|16|512|15||R
Microsoft|Surface Laptop 15 inch|8th Edition||2199.99|Qualcomm Snapdragon X2 Elite|Qualcomm Adreno GPU|16|1024|15||R
Microsoft|Surface Laptop 15 inch|8th Edition||2249.99|Qualcomm Snapdragon X2 Elite|Qualcomm Adreno GPU|24|512|15||R
Microsoft|Surface Laptop 15 inch|8th Edition||2849.99|Qualcomm Snapdragon X2 Elite|Qualcomm Adreno GPU|32|1024|15||R
Microsoft|Surface Laptop 15 inch|8th Edition||3649.99|Qualcomm Snapdragon X2 Elite|Qualcomm Adreno GPU|64|1024|15||R
`,
  GB: `
Acer|Aspire Go 15|AG15-72P|NX.JRREK.00H|599.99|Intel Core 5 120U|Intel Graphics|8|512|15.6||
Acer|Chromebook Plus 516|CB516-1H|NX.JCLEK.00A|599.99|Intel Core 5 120U|Intel Graphics|8|256|16||C
Acer|Aspire Go 16|AG16-71P|NX.W34EK.001|649.99|Intel Core 5 120U|Intel Graphics|8|512|16||
Acer|Aspire Go Spin 14|AGSP14-31PT|NX.J3UEK.00H|649.99|Intel N250|Intel Graphics|8|256|14||
Acer|Aspire Go 15|AG15-72P|NX.JW5EK.002|649.99|Intel Core 5 120U|Intel Graphics|8|256|15.6||
Acer|Aspire Go 15|AG15-42P|NX.J7WEK.01Y|649.99|AMD Ryzen 5 7430U|AMD Radeon Graphics|8|512|15.6||
Dell|Dell 15|DC15250||651.60|Intel Core 3 100U|Intel UHD Graphics|8|512|15.6|1.4|
Apple|MacBook Neo 13|||699|Apple A18 Pro|Apple 5-core GPU|8|256|13|1.23|M
Acer|Aspire Go 16|AG16-71P|NX.W34EK.002|749.99|Intel Core 5 120U|Intel Graphics|16|512|16||
Acer|Aspire Go Spin 14|AGSP14-31PT|NX.J3UEK.00G|749.99|Intel Core 3 N355|Intel Graphics|8|512|14||
Acer|Chromebook Plus 516|CB516-1H|NX.JCLEK.00M|749.99|Intel Core 5 120U|Intel Graphics|16|512|16||C
Acer|Swift Air 14|SFA14-I31|NX.W2MEK.001|749.99|Intel Core 5 320|Intel Graphics|8|512|14||
Acer|Aspire Go 15|AG15-72P|NX.JRREK.00G|799.99|Intel Core 7 150U|Intel Graphics|16|512|15.6||
Acer|Aspire 17|A17-51M|NX.J02EK.005|799.99|Intel Core 5 120U|Intel Graphics|16|512|17.3||
Acer|Aspire 16 AI|A16-61M|NX.JLLEK.00J|799.99|AMD Ryzen AI 5 330|AMD Radeon Graphics|16|512|16||
Acer|Aspire Go 15|AG15-72P|NX.JRREK.00F|799.99|Intel Core 5 120U|Intel Graphics|16|512|15.6||
Acer|Aspire 14 AI|A14-A71M|NX.JX8EK.008|849.99|AMD Ryzen AI 7 445|AMD Radeon 840M|16|512|14||
Acer|Swift Go 16 AI OLED|SFG16-I71|NX.JWNEK.00F|899.99|Intel Core Ultra 5 325|Intel Graphics|16|512|16||
Acer|Aspire 16 AI|A16-61M|NX.JLLEK.00K|899.99|AMD Ryzen AI 7 345|AMD Radeon Graphics|16|512|16||
Acer|Aspire 17|A17-51M|NX.J02EK.009|899.99|Intel Core 7 150U|Intel Graphics|16|512|17.3||
Acer|Chromebook Plus Spin 714|CP714-1HN|NX.KYNEK.002|899.99|Intel Core Ultra 5 115U|Intel Graphics|8|512|14||C
Acer|Swift Air 16|SFA16-I31|NX.W4WEK.009|949.99|Intel Core 5 320|Intel Graphics|8|512|16||
Acer|Chromebook Plus 514|CB514-5H|NX.JKAEK.009|979.99|Intel Core 5 120U|Intel Graphics|16|512|14||C
Acer|Swift Go 16 AI OLED|SFG16-I71|NX.JWNEK.00G|999.99|Intel Core Ultra 7 355|Intel Graphics|16|512|16||
Acer|Swift Go 14 AI OLED|SFG14-I71|NX.JZSEK.00J|999.99|Intel Core Ultra 5 325|Intel Graphics|16|512|14||
Acer|Chromebook Plus Spin 714|CP714-1HN|NX.KYNEK.007|999.99|Intel Core Ultra 5 125U|Intel Graphics|16|512|14||C
Acer|TravelMate X2|TMX215-51|NX.BXPEK.005|999.99|Intel Core 3 304|Intel Graphics|8|256|15.6||
Acer|Aspire Go 16|AG16-71P|NX.W34EK.003|999.99|Intel Core 7 150U|Intel Graphics|16|512|16||
Acer|Googlebook 14 OLED|GP714-91N|NX.JWJEK.002|999.99|Intel Core Ultra 5 325|Intel Graphics|16|512|14||C
Acer|Swift Air 14|SFA14-I31|NX.W4HEK.001|1049.99|Intel Core 7 350|Intel Graphics|12|512|14||
Acer|Swift Go 14 AI OLED|SFG14-I71|NX.JZSEK.00K|1099.99|Intel Core Ultra 7 355|Intel Graphics|16|512|14||
Acer|Aspire Spin 14|ASP14-52MTN|NX.J3LEK.00D|1099.99|Intel Core Ultra 5 115U|Intel Graphics|16|512|14||
Acer|Chromebook Plus Spin 714|CP714-1HN|NX.KYNEK.008|1099.99|Intel Core Ultra 7 155U|Intel Graphics|16|512|14||C
Dell|Alienware 15|DA15260||1194.55|Intel Core 5 210H|NVIDIA GeForce RTX 3050 6GB|8|512|15.3|2.2|N
Acer|Googlebook 14 OLED|GP714-91N|NX.JWJEK.006|1199.99|Intel Core Ultra 7 355|Intel Graphics|16|512|14||C
Acer|TravelMate X2|TMX215-51|NX.BXPEK.006|1199.99|Intel Core 5 320|Intel Graphics|16|512|15.6||
Acer|Swift Air 16|SFA16-I31|NX.W4WEK.00A|1249.99|Intel Core 7 350|Intel Graphics|16|512|16||
Apple|MacBook Air 13 M5|||1299|Apple M5|Apple 8-core GPU|16|512|13.6|1.23|AM
Acer|Aspire Go 16|AG16-71P|NX.W34EK.005|1299.99|Intel Core 7 150U|Intel Graphics|32|1024|16||
Acer|TravelMate X2|TMX215-51|NX.BXPEK.007|1299.99|Intel Core 7 350|Intel Graphics|16|512|15.6||
Acer|Nitro V 15|ANV15-52|NH.QZ9EK.00S|1399.99|Intel Core 9 270H|NVIDIA GeForce RTX 5050 8GB|16|512|15.6||
Acer|Aspire Go 16|AG16-71P|NX.W32EK.004|1399.99|Intel Core 9 270H|Intel Graphics|32|1024|16||
Apple|MacBook Air 15 M5|||1499|Apple M5|Apple 10-core GPU|16|512|15.3|1.51|AM
Acer|Nitro V 15|ANV15-52|NH.QZAEK.00J|1499.99|Intel Core 9 270H|NVIDIA GeForce RTX 5060 8GB|16|512|15.6||
Acer|TravelMate P4 Spin 14 AI|TMP414RN-56|NX.BVREK.001|1499.99|Intel Core Ultra 5 322|Intel Graphics|16|512|14||
Acer|Nitro V 17|ANV17-I31|NH.U4EEK.00S|1549.99|Intel Core 9 270H|NVIDIA GeForce RTX 5060 8GB|16|512|17.3||
Acer|TravelMate P4 Spin 14 AI|TMP414RN-56|NX.BVREK.002|1599.99|Intel Core Ultra 7 355|Intel Graphics|16|512|14||
Acer|Aspire 17|A17-51M|NX.JL4EK.004|1599.99|Intel Core 9 270H|Intel Graphics|32|1024|17.3||
Acer|Nitro V 16 AI|ANV16-A31|NH.U6WEK.00K|1899.99|AMD Ryzen 9 270|NVIDIA GeForce RTX 5070 8GB|16|1024|16||
Acer|Swift Go 14 AI OLED|SFG14-I71|NX.JZSEK.00L|1899.99|Intel Core Ultra 9 386H|Intel Graphics|32|1024|14||
Acer|TravelMate P4 Spin 14 AI|TMP414RN-56|NX.BVREK.003|1999.99|Intel Core Ultra 7 355|Intel Graphics|32|1024|14||
Dell|XPS 14|DA14260||2566.45|Intel Core Ultra X7 358H|Intel Arc Graphics|32|512|14|1.38|
Acer|Nitro 16|AN16-A91|NH.U71EK.003|2799.99|AMD Ryzen 9 9955HX|NVIDIA GeForce RTX 5070 8GB|32|1024|16||
Acer|Predator Helios Neo 16S AI OLED|PHN16S-I71|NH.U4UEK.004|2999.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 8GB|32|1024|16||
Acer|Nitro 16|AN16-A91|NH.U73EK.005|2999.99|AMD Ryzen 9 9955HX|NVIDIA GeForce RTX 5070 Ti 12GB|32|1024|16||
Acer|Nitro 16|AN16-A91|NH.U73EK.006|3299.99|AMD Ryzen 9 9955HX3D|NVIDIA GeForce RTX 5070 Ti 12GB|32|1024|16||
Acer|Predator Helios Neo 18 AI|PHN18-I71|NH.U55EK.004|3499.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5080 16GB|32|1024|18||
Acer|Predator Helios Neo 18 AI|PHN18-I71|NH.U53EK.007|3999.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 Ti 12GB|64|1024|18||
Acer|Predator Helios Neo 18 AI Pro|PHN18-I71|NH.U55EK.005|4499.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5080 16GB|64|1024|18||
HP|Laptop 14||D60F9EA|219|Intel N150|Intel Graphics|4|128|14|1.41|H
HP|Laptop 14||D68G4EA|279|Intel N150|Intel Graphics|8|128|14|1.41|H
HP|Chromebook Chromebook||D77FZEA|359|Intel N305|Intel UHD Graphics|8|256|14|1.45|C
HP|Laptop 15||D37J1EA|429|AMD Ryzen 3 7320U|AMD Radeon 610M|8|256|15.6|1.59|
HP|OmniBook 5 16||D77G6EA|499|Intel Core i3-1315U|Intel UHD Graphics|8|512|16|1.77|
HP|Laptop 14||D77FHEA|499|Intel Core 3 100U|Intel Graphics|8|256|14|1.4|H
Lenovo|Chromebook Plus Gen 10||83MY000FUK|499.01|MediaTek Kompanio Ultra 910|Arm Immortalis|12|128|14||C
HP|OmniBook 5 16||D77G9EA|539|AMD Ryzen 5 8540U|AMD Radeon 740M|8|512|16|1.77|
HP|Fortis G1i Touchscreen Chromebook||DD7U8EA|539.99|Intel N150|Intel UHD Graphics|8|128|14|1.63|C
HP|Laptop 14||D77FJEA|569|Intel Core 5 120U|Intel Graphics|8|512|14|1.4|H
Lenovo|Chromebook Plus Gen 10||83MY0004UK|699|MediaTek Kompanio Ultra 910|Arm Immortalis|16|256|14||C
HP|Laptop 15||D37J0EA|699|AMD Ryzen 5 7520U|AMD Radeon 610M|8|512|15.6|1.59|
HP|OmniBook 5 2-in-1||D77FKEA|699|Intel Core i3-1315U|Intel UHD Graphics|8|512|14|1.62|
Lenovo|IdeaPad Slim 5i Gen 10||83HR004TUK|700|Intel Core i5-13420H|Intel UHD Graphics|16|512|14||U
HP|Fortis G1i Touchscreen Chromebook||DD7U9EA|723.59|Intel N250|Intel Graphics|16|128|14|1.63|C
HP|Laptop 14||D77SREA|729|Intel Core 7 150U|Intel Graphics|16|512|14|1.4|H
HP|OmniBook 3 16||D82NHEA|799|AMD Ryzen 5 40|AMD Radeon 610M|16|512|16|1.64|
HP|Laptop 15||D37HYEA|799|AMD Ryzen 7 7735HS|AMD Radeon 680M|16|1024|15.6|1.59|
HP|OmniBook 5 16||D77GCEA|899|Qualcomm Snapdragon X|Qualcomm Adreno GPU|16|512|16|1.59|R
HP|Victus Gaming||C0EY8EA|899|Intel Core i5-13450HX|NVIDIA GeForce RTX 3050 6GB|12|512|15.6|2.29|
HP|OmniBook 5 14||D77FWEA|949|Qualcomm Snapdragon X|Qualcomm Adreno GPU|16|512|14|1.29|R
Lenovo|Yoga Slim 7 Gen 10||83JY006XUK|949.99|AMD Ryzen AI 7 350|AMD Radeon 860M|16|1024|14||
HP|OmniBook 7 14||D77FVEA|999|Intel Core Ultra 5 225U|Intel Graphics|16|512|14|1.41|
Samsung|Galaxy Book5 Edge 5G|NP755XRA-KA1UK||999|Qualcomm Snapdragon X|Qualcomm Adreno GPU|16|512|15.6|1.66|R
Lenovo|IdeaPad Slim 5 Gen 10||83HX0041UK|1000|AMD Ryzen AI 7 350|AMD Radeon 860M|16|1024|14||U
HP|ProBook 4 G2a Business||DM9G6EA|1047.8|AMD Ryzen AI 5 430|AMD Radeon 840M|16|512|14|1.41|
HP|OmniBook 5 14||D77FXEA|1049|Qualcomm Snapdragon X Plus|Qualcomm Adreno GPU|32|1024|14|1.29|R
HP|ProBook 4 G1ah WUXGA Business||D74RPAT|1077.11|AMD Ryzen 5 220|AMD Radeon 740M|16|512|16|1.75|
HP|OmniBook 7 14||D77FTEA|1099|Intel Core Ultra 7 255U|Intel Graphics|16|1024|14|1.41|
HP|EliteBook 6 G2a Business||DM3Y7EA|1156.88|AMD Ryzen AI 5 430|AMD Radeon 840M|16|512|14|1.4|
HP|ProBook 4 G1ah WUXGA Business||B39WMAT|1178.27|AMD Ryzen 5 220|AMD Radeon 740M|16|512|16|1.75|
HP|ProBook 4 G2a Business||DM9F7EA|1211.99|AMD Ryzen AI 5 430|AMD Radeon 840M|16|512|16|1.73|
HP|ProBook 4 G1q Business||B39WNAT|1214.4|Qualcomm Snapdragon X|Qualcomm Adreno GPU|16|512|14|1.46|R
HP|ProBook 4 G1ah Business||D74RMAT|1223.99|AMD Ryzen 5 220|AMD Radeon 740M|16|512|14|1.4|
HP|Victus Gaming||C17WHEA|1229|Intel Core i5-13420H|NVIDIA GeForce RTX 4050 6GB|16|512|15.6|2.29|
Samsung|Galaxy Book6 Edge 5G|NP755XSB-KG1UK||1249|Qualcomm Snapdragon X2 Plus|Qualcomm Adreno GPU|16|512|15.6|1.66|R
Samsung|Galaxy Book6 Pro|NP940XJG-KG1UK||1249|Intel Core Ultra 5 325|Intel Graphics|16|256|14|1.24|
HP|ProBook 4 G2a Business||DM9G7EA|1258.31|AMD Ryzen AI 7 445|AMD Radeon 840M|16|512|14|1.41|
HP|ProBook 4 G2i Business||DM9H4EA|1288.97|Intel Core Ultra 5 325|Intel Graphics|16|512|14|1.39|
HP|ProBook 4 G2i Business||DM9H6EA|1317.59|Intel Core Ultra 7 355|Intel Graphics|16|512|14|1.39|
HP|ProBook 4 G2i Business||DM9J3EA|1321.66|Intel Core Ultra 7 355|Intel Graphics|16|512|16|1.73|
HP|ZBook 8 G2a Mobile Workstation||DM4H7EA|1325.99|AMD Ryzen AI 5 PRO 440|AMD Radeon 840M|16|512|14|1.46|
HP|ZBook 8 G2a Mobile Workstation||DM4H2EA|1343.99|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|16|1024|14|1.46|
HP|ProBook 4 G2a Business||DM9F8EA|1343.99|AMD Ryzen AI 7 445|AMD Radeon 840M|16|512|16|1.73|
HP|OmniBook Ultra 14||D8XJ6EA|1349|Intel Core Ultra 7 356H|Intel Graphics|16|512|14|1.27|
Samsung|Galaxy Book6|NP760VJG-KG2UK||1349|Intel Core Ultra 5 325|Intel Graphics|16|512|16|1.74|
HP|EliteBook 6 G1a Business||D74V2EA|1355.99|AMD Ryzen 5 230|AMD Radeon 760M|16|512|16|1.75|
HP|EliteBook 6 G1ah Business||9M4H8AT|1364.92|AMD Ryzen 5 220|AMD Radeon 740M|16|512|14|1.4|
HP|EliteBook 8 G2a Business||DM4L5EA|1393.14|AMD Ryzen AI 5 PRO 440|AMD Radeon 840M|16|512|14|1.44|
HP|OmniBook Ultra 14||D8VZ9EA|1399|Qualcomm Snapdragon X2 Plus|Qualcomm Adreno GPU|16|512|14|1.27|R
Lenovo|LOQ 15 Gen 10||83JG0096UK|1399.01|AMD Ryzen 7 250|NVIDIA GeForce RTX 5060 8GB|16|1024|15.6||U
HP|EliteBook 6 G2a Business||DM3Z7EA|1403.99|AMD Ryzen 5 230|AMD Radeon 760M|16|512|16|1.73|
HP|ZBook 8 G2a Mobile Workstation||DM4X6EA|1427.99|AMD Ryzen AI 5 PRO 440|AMD Radeon 840M|16|512|16|1.76|
HP|ProBook 4 G1q Business||D74RWAT|1430.39|Qualcomm Snapdragon X|Qualcomm Adreno GPU|32|1024|14|1.46|R
HP|ZBook 8 G2i Mobile Workstation||DM4J3EA|1439.99|Intel Core Ultra 5 336H|Intel Graphics|16|512|14|1.43|
HP|ProBook 4 G1i Touchscreen Business||D74S2ET|1446.37|Intel Core Ultra 5 225H|Intel Arc 130T|32|1024|14|1.39|
HP|ProBook 4 G1i Business||D74S3ET|1449.59|Intel Core Ultra 5 225H|Intel Arc 130T|32|1024|14|1.39|
HP|EliteBook 6 G2a Business||DM3Z5EA|1470.83|AMD Ryzen 7 PRO 250|AMD Radeon 780M|16|512|16|1.73|
HP|ProBook 4 G1a Touchscreen Business||D74TGEA|1474.73|AMD Ryzen 7 250|AMD Radeon 780M|32|1024|16|1.75|
HP|EliteBook 8 G2a Business||DM4K5EA|1487.99|AMD Ryzen AI 5 435|AMD Radeon 840M|16|512|16|1.74|
HP|EliteBook 6 G2i Business||DM3Z3EA|1487.99|Intel Core Ultra 5 325|Intel Graphics|16|512|16|1.73|
Lenovo|Legion 5 Gen 10||83M0004UUK|1499|AMD Ryzen 7 260|NVIDIA GeForce RTX 5060 8GB|32|1024|15.1||U
HP|OmniBook Ultra 14||D8VZ8EA|1499|Qualcomm Snapdragon X2 Plus|Qualcomm Adreno GPU|16|1024|14|1.27|R
HP|OmniBook Ultra 14||DE2P0EA|1499|Intel Core Ultra 7 356H|Intel Graphics|16|1024|14|1.27|
HP|OmniBook Ultra 14||D8XJ3EA|1499|Intel Core Ultra 7 356H|Intel Graphics|16|1024|14|1.27|
Samsung|Galaxy Book6 Pro|NP960XJG-KG4UK||1499|Intel Core Ultra 7 356H|Intel Graphics|16|512|16|1.59|
Lenovo|Yoga Pro 7i Gen 9||83E200BDUK|1500|Intel Core Ultra 7 155H|NVIDIA GeForce RTX 4050 6GB|32|1024|14.5||
Lenovo|Yoga Pro 7i Gen 9||83E200BEUK|1500|Intel Core Ultra 7 155H|NVIDIA GeForce RTX 4050 6GB|32|1024|14.5||
HP|ZBook 8 G2a Mobile Workstation||DM4F7EA|1519.79|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|16|512|16|1.76|
HP|EliteBook 8 G2i Business||DK4W0AT|1567.19|Intel Core Ultra 7 355|Intel Graphics|16|512|16|1.69|
HP|HyperX OMEN Gaming||D2YA6EA|1569|Intel Core i5-14450HX|NVIDIA GeForce RTX 5050 8GB|16|1024|15.3|2.21|
HP|EliteBook 8 G2i Business||DK4V0AT|1571.99|Intel Core Ultra 5 325|Intel Graphics|16|512|14|1.39|
HP|EliteBook 6 G2i Business||DM3Z1EA|1576.79|Intel Core Ultra 7 356H|Intel Graphics|16|512|16|1.73|
HP|EliteBook 6 G2i Business||DM4A5EA|1583.99|Intel Core Ultra 5 332|Intel Graphics|16|512|14|1.4|
HP|EliteBook 8 G2i Business||DM4N9EA|1595.99|Intel Core Ultra 7 355|Intel Graphics|16|256|14|1.39|
Samsung|Galaxy Book6 Pro|NP964XJG-KA6UK||1599|Intel Core Ultra 7 356H|Intel Graphics|16|512|16|1.59|
HP|EliteBook 6 G2a Business||DM4A0EA|1655.99|AMD Ryzen AI 7 450|AMD Radeon 860M|16|512|14|1.4|
HP|EliteBook 8 G2a Business||DM4Q1EA|1655.99|AMD Ryzen AI 5 PRO 440|AMD Radeon 840M|16|512|14|1.44|
HP|EliteBook 8 Flip G2i Touchscreen Business||DM4R0EA|1691.99|Intel Core Ultra 5 322|Intel Graphics|16|512|13.3|1.39|
HP|HyperX OMEN Gaming||D2YA8EA|1699|Intel Core i7-14650HX|NVIDIA GeForce RTX 5060 8GB|24|1024|15.3|2.21|
Lenovo|Legion 5i Gen 10||83LY00H0UK|1699.01|Intel Core i7-13650HX|NVIDIA GeForce RTX 5070 8GB|16|1024|15.3||U
HP|OMEN Transcend Gaming||9R295EA|1699.99|Intel Core Ultra 7 155H|NVIDIA GeForce RTX 4050 6GB|16|1024|14|1.63|
HP|EliteBook 8 G1a Business||D74VTEA|1708.79|AMD Ryzen AI 5 340|AMD Radeon 840M|32|512|14|1.39|
HP|EliteBook 6 G2a Business||DM3Y4EA|1715.99|AMD Ryzen AI 7 450|AMD Radeon 860M|24|512|14|1.4|
HP|EliteBook 6 G2i Business||DM3Z0EA|1727.99|Intel Core Ultra 7 356H|Intel Graphics|24|512|16|1.73|
HP|EliteBook 8 G1i Business||DM3X6EA|1727.99|Intel Core Ultra 7 255H|Intel Arc 140T|16|512|14|1.39|
HP|EliteBook 6 G2i Business||DM4A7EA|1787.99|Intel Core Ultra 7 366H|Intel Graphics|16|512|14|1.4|
HP|ProBook 4 G1i Business||CP7Q5ET|1791.9|Intel Core Ultra 5 225H|Intel Arc 130T|32|1024|14|1.39|
Lenovo|Legion 5i Gen 10||83LY00H1UK|1799|Intel Core i7-13650HX|NVIDIA GeForce RTX 5060 8GB|16|1024|15.3||U
HP|OmniBook Ultra 14||D8VZ7EA|1799|Qualcomm Snapdragon X2 Elite|Qualcomm Adreno GPU|32|1024|14|1.27|R
HP|OMEN Gaming||C53N3EA|1799|AMD Ryzen AI 7 350|NVIDIA GeForce RTX 5070 8GB|32|1024|17.3|2.95|
Samsung|Galaxy Book6 Pro|NP944XJG-KA8UK||1799|Intel Core Ultra 7 356H|Intel Graphics|32|512|14|1.24|
HP|EliteBook 6 G2i Business||DM4A4EA|1804.55|Intel Core Ultra 7 356H|Intel Graphics|16|512|14|1.4|
HP|EliteBook 6 G2i Business||DM4A6EA|1828.09|Intel Core Ultra 5 332|Intel Graphics|32|512|14|1.4|
HP|EliteBook 6 G1i Business||D4GH2EA|1891.6|Intel Core Ultra 5 225H|Intel Arc 130T|24|1024|16|1.75|
HP|OmniBook Ultra 14||DE2N9EA|1899|Intel Core Ultra 7 356H|Intel Graphics|32|1024|14|1.27|
Samsung|Galaxy Book6 Pro|NP964XJG-KA8UK||1899|Intel Core Ultra 7 356H|Intel Graphics|32|512|16|1.59|
HP|EliteBook 6 G2a Business||DM3Y3EA|1907.99|AMD Ryzen AI 7 450|AMD Radeon 860M|16|1024|14|1.4|
HP|ProBook 4 G1i Business||D74TKEA|1919.99|Intel Core Ultra 7 255H|Intel Arc Graphics|32|1024|14|1.39|
HP|EliteBook 8 G2i Business||DM4P5EA|1927.79|Intel Core Ultra 7 355|Intel Graphics|32|512|13.3|1.31|
HP|ProBook 4 G1i Business||D74TREA|1931.99|Intel Core Ultra 7 255H|Intel Arc Graphics|32|1024|16|1.74|
HP|EliteBook 8 G2i Business||DM3Y2EA|1979.99|Intel Core Ultra 7 366H|Intel Graphics|24|512|16|1.69|
Samsung|Galaxy Book6 Pro|NP940XJG-KG7UK||1999|Intel Core Ultra 7 356H|Intel Graphics|32|1024|14|1.24|
HP|EliteBook 8 G2i Business||DM3Y1EA|2019.59|Intel Core Ultra 7 366H|Intel Graphics|16|1024|16|1.69|
Samsung|Galaxy Book6 Pro|NP940XJG-KGDUK||2099|Intel Core Ultra X7 358H|Intel Arc B390|32|1024|14|1.24|
Samsung|Galaxy Book6 Pro|NP960XJG-KG6UK||2099|Intel Core Ultra 7 356H|Intel Graphics|32|1024|16|1.59|
HP|EliteBook 8 G2i Business||DM4L8EA|2129.75|Intel Core Ultra 7 355|Intel Graphics|32|512|14|1.39|
HP|EliteBook 6 G2a Business||DM3Y5EA|2145.44|AMD Ryzen AI 7 450|AMD Radeon 860M|32|1024|14|1.4|
HP|EliteBook 8 G2i Business||DM4N6EA|2159.99|Intel Core Ultra 7 355|Intel Graphics|32|512|14|1.39|
HP|EliteBook 8 G2i Business||DK4U6AT|2159.99|Intel Core Ultra 7 355|Intel Graphics|32|512|13.3|1.31|
HP|EliteBook 6 G2i Business||DM4V1EA|2195.99|Intel Core Ultra 7 366H|Intel Graphics|24|1024|14|1.4|
Samsung|Galaxy Book6 Pro|NP960XJG-KGJUK||2199|Intel Core Ultra X7 358H|Intel Arc B390|32|1024|16|1.59|
HP|EliteBook 6 G1q Business||9M4J1AT|2255.99|Qualcomm Snapdragon X|Qualcomm Adreno GPU|32|1024|14|1.44|R
HP|EliteBook 8 Flip G2i Touchscreen Business||DM4X0EA|2494.31|Intel Core Ultra 7 356H|Intel Graphics|64|1024|13.3|1.39|
HP|EliteBook 8 Flip G2i Touchscreen Business||DM4X2EA|2567.99|Intel Core Ultra 7 356H|Intel Graphics|32|1024|13.3|1.39|
HP|EliteBook 6 G1q Business||D74VGEA|2615.99|Qualcomm Snapdragon X Plus|Qualcomm Adreno GPU|64|1024|14|1.44|R
HP|EliteBook 6 G1q Business||A27BBEA|2627.99|Qualcomm Snapdragon X Plus|Qualcomm Adreno GPU|64|1024|14|1.44|R
HP|OMEN MAX Gaming|16-ak0000na|BN8C9EA|2799|AMD Ryzen AI 9 HX 375|NVIDIA GeForce RTX 5080 16GB|32|1024|16|2.66|
HP|ZBook 8 G2i WQUXGA Display Mobile Workstation||DM4G6EA|2807.99|Intel Core Ultra X7 368H|Intel Arc B390|32|1024|16|1.76|
HP|EliteBook 8 Flip G2i Touchscreen Business||DM4X1EA|2831.99|Intel Core Ultra 7 356H|Intel Graphics|32|1024|13.3|1.39|
HP|ZBook Ultra G1a 2.8K OLED Touchscreen Mobile Workstation||DA5P2ET|2975.99|AMD Ryzen AI Max PRO 390|AMD Radeon 8050S|64|1024|14|1.57|
HP|ZBook 8 G2a Mobile Workstation||DM4F5EA|3107.99|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|64|1024|16|1.76|
HP|EliteBook 8 G1a Business||D74VWEA|3227.99|AMD Ryzen AI 7 PRO 350|AMD Radeon 860M|64|1024|16|1.69|
HP|ZBook 8 G2a Mobile Workstation||DM4F4EA|3227.99|AMD Ryzen AI 9 HX PRO 470|AMD Radeon 890M|64|1024|16|1.76|
HP|ZBook 8 G2i Mobile Workstation||DM4G4EA|3347.99|Intel Core Ultra X7 368H|Intel Arc B390|64|1024|16|1.76|
HP|EliteBook 8 G2i Business||DM4K6EA|3559.67|Intel Core Ultra 7 355|Intel Graphics|64|2048|16|1.69|
Samsung|Galaxy Book6 Ultra|NP964UJH-KA4UK||3599|Intel Core Ultra 7 356H|NVIDIA GeForce RTX 5060 8GB|32|1024|16|1.89|
Samsung|Galaxy Book6 Ultra|NP960UJH-XG7UK||3649|Intel Core Ultra 7 356H|NVIDIA GeForce RTX 5070 8GB|32|1024|16|1.89|
HP|ZBook Fury G11 Mobile Workstation||62X65EA|4403.99|Intel Core i9-14900HX|NVIDIA RTX 4000 12GB|32|1024|16|2.35|
HP|ZBook Fury G1i WQXGA Display Mobile Workstation||8S9U9EA|4425.59|Intel Core Ultra 7 265HX|NVIDIA RTX PRO 4000 16GB|64|2048|18|3.52|
Honor|MagicBook 16|2026|82440110003020000101|699.99|Intel Core Ultra 5 325|Intel Graphics|16|512|16|1.64|N
`,
  CA: `
Acer|Chromebook 311|CBOA311-1H|NX.J2GAA.002|349.99|Intel Celeron N4500|Intel UHD Graphics|4|64|11.6||HC
Acer|Chromebook 314|CBOA314-1H|NX.J37AA.001|449.99|Intel Celeron N4500|Intel UHD Graphics|4|64|14||C
Acer|Aspire Go 15|AG15-31P|NX.KRPAA.003|449.99|Intel N100|Intel UHD Graphics|8|512|15.6||
Acer|Chromebook Plus 514|CB514-6H|NX.JEQAA.001|549.99|Intel Core 3 N355|Built-in graphics|8|128|14||C
Acer|Aspire Go 15|AG15-32P|NX.J46AA.002|699.99|Intel Core 3 N355|Intel UHD Graphics|8|512|15.6||
Acer|Aspire 15|A15-51P|NX.KSCAA.001|849.99|Intel Core 5 120U|Built-in graphics|8|512|15.6||
Acer|Spin 3|SP314-55N|NX.K0QAA.001|849.99|Intel Core i5-1235U|Intel Iris Xe Graphics|8|512|14||
Apple|MacBook Neo 13|||949|Apple A18 Pro|Apple 5-core GPU|8|256|13|1.23|M
Acer|Swift Go 16|SFG16-71|NX.KFTAA.001|949.99|Intel Core i5-1335U|Built-in graphics|8|512|16||
Acer|Nitro V 15|ANV15-51|NH.QN8AA.002|1399.99|Intel Core i7-13620H|NVIDIA GeForce RTX 4050 6GB|16|1024|15.6||
Acer|Nitro 5|AN515-45|NH.QBRAA.003|1499.99|AMD Ryzen 7 5800H|NVIDIA GeForce RTX 3070 8GB|16|1024|15.6||
Acer|Googlebook 14|GP714-91N|NX.JWJAA.003|1699.99|Intel Core Ultra 7 355|Built-in graphics|16|512|14||C
Acer|Nitro 5|AN515-58|NH.QLZAA.004|1699.99|Intel Core i7-12650H|NVIDIA GeForce RTX 4050 6GB|16|1024|15.6||
Apple|MacBook Air 13 M5|||1799|Apple M5|Apple 8-core GPU|16|512|13.6|1.23|AM
Apple|MacBook Air 15 M5|||2099|Apple M5|Apple 10-core GPU|16|512|15.3|1.51|AM
Acer|Predator Helios Neo 18 AI|PHN18-72|NH.QVEAA.001|3799.99|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5070 8GB|32|1024|18||
Lenovo|Chromebook i and Chromebook Plus i||83SU0001US|329.99|Intel N150|Intel Graphics|4|64|14||C
Lenovo|Chromebook m||83T0S0AB00|649|MediaTek Kompanio 540|Arm Mali-G57|4|64|14||C
Lenovo|Chromebook Duet Gen 9||83HH0000US|689.99|MediaTek Kompanio 838|Arm Mali-G57|4|64|11||C
Lenovo|IdeaPad Slim 3i||83K4000QUS|699.99|Intel Core 5 210H|Intel Graphics|8|512|15.3||
Lenovo|Chromebook Plus 2-in-1||83LN0005US|779.99|Intel N355|Intel Graphics|8|128|14||C
Lenovo|IdeaPad 5i 2-in-1||83UG0001US|899.99|Intel Core Ultra 7 355|Intel Graphics|16|1024|14||U
Lenovo|IdeaPad Slim 5i||83J1002SUS|1099.99|Intel Core 7 240H|Intel Graphics|16|512|16||U
Lenovo|IdeaPad Slim 3i||83KD000KUS|1199.99|Intel Core 3 100U|Intel Graphics|8|512|15.3||
Lenovo|Chromebook Plus||83MY000VUS|1249.99|MediaTek Kompanio Ultra 910|Arm Immortalis|12|128|14||C
Lenovo|ThinkBook 14 Gen 9||21UY000DUS|1389|Intel Core 5 210H|Intel Graphics|16|512|14||U
Lenovo|ThinkBook 14 Gen 9||21UY000CUS|1469|Intel Core 7 240H|Intel Graphics|16|512|14||U
Lenovo|IdeaPad 5a 2-in-1||83UH0001US|1469.99|AMD Ryzen AI 5 430|AMD Radeon 840M|16|512|14||U
Lenovo|IdeaPad Slim 5i||83J1002LUS|1469.99|Intel Core 5 210H|Intel Graphics|16|512|16||U
Lenovo|IdeaPad Slim 3x||83N30002US|1579.99|Qualcomm Snapdragon X|Qualcomm Adreno GPU|16|512|15.3||R
Lenovo|IdeaPad 5i 2-in-1||83KR000JUS|1599.99|Intel Core Ultra 5 225U|Intel Graphics|8|512|14||
Lenovo|IdeaPad Slim 3x||83N3005TUS|1649.99|Qualcomm Snapdragon X|Qualcomm Adreno GPU|16|512|15.3||R
Lenovo|IdeaPad 5a 2-in-1 Gen 11||83UM0002US|1669.99|AMD Ryzen AI 5 430|AMD Radeon 840M|16|512|15.3||U
Lenovo|ThinkBook 14 Gen 9||21UX000HUS|1699|Intel Core Ultra 7 355|Intel Graphics|16|512|14||U
Lenovo|Chromebook Plus||83MY0001US|1769.99|MediaTek Kompanio Ultra 910|Arm Immortalis|16|256|14||C
Lenovo|IdeaPad 5 2-in-1||83KT001TUS|1809.99|AMD Ryzen AI 7 350|AMD Radeon 860M|16|512|14||
Lenovo|ThinkBook 14 Gen 9||21V00005US|1819|AMD Ryzen 7 250|AMD Radeon 780M|16|512|14||U
Lenovo|ThinkPad X13 Gen 7||21YH0016US|1839|Intel Core Ultra 5 325|Intel Graphics|16|512|13.3||
Lenovo|IdeaPad Slim 5x||83RL0000US|1839.99|Qualcomm Snapdragon X2 Plus|Qualcomm Adreno GPU|16|512|15.3||R
Lenovo|ThinkBook 16 Gen 9||21US0004US|1859|Intel Core 5 210H|Intel Graphics|16|512|16||U
Lenovo|ThinkPad E16 Gen 3||21SR0032US|1889|Intel Core Ultra 5 225U|Intel Graphics|16|512|16||U
Lenovo|Slim 7i Aura Edition||83MC0000US|1949.99|Intel Core Ultra 5 226V|Intel Arc 130V|16|1024|14||
Lenovo|IdeaPad 5a 2-in-1 Gen 11||83UM0003US|1949.99|AMD Ryzen AI 7 445|AMD Radeon 840M|16|1024|15.3||U
Lenovo|IdeaPad 5i 2-in-1||83KS000UUS|1949.99|Intel Core Ultra 5 225U|Intel Graphics|16|1024|16||
Lenovo|IdeaPad 5i 2-in-1||83KR001TUS|1949.99|Intel Core Ultra 7 255U|Intel Graphics|16|512|14||
Lenovo|Yoga 7 2-in-1||83JU0004US|1949.99|AMD Ryzen AI 7 350|AMD Radeon 860M|16|1024|16||
Lenovo|ThinkPad X9 Aura Edition||21Q6002AUS|1969|Intel Core Ultra 5 226V|Intel Arc 130V|16|512|15.3||
Lenovo|ThinkPad P14s Gen 7||21X0000AUS|1969|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|16|512|14||U
Lenovo|ThinkPad L16 Gen 2||21SC0018US|1999|AMD Ryzen 5 PRO 215|AMD Radeon 740M|16|512|16||U
Lenovo|IdeaPad Pro 5i||83JM001GUS|1999.99|Intel Core Ultra 7 255H|NVIDIA GeForce RTX 5050 8GB|16|1024|16||
Lenovo|ThinkPad E14 Gen 7||21T0000BUS|2039|AMD Ryzen 5 230|AMD Radeon 760M|16|512|14||U
Lenovo|IdeaPad Slim 5a||83S20004US|2079.99|AMD Ryzen AI 7 445|AMD Radeon 840M|16|1024|16||U
Lenovo|Yoga Slim 7x||83QR000BUS|2079.99|Qualcomm Snapdragon X2 Plus|Qualcomm Adreno GPU|16|1024|14||R
Lenovo|ThinkBook 16 Gen 9||21UR0009US|2149|Intel Core Ultra 5 325|Intel Graphics|16|512|16||U
Lenovo|ThinkPad T16 Gen 5||21WX0003US|2149|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|16|512|16||U
Lenovo|LOQ||83JH000GUS|2149.99|Intel Core i5-13450HX|NVIDIA GeForce RTX 5050 8GB|16|1024|17.3||U
Lenovo|ThinkPad E16 Gen 3||21ST0005US|2169|AMD Ryzen 5 230|AMD Radeon 760M|16|512|16||U
Lenovo|ThinkPad E14 Gen 7||21T9002HUS|2179|Intel Core 5 210H|Intel Graphics|16|512|14||U
Lenovo|ThinkPad E16 Gen 3||21TF001NUS|2219|Intel Core 5 210H|Intel Graphics|16|512|16||U
Lenovo|ThinkPad L14 Gen 6||21S8001UUS|2229|AMD Ryzen 7 PRO 250|AMD Radeon 780M|16|512|14||U
Lenovo|ThinkPad T16 Gen 5||21WT0068US|2239|Intel Core Ultra 7 355|Intel Graphics|16|512|16||
Lenovo|ThinkPad E14 Gen 7||21SX0034US|2249|Intel Core Ultra 5 225U|Intel Graphics|16|512|14||U
Lenovo|ThinkBook 14 Gen 8||21SJ00P0US|2289|Intel Core Ultra 9 185H|Intel Arc Graphics|16|512|14||U
Lenovo|IdeaPad Slim 5i||83S60043US|2289.99|Intel Core Ultra 5 322|Intel Graphics|16|1024|16||U
Lenovo|Yoga 7a 2-in-1||83TF0004US|2289.99|AMD Ryzen AI 5 430|AMD Radeon 840M|16|1024|16||
Lenovo|ThinkPad L14 Gen 6||21S6003NUS|2299|Intel Core Ultra 5 225U|Intel Graphics|16|512|14||U
Lenovo|ThinkPad E16 Gen 3||21TF003FUS|2359|Intel Core 7 240H|Intel Graphics|16|512|16||U
Lenovo|IdeaPad 5a 2-in-1||83UH0002US|2359.99|AMD Ryzen AI 7 445|AMD Radeon 840M|32|1024|14||U
Lenovo|Yoga 7i 2-in-1 Aura Edition||83TC0006US|2359.99|Intel Core Ultra 5 322|Intel Graphics|16|1024|14||
Lenovo|ThinkPad E14 Gen 7||21T0000CUS|2399|AMD Ryzen 7 250|AMD Radeon 780M|16|1024|14||U
Lenovo|ThinkPad T14s Gen 7||21YU0027US|2409|Intel Core Ultra 5 325|Intel Graphics|16|512|14||
Lenovo|ThinkPad L16 Gen 2||21SC001AUS|2439|AMD Ryzen 7 PRO 250|AMD Radeon 780M|16|512|16||U
Lenovo|Yoga 7a 2-in-1 Gen 11||83TD0001US|2499.99|AMD Ryzen AI 5 430|AMD Radeon 840M|16|1024|14||
Lenovo|Legion Pro 5i Gen 10||83NN0039US|2499.99|Intel Core i7-14650HX|NVIDIA GeForce RTX 5060 8GB|16|1024|16||U
Lenovo|IdeaPad 5i 2-in-1||83UL0005US|2499.99|Intel Core Ultra 7 355|Intel Graphics|32|1024|15.3||U
Lenovo|ThinkPad T14 Gen 7||21WN00BVUS|2629|Intel Core Ultra 5 325|Intel Graphics|16|512|14||
Lenovo|ThinkPad E16 Gen 4||21YC001NUS|2659|Intel Core Ultra 7 355|Intel Graphics|16|512|16||U
Lenovo|ThinkPad E14 Gen 8||21Y6001HUS|2689|Intel Core Ultra 7 355|Intel Graphics|16|512|14||U
Lenovo|LOQ||83JE0012US|2692.99|Intel Core i5-13450HX|NVIDIA GeForce RTX 5050 8GB|16|1024|15.6||U
Lenovo|Yoga 7i 2-in-1 Aura Edition||83TE0002US|2749.99|Intel Core Ultra 7 355|Intel Graphics|24|1024|16||
Lenovo|Yoga 7a 2-in-1||83TF0001US|2779.99|AMD Ryzen AI 7 445|AMD Radeon 840M|24|1024|16||
Lenovo|Yoga Slim 7i Ultra Aura Edition||83QK0000US|2799.99|Intel Core Ultra 7 355|Intel Graphics|32|1024|14||
Lenovo|ThinkPad E14 Gen 7||21U200BSUS|2819|Intel Core Ultra 7 258V|Intel Arc 140V|32|1024|14||
Lenovo|ThinkPad E14 Gen 7||21T9007JUS|2834.88|Intel Core 7 240H|Intel Graphics|32|1024|14||U
Lenovo|ThinkPad P1 Gen 7||21KWSBUG00|2849|Intel Core Ultra 7 155H|NVIDIA RTX 1000 Ada 6GB|32|512|16||
Lenovo|ThinkPad X1 Carbon Gen 14 Aura Edition||21V7006DUS|2879|Intel Core Ultra 5 335|Intel Graphics|32|512|14||
Lenovo|Yoga 7a 2-in-1 Gen 11||83TD0003US|2899.99|AMD Ryzen AI 7 445|AMD Radeon 840M|24|1024|14||
Lenovo|Yoga Slim 7x||83QR0000US|2919.99|Qualcomm Snapdragon X2 Elite|Qualcomm Adreno GPU|32|1024|14||R
Lenovo|ThinkPad P1 Gen 7||21KWSBUF00|2979|Intel Core Ultra 7 155H|NVIDIA RTX 2000 Ada 8GB|32|512|16||
Lenovo|ThinkPad P1 Gen 7||21KWSBUE00|3059|Intel Core Ultra 7 165H|NVIDIA RTX 1000 Ada 6GB|32|1024|16||
Lenovo|IdeaPad Slim 5i||83S6000FUS|3129.99|Intel Core Ultra 7 355|Intel Graphics|32|1024|16||U
Lenovo|ThinkPad E16 Gen 3||21TF006XUS|3159|Intel Core 7 240H|Intel Graphics|32|1024|16||U
Lenovo|ThinkPad P1 Gen 7||21KWSBUD00|3189|Intel Core Ultra 7 165H|NVIDIA RTX 2000 Ada 8GB|32|1024|16||
Lenovo|Yoga Slim 7x||83QR0001US|3199.99|Qualcomm Snapdragon X2 Elite|Qualcomm Adreno GPU|32|1024|14||R
Lenovo|ThinkPad T14s Gen 7||21YW001KUS|3389|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|32|1024|14||
Lenovo|Legion 5 Gen 10||83F10005US|3433.99|AMD Ryzen AI 7 350|NVIDIA GeForce RTX 5070 8GB|16|1024|15.1||U
Lenovo|ThinkPad E14 Gen 7||21SX00C8US|3439|Intel Core Ultra 7 255H|Intel Arc 140T|32|1024|14||U
Lenovo|ThinkPad T14 Gen 7||21WN00BUUS|3449|Intel Core Ultra 7 365|Intel Graphics|32|1024|14||
Lenovo|Yoga 9i 2-in-1 Aura Edition||83SE0000US|3469.99|Intel Core Ultra 7 355|Intel Graphics|32|1024|14||
Lenovo|Legion 5i Gen 11||83VK0003US|3529.99|Intel Core Ultra 7 251HX|NVIDIA GeForce RTX 5060 8GB|16|1024|15.3||U
Lenovo|ThinkPad P16s Gen 5||21XG003DUS|3559|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|64|2048|16||
Lenovo|ThinkPad T14s Gen 7||21YU0028US|3589|Intel Core Ultra 7 365|Intel Graphics|32|1024|14||
Lenovo|Legion 5i Gen 10||83F00006US|3652.99|Intel Core Ultra 7 255HX|NVIDIA GeForce RTX 5070 8GB|16|1024|15.1||U
Lenovo|ThinkPad P14s Gen 7||21XJ0037US|3659|Intel Core Ultra 7 356H|NVIDIA RTX PRO 500 6GB|32|1024|14.5||
Lenovo|Yoga Pro 7i Aura Edition||83SN0006US|3749.99|Intel Core Ultra 7 356H|NVIDIA GeForce RTX 5050 8GB|32|1024|15.3||
Lenovo|ThinkPad P14s Gen 7||21XJ0039US|3819|Intel Core Ultra 7 356H|NVIDIA RTX PRO 500 6GB|64|2048|14.5||
Lenovo|ThinkPad P14s Gen 7||21X00004US|3849|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|32|1024|14||U
Lenovo|ThinkPad T16 Gen 5||21WT000EUS|4139|Intel Core Ultra 7 365|Intel Graphics|32|1024|16||
Lenovo|ThinkPad P16s Gen 5||21XG003HUS|4139|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|32|1024|16||
Lenovo|ThinkPad P14s Gen 6||21QL001WUS|4279|AMD Ryzen AI 7 PRO 350|AMD Radeon 860M|32|1024|14||U
Lenovo|Legion 7 Gen 11||83Q80003US|4298.99|AMD Ryzen AI 9 HX 470|NVIDIA GeForce RTX 5060 8GB|32|1024|16||
Lenovo|Legion Pro 5i Gen 10||83F300BBUS|4350.99|Intel Core Ultra 7 251HX|NVIDIA GeForce RTX 5070 12GB|32|1024|16||U
Lenovo|Pro 9i Aura Edition||83U90001US|4379.99|Intel Core Ultra 9 386H|NVIDIA GeForce RTX 5050 8GB|32|1024|16||
Lenovo|Legion 7i Gen 10||83KY0075CF|4388.99|Intel Core Ultra 7 255HX|NVIDIA GeForce RTX 5060 8GB|32|1024|16||U
Lenovo|ThinkPad P14s Gen 7||21XJ0038US|4399|Intel Core Ultra 7 366H|NVIDIA RTX PRO 1000 8GB|64|2048|14.5||
Lenovo|IdeaPad Pro 5i||83SK000JUS|4449.99|Intel Core Ultra 7 356H|NVIDIA GeForce RTX 5050 8GB|32|1024|16||
Lenovo|ThinkPad P16 Gen 3||21RQ001TUS|4509|Intel Core Ultra 7 255HX|NVIDIA RTX PRO 2000 8GB|32|1024|16||U
Lenovo|ThinkPad P1 Gen 9||21UE000SUS|4599|Intel Core Ultra X7 368H|Intel Arc B390|32|1024|16||
Lenovo|Legion 7i Gen 10||83KY008AUS|4773.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 12GB|32|1024|16||U
Lenovo|ThinkPad P16s Gen 4||21QR001EUS|4789|AMD Ryzen AI 7 PRO 350|AMD Radeon 860M|32|1024|16||U
Lenovo|Legion Pro 5i Gen 10||83LU001UCC|4815.99|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5070 Ti 12GB|32|1024|16||U
Lenovo|ThinkPad P14s Gen 6||21QT0024US|4869|Intel Core Ultra 7 265H|NVIDIA RTX PRO 1000 8GB|96|2048|14.5||U
Lenovo|ThinkPad X1 Carbon Gen 14 Aura Edition||21V7006GUS|5049|Intel Core Ultra 7 365|Intel Graphics|32|1024|14||
Lenovo|ThinkPad P14s Gen 7||21X00007US|5049|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|64|1024|14||U
Lenovo|ThinkPad P14s Gen 7||21X0000EUS|5059|AMD Ryzen AI 9 HX PRO 470|AMD Radeon 890M|64|1024|14||U
Lenovo|ThinkPad P1 Gen 8||21Q80026US|5139|Intel Core Ultra 9 285H|NVIDIA RTX PRO 2000 8GB|64|2048|16||
Lenovo|ThinkPad P16s Gen 4||21QV004NUS|5149|Intel Core Ultra 7 265H|NVIDIA RTX PRO 1000 8GB|96|2048|16||U
Lenovo|ThinkPad P16s i Gen 5||21XE003JUS|5399|Intel Core Ultra 7 356H|NVIDIA RTX PRO 500 6GB|32|1024|16||
Lenovo|ThinkPad P14s Gen 6||21QL0020US|5639|AMD Ryzen AI 7 PRO 350|AMD Radeon 860M|64|1024|14||U
Lenovo|ThinkPad P14s Gen 6||21RV000NUS|5679|AMD Ryzen AI 9 HX PRO 370|AMD Radeon 890M|64|1024|14||U
Lenovo|ThinkPad P16s Gen 5||21XG0034US|5699|AMD Ryzen AI 9 HX PRO 470|NVIDIA RTX PRO 2000 8GB|96|2048|16||
Lenovo|Legion Pro 7i Gen 10||83F500K3US|5740.99|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5070 Ti 12GB|32|1024|16||U
Lenovo|ThinkPad P1 Gen 8||21Q80025US|5839|Intel Core Ultra 7 265H|NVIDIA RTX PRO 2000 8GB|64|2048|16||
Lenovo|ThinkPad P16s i Gen 5||21XE0043US|5849|Intel Core Ultra 9 386H|NVIDIA RTX PRO 2000 8GB|96|2048|16||
Lenovo|ThinkPad P16s Gen 4||21RX000MUS|6099|AMD Ryzen AI 9 HX PRO 370|AMD Radeon 890M|64|1024|16||U
Lenovo|ThinkPad P16v Gen 3||21RS0022US|6289|Intel Core Ultra 9 285H|NVIDIA RTX PRO 2000 8GB|96|2048|16||U
Lenovo|Legion Pro 7i Gen 10||83F50053US|6609.99|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5080 16GB|32|1024|16||U
Lenovo|ThinkPad P16s i Gen 5||21XE0042US|7119|Intel Core Ultra 7 366H|NVIDIA RTX PRO 1000 8GB|64|1024|16||
Lenovo|ThinkPad P1 Gen 9||21UE000RUS|7189|Intel Core Ultra 7 356H|NVIDIA RTX PRO 2000 8GB|32|1024|16||
Lenovo|ThinkPad T1g Gen 9||21UG000EUS|7299|Intel Core Ultra 7 356H|NVIDIA GeForce RTX 5060 8GB|32|1024|16||
Lenovo|ThinkPad T1g Gen 9||21UG000BUS|7539|Intel Core Ultra 7 366H|NVIDIA GeForce RTX 5070 12GB|64|2048|16||
Lenovo|Legion Pro 7i Gen 10||83F50014US|7581.99|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5080 16GB|32|2048|16||U
Lenovo|ThinkPad P16s Gen 4||21QV004KUS|7799|Intel Core Ultra 7 255H|NVIDIA RTX PRO 500 6GB|64|2048|16||U
Lenovo|ThinkPad P14s Gen 6||21QT0025US|8179|Intel Core Ultra 7 255H|NVIDIA RTX PRO 500 6GB|64|2048|14.5||U
Lenovo|ThinkPad P14s Gen 6||21QT0023US|8699|Intel Core Ultra 7 265H|NVIDIA RTX PRO 1000 8GB|64|2048|14.5||U
Lenovo|ThinkPad P14s Gen 7||21XJ003AUS|10079|Intel Core Ultra 9 386H|NVIDIA RTX PRO 1000 8GB|96|2048|14.5||
Lenovo|ThinkPad P16s Gen 4||21QV002HUS|10149|Intel Core Ultra 7 255H|NVIDIA RTX PRO 500 6GB|96|2048|16||U
Lenovo|ThinkPad P1 Gen 9||21UE0015US|10179|Intel Core Ultra 7 366H|NVIDIA RTX PRO 2000 8GB|64|2048|16||
Lenovo|ThinkPad P1 Gen 9||21UE0010US|10289|Intel Core Ultra 9 386H|NVIDIA RTX PRO 2000 8GB|64|2048|16||
Lenovo|ThinkPad P1 Gen 8||21Q80015US|10769|Intel Core Ultra 9 285H|NVIDIA RTX PRO 2000 8GB|64|2048|16||
Lenovo|ThinkPad P1 Gen 9||21UE0014US|10879|Intel Core Ultra 9 386H|NVIDIA RTX PRO 2000 8GB|64|2048|16||
Lenovo|ThinkPad T1g Gen 9||21UG000DUS|10969|Intel Core Ultra 9 386H|NVIDIA GeForce RTX 5070 12GB|64|2048|16||
Lenovo|ThinkPad P16 Gen 3||21RQ001MUS|11789|Intel Core Ultra 9 275HX|NVIDIA RTX PRO 4000 16GB|64|2048|16||U
Lenovo|ThinkPad P16 Gen 3||21RQ002XUS|16129|Intel Core Ultra 9 275HX|NVIDIA RTX PRO 4000 16GB|128|4096|16||U
Lenovo|ThinkPad P16 Gen 3||21RQ001BUS|18049|Intel Core Ultra 9 275HX|NVIDIA RTX PRO 5000 24GB|128|4096|16||U
`,
  AU: `
Acer|Aspire 3||NX.KDESA.006|659|AMD Athlon Gold 7220U|Built-in graphics|8|512|15.6|1.7|
Acer|Aspire 14||NX.KRWSA.001|899|Intel Core 5 120U|Built-in graphics|16|512|14|1.5|
Dell|Dell 15|DC15250||985.60|Intel Core i5-1334U|Intel UHD Graphics|8|512|15.6|1.62|
Apple|MacBook Neo 13|||1049|Apple A18 Pro|Apple 5-core GPU|8|256|13|1.23|M
Acer|Aspire Go 15||NX.JRRSA.001|1099|Intel Core 5 120U|Built-in graphics|8|512|15.6|1.75|
Acer|Swift Air 14 Core 3||NX.W2LSA.002|1399|Intel Core 3 304|Built-in graphics|8|512|14||
Dell|XPS 13|DX13260||1466.21|Intel Core 5 320|Intel Graphics|8|512|13.4|1|
Acer|Swift Air 14 Core 5||NX.W2LSA.003|1599|Intel Core 5 315|Built-in graphics|8|512|14|1.19|
Acer|Aspire 7||NH.DXUSA.002|1799|Intel Core 7 240|NVIDIA GeForce RTX 3050|16|512|15.6|1.99|
Acer|Aspire Go 14||NX.W23SA.001|1899|Intel Core Ultra 9 185H|Built-in graphics|16|512|14||
Acer|Swift Air 14||NX.W4ESA.001|1899|Intel Core 7 350|Built-in graphics|12|512|14||
Apple|MacBook Air 13 M5|||2099|Apple M5|Apple 8-core GPU|16|512|13.6|1.23|AM
Acer|TravelMate P6 14 AI||NX.BJKSA.00C|2299|Intel Core Ultra 5 228V|Intel Arc Graphics|32|512|14||
Acer|Nitro V 15||NH.QUASA.001|2399|Intel Core 7 240H|NVIDIA GeForce RTX 4050 6GB|16|512|15.6||
Apple|MacBook Air 15 M5|||2499|Apple M5|Apple 10-core GPU|16|512|15.3|1.51|AM
Acer|TravelMate X414 AI||NX.BPSSA.003|2953|Intel Core Ultra 7 256V|Intel Graphics|16|512|14|1.33|
Acer|TravelMate P414 AI||NX.BS8SA.001|2992|Intel Core Ultra 5 322|Intel Graphics|16|512|14|1.33|
Dell|Alienware 15|DA15260||3050.21|Intel Core 7 240H|NVIDIA GeForce RTX 5050 8GB|16|512|15.3|2.2|N
Acer|Nitro V 16||NH.U59SA.006|3199|Intel Core 9 270H|NVIDIA GeForce RTX 5060 8GB|16|1024|16|2.5|
Acer|TravelMate P414 AI||NX.BS8SA.002|3283|Intel Core Ultra 7 355|Intel Graphics|16|512|14|1.33|
Acer|TravelMate P416||NX.BKSSA.001|3372|Intel Core Ultra 7 255U|Intel Graphics|16|512|16|1.78|
Acer|TravelMate P6 14 AI||NX.BJKSA.005|3419|Intel Core Ultra 7 256V|Intel Arc Graphics|16|512|14||
Acer|TravelMate Spin P414 AI||NX.BXASA.002|3556|Intel Core Ultra 5 325U|Intel Graphics|16|512|14|1.43|
Acer|TravelMate Spin P414 AI||NX.BXASA.003|4913|Intel Core Ultra 7 355U|Intel Graphics|32|1024|14|1.43|
Lenovo|ThinkPad E14 Gen 7||21T9005PAU|1519|Intel Core 5 210H|Intel Graphics|16|512|14|1.35|U
Lenovo|ThinkPad E14 Gen 7||21T0005DAU|1649|AMD Ryzen 7 250|AMD Radeon 780M|16|512|14|1.35|U
Lenovo|ThinkPad E14 Gen 7||21T9005MAU|1659|Intel Core 7 240H|Intel Graphics|16|512|14|1.35|U
Lenovo|ThinkPad E14 Gen 6||21M3008GAU|1849|AMD Ryzen 5 7535HS|AMD Radeon 660M|16|512|14|1.53|U
Lenovo|ThinkPad E14 Gen 6||21M3008JAU|2099|AMD Ryzen 7 7735HS|AMD Radeon 680M|16|512|14|1.53|U
LG|gram 16|16Z90TL-G.AS55A||2199|Intel Core Ultra 5 226V|Intel Arc Graphics|16|512|16|1.24|
LG|gram Pro 16|16Z90U-G.AZ75AP||2999|Intel Core Ultra 7 355|Built-in graphics|16|512|16||
LG|gram Pro 17|17Z90U-G.AZ78AP||2799.01|Intel Core Ultra 7 355|Built-in graphics|16|1024|17|1.37|A
LG|gram 17|17Z90TL-G.AU88A||3099|Intel Core Ultra 7 258V|Intel Arc Graphics|32|1024|17|1.39|
LG|gram 16|16Z90TL-G.AU88A||2999|Intel Core Ultra 7 258V|Intel Arc Graphics|32|1024|16|1.24|
LG|gram Pro 17|17Z90UB-H.AU89AP||3299|Intel Core Ultra 7 355|Built-in graphics|32|1024|17||
LG|gram 16 2-in-1|16T90TP-G.AA75A||3499|Intel Core Ultra 7 255H|Intel Arc Graphics|16|512|16|1.4|A
`,
  SG: `
Acer|Chromebook 315|CB315-4H|NX.AZ0SG.001|399|Intel Celeron N4500|Intel UHD Graphics|4|64|15.6|1.6|C
Acer|Aspire Lite 14|AL14-32P|NX.D5ZSG.002|569|Intel N150|Intel Graphics|8|128|14|1.17|
Acer|Aspire Lite 14|AL14-32P|NX.D1TSG.001|699|Intel Core 3 N355|Built-in graphics|8|512|14|1.2|
Acer|Aspire Lite 15|AL15-410P|NX.X0RSG.001|799|AMD Ryzen 5 3500U|AMD Radeon Vega Graphics|8|512|15.6|1.5|
Acer|Aspire Lite 14|AL14-47P|NX.X0PSG.002|799|AMD Ryzen 5 3500U|AMD Radeon Graphics|8|512|14|1.3|A
Acer|Chromebook 511|C737T-C6AY|NX.JA4SG.002|799|Intel N150|Built-in graphics|8|64|11.6|1.3|HC
Acer|TravelMate B3 Spin 12|TMB312RN-31|NX.BEWSG.006|945|Intel N250|Intel Graphics|8|128|12.2|1.48|
Acer|Chromebook 514|C937T-P41L|NX.JEBSG.002|949|Intel N250|Intel Graphics|8|128|14|1.4|C
Acer|Chromebook Spin 512||NX.J5ESG.003|999|Intel N150|Built-in graphics|8|128|12|1.48|C
Apple|MacBook Neo 13|||999|Apple A18 Pro|Apple 5-core GPU|8|256|13|1.23|M
Acer|Aspire Lite 15|AL15-49P|NX.DU3SG.001|1099|AMD Ryzen 7 7730U|AMD Radeon Graphics|16|512|15.6|1.45|
Acer|Aspire Lite 14|AL14-44P|NX.DM5SG.002|1099|AMD Ryzen 7 7730U|AMD Radeon Graphics|16|512|14.5|1.3|
Acer|Aspire Go 15|AG15-52P|NX.JWKSG.00C|1099|Intel Core Ultra 5 115U|Intel Graphics|8|512|15.6|1.59|
Acer|Chromebook Spin 512|R857TN-P4XS|NX.J5ESG.005|1099|Intel N250|Built-in graphics|8|128|12|1.48|C
Dell|Dell 14S|DS14270||1149.79|Intel Core 5 320|Intel Graphics|8|256|14|1.15|A
Acer|Aspire Lite 15|AL15-54P|NX.DR9SG.001|1199|Intel Core Ultra 5 115U|Intel Graphics|16|512|15.6|1.6|
Acer|Swift Air 14|SFA14-I31|NX.SHYSG.004|1199|Intel Core 3 304|Intel Graphics|8|512|14|1.19|A
Acer|Aspire Go 14|AG14-I71M|NX.W25SG.001|1199|Intel Core Ultra 5 125H|Intel Arc Graphics|16|512|14|1.5|
Acer|Chromebook Plus 514|CB514-5HT|NX.J60SG.001|1199|Intel Core 5 120U|Intel Graphics|8|256|14|1.5|C
Acer|Swift Air 14|SFA14-I31|NX.SHYSG.002|1299|Intel Core 5 320|Intel Graphics|8|512|14|1.19|A
Acer|Chromebook Plus 516|CB516-1HT|NX.JC1SG.001|1299|Intel Core 5 120U|Intel Graphics|8|512|16|1.7|C
Acer|Swift Air 14|SFA14-I31|NX.W5DSG.002|1399|Intel Core 5 320|Intel Graphics|12|512|14|1.19|A
Acer|Chromebook Plus Spin 514|CP514-4HN|NX.KWBSG.005|1449|Intel Core 7 150U|Intel Graphics|8|256|14|1.5|C
Acer|Swift Air 14|SFA14-71M|NX.DM9SG.001|1499|Intel Core Ultra 5 125H|Intel Arc Graphics|16|512|14|1|
Acer|Aspire Spin 14|ASP14-61N|NX.DY6SG.002|1499|AMD Ryzen AI 5 330|AMD Radeon 820M|16|512|14|1.4|
Acer|Swift Lite 16|SFL16-51M|NX.J8NSG.001|1499|Intel Core Ultra 5 115U|Intel Graphics|16|512|16|1.2|
Acer|Chromebook Plus Spin 714|CP714-1HN|NX.KS1SG.004|1549|Intel Core Ultra 5 125U|Intel Graphics|8|256|14|1.4|C
Acer|Swift Air 14|SFA14-I31|NX.W5DSG.003|1599|Intel Core 7 350|Intel Graphics|12|512|14|1.19|A
Acer|Aspire Spin 14|ASP14-61N|NX.DY6SG.001|1599|AMD Ryzen AI 7 345|AMD Radeon 840M|16|512|14|1.4|
Acer|Aspire 7|A715-59G|NH.DV0SG.001|1599|Intel Core 5 210H|NVIDIA GeForce RTX 4050|16|512|15.6|2|
Acer|Aspire 16|A16-A71M|NX.JWYSG.001|1599|AMD Ryzen AI 5 430|AMD Radeon 840M|16|512|16|1.57|A
Acer|Aspire Go 14|AG14-I71M|NX.W26SG.001|1599|Intel Core Ultra 9 185H|Intel Arc Graphics|16|512|14|1.5|
Acer|Aspire 14 AI|A14-A71M|NX.JX8SG.001|1599|AMD Ryzen AI 5 430|AMD Radeon 840M|16|512|14|1.27|A
Acer|Nitro V 15|ANV15-52|NH.QUBSG.00A|1699|Intel Core 5 210H|NVIDIA GeForce RTX 3050|16|512|15.6|2.1|
Acer|Aspire 16|A16-A71M|NX.JWYSG.005|1699|AMD Ryzen AI 7 445|AMD Radeon 840M|16|512|16|1.57|A
Acer|Aspire 14 AI|A14-A71M|NX.JX8SG.005|1699|AMD Ryzen AI 7 445|AMD Radeon 840M|16|512|14|1.27|A
Acer|Swift Air 14|SFA14-71M|NX.DM9SG.002|1699|Intel Core Ultra 7 155H|Intel Arc Graphics|16|512|14|1|
Acer|TravelMate P2 14 AI|TMP214-44|NX.BWRSG.002|1799|AMD Ryzen AI 5 330|AMD Radeon 820M|16|512|14|1.4|
Acer|Aspire 7|A715-59G|NH.DV0SG.002|1799|Intel Core 7 240H|NVIDIA GeForce RTX 4050|16|512|15.6|2|
Acer|Swift Go 14|SFG14-75|NX.JNBSG.002|1799|Intel Core Ultra 7 256V|Intel Arc Graphics|16|512|14|1.24|A
Acer|Nitro V 15|ANV15-52|NH.QZ9SG.00D|1799|Intel Core 5 210H|NVIDIA GeForce RTX 5050|16|512|15.6|2.1|
Acer|TravelMate P2 14|TMP214-76|NX.BM1SG.002|1799|Intel Core Ultra 5 125H|Intel Graphics|16|512|14|1.39|
Acer|Chromebook Plus 516|CB516-1HT|NX.JC1SG.002|1799|Intel Core 7 150U|Intel Graphics|16|512|16|1.7|C
Acer|Chromebook Plus 514|CB514-5HT|NX.J60SG.002|1799|Intel Core 7 150U|Intel Graphics|16|512|14|1.5|C
Acer|Chromebook Plus Spin 514|CP514-4HN|NX.KWBSG.004|1899|Intel Core 7 150U|Intel Graphics|16|512|14|1.5|C
Apple|MacBook Air 13 M5|||1899|Apple M5|Apple 8-core GPU|16|512|13.6|1.23|AM
Acer|TravelMate P2 14 Spin|TMP214RN-51|NX.Z1VSG.003|1999|Intel Core 5 320|Built-in graphics|16|512|14|1.46|
Acer|TravelMate P2 14 AI|TMP214-44|NX.BWRSG.001|1999|AMD Ryzen AI 7 345|AMD Radeon 840M|16|512|14|1.4|
Acer|TravelMate P2 14 AI|TMP214-57|NX.Z25SG.001|1999|Intel Core Ultra 5 325|Built-in graphics|16|512|14|1.45|
Acer|Swift Air 16|SFA16-I31|NX.W4WSG.005|1999|Intel Core 7 350|Intel Graphics|16|512|16|1.5|A
Acer|TravelMate P2 14|TMP214-76|NX.BM1SG.009|1999|Intel Core Ultra 7 155H|Intel Graphics|16|512|14|1.39|
Acer|Swift Go 14 AI|SFG14-75|NX.JNBSG.005|1999|Intel Core Ultra 7 256V|Intel Arc Graphics|16|1024|14|1.27|A
Acer|TravelMate P2 14|TMP214-56|NX.BM9SG.009|2099|Intel Core Ultra 7 255U|Intel Graphics|16|512|14|1.38|
Acer|Nitro V 15|ANV15-52|NH.QZASG.005|2099|Intel Core 7 240H|NVIDIA GeForce RTX 5060|16|1024|15.6|2.1|
Acer|TravelMate P2 14 Spin|TMP214RN-51|NX.Z1VSG.002|2199|Intel Core 7 350|Built-in graphics|16|512|14|1.46|
Acer|TravelMate P2 14 AI|TMP214-57|NX.Z25SG.004|2199|Intel Core Ultra 7 355|Built-in graphics|16|512|14|1.45|
Acer|TravelMate P4|TMP414-56|NX.BS8SG.00C|2199|Intel Core Ultra 5 325|Intel Graphics|16|512|14|1.19|A
Acer|Swift Go 14 AI|SFG14-75|NX.JNBSG.006|2299|Intel Core Ultra 7 258V|Intel Arc Graphics|32|1024|14|1.27|A
Acer|Swift Spin 14 AI|SFSP14-Q51T|NX.W0KSG.001|2399|Qualcomm Snapdragon X2 Elite X2E-78-100|Qualcomm Adreno Graphics|16|512|14|1.34|R
Acer|Swift Go 14|SFG14-I71|NX.JZKSG.004|2399|Intel Core Ultra 5 338H|Intel Graphics|16|512|14|1.12|A
Acer|TravelMate P4 Spin 14|TMP414RN-55|NX.BJESG.008|2399|Intel Core Ultra 7 255U|Intel Graphics|16|512|14|1.49|
Acer|Swift Go 16|SFG16-74|NX.JNMSG.005|2499|Intel Core Ultra 7 258V|Intel Arc Graphics|32|1024|16|1.52|A
Acer|TravelMate P6 14|TMP614-54|NX.BJJSG.00S|2599|Intel Core Ultra 7 256V|Intel Arc Graphics|16|1024|14|1|A
Acer|Swift Edge 14|SFE14-I51|NX.JVQSG.004|2599|Intel Core Ultra 5 325|Intel Graphics|16|1024|14|1|
Acer|Nitro V 16|ANV16-I31|NH.U58SG.001|2599|Intel Core 5 210H|NVIDIA GeForce RTX 5050|16|512|16|2.1|A
Acer|Swift Edge 16 AI|SFE16-I51|NX.JVNSG.004|2699|Intel Core Ultra 5 325|Intel Graphics|16|1024|16|1.19|
Acer|Nitro V 16|ANV16-I31|NH.U58SG.006|2699|Intel Core 7 240H|NVIDIA GeForce RTX 5050|16|512|16|2.1|A
Acer|Swift Edge 14 AI|SFE14-I51|NX.JVQSG.003|2699|Intel Core Ultra 7 355|Intel Graphics|16|1024|14|1|
Acer|Predator Helios Neo 16|PHN16-I31|NH.U4RSG.001|2799|Intel Core i7-14650HX|NVIDIA GeForce RTX 5060|16|1024|16|2.5|A
Acer|Swift Go 16|SFG16-I71|NX.JY2SG.002|2799|Intel Core Ultra X7 358H|Intel Arc B390|16|1024|16|1.36|
Acer|Swift Go 14|SFG14-I71|NX.JZHSG.002|2799|Intel Core Ultra X7 358H|Intel Arc B390|16|1024|14|1.12|
Acer|Swift Edge 16|SFE16-I51|NX.JVNSG.002|2799|Intel Core Ultra 7 355|Intel Graphics|16|1024|16|1.19|
Acer|Nitro V 16|ANV16-I31|NH.U59SG.004|2899|Intel Core 7 240H|NVIDIA GeForce RTX 5060|16|512|16|2.1|A
Acer|TravelMate P6 14 AI|TMP614-55T|NX.BVFSG.003|2999|Intel Core 7 355|Built-in graphics|16|1024|14|0.98|
Acer|Nitro V 16|ANV16-I51|NH.U40SG.001|2999|Intel Core Ultra 7 355|NVIDIA GeForce RTX 5050|16|512|16|2.1|A
Acer|Swift Edge 16 AI|SFE16-I51|NX.JVNSG.001|3199|Intel Core Ultra 7 355|Intel Graphics|32|1024|16|1.19|
Acer|Nitro V 16|ANV16-I31|NH.U59SG.006|3199|Intel Core 9 270H|NVIDIA GeForce RTX 5060|16|1024|16|2.1|A
Acer|Nitro V 16|ANV16-I31|NH.U59SG.00A|3199|Intel Core 7 240H|NVIDIA GeForce RTX 5060|16|1024|16|2.1|A
Acer|Swift Go 14|SFG14-I71|NX.JZHSG.001|3199|Intel Core Ultra X7 358H|Intel Arc B390|32|1024|14|1.12|
Acer|Nitro V 16 AI|ANV16-A71|NH.U3DSG.002|3299|AMD Ryzen AI 7 450|NVIDIA GeForce RTX 5060|16|1024|16|2.1|A
Acer|Nitro V 16|ANV16-I31|NH.U5ASG.009|3299|Intel Core 7 240H|NVIDIA GeForce RTX 5070|16|1024|16|2.1|A
Acer|Swift Go 16|SFG16-I71|NX.JY1SG.001|3299|Intel Core Ultra X7 358H|Intel Arc B390|32|1024|16|1.36|
Acer|Swift X 14|SFX14-73G|NX.J83SG.002|3299|Intel Core Ultra 7 255H|NVIDIA GeForce RTX 5050|32|1024|14|1.58|
Acer|Swift X 14|SFX14-61G|NX.JA7SG.003|3299|AMD Ryzen AI 7 350|NVIDIA GeForce RTX 5050|32|1024|14.5|1.57|A
Acer|Nitro V 16|ANV16-I51|NH.U3YSG.002|3399|Intel Core Ultra 7 355|NVIDIA GeForce RTX 5060|16|1024|16|2.1|A
Acer|Swift Go 14|SFG14-I71|NX.JZHSG.008|3499|Intel Core Ultra X9 388H|Intel Arc B390|32|1024|14|1.12|
Acer|Swift X 14|SFX14-73G|NX.J82SG.004|3499|Intel Core Ultra 9 285H|NVIDIA GeForce RTX 5060|32|1024|14|1.58|
Acer|Swift X 14|SFX14-61G|NX.JA8SG.006|3499|AMD Ryzen AI 7 350|NVIDIA GeForce RTX 5060|32|1024|14.5|1.57|A
Acer|Nitro V 16 AI|ANV16-A71|NH.U5QSG.002|3599|AMD Ryzen AI 7 450|NVIDIA GeForce RTX 5070|16|1024|16|2.1|A
Acer|Nitro V 16|ANV16-I31|NH.U5ASG.007|3599|Intel Core 9 270H|NVIDIA GeForce RTX 5070|16|1024|16|2.1|A
Acer|Swift Go 16|SFG16-I71|NX.JY1SG.002|3599|Intel Core Ultra X9 388H|Intel Arc B390|32|1024|16|1.36|
Acer|Swift X 14|SFX14-73G|NX.J81SG.002|3799|Intel Core Ultra 9 285H|NVIDIA GeForce RTX 5070|32|1024|14|1.58|
Acer|TravelMate P6 14 AI|TMP614-74T|NX.BVDSG.002|3899|Intel Core Ultra X7 358H|Intel Arc Graphics|32|1024|14|0.98|
Acer|Nitro V 16|ANV16-I31|NH.U5ASG.008|3999|Intel Core 9 270H|NVIDIA GeForce RTX 5070|32|1024|16|2.1|A
Acer|Swift X 14|SFX14-61G|NX.JA9SG.004|4099|AMD Ryzen AI 9 365|NVIDIA GeForce RTX 5070|32|2048|14.5|1.57|A
Acer|Predator Helios Neo 16 AI|PHN16-I71|NH.U42SG.004|4299|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070|32|1024|16|2.7|
Acer|Predator Helios Neo 16|PHN16S-71|NH.QXASG.001|4499|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5070|32|1024|16|2.3|
Acer|Predator Helios 18|PH18-I71|NH.U3HSG.009|7499|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5080|64|1024|18||
Acer|Predator Helios 18|PH18-I71|NH.U3GSG.008|8999|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5090|64|2048|18||
Lenovo|IdeaPad Slim 3i Gen 11||83RR003JSB|1272.03|Intel Core 5 320|Intel Graphics|16|512|15.3||U
Lenovo|IdeaPad Slim 3i||83RQ000YSB|1273.38|Intel Core 5 320|Intel Graphics|16|512|14||U
Lenovo|IdeaPad Slim 3i||83UQ0002SB|1335.28|Intel Core Ultra 5 322|Intel Graphics|16|512|14||U
Lenovo|IdeaPad Slim 3i Gen 11||83UR0004SB|1335.28|Intel Core Ultra 5 322|Intel Graphics|16|512|15.3||U
Lenovo|IdeaPad Slim 5a Gen 11||83S1003ASB|1569.03|AMD Ryzen AI 7 445|AMD Radeon 840M|16|1024|14||U
Lenovo|IdeaPad Slim 5a Gen 11||83S20027SB|1594.22|AMD Ryzen AI 7 445|AMD Radeon 840M|16|1024|16||U
Lenovo|IdeaPad 5i 2-in-1 Gen 11||83UG0005SB|1625.27|Intel Core Ultra 5 322|Intel Graphics|16|512|14||U
Lenovo|ThinkBook 14 Gen 9||21V0006DSG|1677.3|AMD Ryzen 5 220|AMD Radeon 740M|16|512|14||U
Lenovo|ThinkBook 16 Gen 9||21UT0066SG|1696.44|AMD Ryzen 5 220|AMD Radeon 740M|16|512|16||U
Lenovo|IdeaPad 5a 2-in-1 Gen 11||83UH0008SB|1709.62|AMD Ryzen AI 7 445|AMD Radeon 840M|16|1024|14||U
Lenovo|IdeaPad 5i 2-in-1 Gen 11 15 inch Intel||83UL0028SB|1712.9|Intel Core Ultra 7 355|Intel Graphics|16|512|15.3||U
Lenovo|ThinkPad E14 Gen 7||21SX003YSG|1721.91|Intel Core Ultra 5 225U|Intel Graphics|16|512|14||U
Lenovo|IdeaPad 5i 2-in-1 Gen 11||83UG0029SB|1724.66|Intel Core Ultra 7 355|Intel Graphics|16|512|14||U
Lenovo|ThinkBook 14 Gen 9||21V0006ESG|1747.49|AMD Ryzen 7 250|AMD Radeon 780M|16|512|14||U
Lenovo|ThinkBook 14 Gen 9||21UY009GSG|1758.62|Intel Core 5 210H|Intel Graphics|16|512|14||U
Lenovo|ThinkBook 16 Gen 9||21UT0067SG|1766.63|AMD Ryzen 7 250|AMD Radeon 780M|16|512|16||U
Lenovo|ThinkPad E16 Gen 3||21ST0030SG|1768.72|AMD Ryzen 5 230|AMD Radeon 760M|16|512|16||U
Lenovo|ThinkBook 16 Gen 9||21US009BSG|1777.1|Intel Core 5 210H|Intel Graphics|16|512|16||U
Lenovo|Yoga 7i 2-in-1 Gen 11 Aura Edition||83TE002TSB|1781.21|Intel Core Ultra 5 322|Intel Graphics|16|1024|16||
Lenovo|ThinkBook 14 Gen 8||21SJ00A3SG|1814.29|Intel Core Ultra 5 225H|Intel Arc 130T|16|512|14||U
Lenovo|ThinkBook 16 Gen 8||21SK00BMSG|1832.67|Intel Core Ultra 5 225H|Intel Arc 130T|16|512|16||U
Lenovo|Yoga 7i 2-in-1 Gen 11 Aura Edition||83TC006PSB|1833.75|Intel Core Ultra 5 322|Intel Graphics|16|1024|14||
Lenovo|IdeaPad Slim 5i Gen 11||83S6000VSB|1849.01|Intel Core Ultra 5 325|Intel Graphics|16|1024|16||U
Lenovo|ThinkPad E16 Gen 3||21SR003QSG|1853.52|Intel Core Ultra 5 225U|Intel Graphics|16|512|16||U
Lenovo|ThinkBook 14 Gen 9||21UY009HSG|1873.47|Intel Core 7 240H|Intel Graphics|16|512|14||U
Lenovo|ThinkBook 16 Gen 9||21US009CSG|1893.06|Intel Core 7 240H|Intel Graphics|16|512|16||U
Lenovo|ThinkPad E14 Gen 7||21SX0040SG|1952.94|Intel Core Ultra 7 255H|Intel Arc 140T|16|512|14||U
Lenovo|LOQ Essential 15IRX11||83SC0060SB|1969.06|Intel Core i5-13450HX|NVIDIA GeForce RTX 5050 8GB|16|1024|15.6||U
Lenovo|ThinkBook 14 Gen 8||21SJ00A4SG|2021.54|Intel Core Ultra 7 255H|Intel Arc 140T|16|512|14||U
Lenovo|ThinkBook 16 Gen 8||21SK00BNSG|2037.12|Intel Core Ultra 7 255H|Intel Arc 140T|16|512|16||U
Lenovo|ThinkPad E16 Gen 3||21SR003RSG|2069.22|Intel Core Ultra 7 255H|Intel Arc 140T|16|512|16||U
Lenovo|ThinkPad X13 Gen 6||21RK00CESG|2365.19|Intel Core Ultra 5 225U|Intel Graphics|16|512|13.3||
Lenovo|Yoga Slim 7i Ultra Gen 11 Aura Edition||83QK0081SB|2557.64|Intel Core Ultra 7 355|Intel Graphics|32|1024|14||
Lenovo|ThinkPad T14 Gen 7||21WN00EUSG|2559.71|Intel Core Ultra 5 325|Intel Graphics|16|512|14||
Lenovo|Yoga 7i 2-in-1 Gen 11 Aura Edition||83TC006USB|2576.01|Intel Core Ultra 7 355|Intel Graphics|32|1024|14||
Lenovo|ThinkPad T14s Gen 7||21YU009DSG|2610.4|Intel Core Ultra 5 325|Intel Graphics|16|512|14||
Lenovo|Yoga Slim 7i Gen 11 Aura Edition||83QM0023SB|2732.03|Intel Core Ultra 7 355|Intel Graphics|32|1024|14||
Lenovo|Legion 5i Gen 11||83VK004RSB|2823.95|Intel Core Ultra 7 251HX|NVIDIA GeForce RTX 5070 12GB|16|512|15.3||U
Lenovo|ThinkPad X13 Gen 6||21RM002YSG|2906.92|AMD Ryzen AI 7 PRO 350|AMD Radeon 860M|32|1024|13.3||
Lenovo|Yoga 7i 2-in-1 Gen 11 Aura Edition||83TC002FSB|2931.22|Intel Core Ultra 7 355|Intel Graphics|32|1024|14||
Lenovo|Legion Pro 5i Gen 10||83NN003FSB|3185.19|Intel Core i9-14900HX|NVIDIA GeForce RTX 5070 8GB|32|1024|16||U
Lenovo|Legion 5a||83Q6001RSB|3187.6|AMD Ryzen AI 7 450|NVIDIA GeForce RTX 5060 8GB|32|1024|15.3||U
Lenovo|Legion 5i Gen 11||83RW0016SB|3235.39|Intel Core Ultra 9 386H|NVIDIA GeForce RTX 5060 8GB|32|1024|15.3||U
Lenovo|ThinkPad X1 Carbon Gen 13 Aura Edition||21NS00P0SG|3261.57|Intel Core Ultra 7 258V|Intel Arc 140V|32|1024|14||
Lenovo|ThinkPad X13 Gen 6||21RK00CFSG|3352.96|Intel Core Ultra 7 255U|Intel Graphics|32|1024|13.3||
Lenovo|Legion 5i Gen 11||83VK001PSB|3383.15|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 12GB|32|1024|15.3||U
Lenovo|Legion 5i Gen 11||83RW001GSB|3527.01|Intel Core Ultra 7 356H|NVIDIA GeForce RTX 5060 8GB|32|1024|15.3||U
Lenovo|Legion Pro 5i Gen 10||83F3001DSB|3535.14|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5060 8GB|32|1024|16||U
Lenovo|Legion Pro 5i Gen 10||83F3001CSB|3572.92|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5070 8GB|32|1024|16||U
Lenovo|Legion 7i Gen 10||83KY007WSB|3721.39|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5060 8GB|32|1024|16||U
Lenovo|ThinkPad T14s Gen 7||21YU009ESG|3750.27|Intel Core Ultra 7 355|Intel Graphics|32|1024|14||
Lenovo|ThinkPad T14 Gen 7||21WN00EVSG|3753.94|Intel Core Ultra 7 355|Intel Graphics|32|1024|14||
Lenovo|ThinkPad X1 Carbon Gen 13 Aura Edition||21NS00P1SG|3868.96|Intel Core Ultra 7 258V|Intel Arc 140V|32|1024|14||
Lenovo|Legion 7a||83V9001HSB|4029.01|AMD Ryzen AI Max+ 392|AMD Radeon 8060S|64|1024|15.3||
Lenovo|ThinkPad P16s i Gen 5||21XE004USG|4393.03|Intel Core Ultra 7 356H|NVIDIA RTX PRO 500 6GB|32|1024|16||
Lenovo|ThinkPad P14s Gen 7||21XJ0044SG|4654.56|Intel Core Ultra 7 356H|NVIDIA RTX PRO 500 6GB|32|1024|14.5||
Lenovo|ThinkPad P14s Gen 7||21XJ0046SG|5116.19|Intel Core Ultra 7 366H|NVIDIA RTX PRO 1000 8GB|32|1024|14.5||
Lenovo|ThinkPad P16 Gen 3||21RQ0033SG|5121.95|Intel Core Ultra 7 255HX|NVIDIA RTX PRO 1000 8GB|32|1024|16||U
Lenovo|ThinkPad P16s i Gen 5||21XE004WSG|5179.91|Intel Core Ultra 7 366H|NVIDIA RTX PRO 1000 8GB|32|1024|16||
Lenovo|ThinkPad X1 Carbon Gen 14 Aura Edition||21V7000LSG|5406.41|Intel Core Ultra 7 356H|Intel Graphics|32|1024|14||
Lenovo|ThinkPad X1 Carbon Gen 14 Aura Edition||21V7000MSG|5462.01|Intel Core Ultra 7 356H|Intel Graphics|32|1024|14||
Lenovo|Legion Pro 7i Gen 10||83F5002LSB|6065.23|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5080 16GB|32|1024|16||U
Lenovo|ThinkPad P16 Gen 3||21RQ0035SG|7564.63|Intel Core Ultra 9 275HX|NVIDIA RTX PRO 2000 8GB|64|2048|16||U
Lenovo|ThinkPad P16s Gen 4||21QV004DSG|7719.01|Intel Core Ultra 7 255H|NVIDIA RTX PRO 500 6GB|32|1024|16||U
Lenovo|ThinkPad P16s Gen 4||21QV004ESG|8589|Intel Core Ultra 7 265H|NVIDIA RTX PRO 1000 8GB|32|1024|16||U
LG|gram 14|14Z95U-G.AU85A3||2859|AMD Ryzen AI 7 450|AMD Radeon Graphics|32|512|14||A
LG|gram 16 2-in-1|16T90TP-K.AD88A3||4699|Intel Core Ultra 7 255H|Intel Arc Graphics|32|1024|16|1.4|A
LG|gram 14|14Z95U-G.AS56A3||2639|AMD Ryzen AI 5 435|AMD Radeon Graphics|16|512|14|1.12|A
`,
  MY: `
Acer|Aspire Lite 15|AL15-37P|NX.X70SM.001|1999|Intel N50|Intel Graphics|8|256|15.6||
Acer|Aspire Lite 14|AL14-48P|NX.X20SM.001|2099|AMD Ryzen 3 3200U|AMD Radeon Graphics|8|256|14||
Acer|Chromebook 511|C737-C4DH|NX.J78SM.001|2099|Intel N150|Intel Graphics|8|64|11.6|1.3|HC
Acer|Aspire Lite 15|AL15-411P|NX.X14SM.001|2399|AMD Ryzen 3 3200U|AMD Radeon Graphics|8|512|15.6||
Acer|Aspire Lite 14|AL14-48P|NX.X8SSM.001|2599|AMD Ryzen 5 3500U|AMD Radeon Graphics|8|512|14||
Acer|Aspire Lite 15|AL15-53P|NX.DG3SM.001|2599|Intel Core 5 120U|Intel Graphics|8|512|15.6||
Acer|Aspire Lite 15|AL15-411P|NX.X8LSM.001|2599|AMD Ryzen 5 3500U|AMD Radeon Graphics|8|512|15.6||
Acer|Aspire Lite 14|AL14-53M|NX.DEFSM.002|2699|Intel Core 5 120U|Intel UHD Graphics|8|512|14||
Acer|Chromebook Plus 514|CB514-6HT|NX.JFCSM.001|2899|Intel Core 3 N355|Intel Graphics|8|128|14|1.4|C
Acer|Swift Air 14|SFA14-I31|NX.SHYSM.005|2999|Intel Core 3 304|Intel Graphics|8|512|14||
Apple|MacBook Neo 13|||2999|Apple A18 Pro|Apple 5-core GPU|8|256|13|1.23|M
Acer|Aspire Lite 16|AL16-71P|NX.DRSSM.001|3399|Intel Core Ultra 5 125H|Intel Arc Graphics|16|512|16||
Acer|Aspire Go 14|AG14-I71M|NX.W1GSM.001|3399|Intel Core Ultra 5 125H|Intel Arc Graphics|16|512|14||
Acer|Aspire Lite 16|AL16-74P|NX.DQESM.001|3399|Intel Core Ultra 5 125H|Intel Arc Graphics|16|512|16||
Acer|Aspire Lite 14|AL14-74P|NX.DSFSM.001|3399|Intel Core Ultra 5 125H|Intel Arc Graphics|16|512|14||
Acer|Swift Air 14|SFA14-I31|NX.SHYSM.004|3599|Intel Core 5 320|Intel Graphics|8|512|14||
Acer|Swift Air 14|SFA14-I31|NX.W5DSM.001|3999|Intel Core 5 320|Intel Graphics|12|512|14||
Acer|Chromebook Plus Enterprise 514|CBE594-2T|NX.J62SM.001|4199|Intel Core 5 120U|Intel Graphics|16|256|14|1.55|C
Acer|Aspire Go 14|AG14-I71M|NX.W23SM.001|4299|Intel Core Ultra 9 185H|Intel Arc Graphics|16|512|14||
Acer|Swift Go 14|SFG14-75|NX.JNBSM.005|4399|Intel Core Ultra 5 226V|Intel Arc Graphics|16|512|14||
Acer|Aspire 7|A715-59G|NH.DV0SM.001|4399|Intel Core 5 210H|NVIDIA GeForce RTX 4050|16|512|15.6||
Acer|Swift Air 14|SFA14-I31|NX.W4JSM.003|4599|Intel Core 7 350|Intel Graphics|12|512|14||
Acer|Chromebook Plus Enterprise 514|CBE594-2T|NX.J62SM.002|4899|Intel Core 7 150U|Intel Graphics|16|512|14|1.55|C
Acer|TravelMate|X214-52|NX.BZLSM.001|5099|Intel Core 5 320|Intel Graphics|16|512|14|1.4|
Acer|Swift Edge 14 AI|SFE14-I51|NX.JVQSM.002|5399|Intel Core Ultra 5 325|Intel Graphics|16|1024|14|1|
Apple|MacBook Air 13 M5|||5499|Apple M5|Apple 8-core GPU|16|512|13.6|1.23|AM
Acer|TravelMate|X414-51|NX.BPSSM.001|5599|Intel Core Ultra 5 226V|Intel Arc Graphics|16|512|14|1.309|A
Acer|Nitro V 15|ANV15-52|NH.QUASM.001|5799|Intel Core 7 240H|NVIDIA GeForce RTX 4050|16|512|15.6||
Acer|TravelMate|P214-57|NX.BX5SM.002|5899|Intel Core Ultra 5 325|Intel Graphics|16|512|14|1.33|
Acer|TravelMate|P216-52|NX.BYXSM.002|5999|Intel Core Ultra 5 325|Intel Graphics|16|512|16|1.65|
Acer|Nitro V 15|ANV15-52|NH.QZ9SM.002|5999|Intel Core i7-13620H|NVIDIA GeForce RTX 5050|16|512|15.6||
Acer|TravelMate|P215-55|NX.BMLSM.002|6099|Intel Core Ultra 7 255U|Intel Graphics|16|512|15.6|1.626|N
Apple|MacBook Air 15 M5|||6299|Apple M5|Apple 10-core GPU|16|512|15.3|1.51|AM
Acer|Swift Edge 14 AI|SFE14-I51|NX.JVQSM.001|6499|Intel Core Ultra 7 355|Intel Graphics|32|1024|14|1|
Acer|TravelMate|P214-77|NX.BYQSM.001|6599|Intel Core Ultra 7 356H|Intel Graphics|16|512|14|1.33|
Acer|TravelMate|P216-72|NX.BZFSM.001|6699|Intel Core Ultra 7 356H|Intel Graphics|16|512|16|1.65|
Acer|Predator Helios Neo 16|PHN16-I31|NH.U4SSM.002|6699|Intel Core i5-14450HX|NVIDIA GeForce RTX 5050|16|512|16||A
Acer|TravelMate|TMP614-54|NX.BJJSM.001|6799|Intel Core Ultra 7 255U|Intel Graphics|16|512|14|1.43|A
Acer|Nitro V 16|ANV16-I11|NH.U7ZSM.002|6999|Intel Core i7-14650HX|NVIDIA GeForce RTX 5050|16|500|16||A
Acer|TravelMate|P414RN-56|NX.BXASM.001|6999|Intel Core Ultra 5 325|Intel Graphics|16|512|14|1.365|
Acer|Swift Go 16 AI|SFG16-I71|NX.JY1SM.005|6999|Intel Core Ultra X7 358H|Intel Arc B390|16|512|16||
Acer|Predator Helios Neo 16|PHN16-I31|NH.U4SSM.001|7399|Intel Core i7-14650HX|NVIDIA GeForce RTX 5050|16|512|16||A
Acer|TravelMate|TMP614-54T|NX.BJKSM.001|7399|Intel Core Ultra 7 256V|Intel Arc Graphics|16|1024|14|1.04|
Acer|Predator Helios Neo 16|PHN16-I31|NH.U4RSM.001|7699|Intel Core i5-14450HX|NVIDIA GeForce RTX 5060|16|512|16||A
Acer|TravelMate|P414RN-76|NX.BX9SM.002|7699|Intel Core Ultra 7 356H|Intel Graphics|16|512|14|1.365|A
Acer|Nitro V 16S|ANV16S-41|NH.QZYSM.001|7999|AMD Ryzen 7 260|NVIDIA GeForce RTX 5060|16|1024|16||A
Acer|Predator Helios Neo 16|PHN16-I31|NH.U4RSM.002|8399|Intel Core i7-14650HX|NVIDIA GeForce RTX 5060|16|1024|16||A
Acer|TravelMate|TMP614-54T|NX.BJKSM.002|8699|Intel Core Ultra 7 268V|Intel Arc Graphics|32|1024|14|1.04|
Acer|Predator Helios Neo 16S AI|PHN16S-71|NH.QX9SM.001|9399|Intel Core Ultra 7 255HX|NVIDIA GeForce RTX 5060|16|1024|16||A
Acer|Predator Helios Neo 16|PHN16-I31|NH.U4QSM.001|9399|Intel Core i7-14650HX|NVIDIA GeForce RTX 5070|16|1024|16||A
Acer|Predator Helios Neo 16S AI|PHN16S-71|NH.QXASM.001|10399|Intel Core Ultra 7 255HX|NVIDIA GeForce RTX 5070|16|1024|16||A
Acer|Predator Helios 18 AI|PH18-I71|NH.U3GSM.002|25999|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5090|32|2048|18||A
Lenovo|IdeaPad 1 Gen 7||82VG00Y8MJ|1899|AMD Athlon Silver 7120U|AMD Radeon 610M|4|128|15.6||
Lenovo|Chromebook Duet Gen 9||83HH002GMA|2749|MediaTek Kompanio 838|Arm Mali-G57|8|128|11||C
Lenovo|ThinkBook 14 Gen 9||21V0006BMA|4891.18|AMD Ryzen 5 220|AMD Radeon 740M|16|512|14||U
Lenovo|ThinkBook 14 Gen 8||21SJ00ADMA|4903.64|Intel Core Ultra 5 225H|Intel Arc 130T|16|512|14||U
Lenovo|ThinkBook 16 Gen 9||21UT0064MA|4945.19|AMD Ryzen 5 220|AMD Radeon 740M|16|512|16||U
Lenovo|ThinkBook 14 Gen 9||21UY009EMA|4992.82|Intel Core 5 210H|Intel Graphics|16|512|14||U
Lenovo|ThinkBook 14 Gen 9||21V0006CMA|5093.75|AMD Ryzen 7 250|AMD Radeon 780M|16|512|14||U
Lenovo|ThinkBook 16 Gen 9||21US0099MA|5121.96|Intel Core 5 210H|Intel Graphics|16|512|16||U
Lenovo|ThinkPad E14 Gen 7||21T0003FMA|5122.36|AMD Ryzen 5 230|AMD Radeon 760M|16|512|14||U
Lenovo|ThinkBook 16 Gen 9||21UT0065MA|5147.32|AMD Ryzen 7 250|AMD Radeon 780M|16|512|16||U
Lenovo|ThinkPad E16 Gen 3||21ST0030MA|5160.06|AMD Ryzen 5 230|AMD Radeon 760M|16|512|16||U
Lenovo|ThinkPad E16 Gen 3||21ST002WMA|5208.79|AMD Ryzen 7 250|AMD Radeon 780M|16|512|16||U
Lenovo|ThinkBook 16 Gen 8||21SK00BTMA|5220.36|Intel Core Ultra 5 225H|Intel Arc 130T|16|512|16||U
Lenovo|ThinkPad E14 Gen 7||21SX003YMA|5292.44|Intel Core Ultra 5 225U|Intel Graphics|16|512|14||U
Lenovo|ThinkPad E16 Gen 3||21SR003QMA|5342.29|Intel Core Ultra 5 225U|Intel Graphics|16|512|16||U
Lenovo|ThinkBook 16 Gen 9||21US009AMA|5455.63|Intel Core 7 240H|Intel Graphics|16|512|16||U
Lenovo|ThinkBook 14 Gen 9||21UY009FMA|5462.16|Intel Core 7 240H|Intel Graphics|16|512|14||U
Lenovo|ThinkPad E14 Gen 7||21T0003GMA|5486.67|AMD Ryzen 7 250|AMD Radeon 780M|16|512|14||U
Lenovo|ThinkBook 14 Gen 8||21SJ00ABMA|5773.09|Intel Core Ultra 7 255H|Intel Arc 140T|16|512|14||U
Lenovo|ThinkBook 16 Gen 8||21SK00BHMA|5826.55|Intel Core Ultra 7 255H|Intel Arc 140T|16|512|16||U
Lenovo|ThinkPad E14 Gen 7||21SX0040MA|6061.28|Intel Core Ultra 7 255H|Intel Arc 140T|16|512|14||U
Lenovo|ThinkPad E16 Gen 3||21SR003RMA|6097.22|Intel Core Ultra 7 255H|Intel Arc 140T|16|512|16||U
Lenovo|IdeaPad Slim 5i Gen 11||83S6000WMJ|6479|Intel Core Ultra 5 325|Intel Graphics|16|1024|16||U
Lenovo|ThinkPad T14s Gen 6||21QX00L0MA|6975.13|Intel Core Ultra 5 228V|Intel Arc 130V|32|512|14||
Lenovo|ThinkPad T14 Gen 6||21QG003HMA|7117.16|Intel Core Ultra 5 228V|Intel Arc 130V|32|512|14||
Lenovo|ThinkPad T14s Gen 6||21QX00L7MA|7602.89|Intel Core Ultra 7 258V|Intel Arc 140V|32|512|14||
Lenovo|ThinkPad T14 Gen 6||21QG003GMA|8335.36|Intel Core Ultra 7 258V|Intel Arc 140V|32|1024|14||
Lenovo|ThinkPad E14 Gen 6||21M3000MMY|8369|AMD Ryzen 7 7735U|AMD Radeon 680M|16|512|14||U
Lenovo|ThinkPad T14 Gen 6||21QC00ADMA|8541.38|Intel Core Ultra 7 255U|Intel Graphics|32|1024|14||U
Lenovo|ThinkPad X1 Carbon Gen 13 Aura Edition||21NS00NYMA|9836.77|Intel Core Ultra 7 256V|Intel Arc 140V|16|512|14||
Lenovo|ThinkPad X1 Carbon Gen 13 Aura Edition||21NS00NVMA|10483.73|Intel Core Ultra 7 258V|Intel Arc 140V|32|1024|14||
Lenovo|Legion 7i Gen 10||83KY0067MJ|11212.42|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5070 8GB|32|1024|16||U
Lenovo|ThinkPad P16 Gen 2||21FAS1C600|17744.58|Intel Core i9-13980HX|NVIDIA RTX 1000 Ada 6GB|32|4096|16||U
Lenovo|ThinkPad P16s Gen 4||21QV004AMA|25479|Intel Core Ultra 7 265H|NVIDIA RTX PRO 1000 8GB|32|1024|16||U
`,
  DE: `
Acer|Chromebook 315|CB315-7H|NX.JUVEG.009|599.99|Intel N50|Intel UHD Graphics|8|128|15.6||C
Acer|Aspire Go 15|AG15-72P|NX.JW5EG.006|699.99|Intel Core 7 150U|Intel Graphics|16|512|15.6||
Acer|Chromebook Plus 514|CB514-5HT|NX.J5ZEG.004|749.99|Intel Core 5 120U|Intel Graphics|8|256|14||C
Apple|MacBook Neo 13|||799|Apple A18 Pro|Apple 5-core GPU|8|256|13|1.23|M
Acer|Aspire Go 15|AG15-72P|NX.JW5EG.007|799.99|Intel Core 7 150U|Intel Graphics|16|1024|15.6||
Acer|Aspire Go Spin 14|AGSP14-31PT|NX.J3UEG.00W|799.99|Intel Core 3 N355|Intel Graphics|8|512|14||
Acer|Aspire Go Spin 14|AGSP14-31PT|NX.J3UEG.00V|799.99|Intel N250|Intel Graphics|8|256|14||
Acer|Aspire Go 16|AG16-71P|NX.W34EG.00A|899.99|Intel Core 7 150U|Intel Graphics|16|512|16||
Acer|Aspire Go 15|AG15-42P|NX.J7WEG.01Q|899.99|AMD Ryzen 7 5825U|AMD Radeon Graphics|16|512|15.6||
Acer|Aspire Go 15|AG15-72P|NX.JTREG.00M|899.99|Intel Core 5 120U|Intel Graphics|16|512|15.6||
Acer|Chromebook Plus 514|CB514-5HT|NX.J5ZEG.005|899.99|Intel Core 7 150U|Intel Graphics|8|512|14||C
Acer|Chromebook Plus 516|CB516-1H|NX.JCLEG.00F|999.99|Intel Core 5 120U|Intel Graphics|16|256|16||C
Acer|Chromebook Plus Spin 714|CP714-1HN|NX.KYNEG.00E|1099.99|Intel Core Ultra 5 115U|Intel Graphics|16|512|14||C
Acer|TravelMate X2|TMX215-51|NX.BXPEG.002|1099.99|Intel Core 5 320|Intel Graphics|16|512|15.6||
Acer|Chromebook Plus Spin 514|CP514-4HN|NX.KYQEG.00A|1099.99|Intel Core 5 120U|Intel Graphics|16|512|14||C
Acer|Nitro V 17 AI|ANV17-41|NH.QYSEG.001|1199.99|AMD Ryzen 5 240|NVIDIA GeForce RTX 5050 8GB|16|512|17.3||
Acer|Aspire Go 16|AG16-71P|NX.W34EG.00B|1199.99|Intel Core 7 150U|Intel Graphics|32|1024|16||
Acer|Aspire Spin 14|ASP14-52MTN|NX.J3JEV.003|1199.99|Intel Core Ultra 7 155U|Intel Graphics|32|1024|14||
Acer|Aspire 17|A17-51M|NX.J02EG.02M|1199.99|Intel Core 5 120U|Intel Graphics|32|512|17.3||
Acer|Aspire 17|A17-51M|NX.JL4EG.00R|1199.99|Intel Core 9 270H|Intel Graphics|16|1024|17.3||
Acer|Aspire 16 AI|A16-61M|NX.JLLEG.00N|1199.99|AMD Ryzen AI 5 330|AMD Radeon Graphics|32|512|16||
Acer|Swift Air 14|SFA14-I31|NX.W4JEG.003|1199.99|Intel Core 7 350|Intel Graphics|12|512|14||
Acer|Aspire Spin 14|ASP14-52MTN|NX.J3LEG.005|1199.99|Intel Core Ultra 5 115U|Intel Graphics|16|512|14||
Acer|Chromebook Plus 516|CB516-1H|NX.JCLEG.00G|1199.99|Intel Core 7 150U|Intel Graphics|16|512|16||C
Acer|Aspire 17|A17-51M|NX.J02EG.039|1199.99|Intel Core 7 150U|Intel Graphics|16|512|17.3||
Acer|TravelMate X2|TMX215-51|NX.BXPEG.003|1199.99|Intel Core 7 350|Intel Graphics|16|512|15.6||
Acer|Swift Go 14 AI OLED|SFG14-I71|NX.JZSEG.005|1199.99|Intel Core Ultra 5 325|Intel Graphics|16|512|14||
Acer|Aspire 16 AI|A16-11M|NX.JLNEG.00X|1199.99|Qualcomm Snapdragon X X1-26-100|Built-in graphics|16|512|16||R
Acer|TravelMate X2 14|TMX214-52|NX.BXSEG.001|1249.99|Intel Core 5 320|Intel Graphics|16|512|14||
Acer|Aspire 17|A17-51M|NX.J02EG.02Q|1299.99|Intel Core 7 150U|Intel Graphics|32|1024|17.3||
Acer|Swift Go 16 AI OLED|SFG16-I71|NX.JWNEG.001|1299.99|Intel Core Ultra 5 325|Intel Graphics|16|512|16||
Acer|TravelMate X2 14|TMX214-52|NX.BXSEG.002|1349.99|Intel Core 7 350|Intel Graphics|16|512|14||
Acer|Aspire 16 AI OLED|A16-I71M|NX.JY4EG.00X|1349.99|Intel Core Ultra 9 386H|Intel Graphics|16|512|16||
Apple|MacBook Air 13 M5|||1399|Apple M5|Apple 8-core GPU|16|512|13.6|1.23|AM
Acer|Aspire 17|A17-51M|NX.JL4EG.012|1399.99|Intel Core 9 270H|Intel Graphics|32|1024|17.3||
Acer|Swift Go 14 AI OLED|SFG14-I71|NX.JZSEG.00D|1399.99|Intel Core Ultra 9 386H|Intel Graphics|16|512|14||
Acer|TravelMate P2 16 AI|TMP216-52|NX.BX7EG.002|1399.99|Intel Core Ultra 5 325|Intel Graphics|16|512|16||
Acer|Swift Go 14 AI OLED|SFG14-I71|NX.JZSEG.009|1399.99|Intel Core Ultra 7 355|Intel Graphics|16|512|14||
Acer|Swift Air 16|SFA16-I31|NX.W4WEG.00B|1399.99|Intel Core 5 320|Intel Graphics|16|512|16||
Acer|Aspire 17|A17-51M|NX.JL4EG.00Z|1399.99|Intel Core 9 270H|Intel Graphics|16|512|17.3||
Acer|Swift Go 16 AI OLED|SFG16-I71|NX.JWNEG.009|1499.99|Intel Core Ultra 9 386H|Intel Graphics|16|512|16||
Acer|Nitro V 17 AI|ANV17-41|NH.QZJEG.00L|1499.99|AMD Ryzen 7 260|NVIDIA GeForce RTX 5070 8GB|16|1024|17.3||
Acer|Swift Go 14 OLED|SFG14-73|NX.KWMEG.00P|1499.99|Intel Core Ultra 7 155U|Intel Graphics|32|1024|14||
Acer|Aspire Go 16|AG16-71P|NX.W32EG.001|1499.99|Intel Core 9 270H|Intel Graphics|32|1024|16||
Acer|Chromebook Plus Spin 714|CP714-1HN|NX.KYNEG.00D|1499.99|Intel Core Ultra 7 155U|Intel Graphics|16|512|14||C
Acer|Aspire 17 Pro|A17-51M|NX.J02EG.02Z|1499.99|Intel Core 7 150U|Intel Graphics|32|512|17.3||
Acer|TravelMate P4 Spin 14 AI|TMP414RN-56|NX.BVREG.001|1499.99|Intel Core Ultra 5 325|Intel Graphics|16|512|14||
Acer|TravelMate P2 16 AI|TMP216-52|NX.BX7EG.004|1499.99|Intel Core 7 355|Intel Graphics|16|1024|16||
Acer|Swift Go 16 AI OLED|SFG16-I71|NX.JWNEG.002|1499.99|Intel Core Ultra 7 355|Intel Graphics|16|512|16||
Acer|Swift Air 16|SFA16-I31|NX.W4WEG.00C|1499.99|Intel Core 7 350|Intel Graphics|16|512|16||
Acer|TravelMate P2 16 AI|TMP216-52|NX.BX7EG.003|1499.99|Intel Core 7 355|Intel Graphics|16|512|16||
Acer|Aspire 14 AI OLED|A14-I71M|NX.JVTEG.00N|1499.99|Intel Core Ultra 9 386H|Intel Graphics|16|512|14||
Acer|Aspire 18 AI|A18-I71M|NX.JZEEG.008|1599.99|Intel Core Ultra 9 386H|Intel Graphics|16|512|18||
Apple|MacBook Air 15 M5|||1699|Apple M5|Apple 10-core GPU|16|512|15.3|1.51|AM
Acer|Aspire 16 AI|A16-61M|NX.JLLEG.00L|1699.99|AMD Ryzen AI 7 345|AMD Radeon Graphics|32|1024|16||
Acer|Nitro V 17 AI|ANV17-41|NH.QYUEG.00A|1799.99|AMD Ryzen 7 260|NVIDIA GeForce RTX 5060 8GB|32|1024|17.3||
Acer|TravelMate P2 16 AI|TMP216-52|NX.BX7EG.005|1799.99|Intel Core 7 355|Intel Graphics|32|1024|16||
Acer|TravelMate P4 Spin 14 AI|TMP414RN-56|NX.BVREG.002|1799.99|Intel Core 7 355|Intel Graphics|16|512|14||
Acer|Nitro V 15|ANV15-52|NH.QZ9EG.00U|1899.99|Intel Core 9 270H|NVIDIA GeForce RTX 5050 8GB|32|1024|15.6||
Acer|Swift Edge 14 AI|SFE14-51T|NX.JG4EG.00A|1999.99|Intel Core Ultra 9 288V|Intel Arc 140V|32|1024|14||
Acer|TravelMate P6 14 AI|TMP614-54T|NX.BJMEG.005|1999.99|Intel Core Ultra 7 258V|Intel Arc Graphics|32|1024|14||
Acer|Nitro V 16 AI|ANV16-A31|NH.U6WEG.004|1999.99|AMD Ryzen 9 270|NVIDIA GeForce RTX 5070 8GB|16|1024|16||
Acer|Swift Go 16 AI OLED|SFG16-I71|NX.JWNEG.00D|1999.99|Intel Core Ultra 9 386H|Intel Graphics|32|1024|16||
Acer|Nitro V 15|ANV15-52|NH.QZ9EG.00T|1999.99|Intel Core 7 240H|NVIDIA GeForce RTX 5050 8GB|32|1024|15.6||
Acer|Swift Go 14 AI OLED|SFG14-I71|NX.JZSEG.00H|2099.99|Intel Core Ultra 9 386H|Intel Graphics|32|1024|14||
Acer|Nitro V 15|ANV15-52|NH.QZAEG.00Z|2099.99|Intel Core 9 270H|NVIDIA GeForce RTX 5060 8GB|32|1024|15.6||
Acer|TravelMate P4|TMP416-74|NX.BG6EG.006|2199.99|Intel Core Ultra 7 255H|Intel Graphics|32|1024|16||
Acer|Nitro V 15|ANV15-52|NH.QZAEG.00Y|2199.99|Intel Core 7 240H|NVIDIA GeForce RTX 5060 8GB|32|1024|15.6||
Acer|Swift Go 16 AI OLED|SFG16-A71|NX.JY8EG.006|2199.99|AMD Ryzen AI 9 465|AMD Radeon 880M|32|1024|16||
Apple|MacBook Pro 14 M6|||2299|Apple M6|Apple 12-core GPU|16|1024|14.2|1.55|AM
Acer|TravelMate P6 14 AI|TMP614-74|NX.BVKEG.001|2299.99|Intel Core Ultra X7 358H|Intel Arc Graphics|32|1024|14||
Acer|TravelMate P4 Spin 14 AI|TMP414RN-56|NX.BVREG.003|2299.99|Intel Core 7 355|Intel Graphics|32|1024|14||
Acer|Nitro V 16 AI|ANV16-A31|NH.U6WEG.003|2299.99|AMD Ryzen 9 270|NVIDIA GeForce RTX 5070 8GB|32|1024|16||
Acer|Aspire 18 AI|A18-I71M|NX.JZEEG.009|2299.99|Intel Core Ultra 9 386H|Intel Graphics|32|1024|18||
Acer|Predator Helios Neo 16S AI OLED|PHN16S-I51|NH.U3UEG.007|2399.99|Intel Core Ultra 9 386H|NVIDIA GeForce RTX 5060 8GB|32|1024|16||
Acer|TravelMate P6 14 AI|TMP614-74T|NX.BVJEG.001|2399.99|Intel Core Ultra X7 358H|Intel Arc Graphics|32|1024|14||
Acer|Swift 16 AI OLED|SF16-71T|NX.JU1EG.008|2699.99|Intel Core Ultra X9 388H|Intel Arc B390|32|1024|16||
Acer|Swift X 14 AI OLED|SFX14-61G|NX.JA9EG.009|2799.99|AMD Ryzen AI 9 365|NVIDIA GeForce RTX 5070 8GB|32|2048|14.5||
Acer|Predator Triton 14 AI OLED|PT14-52T|NH.U0GEG.006|2999.99|Intel Core Ultra 9 288V|NVIDIA GeForce RTX 5070 8GB|32|2048|14.5||
Acer|Swift X 14 OLED|SFX14-73G|NX.J81EG.006|2999.99|Intel Core Ultra 9 285H|NVIDIA GeForce RTX 5070 8GB|32|1024|14.5||
Acer|Predator Helios Neo 16S AI OLED|PHN16S-I71|NH.U4UEG.008|3099.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 8GB|32|1024|16||
Acer|Nitro 16|AN16-A91|NH.U71EG.008|3199.99|AMD Ryzen 9 9955HX|NVIDIA GeForce RTX 5070 8GB|32|1024|16||
Acer|Predator Helios Neo 18 AI|PHN18-I71|NH.U60EG.004|3299.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 8GB|32|1024|18||
Acer|Predator Helios Neo 16S AI OLED|PHN16S-I71|NH.U4WEG.003|3499.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 Ti 12GB|32|1024|16||
Acer|Nitro 16|AN16-A91|NH.U73EG.00A|3499.99|AMD Ryzen 9 9955HX|NVIDIA GeForce RTX 5070 Ti 12GB|32|1024|16||
Acer|Predator Helios Neo 18 AI|PHN18-I71|NH.U53EG.002|3699.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 Ti 12GB|32|1024|18||
Acer|Nitro 16|AN16-A91|NH.U73EG.008|3699.99|AMD Ryzen 9 9955HX3D|NVIDIA GeForce RTX 5070 Ti 12GB|32|1024|16||
Acer|Predator Helios Neo 18 AI|PHN18-I71|NH.U53EG.003|3999.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 Ti 12GB|64|1024|18||
Acer|Predator Helios Neo 16S AI OLED Pro|PHN16S-I71|NH.U4WEG.004|4299.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 Ti 12GB|64|2048|16||
Acer|Predator Helios Neo 18 AI Pro|PHN18-I71|NH.U53EG.004|4499.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 Ti 12GB|64|2048|18||
Acer|Predator Helios Neo 18 AI Pro|PHN18-I71|NH.U55EG.003|4999.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5080 16GB|64|1024|18||
Acer|Predator Helios Neo 18 AI Pro|PHN18-I71|NH.U55EG.004|5499.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5080 16GB|64|2048|18||
Lenovo|ThinkPad X13 Gen 4||21J3008BGE|829|AMD Ryzen 5 PRO 7540U|AMD Radeon 740M|16|512|13.3||
Lenovo|ThinkPad L14 Gen 5||21L1007LGE|849.01|Intel Core Ultra 5 125U|Intel Graphics|16|512|14||U
Lenovo|ThinkPad T14s Gen 4||21F8007SGE|899.01|AMD Ryzen 5 PRO 7540U|AMD Radeon 740M|16|512|14||
Lenovo|IdeaPad Slim 5 Gen 10||83J2006WGE|899.01|AMD Ryzen 7 7735HS|AMD Radeon 680M|16|512|13.3||
Lenovo|ThinkPad T14s Gen 5||21LS008SGE|899.01|Intel Core Ultra 5 125U|Intel Graphics|16|512|14||
Lenovo|IdeaPad Slim 5 Gen 10||83J3008RGE|899.01|AMD Ryzen 7 7735HS|AMD Radeon 680M|16|512|15.3||
Lenovo|IdeaPad Slim 5 Gen 10||83J2006YGE|899.01|AMD Ryzen 7 7735HS|AMD Radeon 680M|16|512|13.3||
Lenovo|ThinkPad T14s Gen 5||21LS009AGE|929.01|Intel Core Ultra 5 125U|Intel Graphics|16|512|14||
Lenovo|V15 Gen 5||83GW009FGE|939.01|Intel Core i5-13420H|Intel UHD Graphics|16|512|15.6||U
Lenovo|IdeaPad Slim 5i Gen 11||83S6005KGE|949|Intel Core Ultra 5 322|Intel Graphics|16|512|16||U
Lenovo|ThinkPad L14 Gen 5||21L1007PGE|949|Intel Core Ultra 7 155U|Intel Graphics|32|512|14||U
Lenovo|ThinkPad L13 2-in-1 Gen 5||21LM003RGE|999.01|Intel Core Ultra 5 135U|Intel Graphics|32|512|13.3||
Lenovo|IdeaPad Slim 5 Gen 10||83J3008JGE|999.01|AMD Ryzen 7 7735HS|AMD Radeon 680M|16|512|15.3||
Lenovo|ThinkPad T16 Gen 3||21MN00ETGE|999.01|Intel Core Ultra 5 125U|Intel Graphics|16|512|16||U
Lenovo|ThinkPad T14s Gen 5||21LS008WGE|999.01|Intel Core Ultra 7 155U|Intel Graphics|16|512|14||
Lenovo|IdeaPad Slim 5 Gen 10||83J3008PGE|999.01|AMD Ryzen 7 7735HS|AMD Radeon 680M|16|1024|15.3||
Lenovo|ThinkPad T16 Gen 3||21MN00EYGE|999.01|Intel Core Ultra 5 125U|Intel Graphics|16|512|16||U
Lenovo|V15 Gen 5||83GW009EGE|1029|Intel Core i7-13620H|Intel UHD Graphics|16|512|15.6||U
Lenovo|V15 Gen 7||83VF007RGE|1029|Intel Core 5 320|Intel Graphics|16|512|15.6||U
Lenovo|ThinkPad L13 2-in-1 Gen 5||21LM003MGE|1099|Intel Core Ultra 7 155U|Intel Graphics|32|512|13.3||
Lenovo|IdeaPad Slim 5i Gen 11||83S5004HGE|1099|Intel Core Ultra 5 325|Intel Graphics|16|512|14||U
Lenovo|V15 Gen 7||83VF007SGE|1159|Intel Core 7 350|Intel Graphics|16|512|15.6||U
Lenovo|ThinkBook 14 Gen 9||21UX0008GE|1183.47|Intel Core Ultra 5 325|Intel Graphics|16|512|14||U
Lenovo|IdeaPad Slim 5a Gen 11||83S20069GE|1199.01|AMD Ryzen AI 7 445|AMD Radeon 840M|16|512|16||U
Lenovo|IdeaPad Slim 3i Gen 11||83VS005MGE|1199.01|Intel Core 7 350|Intel Graphics|16|512|17.3||U
Lenovo|IdeaPad Slim 5a Gen 11||83S10061GE|1199.01|AMD Ryzen AI 7 445|AMD Radeon 840M|16|512|14||U
Lenovo|IdeaPad 5a 2-in-1 Gen 11||83UM003XGE|1199.01|AMD Ryzen AI 7 445|AMD Radeon 840M|16|512|15.3||U
Lenovo|ThinkBook 16 Gen 9||21UR0002GE|1269|Intel Core Ultra 5 325|Intel Graphics|16|512|16||U
Lenovo|IdeaPad Slim 5 Gen 10||83J3008LGE|1299|AMD Ryzen 7 7735HS|AMD Radeon 680M|32|512|15.1||
Lenovo|ThinkPad E14 Gen 8||21Y2004MGE|1309|AMD Ryzen AI 5 330|AMD Radeon 820M|16|512|14||U
Lenovo|ThinkPad L14 Gen 7||21X6001UGE|1409.01|AMD Ryzen AI 5 430|AMD Radeon 840M|16|512|14||U
Lenovo|ThinkPad L16 Gen 3||21XC0019GE|1409.01|AMD Ryzen AI 5 430|AMD Radeon 840M|16|512|16||U
Lenovo|ThinkBook 14 Gen 9||21V0000UGE|1435.01|AMD Ryzen 7 250|AMD Radeon 780M|32|1024|14||U
Lenovo|ThinkBook 16 Gen 9||21UT000RGE|1449|AMD Ryzen 7 250|AMD Radeon 780M|32|1024|16||U
Lenovo|ThinkBook 14 Gen 9||21UX005PGE|1456.06|Intel Core Ultra 5 325|Intel Graphics|32|512|14||U
Lenovo|ThinkPad E14 Gen 8||21Y2008BGE|1475.01|AMD Ryzen AI 7 345|AMD Radeon 840M|32|512|14||U
Lenovo|ThinkPad E16 Gen 4||21Y4006MGE|1489.01|AMD Ryzen AI 7 345|AMD Radeon 840M|32|512|16||U
Lenovo|ThinkBook 16 Gen 9||21UR0059GE|1559.01|Intel Core Ultra 5 325|Intel Graphics|32|512|16||U
Lenovo|ThinkPad T16 Gen 5||21WX0021GE|1775.67|AMD Ryzen AI 5 PRO 440|AMD Radeon 840M|16|512|16||U
Lenovo|ThinkPad L16 Gen 3||21XC001WGE|1789.01|AMD Ryzen AI 7 445|AMD Radeon 840M|32|512|16||U
Lenovo|Yoga Slim 7a Gen 11||83QS0043GE|1799.01|AMD Ryzen AI 7 445|AMD Radeon 840M|32|1024|14||
Lenovo|ThinkPad T16 Gen 5||21WT0028GE|1822.66|Intel Core Ultra 5 325|Intel Graphics|16|512|16||
Lenovo|ThinkPad L14 Gen 7||21X2003NGE|1860.27|Intel Core Ultra 7 355|Intel Graphics|32|512|14||U
Lenovo|ThinkPad T14 Gen 7||21WV001YGE|1865|AMD Ryzen AI 5 PRO 440|AMD Radeon 840M|16|512|14||U
Lenovo|LOQ 17i Gen 10||83JH00EYGE|1899|Intel Core i7-14700HX|NVIDIA GeForce RTX 5070 8GB|24|512|17.3||U
Lenovo|ThinkPad T14 Gen 7||21WN00A0GE|1919.01|Intel Core Ultra 5 325|Intel Graphics|16|512|14||
Lenovo|ThinkPad T14s Gen 7||21YU006QGE|1949.01|Intel Core Ultra 5 325|Intel Graphics|16|512|14||
Lenovo|ThinkPad L16 Gen 3||21X8003CGE|1979.01|Intel Core Ultra 7 355|Intel Graphics|32|512|16||U
Lenovo|Yoga Pro 7 Gen 10||83LX001UGE|1999.01|AMD Ryzen AI 9 365|AMD Radeon 880M|32|1024|14.5||
Lenovo|ThinkPad T14s 2-in-1 Gen 2||21YY0038GE|2079|Intel Core Ultra 5 325|Intel Graphics|16|512|14||
Lenovo|ThinkPad X13 Gen 7||21YH005AGE|2170.46|Intel Core Ultra 5 325|Intel Graphics|32|512|13.3||
Lenovo|ThinkPad P14s Gen 7||21X0001NGE|2269.01|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|32|512|14||U
Lenovo|Legion Pro 5 Gen 10||83LT0098GE|2299.01|AMD Ryzen 9 8945HX|NVIDIA GeForce RTX 5070 8GB|32|1024|16||U
Lenovo|Legion 5i Gen 11||83VK000NGE|2299.01|Intel Core Ultra 7 251HX|NVIDIA GeForce RTX 5060 8GB|32|1024|15.3||U
Lenovo|ThinkPad X13 Gen 7||21YH004EGE|2359.01|Intel Core Ultra 7 355|Intel Graphics|32|512|13.3||
Lenovo|ThinkPad T14 Gen 7||21WV002YGE|2369|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|32|512|14||U
Lenovo|ThinkPad T14 Gen 7||21WN00C3GE|2379|Intel Core Ultra 7 355|Intel Graphics|32|512|14||
Lenovo|ThinkPad T16 Gen 5||21WX002BGE|2395.01|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|32|512|16||U
Lenovo|Legion 5a Gen 11||83Q7002KGE|2399|AMD Ryzen 7 250|NVIDIA GeForce RTX 5060 8GB|32|1024|15.3||U
Lenovo|ThinkPad T14s 2-in-1 Gen 2||21YY002GGE|2399|Intel Core Ultra 5 325|Intel Graphics|32|1024|14||
Lenovo|ThinkPad P16s Gen 5||21XG0015GE|2399|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|32|512|16||
Lenovo|ThinkPad T16 Gen 5||21WT002BGE|2445.01|Intel Core Ultra 7 355|Intel Graphics|32|512|16||
Lenovo|ThinkPad T14s Gen 7||21YW0035GE|2519|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|32|512|14||
Lenovo|Legion Pro 5i Gen 10||83F3009YGE|2599.01|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5070 8GB|32|1024|16||U
Lenovo|Legion Pro 5 Gen 10||83F2004HGE|2599.01|AMD Ryzen 9 9955HX|NVIDIA GeForce RTX 5070 8GB|32|1024|16||U
Lenovo|ThinkPad P14s Gen 7||21XJ001JGE|2649.01|Intel Core Ultra 7 366H|Intel Graphics|32|1024|14.5||
Lenovo|ThinkPad T14s Gen 7||21YU006MGE|2649.01|Intel Core Ultra 7 355|Intel Graphics|32|1024|14||
Lenovo|ThinkPad T14s Gen 7||21YW002KGE|2719.01|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|32|1024|14||
Lenovo|ThinkPad X1 Carbon Gen 14 Aura Edition||21V70075GE|2819|Intel Core Ultra 5 325|Intel Graphics|32|512|14||
Lenovo|ThinkPad X1 2-in-1 Gen 11 Aura Edition||21V9001YGE|2859.01|Intel Core Ultra 5 325|Intel Graphics|32|512|14||
Lenovo|ThinkPad P14s Gen 7||21X0001QGE|2899.01|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|48|1024|14||U
Lenovo|Legion 7a Gen 11||83Q8002XGE|2899.01|AMD Ryzen AI 7 450|NVIDIA GeForce RTX 5060 8GB|32|1024|16||
Lenovo|ThinkPad X1 2-in-1 Gen 10 Aura Edition||21Q00070GE|2939|Intel Core Ultra 7 255U|Intel Graphics|32|1024|14||
Lenovo|ThinkPad X1 Carbon Gen 14 Aura Edition||21V70071GE|2997.67|Intel Core Ultra 7 355|Intel Graphics|32|1024|14||
Lenovo|Yoga Pro 7i Gen 11 Aura Edition||83SN0052GE|2999|Intel Core Ultra 7 356H|NVIDIA GeForce RTX 5050 8GB|32|1024|15.3||
Lenovo|Legion 7i Gen 10||83KY007FGE|3199.01|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5070 8GB|32|1024|16||U
Lenovo|ThinkPad P16s Gen 5||21XG001KGE|3279.01|AMD Ryzen AI 7 PRO 450|AMD Radeon 860M|64|1024|16||
Lenovo|ThinkPad X1 2-in-1 Gen 11 Aura Edition||21V90022GE|3299|Intel Core Ultra 7 355|Intel Graphics|32|1024|14||
Lenovo|ThinkPad P16s i Gen 5||21XE0010GE|3719.01|Intel Core Ultra X9 388H|Intel Arc B390|64|1024|16||
Lenovo|ThinkPad P14s Gen 7||21XJ001WGE|4159|Intel Core Ultra 9 386H|NVIDIA RTX PRO 1000 8GB|64|1024|14.5||
Lenovo|Yoga Pro 9i Gen 10 Aura Edition||83L0007XGE|4499.01|Intel Core Ultra 9 285H|NVIDIA GeForce RTX 5070 8GB|64|1024|16||
Lenovo|ThinkPad P1 Gen 9||21UE000LGE|4501.66|Intel Core Ultra 7 356H|NVIDIA RTX PRO 1000 8GB|32|1024|16||
Lenovo|Legion Pro 7i Gen 10||83F500NPGE|4999.01|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5080 16GB|64|1024|16||U
Lenovo|Legion Pro 7 Gen 10||83RU004EGE|5199|AMD Ryzen 9 9955HX3D|NVIDIA GeForce RTX 5080 16GB|64|1024|16||U
Lenovo|ThinkPad P1 Gen 9||21UE0006GE|5799|Intel Core Ultra 7 356H|NVIDIA RTX PRO 2000 8GB|64|1024|16||
LG|gram Pro 16|16Z90U-K.AUB8GN||2799|Intel Core Ultra X7 358H|Intel Arc Graphics|32|1024|16|1.2|A
LG|gram Pro 17|17Z90TP-G.AA78G||2384|Intel Core Ultra 7 255H|Intel Arc 140T|16|1024|17|1.37|
LG|gram Pro 16|16Z90TR-E.AD8BG||3634|Intel Core Ultra 7 255H|NVIDIA GeForce RTX 5050|32|2048|16|1.36|
LG|gram 16 2-in-1|16T90TP-K.AA78GN||2399|Intel Core Ultra 7 255H|Intel Arc 140T|16|1024|16|1.4|
LG|gram Pro 17|17Z90U-G.AU8BGN||3199|Intel Core Ultra 7 355|Intel Graphics|32|2048|17|1.38|A
LG|gram Pro 17|17Z90TR-E.AD8BGN||3699|Intel Core Ultra 7 255H|NVIDIA GeForce RTX 5050|32|2048|17|1.48|
LG|gram Pro 17|17Z90TR-E.AD8BG||2299|Intel Core Ultra 7 255H|NVIDIA GeForce RTX 5050|32|2048|17|1.48|
LG|gram Pro 16|16Z90U-G.AU78GN||1949.01|Intel Core Ultra 7 355|Intel Graphics|16|1024|16|1.24|A
LG|gram 16 2-in-1|16T95TP-K.AD8BGN||3299|Intel Core Ultra 7 255H|Intel Arc Graphics|32|2048|16|1.4|A
LG|gram 15|15Z80T-G.AU88G||1399|AMD Ryzen AI 7 350|AMD Radeon 860M|32|1024|15.6|1.29|
LG|gram 17|17Z90TL-G.AU79G||2124|Intel Core Ultra 7 256V|Intel Arc Graphics|16|1024|17|1.39|
LG|gram Pro 16|16Z90TR-E.AD8BGN||2474|Intel Core Ultra 7 255H|NVIDIA GeForce RTX 5050|32|2048|16|1.36|
LG|gram Pro 16|16Z90TS-G.AU89G||1899|Intel Core Ultra 7 256V|Intel Arc Graphics|16|1024|16|1.24|
LG|gram 16 2-in-1|16T90TP-K.AA78G||2099|Intel Core Ultra 7 255H|Intel Arc 140T|16|1024|16|1.4|
LG|gram Pro 17|17Z90U-G.AU78GN||2299|Intel Core Ultra 7 355|Intel Graphics|16|1024|17|1.38|A
LG|gram Pro 16|16Z90TS-G.AU8CGN||3174|Intel Core Ultra 7 258V|Intel Arc Graphics|32|2048|16|1.24|
LG|gram 17|17Z90TL-G.AU78G||2124|Intel Core Ultra 7 256V|Intel Arc Graphics|16|1024|17|1.39|
LG|gram 17|17Z90TL-G.AU8BGN||2899|Intel Core Ultra 7 258V|Intel Arc Graphics|32|2048|17|1.39|
LG|gram Pro 17|17Z90TP-G.AD8BGN||3149|Intel Core Ultra 7 255H|Intel Arc 140T|32|2048|17|1.37|
LG|gram 17|17Z90TL-G.AU78GN||2099|Intel Core Ultra 7 256V|Intel Arc Graphics|16|1024|17|1.39|
LG|gram 17|17Z90TL-G.AU79GN||2099|Intel Core Ultra 7 256V|Intel Arc Graphics|16|1024|17|1.39|
LG|gram 16 2-in-1|16T95TP-K.AA78GN||2699|Intel Core Ultra 7 255H|Intel Arc Graphics|16|1024|16|1.4|A
LG|gram Pro 17|17Z90TP-G.AA78GN||2099|Intel Core Ultra 7 255H|Intel Arc 140T|16|1024|17|1.37|
LG|gram Pro 16|16Z90TS-G.AU8CG||2199|Intel Core Ultra 7 258V|Intel Arc Graphics|32|2048|16|1.24|
LG|gram 17|17Z90TL-G.AU8BG||2924|Intel Core Ultra 7 258V|Intel Arc Graphics|32|2048|17|1.39|
LG|gram 15|15Z80T-G.AU75G||1199|AMD Ryzen AI 7 350|AMD Radeon 860M|16|512|15.6|1.29|
LG|gram Pro 17|17Z90TP-G.AD8BG||2299|Intel Core Ultra 7 255H|Intel Arc 140T|32|2048|17|1.37|
Medion|Erazer Beast 16 X15 Ultimate|MD600070|30042519A1|2999.95|AMD Ryzen 9 8940HX|NVIDIA GeForce RTX 5070 Ti|32|1024|16|2.67|A
Medion|Avantum 17 S2|MD600074|30042371A1|1199.95|Intel Core Ultra 7 258V|Intel Arc Graphics|32|1024|17.3||
Medion|Avantum 15 E2e|MD600101|30042731A1|499.95|Intel N100|Built-in graphics|8|128|15.6||
Medion|Erazer Defender 17 P15 Core|MD600088|30042697A1|1799.95|AMD Ryzen 7 8745HX|NVIDIA GeForce RTX 5060|16|500|17.3||
Medion|Avantum 15 S2|MD600071|30042355A1|1049.95|Intel Core Ultra 7 258V|Intel Arc Graphics|32|500|15.6||
Medion|Avantum 15 E3e|MD600115|30042963A1|549.95|Intel N150|Built-in graphics|8|256|15.6||
Medion|Avantum 17 E1|MD600058|30042075A1|999.95|AMD Ryzen 7 7730U|Built-in graphics|32|1024|17.3||
Medion|Erazer Defender 17 P10 Core|MD600081|30042533A1|2399.95|Intel Core i9-14900HX|NVIDIA GeForce RTX 5070|32|1024|17.3||
Medion|Avantum 15 E2e|MD600096|30042669A1|619.95|Intel N305|Built-in graphics|8|256|15.6||
Medion|Avantum 17 E1|MD600056|30042077A1|899.95|AMD Ryzen 7 7730U|Built-in graphics|16|1024|17.3||
Medion|Erazer Beast 16 X10 Ultimate|MD600063|30042477A1|3799.95|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5080|32|2048|16|2.67|A
Medion|Erazer Defender 17 P15 Core|MD600085|30042701A1|2349.95|AMD Ryzen 9 8945HX|NVIDIA GeForce RTX 5070|32|1024|17.3||
Medion|Avantum 14 E1e|MD600091|30042721A1|429.95|Intel Celeron N4500|Intel UHD Graphics|8|128|14||
Medion|Avantum 15 S2|MD600073|30042351A1|829.95|Intel Core Ultra 5 226V|Intel Arc Graphics|16|500|15.6||
Medion|Avantum 17 E1e|MD600034|30041965A1|419.95|Intel N100|Built-in graphics|8|128|17.3||
Medion|Erazer Defender 17 P10 Core|MD600084|30042557A1|1999.95|Intel Core i9-14900HX|NVIDIA GeForce RTX 5060|16|1024|17.3||
Medion|Erazer Beast 16 X10 Ultimate|MD600067|30042489A1|2999.95|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 Ti|32|1024|16|2.67|A
Medion|Avantum 17 E1i|MD600061|30042071A1|899.95|Intel Core i5-13420H|Built-in graphics|32|1024|17.3||
Honor|MagicBook 16|2026|814910003020000101|849.9|Intel Core Ultra 5 325|Intel Graphics|16|512|16|1.64|N
`,
  FR: `
Acer|Chromebook Spin 314|CP314-2HN|NX.KYHEF.006|549.99|Intel N100|Intel UHD Graphics|8|128|14||C
Acer|Aspire Go 15|AG15-72P|NX.JRREF.012|649.99|Intel Core 5 120U|Intel Graphics|8|512|15.6||
Acer|Chromebook Spin 314|CP314-2HN|NX.KYJEF.006|649.99|Intel Core i3-N305|Intel UHD Graphics|8|256|14||C
Acer|Aspire Go Spin 14|AGSP14-31PT|NX.J3UEF.00D|699.99|Intel N250|Intel Graphics|8|256|14||
Acer|Swift Air 14|SFA14-I31|NX.W2LEF.009|699.99|Intel Core 5 320|Intel Graphics|8|512|14||
Acer|Chromebook Plus 516|CB516-1H|NX.JCLEF.00A|699.99|Intel Core 3 100U|Intel Graphics|8|256|16||C
Acer|Aspire Go 15|AG15-42P|NX.J7WEF.00G|749.99|AMD Ryzen 7 5825U|AMD Radeon Graphics|16|512|15.6||
Apple|MacBook Neo 13|||799|Apple A18 Pro|Apple 5-core GPU|8|256|13|1.23|M
Acer|Aspire Go Spin 14|AGSP14-31PT|NX.J3UEF.00C|799.99|Intel Core 3 N355|Intel Graphics|8|512|14||
Acer|Aspire Go 15|AG15-42P|NX.J7WEF.02D|799.99|AMD Ryzen 5 7430U|AMD Radeon Graphics|8|512|15.6||
Acer|Chromebook Plus 516|CB516-1H|NX.JCLEF.00B|799.99|Intel Core 5 120U|Intel Graphics|8|256|16||C
Acer|Aspire Go 15|AG15-72P|NX.JRREF.013|849.99|Intel Core 7 150U|Intel Graphics|16|512|15.6||
Acer|Aspire 16 AI|A16-61M|NX.JLLEF.00A|899.99|AMD Ryzen AI 5 330|AMD Radeon Graphics|16|512|16||
Acer|Aspire Go 15|AG15-72P|NX.JRREF.011|899.99|Intel Core 5 120U|Intel Graphics|16|512|15.6||
Acer|Aspire 14 AI|A14-A71M|NX.JX8EF.003|999.99|AMD Ryzen AI 7 445|AMD Radeon 840M|16|512|14||
Acer|Aspire Go 16|AG16-71P|NX.W34EF.003|1099.99|Intel Core 7 150U|Intel Graphics|16|512|16||
Acer|TravelMate P2|TMP215-55|NX.BGPEF.00B|1099.99|Intel Core 5 120U|Intel Graphics|16|512|15.6||
Acer|TravelMate P2|TMP215-55|NX.BGPEF.00C|1099.99|Intel Core 3 100U|Intel Graphics|8|256|15.6||
Acer|Swift Go 16 AI OLED|SFG16-I71|NX.JWNEF.00A|1199.99|Intel Core Ultra 5 325|Intel Graphics|16|512|16||
Acer|TravelMate P2|TMP215-55|NX.BGPEF.00A|1199.99|Intel Core 7 150U|Intel Graphics|16|512|15.6||
Acer|Aspire Spin 14|ASP14-52MTN|NX.J3LEF.001|1199.99|Intel Core Ultra 5 115U|Intel Graphics|16|512|14||
Acer|Aspire 14 AI|A14-A71M|NX.JX8EF.002|1199.99|AMD Ryzen AI 5 430|AMD Radeon 840M|16|512|14||
Acer|Swift Air 16|SFA16-I31|NX.W4WEF.004|1199.99|Intel Core 5 320|Intel Graphics|8|512|16||
Acer|Swift Air 14|SFA14-I31|NX.W4HEF.001|1199.99|Intel Core 7 350|Intel Graphics|12|512|14||
Acer|Aspire Go 16|AG16-71P|NX.W32EF.008|1299.99|Intel Core 9 270H|Intel Graphics|32|1024|16||
Acer|Aspire 16 AI|A16-61M|NX.JLLEF.00B|1299.99|AMD Ryzen AI 7 345|AMD Radeon Graphics|16|512|16||
Acer|Chromebook Plus Spin 714|CP714-1HN|NX.KYNEF.005|1299.99|Intel Core Ultra 7 155U|Intel Graphics|16|512|14||C
Apple|MacBook Air 13 M5|||1399|Apple M5|Apple 8-core GPU|16|512|13.6|1.23|AM
Acer|Swift Go 14 AI OLED|SFG14-I71|NX.JZSEF.00D|1399.99|Intel Core Ultra 7 355|Intel Graphics|16|512|14||
Acer|Swift Go 14 AI OLED|SFG14-I71|NX.JZSEF.00C|1399.99|Intel Core Ultra 5 325|Intel Graphics|16|512|14||
Acer|Swift Go 16 AI OLED|SFG16-I71|NX.JWNEF.00B|1499.99|Intel Core Ultra 7 355|Intel Graphics|16|512|16||
Acer|Googlebook 14 OLED|GP714-91N|NX.JWJEF.005|1499.99|Intel Core Ultra 5 325|Intel Graphics|16|512|14||C
Acer|Nitro V 17 AI|ANV17-41|NH.QYSEF.00D|1549.99|AMD Ryzen 7 260|NVIDIA GeForce RTX 5050 8GB|16|512|17.3||
Acer|TravelMate P4 Spin 14 AI|TMP414RN-56|NX.BVREF.002|1599.99|Intel Core 7 355|Intel Graphics|16|512|14||
Acer|Googlebook 14 OLED|GP714-91N|NX.JWJEF.006|1599.99|Intel Core Ultra 7 355|Intel Graphics|16|512|14||C
Acer|Swift Air 16|SFA16-I31|NX.W4WEF.005|1599.99|Intel Core 7 350|Intel Graphics|16|512|16||
Acer|Nitro V 15|ANV15-52|NH.QZAEF.015|1649.99|Intel Core 9 270H|NVIDIA GeForce RTX 5060 8GB|16|512|15.6||
Apple|MacBook Air 15 M5|||1699|Apple M5|Apple 10-core GPU|16|512|15.3|1.51|AM
Acer|TravelMate P4 Spin 14 AI|TMP414RN-56|NX.BVREF.001|1699.99|Intel Core Ultra 5 322|Intel Graphics|16|512|14||
Acer|Nitro V 16|ANV16-I12|NH.U8QEF.005|1699.99|Intel Core 7 230H|NVIDIA GeForce RTX 3050 4GB|32|1024|16||
Acer|Aspire 17 Pro|A17-51M|NX.JHDEF.00E|1799.99|Intel Core 9 270H|Intel Graphics|32|1024|17.3||
Acer|Nitro V 15|ANV15-52|NH.QZ9EF.00R|1899.99|Intel Core 9 270H|NVIDIA GeForce RTX 5050 8GB|16|512|15.6||
Acer|Swift Go 16 AI OLED|SFG16-I71|NX.JWNEF.00E|1999.99|Intel Core Ultra 9 386H|Intel Graphics|32|1024|16||
Acer|Nitro V 16S|ANV16S-71|NH.QXDEF.004|1999.99|Intel Core 9 270H|NVIDIA GeForce RTX 5070 8GB|32|1024|16||
Acer|Nitro V 17|ANV17-I31|NH.U4EEF.005|1999.99|Intel Core 9 270H|NVIDIA GeForce RTX 5060 8GB|16|512|17.3||
Acer|Aspire 18 AI|A18-I71M|NX.JZEEF.004|2299.99|Intel Core Ultra 9 386H|Intel Graphics|32|1024|18||
Acer|Predator Helios Neo 16S AI OLED|PHN16S-I51|NH.U3UEF.003|2399.99|Intel Core Ultra 9 386H|NVIDIA GeForce RTX 5060 8GB|32|1024|16||
Acer|TravelMate P4 Spin 14 AI|TMP414RN-56|NX.BVREF.003|2399.99|Intel Core 7 355|Intel Graphics|32|1024|14||
Acer|Nitro V 15|ANV15-52|NH.QZAEF.01N|2399.99|Intel Core 9 270H|NVIDIA GeForce RTX 5060 8GB|32|1024|15.6||
Acer|Nitro 18 AI|AN18-61|NH.QYKEF.005|2499.99|AMD Ryzen AI 9 365|NVIDIA GeForce RTX 5070 8GB|32|1024|18||
Acer|Predator Helios Neo 18 AI|PHN18-I71|NH.U60EF.001|2599.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 8GB|32|1024|18||
Acer|Nitro 18 AI|AN18-61|NH.QYEEF.006|2799.99|AMD Ryzen AI 9 365|NVIDIA GeForce RTX 5070 Ti 12GB|32|1024|18||
Acer|Predator Helios Neo 18 AI|PHN18-I71|NH.U52EF.001|2799.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5060 8GB|32|1024|18||
Acer|Predator Helios Neo 16S AI OLED|PHN16S-I71|NH.U4UEF.001|3099.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 8GB|32|1024|16||
Acer|Nitro 16|AN16-A91|NH.U71EF.004|3199.99|AMD Ryzen 9 9955HX|NVIDIA GeForce RTX 5070 8GB|32|1024|16||
Acer|Nitro 16|AN16-A91|NH.U73EF.005|3499.99|AMD Ryzen 9 9955HX|NVIDIA GeForce RTX 5070 Ti 12GB|32|1024|16||
Acer|Predator Helios Neo 18 AI|PHN18-I71|NH.U55EF.003|3999.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5080 16GB|32|1024|18||
Acer|Predator Helios Neo 16S AI OLED Pro|PHN16S-I71|NH.U4WEF.007|4299.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 Ti 12GB|64|2048|16||
Lenovo|ThinkBook 16 Gen 7||21MW0010FR|949.01|AMD Ryzen 7 7735HS|AMD Radeon 680M|16|512|16||U
Lenovo|ThinkBook 14 Gen 8||21SJ006QFR|949.01|Intel Core Ultra 5 225U|Intel Graphics|16|512|14||U
Lenovo|IdeaPad Slim 3 Gen 10||83K700GNFR|999|AMD Ryzen 7 170|AMD Radeon Graphics|16|512|15.3||U
Lenovo|ThinkPad E16 Gen 3||21ST001GFR|1049|AMD Ryzen 5 230|AMD Radeon 760M|16|512|16||U
Lenovo|IdeaPad Slim 3i Gen 10||83KD002NFR|1099.01|Intel Core 3 100U|Intel Graphics|16|512|15.3||U
Lenovo|IdeaPad Slim 5 Gen 10||83J20070FR|1199|AMD Ryzen 5 7535HS|AMD Radeon 660M|16|512|13.3||
Lenovo|ThinkPad P14s Gen 6||21QL004NFR|1199|AMD Ryzen AI 5 PRO 340|AMD Radeon 840M|16|512|14||U
Lenovo|ThinkBook 16 Gen 8||21SK006QFR|1249.01|Intel Core Ultra 5 225U|Intel Graphics|16|512|16||U
Lenovo|IdeaPad Slim 5 Gen 10||83J20071FR|1299|AMD Ryzen 7 7735HS|AMD Radeon 680M|16|512|13.3||
Lenovo|Slim 3 Gen 8||82XQ01T7FR|1299|AMD Ryzen 5 40|AMD Radeon 610M|16|512|15.6||
Lenovo|ThinkPad P16s Gen 4||21QR0055FR|1299|AMD Ryzen AI 7 PRO 350|AMD Radeon 860M|16|512|16||U
Lenovo|ThinkBook 14 Gen 8||21SJ007NFR|1299|Intel Core Ultra 7 255H|Intel Arc 140T|16|512|14||U
Lenovo|IdeaPad Slim 5 Gen 10||83J2006GFR|1349|AMD Ryzen 7 7735HS|AMD Radeon 680M|16|512|13.3||
Lenovo|LOQ 15 Gen 10||83JG00J0FR|1399.01|AMD Ryzen 7 250|NVIDIA GeForce RTX 5060 8GB|16|512|15.6||U
Lenovo|IdeaPad Slim 5 Gen 10||83J3008WFR|1399.01|AMD Ryzen 7 7735HS|AMD Radeon 680M|32|512|15.1||
Lenovo|ThinkPad E14 Gen 7||21SX000VFR|1499|Intel Core Ultra 7 255H|Intel Arc 140T|16|512|14||U
Lenovo|ThinkBook 16 Gen 8||21SK007BFR|1499|Intel Core Ultra 7 255H|Intel Arc 140T|16|512|16||U
Lenovo|IdeaPad 5 2-in-1 Gen 10||83KT006WFR|1599|AMD Ryzen AI 7 350|AMD Radeon 860M|16|512|14||
Lenovo|ThinkPad P14s Gen 6||21QL004PFR|1699.01|AMD Ryzen AI 7 PRO 350|AMD Radeon 860M|32|1024|14||U
Lenovo|Yoga Slim 7i Gen 9 Aura Edition||83HM003BFR|1699.01|Intel Core Ultra 7 256V|Intel Arc 140V|16|512|15.3||
Lenovo|ThinkPad P14s Gen 6||21QL0073FR|1699.01|AMD Ryzen AI 7 PRO 350|AMD Radeon 860M|32|512|14||U
Lenovo|ThinkPad T14 Gen 6||21QC004MFR|1799|Intel Core Ultra 7 255U|Intel Graphics|16|512|14||U
Lenovo|Legion Pro 5i Gen 10||83NN004TFR|1849.01|Intel Core i7-14650HX|NVIDIA GeForce RTX 5060 8GB|16|1024|16||U
Lenovo|Legion 5i Gen 10||83F00088FR|1899|Intel Core Ultra 7 255HX|NVIDIA GeForce RTX 5070 8GB|32|512|15.1||U
Lenovo|Yoga Slim 7 Gen 10||83JY00A9FR|1899|AMD Ryzen AI 7 350|AMD Radeon 860M|32|512|14||
Lenovo|ThinkPad X9 15 Aura Edition||21Q6001SFR|1999.01|Intel Core Ultra 5 226V|Intel Arc 130V|16|512|15.3||
Lenovo|Yoga Slim 9i Gen 10||83CX0046FR|1999.01|Intel Core Ultra 7 256V|Intel Arc 140V|16|1024|14||
Lenovo|ThinkPad X1 Carbon Gen 13 Aura Edition||21NX008RFR|1999.01|Intel Core Ultra 7 255U|Intel Graphics|16|512|14||
Lenovo|Legion 5 Gen 10||83F10074FR|2099|AMD Ryzen AI 7 350|NVIDIA GeForce RTX 5060 8GB|32|1024|15.1||U
Lenovo|Legion Pro 5i Gen 10||83NN007GFR|2099|Intel Core i7-14700HX|NVIDIA GeForce RTX 5060 8GB|16|1024|16||U
Lenovo|Yoga Pro 7i Gen 11 Aura Edition||83SN0055FR|2199|Intel Core Ultra 7 356H|NVIDIA GeForce RTX 5050 8GB|32|1024|15.3||
Lenovo|Legion Pro 5 Gen 10||83LT004BFR|2199|AMD Ryzen 9 8940HX|NVIDIA GeForce RTX 5060 8GB|32|1024|16||U
Lenovo|Legion 5i Gen 10||83LY00X3FR|2299.01|Intel Core i7-13650HX|NVIDIA GeForce RTX 5070 8GB|32|512|15.1||U
Lenovo|ThinkPad X1 Carbon Gen 12||21KC00F9FR|2499|Intel Core Ultra 7 155U|Intel Graphics|16|1024|14||
Lenovo|ThinkPad X1 Carbon Gen 12||21KC00FAFR|2499|Intel Core Ultra 7 155U|Intel Graphics|16|1024|14||
Lenovo|Legion 5 Gen 10||83F1006UFR|2499|AMD Ryzen AI 7 350|NVIDIA GeForce RTX 5060 8GB|32|1024|15.1||U
Lenovo|Yoga Pro 7i Gen 11 Aura Edition||83SN004FFR|2599.01|Intel Core Ultra 7 356H|NVIDIA GeForce RTX 5050 8GB|32|1024|15.3||
Lenovo|Legion Pro 5 Gen 10||83LT00A0FR|2699|AMD Ryzen 9 8940HX|NVIDIA GeForce RTX 5070 8GB|32|1024|16||U
Lenovo|ThinkPad P16s Gen 3||21KS0051FR|2699|Intel Core Ultra 7 165H|NVIDIA RTX 500 Ada 4GB|32|1024|16||U
Lenovo|ThinkPad X1 Carbon Gen 13 Aura Edition||21NS016TFR|2799|Intel Core Ultra 7 268V|Intel Arc 140V|32|512|14||
Lenovo|ThinkPad P16s Gen 4||21QV005SFR|2799|Intel Core Ultra 7 255H|NVIDIA RTX PRO 500 6GB|32|1024|16||U
Lenovo|Legion Pro 5i Gen 10||83NN007CFR|2799|Intel Core i9-14900HX|NVIDIA GeForce RTX 5070 12GB|32|1024|16||U
Lenovo|ThinkPad X1 2-en-1 Gen 9||21KE0088FR|2899.01|Intel Core Ultra 7 155U|Intel Graphics|16|1024|14||
Lenovo|ThinkPad P14s Gen 6||21RV0019FR|2999|AMD Ryzen AI 9 HX PRO 370|AMD Radeon 890M|64|2048|14||U
Lenovo|ThinkPad X1 2-en-1 Gen 9||21KE0084FR|3199.01|Intel Core Ultra 7 155U|Intel Graphics|32|1024|14||
Lenovo|Legion Pro 5i Gen 10||83LU0068FR|3199.01|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5070 Ti 12GB|32|1024|16||U
Lenovo|Legion Pro 7i Gen 10||83F5008KFR|3799.01|Intel Core Ultra 9 275HX|NVIDIA GeForce RTX 5080 16GB|32|1024|16||U
Lenovo|ThinkPad P1 Gen 7||21KV0040FR|5999|Intel Core Ultra 9 185H|NVIDIA RTX 3000 Ada 8GB|64|1024|16||
Honor|MagicBook 16|2026|813310003020000101|1199.9|Intel Core Ultra 5 325|Intel Graphics|16|512|16|1.64|N
`,
  ES: `
Acer|Aspire Go 15|AG15-72P|NX.JRREB.01V|599.99|Intel Core 5 120U|Intel Graphics|8|512|15.6||
Acer|Aspire Go Spin 14|AGSP14-31PT|NX.J3UEB.004|699.99|Intel N250|Intel Graphics|8|256|14||
Acer|Aspire Go 15|AG15-42P|NX.J7WEB.05Y|749.99|AMD Ryzen 7 5825U|AMD Radeon Graphics|16|512|15.6||
Acer|Chromebook Plus 516|CB516-1H|NX.JCLEB.00N|749.99|Intel Core 5 120U|Intel Graphics|8|512|16||C
Apple|MacBook Neo 13|||799|Apple A18 Pro|Apple 5-core GPU|8|256|13|1.23|M
Acer|Aspire Go Spin 14|AGSP14-31PT|NX.J3UEB.005|799.99|Intel Core 3 N355|Intel Graphics|8|512|14||
Acer|Aspire Go 15|AG15-72P|NX.JRREB.01U|799.99|Intel Core 7 150U|Intel Graphics|16|512|15.6||
Acer|Aspire 16 AI|A16-61M|NX.JLLEB.001|849.99|AMD Ryzen AI 5 330|AMD Radeon Graphics|16|512|16||
Acer|Aspire Go 16|AG16-71P|NX.W34EB.003|899.99|Intel Core 7 150U|Intel Graphics|16|512|16||
Acer|Aspire Go 15|AG15-72P|NX.JRREB.01T|899.99|Intel Core 5 120U|Intel Graphics|16|512|15.6||
Acer|Chromebook Plus Spin 514|CP514-4HN|NX.KYQEB.005|899.99|Intel Core 5 120U|Intel Graphics|8|256|14||C
Acer|Aspire 14 AI|A14-A71M|NX.JX8EB.003|949.99|AMD Ryzen AI 7 445|AMD Radeon 840M|16|512|14||
Acer|Swift Air 14|SFA14-I31|NX.W4HEB.001|999.99|Intel Core 7 350|Intel Graphics|12|512|14||
Acer|Swift Air 14|SFA14-I31|NX.W2MEB.001|999.99|Intel Core 5 320|Intel Graphics|8|512|14||
Acer|Chromebook Plus 516|CB516-1H|NX.JCLEB.00P|1099.99|Intel Core 7 150U|Intel Graphics|16|512|16||C
Acer|Swift Go 14 AI OLED|SFG14-I71|NX.JZSEB.001|1199.99|Intel Core Ultra 5 325|Intel Graphics|16|512|14||
Acer|Aspire Spin 14|ASP14-52MTN|NX.J3LEB.011|1199.99|Intel Core Ultra 5 115U|Intel Graphics|16|512|14||
Acer|Aspire 14 AI|A14-A71M|NX.JX8EB.002|1199.99|AMD Ryzen AI 5 430|AMD Radeon 840M|16|512|14||
Acer|Swift Air 16|SFA16-I31|NX.W4WEB.001|1199.99|Intel Core 5 320|Intel Graphics|8|512|16||
Acer|Aspire Go 16|AG16-71P|NX.W32EB.005|1299.99|Intel Core 9 270H|Intel Graphics|32|1024|16||
Acer|Chromebook Plus Spin 714|CP714-1HN|NX.KYNEB.006|1299.99|Intel Core Ultra 5 125U|Intel Graphics|16|512|14||C
Acer|Aspire 16 AI|A16-61M|NX.JLLEB.002|1299.99|AMD Ryzen AI 7 345|AMD Radeon Graphics|16|512|16||
Acer|Aspire Go 16|AG16-71P|NX.W34EB.002|1399.99|Intel Core 7 150U|Intel Graphics|32|1024|16||
Apple|MacBook Air 13 M5|||1429|Apple M5|Apple 8-core GPU|16|512|13.6|1.23|AM
Acer|Aspire 17|A17-51M|NX.JHDEB.007|1499.99|Intel Core 9 270H|Intel Graphics|32|1024|17.3||
Acer|Nitro V 15|ANV15-52|NH.QZ8EB.017|1499.99|Intel Core 9 270H|NVIDIA GeForce RTX 5060 8GB|16|512|15.6||
Acer|Googlebook 14 OLED|GP714-91N|NX.JWJEB.002|1499.99|Intel Core Ultra 5 325|Intel Graphics|16|512|14||C
Acer|Chromebook Plus Spin 714|CP714-1HN|NX.KYNEB.007|1499.99|Intel Core Ultra 7 155U|Intel Graphics|16|512|14||C
Acer|Swift Go 14 AI OLED|SFG14-I71|NX.JZSEB.002|1599.99|Intel Core Ultra 7 355|Intel Graphics|16|512|14||
Acer|Swift Air 16|SFA16-I31|NX.W4WEB.002|1599.99|Intel Core 7 350|Intel Graphics|16|512|16||
Acer|Aspire 17|A17-51M|NX.J02EB.00E|1599.99|Intel Core 7 150U|Intel Graphics|32|1024|17.3||
Acer|Googlebook 14 OLED|GP714-91N|NX.JWJEB.003|1599.99|Intel Core Ultra 7 355|Intel Graphics|16|512|14||C
Apple|MacBook Air 15 M5|||1729|Apple M5|Apple 10-core GPU|16|512|15.3|1.51|AM
Acer|Nitro V 15|ANV15-52|NH.QZ7EB.017|1799.99|Intel Core 9 270H|NVIDIA GeForce RTX 5050 8GB|16|512|15.6||
Acer|Nitro V 17|ANV17-I31|NH.U4HEB.001|1999.99|Intel Core 9 270H|NVIDIA GeForce RTX 5060 8GB|16|512|17.3||
Acer|Nitro 18 AI|AN18-61|NH.QYKEB.001|2199.99|AMD Ryzen AI 9 365|NVIDIA GeForce RTX 5070 8GB|32|1024|18||
Acer|Nitro V 15|ANV15-52|NH.QZ9EB.016|2199.99|Intel Core 9 270H|NVIDIA GeForce RTX 5050 8GB|32|1024|15.6||
Acer|Nitro V 15|ANV15-52|NH.QZAEB.01B|2399.99|Intel Core 9 270H|NVIDIA GeForce RTX 5060 8GB|32|1024|15.6||
Acer|Nitro V 16 AI|ANV16-A31|NH.U6WEB.002|2499.99|AMD Ryzen 9 270|NVIDIA GeForce RTX 5070 8GB|16|1024|16||
Acer|Nitro V 16 AI|ANV16-A31|NH.U6WEB.001|2699.99|AMD Ryzen 9 270|NVIDIA GeForce RTX 5070 8GB|32|1024|16||
Acer|Nitro 18 AI|AN18-61|NH.QYEEB.001|2899.99|AMD Ryzen AI 9 365|NVIDIA GeForce RTX 5070 Ti 12GB|32|1024|18||
Acer|Predator Helios Neo 16S AI OLED|PHN16S-I71|NH.U4UEB.001|3099.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 8GB|32|1024|16||
Acer|Predator Helios Neo 16S AI OLED|PHN16S-I71|NH.U4WEB.001|3499.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 Ti 12GB|32|1024|16||
Acer|Nitro 16|AN16-A91|NH.U73EB.001|3499.99|AMD Ryzen 9 9955HX|NVIDIA GeForce RTX 5070 Ti 12GB|32|1024|16||
Lenovo|IdeaPad 5 2-in-1 Gen 10||83KT006YSP|1049.01|AMD Ryzen AI 7 350|AMD Radeon 860M|16|512|14||
Lenovo|ThinkPad X13 Gen 4||21J30084SP|1499.01|AMD Ryzen 5 PRO 7540U|AMD Radeon 740M|16|512|13.3||
LG|gram 14|14Z90U-G.AU85BN||1699.01|Intel Core Ultra 7 355|Intel Graphics|32|512|14|1.12|
LG|gram Pro 16 2-in-1|16T90TP-K.AD88BN||2149|Intel Core Ultra 7 255H|Intel Arc Graphics|32|1024|16|1.4|
LG|gram 16|16Z90TL-G.AU78B||1048.89|Intel Core Ultra 7 258V|Intel Arc Graphics|16|1024|16|1.24|
LG|gram 17|17Z90TL-G.AU99BN||2449|Intel Core Ultra 9 288V|Intel Arc Graphics|32|1024|17|1.39|
LG|gram Pro 16|16Z90TS-G.AU99BN||2399|Intel Core Ultra 9 288V|Intel Arc Graphics|32|1024|16|1.24|
LG|gram Pro 17|17Z90U-G.AU88BN||1999|Intel Core Ultra 7 355|Intel Arc Graphics|32|1024|17|1.38|
LG|gram 16|16Z90TL-V.AZ85BN||2199|Intel Core Ultra 7 258V|Intel Arc Graphics|32|512|16|1.24|
LG|gram 16|16Z90T-G.AA78B||1198.88|Intel Core Ultra 7 255H|Intel Arc Graphics|16|1024|16|1.2|
LG|gram 15|15Z80T-G.AU78B||1549|AMD Ryzen AI 7 350|AMD Radeon Graphics|16|1024|15|1.29|
LG|gram 15|15Z80T-G.AU88B||1399|AMD Ryzen AI 7 350|AMD Radeon Graphics|32|1024|15|1.29|
LG|gram 16|16Z90TL-G.AU88BN||1599|Intel Core Ultra 7 258V|Intel Arc Graphics|32|1024|16|1.24|
LG|gram 15|15Z80T-G.AU75B||1599|AMD Ryzen AI 7 350|AMD Radeon Graphics|16|512|15|1.29|
LG|gram 17|17Z90UB-H.AU96BN||2249|Intel Core Ultra X9 388H|Intel Arc Graphics|32|512|17|1.54|
LG|gram 14|14Z95U-G.AU85BN||1599|AMD Ryzen AI 7 450|AMD Radeon Graphics|32|1024|14|1.12|
LG|gram Pro 16|16Z90U-K.AUB8BN||2149|Intel Core Ultra X7 358H|Intel Arc Graphics|32|1024|16|1.2|
LG|gram 14|14Z90U-G.AU88BN||1899.01|Intel Core Ultra 7 355|Intel Graphics|32|1024|14|1.12|
LG|gram 17|17Z90TL-G.AU88BN||1742.21|Intel Core Ultra 7 258V|Intel Arc Graphics|32|1024|17|1.39|
LG|gram 16|16Z90TL-G.AU85BN||1599|Intel Core Ultra 7 258V|Intel Arc Graphics|32|512|16|1.24|
LG|gram 15|15Z80T-G.AS55B||1249|AMD Ryzen AI 5 340|AMD Radeon Graphics|16|512|15|1.29|
LG|gram 14|14Z95U-G.AU88BN||1699.01|AMD Ryzen AI 7 450|AMD Radeon Graphics|32|1024|14|1.12|
LG|gram Pro 16|16Z90U-G.AU88BN||1949|Intel Core Ultra 7 355|Intel Arc Graphics|32|1024|16|1.24|
LG|gram 17|17Z90TL-G.AU88B||1949|Intel Core Ultra 7 258V|Intel Arc Graphics|32|1024|17|1.39|
LG|gram 14|14Z90T-G.AD88B||1799|Intel Core Ultra 7 255H|Intel Arc Graphics|32|1024|14|1.12|
LG|gram 14|14Z95U-G.AS55BN||1099.01|AMD Ryzen AI 5 435|AMD Radeon Graphics|16|512|14|1.12|
LG|gram Pro 16|16Z90TR-E.AD88B||2649|Intel Core Ultra 7 255H|Built-in graphics|32|1024|16|1.36|
LG|gram 16|16Z90U-G.AU85BN||1799|Intel Core Ultra 7 355|Intel Arc Graphics|32|512|16|1.24|
LG|gram 15|15Z80T-G.AS58B||1299|AMD Ryzen AI 5 340|AMD Radeon Graphics|16|1024|15|1.29|
LG|gram Pro 17|17Z90TR-E.AD88B||2699|Intel Core Ultra 7 255H|Built-in graphics|32|1024|17|1.48|
Honor|MagicBook 16|2026|82340110003020000201|849|Intel Core Ultra 5 325|Intel Graphics|16|512|16|1.64|N
`,
  IT: `
Acer|Aspire Go 15|AG15-72P|NX.JRRET.01L|649.99|Intel Core 5 120U|Intel Graphics|8|512|15.6||
Acer|Aspire Go Spin 14|AGSP14-31PT|NX.J3UET.007|699.99|Intel N250|Intel Graphics|8|256|14||
Acer|Aspire Go 15|AG15-72P|NX.JTRET.00F|699.99|Intel Core 5 120U|Intel Graphics|16|512|15.6||
Acer|Aspire Go Spin 14|AGSP14-31PT|NX.J3UET.008|749.99|Intel Core 3 N355|Intel Graphics|8|512|14||
Acer|Swift Air 14|SFA14-I31|NX.W2MET.001|749.99|Intel Core 5 320|Intel Graphics|8|512|14||
Apple|MacBook Neo 13|||799|Apple A18 Pro|Apple 5-core GPU|8|256|13|1.23|M
Acer|Chromebook Plus 516|CB516-1H|NX.JCLET.009|799.99|Intel Core 5 120U|Intel Graphics|8|512|16||C
Acer|Aspire Go 15|AG15-42P|NX.J7WET.02R|799.99|AMD Ryzen 5 7430U|AMD Radeon Graphics|8|512|15.6||
Acer|Aspire Go 15|AG15-72P|NX.JTRET.00G|849.99|Intel Core 7 150U|Intel Graphics|16|1024|15.6||
Acer|TravelMate P2|TMP215-55|NX.BGPET.00G|899.99|Intel Core 3 100U|Intel Graphics|8|256|15.6||
Acer|Aspire Go 15|AG15-42P|NX.J7WET.02S|899.99|AMD Ryzen 7 5825U|AMD Radeon Graphics|16|512|15.6||
Acer|Chromebook Plus Spin 514|CP514-4HN|NX.KYQET.003|899.99|Intel Core 5 120U|Intel Graphics|8|256|14||C
Acer|Aspire Go 16|AG16-71P|NX.W34ET.002|899.99|Intel Core 5 120U|Intel Graphics|8|512|16||
Acer|Aspire 14 AI|A14-A71M|NX.JX8ET.001|949.99|AMD Ryzen AI 5 430|AMD Radeon 840M|16|512|14||
Acer|Chromebook Plus Spin 714|CP714-1HN|NX.KYNET.005|999.99|Intel Core Ultra 5 125U|Intel Graphics|16|512|14||C
Acer|Aspire Go 15|AG15-72P|NX.JRRET.01K|999.99|Intel Core 7 150U|Intel Graphics|16|512|15.6||
Acer|Aspire 14 AI|A14-A71M|NX.JX8ET.002|1049.99|AMD Ryzen AI 7 445|AMD Radeon 840M|16|512|14||
Acer|Chromebook Plus 516|CB516-1H|NX.JCLET.00A|1049.99|Intel Core 7 150U|Intel Graphics|16|512|16||C
Acer|Aspire 17|A17-51M|NX.J02ET.008|1099.99|Intel Core 7 150U|Intel Graphics|16|512|17.3||
Acer|Aspire 16 AI|A16-61M|NX.JLLET.005|1099.99|AMD Ryzen AI 5 330|AMD Radeon Graphics|16|512|16||
Acer|Aspire 16 AI|A16-61M|NX.JLLET.004|1199.99|AMD Ryzen AI 7 345|AMD Radeon Graphics|16|512|16||
Acer|Swift Go 14 AI OLED|SFG14-I71|NX.JZSET.003|1199.99|Intel Core Ultra 5 325|Intel Graphics|16|512|14||
Acer|Swift Air 14|SFA14-I31|NX.W4HET.001|1199.99|Intel Core 7 350|Intel Graphics|12|512|14||
Acer|Swift Air 16|SFA16-I31|NX.W4WET.007|1199.99|Intel Core 5 320|Intel Graphics|8|512|16||
Acer|Aspire Go 16|AG16-71P|NX.W34ET.003|1199.99|Intel Core 7 150U|Intel Graphics|16|512|16||
Acer|Swift Go 16 AI OLED|SFG16-I71|NX.JWNET.005|1249.99|Intel Core Ultra 7 355|Intel Graphics|16|512|16||
Acer|Aspire Go 16|AG16-71P|NX.W32ET.004|1299.99|Intel Core 9 270H|Intel Graphics|32|1024|16||
Acer|Aspire Spin 14|ASP14-52MTN|NX.J3LET.00C|1299.99|Intel Core Ultra 5 115U|Intel Graphics|16|512|14||
Acer|Aspire 17|A17-51M|NX.JHDET.00C|1399.99|Intel Core 9 270H|Intel Graphics|32|1024|17.3||
Acer|Aspire 17 Pro|A17-51M|NX.J02ET.00E|1399.99|Intel Core 7 150U|Intel Graphics|32|512|17.3||
Acer|Swift Go 16 AI OLED|SFG16-I71|NX.JWNET.004|1399.99|Intel Core Ultra 5 325|Intel Graphics|16|512|16||
Apple|MacBook Air 13 M5|||1449|Apple M5|Apple 8-core GPU|16|512|13.6|1.23|AM
Acer|Nitro V 15|ANV15-52|NH.QZ9ET.027|1499.99|Intel Core 9 270H|NVIDIA GeForce RTX 5050 8GB|16|512|15.6||
Acer|Googlebook 14 OLED|GP714-91N|NX.JWJET.001|1499.99|Intel Core Ultra 5 325|Intel Graphics|16|512|14||C
Acer|Aspire Go 16|AG16-71P|NX.W34ET.005|1499.99|Intel Core 7 150U|Intel Graphics|32|1024|16||
Acer|Chromebook Plus Spin 714|CP714-1HN|NX.KYNET.006|1499.99|Intel Core Ultra 7 155U|Intel Graphics|16|512|14||C
Acer|Swift Go 14 AI OLED|SFG14-I71|NX.JZSET.004|1599.99|Intel Core Ultra 7 355|Intel Graphics|16|512|14||
Acer|Swift Air 16|SFA16-I31|NX.W4WET.008|1599.99|Intel Core 7 350|Intel Graphics|16|512|16||
Acer|Googlebook 14 OLED|GP714-91N|NX.JWJET.002|1599.99|Intel Core Ultra 7 355|Intel Graphics|16|512|14||C
Acer|Aspire 17|A17-51M|NX.J02ET.00F|1599.99|Intel Core 7 150U|Intel Graphics|32|1024|17.3||
Acer|TravelMate P4 Spin 14 AI|TMP414RN-56|NX.BVRET.004|1699.99|Intel Core Ultra 5 322|Intel Graphics|16|512|14||
Apple|MacBook Air 15 M5|||1749|Apple M5|Apple 10-core GPU|16|512|15.3|1.51|AM
Acer|Nitro V 17|ANV17-I31|NH.U4EET.001|1899.99|Intel Core 9 270H|NVIDIA GeForce RTX 5060 8GB|16|512|17.3||
Acer|Nitro V 17 AI|ANV17-41|NH.QYUET.00B|1999.99|AMD Ryzen 7 260|NVIDIA GeForce RTX 5060 8GB|32|1024|17.3||
Acer|Nitro V 15|ANV15-52|NH.QZ9ET.02E|1999.99|Intel Core 7 240H|NVIDIA GeForce RTX 5050 8GB|32|1024|15.6||
Acer|Nitro V 15|ANV15-52|NH.QZAET.01Q|1999.99|Intel Core 9 270H|NVIDIA GeForce RTX 5060 8GB|16|512|15.6||
Acer|Nitro V 16 AI|ANV16-A31|NH.U6WET.00H|2099.99|AMD Ryzen 9 270|NVIDIA GeForce RTX 5070 8GB|16|1024|16||
Acer|Nitro V 15|ANV15-52|NH.QZ9ET.02F|2199.99|Intel Core 9 270H|NVIDIA GeForce RTX 5050 8GB|32|1024|15.6||
Acer|Nitro V 15|ANV15-52|NH.QZAET.023|2199.99|Intel Core 7 240H|NVIDIA GeForce RTX 5060 8GB|32|1024|15.6||
Acer|Nitro V 17 AI|ANV17-41|NH.QYSET.006|2299.99|AMD Ryzen 7 260|NVIDIA GeForce RTX 5050 8GB|32|1024|17.3||
Acer|Nitro V 15|ANV15-52|NH.QZAET.027|2399.99|Intel Core 9 270H|NVIDIA GeForce RTX 5060 8GB|32|1024|15.6||
Acer|Nitro V 16 AI|ANV16-A31|NH.U6WET.00G|2799.99|AMD Ryzen 9 270|NVIDIA GeForce RTX 5070 8GB|32|1024|16||
Acer|Predator Helios Neo 16S AI OLED|PHN16S-I71|NH.U4UET.001|3099.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 8GB|32|1024|16||
Acer|Nitro 16|AN16-A91|NH.U73ET.001|3499.99|AMD Ryzen 9 9955HX|NVIDIA GeForce RTX 5070 Ti 12GB|32|1024|16||
Acer|Predator Helios Neo 18 AI|PHN18-I71|NH.U53ET.003|3699.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 Ti 12GB|32|1024|18||
Acer|Predator Helios Neo 18 AI|PHN18-I71|NH.U53ET.004|3999.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 Ti 12GB|64|1024|18||
Lenovo|Yoga Slim 7 Gen 10||83JY00AAIX|1776.84|AMD Ryzen AI 7 350|AMD Radeon 860M|32|1024|14||
Lenovo|LOQ 15 Gen 10||83JG00GUIX|2099.01|AMD Ryzen 7 250|NVIDIA GeForce RTX 5060 8GB|32|512|15.6||U
Lenovo|Legion 5i Gen 10||83LY00X4IX|2299|Intel Core i7-13650HX|NVIDIA GeForce RTX 5060 8GB|16|512|15.1||U
Lenovo|ThinkPad P1 Gen 7||21KV0041IX|6499|Intel Core Ultra 9 185H|NVIDIA RTX 3000 Ada 8GB|64|512|16||
LG|gram Pro 16|16Z90TP-K.AD88D||2149|Intel Core Ultra 7 255H|Intel Arc Graphics|32|1024|16|1.2|A
LG|gram 17|17Z90TL-G.AU78DN||1499|Intel Core Ultra 7 256V|Intel Arc Graphics|16|1024|17|1.39|A
LG|gram 16|16Z90TL-G.AU78D||1299|Intel Core Ultra 7 256V|Intel Arc Graphics|16|512|16|1.24|A
LG|gram 17|17Z90TL-G.AU88D||1999|Intel Core Ultra 7 258V|Intel Arc Graphics|32|1024|17|1.39|A
LG|gram 17|17Z90TL-G.AU75DN||1448.99|Intel Core Ultra 7 256V|Intel Arc Graphics|16|512|17|1.39|A
Honor|MagicBook 16|2026|82390110003020000101|1199.9|Intel Core Ultra 5 325|Intel Graphics|16|512|16|1.64|N
`,
  NL: `
Acer|Chromebook Plus 516|CB516-1H|NX.JCLEH.006|549.99|Intel Core 3 100U|Intel Graphics|8|256|16||C
Apple|MacBook Neo 13|||799|Apple A18 Pro|Apple 5-core GPU|8|256|13|1.23|M
Acer|Aspire 17|A17-51M|NX.J02EH.014|799.99|Intel Core 7 150U|Intel Graphics|16|512|17.3||
Acer|Swift Air 14|SFA14-I31|NX.W4EEH.004|799.99|Intel Core 5 320|Intel Graphics|8|512|14||
Acer|Aspire Go 15|AG15-72P|NX.JRREH.01A|799.99|Intel Core 5 120U|Intel Graphics|8|512|15.6||
Acer|Aspire Go Spin 14|AGSP14-31PT|NX.J3UEH.003|799.99|Intel Core 3 N355|Built-in graphics|16|512|14||
Acer|Aspire 16 AI|A16-61M|NX.JLLEH.00M|899.99|AMD Ryzen AI 7 345|AMD Radeon Graphics|16|512|16||
Acer|Aspire 17|A17-51M|NX.J02EH.003|899.99|Intel Core 7 150U|Intel Graphics|16|1024|17.3||
Acer|Chromebook Plus 516|CB516-1H|NX.JCLEH.004|899.99|Intel Core 7 150U|Intel Graphics|16|512|16||C
Acer|Aspire Go 15|AG15-72P|NX.JRREH.015|899.99|Intel Core 5 120U|Intel Graphics|16|512|15.6||
Acer|Aspire Go 15|AG15-72P|NX.JRREH.018|999.99|Intel Core 7 150U|Intel Graphics|16|512|15.6||
Acer|Aspire Spin 14|ASP14-52MTN|NX.J3LEH.003|1099.99|Intel Core Ultra 5 115U|Intel Graphics|16|512|14||
Acer|Swift Air 14|SFA14-I31|NX.W4JEH.008|1099.99|Intel Core 7 350|Intel Graphics|12|512|14||
Acer|Aspire 16 AI|A16-61M|NX.JLLEH.00K|1099.99|AMD Ryzen AI 5 330|AMD Radeon Graphics|16|512|16||
Acer|Swift Go 14 AI OLED|SFG14-I71|NX.JZSEH.001|1149.99|Intel Core Ultra 5 325|Intel Graphics|16|512|14||
Acer|Swift Go 16 AI OLED|SFG16-I71|NX.JWNEH.001|1149.99|Intel Core Ultra 5 325|Intel Graphics|16|512|16||
Acer|Aspire 17 Pro|A17-51M|NX.J02EH.01G|1199.99|Intel Core 5 120U|Intel Graphics|16|512|17.3||
Acer|TravelMate X2|TMX215-51|NX.BXPEH.006|1199.99|Intel Core 5 320|Intel Graphics|16|512|15.6||
Acer|Aspire Go 16|AG16-71P|NX.W34EH.003|1199.99|Intel Core 7 150U|Intel Graphics|16|512|16||
Acer|TravelMate X2|TMX215-51|NX.BXPEH.007|1299.99|Intel Core 7 350|Intel Graphics|16|512|15.6||
Acer|Chromebook Plus Spin 714|CP714-1HN|NX.KYNEH.00K|1299.99|Intel Core Ultra 5 125U|Intel Graphics|16|512|14||C
Acer|Aspire 14 AI|A14-A71M|NX.JX8EH.001|1299.99|AMD Ryzen AI 7 445|AMD Radeon 840M|16|512|14||
Acer|Nitro V 17 AI|ANV17-41|NH.QYSEH.006|1399.99|AMD Ryzen 7 260|NVIDIA GeForce RTX 5050 8GB|16|512|17.3||
Acer|Aspire Go 16|AG16-71P|NX.W32EH.008|1399.99|Intel Core 9 270H|Intel Graphics|32|1024|16||
Acer|Aspire 17 Pro|A17-51M|NX.J02EH.01L|1399.99|Intel Core 7 150U|Intel Graphics|32|512|17.3||
Acer|Swift Go 16 AI OLED|SFG16-I71|NX.JWNEH.004|1399.99|Intel Core Ultra 7 355|Intel Graphics|16|512|16||
Acer|Swift Go 14 AI OLED|SFG14-I71|NX.JZSEH.002|1399.99|Intel Core Ultra 7 355|Intel Graphics|16|512|14||
Apple|MacBook Air 13 M5|||1429|Apple M5|Apple 8-core GPU|16|512|13.6|1.23|AM
Acer|Aspire Go 16|AG16-71P|NX.W34EH.008|1499.99|Intel Core 7 150U|Intel Graphics|32|1024|16||
Acer|Nitro V 15|ANV15-52|NH.QZAEH.00W|1599.99|Intel Core 9 270H|NVIDIA GeForce RTX 5060 8GB|16|512|15.6||
Acer|Googlebook 14 OLED|GP714-91N|NX.JWJEH.003|1599.99|Intel Core Ultra 5 325|Intel Graphics|16|512|14||C
Acer|Aspire 17|A17-51M|NX.JL4EH.00X|1699.99|Intel Core 9 270H|Intel Graphics|32|1024|17.3||
Acer|Googlebook 14 OLED|GP714-91N|NX.JWJEH.006|1699.99|Intel Core Ultra 7 355|Intel Graphics|16|512|14||C
Acer|TravelMate P4 Spin 14 AI|TMP414RN-56|NX.BVREH.001|1699.99|Intel Core Ultra 5 325|Intel Graphics|16|512|14||
Acer|TravelMate P4 Spin 14 AI|TMP414RN-56|NX.BVREH.002|1899.99|Intel Core 7 355|Intel Graphics|16|512|14||
Acer|Nitro V 15|ANV15-52|NH.QZ9EH.00L|1899.99|Intel Core 9 270H|NVIDIA GeForce RTX 5050 8GB|16|512|15.6||
Acer|Swift Go 16 AI OLED|SFG16-I71|NX.JWNEH.009|1999.99|Intel Core Ultra 9 386H|Intel Graphics|32|1024|16||
Acer|Nitro V 17|ANV17-I31|NH.U4EEH.004|1999.99|Intel Core 9 270H|NVIDIA GeForce RTX 5060 8GB|16|512|17.3||
Acer|Nitro V 15|ANV15-52|NH.QZ9EH.00Z|2199.99|Intel Core 7 240H|NVIDIA GeForce RTX 5050 8GB|32|1024|15.6||
Acer|Nitro V 16 AI|ANV16-A31|NH.U6WEH.00C|2299.99|AMD Ryzen 9 270|NVIDIA GeForce RTX 5070 8GB|16|1024|16||
Acer|Nitro V 15|ANV15-52|NH.QZAEH.01J|2299.99|Intel Core 7 240H|NVIDIA GeForce RTX 5060 8GB|32|1024|15.6||
Acer|Nitro V 15|ANV15-52|NH.QZ9EH.011|2399.99|Intel Core 9 270H|NVIDIA GeForce RTX 5050 8GB|32|1024|15.6||
Acer|Predator Helios Neo 18 AI|PHN18-I71|NH.U52EH.002|2499.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5060 8GB|32|1024|18||
Acer|Nitro 18 AI|AN18-61|NH.QYKEH.003|2799.99|AMD Ryzen AI 9 365|NVIDIA GeForce RTX 5070 8GB|32|1024|18||
Acer|Predator Helios Neo 16S AI OLED|PHN16S-I51|NH.U3UEH.003|2799.99|Intel Core Ultra 9 386H|NVIDIA GeForce RTX 5060 8GB|32|1024|16||
Acer|Predator Helios Neo 18 AI|PHN18-I71|NH.U60EH.00C|2999.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 8GB|32|1024|18||
Acer|Predator Helios Neo 16S AI OLED|PHN16S-I51|NH.U3SEH.006|2999.99|Intel Core Ultra 9 386H|NVIDIA GeForce RTX 5070 8GB|32|1024|16||
Acer|Predator Helios Neo 18 AI|PHN18-I71|NH.U55EH.006|3399.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5080 16GB|32|1024|18||
Acer|Nitro 18 AI|AN18-61|NH.QYEEH.005|3499.99|AMD Ryzen AI 9 365|NVIDIA GeForce RTX 5070 Ti 12GB|32|1024|18||
Lenovo|ThinkPad L13 Gen 4||21FN0020MH|1099.01|AMD Ryzen 5 PRO 7530U|Built-in graphics|16|512|13.3||
Lenovo|ThinkPad L13 Yoga Gen 4||21FR001XMH|1199|AMD Ryzen 5 PRO 7530U|Built-in graphics|16|512|13.3||
`,
  PL: `
Acer|Aspire 17|A17-51M|NX.J02EH.00Z|3299|Intel Core 5 120U|Intel Graphics|16|512|17.3||
Acer|Aspire Go 15|AG15-72P|NX.JRREH.015|3499|Intel Core 5 120U|Intel Graphics|16|512|15.6||
Apple|MacBook Neo 13|||3699|Apple A18 Pro|Apple 5-core GPU|8|256|13|1.23|M
Acer|Aspire 16 AI|A16-61M|NX.JLLEH.00K|3999|AMD Ryzen AI 5 330|AMD Radeon Graphics|16|512|16||
Acer|Aspire Go 15|AG15-72P|NX.JRREH.018|3999|Intel Core 7 150U|Intel Graphics|16|512|15.6||
Acer|Aspire 17|A17-51M|NX.J02EH.014|3999|Intel Core 7 150U|Intel Graphics|16|512|17.3||
Acer|Swift Air 14|SFA14-I31|NX.W2MEH.001|3999|Intel Core 5 320|Intel Graphics|8|512|14||
Acer|Aspire 14 AI|A14-A71M|NX.JX8EH.001|4499|AMD Ryzen AI 7 445|AMD Radeon 840M|16|512|14||
Acer|Swift Air 14|SFA14-I31|NX.W4EEH.00C|4899|Intel Core 7 350|Intel Graphics|12|512|14||
Acer|Swift Go 16 AI OLED|SFG16-I71|NX.JWNEH.001|4999|Intel Core Ultra 5 325|Intel Graphics|16|512|16||
Acer|Aspire Go 16|AG16-71P|NX.W34EH.003|4999|Intel Core 7 150U|Intel Graphics|16|512|16||
Acer|Chromebook Plus Spin 714|CP714-1HN|NX.KYNEH.00K|5299|Intel Core Ultra 5 125U|Intel Graphics|16|512|14||C
Acer|TravelMate X2|TMX215-51|NX.BXPEH.006|5299|Intel Core 5 320|Intel Graphics|16|512|15.6||
Acer|Swift Go 16 AI OLED|SFG16-I71|NX.JWNEH.004|5499|Intel Core Ultra 7 355|Intel Graphics|16|512|16||
Acer|Aspire 16 AI|A16-61M|NX.JLLEH.00M|5999|AMD Ryzen AI 7 345|AMD Radeon Graphics|16|512|16||
Acer|Swift Go 14 AI OLED|SFG14-I71|NX.JZSEH.001|5999|Intel Core Ultra 5 325|Intel Graphics|16|512|14||
Acer|Aspire Spin 14|ASP14-52MTN|NX.J3LEH.003|5999|Intel Core Ultra 5 115U|Intel Graphics|16|512|14||
Acer|Aspire Go 16|AG16-71P|NX.W34EH.008|5999|Intel Core 7 150U|Intel Graphics|32|1024|16||
Acer|Swift Go 14 AI OLED|SFG14-I71|NX.JZSEH.002|6499|Intel Core Ultra 7 355|Intel Graphics|16|512|14||
Acer|Aspire Go 16|AG16-71P|NX.W32EH.008|6499|Intel Core 9 270H|Intel Graphics|32|1024|16||
Apple|MacBook Air 13 M5|||6799|Apple M5|Apple 8-core GPU|16|512|13.6|1.23|AM
Acer|Nitro V 15|ANV15-52|NH.QZ9EH.00L|6999|Intel Core 9 270H|NVIDIA GeForce RTX 5050 8GB|16|512|15.6||
Acer|Googlebook 14 OLED|GP714-91N|NX.JWJEH.003|6999|Intel Core Ultra 5 325|Intel Graphics|16|512|14||C
Acer|Nitro V 15|ANV15-52|NH.QZAEH.00W|7499|Intel Core 9 270H|NVIDIA GeForce RTX 5060 8GB|16|512|15.6||
Acer|Googlebook 14 OLED|GP714-91N|NX.JWJEH.006|7499|Intel Core Ultra 7 355|Intel Graphics|16|512|14||C
Acer|TravelMate P4 Spin 14 AI|TMP414RN-56|NX.BVREH.001|7499|Intel Core Ultra 5 325|Intel Graphics|16|512|14||
Acer|Aspire 17|A17-51M|NX.JL4EH.00X|7999|Intel Core 9 270H|Intel Graphics|32|1024|17.3||
Acer|Nitro V 17 AI|ANV17-41|NH.QYSEH.006|7999|AMD Ryzen 7 260|NVIDIA GeForce RTX 5050 8GB|16|512|17.3||
Acer|TravelMate P4 Spin 14 AI|TMP414RN-56|NX.BVREH.002|7999|Intel Core 7 355|Intel Graphics|16|512|14||
Acer|Nitro V 17|ANV17-I31|NH.U4EEH.004|8299|Intel Core 9 270H|NVIDIA GeForce RTX 5060 8GB|16|512|17.3||
Acer|Swift Go 16 AI OLED|SFG16-I71|NX.JWNEH.009|8499|Intel Core Ultra 9 386H|Intel Graphics|32|1024|16||
Acer|Nitro V 15|ANV15-52|NH.QZ9EH.00Z|9999|Intel Core 7 240H|NVIDIA GeForce RTX 5050 8GB|32|1024|15.6||
Acer|Nitro V 15|ANV15-52|NH.QZAEH.01J|10499|Intel Core 7 240H|NVIDIA GeForce RTX 5060 8GB|32|1024|15.6||
Acer|Nitro V 15|ANV15-52|NH.QZ9EH.011|10499|Intel Core 9 270H|NVIDIA GeForce RTX 5050 8GB|32|1024|15.6||
Acer|Predator Helios Neo 16S AI OLED|PHN16S-I51|NH.U3UEH.003|10999|Intel Core Ultra 9 386H|NVIDIA GeForce RTX 5060 8GB|32|1024|16||
Acer|Predator Helios Neo 18 AI|PHN18-I71|NH.U52EH.002|10999|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5060 8GB|32|1024|18||
Acer|Predator Helios Neo 16S AI OLED|PHN16S-I51|NH.U3SEH.006|11999|Intel Core Ultra 9 386H|NVIDIA GeForce RTX 5070 8GB|32|1024|16||
Acer|Predator Helios Neo 18 AI|PHN18-I71|NH.U60EH.00C|12999|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 8GB|32|1024|18||
Acer|Nitro 18 AI|AN18-61|NH.QYKEH.003|13999|AMD Ryzen AI 9 365|NVIDIA GeForce RTX 5070 8GB|32|1024|18||
Acer|Nitro 18 AI|AN18-61|NH.QYEEH.005|14999|AMD Ryzen AI 9 365|NVIDIA GeForce RTX 5070 Ti 12GB|32|1024|18||
Acer|Predator Helios Neo 18 AI|PHN18-I71|NH.U55EH.006|15999|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5080 16GB|32|1024|18||
`,
  IE: `
Acer|Aspire Go 15|AG15-72P|NX.JRREK.00H|699.99|Intel Core 5 120U|Intel Graphics|8|512|15.6||
Acer|Chromebook Plus 516|CB516-1H|NX.JCLEK.00A|699.99|Intel Core 5 120U|Intel Graphics|8|256|16||C
Acer|Aspire Go 15|AG15-72P|NX.JW5EK.002|749.99|Intel Core 5 120U|Intel Graphics|8|256|15.6||
Acer|Aspire Go 15|AG15-42P|NX.J7WEK.01Y|749.99|AMD Ryzen 5 7430U|AMD Radeon Graphics|8|512|15.6||
Apple|MacBook Neo 13|||799|Apple A18 Pro|Apple 5-core GPU|8|256|13|1.23|M
Acer|Aspire Go 16|AG16-71P|NX.W34EK.001|799.99|Intel Core 5 120U|Intel Graphics|8|512|16||
Acer|Aspire Go Spin 14|AGSP14-31PT|NX.J3UEK.00H|799.99|Intel N250|Intel Graphics|8|256|14||
Acer|Aspire Go 16|AG16-71P|NX.W34EK.002|899.99|Intel Core 5 120U|Intel Graphics|16|512|16||
Acer|Aspire Go Spin 14|AGSP14-31PT|NX.J3UEK.00G|899.99|Intel Core 3 N355|Intel Graphics|8|512|14||
Acer|Chromebook Plus 516|CB516-1H|NX.JCLEK.00M|899.99|Intel Core 5 120U|Intel Graphics|16|512|16||C
Acer|Swift Air 14|SFA14-I31|NX.W2MEK.001|899.99|Intel Core 5 320|Intel Graphics|8|512|14||
Acer|Aspire Go 15|AG15-72P|NX.JRREK.00G|949.99|Intel Core 7 150U|Intel Graphics|16|512|15.6||
Acer|Aspire 17|A17-51M|NX.J02EK.005|949.99|Intel Core 5 120U|Intel Graphics|16|512|17.3||
Acer|Aspire 16 AI|A16-61M|NX.JLLEK.00J|949.99|AMD Ryzen AI 5 330|AMD Radeon Graphics|16|512|16||
Acer|Aspire Go 15|AG15-72P|NX.JRREK.00F|949.99|Intel Core 5 120U|Intel Graphics|16|512|15.6||
Acer|Aspire 14 AI|A14-A71M|NX.JX8EK.008|1049.99|AMD Ryzen AI 7 445|AMD Radeon 840M|16|512|14||
Acer|Aspire 17|A17-51M|NX.J02EK.009|1049.99|Intel Core 7 150U|Intel Graphics|16|512|17.3||
Acer|Chromebook Plus Spin 714|CP714-1HN|NX.KYNEK.002|1049.99|Intel Core Ultra 5 115U|Intel Graphics|8|512|14||C
Acer|Swift Go 16 AI OLED|SFG16-I71|NX.JWNEK.00F|1099.99|Intel Core Ultra 5 325|Intel Graphics|16|512|16||
Acer|Aspire 16 AI|A16-61M|NX.JLLEK.00K|1099.99|AMD Ryzen AI 7 345|AMD Radeon Graphics|16|512|16||
Acer|Swift Air 16|SFA16-I31|NX.W4WEK.009|1099.99|Intel Core 5 320|Intel Graphics|8|512|16||
Acer|Chromebook Plus 514|CB514-5H|NX.JKAEK.009|1129.99|Intel Core 5 120U|Intel Graphics|16|512|14||C
Acer|Chromebook Plus Spin 714|CP714-1HN|NX.KYNEK.007|1149.99|Intel Core Ultra 5 125U|Intel Graphics|16|512|14||C
Acer|Aspire Go 16|AG16-71P|NX.W34EK.003|1149.99|Intel Core 7 150U|Intel Graphics|16|512|16||
Acer|Googlebook 14 OLED|GP714-91N|NX.JWJEK.002|1149.99|Intel Core Ultra 5 325|Intel Graphics|16|512|14||C
Acer|TravelMate X2|TMX215-51|NX.BXPEK.005|1149.99|Intel Core 3 304|Intel Graphics|8|256|15.6||
Acer|Swift Go 16 AI OLED|SFG16-I71|NX.JWNEK.00G|1199.99|Intel Core Ultra 7 355|Intel Graphics|16|512|16||
Acer|Swift Go 14 AI OLED|SFG14-I71|NX.JZSEK.00J|1199.99|Intel Core Ultra 5 325|Intel Graphics|16|512|14||
Acer|Swift Air 14|SFA14-I31|NX.W4HEK.001|1199.99|Intel Core 7 350|Intel Graphics|12|512|14||
Acer|Swift Go 14 AI OLED|SFG14-I71|NX.JZSEK.00K|1299.99|Intel Core Ultra 7 355|Intel Graphics|16|512|14||
Acer|Aspire Spin 14|ASP14-52MTN|NX.J3LEK.00D|1299.99|Intel Core Ultra 5 115U|Intel Graphics|16|512|14||
Acer|Googlebook 14 OLED|GP714-91N|NX.JWJEK.006|1399.99|Intel Core Ultra 7 355|Intel Graphics|16|512|14||C
Acer|TravelMate X2|TMX215-51|NX.BXPEK.006|1399.99|Intel Core 5 320|Intel Graphics|16|512|15.6||
Apple|MacBook Air 13 M5|||1449|Apple M5|Apple 8-core GPU|16|512|13.6|1.23|AM
Acer|Swift Air 16|SFA16-I31|NX.W4WEK.00A|1449.99|Intel Core 7 350|Intel Graphics|16|512|16||
Acer|Aspire Go 16|AG16-71P|NX.W34EK.005|1499.99|Intel Core 7 150U|Intel Graphics|32|1024|16||
Acer|TravelMate X2|TMX215-51|NX.BXPEK.007|1499.99|Intel Core 7 350|Intel Graphics|16|512|15.6||
Acer|Aspire Go 16|AG16-71P|NX.W32EK.004|1599.99|Intel Core 9 270H|Intel Graphics|32|1024|16||
Acer|Nitro V 15|ANV15-52|NH.QZ9EK.00S|1649.99|Intel Core 9 270H|NVIDIA GeForce RTX 5050 8GB|16|512|15.6||
Acer|TravelMate P4 Spin 14 AI|TMP414RN-56|NX.BVREK.001|1699.99|Intel Core Ultra 5 322|Intel Graphics|16|512|14||
Acer|Chromebook Plus Spin 714|CP714-1HN|NX.KYNEK.00D|1699.99|Intel Core Ultra 7 155U|Intel Graphics|16|512|14||C
Acer|Nitro V 15|ANV15-52|NH.QZAEK.00J|1749.99|Intel Core 9 270H|NVIDIA GeForce RTX 5060 8GB|16|512|15.6||
Acer|Nitro V 17|ANV17-I31|NH.U4EEK.00S|1849.99|Intel Core 9 270H|NVIDIA GeForce RTX 5060 8GB|16|512|17.3||
Acer|TravelMate P4 Spin 14 AI|TMP414RN-56|NX.BVREK.002|1849.99|Intel Core Ultra 7 355|Intel Graphics|16|512|14||
Acer|Aspire 17|A17-51M|NX.JL4EK.004|1849.99|Intel Core 9 270H|Intel Graphics|32|1024|17.3||
Acer|Swift Go 14 AI OLED|SFG14-I71|NX.JZSEK.00L|2199.99|Intel Core Ultra 9 386H|Intel Graphics|32|1024|14||
Acer|Nitro V 16 AI|ANV16-A31|NH.U6WEK.00K|2299.99|AMD Ryzen 9 270|NVIDIA GeForce RTX 5070 8GB|16|1024|16||
Acer|TravelMate P4 Spin 14 AI|TMP414RN-56|NX.BVREK.003|2299.99|Intel Core Ultra 7 355|Intel Graphics|32|1024|14||
Acer|Nitro 16|AN16-A91|NH.U71EK.003|3299.99|AMD Ryzen 9 9955HX|NVIDIA GeForce RTX 5070 8GB|32|1024|16||
Acer|Predator Helios Neo 16S AI OLED|PHN16S-I71|NH.U4UEK.004|3449.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 8GB|32|1024|16||
Acer|Nitro 16|AN16-A91|NH.U73EK.005|3449.99|AMD Ryzen 9 9955HX|NVIDIA GeForce RTX 5070 Ti 12GB|32|1024|16||
Acer|Nitro 16|AN16-A91|NH.U73EK.006|3799.99|AMD Ryzen 9 9955HX3D|NVIDIA GeForce RTX 5070 Ti 12GB|32|1024|16||
Acer|Predator Helios Neo 18 AI|PHN18-I71|NH.U55EK.004|3999.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5080 16GB|32|1024|18||
Acer|Predator Helios Neo 18 AI|PHN18-I71|NH.U53EK.007|4499.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5070 Ti 12GB|64|1024|18||
Acer|Predator Helios Neo 18 AI Pro|PHN18-I71|NH.U55EK.005|5099.99|Intel Core Ultra 9 290HX Plus|NVIDIA GeForce RTX 5080 16GB|64|1024|18||
`,
};

// ---- Ratings: my estimates of real-world speed, first matching rule wins ----

// 1 basic, 2 everyday, 3 fast, 4 very fast
const CPU_RULES = [
  [/Kompanio Ultra/, 3],
  [/Kompanio 8|Ryzen 5 7520U/, 2],
  [/Kompanio/, 1],
  [/Ryzen AI Max|RTX Spark/, 4],
  [/Celeron|Pentium|Athlon|Intel N\d|N355|N305|Ryzen 3 3200U|Ryzen 5 3500U|Ryzen 3 30$|Ryzen 5 40$/, 1],
  [/HX|Ryzen 9|Ryzen AI 9|Core i9|Core 9|Ultra 9|Ultra X|255H|356H|Apple M|X2 Elite/, 4],
  [/Ryzen 3|Core i3|Core 3|Core i5-1[23]\d\dU|Core 5 (120U|315|320)|Core 7 150U|Ultra 5 1[12]5U|Ryzen AI 5 [34]30|Ryzen 5 7430U|A18/, 2],
  [/./, 3],
];

// 0 basic built-in, 1 strong built-in, 2 entry gaming, 3 mid gaming, 4 high-end
const GPU_RULES = [
  [/RTX PRO [45]000/, 4],
  [/RTX PRO [23]000|RTX 3000 Ada|RTX 3080|RTX Spark/, 3],
  [/RTX (5070|5080|5090|4080|4090)/, 4],
  [/RTX (4060|4070|5050|5060)/, 3],
  [/RTX/, 2],
  [/Radeon 80[56]0S/, 2],
  [/Arc|Iris Xe|Radeon (8[4-9]0M|[67][68]0M)|Apple|Adreno/, 1],
  [/./, 0],
];

const rate = (rules, text) => rules.find(([pattern]) => pattern.test(text))[1];

const LAPTOPS = Object.entries(CATALOGUE).flatMap(([country, text]) =>
  text.trim().split("\n").map((line) => {
    const [brand, name, model, code, price, cpuName, gpuName, ram, ssd, inch, kg, flags] = line.split("|");
    const cpu = rate(CPU_RULES, cpuName);
    let gpu = rate(GPU_RULES, gpuName);
    // Ryzen 7 U-series built-in graphics handle light games.
    if (gpuName === "AMD Radeon Graphics" && /Ryzen 7 \d/.test(cpuName)) gpu = 1;
    return {
      country, brand, name: name.startsWith(brand) ? name : `${brand} ${name}`, model, code, cpuName, gpuName, cpu, gpu,
      price: Number(price), ram: Number(ram), ssd: Number(ssd), inch: Number(inch), kg: kg ? Number(kg) : null,
      colour: flags.includes("A") ? true : flags.includes("N") ? false : null,
      upgradable: flags.includes("U"), lowRes: flags.includes("H"),
      os: flags.includes("M") ? "mac" : flags.includes("C") ? "chrome" : flags.includes("R") ? "arm" : flags.includes("L") ? "linux" : "windows",
    };
  }));
