import {
    address,
    createSolanaRpc,
    devnet,
    generateKeyPairSigner,
} from "@solana/kit";

const rpc = createSolanaRpc(devnet("https://api.devnet.solana.com"));
const wallet = await generateKeyPairSigner();
const fundedAddress = process.argv[2] ? address(process.argv[2]) : wallet.address;

console.log("Wallet address:", wallet.address);
console.log("\n--- Go to https://faucet.solana.com/ and airdrop SOL to this address ---");
console.log("--- Then run this script again with the same address to check the balance ---\n");

if (process.argv[2]) {
    console.log("Checking balance for:", fundedAddress);
}

const { value: balance } = await rpc.getBalance(fundedAddress).send();
const balanceInSol = Number(balance) / 1_000_000_000;

console.log(`Balance: ${balanceInSol} SOL`);