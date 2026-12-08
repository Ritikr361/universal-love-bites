import Link from "next/link";

export default function NotFound() {
  return (
    <section className="band"><div className="wrap grid gap-5 justify-items-start">
      <h1 className="!text-[3rem]">This page is not on the menu</h1>
      <p className="lead">The link may be old. Try our cakes instead.</p>
      <Link href="/cakes/" className="btn btn-wine">See our cakes</Link>
    </div></section>
  );
}
