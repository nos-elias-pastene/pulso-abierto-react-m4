import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FilterForm from '../components/FilterForm';

describe('Componente FilterForm', () => {
  it('muestra los campos y botones del formulario', () => {
    render(<FilterForm onFilter={vi.fn()} />);

    expect(
      screen.getByLabelText('Buscar criptomoneda')
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText('Filtrar resultados')
    ).toBeInTheDocument();

    expect(
      screen.getByRole('button', { name: 'Aplicar filtros' })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('button', { name: 'Limpiar filtros' })
    ).toBeInTheDocument();
  });

  it('permite buscar una criptomoneda por nombre', async () => {
    const user = userEvent.setup();
    const onFilter = vi.fn();

    render(<FilterForm onFilter={onFilter} />);

    await user.type(
      screen.getByLabelText('Buscar criptomoneda'),
      'Bitcoin'
    );

    await user.click(
      screen.getByRole('button', { name: 'Aplicar filtros' })
    );

    expect(onFilter).toHaveBeenCalledWith({
      search: 'Bitcoin',
      category: 'all',
    });
  });

  it('permite filtrar las criptomonedas favoritas', async () => {
    const user = userEvent.setup();
    const onFilter = vi.fn();

    render(<FilterForm onFilter={onFilter} />);

    await user.selectOptions(
      screen.getByLabelText('Filtrar resultados'),
      'favorites'
    );

    await user.click(
      screen.getByRole('button', { name: 'Aplicar filtros' })
    );

    expect(onFilter).toHaveBeenCalledWith({
      search: '',
      category: 'favorites',
    });
  });

  it('rechaza caracteres no permitidos mediante Zod', async () => {
    const user = userEvent.setup();
    const onFilter = vi.fn();

    render(<FilterForm onFilter={onFilter} />);

    const input = screen.getByLabelText('Buscar criptomoneda');

    await user.type(input, 'Bitcoin@#$%');

    await user.click(
      screen.getByRole('button', { name: 'Aplicar filtros' })
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(onFilter).not.toHaveBeenCalled();
  });

  it('permite limpiar los filtros seleccionados', async () => {
    const user = userEvent.setup();
    const onFilter = vi.fn();

    render(<FilterForm onFilter={onFilter} />);

    const input = screen.getByLabelText('Buscar criptomoneda');
    const select = screen.getByLabelText('Filtrar resultados');

    await user.type(input, 'Ethereum');
    await user.selectOptions(select, 'ethereum');

    await user.click(
      screen.getByRole('button', { name: 'Limpiar filtros' })
    );

    expect(input).toHaveValue('');
    expect(select).toHaveValue('all');

    expect(onFilter).toHaveBeenCalledWith({
      search: '',
      category: 'all',
    });
  });

  it('elimina el mensaje de error al limpiar los filtros', async () => {
    const user = userEvent.setup();

    render(<FilterForm onFilter={vi.fn()} />);

    const input = screen.getByLabelText('Buscar criptomoneda');

    await user.type(input, '@#$%');

    await user.click(
      screen.getByRole('button', { name: 'Aplicar filtros' })
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: 'Limpiar filtros' })
    );

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(input).toHaveAttribute('aria-invalid', 'false');
  });

  it('permite navegar por el formulario mediante el teclado', async () => {
    const user = userEvent.setup();

    render(<FilterForm onFilter={vi.fn()} />);

    await user.tab();

    expect(
      screen.getByLabelText('Buscar criptomoneda')
    ).toHaveFocus();

    await user.tab();

    expect(
      screen.getByLabelText('Filtrar resultados')
    ).toHaveFocus();

    await user.tab();

    expect(
      screen.getByRole('button', { name: 'Aplicar filtros' })
    ).toHaveFocus();

    await user.tab();

    expect(
      screen.getByRole('button', { name: 'Limpiar filtros' })
    ).toHaveFocus();
  });
});