import Button from "../button";
import "./index.scss";

const CallToAction = () => {
  return (
    <div className="cta">
      <div className="text-container">
        <h2 className="cta-title">Get started</h2>
        <p className="cta-p">
          Ready to discuss your project? Book a call or
          complete our online client discovery form to get started.
        </p>
      </div>
      <div className="btn-container">
        <Button
          text="book a call"
          link="https://calendly.com/immutable-studio/website-consultancy"
          target="_blank"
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
  );
};

export default CallToAction;
