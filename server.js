process.on('unhandledRejection', (reason) => { console.error("UNHANDLED REJECTION: " + reason); });

// ==================== SERVER STARTUP ====================
function startServer() {
    const hasSSL = fs.existsSync(SSL_CERT_PATH) && fs.existsSync(SSL_KEY_PATH);

    if (hasSSL) {
        try {
            const options = {
                key:  fs.readFileSync(SSL_KEY_PATH),
                cert: fs.readFileSync(SSL_CERT_PATH)
            };
            https.createServer(options, app).listen(PORT, HOST, () => {
                printBanner("HTTPS");
            });
        } catch (err) {
            console.error("SSL Error: " + err.message);
            startHTTP();
        }
    } else {
        startHTTP();
    }
}

function startHTTP() {
    app.listen(PORT, HOST, () => {
        printBanner("HTTP");
    });
}

function printBanner(protocol) {
    const sep = "=========================================================================";
    console.log("\n" + sep);
    console.log("WEBHOOK SERVER v4.5 — QUEUE-BASED + SL_RAW SUPPORT");
    console.log(sep);
    console.log("Protocol : " + protocol);
    console.log("Port     : " + PORT);
    console.log("");
    console.log("FIX v4.5:");
    console.log("  - Signal QUEUE per user — multiple alerts same second pe miss nahi honge");
    console.log("  - FIFO order mein signals deliver honge");
    console.log("  - Per-user unique signal IDs");
    console.log("");
    console.log("TradingView BUY alert  → sl_raw = {{low}}");
    console.log("TradingView SELL alert → sl_raw = {{high}}");
    console.log("EA calculates final SL using wickPercent + slBuffer inputs");
    console.log("");
    console.log("Token (first 25): " + SECRET_TOKEN.substring(0, 25) + "...");
    console.log(sep + "\n");
}

startServer();
