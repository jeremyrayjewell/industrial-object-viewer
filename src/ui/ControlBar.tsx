interface ControlBarProps {
  exploded: boolean;
  onExplodedToggle: () => void;
  onResetCamera: () => void;
}

export function ControlBar({
  exploded,
  onExplodedToggle,
  onResetCamera,
}: ControlBarProps) {
  return (
    <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap gap-3">
      <button
        type="button"
        onClick={onExplodedToggle}
        className="control-button"
      >
        {exploded ? 'Collapse Assembly' : 'Exploded View'}
      </button>
      <button
        type="button"
        onClick={onResetCamera}
        className="control-button"
      >
        Reset Camera
      </button>
    </div>
  );
}
