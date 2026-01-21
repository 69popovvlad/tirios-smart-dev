import { expect } from "chai";
import { network } from "hardhat";
import { ContractApi } from "../api/main/ContractApi.js";

const { ethers } = await network.connect();

describe("Contract (via API)", function () {
  async function deploy() {
    const [owner, other] = await ethers.getSigners();

    const Factory = await ethers.getContractFactory("Contract", owner);
    const contract = await Factory.deploy();
    await contract.waitForDeployment();

    const provider = ethers.provider;

    const apiWithSigner = new ContractApi(contract.target as string, {
      provider,
      signer: owner,
    });

    const apiReadOnly = new ContractApi(contract.target as string, {
      provider,
    });

    return { contract, owner, other, apiWithSigner, apiReadOnly, provider };
  }

  describe("Creation", function () {
    it("should create a property", async function () {
      const { apiWithSigner, apiReadOnly } = await deploy();

      await expect(apiWithSigner.registerProperty(1n, 250_000n)).to.not.be
        .revert(ethers);

      const property = await apiReadOnly.getProperty(1n);
      expect(property.price).to.equal(250_000n);
      expect(property.active).to.equal(true);
    });

    it("should revert when creating an already existing property", async function () {
      const { apiWithSigner } = await deploy();

      await apiWithSigner.registerProperty(1n, 100n);

      await expect(apiWithSigner.registerProperty(1n, 200n)).to.be.revertedWith(
        "Already exists"
      );
    });
  });

  describe("Reads", function () {
    it("should revert when reading a non-existent property", async function () {
      const { apiReadOnly } = await deploy();

      await expect(apiReadOnly.getProperty(999n)).to.be.revertedWith("Not found");
    });
  });

  describe("Updates", function () {
    it("should update property active status", async function () {
      const { apiWithSigner, apiReadOnly } = await deploy();

      await apiWithSigner.registerProperty(2n, 500n);

      await expect(apiWithSigner.setPropertyActive(2n, false)).to.not.be
        .revert(ethers);

      const property = await apiReadOnly.getProperty(2n);
      expect(property.active).to.equal(false);
    });

    it("should revert when updating a non-existent property", async function () {
      const { apiWithSigner } = await deploy();

      await expect(
        apiWithSigner.setPropertyActive(123n, false)
      ).to.be.revertedWith("Not found");
    });
  });

  describe("Events history", function () {
    it("should collect event history for a property", async function () {
      const { apiWithSigner, provider, contract } = await deploy();

      const propertyId = 42n;

      const start = await provider.getBlockNumber();
      {
        await apiWithSigner.registerProperty(propertyId, 1000n);
        await apiWithSigner.setPropertyActive(propertyId, false);
        await apiWithSigner.setPropertyActive(propertyId, true);
      }
      const end = await provider.getBlockNumber();

      const registered = await contract.queryFilter(
        contract.filters.PropertyRegistered(),
        start,
        end
      );

      const changed = await contract.queryFilter(
        contract.filters.PropertyActiveChanged(),
        start,
        end
      );

      const events = [...registered, ...changed].filter(
        (e: any) => e.args?.propertyId === propertyId
      );

      expect(events.length).to.equal(3);
    });
  });
});
