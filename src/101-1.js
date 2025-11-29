import { ethers } from "ethers";
import config  from "../keyConfig.js";
// const provider = ethers.getDefaultProvider();
const ALCHEMY_MAINNET_URL = `https://eth-mainnet.g.alchemy.com/v2/${config.ALCHEMY_ID || ''}`;
const provider = new ethers.JsonRpcProvider(ALCHEMY_MAINNET_URL)
const main = async () => {
    const balance = await provider.getBalance(`vitalik.eth`);
    console.log(`ETH Balance of vitalik: ${ethers.formatEther(balance)} ETH`);
}
main()
