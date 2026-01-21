// Full ABI for Contract
export const CONTRACT_ABI = [
  // --- Write methods ---
  { type: "function", name: "registerProperty", stateMutability: "nonpayable", inputs: [ { name: "propertyId", type: "uint256" }, { name: "price", type: "uint256" } ], outputs: [] },
  { type: "function", name: "setPropertyActive", stateMutability: "nonpayable", inputs: [ { name: "propertyId", type: "uint256" }, { name: "active", type: "bool" } ], outputs: [] },

  // --- Read methods ---
  { type: "function", name: "getProperty", stateMutability: "view", inputs: [ { name: "propertyId", type: "uint256" } ], outputs: [ { name: "price", type: "uint256" }, { name: "active", type: "bool" } ] },

  // --- Events ---
  { type: "event", name: "PropertyRegistered", anonymous: false, inputs: [ { name: "propertyId", type: "uint256", indexed: true }, { name: "price", type: "uint256", indexed: false } ] },
  { type: "event", name: "PropertyActiveChanged", anonymous: false, inputs: [ { name: "propertyId", type: "uint256", indexed: true }, { name: "active", type: "bool", indexed: false } ] }
];
