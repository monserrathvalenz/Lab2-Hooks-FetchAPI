import { useFetch } from '../useFetch';
import { useCounter } from '../useCounter';
import { Loading } from './loading';
import { Card } from './card';

export const CustomHook = () => {

  const { counter, increment, decrement } = useCounter(0);

  const { data, isLoading, hasError } = useFetch(
    "https://ghibliapi.vercel.app/films"
  );

  // Película actual
  const movie = data?.[counter];

  // Máximo índice permitido
  const maxIndex = (data?.length ?? 1) - 1;

  const handlePrev = () => {
    if (counter > 0) {
      decrement();
    }
  };

  const handleNext = () => {
    if (counter < maxIndex) {
      increment();
    }
  };

  return (
    <div className="container">
      <h1 className="title">Studio Ghibli Collection</h1>

      {isLoading && <Loading />}
      {hasError && <p>Error loading films</p>}

      {movie && (
        <Card
          title={movie.title}
          description={movie.description}
          director={movie.director}
          year={movie.release_date}
          image={movie.image}
        />
      )}

      <div className="buttons">
        <button
          onClick={handlePrev}
          disabled={counter === 0}
        >
          Previous
        </button>

        <button
          onClick={handleNext}
          disabled={counter === maxIndex}
        >
          Next
        </button>
      </div>
    </div>
  );
};


{/*import { useFetch } from '../useFetch';
import { useCounter } from '../useCounter';
import { Loading } from './loading';
import { Card } from './card';

export const CustomHook = () => {

    const { counter, decrement, increment } = useCounter(1);
    const {data, hasError, isLoading} = useFetch
(`https://pokeapi.co/api/v2/pokemon/${counter}`)

    return (
        <div className="container">
       <h1 className="title">Pokédex</h1>
        <hr/>
        {/*<h2>{data?.name}</h2> cerrar aqui
        {isLoading ? <Loading/>
                : (<Card id={counter} name={data.name} sprites={ [
            data.sprites.front_default,
            data.sprites.front_shiny,
            data.sprites.back_default,
            data.sprites.back_shiny,
        ] } />)}

        <div className="buttons">
            <button className='btn btn-primary' onClick= { ()=>decrement() } >Anterior</button>
            <button className='btn btn-primary' onClick= { ()=>increment() } >Siguiente</button>
        </div>
        </div>
    )
}*/}