// js/projects.js
// Renders engineering projects with multiple tech stack badges and links.

const PROJECTS_DATA = [
    {
        title: "OneRaise",
        featured: true,
        categories: ["payments"],
        case_study_url: "#case-study-oneraise",
        tag: "Crypto Crowdfunding Platform",
        tags: ["Next.js", "TypeScript", "Node.js", "Busha API", "MoonPay"],
        description: "Full-stack Next.js application enabling USDT donations across TRC20, ERC20, and BEP20 networks. Integrated Busha payment API with webhook verification, MoonPay fiat on-ramp, real-time donation tracking, and responsive campaign pages.",
        site_url: "https://oneraise.vercel.app/",
        github_url: "https://github.com/thisisbigmike/oneraise",
        image_url: "images/oneraise.webp"
    },
    {
        title: "Rachma",
        featured: true,
        categories: ["solana", "ai", "payments"],
        case_study_url: "#case-study-rachma",
        tag: "Verified AI Inference Marketplace on Solana",
        tags: ["TypeScript", "Rust", "Anchor", "Solana", "x402", "MCP"],
        description: "Open marketplace where AI agents pay per call in USDC over x402. Providers stake USDC and are spot-checked against reference models, and cheaters get slashed on-chain. Every response carries a signed receipt, batched into Merkle roots on Solana. Ships with an MCP server for agents.",
        site_url: "",
        github_url: "https://github.com/thisisbigmike/rachma",
        image_url: "images/rachma.webp"
    },
    {
        title: "Lithos",
        featured: true,
        categories: ["solana"],
        case_study_url: "#case-study-lithos",
        tag: "Solana Token Reports, Checked Twice",
        tags: ["Next.js 16", "TypeScript", "Solana", "CoinGecko API", "Helius", "Neon Postgres"],
        description: "Paste a Solana contract address and get a report that cross-checks price, supply, holders and authorities between CoinGecko and the chain, scores data confidence, flags risks screeners miss and checks whether the developer has left. Built for the CoinGecko × Superteam Long Tail hackathon.",
        site_url: "https://lithos.greazemike.com",
        github_url: "https://github.com/thisisbigmike/Lithos",
        image_url: "images/lithos.webp"
    },
    {
        title: "NosHen",
        featured: true,
        categories: ["payments", "solana"],
        case_study_url: "#case-study-noshen",
        tag: "Escrow Marketplace for Nigeria",
        tags: ["TypeScript", "React Router", "Hono", "Cloudflare Workers", "Durable Objects", "PostgreSQL", "Solana"],
        description: "Buy and sell with strangers safely: the buyer's money is held until they have the item. Listings, checkout links for Instagram and WhatsApp sellers, release codes, disputes and seller track records, with live deal rooms and test-mode USDC payments on Solana devnet.",
        site_url: "https://noshen-web.usenoshen.workers.dev",
        github_url: "https://github.com/thisisbigmike/noshen-business",
        image_url: "images/noshen.webp"
    },
    {
        title: "Rachma Mobile",
        categories: ["solana", "payments", "ai"],
        tag: "Solana Seeker App: Payments & P&L",
        tags: ["React Native", "Expo", "TypeScript", "Solana Pay", "Jupiter", "CoinGecko API"],
        description: "Android app for the Solana Seeker. Merchants charge in their own currency and get paid in USDC; customers pay with any token through a Jupiter swap, by QR code or NFC tap. Also tracks trading P&L with home-screen widgets, move alerts and an AI trade journal.",
        site_url: "",
        github_url: "https://github.com/thisisbigmike/rachma-mobile",
        image_url: "images/rachma-mobile.webp"
    },
    {
        title: "Deriverse Dashboard",
        categories: ["solana", "ai"],
        case_study_url: "#case-study-deriverse",
        tag: "Trading Analytics for Solana Perps",
        tags: ["Next.js 16", "TypeScript", "Prisma", "PostgreSQL", "NextAuth v5", "Solana"],
        description: "Professional analytics dashboard for Deriverse DEX traders. Features P&L tracking, drawdown analysis, performance heatmaps, Sharpe ratio calculations, live crypto price feeds, Solana wallet integration, and an AI trading assistant powered by Gemini.",
        site_url: "https://deriversedashboard.vercel.app/",
        github_url: "https://github.com/thisisbigmike/deriversedashboard",
        image_url: "images/deriverse.webp"
    },
    {
        title: "Smart Transaction Stack",
        categories: ["solana", "ai"],
        tag: "Solana Transaction Infrastructure",
        tags: ["Rust", "Solana", "WebSocket", "Jito"],
        description: "Production-ready Rust toolkit for building, signing, and monitoring Solana transactions via Jito bundles. Includes WebSocket-based transaction tracking and AI-driven recovery for failed transactions.",
        site_url: "",
        github_url: "https://github.com/thisisbigmike/smart-transaction-stack",
        image_url: ""
    },
    {
        title: "Agent Greaze",
        categories: ["ai", "payments", "solana"],
        tag: "AI Agent for Cross-Border Crypto Payments",
        tags: ["TypeScript", "Solana", "Yellow Card API", "AI"],
        description: "Conversational agent where users send natural language commands to transfer USDC on Solana with automatic conversion to local currency via Yellow Card. Handles the full pipeline: intent parsing → on-chain transfer → fiat off-ramp.",
        site_url: "",
        github_url: "https://github.com/thisisbigmike/agent-greaze",
        image_url: ""
    },
    {
        title: "GreazyLP",
        categories: ["solana"],
        tag: "Solana LP Security Suite",
        tags: ["JavaScript", "Solana", "LPAgent API"],
        description: "DeFi security platform with a transaction firewall (LPGuard) and position health analyzer (Position Doctor) for Solana liquidity providers. Powered by the LPAgent API.",
        site_url: "https://greazylp.vercel.app/",
        github_url: "https://github.com/thisisbigmike/greazylp",
        image_url: "images/greazylp.webp"
    },
    {
        title: "Agentic Wallets",
        categories: ["ai", "solana"],
        tag: "Autonomous AI Agent Dashboard",
        tags: ["TypeScript", "Next.js", "Solana", "OpenClaw LLM"],
        description: "Live dashboard for observing AI agents autonomously transacting on Solana Devnet. Integrated with OpenClaw LLM for AI-driven on-chain decision making with real-time activity visualization.",
        site_url: "",
        github_url: "https://github.com/thisisbigmike/Agentic-Wallets-for-AI-Agents",
        image_url: ""
    },
    {
        title: "Kickstar",
        categories: ["solana"],
        tag: "Football Companion App on Solana",
        tags: ["Next.js", "Solana", "Metaplex Bubblegum", "Wallet Adapter", "AI Voice"],
        description: "Zero-reading football companion built for the TxODDS World Cup hackathon: tap-only onboarding, a Solana Fan Pass minted as a compressed NFT, tap-to-predict challenges that earn XP, and a Why Engine that explains live match moments out loud in Pidgin.",
        site_url: "https://kick-star.vercel.app",
        github_url: "https://github.com/thisisbigmike/kick-star",
        image_url: "images/kickstar.webp"
    },
    {
        title: "GoFundGreaze",
        categories: ["payments"],
        tag: "Fiat + Crypto Crowdfunding",
        tags: ["Node.js", "Express", "SQLite", "Busha API", "MoonPay"],
        description: "Crowdfunding page that takes USDT on TRC20, ERC20 and BEP20 through Busha deposit addresses, or card payments through HMAC-signed MoonPay checkouts. Busha webhooks reconcile each deposit and push the new supporter to the live campaign page.",
        site_url: "https://busha-nine.vercel.app",
        github_url: "https://github.com/thisisbigmike/busha",
        image_url: "images/gofundgreaze.webp"
    },
    {
        title: "Chimikinz",
        categories: ["web"],
        tag: "NFT Collection Website",
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "viem", "Firebase"],
        description: "Website for Chimikinz, 2,222 hand-drawn chimis on Ethereum: the collection, gallery and lore, with quests and the Chimi Terminal for early holders.",
        site_url: "https://chimikinz.com",
        github_url: "https://github.com/thisisbigmike/chimikinz",
        image_url: "images/chimikinz.webp"
    },
    {
        title: "Graaadients",
        categories: ["web"],
        tag: "Gradient & Background Generator",
        tags: ["Next.js", "React 19", "TypeScript", "Tailwind CSS v4", "Canvas"],
        description: "Design abstract backgrounds with up to five colour stops, linear or radial at any angle, and canvas grain noise on top. Copy clean CSS or export JPGs up to 4K.",
        site_url: "https://graaadients.vercel.app",
        github_url: "https://github.com/thisisbigmike/Graaadients",
        image_url: "images/graaadients.webp"
    },
    {
        title: "SecureNet VLAN Lab",
        categories: ["systems"],
        tag: "Secured Network Model & Simulator",
        tags: ["JavaScript", "Cisco Packet Tracer", "VLAN", "ACL", "ASA Firewall"],
        description: "A secured network model for mitigating cybercrime: paste-ready Packet Tracer configs for every device, plus an offline browser simulator that runs the same configs, with a live policy matrix and six attack scenarios.",
        site_url: "https://thisisbigmike.github.io/secured-network-vlan-lab/",
        github_url: "https://github.com/thisisbigmike/secured-network-vlan-lab",
        image_url: "images/securenet.webp"
    },
    {
        title: "Event Scheduling System",
        categories: ["systems"],
        tag: "Venue Booking for IMT Enugu",
        tags: ["PHP 8", "MySQL", "jQuery", "JavaScript"],
        description: "Web system for scheduling events at the Institute of Management and Technology, Enugu. Stops venue clashes, notifies attendees by SMS and e-mail, and keeps records of events, attendees and feedback.",
        site_url: "",
        github_url: "https://github.com/thisisbigmike/event-scheduler",
        image_url: "images/event-scheduler.webp"
    },
    {
        title: "OneRaise Support Bot",
        categories: ["ai"],
        tag: "Telegram AI Support Bot",
        tags: ["Node.js", "Telegram Bot API", "Gemini"],
        description: "Telegram support bot for the OneRaise community. Answers group questions from a local knowledge base, welcomes new members and hands users to a human admin with /human.",
        site_url: "",
        github_url: "https://github.com/thisisbigmike/oneraisetgbot",
        image_url: ""
    },
    {
        title: "Chimobe Studio",
        categories: ["web"],
        tag: "Designer Portfolio",
        tags: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS v4", "Motion"],
        description: "Portfolio for a graphic designer and AI visual artist: identity and poster case studies in rich modals, a live in-page editor for profile and projects, and WhatsApp inquiries.",
        site_url: "https://chimobestudio.vercel.app",
        github_url: "https://github.com/thisisbigmike/chimobestudio",
        image_url: "images/chimobe.webp"
    },
    {
        title: "Sensei",
        categories: ["web"],
        tag: "Web3 Marketer Portfolio",
        tags: ["React", "TypeScript", "Vite", "Framer Motion"],
        description: "Personal brand site for Sensei, a Web3 growth and marketing strategist and founder of Apexium Agency.",
        site_url: "https://bigsensei.vercel.app",
        github_url: "https://github.com/thisisbigmike/sensei",
        image_url: "images/sensei.webp"
    },
    {
        title: "SpectaVit Beauty Hub",
        categories: ["web"],
        tag: "Beauty Store Website",
        tags: ["HTML", "Tailwind CSS", "JavaScript"],
        description: "Storefront for a Nigerian beauty business: beauty products, wig revamp supplies and salon equipment, with nationwide delivery and WhatsApp ordering.",
        site_url: "https://specta-beauty-hub.vercel.app",
        github_url: "https://github.com/thisisbigmike/specta-beauty-hub",
        image_url: "images/specta.webp"
    }
];

