// ignition/modules/DeployPrizeClaim.ts
import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";
import DeployPointing from "./DeployPointing";

const DeployPrizeClaim = buildModule("PrizeClaimModule", (m) => {
  const { pointingContract } = m.useModule(DeployPointing);

  const prizeAmount = 100000000000000000n; // 0.1 ether in wei, as bigint

  const prizeClaimContract = m.contract("PrizeClaimContract", [
    pointingContract,
    prizeAmount,
  ]);

  return { prizeClaimContract };
});

export default DeployPrizeClaim;
