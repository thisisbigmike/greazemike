// js/projects.js
// Renders engineering projects with multiple tech stack badges and links.

const PROJECTS_DATA = [
    {
        title: "OneRaise",
        tag: "Crypto Crowdfunding Platform",
        tags: ["Next.js", "TypeScript", "Node.js", "Busha API", "MoonPay"],
        description: "Full-stack Next.js application enabling USDT donations across TRC20, ERC20, and BEP20 networks. Integrated Busha payment API with webhook verification, MoonPay fiat on-ramp, real-time donation tracking, and responsive campaign pages.",
        site_url: "https://oneraise.vercel.app/",
        github_url: "https://github.com/thisisbigmike/oneraise",
        image_url: "images/oneraise.webp"
    },
    {
        title: "Rachma",
        tag: "Verified AI Inference Marketplace on Solana",
        tags: ["TypeScript", "Rust", "Anchor", "Solana", "x402", "MCP"],
        description: "Open marketplace where AI agents pay per call in USDC over x402. Providers stake USDC and are spot-checked against reference models, and cheaters get slashed on-chain. Every response carries a signed receipt, batched into Merkle roots on Solana. Ships with an MCP server for agents.",
        site_url: "",
        github_url: "https://github.com/thisisbigmike/rachma",
        image_url: "images/rachma.webp"
    },
    {
        title: "Lithos",
        tag: "Solana Token Reports, Checked Twice",
        tags: ["Next.js 16", "TypeScript", "Solana", "CoinGecko API", "Helius", "Neon Postgres"],
        description: "Paste a Solana contract address and get a report that cross-checks price, supply, holders and authorities between CoinGecko and the chain, scores data confidence, flags risks screeners miss and checks whether the developer has left. Built for the CoinGecko × Superteam Long Tail hackathon.",
        site_url: "https://lithos.greazemike.com",
        github_url: "https://github.com/thisisbigmike/Lithos",
        image_url: "images/lithos.webp"
    },
    {
        title: "NosHen",
        tag: "Escrow Marketplace for Nigeria",
        tags: ["TypeScript", "React Router", "Hono", "Cloudflare Workers", "Durable Objects", "PostgreSQL", "Solana"],
        description: "Buy and sell with strangers safely: the buyer's money is held until they have the item. Listings, checkout links for Instagram and WhatsApp sellers, release codes, disputes and seller track records, with live deal rooms and test-mode USDC payments on Solana devnet.",
        site_url: "https://noshen-web.usenoshen.workers.dev",
        github_url: "https://github.com/thisisbigmike/noshen-business",
        image_url: "images/noshen.webp"
    },
    {
        title: "Rachma Mobile",
        tag: "Solana Seeker App: Payments & P&L",
        tags: ["React Native", "Expo", "TypeScript", "Solana Pay", "Jupiter", "CoinGecko API"],
        description: "Android app for the Solana Seeker. Merchants charge in their own currency and get paid in USDC; customers pay with any token through a Jupiter swap, by QR code or NFC tap. Also tracks trading P&L with home-screen widgets, move alerts and an AI trade journal.",
        site_url: "",
        github_url: "https://github.com/thisisbigmike/rachma-mobile",
        image_url: "images/rachma-mobile.webp"
    },
    {
        title: "Deriverse Dashboard",
        tag: "Trading Analytics for Solana Perps",
        tags: ["Next.js 16", "TypeScript", "Prisma", "PostgreSQL", "NextAuth v5", "Solana"],
        description: "Professional analytics dashboard for Deriverse DEX traders. Features P&L tracking, drawdown analysis, performance heatmaps, Sharpe ratio calculations, live crypto price feeds, Solana wallet integration, and an AI trading assistant powered by Gemini.",
        site_url: "https://deriversedashboard.vercel.app/",
        github_url: "https://github.com/thisisbigmike/deriversedashboard",
        image_url: "images/deriverse.webp"
    },
    {
        title: "Smart Transaction Stack",
        tag: "Solana Transaction Infrastructure",
        tags: ["Rust", "Solana", "WebSocket", "Jito"],
        description: "Production-ready Rust toolkit for building, signing, and monitoring Solana transactions via Jito bundles. Includes WebSocket-based transaction tracking and AI-driven recovery for failed transactions.",
        site_url: "",
        github_url: "https://github.com/thisisbigmike/smart-transaction-stack",
        image_url: ""
    },
    {
        title: "Agent Greaze",
        tag: "AI Agent for Cross-Border Crypto Payments",
        tags: ["TypeScript", "Solana", "Yellow Card API", "AI"],
        description: "Conversational agent where users send natural language commands to transfer USDC on Solana with automatic conversion to local currency via Yellow Card. Handles the full pipeline: intent parsing → on-chain transfer → fiat off-ramp.",
        site_url: "",
        github_url: "https://github.com/thisisbigmike/agent-greaze",
        image_url: ""
    },
    {
        title: "GreazyLP",
        tag: "Solana LP Security Suite",
        tags: ["JavaScript", "Solana", "LPAgent API"],
        description: "DeFi security platform with a transaction firewall (LPGuard) and position health analyzer (Position Doctor) for Solana liquidity providers. Powered by the LPAgent API.",
        site_url: "https://greazylp.vercel.app/",
        github_url: "https://github.com/thisisbigmike/greazylp",
        image_url: "images/greazylp.webp"
    },
    {
        title: "Agentic Wallets",
        tag: "Autonomous AI Agent Dashboard",
        tags: ["TypeScript", "Next.js", "Solana", "OpenClaw LLM"],
        description: "Live dashboard for observing AI agents autonomously transacting on Solana Devnet. Integrated with OpenClaw LLM for AI-driven on-chain decision making with real-time activity visualization.",
        site_url: "",
        github_url: "https://github.com/thisisbigmike/Agentic-Wallets-for-AI-Agents",
        image_url: ""
    },
    {
        title: "Kickstar",
        tag: "Football Companion App on Solana",
        tags: ["Next.js", "Solana", "Metaplex Bubblegum", "Wallet Adapter", "AI Voice"],
        description: "Zero-reading football companion built for the TxODDS World Cup hackathon: tap-only onboarding, a Solana Fan Pass minted as a compressed NFT, tap-to-predict challenges that earn XP, and a Why Engine that explains live match moments out loud in Pidgin.",
        site_url: "https://kick-star.vercel.app",
        github_url: "https://github.com/thisisbigmike/kick-star",
        image_url: "images/kickstar.webp"
    },
    {
        title: "GoFundGreaze",
        tag: "Fiat + Crypto Crowdfunding",
        tags: ["Node.js", "Express", "SQLite", "Busha API", "MoonPay"],
        description: "Crowdfunding page that takes USDT on TRC20, ERC20 and BEP20 through Busha deposit addresses, or card payments through HMAC-signed MoonPay checkouts. Busha webhooks reconcile each deposit and push the new supporter to the live campaign page.",
        site_url: "https://busha-nine.vercel.app",
        github_url: "https://github.com/thisisbigmike/busha",
        image_url: "images/gofundgreaze.webp"
    },
    {
        title: "Chimikinz",
        tag: "NFT Collection Website",
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "viem", "Firebase"],
        description: "Website for Chimikinz, 2,222 hand-drawn chimis on Ethereum: the collection, gallery and lore, with quests and the Chimi Terminal for early holders.",
        site_url: "https://chimikinz.com",
        github_url: "https://github.com/thisisbigmike/chimikinz",
        image_url: "images/chimikinz.webp"
    },
    {
        title: "Graaadients",
        tag: "Gradient & Background Generator",
        tags: ["Next.js", "React 19", "TypeScript", "Tailwind CSS v4", "Canvas"],
        description: "Design abstract backgrounds with up to five colour stops, linear or radial at any angle, and canvas grain noise on top. Copy clean CSS or export JPGs up to 4K.",
        site_url: "https://graaadients.vercel.app",
        github_url: "https://github.com/thisisbigmike/Graaadients",
        image_url: "images/graaadients.webp"
    },
    {
        title: "SecureNet VLAN Lab",
        tag: "Secured Network Model & Simulator",
        tags: ["JavaScript", "Cisco Packet Tracer", "VLAN", "ACL", "ASA Firewall"],
        description: "A secured network model for mitigating cybercrime: paste-ready Packet Tracer configs for every device, plus an offline browser simulator that runs the same configs, with a live policy matrix and six attack scenarios.",
        site_url: "https://thisisbigmike.github.io/secured-network-vlan-lab/",
        github_url: "https://github.com/thisisbigmike/secured-network-vlan-lab",
        image_url: "images/securenet.webp"
    },
    {
        title: "Event Scheduling System",
        tag: "Venue Booking for IMT Enugu",
        tags: ["PHP 8", "MySQL", "jQuery", "JavaScript"],
        description: "Web system for scheduling events at the Institute of Management and Technology, Enugu. Stops venue clashes, notifies attendees by SMS and e-mail, and keeps records of events, attendees and feedback.",
        site_url: "",
        github_url: "https://github.com/thisisbigmike/event-scheduler",
        image_url: "images/event-scheduler.webp"
    },
    {
        title: "OneRaise Support Bot",
        tag: "Telegram AI Support Bot",
        tags: ["Node.js", "Telegram Bot API", "Gemini"],
        description: "Telegram support bot for the OneRaise community. Answers group questions from a local knowledge base, welcomes new members and hands users to a human admin with /human.",
        site_url: "",
        github_url: "https://github.com/thisisbigmike/oneraisetgbot",
        image_url: ""
    },
    {
        title: "Chimobe Studio",
        tag: "Designer Portfolio",
        tags: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS v4", "Motion"],
        description: "Portfolio for a graphic designer and AI visual artist: identity and poster case studies in rich modals, a live in-page editor for profile and projects, and WhatsApp inquiries.",
        site_url: "https://chimobestudio.vercel.app",
        github_url: "https://github.com/thisisbigmike/chimobestudio",
        image_url: "images/chimobe.webp"
    },
    {
        title: "Sensei",
        tag: "Web3 Marketer Portfolio",
        tags: ["React", "TypeScript", "Vite", "Framer Motion"],
        description: "Personal brand site for Sensei, a Web3 growth and marketing strategist and founder of Apexium Agency.",
        site_url: "https://bigsensei.vercel.app",
        github_url: "https://github.com/thisisbigmike/sensei",
        image_url: "images/sensei.webp"
    },
    {
        title: "SpectaVit Beauty Hub",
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

function projectCard(p, index) {
    const delay = index % 2 === 1 ? ' data-aos-delay="100"' : '';
    const placeholder = `https://placehold.co/800x500/100f0d/A08050?text=${encodeURIComponent(p.title || 'Project')}`;
    const img = p.image_url || placeholder;

    const visitLink = p.site_url
        ? `<a href="${escapeHtml(p.site_url)}" target="_blank" rel="noopener"
             class="text-gold-100 hover:text-white border-b border-gold-300 pb-0.5 text-xs uppercase tracking-wider transition-colors flex items-center gap-1 font-serif italic">
             Visit Site <i class="fas fa-external-link-alt text-[10px]"></i>
           </a>`
        : '';

    const githubLink = p.github_url
        ? `<a href="${escapeHtml(p.github_url)}" target="_blank" rel="noopener"
             class="text-gold-100 hover:text-white border-b border-gold-300 pb-0.5 text-xs uppercase tracking-wider transition-colors flex items-center gap-1 font-serif italic">
             GitHub <i class="fab fa-github text-[10px]"></i>
           </a>`
        : '';

    const tagsMarkup = (p.tags || [])
        .map(t => `<span class="text-[10px] font-bold text-gold-200 uppercase tracking-widest border border-gold-300/30 px-2.5 py-1 bg-gold-300/5 rounded-sm">${escapeHtml(t)}</span>`)
        .join('');

    return `
    <div class="group bg-panel/30 border border-gold-300/10 p-4 transition-all duration-500 hover:border-gold-300/30 hover:bg-panel/50" data-aos="fade-up"${delay}>
        <div class="relative overflow-hidden border border-gold-300/20 p-1 bg-vintage">
            <div class="relative h-56 overflow-hidden bg-noir">
                <div class="absolute inset-0 bg-gold-300/5 group-hover:bg-transparent transition-all z-10"></div>
                <img src="${escapeHtml(img)}" width="800" height="500" loading="lazy" decoding="async"
                    onerror="this.onerror=null;this.src='${placeholder}'"
                    alt="${escapeHtml(p.title)}"
                    class="w-full h-full object-cover transform group-hover:scale-[1.03] transition-transform duration-700 sepia-[.1] brightness-90">
            </div>
        </div>
        <div class="mt-6">
            <p class="text-xs font-bold text-gold-200 uppercase tracking-widest mb-1 italic">${escapeHtml(p.tag || 'Project')}</p>
            <h3 class="text-2xl font-serif font-bold text-white mb-3">${escapeHtml(p.title)}</h3>
            <p class="text-slate-400 text-sm mb-5 leading-relaxed font-light min-h-[72px]">${escapeHtml(p.description)}</p>
            
            <!-- Tech Stack Tags -->
            <div class="flex flex-wrap gap-2 mb-6">
                ${tagsMarkup}
            </div>

            <!-- Links -->
            <div class="flex items-center gap-6">
                ${visitLink}
                ${githubLink}
            </div>
        </div>
    </div>`;
}

function loadProjects() {
    const grid = document.getElementById('portfolio-grid');
    if (!grid) return;

    // Direct render from local high-quality array to ensure CV alignment is perfect
    grid.innerHTML = PROJECTS_DATA.map(projectCard).join('');

    if (window.AOS) window.AOS.refresh();
}

document.addEventListener('DOMContentLoaded', loadProjects);
