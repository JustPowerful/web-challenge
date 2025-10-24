export default function FlagPage() {
  const flag = String.fromCharCode(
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
    0x66,
    0x6c,
    0x61,
    0x67,
    0x5f,
    0x72,
    0x6f,
    0x75,
    0x74,
    0x65,
    0x7d
  );
  return (
    <div className="min-h-screen p-8">
      <h1 className="text-3xl font-semibold">Flag route</h1>
      <p className="mt-4 p-3 border rounded bg-white">{flag}</p>
    </div>
  );
}
