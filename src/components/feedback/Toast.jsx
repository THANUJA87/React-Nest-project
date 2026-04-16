export default function Toast({ visible, message }) {
  return (
    <div className={`toast ${visible ? "toast-show" : ""}`} role="status" aria-live="polite">
      {message}
    </div>
  );
}

Toast.propTypes = {
  visible(props, propName, componentName) {
    if (typeof props[propName] !== "boolean") {
      return new Error(`${componentName}: 'visible' must be a boolean.`);
    }
    return null;
  },
  message(props, propName, componentName) {
    if (typeof props[propName] !== "string") {
      return new Error(`${componentName}: 'message' must be a string.`);
    }
    return null;
  },
};
