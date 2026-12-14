
import { createServer } from "node:http"

const PORT = process.env.PORT || 3000
const endpointPath = "/api/isomadinovakmal1997_gmail_com"

const isValidNumberNatural = value => /^[1-9]\d*$/.test(value)

const calculateLCM = (a, b) => {
    const gcd = (a, b) => b ? gcd(b, a % b) : a
    return a / gcd(a, b) * b
}

const server = createServer((req, res) => {
    const { pathname, searchParams } = new URL(req.url, "http://localhost")

    res.setHeader("Content-Type", "text/plain")
    res.setHeader("Access-Control-Allow-Origin", "*")
    res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS")
    res.setHeader("Access-Control-Allow-Headers", "Content-Type")

    if (req.method === "OPTIONS") {
        res.writeHead(204).end()
        return
    }

    if (req.method !== "GET" || pathname !== endpointPath) {
        res.writeHead(404).end("NaN")
        return
    }

    const x = searchParams.get("x")
    const y = searchParams.get("y")

    if (!isValidNumberNatural(x) || !isValidNumberNatural(y)) {
        res.writeHead(200).end("NaN")
        return
    }

    res.writeHead(200).end(
        String(calculateLCM(BigInt(x), BigInt(y)))
    )
})

server.listen(PORT)
