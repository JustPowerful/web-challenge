"use client";
import { useEffect, useState } from "react";

export default function Medium() {
  const [clicks, setClicks] = useState(0);

  useEffect(() => {
    // Challenge 1: set a cookie that contains the flag (decode from hex)
    const f1 = String.fromCharCode(
      0x46,
      0x4c,
      0x41,
      0x47,
      0x7b,
      0x6d,
      0x65,
      0x64,
      0x69,
      0x75,
      0x6d,
      0x5f,
      0x63,
      0x6f,
      0x6f,
      0x6b,
      0x69,
      0x65,
      0x5f,
      0x66,
      0x6c,
      0x61,
      0x67,
      0x7d
    );
    document.cookie = `medium_flag=${f1}; path=/`;

    // Challenge 2: put a token in localStorage whose payload contains the flag
    const f2 = String.fromCharCode(
      0x46,
      0x4c,
      0x41,
      0x47,
      0x7b,
      0x6d,
      0x65,
      0x64,
      0x69,
      0x75,
      0x6d,
      0x5f,
      0x74,
      0x6f,
      0x6b,
      0x65,
      0x6e,
      0x5f,
      0x66,
      0x6c,
      0x61,
      0x67,
      0x7d
    );
    const payload = { flag: f2 };
    const token =
      btoa(JSON.stringify({ alg: "none" })) +
      "." +
      btoa(JSON.stringify(payload)) +
      "." +
      "sig";
    localStorage.setItem("medium_token", token);
  }, []);

  function handleClick() {
    setClicks((c) => c + 1);
  }

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-3xl font-semibold mb-4">Medium challenges</h1>

      <section className="mb-6">
        <h2 className="font-medium">1) You've never eaten cookies before!!!!!</h2>
        {/* <p className="text-zinc-700">
          The flag is stored in a cookie named <code>medium_flag</code>. Inspect
          cookies or run <code>document.cookie</code>.
        </p> */}
      </section>

      <section className="mb-6">
        <h2 className="font-medium">2) flag is stored find it</h2>
        {/* <p className="text-zinc-700">
          A token is in localStorage under <code>{"medium_token"}</code>. Decode
          the token's payload (base64) to find the flag.
        </p> */}
      </section>

      <section className="mb-6">
        <h2 className="font-medium">3) Click the button👀</h2>
        {/* <p className="text-zinc-700">
          Click the button; the flag appears only when the button was clicked an
          odd number of times.
        </p> */}
        <button
          onClick={handleClick}
          className="mt-2 px-4 py-2 bg-slate-700 rounded cursor-pointer"
        >
          Click me
        </button>
        {clicks === 5 && (
          <div className="mt-2 p-2 border">
            {String.fromCharCode(
              0x46,
              0x4c,
              0x41,
              0x47,
              0x7b,
              0x6d,
              0x65,
              0x64,
              0x69,
              0x75,
              0x6d,
              0x5f,
              0x6f,
              0x64,
              0x64,
              0x5f,
              0x63,
              0x6c,
              0x69,
              0x63,
              0x6b,
              0x5f,
              0x66,
              0x6c,
              0x61,
              0x67,
              0x7d
            )}
          </div>
        )}
      </section>

      <section className="mb-6">
        <h2 className="font-medium">4) The flag got out of the screeen!!!!!</h2>
        {/* <p className="text-zinc-700">
          The flag is in a &lt;p&gt; that has been moved offscreen using CSS.
          Inspect styles or remove the left offset.
        </p> */}
        <p style={{ position: "relative", left: "-100%" }}>
          {String.fromCharCode(
            0x46,
            0x4c,
            0x41,
            0x47,
            0x7b,
            0x6d,
            0x65,
            0x64,
            0x69,
            0x75,
            0x6d,
            0x5f,
            0x6f,
            0x66,
            0x66,
            0x73,
            0x63,
            0x72,
            0x65,
            0x65,
            0x6e,
            0x5f,
            0x66,
            0x6c,
            0x61,
            0x67,
            0x7d
          )}
        </p>
      </section>
    </div>
  );
}
