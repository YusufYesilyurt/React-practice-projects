export const ProgressBar = ({ width }) => {
  return (
    <div className="progress-container">
      {width >= 0 && width <= 100 ? (
        <div className="progress-fill" style={{ width: `${width}%` }}>
          {width}%
        </div>
      ) : (
        alert("min 0 , max 100")
      )}
    </div>
  );
};
