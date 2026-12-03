<p align="center">
  <a href="https://github.com/nimiq/awesome" target="_blank">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/nimiq/awesome/HEAD/.github/logo-dark.svg">
      <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/nimiq/awesome/HEAD/.github/logo-light.svg">
      <img alt="Nimiq Awesome" src="https://raw.githubusercontent.com/nimiq/awesome/HEAD/.github/logo-light.svg" width="350" height="70" style="max-width: 100%;">
    </picture>
  </a>
</p>

<p align="center">
  A curated selection of projects, apps, and libraries built on the Nimiq ecosystem.
</p>

> [!NOTE]
> Feel free to contribute by adding missing resources to the list. [Learn more](./CONTRIBUTING.md).

## Table of Contents

<!-- automd:with options="toc" -->
- [Table of Contents](#table-of-contents)
- [Developer Resources](#developer-resources)
  - [Developer Tool](#developer-tool)
  - [Documentation](#documentation)
  - [Core](#core)
  - [RPC](#rpc)
  - [UI](#ui)
  - [Utils](#utils)
  - [Validator](#validator)
  - [Node](#node)
  - [Infrastructure](#infrastructure)
- [Apps](#apps)
  - [Wallets](#wallets)
  - [Infrastructure](#infrastructure)
  - [E-commerce](#e-commerce)
  - [Games](#games)
  - [Insights](#insights)
  - [Promotion](#promotion)
  - [Bots](#bots)
- [Mini Apps](#mini-apps)
  - [Nimiq](#nimiq)
  - [EVM](#evm)
- [Exchanges](#exchanges)
- [Explorers](#explorers)
  - [Mainnet](#mainnet)
  - [Testnet](#testnet)
- [Open RPC Servers](#open-rpc-servers)
  - [Mainnet](#mainnet)
  - [Testnet](#testnet)
- [API Access](#api-access)
<!-- /automd -->

---


<!-- automd:file src="./src/resources.md" -->

## Developer Resources

### Developer Tool

- [Nimiq Hub](https://hub.nimiq.com) ([Source](https://github.com/nimiq/hub)) ([@nimiq](https://github.com/nimiq)): Unified interface for accounts, addresses, and contracts
- [Nimiq Keyguard](https://keyguard.nimiq.com) ([Source](https://github.com/nimiq/keyguard)) ([@nimiq](https://github.com/nimiq)): Secure key management and transaction signing
- [Nimiq Demo Project](https://github.com/nimiq/nimiq-demo) ([Source](https://github.com/nimiq/nimiq-demo)) ([@nimiq](https://github.com/nimiq)): Simple project demonstrating wallet and transaction functions
- [Nimiq Playground](https://nimiq-playground.pages.dev) ([Source](https://github.com/onmax/nimiq-playground)) ([@onmax](https://github.com/onmax)): Online IDE for testing and experimenting with Nimiq code
- [Nimiq Cashlink Bulk Generator](https://github.com/nimiq/cashlink-generator) ([Source](https://github.com/nimiq/cashlink-generator/tree/master)) ([@nimiq](https://github.com/nimiq)): Tool to create and manage NIM cashlinks in bulk
- [Nimiq MCP Server](https://github.com/onmax/nimiq-mcp) ([Source](https://github.com/onmax/nimiq-mcp)) ([@onmax](https://github.com/onmax)): Model Context Protocol server for AI integration with Nimiq blockchain
- [Nimiq Tools](https://nimiq-tools.github.io) ([Source](https://github.com/nimiq-tools/nimiq-tools.github.io)) ([@eligioo](https://github.com/eligioo)): Set of Nimiq tools for both online and offline usage including address management, balance checking, transaction generation, and message signing
- [Nimiq Starter](https://github.com/onmax/nimiq-starter) ([Source](https://github.com/onmax/nimiq-starter)) ([@onmax](https://github.com/onmax)): Starter template for building applications with Nimiq blockchain integration
- [Nimiq Changelog](https://nimiq-changelog.je-cf9.workers.dev/) ([Source](https://github.com/onmax/nimiq-changelog)) ([@onmax](https://github.com/onmax)): Track latest releases and changes across Nimiq ecosystem projects
- [Nimiq Branding CLI (nq)](https://github.com/Andjroo111/nimiq-branding-cli) ([Source](https://github.com/Andjroo111/nimiq-branding-cli)) ([@Andjroo111](https://github.com/Andjroo111)): Pixel-verified UI component registry + CLI: scaffold 39 wallet/hub components (Vue 3 or plain HTML) and pull official Nimiq assets, icons and hexagon flags

### Documentation

- [Nimiq Developer Center](https://nimiq.com/developers) ([Source](https://github.com/nimiq/developer-center)) ([@nimiq](https://github.com/nimiq)): Official documentation for the Nimiq ecosystem
- [NimiqHub RPC Docs](https://www.nimiqhub.com/docs/rpc) ([@DovAzencot](https://github.com/DovAzencot)): Documentation for the Nimiq JSON-RPC interface
- [Nimiq Tutorial](https://nimiq.guide) ([Source](https://github.com/onmax/nimiq-tutorial)) ([@nimiq](https://github.com/nimiq)): Learn how to build decentralized applications with the Nimiq blockchain using the Web Client

### Core

- [Nimiq Core Rust](https://github.com/nimiq/core-rs-albatross) ([Source](https://github.com/nimiq/core-rs-albatross)) ([@nimiq](https://github.com/nimiq)): Rust implementation of Nimiq consensus (Albatross/PoS)
- [Nimiq Gleam](https://github.com/sisou/nimiq_gleam) ([Source](https://github.com/sisou/nimiq_gleam)) ([@sisou](https://github.com/sisou)): Modules and helpers for Nimiq in Gleam
- [Nim Log](https://nimlog.paberr.net/history.html) ([@paberr](https://github.com/paberr)): Explorer for Nimiq blockchain logs and transactions

### RPC

- [Open RPC server](https://rpc.nimiqwatch.com) ([@sisou](https://github.com/sisou)): A public JSON-RPC server to make initial developments easier
- [Nimiq JSON-RPC Client for Gleam](https://github.com/sisou/gleam-nimiq-rpc) ([Source](https://github.com/sisou/gleam-nimiq-rpc)) ([@sisou](https://github.com/sisou)): Gleam library for Nimiq JSON-RPC interaction
- [Albatross RPC Client TS](https://github.com/onmax/albatross-rpc-client-ts) ([Source](https://github.com/onmax/albatross-rpc-client-ts)) ([@onmax](https://github.com/onmax)): Fully typed RPC client for Nimiq in TypeScript
- [Nimiq RPC Client for TS](https://jsr.io/@blouflash/nimiq-rpc) ([Source](https://jsr.io/@blouflash/nimiq-rpc)) ([@blouflash](https://github.com/blouflash)): JSON-RPC client for Nimiq blockchain
- [Nimiq Account API Gleam](https://github.com/sisou/nimiq_account_api_gleam) ([Source](https://github.com/sisou/nimiq_account_api_gleam)) ([@sisou](https://github.com/sisou)): Basic Nimiq account API service for checking addresses and sending to fixed recipients

### UI

- [Nimiq Style Framework](https://nimiq.github.io/nimiq-style) ([@nimiq](https://github.com/nimiq)): Official CSS framework with Nimiq colors and fonts
- [Nimiq CSS](https://github.com/onmax/nimiq-ui/tree/main/packages/nimiq-css) ([Source](https://github.com/onmax/nimiq-ui/tree/main/packages/nimiq-css)) ([@onmax](https://github.com/onmax)): Modern CSS library for Nimiq styling with UnoCSS/Tailwind presets
- [Nimiq Icons](https://www.nimiq.com/developers/build/ui/design/icons) ([Source](https://github.com/onmax/nimiq-ui/tree/main/packages/nimiq-icons)) ([@onmax](https://github.com/onmax)): Icon set for Nimiq, ready for any framework
- [Nimiq Identicons](https://github.com/nimiq/identicons) ([Source](https://github.com/nimiq/identicons)) ([@nimiq](https://github.com/nimiq)): JS library for generating identicons from Nimiq addresses
- [Identicons ESM](https://onmax.github.io/nimiq-identicons) ([Source](https://github.com/onmax/nimiq-identicons)) ([@onmax](https://github.com/onmax)): Fork of Nimiq Identicons with ESM and TS support

### Utils

- [Nimiq Utils](https://github.com/nimiq/nimiq-utils) ([Source](https://github.com/nimiq/nimiq-utils)) ([@nimiq](https://github.com/nimiq)): Collection of JS utilities for Nimiq
- [Nimiq Nuxt Module](https://github.com/blouflashdb/nimiq-nuxt-module) ([Source](https://github.com/blouflashdb/nimiq-nuxt-module)) ([@blouflashdb](https://github.com/blouflashdb)): Nuxt 3 module for integrating a Nimiq client in Vue apps

### Validator

- [Validators Dashboard & API](https://validators-api-mainnet.nuxt.dev) ([Source](https://github.com/nimiq/validators-api)) ([@nimiq](https://github.com/nimiq)): Dashboard and API for monitoring validators
- [Telegram Bot for Staking Notifications](https://github.com/Albermonte/validator-election-bot) ([Source](https://github.com/Albermonte/validator-election-bot)) ([@albermonte](https://github.com/albermonte)): Sends alerts about validator elections on Telegram
- [Auto Restake Bot](https://github.com/subimpact/nimiq-restake-bot) ([Source](https://github.com/subimpact/nimiq-restake-bot)) ([@subimpact](https://github.com/subimpact)): Auto-compounder for Nimiq validators: restakes rewards to stakers proportionally, guards funds with a fail-closed sentinel, and ships the node watchdog. Production code powering the ImpactZero 0% fee pool.

### Node

- [arpl](https://github.com/sisou/arpl) ([Source](https://github.com/sisou/arpl)) ([@sisou](https://github.com/sisou)): CLI tool for remote management of Nimiq nodes
- [Postgres Chain Mirror](https://github.com/sisou/bun-drizzle-chain-mirror) ([Source](https://github.com/sisou/bun-drizzle-chain-mirror)) ([@sisou](https://github.com/sisou)): Mirrors Nimiq blockchain data into a PostgreSQL database
- [Lightweight History Node](https://github.com/Albermonte/core-rs-albatross-slim) ([Source](https://github.com/Albermonte/core-rs-albatross-slim)) ([@Albermonte](https://github.com/Albermonte)): Stripped-down read-only history node exposing 11 RPC methods for querying accounts, transactions, and blocks

### Infrastructure

- [Nimiq Albatross Node in Docker](https://hub.docker.com/r/maestroi/nimiq-albatross) ([@maestroi](https://github.com/maestroi)): Docker image for running a Nimiq full/validator node

<!-- /automd -->


---

> [!NOTE]
> If you are interested in starting your journey building in the Nimiq Ecosystem, you can start by checking the [Nimiq Developer Center](https://nimiq.com/developers/). Enjoy building on Nimiq!


<!-- automd:file src="./src/apps.md" -->

## Apps

### Wallets

- [Nimiq Pay App](https://nimiq.com/nimiq-pay) ([@nimiq](https://github.com/nimiq)): The Nimiq Wallet has it all. Super easy usability. Own the keys. Connect directly to the blockchain. Buy and sell and much more. Supports Bitcoin and NIM Decentralized
- [Nimiq Wallet](https://wallet.nimiq.com) ([@nimiq](https://github.com/nimiq)): The Nimiq Wallet has it all. Super easy usability. Own the keys. Connect directly to the blockchain. Buy, sell, and much more. Available without sign-up. Decentralized
- [Multisig Wallet](https://multisig.nimiq.com) ([@nimiq](https://github.com/nimiq)): Share wallets with family, friends, and business partners

### Infrastructure

- [NIM Donations](https://www.nimiq.com/accept-donations) ([@nimiq](https://github.com/nimiq)): Easily receive donations by creating a personalized button or QR code.

### E-commerce

- [Cryptopayment.link](https://cryptopayment.link) ([@nimiq](https://github.com/nimiq)): Get paid in crypto! Charge your customers with Nimiq, Bitcoin or Ethereum. Create a custom link and QR code in seconds.
- [Nimiq Shop](https://shop.nimiq.com) ([@nimiq](https://github.com/nimiq)): Use your NIM to get Nimiq Swag. Experience the swift Nimiq Checkout.
- [Nimiq Game Store](https://nimiq-game-store.paulgertz.com) ([@paulghz](https://github.com/paulghz)): Buy PC games with NIM and experience the Nimiq Checkout.

### Games

- [Nimtris](https://nimtris.com) ([@Eligioo](https://github.com/Eligioo)): Nimtris is a fun way to introduce people to Nimiq and cryptocurrencies. Set up an account and start earning some NIM by playing a Tetris-like game.
- [Nimiq Sunset Cyberspace](https://play.google.com/store/apps/details?id=com.nimiqsunsetcyberspace) ([@albermonte](https://github.com/albermonte)): Score points, beat your own records and earn as many NIM as you can!
- [NimWorld](https://world.nimpowered.com) ([@paulghz](https://github.com/paulghz)): A pixel war / million dollar page on a world map powered by Nimiq blockchain
- [Pixels](https://pixels.nimpowered.com) ([@paulghz](https://github.com/paulghz)): A 2048 x 1024 drawing canvas where you can draw pixels with NIM. Draw up to 8 pixels per transaction starting from 0.1 NIM.
- [Nimiq 2048](https://nimiq2048.com/) ([@maestroi](https://github.com/maestroi)): A Nimiq-themed version of the popular 2048 game.
- [Nimiq DOOM](https://maestroi.github.io/nimiq-doom/) ([@maestroi](https://github.com/maestroi)): Experimental proof-of-concept showcasing creative blockchain use cases through a retro DOOM game demo. Explores on-chain and hybrid data storage possibilities.
- [Nimiq Space](https://nimiq.space) ([@harlski](https://github.com/harlski)): Social-first multiplayer sandbox, build, create, earn.

### Insights

- [Crypto Map](https://map.nimiq.com) ([@nimiq](https://github.com/nimiq)): Discover the best places to buy with crypto. Find crypto-friendly locations worldwide in our map. Start spending your crypto today!
- [Staking Calculator](https://www.nimiq.com/staking-calculator) ([@nimiq](https://github.com/nimiq)): Empowered by Albatross, Nimiq's unique Proof-of-Stake algorithm, even small amounts of NIM can generate rewards. Plan ahead for staking and calculate your potential rewards with the Nimiq Staking Calculator.
- [Nimiq FM](https://nimiq.fm) ([@nimiq](https://github.com/nimiq)): The soundtrack of the Nimiq blockchain. Real-time music generated from validator addresses as blocks are produced.
- [ChainTracer](https://chaintracer.app/) ([@nimiq](https://github.com/nimiq)): Explore blocks and transactions, trace NIM between addresses, and verify staking pool payouts.
- [Nim Stalker](https://nimstalker.com) ([@Albermonte](https://github.com/Albermonte)): A blockchain transaction graph visualizer. Search any address and discover the web of transactions.

### Promotion

- [Nimiq Gift Cards](https://www.nimiq.com/cards) ([@nimiq](https://github.com/nimiq)): Treat your friends and family to the future of money! Find different gift card themes for different Holidays! Gift NIM today!

### Bots

- [Twini](https://github.com/Eligioo/twinibot-telegram) ([@Eligioo](https://github.com/Eligioo)): Frictionless donations with NIM for Twitch.tv
- [Nimiq Tip Bot](https://t.me/NimiqTipBot) ([@albermonte](https://github.com/albermonte)): A Tip Bot to Tip Humans, using the Nimiq tech

<!-- /automd -->

<!-- automd:file src="./src/mini-apps.md" -->

## Mini Apps

### Nimiq

#### Games

- [Darkfall](https://darkfall.subimpact.net) ([@subimpact](https://github.com/subimpact)): Pixel action RPG: 3 classes, 8 deep dungeons and an endless abyss, random loot, a player-run NIM marketplace, daily trials and a weekly race.
- [Lemur Blocks](https://lemurblocks.heylogram.com) ([@jakalijey](https://github.com/jakalijey)): A pixel lemur climbs from the forest through the ages and eight planets to the top of the world. Mine ore, craft armor, climb the leaderboard and buy looks or extra ore with NIM.
- [NimJump](https://nimjump.zetashare.com) ([Source](https://github.com/nimjump/game)) ([@emrealt34](https://github.com/emrealt34)): Earn Nimiq jump, dodge, and climb as high as you can with tap or gyro-tilt controls.
- [Nimtris](https://nimtris.com) ([Source](https://github.com/eligioo/nimtris)) ([@Eligioo](https://github.com/Eligioo)): Block puzzle game that rewards your high scores with NIM while playing
- [PlayNimiq](https://playnimiq.com/) ([@maestroi](https://github.com/maestroi)): Play skill-based games, compete on global leaderboards, and earn real NIM rewards. Connect your Nimiq wallet and prove your skills.

#### Social

- [Cinima](https://cinima.app) ([Source](https://github.com/Harlski/cinima)) ([@Harlski](https://github.com/Harlski)): Social taste discovery for movies and TV. Favorite titles you love, Recommend the ones that stand out, and find what to watch through taste overlap.
- [Knock](https://knockchat.org) ([Source](https://github.com/kaichaosun/knock-chat)) ([@kaichaosun](https://github.com/kaichaosun)): Chat on Nimiq. For friends, family and community - not for spam.
- [Nimiq Space](https://nimiq.space) ([Source](https://github.com/harlski/nspace)) ([@harlski](https://github.com/harlski)): Social-first multiplayer sandbox, build, create, earn.

#### Earning

- [CediNest](https://cedinest.vercel.app) ([Source](https://github.com/rofyray/cedinest)) ([@rofyray](https://github.com/rofyray)): Save USDT in Aave on Polygon and see every balance, goal and gain in Ghana cedis. Stamp a saving whenever you can, pay a tiny NIM fee, and watch your monthly stamp card fill up.
- [Get ransom](https://get-ransom.vercel.app) ([Source](https://github.com/Jr-kenny/get-ransom)) ([@Jr-kenny](https://github.com/Jr-kenny)): Get Ransom puts NIM bounties on GitHub issues. Import an issue, sign a promise for the pot, claim with a PR. On merge, the creator pays you from Nimiq Pay. No platform escrow.
- [Kittora](https://kittora.xyz) ([Source](https://github.com/Stella112/kittora)) ([@Stella112](https://github.com/Stella112)): Save in USDT that earns and run esusu/ajo savings groups: shares, loans with guarantors, a social fund and Share-Out, with no gas fees
- [Kuza](https://kuza.swiftbotlab.workers.dev/) ([Source](https://github.com/swiftbotlabs/kuza)) ([@swiftbotlabs](https://github.com/swiftbotlabs)): Savings goals that grow in your own NIM stake. Set a goal, stake toward it with a validator, and let friends chip in with a link. Kuza never holds your NIM.

#### Marketplaces

- ⭐ [SwapSpace](https://swapspace.nimpay.app/) ([@nimiq](https://github.com/nimiq)): Swap NIM and USDT with almost any coin, comparing offers from SwapSpace's exchange partners, right in Nimiq Pay

#### Productivity

- [NimBill](https://nimbill.mblob.me) ([Source](https://github.com/Emmanuelmelvin/nimbill)) ([@Emmanuelmelvin](https://github.com/Emmanuelmelvin)): Invoice clients in your own currency and get paid in NIM or USDT, wallet to wallet. Share one link or QR code; every payment is verified on-chain before it is marked paid.
- [NimBooks](https://nimbooks.subimpact.net) ([Source](https://github.com/subimpact/nimbooks)) ([@subimpact](https://github.com/subimpact)): The books for your Nimiq wallet: balances, history, statements, payment requests, and signed proof-of-payment receipts.
- [PACT](https://pact-nimiq.vercel.app) ([Source](https://github.com/khaleed0019/pact)) ([@khaleed0019](https://github.com/khaleed0019)): Turn a spoken deal into terms both sides sign with their Nimiq wallet, then track delivery and pay straight from the agreement.

#### Creator tools

- [Hive](https://hive.heylogram.com) ([Source](https://github.com/jakalijey/pigeon/tree/main/hive)) ([@jakalijey](https://github.com/jakalijey)): Every name registered on Pigeon gets a cell: publish your site or app, sign its settings with your wallet, see who visits and take NIM tips straight to your wallet.

#### Education

- [PROOF](https://proof.nimagent.online) ([Source](https://github.com/LegendaryTunzeverywhere/PROOF)) ([@LegendaryTunzeverywhere](https://github.com/LegendaryTunzeverywhere)): PROOF is a skill verification marketplace, built as a Nimiq mini app. Traditional platforms certify that you watched something. It verifies that you can do a skill and turns it into verifiable income.

#### Shopping & deals

- [NimShop](https://shop.nimiqbase.com) ([Source](https://github.com/emrealt34/nimiqshop)) ([@emrealt34](https://github.com/emrealt34)): Gift cards, eSIMs and mobile top-ups. Pay inside Nimiq Pay with NIM or USDT.
- [NimStamp](https://nimstamp.vercel.app) ([Source](https://github.com/big14way/nimstamp)) ([@big14way](https://github.com/big14way)): Self-serve loyalty stamp cards for any business. Customers earn a stamp automatically when they pay in NIM; rewards are redeemed with a wallet signature.

#### On-chain services

- [AbaPay](https://nim.abapays.com) ([Source](https://github.com/investorphem/AbaPay)) ([@investorphem](https://github.com/investorphem)): Pay bills with NIM: Nigerian airtime, data, electricity, cable TV, exam PINs and bank transfers, plus phone top-ups in 140+ countries.
- [Ferry](https://ferry-beta.vercel.app) ([Source](https://github.com/Manuel-dev01/ferry)) ([@Manuel-dev01](https://github.com/Manuel-dev01)): Cash out NIM or USDT to banks, mobile money and airtime in 13 countries. Compare offers, approve once, and see the receipt when it lands.
- [NimPoint](https://nimpoint.vercel.app) ([Source](https://github.com/opeblow/NIMPOINT)) ([@opeblow](https://github.com/opeblow)): Every POS stand, a NIM cash point. Cash out NIM to any Nigerian bank or as cash from a local agent, and top up the same way. Verified on-chain.
- [Pigeon](https://pigeon.heylogram.com) ([Source](https://github.com/jakalijey/pigeon)) ([@jakalijey](https://github.com/jakalijey)): Pay anyone on Nimiq by name. Send, request and split NIM with .nim names; every person shows with their Identicon and fake links are blocked.
- [Ponte](https://tryponte.xyz) ([Source](https://github.com/mrnetwork0001/Ponte)) ([@mrnetwork0001](https://github.com/mrnetwork0001)): Swap, spend and cash out NIM inside Nimiq Pay: Nigerian bills, airtime and data, European eSIMs, gasless NIM ⇄ USDT swaps, QR payments and P2P cash-out. For Nigeria, Europe and in between.
- [Rewind](https://rewind-rho.vercel.app) ([Source](https://github.com/Harshyadav442277/rewind)) ([@Harshyadav442277](https://github.com/Harshyadav442277)): Refunds for NIM payments. The buyer signs a one-time request in Nimiq Pay, and the payment and refund are both verified on chain. Try it with a 0.01 NIM demo.
- [Thence](https://paywiththence.cv) ([Source](https://github.com/kaelah971/thence)) ([@kaelah971](https://github.com/kaelah971)): Recipient-first cross-chain payments: pay with NIM in Nimiq Pay and your recipient receives USDC on a supported blockchain such as Polygon.

### EVM

#### Earning

- [Aave](https://app.aave.com) ([Source](https://github.com/aave/aave-v4)): Decentralized lending and borrowing protocol for earning interest on deposits
- [Polymarket](https://polymarket.com): Prediction market platform for trading on real-world event outcomes

#### Marketplaces

- [1inch](https://1inch.com/): DEX aggregator that finds the best swap rates across multiple decentralized exchanges
- [OpenSea](https://opensea.io): The largest NFT marketplace for buying, selling, and discovering digital assets
- [Uniswap](https://app.uniswap.org) ([Source](https://github.com/Uniswap/v4-core)): Leading decentralized exchange for swapping ERC-20 tokens

#### Productivity

- ⭐ [EVM Mini Wallet](https://evm-mini-wallet.vercel.app) ([Source](https://github.com/Albermonte/evm-mini-wallet)) ([@Albermonte](https://github.com/Albermonte)): Lightweight, mobile-first wallet for sending and receiving tokens across EVM chains
- [DappRadar](https://dappradar.com): Platform for discovering and tracking decentralized applications across multiple blockchains

#### On-chain services

- [Jumpa](https://usejumpa.com/nimiq) ([Source](https://github.com/official-jumpa/jumpa-web-app)) ([@martinvibes](https://github.com/martinvibes)): Cash out USDT to any Nigerian bank, top up USDT with Naira, and buy airtime and data, or just ask the chat. Gasless, no sign-up, right in Nimiq Pay.

<!-- /automd -->

<!-- automd:file src="./src/exchanges.md" -->

## Exchanges

Where you can buy, sell, or trade Nimiq:

- [AscendEX](https://ascendex.com/en)
- [Changehero](https://changehero.io/)
- [Changelly](https://changelly.com/)
- [CoinEx](https://www.coinex.com/en)
- [Coinpay](https://coinpay.cr/)
- [Coinspot](https://www.coinspot.com.au/)
- [CoinSwitch](https://coinswitch.co/)
- [EIDEX](https://eidex.io/screener): Non-custodial route screener that compares live NIM quotes from swap providers and ranks them by output amount
- [Gate.io](https://gate.io/)
- [HitBTC](https://hitbtc.com/)
- [Kriptomat](https://kriptomat.io/)
- [Kucoin](https://www.kucoin.com/trade)
- [SimpleSwap](https://simpleswap.io/)
- [StealthEX](https://stealthex.io/)
- [Swapspace](https://swapspace.co/)
- [Swapzone](https://swapzone.io/)

<!-- /automd -->

<!-- automd:file src="./src/explorers.md" -->

## Explorers

### Mainnet

- [Nimiq.watch](https://nimiq.watch) ([@sisou](https://github.com/sisou))
- [RE:NIM Explorer](https://nim.re/explorer) ([@nim-re](https://github.com/nim-re))
- [NimiqHub](https://www.nimiqhub.com) ([@DovAzencot](https://github.com/DovAzencot))
- [NimiqScan](https://nimiqscan.com) ([@mrmaestroi](https://github.com/mrmaestroi))
- [Nimiq.cafe](https://nimiq.cafe/explorer) ([@miao-yu](https://github.com/miao-yu))

### Testnet

- [Nimiq.watch Testnet](https://test.nimiq.watch) ([@sisou](https://github.com/sisou))
- [NimiqHub Testnet](https://testnet.nimiqhub.com) ([@DovAzencot](https://github.com/DovAzencot))

<!-- /automd -->

<!-- automd:file src="./src/rpc-servers.md" -->

## Open RPC Servers

> [!WARNING]
> These are public RPC servers that may not be suitable for production applications. They may log your data and have no uptime guarantees. Use at your own risk.

### Mainnet

- **[Nimiq Watch Mainnet](https://rpc.nimiqwatch.com)** ([@sisou](https://github.com/sisou))
  Public RPC server. No uptime guarantees.

### Testnet

- **[Nimiq Watch Testnet](https://rpc.testnet.nimiqwatch.com/)** ([@sisou](https://github.com/sisou))
  Public RPC server. No uptime guarantees.

<!-- /automd -->

## API Access

This repository can be used as a data source API. See the **[API Documentation](./API.md)** for endpoints, usage guidelines, and integration examples.

> [!WARNING]
> To report a malicious app, scam, phishing site, offensive content, or other policy-violating listing in this repository, [open an abuse report](https://github.com/nimiq/awesome/issues/new?template=report-abuse.yml).
