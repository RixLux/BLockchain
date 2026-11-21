const express = require('express');
const app = express();
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const nodeAddr = uuidv4().split('-').join('');
const reqPromise = require('request-promise');
const Blockchain = require('./blockchain');
const bitcoin = new Blockchain();

app.use(cors());
app.use(express.json());

// 1. Get seluruh data blockchain
app.get('/blockchain', (req, res) => {
    res.send(bitcoin);
});

// 2. Tambah transaksi lokal (tanpa broadcast)
app.post('/transaction', (req, res) => {
    /*  #swagger.summary = 'Add a local transaction'
        #swagger.parameters['obj'] = {
            in: 'body',
            description: 'Transaction details',
            schema: {
                amount: 10,
                sender: 'ADDRESS_SENDER',
                recipient: 'ADDRESS_RECIPIENT'
            }
    } */
    const transaction = req.body;
    const blockIndex = bitcoin.addTransactionToPendingTransactions(transaction);
    res.json({ message: `Transaction will be added to block with index: ${blockIndex}` });
});

// 3. Tambah transaksi dan sebarkan ke jaringan (Broadcast)
app.post('/transaction/broadcast', (req, res) => {
    /*  #swagger.summary = 'Broadcast a new transaction'
        #swagger.parameters['obj'] = {
            in: 'body',
            description: 'Transaction details to be broadcasted',
            schema: {
                amount: 50,
                sender: 'SENDER_WALLET_ADDR',
                recipient: 'RECIPIENT_WALLET_ADDR'
            }
    } */
    const transaction = bitcoin.makeNewTransaction(
        req.body.amount,
        req.body.sender,
        req.body.recipient
    );
    bitcoin.addTransactionToPendingTransactions(transaction);

    const requests = [];
    bitcoin.networkNodes.forEach(networkNode => {
        const requestOptions = {
            uri: networkNode + '/transaction',
            method: 'POST',
            body: transaction,
            json: true
        };
        requests.push(reqPromise(requestOptions));
    });

    Promise.all(requests)
        .then(data => {
            res.json({ message: 'Creating and broadcasting Transaction successfully!' });
        });
});

// 4. Mining Blok Baru & Broadcast
app.get('/mine', (req, res) => {
    const lastBlock = bitcoin.getLatestBlock();
    const prevBlockHash = lastBlock.hash;
    const currentBlockData = {
        transactions: bitcoin.pendingTransactions,
        index: lastBlock.index + 1
    };
    const nonce = bitcoin.proofOfWork(prevBlockHash, currentBlockData);
    const blockHash = bitcoin.hashBlock(prevBlockHash, currentBlockData, nonce);

    const newBlock = bitcoin.createNewBlock(nonce, prevBlockHash, blockHash);

    const requests = [];
    bitcoin.networkNodes.forEach(networkNode => {
        const requestOptions = {
            uri: networkNode + '/add-block',
            method: 'POST',
            body: { newBlock: newBlock },
            json: true
        };
        requests.push(reqPromise(requestOptions));
    });

    Promise.all(requests)
        .then(data => {
            // Reward untuk miner (broadcast transaksi)
            const requestOptions = {
                uri: bitcoin.nodeUrl + '/transaction/broadcast',
                method: 'POST',
                body: {
                    amount: 1,
                    sender: "00000",
                    recipient: nodeAddr
                },
                json: true
            };
            return reqPromise(requestOptions);
        })
        .then(data => {
            res.json({
                message: "Mining & broadcasting new Block successfully!",
                newBlock: newBlock
            });
        });
});

// 5. Menerima blok baru hasil broadcast dari node lain
app.post('/add-block', (req, res) => {
    const newBlock = req.body.newBlock;
    const lastBlock = bitcoin.getLatestBlock();
    const isCorrectHash = lastBlock.hash === newBlock.prevBlockHash;
    const isCorrectIndex = lastBlock.index + 1 === newBlock.index;

    if (isCorrectHash && isCorrectIndex) {
        bitcoin.chain.push(newBlock);
        bitcoin.pendingTransactions = [];
        res.json({ message: 'Add new Block successfully!', newBlock: newBlock });
    } else {
        res.json({ message: 'Cannot add new Block!', newBlock: newBlock });
    }
});

// 6. Registrasi node dan sebarkan ke jaringan
app.post('/register-and-broadcast-node', (req, res) => {
    /*  #swagger.parameters['obj'] = {
            in: 'body',
            description: 'URL of the new node to be registered.',
            schema: { nodeUrl: "http://localhost:3001" }
    } */
    const nodeUrl = req.body.nodeUrl;
    if (bitcoin.networkNodes.indexOf(nodeUrl) === -1) {
        bitcoin.networkNodes.push(nodeUrl);
    }

    const registerNodes = [];
    bitcoin.networkNodes.forEach(networkNode => {
        const requestOptions = {
            uri: networkNode + '/register-node',
            method: 'POST',
            body: { nodeUrl: nodeUrl },
            json: true
        };
        registerNodes.push(reqPromise(requestOptions));
    });

    Promise.all(registerNodes)
        .then(data => {
            const bulkRegisterOptions = {
                uri: nodeUrl + '/register-bulk-nodes',
                method: 'POST',
                body: { networkNodes: [...bitcoin.networkNodes, bitcoin.nodeUrl] },
                json: true
            };
            return reqPromise(bulkRegisterOptions);
        })
        .then(data => {
            res.json({ message: 'A node registers with network successfully!' });
        });
});

// 7. Registrasi node secara internal
app.post('/register-node', (req, res) => {
    const nodeUrl = req.body.nodeUrl;
    if (bitcoin.networkNodes.indexOf(nodeUrl) === -1 && bitcoin.nodeUrl !== nodeUrl) {
        bitcoin.networkNodes.push(nodeUrl);
        res.json({ message: 'A node registers successfully!' });
    } else {
        res.json({ message: 'This node cannot register!' });
    }
});

// 8. Registrasi banyak node sekaligus
app.post('/register-bulk-nodes', (req, res) => {
    const networkNodes = req.body.networkNodes;
    networkNodes.forEach(nodeUrl => {
        if (bitcoin.networkNodes.indexOf(nodeUrl) === -1 && bitcoin.nodeUrl !== nodeUrl) {
            bitcoin.networkNodes.push(nodeUrl);
        }
    });
    res.json({ message: 'Registering bulk successfully!' });
});

// 9. Jalankan server pada port dinamis
const port = process.argv[2];
app.listen(port, () => console.log(`> listening on port ${port}...`));
