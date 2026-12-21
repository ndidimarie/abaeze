export const COIN = "https://static.wixstatic.com/media/c11158_f5492af50b434e85b7a78ac181488693~mv2.png/v1/fill/w_960,h_960,al_c,q_90,enc_auto/abaeze-coin.png";
export const COIN_SM = "https://static.wixstatic.com/media/c11158_f5492af50b434e85b7a78ac181488693~mv2.png/v1/fill/w_120,h_120,al_c,q_90,enc_auto/abaeze-coin.png";
export const WHITEPAPER = "https://c34ee4a1-e473-4b27-b3cf-1f4cbbc6398e.usrfiles.com/ugd/c11158_304fe8a4ca024bf6b5dba9cd64d6f914.pdf";

// Set in Vercel (Project > Settings > Environment Variables) once ABC is deployed.
export const ABC_ADDRESS = process.env.NEXT_PUBLIC_ABC_ADDRESS || "";
export const ABC_CHAIN = process.env.NEXT_PUBLIC_ABC_CHAIN || "base-sepolia"; // "base" when live

export const NAV = [
  ["About", "/about/"],
  ["Token", "/token/"],
  ["Presale", "/presale/"],
  ["Roadmap", "/roadmap/"],
  ["Shop", "/shop/"],
  ["FAQ", "/faq/"],
];

export const ALLOCATION = [
  ["Foundation / Treasury", 50, "2,500,000,000"],
  ["Community & Adoption", 15, "750,000,000"],
  ["Creator Economy Rewards", 10, "500,000,000"],
  ["Developer / Ecosystem Grants", 7, "350,000,000"],
  ["Network Incentives", 5, "250,000,000"],
  ["Liquidity & Market Infrastructure", 5, "250,000,000"],
  ["Team & Contributors (vested)", 5, "250,000,000"],
  ["Strategic Partnerships", 3, "150,000,000"],
];

export const ROADMAP = [
  ["Phase 0", "Research", "Legal analysis, architecture, token simulations, community research", "In progress"],
  ["Phase 1", "Foundation", "Entity design, test contracts, brand, developer documentation", "In progress"],
  ["Phase 2", "Wallet Alpha", "Wallet, identity, permissions dashboard, security testing", "Planned"],
  ["Phase 3", "Switchboard Beta", "Profiles, communities, creator payments, commerce pilot", "Planned"],
  ["Phase 4", "Ecosystem Expansion", "MI-NARRATIVE and R›O›K pilots", "Planned"],
  ["Phase 5", "Data Market Pilot", "Consent receipts and limited approved data transactions", "Planned"],
  ["Phase 6", "Intelligence Layer", "Permission-aware AI integrations and provenance tools", "Planned"],
  ["Phase 7", "Progressive Governance", "Grants, treasury proposals and broader protocol participation", "Planned"],
];

export const UTILITY = [
  ["Marketplace settlement", "Pay and get paid across ABAEZE apps, from Switchboard commerce to digital goods."],
  ["Creator rewards", "Tips, subscriptions and rewards that go straight to creators' wallets."],
  ["Governance", "Delegate and vote on grants, treasury budgets and protocol parameters as governance opens up."],
  ["Developer incentives", "Grants and rewards for builders who extend the ecosystem."],
  ["Games & digital assets", "Player-owned items and trade in R›O›K and future titles."],
  ["Consent-based data", "Compensation for approved, purpose-limited data transactions, with a consent receipt every time."],
];

export const DISCLAIMER = "ABAEZE and ABC are described in a conceptual design document (White Paper V1.0). Nothing on this site is an offer to sell or a solicitation to buy securities or any token, and nothing here is investment, legal or tax advice. ABC is not a stablecoin, carries no guaranteed yield, price floor or appreciation, and is not redeemable for personal data. Features, token design, launch timing and availability are subject to engineering, security and legal review and may change. Digital assets are risky; never commit more than you can afford to lose.";
