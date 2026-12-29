/* ==========================================================================
   trend-connect — Editorial Data & Interactive Layer
   ========================================================================== */

const TREND_CONNECT_DATA = {
  netizen: {
    title: "Netizen",
    page: "netizen.html",
    badge: "01 // Netizen",
    articles: [
      {
        id: "netizen-1",
        selected: true,
        tag: "TikTok & YouTube",
        date: "Dec 04, 2026",
        readTime: "4 min read",
        author: "Maya Lin · Netizen & Creator Desk",
        title: "Breakout New Faces on TikTok & YouTube Cross 180M Monthly Views With 60-Second Tech Builds",
        excerpt: "A new wave of teenage hardware hackers and AI explainers has topped global TikTok and YouTube Shorts charts with ultra-fast visual teardowns.",
        body: [
          "Creator leaderboards across TikTok and YouTube are seeing a dramatic generational refresh. Instead of traditional studio vlogs, newly emerged faces building pocket robots, modding vintage consoles, and stress-testing AI tools in real time are dominating the highest-viewed feeds worldwide.",
          "Top breakout channels are pairing crisp overhead macro camera rigs with rapid-fire captions, pulling tens of millions of organic views per clip within 48 hours of upload and crossing multi-million subscriber milestones in a single quarter.",
          "Viewers say the appeal lies in raw authenticity: unscripted soldering mistakes, live code debugging, and zero filler from creators who started posting from dorm desks earlier this year."
        ],
        takeaways: [
          "Short-form hardware builds and live gadget tests lead global TikTok & YouTube Shorts discovery.",
          "First-time creators with minimal setups are outperforming legacy multi-camera channels.",
          "Cross-posting Shorts, TikToks, and Reels with localized dubs multiplies international view counts."
        ]
      },
      {
        id: "netizen-2",
        tag: "Highest Viewed",
        date: "Dec 03, 2026",
        readTime: "4 min read",
        author: "Devon Park · Viral Metrics Beat",
        title: "Highest-Viewed YouTube Tech Challenge Breaks 95M Views in 72 Hours",
        excerpt: "A collaborative creator challenge testing budget vs. flagship devices in extreme conditions becomes the most-watched tech stream of the season.",
        body: [
          "Mega-scale creator collaborations continue to rewrite YouTube view-velocity records. This week's multi-creator survival and durability test—featuring blindfolded audio/camera shootouts and real-time audience voting—surpassed 95 million combined views across main uploads and Shorts clips.",
          "Real-time premiere chat engagement peaked above 640,000 concurrent viewers as fans debated every benchmark round."
        ],
        takeaways: [
          "Interactive live polls during premieres boost watch-time retention past 74%.",
          "Clipped highlight reels on TikTok funnel millions of new viewers back to long-form YouTube episodes."
        ]
      },
      {
        id: "netizen-3",
        tag: "New Faces",
        date: "Dec 02, 2026",
        readTime: "3 min read",
        author: "Kenji Sato · Culture Lab",
        title: "Meet the Rising Streamers Turning Coding Marathons & Cyber Audits Into Top Twitch & Kick Shows",
        excerpt: "New technical streamers are drawing 40k+ live viewers by gamifying bug bounties, Arduino builds, and scam-baiting takedowns.",
        body: [
          "Live coding and hardware tinkering used to sit in niche corners of Twitch and YouTube Live. Today, charismatic new streamers are blending speedrun timers, interactive chat-controlled LED walls, and real-time scammer call-backs to pack out front-page livestreams.",
          "Many of these rising faces jumped from zero to partner status in under six months by turning audience suggestions into live prototype builds."
        ],
        takeaways: [
          "Chat-interactive hardware and live scam-baiting rank among the fastest-growing live categories.",
          "Short highlight clips from livestreams routinely hit viral TikTok For You feeds overnight."
        ]
      },
      {
        id: "netizen-4",
        tag: "TikTok Trends",
        date: "Nov 30, 2026",
        readTime: "4 min read",
        author: "Maya Lin · Netizen & Creator Desk",
        title: "Why Unfiltered 'Desk Setup & Daily Carry' Clips Dominate Viral Tech Discovery",
        excerpt: "Millions of netizens binge-watch 30-second desk tours featuring custom keyboards, budget laptops, and clever cable hacks.",
        body: [
          "Search trends on TikTok and Instagram Reels show 'desk setup' and 'student tech carry' overtaking traditional unboxing videos. Audiences prefer realistic setups showing how creators wire dual monitors, microcontrollers, and portable SSDs on tight budgets."
        ],
        takeaways: [
          "Relatable budget gear breakdowns drive higher save and share rates than luxury showcases.",
          "Comment-driven follow-up clips keep new creators trending for weeks."
        ]
      },
      {
        id: "netizen-5",
        tag: "YouTube",
        date: "Nov 28, 2026",
        readTime: "4 min read",
        author: "Devon Park · Viral Metrics Beat",
        title: "Multi-Language AI Voice Dubbing Propels Regional Netizen Creators to Global Top Charts",
        excerpt: "Independent tech creators from Southeast Asia, Latin America, and Europe reach global audiences via instant lip-synced audio tracks.",
        body: [
          "Language barriers are dissolving for independent YouTubers. Creators publishing smartphone comparisons and gaming PC guides with native-sounding multi-language audio tracks are seeing 3x to 5x surges in overseas watch hours."
        ],
        takeaways: [
          "Multi-track audio lets regional creators compete directly on global trending charts.",
          "Localized captions and currency conversions make gadget reviews accessible worldwide."
        ]
      }
    ]
  },

  gadgets: {
    title: "Gadgets & Equipment",
    page: "gadgets.html",
    badge: "02 // Gadgets & Equipment",
    articles: [
      {
        id: "gadgets-1",
        selected: true,
        tag: "Smartphones",
        date: "Dec 04, 2026",
        readTime: "5 min read",
        author: "Arjun Mehta · Mobile & Silicon Desk",
        title: "Next-Gen Android Flagships & Apple iPhone Lineup Clash on On-Device AI & Periscope Optics",
        excerpt: "New 2nm mobile chips, silicon-carbon high-density batteries, and 10x variable-aperture cameras headline the latest Android and iPhone releases.",
        body: [
          "The smartphone race has entered a fierce hardware-meets-AI cycle. Apple's latest iPhone Pro series pairs a 2nm neural engine with stacked camera sensors and tighter thermal vapor chambers, while flagship Android phones from Samsung, Xiaomi, and Google counter with 6,000mAh+ silicon-carbon batteries and 100W+ wired charging.",
          "Both ecosystems now run real-time live translation, computational RAW video grading, and offline voice assistants without touching cloud servers.",
          "Display brightness has also crossed 4,000 nits peak HDR across flagship LTPO OLED panels while cutting idle 1Hz refresh power draw."
        ],
        takeaways: [
          "Android flagships push silicon-carbon battery capacity and ultra-fast charging speeds.",
          "Apple iPhone upgrades focus on 2nm NPU efficiency, pro video codecs, and thermal stability.",
          "On-device multimodal AI turns flagship phones into offline pocket workstations."
        ]
      },
      {
        id: "gadgets-2",
        tag: "Laptops & Gaming CPUs",
        date: "Dec 03, 2026",
        readTime: "5 min read",
        author: "Tomas Novak · PC & Workstation Lab",
        title: "16-Core PC Gaming Processors With Stacked 3D V-Cache & 20-Hour AI Laptops Hit Shelves",
        excerpt: "Desktop gaming CPUs shatter frame-time records while thin creator laptops deliver 18+ hours of battery life and integrated workstation graphics.",
        body: [
          "PC builders and mobile engineers both have major upgrades this quarter. On the desktop side, new gaming processors featuring expanded stacked L3 cache slash 1% low frame drops in esports and open-world titles while boosting single-thread productivity.",
          "Meanwhile, ultra-thin laptops powered by unified-memory ARM and x86 hybrid processors balance quiet fan curves, OLED 120Hz displays, and local LLM acceleration for travelers."
        ],
        takeaways: [
          "3D stacked cache gaming CPUs deliver the biggest leap in competitive 1080p/1440p frame pacing.",
          "Modern creator laptops sustain all-day battery life without sacrificing Thunderbolt 5 I/O."
        ]
      },
      {
        id: "gadgets-3",
        tag: "PC Peripherals",
        date: "Dec 02, 2026",
        readTime: "4 min read",
        author: "Tomas Novak · PC & Workstation Lab",
        title: "8KHz Wireless Gaming Mice, Hall-Effect Keyboards & 360Hz QD-OLED Monitors Lead Desk Gear",
        excerpt: "Zero-latency wireless peripherals and burn-in-resistant OLED panels upgrade both competitive PC gaming rigs and developer workstations.",
        body: [
          "PC peripherals have largely eliminated the wired-versus-wireless gap. Ultra-light 45g magnesium mice poll at 8,000Hz wirelessly, while rapid-trigger Hall-effect magnetic keyboards let gamers and coders customize actuation down to 0.1mm.",
          "Paired with 27-inch 360Hz QD-OLED monitors offering sub-millisecond response times and crisp text subpixel layouts, modern setups serve double duty for work and play."
        ],
        takeaways: [
          "Hall-effect switches support rapid trigger reset for competitive FPS and custom typing curves.",
          "New pixel-refresh routines extend QD-OLED longevity for static IDE and browser windows."
        ]
      },
      {
        id: "gadgets-4",
        tag: "Arduino & FPGA",
        date: "Dec 01, 2026",
        readTime: "5 min read",
        author: "Arjun Mehta · Mobile & Silicon Desk",
        title: "Dual-Core Arduino Boards, RISC-V MCUs & Affordable Dev FPGAs Fuel Hardware Prototyping",
        excerpt: "Makers and embedded engineers adopt Wi-Fi-enabled Arduino controllers and compact Lattice/Xilinx FPGA kits for robotics and custom DSP.",
        body: [
          "Embedded prototyping has never been more accessible. Next-generation Arduino boards combine low-power Cortex-M / RISC-V microcontrollers with onboard Wi-Fi, USB-C debugging, and plug-and-play Qwiic/STEMMA sensor buses.",
          "For high-speed parallel logic, sub-$100 developer FPGA boards give students and hardware startups direct Verilog/SystemVerilog synthesis for software-defined radio, motor control, and custom AI accelerators."
        ],
        takeaways: [
          "Modern Arduino and ESP32 microcontrollers ship with native Wi-Fi, BLE, and edge TinyML support.",
          "Entry-level FPGA boards unlock cycle-accurate hardware pipelines and high-speed HDMI/CSI capture."
        ]
      },
      {
        id: "gadgets-5",
        tag: "Bitcoin Mining",
        date: "Nov 29, 2026",
        readTime: "4 min read",
        author: "Nadia Brooks · Infrastructure Gear",
        title: "Hydro-Cooled ASIC Bitcoin Miners Break 12 J/TH Efficiency With Waste-Heat Recovery",
        excerpt: "Latest-generation SHA-256 mining rigs pair 3nm ASICs with direct-to-chip liquid cooling to slash electricity costs and power district heating.",
        body: [
          "Bitcoin mining equipment has evolved into precision industrial hardware. New hydro-cooled and immersion-ready ASIC units push efficiency below 12 Joules per Terahash while operating nearly silently compared to legacy high-RPM air-cooled racks.",
          "Operators are increasingly routing hot water loops from mining containers into greenhouse agriculture and commercial building heat exchangers."
        ],
        takeaways: [
          "Sub-12 J/TH ASIC silicon extends hardware profitability after block-reward halvings.",
          "Hydro and immersion cooling cut fan noise and enable circular waste-heat reuse."
        ]
      },
      {
        id: "gadgets-6",
        tag: "Network Equipment",
        date: "Nov 27, 2026",
        readTime: "5 min read",
        author: "Nadia Brooks · Infrastructure Gear",
        title: "5G Cell Tower BTS Radios, Wi-Fi 6/7 Access Points & 25GbE LAN Switches Upgrade Edge Links",
        excerpt: "From massive-MIMO cellular base transceiver stations to multi-gig Wi-Fi 6E/7 routers and managed PoE++ LAN switches, network gear scales up.",
        body: [
          "Telecom and enterprise network infrastructure is undergoing an end-to-end refresh. At the macro layer, compact Open-RAN 5G cell tower BTS (Base Transceiver Station) units integrate GaN power amplifiers and beamforming antenna arrays to boost rural and urban throughput while cutting tower power draw.",
          "Inside offices and homes, enterprise Wi-Fi 6, Wi-Fi 6E, and Wi-Fi 7 ceiling access points connect over 10GbE and 25GbE SFP28 managed LAN switches with PoE++ power delivery for cameras, IoT gateways, and NAS clusters."
        ],
        takeaways: [
          "Modern 5G BTS tower radios use GaN amplifiers and massive MIMO for wider coverage per watt.",
          "Wi-Fi 6/6E/7 access points paired with 10GbE/25GbE LAN switches remove internal bottlenecks."
        ]
      }
    ]
  },

  "ai-news": {
    title: "AI News & Updates",
    page: "ai-news.html",
    badge: "03 // AI News & Updates",
    articles: [
      {
        id: "ai-1",
        selected: true,
        tag: "Agentic AI",
        date: "Dec 04, 2026",
        readTime: "5 min read",
        author: "Dr. Clara Hayes · AI Research Desk",
        title: "Adaptive Reasoning Models Slash Tool-Use Latency With Speculative Verification",
        excerpt: "Hybrid small-draft, large-verifier pipelines cut multi-step coding and research agent turnaround times by 52%.",
        body: [
          "A major architectural shift is sweeping production AI deployments: instead of routing every intermediate planning token through a frontier-scale model, orchestrators now pair ultra-fast draft planners with targeted verification passes.",
          "On complex repository refactoring and structured data extraction benchmarks, speculative verification retains frontier-level accuracy while trimming end-to-end execution latency by more than half and cutting compute spend proportionally.",
          "Open-tooling frameworks have already shipped drop-in routers that dynamically escalate only when confidence scores dip below threshold."
        ],
        takeaways: [
          "Dynamic routing reserves heavy reasoning compute for genuinely ambiguous steps.",
          "Structured tool-call schemas eliminate retry loops in production agent pipelines.",
          "Latency reductions make real-time voice and IDE co-pilots feel instantaneous."
        ]
      },
      {
        id: "ai-2",
        tag: "Open Weights",
        date: "Dec 03, 2026",
        readTime: "4 min read",
        author: "Liam Chen · Model Watch",
        title: "Sparse Mixture-of-Experts 32B Release Tops Coding Evals With 3B Active Parameters",
        excerpt: "Fine-grained routing allows laptops and single-GPU servers to match last year's datacenter coding assistants.",
        body: [
          "Efficiency continues to outpace brute-force parameter scaling. The latest open-weights sparse MoE model activates just 3 billion parameters per token while drawing from a 32-billion knowledge pool trained on verified compiler feedback.",
          "Quantized 4-bit builds fit comfortably in 24GB VRAM with room left for 128k context windows."
        ],
        takeaways: [
          "Sparse activation delivers high throughput on consumer and prosumer GPUs.",
          "Reinforcement learning on compiler unit tests boosts first-pass patch accuracy."
        ]
      },
      {
        id: "ai-3",
        tag: "Multimodal",
        date: "Dec 01, 2026",
        readTime: "4 min read",
        author: "Sofia Alvarez · Applied AI",
        title: "Native Audio-Visual Context Windows Enable Real-Time UI & Hardware Debugging",
        excerpt: "Models ingesting synchronized screen video, logs, and voice narration spot race conditions and wiring faults live.",
        body: [
          "Instead of pasting screenshots and stack traces piecemeal, engineers can feed unified multimodal streams directly to diagnostic assistants. Temporal alignment lets the model correlate a specific frame flicker with the exact millisecond an API timeout fires."
        ],
        takeaways: [
          "Unified temporal embeddings connect UI events directly to backend log lines.",
          "On-device pre-filtering strips sensitive credentials before stream analysis."
        ]
      },
      {
        id: "ai-4",
        tag: "Standards",
        date: "Nov 29, 2026",
        readTime: "4 min read",
        author: "Dr. Clara Hayes · AI Research Desk",
        title: "Universal Tool-Protocol Gateways Standardize Enterprise Agent Permissions",
        excerpt: "Fine-grained capability tokens and audit trails replace brittle custom API glue across cloud and local tools.",
        body: [
          "IT security teams are converging on standardized Model Context gateways that enforce least-privilege scopes, rate limits, and human approval checkpoints whenever autonomous agents touch production databases or ticketing systems."
        ],
        takeaways: [
          "Scoped capability tokens prevent over-privileged agent tool execution.",
          "Immutable call logs simplify compliance audits for regulated teams."
        ]
      },
      {
        id: "ai-5",
        tag: "Edge AI",
        date: "Nov 26, 2026",
        readTime: "3 min read",
        author: "Liam Chen · Model Watch",
        title: "Zero-Cloud Voice & Translation Pipelines Run Under 80ms on Mobile NPUs",
        excerpt: "Distilled acoustic-semantic models bring private real-time speech transcription and translation to offline devices.",
        body: [
          "By fusing speech recognition and semantic translation into a single quantized graph, mobile NPUs now deliver fluent live captions in airplane mode with negligible battery drain."
        ],
        takeaways: [
          "End-to-end streaming eliminates round-trip cloud audio uploads.",
          "Speaker diarization runs locally for private meeting notes."
        ]
      }
    ]
  },

  blockchain: {
    title: "Blockchain",
    page: "blockchain.html",
    badge: "04 // Blockchain",
    articles: [
      {
        id: "chain-1",
        selected: true,
        tag: "Layer-2 Scaling",
        date: "Dec 04, 2026",
        readTime: "5 min read",
        author: "Rina Patel · Protocol & Ledger Desk",
        title: "Parallel ZK-Rollups Push Cross-Chain Settlement Below 2 Seconds With Sub-Cent Fees",
        excerpt: "Shared validity-proof aggregators unify liquidity across modular Layer-2 networks while inheriting Ethereum Layer-1 finality.",
        body: [
          "Fragmented bridges and multi-minute finality delays are rapidly giving way to parallel zero-knowledge proof aggregation. Multiple Layer-2 rollups now batch state transitions into single recursive proofs verified directly on Layer-1.",
          "For decentralized exchanges, stablecoin payment rails, and on-chain gaming backends, users experience near-instant settlement with sub-cent transaction fees and zero manual network switching.",
          "Protocol teams report a sharp drop in cross-rollup arbitrage friction as atomic cross-chain messaging goes live across major wallet providers."
        ],
        takeaways: [
          "Recursive ZK-proof aggregation cuts verification gas costs across connected rollups.",
          "Atomic cross-chain messaging reduces reliance on vulnerable third-party lock-and-mint bridges.",
          "Wallet abstraction hides gas tokens and RPC switching from everyday users."
        ]
      },
      {
        id: "chain-2",
        tag: "Bitcoin",
        date: "Dec 03, 2026",
        readTime: "4 min read",
        author: "Nadia Brooks · Hashrate & Markets",
        title: "Bitcoin Lightning Channels & BitVM Bridges Unlock Native BTC DeFi Without Custodians",
        excerpt: "Optimistic fraud proofs and Taproot-enabled channels let Bitcoin holders tap programmable liquidity while keeping Layer-1 security.",
        body: [
          "Bitcoin infrastructure builders are rolling out trust-minimized bridges powered by BitVM verification circuits alongside instant Lightning channel factories. Merchants and developers gain programmable settlement without surrendering custody to centralized wrappers."
        ],
        takeaways: [
          "BitVM verification keeps dispute resolution anchored directly to Bitcoin script.",
          "Lightning channel factories lower onboarding fees for mobile Bitcoin wallets."
        ]
      },
      {
        id: "chain-3",
        tag: "Tokenization",
        date: "Dec 01, 2026",
        readTime: "4 min read",
        author: "Rina Patel · Protocol & Ledger Desk",
        title: "Tokenized Treasuries & Programmable Trade Invoices Cross $45B On-Chain Volume",
        excerpt: "Global fintechs settle 24/7 cross-border treasury sweeps using audited permissioned pools and compliant stablecoin rails.",
        body: [
          "Real-world asset tokenization has matured from pilot sandboxes into round-the-clock treasury plumbing. Instant DvP (Delivery-versus-Payment) settlement eliminates T+2 clearing delays for corporate cash management."
        ],
        takeaways: [
          "24/7 atomic settlement cuts FX and weekend liquidity buffers for global businesses.",
          "Standardized on-chain compliance hooks verify accredited counterparties automatically."
        ]
      },
      {
        id: "chain-4",
        tag: "Zero-Knowledge",
        date: "Nov 29, 2026",
        readTime: "4 min read",
        author: "Rina Patel · Protocol & Ledger Desk",
        title: "Client-Side ZK Identity Proofs Verify On-Chain Eligibility Without Exposing Wallet History",
        excerpt: "Users prove token holdings, DAO membership, or KYC status inside browser provers while keeping balances completely private.",
        body: [
          "Public ledgers no longer have to expose every salary payment or treasury move. Browser-based zero-knowledge provers generate succinct validity proofs in under 400ms so smart contracts confirm eligibility without linking real-world identities."
        ],
        takeaways: [
          "WASM provers let standard smartphones generate privacy proofs locally.",
          "Selective disclosure satisfies audit rules without public doxxing."
        ]
      },
      {
        id: "chain-5",
        tag: "Consensus",
        date: "Nov 26, 2026",
        readTime: "3 min read",
        author: "Nadia Brooks · Hashrate & Markets",
        title: "Light-Client Nodes Sync Full Chain State in 12 Seconds on Standard Smartphones",
        excerpt: "Stateless verification and erasure-coded data availability sampling let mobile wallets verify transactions trustlessly.",
        body: [
          "Instead of trusting centralized RPC gateways, next-gen mobile wallets run embedded light clients that sample block commitments directly from peer-to-peer networks in seconds."
        ],
        takeaways: [
          "Data availability sampling eliminates blind trust in third-party RPC providers.",
          "Stateless clients keep storage footprints under 150MB on mobile devices."
        ]
      }
    ]
  },

  cybersecurity: {
    title: "Cybersecurity",
    page: "cybersecurity.html",
    badge: "05 // Cybersecurity",
    articles: [
      {
        id: "cyber-1",
        selected: true,
        tag: "Scams & Fraud",
        date: "Dec 04, 2026",
        readTime: "5 min read",
        author: "Marcus Thorne · Threat & Fraud Desk",
        title: "AI Voice-Cloning & Fake Support Scams Surge—How Telecom & Banks Fight Real-Time Fraud",
        excerpt: "Scammers use 3-second voice clones and spoofed caller IDs to target families and finance teams, prompting cryptographic call checks.",
        body: [
          "Online fraud has shifted from poorly spelled emails to hyper-convincing real-time social engineering. Threat analysts report a sharp rise in attackers cloning executive or family voices from short social video clips, pairing them with spoofed bank numbers and urgent wire or crypto-transfer requests.",
          "In response, major carriers and enterprise banking apps are deploying out-of-band cryptographic push approvals, hardware-signed caller verification, and on-device acoustic anomaly detectors that flag synthetic voice artifacts during live calls.",
          "Security trainers emphasize one golden rule for netizens and finance desks alike: never approve a payment, OTP code, or remote-desktop session requested over an inbound call without verifying through an independent trusted channel."
        ],
        takeaways: [
          "Never share one-time passcodes or install remote-access tools for inbound 'support' callers.",
          "Use family or team verification passphrases and out-of-band app approvals for fund transfers.",
          "Carriers are rolling out real-time synthetic audio detection and cryptographic caller ID checks."
        ]
      },
      {
        id: "cyber-2",
        tag: "Hacking & Breaches",
        date: "Dec 03, 2026",
        readTime: "5 min read",
        author: "Marcus Thorne · Threat & Fraud Desk",
        title: "Infostealer Malware Targets Browser Session Cookies—Bypassing Weak Passwords & SMS 2FA",
        excerpt: "Hackers bundle trojanized cracked software and fake CAPTCHA pages to hijack active cloud sessions without triggering login alerts.",
        body: [
          "Rather than cracking password hashes, modern hacking groups increasingly steal active browser session tokens via infostealer payloads disguised as pirated utilities, game mods, or fake browser-update prompts.",
          "Device-bound session credentials (DBSC) and hardware passkeys neutralize stolen cookies by tying tokens cryptographically to the user's TPM or security enclave."
        ],
        takeaways: [
          "Avoid cracked installers and suspicious 'copy-paste PowerShell' CAPTCHA verification tricks.",
          "Enable hardware-bound passkeys and device-bound session cookies on critical accounts."
        ]
      },
      {
        id: "cyber-3",
        tag: "Phishing & Crypto Scams",
        date: "Dec 01, 2026",
        readTime: "4 min read",
        author: "Elena Vance · Cyber Forensics",
        title: "Wallet-Drainer Phishing Kits & Fake Airdrop Ads Exposed by Automated Domain Takedowns",
        excerpt: "Fraud rings abuse lookalike search ads and malicious smart-contract approvals; transaction simulators stop drains before signing.",
        body: [
          "Cybercriminals continue to buy lookalike search engine ads mimicking popular exchanges, developer tools, and wallet extensions. Once clicked, malicious sites prompt users to sign deceptive 'permit' approvals that drain assets silently.",
          "Modern browsers and wallets now run pre-sign transaction simulations that display exact balance changes in plain language and block known drainer contracts automatically."
        ],
        takeaways: [
          "Bookmark official sites and inspect domain spelling before connecting wallets or logging in.",
          "Use browser extensions and wallets with pre-sign simulation warnings."
        ]
      },
      {
        id: "cyber-4",
        tag: "Ransomware Defense",
        date: "Nov 29, 2026",
        readTime: "4 min read",
        author: "Marcus Thorne · Threat & Fraud Desk",
        title: "Immutable Offline Backups & Micro-Segmented VLANs Foil Midnight Ransomware Lockers",
        excerpt: "Organizations combining air-gapped object-lock snapshots with strict lateral-movement blocks recover in minutes without paying ransoms.",
        body: [
          "Ransomware crews routinely target backup servers first during late-night intrusions. IT teams adopting WORM (Write-Once-Read-Many) object-lock cloud storage and physically segmented management VLANs keep recovery points untouchable even if an endpoint is compromised."
        ],
        takeaways: [
          "Immutable object-lock backups prevent attackers from deleting or encrypting recovery snapshots.",
          "Network micro-segmentation stops a single compromised laptop from reaching core servers."
        ]
      },
      {
        id: "cyber-5",
        tag: "Zero-Trust",
        date: "Nov 27, 2026",
        readTime: "4 min read",
        author: "Elena Vance · Cyber Forensics",
        title: "Post-Quantum Hybrid TLS & FIDO2 Passkeys Close Credential & Intercept Gaps",
        excerpt: "Enterprise networks pair quantum-resistant encryption with phishing-proof hardware keys to lock down remote engineering access.",
        body: [
          "Replacing static SSH keys and SMS codes with FIDO2 passkeys stops automated credential-stuffing and adversary-in-the-middle phishing proxies cold, while hybrid ML-KEM TLS shields sensitive traffic against future quantum decryption."
        ],
        takeaways: [
          "FIDO2 passkeys validate the exact origin domain, rendering lookalike phishing sites useless.",
          "Hybrid post-quantum key exchange protects long-lived sensitive data today."
        ]
      }
    ]
  }
};

