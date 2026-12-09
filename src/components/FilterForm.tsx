import { useState } from 'react';
import type { FormEvent } from 'react';
import { filterSchema } from '../schemas/filterSchema';
import type { FilterValues } from '../schemas/filterSchema';

interface Props {
  onFilter: (values: FilterValues) => void;
}

export default function FilterForm({ onFilter }: Props) {
  const [search, setSearch] = useState('');
  const [category, setCategory] =
    useState<FilterValues['category']>('all');
  const [error, setError] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = filterSchema.safeParse({
      search,
      category,
    });

    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }

    setError('');
    onFilter(result.data);
  }

  function handleReset() {
    setSearch('');
    setCategory('all');
    setError('');

    onFilter({
      search: '',
      category: 'all',
    });
  }

  return (
    <form
      className="filter-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="form-fields">
        <div className="form-group">
          <label htmlFor="search">
            Buscar criptomoneda
          </label>

          <input
            id="search"
            type="text"
            value={search}
            placeholder="Ej. Bitcoin o BTC"
            onChange={(event) =>
              setSearch(event.target.value)
            }
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'filter-error' : undefined}
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">
            Filtrar resultados
          </label>

          <select
            id="category"
            value={category}
            onChange={(event) =>
              setCategory(
                event.target.value as FilterValues['category']
              )
            }
          >
            <option value="all">Todas las criptomonedas</option>
            <option value="bitcoin">Bitcoin</option>
            <option value="ethereum">Ethereum</option>
            <option value="solana">Solana</option>
            <option value="favorites">Mis favoritos</option>
          </select>
        </div>
      </div>

      {error && (
        <p id="filter-error" className="form-error" role="alert">
          {error}
        </p>
      )}

      <div className="form-actions">
        <button type="submit" className="primary-button">
          Aplicar filtros
        </button>

        <button
          type="button"
          className="secondary-button"
          onClick={handleReset}
        >
          Limpiar filtros
        </button>
      </div>
    </form>
  );
}