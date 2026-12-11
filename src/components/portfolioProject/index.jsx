
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./index.scss";
import pbb from "../../assets/images/PBB1.mp4";
import learners from "../../assets/images/little-learners1.mp4";
import hollows from "../../assets/images/hollows.mp4";
import tutor from "../../assets/images/telehill.mp4";
import morfbot from "../../assets/images/morfbot.mp4";
import garland from "../../assets/images/garland.mp4";
import vive from "../../assets/images/vive.mp4";
import festival from "../../assets/images/telehill-fest.mp4";
import kaleidoscope from "../../assets/images/kaleidoscope.mp4";

const videoMap = {
  pbb,
  learners,
  hollows,
  tutor,
  morfbot,
  garland,
  vive,
  festival,
  kaleidoscope,
};

const filters = [
  "All Projects",
  "Arts & Culture",
  "Business",
  "Community",
  "Education",
  "Music",
];

const getProjectCategory = (project) => {
  if (project.portfolioCategory) return project.portfolioCategory;

  const title = project.title?.toLowerCase() || "";

  if (title.includes("festival")) return "Arts & Culture";
  if (title.includes("music") || title.includes("band")) return "Music";
  if (title.includes("learner") || title.includes("tutor")) return "Community";

  return "Business";
};

const PortfolioProject = ({ cardsData = [] }) => {
  const [activeFilter, setActiveFilter] = useState("All Projects");

  const projects = cardsData.map((project) => ({
    ...project,
    portfolioCategory: getProjectCategory(project),
  }));

  const filteredProjects =
    activeFilter === "All Projects"
      ? projects
      : projects.filter(
          (project) => project.portfolioCategory === activeFilter
        );

  return (
    <div className="portfolio">

      {/* CATEGORY FILTERS */}
      <div className="portfolio__filters">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`portfolio__filter ${
              activeFilter === filter ? "active" : ""
            }`}
            onClick={() => setActiveFilter(filter)}
            aria-pressed={activeFilter === filter}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* PROJECT GALLERY */}
      <div className="portfolio__gallery">
        {filteredProjects.map((project, index) => {
          const {
            id,
            title,
            description,
            caseStudyLink,
            img,
            video,
            portfolioCategory,
          } = project;

          const videoSrc = video ? videoMap[video] : null;
          const hasLink = Boolean(caseStudyLink);

          const ProjectContent = (
            <>
              {/* VIDEO BACKGROUND */}
              {videoSrc ? (
                <video
                  className="portfolio__image"
                  src={videoSrc}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                />
              ) : (
                <div className="portfolio__image-placeholder">
                  <span>Project preview coming soon</span>
                </div>
              )}

              {/* IMAGE COVER WITH PROJECT NUMBER */}
              {img && (
                <div className="portfolio__cover animate__animated">
                  <img
                    src={img}
                    alt={`${title} project preview`}
                    className="portfolio__cover-image"
                  />

                  <span className="portfolio__number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              )}

              {/* DARK OVERLAY */}
              <div className="portfolio__overlay" />

              {/* PROJECT INFORMATION */}
              <div className="portfolio__details">
                <div className="portfolio__details-text">
                  <span className="portfolio__category">
                    {portfolioCategory}
                  </span>

                  <h2>{title}</h2>

                  {description && <p>{description}</p>}
                </div>

                <span className="portfolio__arrow" aria-hidden="true">
                  <span>↗</span>
                </span>
              </div>
              {/* PROJECT NUMBER */}
              <span className="portfolio__number">
                {String(index + 1).padStart(2, "0")}
              </span>
            </>
          );

          return (
            <article
              key={id || title || index}
              className="portfolio__item"
            >
              {hasLink ? (
                <Link
                  to={caseStudyLink}
                  className="portfolio__project"
                  aria-label={`View ${title} project`}
                >
                  {ProjectContent}
                </Link>
              ) : (
                <div className="portfolio__project">
                  {ProjectContent}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* EMPTY STATE */}
      {filteredProjects.length === 0 && (
        <div className="portfolio__empty">
          <p>No projects found in this category.</p>
        </div>
      )}

    </div>
  );
};

export default PortfolioProject;

