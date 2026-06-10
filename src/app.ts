import express from 'express';
import * as https from 'https';
import * as fs from "node:fs";
import * as path from "node:path";

const app = express();

const opts = {
    key: fs.readFileSync(path.join(process.cwd(), 'certs', 'key.pem')),
    cert: fs.readFileSync(path.join(process.cwd(), 'certs', 'cert.pem')),
};

const server = https.createServer(opts, app);

server.listen(8000, () => {
    console.log('[FoxyTime] Server started on port 8000')
});