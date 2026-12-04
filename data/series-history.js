/* Pace & Publish data: series history, shown under "History" on each series page (joined to data/series.js by key)
   Moved from Ben's starter guide (archive/brand-site-ben/website/script.js) with its text unchanged.
   How to add an entry: docs/adding-content.md. Source helpers (wiki(), official(), ...) live in data/sources.js. */
(function (S) {
  "use strict";
  var PP = window.PP;
  var SOURCES_CHECKED = S.SOURCES_CHECKED, wiki = S.wiki, GLOSSARY = S.GLOSSARY, official = S.official, F1_GLOSSARY_AE = S.F1_GLOSSARY_AE, F1_GLOSSARY_FJ = S.F1_GLOSSARY_FJ, F1_GLOSSARY_KO = S.F1_GLOSSARY_KO, F1_GLOSSARY_PT = S.F1_GLOSSARY_PT, F1_GLOSSARY_UZ = S.F1_GLOSSARY_UZ, f1Circuit = S.f1Circuit, MOTOGP_GLOSSARY = S.MOTOGP_GLOSSARY, WEC_ABOUT = S.WEC_ABOUT, WEC_LE_MANS = S.WEC_LE_MANS, INDYCAR_BASICS = S.INDYCAR_BASICS, FLAGS = S.FLAGS, racingCircuits = S.racingCircuits, INDYCAR_GLOSSARY = S.INDYCAR_GLOSSARY, INDYCAR_LAGUNA = S.INDYCAR_LAGUNA, INDYCAR_INDY500 = S.INDYCAR_INDY500;

  /* =====================================================================
     CONTENT: SERIES
     Keys used by every other list. Add a series here before using its key.
     A series with a "body" also gets a full history entry under "The story
     so far" on its series page (series.html?id=<key>#history).
     TEMPLATE:
     {
       key: "formula-1",                            // short key used by every list; must match data/series.js
       label: "F1",                          // text on tags
       name: "Formula One",
       desc: "Short description for the Home page card.",
       facts: [{ label: "First season", value: "1950" }],      // optional, evergreen only
       body: ["Paragraph.", "Paragraph."],                     // optional: adds the full entry on the series page
       related: { terms: [], tracks: [], races: [] },          // optional
       sources: [wiki("Formula_One")]
     },
     ===================================================================== */
  PP.seriesHistory = [
    { key: "formula-1", label: "F1", name: "Formula One",
      desc: "The top class of single-seater racing worldwide, run as a world championship since 1950. Its races are called Grands Prix.",
      facts: [
        { label: "First season", value: "1950" },
        { label: "Sanctioned by", value: "FIA" },
        { label: "Vehicles", value: "Single-seater cars" },
        { label: "Teams' title since", value: "1958" }
      ],
      body: [
        "Formula One is the highest class of worldwide racing for single-seater cars, sanctioned by the FIA, motorsport's world governing body. The word \"formula\" refers to the set of rules every car must follow. The world championship began in 1950, and its very first race was the 1950 British Grand Prix at Silverstone.",
        "F1 cars are the fastest regulated road-course racing cars in the world, mostly because their wings and underbody create large amounts of downforce for cornering. Each season is a series of Grands Prix on purpose-built circuits and street circuits, deciding two titles: one for drivers and, since 1958, one for constructors (the teams)."
      ],
      related: { terms: ["grand-prix", "downforce", "street-circuit"], tracks: ["silverstone", "monza", "monaco", "suzuka"] },
      sources: [wiki("Formula_One"), f1Circuit("great-britain", "British Grand Prix circuit page")] },
    { key: "motogp", label: "MotoGP", name: "MotoGP",
      desc: "The premier class of Grand Prix motorcycle racing, the oldest motorsport world championship. It has carried the MotoGP name since 2002.",
      facts: [
        { label: "World championship since", value: "1949" },
        { label: "Sanctioned by", value: "FIM" },
        { label: "Vehicles", value: "Prototype motorcycles" },
        { label: "Named MotoGP since", value: "2002" }
      ],
      body: [
        "Grand Prix motorcycle racing is the highest class of motorcycle road racing, sanctioned by the FIM, motorcycling's world governing body. Its world championship began in 1949, which makes it the oldest motorsport world championship. The top class was called 500cc until 2002, when it was renamed MotoGP at the start of the four-stroke era.",
        "The bikes are purpose-built prototypes that cannot be bought by the public or ridden legally on public roads. That sets MotoGP apart from production-based racing such as the Superbike World Championship. Smaller classes race at the same events: Moto2 replaced the 250cc class in 2010, and Moto3 replaced the 125cc class in 2012."
      ],
      related: { terms: ["grand-prix"], tracks: ["assen", "mugello", "phillip-island", "jerez", "sepang"] },
      sources: [wiki("Grand_Prix_motorcycle_racing"), MOTOGP_GLOSSARY] },
    { key: "wec", label: "WEC", name: "World Endurance Championship",
      desc: "A world championship for endurance racing, where several classes of cars share the track at once over long races.",
      facts: [
        { label: "First season", value: "2012" },
        { label: "Organized by", value: "ACO" },
        { label: "Sanctioned by", value: "FIA" },
        { label: "Format", value: "Multi-class endurance" }
      ],
      body: [
        "The FIA World Endurance Championship is a world championship for endurance racing, organized by the Automobile Club de l'Ouest (ACO) and sanctioned by the FIA. It was first run in 2012 with eight races around the world, including the 24 Hours of Le Mans. It revived the World Sportscar Championship, which ended after the 1992 season.",
        "Several classes of cars race on the track at the same time: purpose-built sports prototypes and grand touring (GT) cars based on production models. The classes have changed over the years; the Hypercar class for prototypes first appeared in 2021. Teams share each car between drivers, and in the 2026 season points at the 24 Hours of Le Mans were worth roughly double those of a standard race."
      ],
      related: { terms: ["endurance-racing", "triple-crown"], tracks: ["le-mans", "spa", "fuji", "bahrain", "interlagos", "cota"] },
      sources: [wiki("FIA_World_Endurance_Championship"), wiki("Endurance_racing_(motorsport)"), WEC_ABOUT] },
    { key: "indycar", label: "IndyCar", name: "IndyCar Series",
      desc: "The top level of American single-seater racing. Its biggest event is the Indianapolis 500, first held in 1911.",
      facts: [
        { label: "Top-level racing since", value: "1920" },
        { label: "Current series since", value: "1996" },
        { label: "Reunified", value: "2008" },
        { label: "Biggest race", value: "Indianapolis 500" }
      ],
      body: [
        "The IndyCar Series is the top level of single-seater racing in the United States, a tradition run by various sanctioning bodies since 1920. Its biggest event, the Indianapolis 500, was first held in 1911 and gives the series its name.",
        "The current series began in 1996 as the Indy Racing League. American single-seater racing was then split between rival series until 2008, when IndyCar merged with the Champ Car World Series and combined their histories. Its calendar mixes ovals such as Iowa Speedway, road courses such as Road America, and street circuits such as Long Beach."
      ],
      related: { terms: ["oval", "road-course", "street-circuit", "triple-crown"], tracks: ["indianapolis", "long-beach", "road-america", "iowa", "mid-ohio", "laguna-seca"] },
      sources: [wiki("IndyCar_Series"), wiki("Grand_Prix_of_Long_Beach"), wiki("Road_America"), wiki("Iowa_Speedway"), INDYCAR_BASICS] },
    { key: "nascar", label: "NASCAR", name: "NASCAR",
      desc: "The American racing organization founded by Bill France Sr. in 1948 and based in Daytona Beach, Florida. Its top division is the Cup Series.",
      facts: [
        { label: "Founded", value: "21 Feb 1948" },
        { label: "Founder", value: "Bill France Sr." },
        { label: "First race", value: "19 June 1949" },
        { label: "Top division", value: "Cup Series" }
      ],
      body: [
        "NASCAR is the American organization best known for stock car racing. Stock cars were originally production-model road cars, which gave the sport its name, but top-level stock cars are now built specifically for racing. The sport's roots trace back to Prohibition-era moonshine runners, who tuned ordinary-looking cars to outrun the authorities and later raced each other.",
        "Bill France Sr. founded NASCAR on 21 February 1948 in Daytona Beach, Florida, and its first Strictly Stock race was held at Charlotte Speedway on 19 June 1949. NASCAR races mainly on ovals, from superspeedways to short tracks, along with road courses and street circuits. Its top division is the Cup Series, and its most prestigious race is the Daytona 500."
      ],
      related: { terms: ["stock-car", "oval", "tri-oval", "drafting"], tracks: ["daytona", "talladega", "bristol", "watkins-glen"] },
      sources: [wiki("NASCAR"), wiki("Stock_car_racing"), wiki("Daytona_International_Speedway")] },
    { key: "imsa", label: "IMSA", name: "IMSA",
      desc: "The International Motor Sports Association, founded in 1969 and based in Daytona Beach, Florida. It runs the WeatherTech SportsCar Championship in the United States and Canada.",
      facts: [
        { label: "Founded", value: "1969" },
        { label: "Founders", value: "John and Peggy Bishop" },
        { label: "Current series since", value: "2014" },
        { label: "Premier race", value: "Rolex 24 at Daytona" }
      ],
      body: [
        "IMSA, the International Motor Sports Association, sanctions sports car racing in North America from its base in Daytona Beach, Florida. John Bishop, a former executive director of the SCCA, founded it with his wife Peggy in 1969, backed by NASCAR founder Bill France Sr. Its first event, that October, was a Formula Vee and Formula Ford race at Pocono Raceway. The IMSA GT Championship followed in 1971 and ran until 1998, bringing international endurance racing to North America.",
        "Today's championship was formed in 2014, when the American Le Mans Series and the Grand-Am Rolex Sports Car Series merged under IMSA, which is now owned by NASCAR. WeatherTech has been its title sponsor since 2016. Four classes race at once: the GTP and LMP2 prototypes and the GTD Pro and GTD grand tourers. GTP replaced the DPi class in 2023 with cars built to LMDh and Le Mans Hypercar rules. Each season opens with the Rolex 24 at Daytona in late January and ends with Petit Le Mans in October."
      ],
      related: { terms: ["endurance-racing", "stint", "road-course"], tracks: ["daytona", "sebring", "watkins-glen", "long-beach", "road-america", "laguna-seca"] },
      sources: [wiki("International_Motor_Sports_Association"), wiki("IMSA_SportsCar_Championship"), official("IMSA: Official results (2026 WeatherTech SportsCar Championship events)", "https://results.imsa.com/")] },
    { key: "f1-academy", label: "F1 Academy", name: "F1 Academy",
      desc: "An all-female single-seater championship created by Formula 1 in 2022, racing on Formula 1 weekends since 2024.",
      facts: [
        { label: "Announced", value: "18 November 2022" },
        { label: "First season", value: "2023" },
        { label: "Car", value: "Tatuus F4-T421" },
        { label: "First champion", value: "Marta García (2023)" }
      ],
      body: [
        "Formula 1 announced F1 Academy on 18 November 2022, as an all-female series to help young drivers make the step from karting into single-seater racing. Susie Wolff became its managing director in March 2023. The first season, in 2023, had seven race weekends with three races each and ended as a support race at the United States Grand Prix in Austin. Marta García won the first title.",
        "Since 2024 the series has raced only on Formula 1 weekends, and every Formula 1 team backs one driver, whose car carries that team's livery. All cars use the same Tatuus F4-T421 chassis, a 1.4-litre turbocharged engine and Pirelli tires. Drivers must be between 16 and 25 and usually race no more than two seasons. Abbi Pulling won the 2024 title with nine wins, a series record, Doriane Pin won in 2025 and Alisha Palmowski in 2026, when Campos Racing became the first team other than PREMA Racing to win the Teams' title."
      ],
      related: { terms: ["grid", "qualifying", "pole-position", "podium"], tracks: ["red-bull-ring", "monza", "cota", "marina-bay", "gilles-villeneuve", "silverstone"] },
      sources: [wiki("F1_Academy"),
        official("F1 Academy: In stats, Palmowski smashes Qualifying record at the Las Vegas finale", "https://www.f1academy.com/Latest/7H7ExloPCHo7RHqTT96UoC/in-stats-palmowski-smashes-qualifying-record-at-f1-academys-las-vegas-finale"),
        official("F1 Academy: official website", "https://www.f1academy.com")] },
    { key: "formula-e", label: "Formula E", name: "Formula E",
      desc: "The FIA's championship for electric single-seaters, first raced in Beijing in 2014 and a world championship since 2020/21.",
      facts: [
        { label: "First race", value: "Beijing, September 2014" },
        { label: "World Championship since", value: "2020/21" },
        { label: "First champion", value: "Nelson Piquet Jr." },
        { label: "Car from 2027", value: "GEN4" }
      ],
      body: [
        "Formula E began as an idea that FIA president Jean Todt put to Alejandro Agag in Paris in 2011: an electric single-seater series racing in city centres. The first race was held in Beijing in September 2014, and most races still run on temporary street circuits. Early batteries couldn't last a whole race, so drivers swapped to a second car halfway through until the GEN2 car arrived in 2018/19. Nelson Piquet Jr. won the first title by a single point at London's Battersea Park.",
        "From 2020/21 the FIA gave Formula E world championship status, the first single-seater series outside Formula 1 to receive it, and Nyck de Vries became its first World Champion. Jean-Eric Vergne is the only driver to win back-to-back titles. The GEN3 car arrived in 2022/23, and the 2027 season, which starts in Mexico City on 16 January, is the first with the GEN4 car."
      ],
      related: { terms: ["street-circuit", "qualifying", "pole-position", "pit-stop"], tracks: ["monaco", "long-beach"] },
      sources: [wiki("Formula_E"),
        official("Formula E: Who are all the Formula E champions?", "https://www.fiaformulae.com/en/news/drivers/history-who-are-all-the-formula-e-champions-from-seasons-1-to-11"),
        official("Formula E: Vandoorne to drive in Abu Dhabi F1 practice (2027 season start)", "https://www.fiaformulae.com/en/news/drivers/formula-e-champ-vandoorne-to-drive-in-abu-dhabi-f1-practice")] },
    { key: "other", label: "Other", name: "Other series",
      desc: "Sports car, endurance, and national championships that have also raced at these tracks over the years.",
      sources: [] }
  ];
})(window.PP.sources);
