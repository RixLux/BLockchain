const express = require('express');
const app = express();
const Blockchain = require('./blockchain');
const bitcoin = new Blockchain();

app.use(express.json());

app.get('/blockchain', (req, res) => {
    res.send(bitcoin);
});

app.post('/transaction', (req, res) => {
    // Menggunakan metode makeNewTransaction yang telah didefinisikan
    const blockIndex = bitcoin.makeNewTransaction(
        req.body.amount,
        req.body.sender,
        req.body.recipient
    );
    res.json({ message: `Transaction is added to block with index: ${blockIndex}` });
});

app.get('/mine', (req, res) => {
    const lastBlock = bitcoin.getLatestBlock();
    const prevBlockHash = lastBlock.hash;
    const currentBlockData = {
        transactions: bitcoin.pendingTransactions,
        index: lastBlock.index + 1
    };
    const nonce = bitcoin.proofOfWork(prevBlockHash, currentBlockData);
    const blockHash = bitcoin.hashBlock(prevBlockHash, currentBlockData, nonce);

    // Reward untuk miner (simulasi)
    bitcoin.makeNewTransaction(1, '00000', 'miner-address');

    const newBlock = bitcoin.createNewBlock(nonce, prevBlockHash, blockHash);

    res.json({
        message: "Mining new Block successfully!",
        newBlock: newBlock
    });
});

app.listen(3000, () => console.log('Server listening on port 3000...'));
