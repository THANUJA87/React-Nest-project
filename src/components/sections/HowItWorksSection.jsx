import { STEPS } from "../../constants/content";
import StepCard from "../cards/StepCard";

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="section section-muted">
      <div className="container">
        <div className="section-head reveal" style={{ "--delay": "80ms" }}>
          <p className="eyebrow">How it works</p>
          <h2>Launch your store and start selling in three steps.</h2>
        </div>
        <div className="steps-grid">
          {STEPS.map((step, idx) => (
            <StepCard key={step.number} step={step} delay={120 + idx * 90} />
          ))}
        </div>
      </div>
    </section>
  );
}
