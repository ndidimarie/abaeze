# abaeze.com (Next.js)

ABAEZE's website in Next.js, laid out like a token-project site: Home, About, Token, Presale,
Roadmap, White Paper, How to Get Started, FAQ, Legal & Risk, Become a Member, Contact and Shop.
It has a Connect Wallet button (MetaMask, Coinbase Wallet and other browser wallets) on the Base network.

Sign-ups from the ABC Launch List, Become a Member and Contact forms go to Mailchimp
(set `NEXT_PUBLIC_MAILCHIMP_URL`). The site has no Wix dependency.

## Put it on Vercel
1. Create a free GitHub account if you don't have one, and a new repository (for example `abaeze-site`).
2. Upload this folder's contents to it (GitHub's "Add file > Upload files" works; leave out `node_modules`).
3. On vercel.com, choose **Add New > Project**, import the repository and press **Deploy**. No settings needed.
5. When you're happy, add **abaeze.com** under the project's **Settings > Domains** and follow Vercel's DNS steps.
   Until then abaeze.com keeps serving the current Wix site.

## Settings (Vercel > Project > Settings > Environment Variables)
| Name | Value | When |
|---|---|---|
| `NEXT_PUBLIC_MAILCHIMP_URL` | Mailchimp embedded-form action URL | Now |
| `NEXT_PUBLIC_ABC_ADDRESS` | ABC contract address | After deploying ABC with the launch tool |
| `NEXT_PUBLIC_ABC_CHAIN` | `base-sepolia` (test) or `base` (live) | Same time |

## ABC launch tool
`/deploy/` is a private, unlinked page (hidden from search engines). Connect the admin wallet, deploy ABC on the
Base Sepolia **test** network, mint the white-paper allocation, then set the two variables above.
Live (mainnet) deployment is intentionally disabled until the audit and legal sign-off.

## A copy on decentralized storage (IPFS)
`npm run build` writes a static site to `out/`. That folder can also be pinned to IPFS with a pinning
service (for example Pinata, Fleek or 4EVERLAND) for a decentralized copy of the site.

## Run it on a computer
```
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```
