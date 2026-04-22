# My Solana Project

Simple Solana devnet wallet playground.

## Prerequisites

- Node.js 20+
- npm

## What it does

- Generates a new Solana keypair locally.
- Prints the public address so you can request devnet SOL from the faucet.
- Checks the balance for the generated wallet or for any address you pass in.

## Run it

```bash
npm install
npm start
```

To create a persistent wallet that saves to `wallet.json`:

```bash
npm run wallet
```

To check a funded address after using the faucet:

```bash
node create-wallet.mjs YOUR_FUNDED_ADDRESS
```

To refresh dependencies:

```bash
npm update
npm audit --omit=dev
```

## Faucet flow

1. Run `npm start` to generate a wallet address.
2. Copy the address from the terminal.
3. Go to https://faucet.solana.com/ and select Devnet.
4. Paste the address and request an airdrop.
5. Re-run the script with the funded address to confirm the balance.

For the persistent wallet script, run `npm run wallet` once to create and save the keypair. After funding it, run the same command again to load the same wallet and print the balance.

## Notes

- Devnet SOL has no monetary value.
- The generated keypair only exists in memory for this demo.
- `wallet.json` contains a private key and is ignored by git for safety.
- Generated run artifacts are ignored by git for a cleaner working tree.
