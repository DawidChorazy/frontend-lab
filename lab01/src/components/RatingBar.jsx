function RatingBar({ rate }) {
  const stars = [];
  
  for (let i = 1; i <= 10; i++) {
    if (i <= rate) {
      // Wypełniona gwiazdka
      stars.push(
        <span key={i} style={{ color: '#ffc107', fontSize: '1.2rem' }}>
          ★
        </span>
      );
    } else {
      // Pusta gwiazdka
      stars.push(
        <span key={i} style={{ color: '#e4e5e9', fontSize: '1.2rem' }}>
          ☆
        </span>
      );
    }
  }
  
  return (
    <div className="rating-bar">
      {stars}
    </div>
  );
}

export default RatingBar;
