export default function StepCard({ step, delay }) {
  return (
    <article className="step-card reveal lift-card" style={{ "--delay": `${delay}ms` }}>
      <p className="step-number">{step.number}</p>
      <h3>{step.title}</h3>
      <p>{step.description}</p>
    </article>
  );
}

StepCard.propTypes = {
  step(props, propName, componentName) {
    const value = props[propName];
    if (!value || typeof value !== "object") {
      return new Error(`${componentName}: 'step' must be an object.`);
    }
    if (
      typeof value.number !== "string" ||
      typeof value.title !== "string" ||
      typeof value.description !== "string"
    ) {
      return new Error(
        `${componentName}: 'step.number', 'step.title', and 'step.description' must be strings.`
      );
    }
    return null;
  },
  delay(props, propName, componentName) {
    if (typeof props[propName] !== "number") {
      return new Error(`${componentName}: 'delay' must be a number.`);
    }
    return null;
  },
};
