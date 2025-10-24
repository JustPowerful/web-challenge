"use client";
import { useEffect } from "react";
import Link from "next/link";

export default function Easy() {
  useEffect(() => {
    // Challenge 3: base64 encoded flag stored in a JS variable
    // decode from hex to hide plaintext in source
    const f3 = String.fromCharCode(
      0x46,
      0x4c,
      0x41,
      0x47,
      0x7b,
      0x65,
      0x61,
      0x73,
      0x79,
      0x5f,
      0x62,
      0x61,
      0x73,
      0x65,
      0x36,
      0x34,
      0x5f,
      0x66,
      0x6c,
      0x61,
      0x67,
      0x7d
    );
    (window as Window & { easyFlagB64?: string }).easyFlagB64 = btoa(f3);

    // Challenge 5: store flag in localStorage (hidden from page)
    try {
      const f5 = String.fromCharCode(
        0x46,
        0x4c,
        0x41,
        0x47,
        0x7b,
        0x65,
        0x61,
        0x73,
        0x79,
        0x5f,
        0x6c,
        0x6f,
        0x63,
        0x61,
        0x6c,
        0x73,
        0x74,
        0x6f,
        0x72,
        0x61,
        0x67,
        0x65,
        0x5f,
        0x66,
        0x6c,
        0x61,
        0x67,
        0x7d
      );
      localStorage.setItem("easy_local_flag", f5);
    } catch {
      // ignore (e.g. SSR or private mode)
    }
  }, []);

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-3xl font-semibold mb-4">Easy challenges</h1>

      <section className="mb-6">
        <h2 className="font-medium">1) F12</h2>
        {/* <p className="text-zinc-700">
          The flag is stored as an attribute on an element — inspect it.
        </p> */}
        <div
          id="easy1"
          data-flag={String.fromCharCode(
            0x46,
            0x4c,
            0x41,
            0x47,
            0x7b,
            0x65,
            0x61,
            0x73,
            0x79,
            0x5f,
            0x64,
            0x6f,
            0x6d,
            0x5f,
            0x66,
            0x6c,
            0x61,
            0x67,
            0x7d
          )}
          className="mt-2 p-3 border rounded"
        >
          This element contains a data attribute. (Hint: check Attributes in
          DevTools)
        </div>
      </section>

      <section className="mb-6">
        <h2 className="font-medium">2) Sometime there is something hidden</h2>
        <p className="">
          F12 and search for something hidden
        </p>
        <h1 id="easy2" style={{ visibility: "hidden" }}>
          {String.fromCharCode(
            0x46,
            0x4c,
            0x41,
            0x47,
            0x7b,
            0x65,
            0x61,
            0x73,
            0x79,
            0x5f,
            0x69,
            0x6e,
            0x76,
            0x69,
            0x73,
            0x69,
            0x62,
            0x6c,
            0x65,
            0x5f,
            0x66,
            0x6c,
            0x61,
            0x67,
            0x7d
          )}
        </h1>
      </section>

      <section className="mb-6">
        <h2 className="font-medium">3) Think about base 64 encoding</h2>
        <p className="">
          Flag is in a js variable
        </p>
        {/* <pre className="mt-2 p-3 bg-black/5 rounded">window.easyFlagB64</pre> */}
      </section>

      <section className="mb-6">
        <h2 className="font-medium">4) search for a route</h2>
        {/* <p className="text-zinc-700">
          Open <code>/flag</code> on this site to see the flag.
        </p>
        <Link href="/flag" className="inline-block mt-2 text-blue-600">
          Go to /flag
        </Link> */}
      </section>

      <section className="mb-6">
        <h2 className="font-medium">
          5) search something in the browser's storage
        </h2>
        {/* <p className="text-zinc-700">
          The flag is stored in localStorage. Inspect it via the Application tab
          or console.
        </p> */}
        {/* <pre className="mt-2 p-3 bg-black/5 rounded">
          {"localStorage.getItem('easy_local_flag')"}
        </pre> */}
      </section>
    </div>
  );
}