function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// Categories the "More projects" grid can be filtered by, in chip order.
const PROJECT_FILTERS = [
    { key: 'all', label: 'All' },
    { key: 'solana', label: 'Solana' },
    { key: 'ai', label: 'AI & Agents' },
    { key: 'payments', label: 'Payments' },
    { key: 'web', label: 'Websites' },
    { key: 'systems', label: 'Systems' },
];

// The grid shows this many until "Show all" is pressed, so a phone isn't
// handed every project at once.
const COLLAPSED_COUNT = 6;

const LINK_CLASS = 'text-gold-100 hover:text-white border-b border-gold-300 pb-0.5 text-xs uppercase tracking-wider transition-colors flex items-center gap-1 font-serif italic';
const CHIP_ACTIVE = 'bg-gradient-gold text-noir border-transparent';
const CHIP_IDLE = 'border-gold-300/30 text-gold-100 hover:border-gold-100 hover:text-white';

let activeFilter = 'all';
let showAll = false;

function projectLinks(p) {
    const links = [];
    if (p.site_url) {
        links.push(`<a href="${escapeHtml(p.site_url)}" target="_blank" rel="noopener" class="${LINK_CLASS}">
             Visit Site <i class="fas fa-external-link-alt text-[10px]"></i></a>`);
    }
    if (p.github_url) {
        links.push(`<a href="${escapeHtml(p.github_url)}" target="_blank" rel="noopener" class="${LINK_CLASS}">
             GitHub <i class="fab fa-github text-[10px]"></i></a>`);
    }
    if (p.case_study_url) {
        links.push(`<a href="${escapeHtml(p.case_study_url)}" class="${LINK_CLASS}">
             Case Study <i class="fas fa-arrow-down text-[10px]"></i></a>`);
    }
    return links.join('');
}

