const sections = {
  local: {
    name: "Local News", kicker: "Our community, in focus",
    description: "Reporting from Parañaque and across Metro Manila — the decisions, people and everyday moments shaping our neighborhoods.",
    feature: ["Community", "Barangay-led projects bring neighborhood spaces back to life", "Residents and local groups are finding practical ways to make shared streets and public spaces safer, greener and more welcoming.", "photo-1519501025264-65ba15a82390"],
    stories: [
      ["Metro Manila", "Commuters look for smoother connections across the south", "A closer look at transport links, everyday travel times and what residents want planners to prioritize.", "photo-1544620347-c4fd4a3d5957"],
      ["Community", "Volunteer groups turn weekend cleanups into a local habit", "Neighborhood organizers share the small steps that keep public spaces cared for throughout the year.", "photo-1559027615-cd4628902d4a"],
      ["Weather", "Making a practical plan for the week’s changing skies", "A simple guide to checking official forecasts and preparing for rain, heat and sudden changes.", "photo-1501691223387-dd0500403074"],
      ["What’s on", "A guide to community events and family-friendly activities", "Keep an eye on local announcements for market days, cultural programs and activities near home.", "photo-1511795409834-ef04bbd61622"]
    ],
    sidebar: { title: "Around Parañaque", note: "Community information desk", rows: [["This week", "Check local advisories"], ["Get involved", "Find a nearby volunteer group"], ["For families", "Look for community event listings"]] },
    extra: { title: "Weather watch", note: "Forecasts change. Check PAGASA and local advisories before making weather-sensitive plans.", rows: [["Today", "Warm, chance of showers"], ["Next 3 days", "Clouds and sunny breaks"], ["Reminder", "Carry water and an umbrella"]] }
  },
  international: {
    name: "International", kicker: "The world, clearly explained",
    description: "Essential reporting and context from the Americas, Europe, the Middle East and Asia.",
    regions: ["United States", "Europe", "Middle East", "Asia-Pacific"],
    feature: ["Global affairs", "The stories connecting economies and communities across borders", "From diplomatic shifts to climate cooperation, international decisions have local consequences. We follow the people and policies behind the headlines.", "photo-1529107386315-e1a2ed48a620"],
    stories: [
      ["United States", "Cities rethink how public spaces serve growing communities", "Local leaders weigh housing, mobility and access as communities adapt to changing needs.", "photo-1485738422979-f5c462d49f74"],
      ["Europe", "Clean-energy transition brings new questions for households", "The push to modernize energy systems is reshaping investment, infrastructure and daily life.", "photo-1513635269975-59663e0ac1ad"],
      ["Middle East", "Regional diplomacy stays focused on stability and aid", "Negotiators and humanitarian organizations continue working through complex regional priorities.", "photo-1519817650390-64a93db51149"],
      ["Asia", "Across Asia, cities explore more resilient ways to grow", "Urban planners are looking at public transport, heat adaptation and inclusive neighborhood design.", "photo-1531366936337-7c912a4589a7"]
    ],
    sidebar: { title: "World regions", note: "Browse the latest coverage", rows: [["Americas", "Policy · People · Business"], ["Europe", "Politics · Climate · Culture"], ["Middle East", "Diplomacy · Society"], ["Asia-Pacific", "Regional affairs · Innovation"]] },
    extra: { title: "The big picture", note: "Our explainers connect major global events to the issues that matter in everyday life.", rows: [["Focus", "Diplomacy and security"], ["Focus", "Climate and migration"], ["Focus", "Global trade"]] }
  },
  lifestyle: {
    name: "Lifestyle", kicker: "Ideas for living well",
    description: "Human stories, celebrations, food and thoughtful ideas for the everyday.",
    feature: ["People", "The simple joy of making room for the people around us", "Across generations, neighbors are finding new ways to share skills, stories and a little more time together.", "photo-1511632765486-a01980e01a18"],
    stories: [
      ["Celebrations", "Bring a little meaning to the moments you celebrate", "Thoughtful traditions can make a gathering feel personal, whatever the size or budget.", "photo-1511795409834-ef04bbd61622"],
      ["Recipes", "A colorful weeknight table built around fresh ingredients", "A flexible, produce-forward meal idea that welcomes easy substitutions and shared cooking.", "photo-1490645935967-10de6ba17061"],
      ["Gift guide", "Useful, personal gifts that don’t need a big budget", "From local makers to handmade gestures, a considered gift starts with knowing what someone values.", "photo-1513201099705-a9746e1e201f"],
      ["Wellbeing", "Small rituals that help make a busy day feel calmer", "Gentle routines around rest, movement and connection can offer a steadier rhythm to the week.", "photo-1506126613408-eca07ce68773"]
    ],
    sidebar: { title: "On the table", note: "Everyday inspiration", rows: [["Cook", "Seasonal ingredients"], ["Gather", "Easy shared meals"], ["Celebrate", "Make your own tradition"]] },
    extra: { title: "A thoughtful shortlist", note: "Ideas for experiences and useful things that support local makers and meaningful memories.", rows: [["For home", "Something made to last"], ["For a friend", "A shared experience"], ["For everyone", "Time well spent"]] }
  },
  finance: {
    name: "Finance", kicker: "Markets, money & business",
    description: "A grounded look at the local economy and global markets, with context for the numbers.",
    feature: ["Markets & money", "What to watch when reading a day of market headlines", "Interest rates, currencies and commodity prices move for many reasons. Our guide explains the indicators and why a single daily move rarely tells the whole story.", "photo-1460925895917-afdab827c52f"],
    stories: [
      ["Philippines", "Households and businesses navigate the cost of everyday essentials", "We track the economic indicators behind prices and explain what official data can—and cannot—tell us.", "photo-1554224155-6726b3ff858f"],
      ["Global markets", "Investors weigh company results against a changing outlook", "A plain-language guide to reading market moves without losing sight of longer-term trends.", "photo-1611974789855-9c2a0a7236a3"],
      ["Energy", "Why oil prices matter well beyond the fuel station", "Supply, demand, shipping and currency movements all shape the price consumers eventually see.", "photo-1473341304170-971dccb5ac1e"],
      ["Personal finance", "A calm first step toward building an emergency fund", "Start with a realistic target, understand your cash flow and choose a savings routine you can sustain.", "photo-1553729459-efe14ef6055d"]
    ],
    sidebar: { title: "Market monitor", note: "Illustrative dashboard · not live quotes", rows: [["PSEi", "Check official exchange"], ["USD / PHP", "Check your provider"], ["Gold", "Spot price varies"], ["Crude oil", "Benchmark varies"]] },
    extra: { title: "Read the numbers", note: "Prices and exchange rates change continuously. Verify figures with the relevant exchange or financial provider before acting.", rows: [["Local", "Philippine Stock Exchange"], ["Global", "Major market indices"], ["Commodities", "Oil · gold · energy"]] }
  },
  health: {
    name: "Health", kicker: "Evidence, care & wellbeing",
    description: "Medical research and healthcare reporting, alongside clear, practical guidance for everyday wellbeing.",
    feature: ["Health research", "How to make sense of a promising medical breakthrough", "Early research is only one step in a long process. Here’s how to read the evidence, understand clinical trials and ask useful questions.", "photo-1576091160399-112ba8d25d1d"],
    stories: [
      ["Medical research", "What clinical trial phases can tell patients and families", "A plain-language guide to the steps researchers take to evaluate safety and potential benefit.", "photo-1579684385127-1ef15d508118"],
      ["Hospitals", "What to bring and ask when preparing for a hospital visit", "A short checklist can help patients keep track of medicines, questions and important contacts.", "photo-1584982751601-97dcc096659c"],
      ["Everyday health", "Building a more consistent sleep routine, one step at a time", "Simple adjustments to a regular schedule and nighttime environment may help support better rest.", "photo-1511295742362-92c96b9f1c56"],
      ["Public health", "When and where to look for trusted health advisories", "Use official health department guidance and qualified medical professionals for personal advice.", "photo-1559757148-5c350d0d3c56"]
    ],
    sidebar: { title: "Health desk", note: "Reliable starting points", rows: [["Emergencies", "Contact local emergency services"], ["Medical advice", "Speak with a licensed clinician"], ["Public updates", "Check DOH advisories"]] },
    extra: { title: "A note on health", note: "Our articles are for general information and are not a substitute for diagnosis or treatment from a qualified healthcare professional.", rows: [["Research", "Look for peer-reviewed evidence"], ["Symptoms", "Seek professional guidance"], ["Medication", "Ask a doctor or pharmacist"]] }
  },
  science: {
    name: "Science", kicker: "Curiosity, evidence & discovery",
    description: "From our planet to deep space: the discoveries helping us understand the natural world.",
    feature: ["Space & astronomy", "A new generation of sky surveys is changing how we map the cosmos", "Astronomers combine powerful telescopes and careful analysis to study distant worlds, stellar systems and the history of the universe.", "photo-1462331940025-496dfbfc7564"],
    stories: [
      ["Planet science", "How scientists decide whether a distant world may be habitable", "Researchers look for several clues at once; no single measurement can confirm life beyond Earth.", "photo-1614728263952-84ea256f9679"],
      ["Earth & animals", "What long-term wildlife monitoring reveals about changing habitats", "Field observations help conservationists understand how species respond to a shifting environment.", "photo-1474511320723-9a56873867b5"],
      ["Archaeology", "New tools help researchers study ancient sites with less disruption", "Imaging and mapping techniques can reveal details while preserving fragile places for future study.", "photo-1461360228754-6e81c478b882"],
      ["The natural world", "Why healthy ecosystems depend on many small connections", "From pollinators to soil organisms, overlooked relationships can be essential to resilient landscapes.", "photo-1470071459604-3b5ec3a7fe05"]
    ],
    sidebar: { title: "Explore science", note: "Discoveries across disciplines", rows: [["Space", "Astronomy · missions"], ["Planet", "Climate · geology"], ["Life", "Animals · ecosystems"], ["Past", "Archaeology · fossils"]] },
    extra: { title: "Science, carefully", note: "We distinguish established findings from early research and explain what scientists still do not know.", rows: [["Evidence", "What was measured?"], ["Context", "Has it been replicated?"], ["Limits", "What remains uncertain?"]] }
  },
  technology: {
    name: "Technology", kicker: "Tools shaping tomorrow",
    description: "The latest in gadgets, software, internet access, artificial intelligence and digital culture.",
    feature: ["Digital life", "The everyday questions to ask before adopting a new AI tool", "Useful technology starts with a clear need. Consider privacy, reliability, accessibility and who is accountable when automated systems get it wrong.", "photo-1518770660439-4636190af475"],
    stories: [
      ["Internet", "What better broadband access can unlock for local communities", "Reliable connectivity supports learning, work and essential services—but access and affordability still matter.", "photo-1519389950473-47ba0277781c"],
      ["Gadgets", "A practical checklist for choosing your next everyday device", "Think about repairability, software support, battery life and the features you will actually use.", "photo-1511707171634-5f897ff02aa9"],
      ["Software", "Small security habits that make your accounts harder to lose", "Unique passwords, multifactor authentication and timely software updates help reduce common risks.", "photo-1550751827-4bd374c3f58b"],
      ["Blockchain", "Beyond the buzzwords: what blockchain can and cannot do", "A clear look at distributed ledgers, tradeoffs, real use cases and the risks around crypto assets.", "photo-1639762681485-074b7f938ba0"]
    ],
    sidebar: { title: "Tech brief", note: "Topics we're tracking", rows: [["AI", "Tools · policy · impact"], ["Connectivity", "Networks · access"], ["Devices", "Gadgets · repair"], ["Digital assets", "Blockchain · consumer risks"]] },
    extra: { title: "Stay safer online", note: "No single step guarantees security. Use reputable guidance and stay alert to unexpected requests for money or personal information.", rows: [["Accounts", "Turn on multifactor login"], ["Updates", "Install security fixes"], ["Crypto", "Understand the risks"]] }
  }
};

