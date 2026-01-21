// This setup uses Hardhat Ignition to manage smart contract deployments.
// Learn more about it at https://v2.hardhat.org/ignition

import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const ContractModule = buildModule("ContractModule", (m) => {
  const contract = m.contract("Contract");

  return { contract };
});

export default ContractModule;
