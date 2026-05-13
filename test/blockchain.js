const Blockchain = require('../src/blockchain');

const bitcoin = new Blockchain();

// 1. Tambahkan transaksi pending
bitcoin.makeNewTransaction(100, 'ALICE', 'BOB');

// 2. Simulasi Mining
console.log('>>> Mining block 2...');
const lastBlock = bitcoin.getLatestBlock();
const prevBlockHash = lastBlock.hash;
const currentBlockData = {
  transactions: bitcoin.pendingTransactions,
  index: lastBlock.index + 1
};

const nonce = bitcoin.proofOfWork(prevBlockHash, currentBlockData);
const blockHash = bitcoin.hashBlock(prevBlockHash, currentBlockData, nonce);

bitcoin.createNewBlock(nonce, prevBlockHash, blockHash);

console.log('>>> Current Blockchain Data:');
console.log(JSON.stringify(bitcoin, null, 4));