/* ==========================================================================
   DOM Initialization
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initCardGlow();
  initNewsletterForm();
  initReaderModal();
  initSubsectionPage();
  initIndexBriefButtons();
});

function initMobileNav() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav-links]");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initCardGlow() {
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".select-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  });
}

function initNewsletterForm() {
  const form = document.querySelector("[data-newsletter-form]");
  if (!form) return;

  const status = form.parentElement.querySelector("[data-form-status]");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = form.querySelector("input[type='email']");
    const email = input ? input.value.trim() : "";
    if (!email) return;

    if (status) {
      status.textContent = `Signal stream armed for ${email} — daily digest active.`;
    }
    form.reset();
  });
}

/* ==========================================================================
   Article Reader Modal
   ========================================================================== */
let openModalFn = null;

function initReaderModal() {
  const backdrop = document.getElementById("reader-modal");
  if (!backdrop) return;

  const closeBtn = backdrop.querySelector("[data-modal-close]");
  const tagEl = backdrop.querySelector("[data-modal-tag]");
  const titleEl = backdrop.querySelector("[data-modal-title]");
  const metaEl = backdrop.querySelector("[data-modal-meta]");
  const bodyEl = backdrop.querySelector("[data-modal-body]");
  const takeawaysEl = backdrop.querySelector("[data-modal-takeaways]");
  const sectionLinkEl = backdrop.querySelector("[data-modal-section-link]");

  function closeModal() {
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  openModalFn = (sectionKey, articleId) => {
    const section = TREND_CONNECT_DATA[sectionKey];
    if (!section) return;
    const article = section.articles.find((item) => item.id === articleId);
    if (!article) return;

    tagEl.textContent = `${section.badge} · ${article.tag}`;
    titleEl.textContent = article.title;
    metaEl.innerHTML = `
      <span>${article.author}</span>
      <span>${article.date}</span>
      <span>${article.readTime}</span>
    `;
    bodyEl.innerHTML = article.body.map((p) => `<p>${p}</p>`).join("");

    if (article.takeaways && article.takeaways.length) {
      takeawaysEl.hidden = false;
      takeawaysEl.querySelector("ul").innerHTML = article.takeaways
        .map((item) => `<li>${item}</li>`)
        .join("");
    } else {
      takeawaysEl.hidden = true;
    }

    if (sectionLinkEl) {
      sectionLinkEl.href = section.page;
      sectionLinkEl.textContent = `Open ${section.title} Page →`;
    }

    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && backdrop.classList.contains("is-open")) {
      closeModal();
    }
  });
}

