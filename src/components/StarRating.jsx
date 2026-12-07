function StarRating({ rating }) {
  const note = Math.min(5, Math.max(0, Number(rating) || 0));

  return (
    <span
      className="star-rating"
      role="img"
      aria-label={`Note de ${note} sur 5`}
    >
      {Array.from({ length: 5 }, (_, index) => {
        const difference = note - index;

        let icon = "bi-star";

        if (difference >= 1) {
          icon = "bi-star-fill";
        } else if (difference >= 0.5) {
          icon = "bi-star-half";
        }

        return (
          <i
            key={index}
            className={`bi ${icon}`}
            aria-hidden="true"
          ></i>
        );
      })}

      <span className="rating-number" aria-hidden="true">
        {note.toLocaleString("fr-FR")}/5
      </span>
    </span>
  );
}

export default StarRating;