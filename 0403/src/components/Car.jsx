function Car({ car, onDelete }) {
  return (
    <div>
      <div>
        <img
          src={car.img}
          alt={car.model}
        />

        <div>
          <h5>
            {car.brand} {car.model}
          </h5>
          <p >
            <strong>Rok Produkcji:</strong> {car.year} <br />
            <strong>Cena:</strong> {car.price} zł
          </p>
          <p>{car.description}</p>
        </div>
        <button
            className="btn btn-danger w-100"
            onClick={() => onDelete(car.id)}
          >
            Usuń samochód
          </button>
      </div>
    </div>
  );
}

export default CarCard;