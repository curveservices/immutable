import { useEffect, useState } from "react";
import { db } from "../../../firbase.config";
import {
  getDocs,
  collection,
  query,
  orderBy,
  limit,
} from "firebase/firestore";
import Button from "../../button";
import { NavLink } from "react-router-dom";
import "./index.scss";

const WorkCard = (props) => {
  const cardStyle = {
    background: props.background,
  };

  const [card, setCard] = useState([]);

  const fetchData = async () => {
    try {
      const workRef = collection(db, "work");

      // Get the 6 most recent projects
      const workQuery = query(
        workRef,
        orderBy("dateISO", "desc"),
        limit(6)
      );

      const snapshot = await getDocs(workQuery);

      const workData = [];

      snapshot.forEach((element) => {
        const data = element.data();

        workData.push({
          id: element.id,
          name: data.name,
          img: data.img,
          back: data.back,
          desc: data.desc,
          live: data.live,
          product: data.product,
          productLink: data.productLink,
          color: data.color,
          textColor: data.textColor,
          dateISO: data.dateISO,
        });
      });

      setCard(workData);
    } catch (err) {
      console.error("Error fetching work:", err);
      alert("Error fetching projects. Please try again.");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <div className="profile-text">
        <div className="title">
          <i className="subtitle">featured work</i>
          <h2 className="main-title">Explore Our Portfolio</h2>
        </div>

        <div className="text-box">
          <div className="left">
            <i className="subtitle">Real results. Real businesses.</i>
            <p>
              Signing off on a new website is always a moment of pride and
              satisfaction for us. With each project, we take great care to
              understand our clients' unique needs and deliver tailored
              solutions.
            </p>
          </div>

          <div className="right">
            <i className="subtitle" style={{ textAlign: "center" }}>
              Designed for impact.
            </i>
            <p>
              We are excited to showcase the diverse and innovative work we do.
              Each project that we complete represents a commitment to
              excellence and our passion for helping businesses thrive online.
            </p>
          </div>
        </div>

        <div className="btn-container">
          <Button
            text="Our Portfolio"
            link="/portfolio"
            color="#000"
            background="var(--second)"
          />

          <Button
            text="Discovery Form"
            link="/discovery-form"
            background="var(--third-bg)"
            color="#fff"
          />
        </div>
      </div>

      <div className="card-container">
        {card.map((item) => (
          <div className="flip-card" key={item.id}>
            <div className="flip-card-inner">
              <div className="flip-card-front" style={cardStyle}>
                <img
                  src={item.img}
                  alt={`${item.name} featured images`}
                  className="card-image"
                  loading="lazy"
                />

                <div className="front-title">
                  <h3 className="name">{item.name}</h3>
                </div>
              </div>

              <div className="flip-card-back">
                <img
                  src={item.back}
                  alt={`${item.name} Home page`}
                  className="card-back-image"
                  loading="lazy"
                />

                <h3 className="name">{item.name}</h3>

                <NavLink to={`/services/${item.productLink}`}>
                  <div className="product">{item.product}</div>
                </NavLink>

                <p className="desc">{item.desc}</p>

                <div className="btn-container">
                  <Button
                    text="View"
                    link={`/portfolio${item.live}`}
                    background="var(--third-bg)"
                    color="#fff"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bottom-container">
        <div className="textBox"></div>
      </div>
    </>
  );
};

export default WorkCard;