// Tech stack badges; `max` keeps the compact cards to one or two rows.
function tagBadges(tags, max = Infinity) {
    const shown = (tags || []).slice(0, max);
    const more = (tags || []).length - shown.length;
    const badge = 'text-[10px] font-bold uppercase tracking-widest border border-gold-300/30 px-2.5 py-1 bg-gold-300/5 rounded-sm';
    return shown.map(t => `<span class="${badge} text-gold-200">${escapeHtml(t)}</span>`).join('')
        + (more > 0 ? `<span class="${badge} text-slate-500" title="${escapeHtml(tags.slice(max).join(', '))}">+${more}</span>` : '');
}

// The picture: the project's screenshot, or its initials when it has none, with
// a "Live" badge when there's a site to visit. It links to the site (or the repo)
// as a bigger target for a link the card already has, so it's skipped by keyboard
// and screen readers.
function projectMedia(p) {
    const href = p.site_url || p.github_url;
    const initials = p.title.split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
    const picture = p.image_url
        ? `<img src="${escapeHtml(p.image_url)}" width="800" height="500" loading="lazy" decoding="async" alt=""
               onerror="this.style.display='none'"
               class="w-full h-full object-cover transform group-hover:scale-[1.03] transition-transform duration-700 sepia-[.1] brightness-90">`
        : `<div class="w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_30%_20%,#2a241c,#0F0C08_70%)]">
               <span class="font-serif text-5xl font-bold tracking-widest text-gold-100/70">${escapeHtml(initials)}</span>
           </div>`;
    const live = p.site_url
        ? `<span class="absolute top-3 left-3 flex items-center gap-1.5 bg-noir/85 border border-gold-300/30 px-2 py-1 text-[10px] uppercase tracking-widest text-gold-100">
               <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>Live</span>`
        : '';
    return `
        <a href="${escapeHtml(href)}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"
            class="relative block aspect-[16/10] overflow-hidden bg-noir">
            ${picture}
            ${live}
        </a>`;
}

