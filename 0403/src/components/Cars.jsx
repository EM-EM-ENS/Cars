import Car from "./Car";

function Cars({ cars, loading, onDelete }) {
  if (loading) {
    return (
      <div>
        <div ></div>
      </div>
    );
  }

  if (cars.length === 0) {
    return (
      <div>
        Brak wyników.
      </div>
    );
  }

  return (
    <div >
      {cars.map((car) => (
        <CarCard key={car.id} car={car} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default Cars;