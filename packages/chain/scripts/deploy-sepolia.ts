import "dotenv/config";
import { network } from "hardhat";

const { ethers } = await network.connect();

async function main() {
    const [deployer] = await ethers.getSigners();
    const net = await ethers.provider.getNetwork();

    console.log(`\nDeployer: ${deployer.address}`);
    console.log(`Network:  ${net.name} (${net.chainId})\n`);

    const Factory = await ethers.getContractFactory("Contract", deployer);
    const contract = await Factory.deploy();
    await contract.waitForDeployment();

    const address = contract.target as string;
    const tx = contract.deploymentTransaction();

    console.log(`✅ Contract deployed: ${address}`);
    console.log(`🧾 Tx: ${tx?.hash ?? "n/a"}`);

    const envBlock = `
# ===== Sepolia deployment (${net.name}, chainId ${net.chainId}) =====
CONTRACT_ADDRESS=${address}
`.trim();

    console.log("\nCopy-paste for your .env:\n");
    console.log(envBlock);

    const fs = await import("node:fs");
    fs.writeFileSync(".env.sepolia.auto", envBlock + "\n");
    console.log("\n📝 Saved to .env.sepolia.auto\n");
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
});
