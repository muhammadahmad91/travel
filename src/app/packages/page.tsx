import Image from "next/image";

export default function Packages() {
  const packages = [
    {
      name: "Hunza Valley - 3 Days",
      image: "/images/haunza.png",
    },
    {
      name: "Maldives Escape - 5 Days",
      image: "/images/maldives.png",
    },
    {
      name: "Dubai Adventure - 4 Days",
      image: "/images/dubai.png",
    },
    {
      name: "Istanbul Tour - 6 Days",
      image: "/images/istanbul.PNG",
    },
    {
      name: "Saudi Arabia Umrah - 7 Days",
      image: "/images/umrah.PNG",
    },
    {
      name: "Bali Beach Trip - 5 Days",
      image: "/images/beach.png",
    },
    {
      name: "Switzerland Alps - 8 Days",
      image: "/images/switzer.png",
    },
    {
      name: "New York City Tour - 4 Days",
      image: "/images/new.png",
    },
    {
      name: "Thailand Bangkok - 5 Days",
      image: "/images/bangkok.png",
    },
    {
      name: "Skardu Nature Trip - 6 Days",
      image: "/images/skardu.jpg",
    },
  ];

  return (
    <div className="container">
      <h1>Our Travel Packages ✈️</h1>

      <div className="grid">
        {packages.map((pkg, index) => (
          <div key={index} className="card">
            <Image
              src={pkg.image}
              alt={pkg.name}
              width={300}
              height={200}
              className="img"
            />
            <h3>{pkg.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}