function featuredCard(p, index) {
    const delay = index % 2 === 1 ? ' data-aos-delay="100"' : '';
    return `
    <article class="group flex flex-col bg-panel/30 border border-gold-300/10 p-4 transition-all duration-500 hover:border-gold-300/30 hover:bg-panel/50" data-aos="fade-up"${delay}>
        <div class="border border-gold-300/20 p-1 bg-vintage">${projectMedia(p)}</div>
        <div class="flex flex-col flex-1 mt-6">
            <p class="text-xs font-bold text-gold-200 uppercase tracking-widest mb-1 italic">${escapeHtml(p.tag || 'Project')}</p>
            <h3 class="text-2xl font-serif font-bold text-white mb-3">${escapeHtml(p.title)}</h3>
            <p class="text-slate-400 text-sm mb-5 leading-relaxed font-light">${escapeHtml(p.description)}</p>
            <div class="flex flex-wrap gap-2 mb-6">${tagBadges(p.tags)}</div>
            <div class="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3">${projectLinks(p)}</div>
        </div>
    </article>`;
}

function compactCard(p) {
    return `
    <article class="group flex flex-col bg-panel/30 border border-gold-300/10 transition-all duration-500 hover:border-gold-300/30 hover:bg-panel/50"
        data-aos="fade-up" data-categories="${escapeHtml((p.categories || []).join(' '))}">
        <div class="border-b border-gold-300/10">${projectMedia(p)}</div>
        <div class="flex flex-col flex-1 p-5">
            <p class="text-[10px] font-bold text-gold-200 uppercase tracking-widest mb-1 italic">${escapeHtml(p.tag || 'Project')}</p>
            <h4 class="text-xl font-serif font-bold text-white mb-2">${escapeHtml(p.title)}</h4>
            <p class="text-slate-400 text-sm mb-4 leading-relaxed font-light">${escapeHtml(p.description)}</p>
            <div class="flex flex-wrap gap-1.5 mb-5">${tagBadges(p.tags, 4)}</div>
            <div class="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3">${projectLinks(p)}</div>
        </div>
    </article>`;
}

