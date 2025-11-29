import { ethers } from "ethers";
import config  from "../keyConfig.js";

// 利用Alchemy的rpc节点连接以太坊测试网络
// 准备 alchemy API 可以参考https://github.com/AmazingAng/WTFSolidity/blob/main/Topics/Tools/TOOL04_Alchemy/readme.md 
// const ALCHEMY_GOERLI_URL = `https://eth-mainnet.g.alchemy.com/v2/${config.ALCHEMY_ID || ''}`;
const ALCHEMY_SEPOLIA_URL = `https://eth-sepolia.g.alchemy.com/v2/${config.ALCHEMY_ID || ''}`;
const provider = new ethers.JsonRpcProvider(ALCHEMY_SEPOLIA_URL);

// 利用私钥和provider创建wallet对象
const privateKey = config.PK || '';
const wallet = new ethers.Wallet(privateKey, provider);


// WETH的ABI
const abiWETH = [
    "function balanceOf(address) public view returns(uint)",
    "function deposit() public payable",
    "function transfer(address, uint) public returns (bool)",
    "function withdraw(uint) public",
];
// WETH合约地址（sepolia测试网）
const addressWETH = '0xfFf9976782d46CC05630D1f6eBAb18b2324d6B14' // WETH Contract


// 声明可写合约
const contractWETH = new ethers.Contract(addressWETH, abiWETH, wallet)
// 也可以声明一个只读合约，再用connect(wallet)函数转换成可写合约。
// const contractWETH = new ethers.Contract(addressWETH, abiWETH, provider)
// contractWETH.connect(wallet)
const main = async () => {

    const address = await wallet.getAddress()
    // 1. 读取WETH合约的链上信息（WETH abi）
    console.log("\n1. 读取WETH余额")
    const balanceWETH = await contractWETH.balanceOf(address)
    const fBalance = ethers.formatEther(balanceWETH)
    console.log(`存款前WETH持仓: ${fBalance}\n`)
    //读取钱包内ETH余额
    const balanceETH = await provider.getBalance(wallet)
    // console.log('format:>', ethers.formatEther(balanceETH));
    // 如果钱包ETH足够
    if(fBalance > 0.0015){

        // 2. 调用deposit()函数，将0.001 ETH转为WETH
        console.log("\n2. 调用deposit()函数，存入0.001 ETH")
        // 发起交易
        const tx = await contractWETH.deposit({value: ethers.parseEther("0.001")})
        // 等待交易上链
        await tx.wait()
        console.log(`交易详情：`)
        console.log(tx)
        const balanceWETH_deposit = await contractWETH.balanceOf(address)
        console.log(`存款后WETH持仓: ${ethers.formatEther(balanceWETH_deposit)}\n`)

        // 3. 调用transfer()函数，将0.001 WETH转账给 vitalik
        console.log("\n3. 调用transfer()函数，给vitalik转账0.001 WETH")
        // 发起交易
        const tx2 = await contractWETH.transfer("vitalik.eth", ethers.parseEther("0.00001"))
        // 等待交易上链
        await tx2.wait()
        const balanceWETH_transfer = await contractWETH.balanceOf(address)
        console.log(`转账后WETH持仓: ${ethers.formatEther(balanceWETH_transfer)}\n`)

    }else{
        // 如果ETH不足
        console.log("1. chainlink水龙头: https://faucets.chain.link/goerli")
        console.log("2. paradigm水龙头: https://faucet.paradigm.xyz/")
    }
}

main()
// const address = await wallet.getAddress()
// // 读取WETH合约的链上信息（WETH abi）
// console.log("\n1. 读取WETH余额")
// const balanceWETH = await contractWETH.balanceOf(address)
// console.log(`存款前WETH持仓: ${ethers.formatEther(balanceWETH)}\n`)



// console.log("\n2. 调用desposit()函数，存入0.001 ETH")
// // 发起交易
// const tx = await contractWETH.deposit({value: ethers.parseEther("0.001")})
// // 等待交易上链
// await tx.wait()
// console.log(`交易详情：`)
// console.log(tx)
// const balanceWETH_deposit = await contractWETH.balanceOf(address)
// console.log(`存款后WETH持仓: ${ethers.formatEther(balanceWETH_deposit)}\n`)

