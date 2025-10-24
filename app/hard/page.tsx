"use client";
import { useState } from "react";

export default function Hard() {
  const [wasmResult, setWasmResult] = useState<string | null>(null);

  async function scanWasm() {
    try {
      const res = await fetch("/secret.wasm");
      const buf = await res.arrayBuffer();
      const text = new TextDecoder().decode(buf);
      const m = text.match(/FLAG\{[^}]+\}/);
      setWasmResult(m ? m[0] : "no flag found");
    } catch {
      setWasmResult("error fetching/decoding");
    }
  }

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-3xl font-semibold mb-4">Hard challenges</h1>

      <section className="mb-6">
        <h2 className="font-medium">1) WASM Forensics</h2>
        <p className="text-zinc-700">
          Fetch <code>/secret.wasm</code> as binary and scan for printable ASCII
          sequences {"(e.g. FLAG{...})"}.
        </p>
        <button
          onClick={scanWasm}
          className="mt-2 px-4 py-2 bg-slate-200 rounded"
        >
          Fetch & scan /secret.wasm
        </button>
        {wasmResult && (
          <div className="mt-2 p-2 border">Result: {wasmResult}</div>
        )}
      </section>

      <section className="mb-6">
        <h2 className="font-medium">2) Client-derived AES (mock)</h2>
        <p className="text-zinc-700">
          Pieces of the decryption input are split across two JS files in{" "}
          <code>/public</code>. Inspect <code>/aes.part1.js</code> and{" "}
          <code>/aes.part2.js</code>. A ciphertext (base64) is present on this
          page; reconstruct the key and decode.
        </p>
        <p className="mt-2 p-2 border bg-white">
          Ciphertext (base64):{" "}
          <code id="cipher">
            {typeof window !== "undefined"
              ? btoa(
                  String.fromCharCode(
                    0x46,
                    0x4c,
                    0x41,
                    0x47,
                    0x7b,
                    0x68,
                    0x61,
                    0x72,
                    0x64,
                    0x5f,
                    0x61,
                    0x65,
                    0x73,
                    0x5f,
                    0x66,
                    0x6c,
                    0x61,
                    0x67,
                    0x7d
                  )
                )
              : ""}
          </code>
        </p>
      </section>

      <section className="mb-6">
        <h2 className="font-medium">3) Service Worker Vault</h2>
        <p className="text-zinc-700">
          A service worker under <code>/sw.js</code> contains a secret and
          responds to a precise postMessage handshake. Inspect{" "}
          <code>/sw.js</code> in the Network/Sources panel and use{" "}
          <code>navigator.serviceWorker.ready</code> to send the correct
          message.
        </p>
      </section>
    </div>
  );
}
