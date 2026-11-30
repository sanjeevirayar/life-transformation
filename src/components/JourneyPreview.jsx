
import React from "react";
import "./JourneyPreview.css";


const journeyItems = [
  {
    id: 1,
    title: "The Yogic Path",
    subtitle: "Yoga & Inner Practices",
    description:
      "A journey of discipline, awareness and self-discovery through yoga, meditation and dedicated inner practices.",
    image: "/images/journey/yogasanas.png",
    alt: "Jigna participating in Yogasanas training",
  },
  {
    id: 2,
    title: "Learning to Guide",
    subtitle: "Learning & Certifications",
    description:
      "Continuing her journey of learning and developing the understanding and skills to support others.",
    image: "/images/journey/coaching-certification.png",
    alt: "Jigna celebrating her coaching certification",
  },
  {
    id: 3,
    title: "A Life of Practice",
    subtitle: "Experiences Along the Way",
    description:
      "Moments of connection, shared learning and meaningful experiences along her spiritual journey.",
    image: "/images/journey/spiritual-journey.png",
    alt: "Jigna with fellow participants during her spiritual journey",
  },
  {
    id: 4,
    title: "The Path of Devotion",
    subtitle: "Bhakti & Spiritual Experiences",
    description:
      "Experiences of devotion and spiritual connection that continue to shape her journey.",
    image: "/images/journey/adiyogi-celebration.png",
    alt: "Decorated Adiyogi chariot during a devotional celebration",
  },
];

export default function JourneyPreview() {
  return (
    <section className="journey-home">
      <div className="journey-home-container">

        {/* SECTION HEADING */}

        <div className="journey-home-header">

          <span className="journey-home-eyebrow">
            HER LEARNING & EXPERIENCES
          </span>

          <h2>
            A Journey of Learning
            <em> & Becoming</em>
          </h2>

          <p>
            What began as a personal search for understanding
            gradually became a journey of dedicated practice,
            learning and growth. These are a few moments from
            the experiences that continue to shape the path
            she walks today.
          </p>

        </div>

        {/* JOURNEY IMAGE GRID */}

        <div className="journey-home-grid">

          {journeyItems.map((item) => (

            <article
              className="journey-home-card"
              key={item.id}
            >

              <div className="journey-home-image">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />
              </div>

              <div className="journey-home-card-content">

                <span className="journey-home-subtitle">
                  {item.subtitle}
                </span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

              </div>

            </article>

          ))}

        </div>

        {/* EXPLORE LINK */}

        <div className="journey-home-action">

          <span className="journey-home-cta">
            Explore Her Journey
            <span aria-hidden="true">↗</span>
          </span>

        </div>

      </div>
    </section>
  );
}
