interface Stone {
  id: number;
  image: string;
  origin: string;
  name: string;
  finish: string;
  thickness: string;
  slabSize: string;
  availability: string;
}

const stones: Stone[] = [
  {
    id: 1,
    image: "/granite/granite2.jpeg",
    origin: "Rajasthan",
    name: "Lakha Red",
    finish: "Polished",
    thickness: "18 / 30mm",
    slabSize: "Up to 320 × 180 cm",
    availability: "In Stock",
  },
  {
    id: 2,
    image: "/granite/granite.jpeg",
    origin: "Andhra Pradesh",
    name: "Absolute Black",
    finish: "Mirror",
    thickness: "16 / 20mm",
    slabSize: "Up to 300 × 170 cm",
    availability: "In Stock",
  },
  {
    id: 3,
    image: "/9.jpeg",
    origin: "Karnataka",
    name: "Alpine White",
    finish: "Honed",
    thickness: "18 / 30mm",
    slabSize: "Up to 310 × 175 cm",
    availability: "4 Weeks",
  },
  {
    id: 4,
    image: "/8.jpeg",
    origin: "Rajasthan",
    name: "Rosé Quartzite",
    finish: "Leather",
    thickness: "20mm",
    slabSize: "Up to 290 × 170 cm",
    availability: "In Stock",
  },
  {
    id: 5,
    image: "/granite/main9.jpeg",
    origin: "Tamil Nadu",
    name: "Tan Brown",
    finish: "Polished",
    thickness: "18 / 30mm",
    slabSize: "Up to 300 × 175 cm",
    availability: "In Stock",
  },
  {
    id: 6,
    image: "/1.jpeg",
    origin: "Custom Blend",
    name: "Custom Stones",
    finish: "On Request",
    thickness: "Custom",
    slabSize: "To Drawing",
    availability: "Made to Order",
  },
];

const CollectionSection = () => {
  return (
    <section id="collection">
      <div className="wrap">
        <div className="section-head reveal">
         

        </div>

        <div className="coll-grid reveal">
          {stones.map((stone, index) => (
            <article className="stone-card" key={stone.id}>
              <div className="tex">
                <img
                  src={stone.image}
                  alt={`${stone.name} granite stone`}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
              </div>

              <div className="shade" aria-hidden="true" />

              <div className="info">
                <div className="sc-eyebrow">
                  Origin — {stone.origin}
                </div>

                <h4>{stone.name}</h4>

                <div className="specs">
                  <div>
                    <span>Finish</span>
                    <b>{stone.finish}</b>
                  </div>

                  <div>
                    <span>Thickness</span>
                    <b>{stone.thickness}</b>
                  </div>

                  <div>
                    <span>Slab Size</span>
                    <b>{stone.slabSize}</b>
                  </div>

                  <div>
                    <span>Availability</span>
                    <b>{stone.availability}</b>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="collection-actions">
         
        </div>
      </div>
    </section>
  );
};

export default CollectionSection;