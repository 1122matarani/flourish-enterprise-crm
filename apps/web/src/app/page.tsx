export default function Home() {
  const roles = ['Super Admin','Branch Manager','Employee','Sales','Client'];
  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <section className="max-w-6xl mx-auto rounded-3xl p-8 bg-gradient-to-br from-violet-700 via-blue-600 to-cyan-500 shadow-2xl">
        <h1 className="text-4xl font-bold">Flourish Enterprise Suite</h1>
        <p className="mt-3 text-white/90">Modern ERP/CRM frontend shell built with Next.js, React, TypeScript and Tailwind CSS.</p>
        <div className="grid md:grid-cols-5 gap-4 mt-8">
          {roles.map((role) => (
            <div key={role} className="rounded-2xl bg-white/15 backdrop-blur p-5 border border-white/20 shadow-xl">
              <h2 className="font-semibold">{role}</h2>
              <p className="text-sm text-white/75 mt-2">Role-based secure dashboard</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
