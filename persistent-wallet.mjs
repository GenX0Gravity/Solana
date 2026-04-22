import {
    createKeyPairSignerFromBytes,
    createSignerFromKeyPair,
    createSolanaRpc,
    devnet,
    generateKeyPair,
} from "@solana/kit";
import { readFile, writeFile } from "node:fs/promises";

const WALLET_FILE = new URL("./wallet.json", import.meta.url);
const rpc = createSolanaRpc(devnet("https://api.devnet.solana.com"));

async function loadOrCreateWallet() {
    try {
        const data = JSON.parse(await readFile(WALLET_FILE, "utf-8"));
        const secretBytes = new Uint8Array(data.secretKey);
        const wallet = await createKeyPairSignerFromBytes(secretBytes, true);

        console.log("Loaded existing wallet:", wallet.address);
        return wallet;
    } catch {
        const keyPair = await generateKeyPair(true);
        const wallet = await createSignerFromKeyPair(keyPair);

        const publicKeyBytes = new Uint8Array(
            await crypto.subtle.exportKey("raw", keyPair.publicKey)
        );
        const pkcs8 = await crypto.subtle.exportKey("pkcs8", keyPair.privateKey);
        const privateKeyBytes = new Uint8Array(pkcs8).slice(-32);

        const keypairBytes = new Uint8Array(64);
        keypairBytes.set(privateKeyBytes, 0);
        keypairBytes.set(publicKeyBytes, 32);

        await writeFile(
            WALLET_FILE,
            JSON.stringify({ secretKey: Array.from(keypairBytes) }, null, 2)
        );

        console.log("Created new wallet:", wallet.address);
        console.log("Saved to wallet.json");
        return wallet;
    }
}

const wallet = await loadOrCreateWallet();
const { value: balance } = await rpc.getBalance(wallet.address).send();
const balanceInSol = Number(balance) / 1_000_000_000;

console.log(`\nAddress: ${wallet.address}`);
console.log(`Balance: ${balanceInSol} SOL`);

if (balanceInSol === 0) {
    console.log(
        "\nThis wallet has no SOL. Visit https://faucet.solana.com/ and airdrop some to:"
    );
    console.log(wallet.address);
}