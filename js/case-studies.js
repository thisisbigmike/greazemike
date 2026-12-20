// js/case-studies.js
// Renders case studies locally from CASE_STUDIES_DATA.
// Layout alternates: even index = image left, odd index = image right.

const CASE_STUDIES_DATA = [
    {
        id: "case-study-oneraise",
        title: "OneRaise",
        description: "A professional cross-border crypto crowdfunding platform enabling USDT donations across TRC20, ERC20, and BEP20 networks. The application integrates real-time campaign stats and automated deposit verification.",
        image_url: "images/oneraise.webp",
        role: "Full-Stack Engineer",
        tech_stack: "Next.js, TypeScript, Node.js, Busha API, MoonPay, Express",
        features: "Multi-network USDT donation support (TRC20, ERC20, BEP20)\nReal-time payment tracking & webhook verification via Busha API\nSeamless fiat-to-crypto integration via MoonPay on-ramp\nDynamic responsive campaign pages and donor leaderboards",
        challenge: "Verifying multi-chain USDT deposits securely without exposing private keys or relying on slow manual reconciliation. Handled this by architecting a Node.js API server to process secure webhooks from Busha, performing cryptographic signature checks, and broadcasting updates over WebSockets.",
        live_url: "https://oneraise.vercel.app/"
    },
    {
        id: "case-study-rachma",
        title: "Rachma",
        description: "An open marketplace where AI agents discover, compare, pay for and verify model inference, built for the Solana Foundation's request for an open AI inference marketplace. Agents pay each provider per call in USDC over x402, while stake, receipts and reputation are settled on Solana devnet.",
        image_url: "images/rachma.webp",
        role: "Full-Stack Engineer",
        tech_stack: "TypeScript, Hono, Anchor (Rust), Solana, x402, USDC, MCP, SQLite",
        features: "Router picks the cheapest provider that meets an agent's minimum reputation and maximum price\nPay per call in USDC over x402, with no accounts or API keys\nEvery response carries an ed25519-signed receipt, batched into Merkle roots on Solana\nMCP server so agents can use the marketplace as tools",
        challenge: "Solana can't check that a provider really ran the model it claims. Solved this by splitting the work: an off-chain verifier sends canary prompts at temperature 0 to each provider and to a trusted reference for the same model, and an Anchor program holds the USDC stake and records each result. A failed check slashes 20% of the provider's stake to the treasury and lowers its reputation, on-chain for anyone to see.",
        github_url: "https://github.com/thisisbigmike/rachma"
    },
    {
        id: "case-study-lithos",
        title: "Lithos",
        description: "Solana token reports that check every number against a second source. Paste a contract address and Lithos compares CoinGecko's token data, its pool data and the Solana chain, scores how far the data can be trusted and flags the risks screeners leave out. Built for the CoinGecko × Superteam Long Tail hackathon.",
        image_url: "images/lithos.webp",
        role: "Full-Stack Engineer",
        tech_stack: "Next.js 16, TypeScript, Tailwind CSS 4, @solana/kit, CoinGecko API, Helius, Drizzle ORM, Neon Postgres, Vitest",
        features: "Price, supply, holders, market cap, authorities and ticker cross-checked across three sources, with a 0–100 data confidence score\nPlain-language report: a traffic-light rating and eight yes-or-no safety checks\nDeveloper check: the creator wallet's holding, sells, transfers and time since it was last active\nCommunity takeover kit: wallet sign-in, an evidence pack fingerprinted on Solana and holder support signatures",
        challenge: "Memecoin data disagrees between sources, and pools paired with other memecoins drag the price around. Solved this by making every cross-check a tested pure function: the price check only uses pools paired with SOL, USDC or USDT that hold at least $1,000 and 2% of all pool liquidity, and the developer's history is read in 30-day windows to fit CoinGecko's wallet endpoints.",
        live_url: "https://lithos.greazemike.com"
    },
    {
        id: "case-study-noshen",
        title: "NosHen",
        description: "Escrow for buying and selling between strangers in Nigeria. The buyer pays into the deal's own account, the money is held, and the seller is paid only once the buyer has checked the item and handed over a 6-digit release code. The demo runs in test mode, with real Solana devnet payments in test USDC and USDT.",
        image_url: "images/noshen.webp",
        role: "Full-Stack Engineer",
        tech_stack: "TypeScript, React Router, Hono, Cloudflare Workers, Durable Objects, R2, PostgreSQL (Neon), Better Auth, @solana/kit",
        features: "Meet-up and delivery deals, with item checks before release (a phone's IMEI, a car's papers) and disputes with evidence\nCheckout links for sellers on Instagram, WhatsApp and Facebook\nStablecoin payments to a deposit address per deal, derived from a server secret so no keys are stored\nA separate staff site behind Cloudflare Access for disputes, holds and payouts",
        challenge: "Holding other people's money leaves no room for a double payout or a lost amount. Solved this by recording every amount in kobo in an append-only double-entry ledger that the database refuses to unbalance, letting a deal move only along allowed state paths, and locking the deal row for every action, so a late or repeated deadline timer does nothing.",
        live_url: "https://noshen-web.usenoshen.workers.dev"
    },
    {
        id: "case-study-deriverse",
        title: "Deriverse Dashboard",
        description: "A professional on-chain trading analytics platform built for DeFi traders on the Solana ecosystem. The dashboard provides real-time portfolio tracking, P&L analysis, drawdown metrics, and historical trade logs.",
        image_url: "images/deriverse.webp",
        role: "Full-Stack Engineer",
        tech_stack: "Next.js 16, TypeScript, Prisma, PostgreSQL, NextAuth v5, Solana Web3.js, Gemini API",
        features: "Real-time portfolio P&L tracking with live cryptocurrency price feeds\nWallet-based authentication with Solana Wallet Adapter\nAI-powered trading assistant integrated with Google Gemini API\nDrawdown heatmaps and automated Sharpe ratio performance calculation",
        challenge: "Aggregating and processing high-frequency Solana perp trading events while maintaining sub-second UI response times. Solved this by setting up a robust polling and caching layer, database indices on wallet address queries, and an optimized Prisma schema.",
        live_url: "https://deriversedashboard.vercel.app/"
    }
];

