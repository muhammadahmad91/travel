import Link from "next/link";

export default function Home() {
  return (
    <div className="hero">
      <h1>Explore the World 🌍</h1>
      <p>Book your dream travel packages with us</p>

      {/* FIX: button now redirects */}
      <Link href="/packages">
        <button>Book Now</button>
      </Link>
    </div>
  );
}