const photos = {
  lead: "photo-1529156069898-49953e39b3ac",
  world: "photo-1451187580459-43490279c0fa",
  lifestyle: "photo-1490730141103-6cac27aaab94",
  finance: "photo-1486406146926-c627a92ad1ab",
  health: "photo-1505751172876-fa1923c5c528",
  science: "photo-1534796636912-3b95b3ab5986",
  technology: "photo-1519389950473-47ba0277781c",
  local: "photo-1519501025264-65ba15a82390"
};
const articleDetails = {
  local: [
    "Local reporting is most useful when it helps residents understand what is changing, who is involved and where to find reliable updates. Community perspectives add detail that broad regional coverage can miss.",
    "For schedules, services and weather-sensitive plans, confirm details with the relevant city, barangay or official agency. Conditions and event information can change."
  ],
  international: [
    "International stories often involve several governments, institutions and communities. Following the context and the people affected can offer a clearer view than a single headline.",
    "This overview is an editorial sample, not a live news report. Check trusted news sources and primary statements for verified developments and updates."
  ],
  lifestyle: [
    "Everyday routines and celebrations look different from one household to another. The most useful ideas are flexible, affordable and easy to adapt to personal preferences.",
    "Treat suggestions as starting points, and adjust them for your needs, budget and circumstances."
  ],
  finance: [
    "Financial indicators are connected: prices, rates, currencies and market performance can respond to many forces at once. A single figure or day of trading rarely explains the wider picture.",
    "This is general information, not financial advice or a live quote. Verify current figures with official exchanges or providers, and consider your own circumstances before making financial decisions."
  ],
  health: [
    "Health information is strongest when it is specific about evidence, limitations and who the guidance applies to. Early research may be promising without being ready to guide routine care.",
    "This is general information, not a diagnosis or treatment recommendation. For personal medical questions, consult a qualified healthcare professional or relevant public health authority."
  ],
  science: [
    "Scientific findings are built from evidence, methods and peer review. New results can refine what researchers understand, while leaving important questions open for further study.",
    "This editorial sample is not a report of a newly confirmed discovery. Check the original research and statements from the relevant scientific institutions for details."
  ],
  technology: [
    "Technology can bring practical benefits, but the tradeoffs matter too. Consider reliability, privacy, accessibility, security and the people accountable for how a tool is used.",
    "This is a general explainer, not a product endorsement or investment recommendation. Verify current product, service and digital-asset details with trusted sources."
  ]
};
const img = (id, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;
const navItems = [["Home", "index.html", "home"], ["Local", "local.html", "local"], ["International", "international.html", "international"], ["Lifestyle", "lifestyle.html", "lifestyle"], ["Finance", "finance.html", "finance"], ["Health", "health.html", "health"], ["Science", "science.html", "science"], ["Technology", "technology.html", "technology"]];
const app = document.querySelector("#app");
const activeSection = document.body.dataset.section || "home";
const articleUrl = (section, story) => `article.html?section=${encodeURIComponent(section)}&story=${encodeURIComponent(story)}`;

function header() {
  const date = new Intl.DateTimeFormat("en-PH", { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(new Date());
  const time = new Intl.DateTimeFormat("en-PH", { hour: "numeric", minute: "2-digit", timeZoneName: "short" }).format(new Date());
  return `<div class="topline"><div class="shell topline-inner"><span><strong>PARAÑAQUE · PHILIPPINES</strong> &nbsp; ${date}</span><span>Updated <time>${time}</time></span></div></div>
    <header class="shell masthead"><a class="brand" href="index.html" aria-label="ParanaqueNet home"><span class="brand-mark">P</span><span><span class="brand-name">paranaque<span>net</span>.com</span><span class="brand-tagline">Local roots. Global perspective.</span></span></a><div class="edition"><strong>THE DAILY BRIEFING</strong>Independent news &amp; perspective</div></header>
    <div class="nav-wrap"><nav class="shell nav" aria-label="Main navigation">${navItems.map(([label, href, key]) => `<a class="${key === activeSection ? "active" : ""} ${key === "home" ? "nav-home" : ""}" href="${href}" ${key === activeSection ? 'aria-current="page"' : ""}>${label}</a>`).join("")}</nav></div>
    <div class="shell ticker"><span class="ticker-label">The briefing</span><span class="ticker-dot"></span><span class="ticker-copy">A daily read on the stories shaping Parañaque, the Philippines and the wider world.</span></div>`;
}

function footer() {
  return `<footer class="footer"><div class="shell"><div class="footer-top"><div><a class="brand" href="index.html"><span class="brand-mark">P</span><span><span class="brand-name">paranaque<span>net</span>.com</span><span class="brand-tagline">Local roots. Global perspective.</span></span></a><p>Clear reporting, useful context and stories that bring our community closer to the world.</p></div><div class="footer-links">${navItems.slice(1).map(([label, href]) => `<a href="${href}">${label}</a>`).join("")}</div></div><div class="copyright">© ${new Date().getFullYear()} ParanaqueNet · Independent newsroom concept · Editorial samples are illustrative and are not live market, weather or medical advice.</div></div></footer>`;
}

function sectionHead(title, kicker, description) {
  return `<div class="section-head"><div><div class="eyebrow">${kicker}</div><h1>${title}</h1></div><p>${description}</p></div>`;
}

function home() {
  const weekday = new Intl.DateTimeFormat("en-PH", { weekday: "long" }).format(new Date());
  const cards = [
    ["local", "Local News", "From Parañaque and Metro Manila: community reporting, regional updates and practical local guides.", "photo-1519501025264-65ba15a82390"],
    ["international", "International", "Essential headlines from the United States, Europe, the Middle East and Asia.", "photo-1529107386315-e1a2ed48a620"],
    ["lifestyle", "Lifestyle", "Humanity, celebrations, recipes and considered ideas for everyday living.", "photo-1511632765486-a01980e01a18"],
    ["finance", "Finance", "Local and global markets, business, currencies and the forces shaping household finances.", "photo-1460925895917-afdab827c52f"],
    ["health", "Health", "Medical research, hospitals, public health updates and practical wellbeing.", "photo-1576091160399-112ba8d25d1d"],
    ["science", "Science", "Space, astronomy, wildlife, archaeology and discoveries about our world.", "photo-1462331940025-496dfbfc7564"],
    ["technology", "Technology", "Gadgets, software, internet access, AI and the fast-moving digital landscape.", "photo-1518770660439-4636190af475"]
  ];
  return `${sectionHead("News for a changing world", `${weekday} · The daily edition`, "A clear, considered briefing on the stories shaping our community and connecting us to the world.")}
    <section class="home-grid" aria-label="Top stories"><a class="hero-card" href="${articleUrl("local", "feature")}"><img class="hero-image" src="${img(photos.lead, 1200)}" alt="Neighbors gathered in a sunlit community space" fetchpriority="high"><div class="hero-content"><div class="eyebrow">Community · Editor’s pick</div><h2>Local stories. Global perspective. A newsroom built around what matters.</h2><p>From neighborhood voices to worldwide shifts, explore the ideas, people and events behind today’s biggest conversations.</p><span class="byline">ParanaqueNet newsroom &nbsp;·&nbsp; 5 min read</span></div></a>
    <aside class="briefing"><div class="briefing-title"><h2>Today’s briefing</h2><span>Editor’s selection</span></div>
      <a class="brief-item" href="${articleUrl("international", "feature")}"><div class="eyebrow">World</div><h3>Understand the context behind the international headlines</h3><p>Our regional coverage brings the day’s developments into focus.</p></a>
      <a class="brief-item" href="${articleUrl("finance", "feature")}"><div class="eyebrow">Money</div><h3>Markets move. Make sense of what the numbers mean.</h3><p>Clear explainers on business, commodities and household finances.</p></a>
      <a class="brief-item" href="${articleUrl("health", "feature")}"><div class="eyebrow">Health</div><h3>Good information is a practical tool for better decisions</h3><p>Explore medical research and everyday health guidance.</p></a>
      <a class="brief-item" href="${articleUrl("technology", "feature")}"><div class="eyebrow">Technology</div><h3>New tools bring possibilities — and important questions</h3><p>Reporting on the tech shaping daily life.</p></a>
    </aside></section>
    <section class="market-strip" aria-label="News desk indicators"><div class="market-item"><div class="market-label">Local desk</div><div class="market-value">Parañaque</div><div class="market-note">Community first</div></div><div class="market-item"><div class="market-label">Global desk</div><div class="market-value">4 regions</div><div class="market-note">A wider perspective</div></div><div class="market-item"><div class="market-label">Our promise</div><div class="market-value">Clear context</div><div class="market-note">Beyond the headline</div></div><div class="market-item"><div class="market-label">The daily read</div><div class="market-value">Curious minds</div><div class="market-note">Stories for everyone</div></div></section>
    <div class="section-head"><div><div class="eyebrow">Explore the coverage</div><h2>Every story has a place</h2></div><p>Seven desks, one connected view of the issues, ideas and discoveries that shape our lives.</p></div>
    <section class="section-grid" aria-label="News sections">${cards.map(([key, title, copy, photo]) => `<article class="section-card"><a href="${key}.html"><img loading="lazy" src="${img(photo, 600)}" alt="${title} coverage"></a><div class="section-card-body"><div class="eyebrow">${title}</div><h3><a href="${key}.html">${title}</a></h3><p>${copy}</p><a class="text-link" href="${key}.html">Explore ${title} →</a></div></article>`).join("")}</section>
    <section class="home-lower"><div><h2>Local weather watch</h2><div class="weather-panel"><div><div class="weather-place">Parañaque · Sample outlook</div><div class="weather-value">29°</div><div class="weather-detail">Partly cloudy · Check PAGASA for live forecasts</div></div><div aria-hidden="true" style="font-size:38px">☀</div></div><div class="weather-days"><span><strong>Tue</strong>Clouds</span><span><strong>Wed</strong>Showers</span><span><strong>Thu</strong>Bright spells</span><span><strong>Fri</strong>Clouds</span><span><strong>Sat</strong>Check forecast</span></div></div><div><h2>Around the community</h2><ul class="community-list"><li><small>COMMUNITY · THIS WEEK</small>Stay tuned to official barangay channels for local advisories and gatherings.</li><li><small>WHAT’S ON · PARAÑAQUE</small>Check venue and city announcements for upcoming public events.</li><li><small>REGIONAL · METRO MANILA</small>Follow transport updates before setting out across the region.</li></ul></div></section>`;
}

function categoryPage(section) {
  const data = sections[section];
  const [featureTag, featureTitle, featureCopy, featurePhoto] = data.feature;
  const rows = data.stories.map(([tag, title, copy, photo], index) => {
    const href = articleUrl(section, index);
    return `<article class="story-row"><a href="${href}" aria-label="Read ${title}"><img loading="lazy" src="${img(photo, 320)}" alt=""></a><div><div class="story-meta">${tag} · The desk</div><h3><a href="${href}">${title}</a></h3><p>${copy}</p><a class="text-link" href="${href}">Read full story →</a></div></article>`;
  }).join("");
  const sideRows = data.sidebar.rows.map(([label, value]) => `<li><span>${label}</span><strong>${value}</strong></li>`).join("");
  const extraRows = data.extra.rows.map(([label, value]) => `<li><span>${label}</span><strong>${value}</strong></li>`).join("");
  const regions = data.regions ? `<div class="region-tabs">${data.regions.map(region => `<span>${region}</span>`).join("")}</div>` : "";
  return `${sectionHead(data.name, data.kicker, data.description)}${regions}
    <div class="category-layout"><section class="category-content"><article class="feature-story"><a href="${articleUrl(section, "feature")}" aria-label="Read ${featureTitle}"><img src="${img(featurePhoto, 900)}" alt="${featureTag} editorial photograph"></a><div class="feature-copy"><div class="eyebrow">${featureTag} · Featured</div><h2><a href="${articleUrl(section, "feature")}">${featureTitle}</a></h2><p>${featureCopy}</p><a class="text-link" href="${articleUrl(section, "feature")}">Read full story →</a><div class="byline">ParanaqueNet desk &nbsp;·&nbsp; 4 min read</div></div></article>
    <div class="eyebrow" style="margin:22px 0 4px">More from ${data.name}</div>${rows}</section>
    <aside class="side-column"><section class="side-card"><h2>${data.sidebar.title}</h2><p>${data.sidebar.note}</p><ul>${sideRows}</ul></section><section class="side-card"><h2>${data.extra.title}</h2><p>${data.extra.note}</p><ul>${extraRows}</ul></section><section class="side-card"><h2>Across the newsroom</h2><p>Explore related reporting and explainers from the ParanaqueNet desks.</p><ul>${navItems.slice(1).filter(([, , key]) => key !== section).slice(0, 4).map(([label, href]) => `<li><span>${label}</span><a class="text-link" href="${href}">Read →</a></li>`).join("")}</ul></section></aside></div>`;
}

function articlePage() {
  const params = new URLSearchParams(window.location.search);
  const section = params.get("section");
  const id = params.get("story");
  const data = sections[section];
  const article = data && (id === "feature" ? data.feature : /^\d+$/.test(id || "") ? data.stories[Number(id)] : null);
  if (!article) {
    document.title = "Article not found — ParanaqueNet";
    return `${sectionHead("Article not found", "ParanaqueNet", "This story may have moved or the link may be incomplete.")}<p><a class="text-link" href="index.html">Return to the homepage →</a></p>`;
  }

  const [tag, title, summary, photo] = article;
  document.title = `${title} — ParanaqueNet`;
  const [background, guidance] = articleDetails[section];
  return `<article class="article-page">
    <a class="text-link article-back" href="${section}.html">← Back to ${data.name}</a>
    <header class="article-heading"><div class="eyebrow">${data.name} · ${tag}</div><h1>${title}</h1><p class="article-deck">${summary}</p><div class="byline">ParanaqueNet ${section} desk · Editorial sample</div></header>
    <img class="article-image" src="${img(photo, 1200)}" alt="${tag} editorial photograph">
    <div class="article-body"><p class="article-lead">${summary}</p><h2>Why this story matters</h2><p>${background}</p><h2>What readers should know</h2><p>${guidance}</p><aside class="article-note">This article is an illustrative editorial sample. It is not a live news report.</aside><a class="text-link" href="${section}.html">More ${data.name} stories →</a></div>
  </article>`;
}

const pageContent = activeSection === "home" ? home() : activeSection === "article" ? articlePage() : categoryPage(sections[activeSection] ? activeSection : "local");
app.innerHTML = `${header()}<main class="shell">${pageContent}</main>${footer()}`;