function csEscape(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// One feature per line -> list rows with a uniform gold check icon.
function featureRows(features) {
    const lines = String(features || '')
        .split('\n').map(l => l.trim()).filter(Boolean);
    if (!lines.length) return '';
    const rows = lines.map(line => `
        <div class="flex items-start gap-3">
            <i class="fas fa-check text-gold-100 mt-1 text-sm"></i>
            <p class="text-sm text-slate-400">${csEscape(line)}</p>
        </div>`).join('');
    return `
        <div class="mb-6">
            <p class="text-xs text-gold-200 uppercase tracking-widest mb-3">Key Features</p>
            <div class="space-y-2">${rows}</div>
        </div>`;
}

function imageBlock(cs, imageLeft) {
    const placeholder = `https://placehold.co/800x500/2a241c/A08050?text=${encodeURIComponent(cs.title || 'Case Study')}`;
    const img = cs.image_url || placeholder;
    const cornerPos = imageLeft ? 'top-3 -left-3' : 'top-3 -right-3';
    const order = imageLeft ? '' : ' order-1 lg:order-2';
    return `
        <div class="relative group${order}">
            <div class="absolute ${cornerPos} w-full h-full border border-gold-300/40 z-0 hidden sm:block"></div>
            <img src="${csEscape(img)}" width="800" height="500" loading="lazy" decoding="async"
                onerror="this.onerror=null;this.src='${placeholder}'"
                alt="${csEscape(cs.title)}"
                class="relative z-10 w-full object-cover shadow-2xl sepia-[.15] brightness-95 contrast-110 border border-gold-300/20">
        </div>`;
}

function detailsBlock(cs, imageLeft) {
    const order = imageLeft ? '' : ' order-2 lg:order-1';
    const roleStack = (cs.role || cs.tech_stack) ? `
        <div class="grid grid-cols-2 gap-6 mb-6">
            <div>
                <p class="text-xs text-gold-200 uppercase tracking-widest mb-1">My Role</p>
                <p class="text-sm text-slate-300">${csEscape(cs.role)}</p>
            </div>
            <div>
                <p class="text-xs text-gold-200 uppercase tracking-widest mb-1">Tech Stack</p>
                <p class="text-sm text-slate-300">${csEscape(cs.tech_stack)}</p>
            </div>
        </div>` : '';

    const challenge = cs.challenge ? `
        <div class="border-l-2 border-gold-200 pl-4 mb-6">
            <p class="text-xs text-gold-200 uppercase tracking-widest mb-1">Challenge & Solution</p>
            <p class="text-sm text-slate-400 leading-relaxed">${csEscape(cs.challenge)}</p>
        </div>` : '';

    // Projects without a live site point to their code instead.
    const ctaUrl = cs.live_url || cs.github_url;
    const cta = ctaUrl ? `
        <a href="${csEscape(ctaUrl)}" target="_blank" rel="noopener"
            class="inline-block px-6 py-3 border border-gold-200 text-gold-100 text-sm font-serif tracking-widest hover:bg-gold-200 hover:text-noir transition-all duration-500 uppercase">
            ${cs.live_url ? 'View Live Project' : 'View on GitHub'}
        </a>` : '';

    return `
        <div class="${order}">
            <span class="text-xs font-bold text-gold-200 uppercase tracking-widest border border-gold-300 px-3 py-1">Case Study</span>
            <h3 class="text-2xl sm:text-3xl font-serif font-bold text-white mt-6 mb-4">${csEscape(cs.title)}</h3>
            <p class="text-slate-400 leading-relaxed mb-6">${csEscape(cs.description)}</p>
            ${roleStack}
            ${featureRows(cs.features)}
            ${challenge}
            ${cta}
        </div>`;
}

function caseStudyBlock(cs, index, isLast) {
    const imageLeft = index % 2 === 0;
    const inner = imageLeft
        ? imageBlock(cs, true) + detailsBlock(cs, true)
        : detailsBlock(cs, false) + imageBlock(cs, false);
    const divider = isLast ? '' : `<div class="h-px w-full bg-gold-300/20 mb-20"></div>`;
    // The id lets project cards link straight to their case study. It sits on a
    // wrapper the fade-in never moves, so the link lands in the same place
    // before and after the block has animated.
    const id = cs.id ? ` id="${csEscape(cs.id)}"` : '';
    return `
        <div${id} class="mb-20 scroll-mt-24">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center" data-aos="fade-up">
                ${inner}
            </div>
        </div>
        ${divider}`;
}

function loadCaseStudies() {
    const wrap = document.getElementById('case-studies-list');
    if (!wrap) return;

    wrap.innerHTML = CASE_STUDIES_DATA.map((cs, i) => caseStudyBlock(cs, i, i === CASE_STUDIES_DATA.length - 1)).join('');
    if (window.AOS) window.AOS.refresh();
}

document.addEventListener('DOMContentLoaded', loadCaseStudies);
