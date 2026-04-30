
// NOTE: Replace with real ethers.js + Pharos RPC

let provider;
let signer;

async function connect() {
    if (window.ethereum) {
        await window.ethereum.request({ method: "eth_requestAccounts" });
        provider = new ethers.providers.Web3Provider(window.ethereum);
        signer = provider.getSigner();
        alert("Wallet connected");
    } else {
        alert("Install MetaMask");
    }
}

async function createGame() {
    alert("Would call smart contract: createGame()");
}

async function joinGame() {
    alert("Would call smart contract: joinGame()");
}
