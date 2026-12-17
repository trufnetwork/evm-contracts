// Public entry point of the published package: attestation helpers only.
// The Chainlink Functions tooling in ./lib is repository-internal (used by
// Hardhat tasks and tests) and is deliberately not exported, so installing
// the package does not pull in its native-code dependencies.
export * from "./attestation";
