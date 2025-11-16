import Web3 from "web3";

const getWeb3 = () =>
  new Promise((resolve, reject) => {
    // Wait for loading completion to avoid race conditions with web3 injection timing.
    window.addEventListener("load", async () => {
      try {
        // Force use of local ganache provider for demo
        const provider = new Web3.providers.HttpProvider("http://127.0.0.1:8545");
        const web3 = new Web3(provider);
        console.log("Using Local ganache web3 provider for demo.");
        resolve(web3);
      } catch (error) {
        console.error("Error connecting to local blockchain:", error);
        reject(error);
      }
    });
  });

export default getWeb3;
