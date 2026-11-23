import Link from "next/link";

export default function AccessDeniedPage(): React.ReactElement {
  return (
    <section className="mx-auto max-w-xl rounded-3xl bg-white p-8 shadow-soft" aria-labelledby="denied-title">
      <h1 id="denied-title" className="font-display text-2xl font-bold text-gray-900">Access denied</h1>
      <p role="alert" className="mt-3 text-gray-600">You have insufficient permissions to access this page or perform this action. Contact your administrator if you need access.</p>
      <Link href="/dashboard" className="mt-6 inline-block rounded-full bg-accent px-5 py-3 font-semibold text-white">Return to dashboard</Link>
    </section>
  );
}
