export default function EventNotification() {
  return (
    <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white shadow-lg transition-all duration-300 hover:shadow-xl">
      <div className="border-b border-slate-100 px-5 py-4">
        <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-800">
          📌 MPPLAB Updates
        </h3>
      </div>

<a
  href="https://cdac.in/"
  target="_blank"
  rel="noopener noreferrer"
  className="block rounded-lg border p-3 transition hover:bg-blue-50 hover:border-blue-300"
>
  <p className="font-medium text-slate-800">
    GPU Programming Workshop
  </p>

  <p className="text-sm text-slate-500">
    15 August 2026
  </p>

  <p className="mt-2 text-sm font-medium text-blue-600">
    Register →
  </p>
</a>

    </div>
  );
}