function filterChip(f, count) {
    return `
    <button type="button" data-filter="${f.key}" aria-controls="portfolio-grid"
        class="shrink-0 border px-4 py-2 text-xs uppercase tracking-widest whitespace-nowrap transition-colors">
        ${escapeHtml(f.label)} <span class="ml-1 opacity-60">${count}</span>
    </button>`;
}

function paintChips() {
    document.querySelectorAll('#project-filters [data-filter]').forEach(chip => {
        const on = chip.dataset.filter === activeFilter;
        chip.setAttribute('aria-pressed', on);
        chip.classList.remove(...CHIP_ACTIVE.split(' '), ...CHIP_IDLE.split(' '));
        chip.classList.add(...(on ? CHIP_ACTIVE : CHIP_IDLE).split(' '));
    });
}

// Shows the cards in the active category, only the first few until "Show all".
function applyFilter() {
    const cards = [...document.getElementById('portfolio-grid').children];
    const matches = cards.filter(c => activeFilter === 'all' || c.dataset.categories.split(' ').includes(activeFilter));
    cards.forEach(c => c.classList.add('hidden'));
    matches.forEach((c, i) => c.classList.toggle('hidden', !showAll && i >= COLLAPSED_COUNT));

    const toggle = document.getElementById('projects-toggle');
    toggle.classList.toggle('hidden', matches.length <= COLLAPSED_COUNT);
    toggle.textContent = showAll ? 'Show fewer' : `Show all ${matches.length} projects`;
    toggle.setAttribute('aria-expanded', showAll);

    const shown = showAll ? matches.length : Math.min(matches.length, COLLAPSED_COUNT);
    document.getElementById('projects-status').textContent = `Showing ${shown} of ${matches.length} projects`;

    // Cards that were hidden have no scroll position yet; let AOS measure them.
    if (window.AOS) window.AOS.refresh();
}

function loadProjects() {
    const featured = document.getElementById('portfolio-featured');
    const grid = document.getElementById('portfolio-grid');
    const filters = document.getElementById('project-filters');
    const toggle = document.getElementById('projects-toggle');
    if (!featured || !grid) return;

    // Direct render from local high-quality array to ensure CV alignment is perfect
    featured.innerHTML = PROJECTS_DATA.filter(p => p.featured).map(featuredCard).join('');
    const rest = PROJECTS_DATA.filter(p => !p.featured);
    grid.innerHTML = rest.map(compactCard).join('');

    filters.innerHTML = PROJECT_FILTERS
        .map(f => [f, f.key === 'all' ? rest.length : rest.filter(p => (p.categories || []).includes(f.key)).length])
        .filter(([, count]) => count > 0)
        .map(([f, count]) => filterChip(f, count))
        .join('');
    paintChips();

    filters.addEventListener('click', (e) => {
        const chip = e.target.closest('[data-filter]');
        if (!chip || chip.dataset.filter === activeFilter) return;
        activeFilter = chip.dataset.filter;
        showAll = false;
        paintChips();
        applyFilter();
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            grid.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, easing: 'ease-out' });
        }
    });

    toggle.addEventListener('click', () => {
        showAll = !showAll;
        applyFilter();
        // Folding the list back up shouldn't strand the reader below it.
        const section = document.getElementById('more-projects');
        if (!showAll && section.getBoundingClientRect().top < 0) section.scrollIntoView({ block: 'start' });
    });

    applyFilter();
}

document.addEventListener('DOMContentLoaded', loadProjects);