function initIndexBriefButtons() {
  document.querySelectorAll("[data-open-article]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sectionKey = btn.getAttribute("data-section");
      const articleId = btn.getAttribute("data-open-article");
      if (openModalFn) openModalFn(sectionKey, articleId);
    });
  });
}

/* ==========================================================================
   Subsection Page Renderer, Filter & Search
   ========================================================================== */
function initSubsectionPage() {
  const mount = document.getElementById("subsection-articles");
  if (!mount) return;

  const sectionKey = mount.getAttribute("data-section-key");
  const section = TREND_CONNECT_DATA[sectionKey];
  if (!section) return;

  const filterContainer = document.getElementById("topic-filters");
  const searchInput = document.getElementById("topic-search");
  const countEl = document.getElementById("dispatch-count");

  let activeTag = "All";
  let query = "";

  const tags = ["All", ...new Set(section.articles.map((a) => a.tag))];
  if (filterContainer) {
    filterContainer.innerHTML = tags
      .map(
        (tag) => `
        <button type="button" class="filter-pill ${tag === "All" ? "is-active" : ""}" data-filter-tag="${tag}">
          ${tag}
        </button>`
      )
      .join("");

    filterContainer.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter-tag]");
      if (!btn) return;
      activeTag = btn.getAttribute("data-filter-tag");
      filterContainer.querySelectorAll(".filter-pill").forEach((pill) => {
        pill.classList.toggle("is-active", pill === btn);
      });
      render();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      query = e.target.value.trim().toLowerCase();
      render();
    });
  }

  function render() {
    const filtered = section.articles.filter((article) => {
      const matchesTag = activeTag === "All" || article.tag === activeTag;
      const matchesQuery =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.tag.toLowerCase().includes(query);
      return matchesTag && matchesQuery;
    });

    if (countEl) {
      countEl.textContent = `${filtered.length} ${filtered.length === 1 ? "dispatch" : "dispatches"}`;
    }

    if (!filtered.length) {
      mount.innerHTML = `
        <div class="empty-state">
          No dispatches matched your current filter. Try clearing your search query or switching back to <strong>All</strong>.
        </div>`;
      return;
    }

    mount.innerHTML = filtered
      .map(
        (article) => `
        <article class="article-card ${article.selected ? "article-card--featured" : ""}">
          <div class="article-card__top">
            <span class="tag-chip">${article.selected ? "Featured Select · " : ""}${article.tag}</span>
            <span class="article-date">${article.date}</span>
          </div>
          <h3 class="article-card__title">${article.title}</h3>
          <p class="article-card__excerpt">${article.excerpt}</p>
          <div class="article-card__bottom">
            <span>${article.readTime} · ${article.author.split("·")[0].trim()}</span>
            <button type="button" class="read-btn" data-read-id="${article.id}">Read Dispatch</button>
          </div>
        </article>`
      )
      .join("");

    mount.querySelectorAll("[data-read-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-read-id");
        if (openModalFn) openModalFn(sectionKey, id);
      });
    });
  }

  render();
}
