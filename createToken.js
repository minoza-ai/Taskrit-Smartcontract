import { Connection, Keypair, clusterApiUrl } from "@solana/web3.js";
import { Metaplex, keypairIdentity } from "@metaplex-foundation/js";
import fs from "fs";

const connection = new Connection(clusterApiUrl("devnet"));

const wallet = Keypair.fromSecretKey(
  Uint8Array.from(JSON.parse(fs.readFileSync("~/.config/solana/id.json")))
);

const metaplex = Metaplex.make(connection)
  .use(keypairIdentity(wallet));

const mintAddress = "YOUR_TOKEN_MINT_ADDRESS";

(async () => {
  const { nft } = await metaplex.nfts().create({
    uri: "https://yourdomain.com/token.json",
    name: "Taskrit Token",
    symbol: "TASK",
    sellerFeeBasisPoints: 0,
    isMutable: true,
    tokenStandard: 2 // Fungible
  });

  console.log("Metadata created:", nft);
})();
