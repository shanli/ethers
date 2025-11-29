import { ethers } from "ethers";
import config  from "../keyConfig.js";

// 1. 创建HD钱包
console.log("\n1. 创建HD钱包")
// 通过助记词生成HD钱包
const mnemonic = `air organ twist rule prison symptom jazz cheap rather dizzy verb glare jeans orbit weapon universe require tired sing casino business anxiety seminar hunt`
const hdNode = ethers.HDNodeWallet.fromPhrase(mnemonic)
console.log(hdNode);

// 2. 获得20个钱包的地址
console.log("\n2. 通过HD钱包派生20个钱包")
const numWallet = 20
// 派生路径：m / purpose' / coin_type' / account' / change / address_index
// 我们只需要切换最后一位address_index，就可以从hdNode派生出新钱包
// let basePath = "m/44'/60'/0'/0";
let basePath = "44'/60'/0'/0";
let addresses = [];
for (let i = 0; i < numWallet; i++) {
    let hdNodeNew = hdNode.derivePath(basePath + "/" + i);
    let walletNew = new ethers.Wallet(hdNodeNew.privateKey);
    addresses.push(walletNew.address);
}
console.log(addresses)
const amounts = Array(20).fill(ethers.parseEther("0.0001"))
console.log(`发送数额：${amounts}`)


// 利用Alchemy的rpc节点连接以太坊网络
// 准备 alchemy API 可以参考https://github.com/AmazingAng/WTFSolidity/blob/main/Topics/Tools/TOOL04_Alchemy/readme.md 
const ALCHEMY_SEPOLIA_URL = `https://eth-sepolia.g.alchemy.com/v2/${config.ALCHEMY_ID || ''}`;
const provider = new ethers.JsonRpcProvider(ALCHEMY_SEPOLIA_URL);

const privateKey = '0x21ac72b6ce19661adf31ef0d2bf8c3fcad003deee3dc1a1a64f5fa3d6b049c06'
const wallet = new ethers.Wallet(privateKey, provider)

// Airdrop的ABI
const abiAirdrop = [
    "function multiTransferToken(address,address[],uint256[]) external",
    "function multiTransferETH(address[],uint256[]) public payable",
];
// Airdrop合约地址（sepolia测试网）
const addressAirdrop = '0xF0D18322469563F4919e17E47508AbE5e6fdFa66' // Airdrop Contract
// 声明Airdrop合约
const contractAirdrop = new ethers.Contract(addressAirdrop, abiAirdrop, wallet)

// 5. 声明WETH合约
// WETH的ABI
const abiWETH = [
    "function balanceOf(address) public view returns(uint)",
    "function transfer(address, uint) public returns (bool)",
    "function approve(address, uint256) public returns (bool)"
];
// WETH合约地址（Goerli测试网）
const addressWETH = '0xB4FBF271143F4FBf7B91A5ded31805e42b2208d6' // WETH Contract
// 声明WETH合约
const contractWETH = new ethers.Contract(addressWETH, abiWETH, wallet)



const main = async () => {

    // 6. 读取一个地址的ETH和WETH余额
    console.log("\n3. 读取一个地址的ETH和WETH余额")
    //读取WETH余额
    const balanceWETH = await contractWETH.balanceOf(addresses[10])
    console.log(`WETH持仓: ${ethers.formatEther(balanceWETH)}\n`)
    //读取ETH余额
    const balanceETH = await provider.getBalance(addresses[10])
    console.log(`ETH持仓: ${ethers.formatEther(balanceETH)}\n`)

    const myETH = await provider.getBalance(wallet)
    const myToken = await contractWETH.balanceOf(wallet.getAddress())
    // 如果钱包ETH足够和WETH足够
    // if(ethers.formatEther(myETH) > 0.002 && ethers.formatEther(myToken) >= 0.002){

    //     // 7. 调用multiTransferETH()函数，给每个钱包转 0.0001 ETH
    //     console.log("\n4. 调用multiTransferETH()函数，给每个钱包转 0.0001 ETH")
    //     // 发起交易
    //     const tx = await contractAirdrop.multiTransferETH(addresses, amounts, {value: ethers.parseEther("0.002")})
    //     // 等待交易上链
    //     await tx.wait()
    //     // console.log(`交易详情：`)
    //     // console.log(tx)
    //     const balanceETH2 = await provider.getBalance(addresses[10])
    //     console.log(`发送后该钱包ETH持仓: ${ethers.formatEther(balanceETH2)}\n`)
        
    //     // 8. 调用multiTransferToken()函数，给每个钱包转 0.0001 WETH
    //     console.log("\n5. 调用multiTransferToken()函数，给每个钱包转 0.0001 WETH")
    //     // 先approve WETH给Airdrop合约
    //     const txApprove = await contractWETH.approve(addressAirdrop, ethers.parseEther("1"))
    //     await txApprove.wait()
    //     // 发起交易
    //     const tx2 = await contractAirdrop.multiTransferToken(addressWETH, addresses, amounts)
    //     // 等待交易上链
    //     await tx2.wait()
    //     // console.log(`交易详情：`)
    //     // console.log(tx2)
    //     // 读取WETH余额
    //     const balanceWETH2 = await contractWETH.balanceOf(addresses[10])
    //     console.log(`发送后该钱包WETH持仓: ${ethers.formatEther(balanceWETH2)}\n`)

    // }else{
    //     // 如果ETH和WETH不足
    //     console.log("ETH不足，请使用自己的小号钱包测试，并兑换一些WETH")
    //     console.log("1. chainlink水龙头: https://faucets.chain.link/goerli")
    //     console.log("2. paradigm水龙头: https://faucet.paradigm.xyz/")
    // }
}

main()
