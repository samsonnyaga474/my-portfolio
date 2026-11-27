function TactileButton({
  children,
  href,
  className = '',
  onClick,
  eyeTracking = false,
}) {
  function moveEyes(event) {
    if (!eyeTracking || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - bounds.left - bounds.width / 2;
    const y = event.clientY - bounds.top - bounds.height / 2;
    const pupilX = Math.max(-3, Math.min(3, x * 0.05));
    const pupilY = Math.max(-3, Math.min(3, y * 0.05));

    event.currentTarget.style.setProperty('--pupil-x', `${pupilX}px`);
    event.currentTarget.style.setProperty('--pupil-y', `${pupilY}px`);
  }

  function resetEyes(event) {
    event.currentTarget.style.setProperty('--pupil-x', '0px');
    event.currentTarget.style.setProperty('--pupil-y', '0px');
  }

  const content = (
    <>
      {eyeTracking && (
        <span className="tactile-button-eyes" aria-hidden="true">
          <span className="tactile-button-eye">
            <span className="tactile-button-pupil" />
          </span>
          <span className="tactile-button-eye">
            <span className="tactile-button-pupil" />
          </span>
        </span>
      )}
      <span className="tactile-button-surface">
        <span className="tactile-button-text">{children}</span>
      </span>
    </>
  );

  if (!href) {
    return (
      <button
        type="button"
        className={`tactile-button${eyeTracking ? ' has-eyes' : ''} ${className}`}
        onClick={onClick}
        onPointerMove={eyeTracking ? moveEyes : undefined}
        onPointerLeave={eyeTracking ? resetEyes : undefined}
      >
        {content}
      </button>
    );
  }

  return (
    <a
      className={`tactile-button${eyeTracking ? ' has-eyes' : ''} ${className}`}
      href={href}
      onClick={onClick}
      onPointerMove={eyeTracking ? moveEyes : undefined}
      onPointerLeave={eyeTracking ? resetEyes : undefined}
    >
      {content}
    </a>
  );
}

export default TactileButton;