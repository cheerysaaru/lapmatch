// LapMatch laptop catalogue: real models, read from the makers' own shops on the date below.
//
// One laptop per line, fields split by "|":
// brand | name | model | maker's code | price | cpu | gpu | ram GB | ssd GB | inch | kg | flags
// Leave kg empty when the maker doesn't list it. "Built-in graphics" means the maker doesn't name them. Flags:
//   A accurate colours listed (100% sRGB or better)   N weak colours listed   (neither: not listed)
//   U memory can be upgraded                          H low-resolution 1366x768 screen
//   M macOS   C ChromeOS or Googlebook                R Windows on Arm

const PRICES_CHECKED = "23 December 2026";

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
  [/Celeron|Pentium|Athlon|Intel N\d|N355|N305|Ryzen 3 3200U|Ryzen 5 3500U|Ryzen 3 30$|Ryzen 5 40$/, 1],
  [/HX|Ryzen 9|Ryzen AI 9|Core i9|Core 9|Ultra 9|Ultra X|255H|356H|Apple M|X2 Elite/, 4],
  [/Ryzen 3|Core i3|Core 3|Core i5-1[23]\d\dU|Core 5 (120U|315|320)|Core 7 150U|Ultra 5 1[12]5U|Ryzen AI 5 [34]30|Ryzen 5 7430U|A18/, 2],
  [/./, 3],
];

// 0 basic built-in, 1 strong built-in, 2 entry gaming, 3 mid gaming, 4 high-end
const GPU_RULES = [
  [/RTX (5070|5080|5090|4080|4090)/, 4],
  [/RTX (4060|4070|5050|5060)/, 3],
  [/RTX/, 2],
  [/Arc|Iris Xe|Radeon 8[4-9]0M|Apple|Adreno/, 1],
  [/./, 0],
];

const rate = (rules, text) => rules.find(([pattern]) => pattern.test(text))[1];

const LAPTOPS = Object.entries(CATALOGUE).flatMap(([country, text]) =>
  text.trim().split("\n").map((line) => {
    const [brand, name, model, , price, cpuName, gpuName, ram, ssd, inch, kg, flags] = line.split("|");
    const cpu = rate(CPU_RULES, cpuName);
    let gpu = rate(GPU_RULES, gpuName);
    // Ryzen 7 U-series built-in graphics handle light games.
    if (gpuName === "AMD Radeon Graphics" && /Ryzen 7 \d/.test(cpuName)) gpu = 1;
    return {
      country, brand, name: name.startsWith(brand) ? name : `${brand} ${name}`, model, cpuName, gpuName, cpu, gpu,
      price: Number(price), ram: Number(ram), ssd: Number(ssd), inch: Number(inch), kg: kg ? Number(kg) : null,
      colour: flags.includes("A") ? true : flags.includes("N") ? false : null,
      upgradable: flags.includes("U"), lowRes: flags.includes("H"),
      os: flags.includes("M") ? "mac" : flags.includes("C") ? "chrome" : flags.includes("R") ? "arm" : "windows",
    };
  }));
