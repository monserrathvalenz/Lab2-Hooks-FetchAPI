export const Card = ({ title, description, director, year, image }) => {
  return (
    <section className="card">
      <h2>{title}</h2>

      <img
        src={image}
        alt={title}
        className="ghibli-img"
      />

      <p><strong>Director:</strong> {director}</p>
      <p><strong>Year:</strong> {year}</p>

      <p className="description">{description}</p>
    </section>
  );
};


{/*export const Card = ({ id, name, sprites = [] }) => {
  return (
    <section className="card">
      <h2 className="pokemon-name">
        #{id} - {name}
      </h2>

      <div className="sprites">
        {sprites.map((sprite, index) =>
          sprite && (
            <img
              key={index}
              src={sprite}
              alt={name}
              className="sprite-img"
            />
          )
        )}
      </div>
    </section>
  );
};*/}
