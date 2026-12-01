import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import FlightCard from '../src/components/travel/FlightCard';
import HotelCard from '../src/components/travel/HotelCard';
import TripSearch from '../src/components/travel/TripSearch';
import { Loading, ServiceError } from '../src/components/ServiceState';
import { DEFAULT_SEARCH } from '../src/lib/travel';
import { resolveOptions } from '../src/mocks/schema';
const options = resolveOptions({ ...DEFAULT_SEARCH, travelers: 2, destinationId: 'san-pedro' });
test('FlightCard: dispara la selección únicamente para vuelos disponibles', () => {
  const onSelect = jest.fn();
  const props = { travelers: 2, selected: false, onSelect };
  const view = render(<FlightCard {...props} flight={options.flights[2]} />);
  fireEvent.click(screen.getByRole('button', { name: 'Elegir vuelo' }));
  expect(onSelect).not.toHaveBeenCalled();
  view.rerender(<FlightCard {...props} flight={options.flights[0]} />);
  fireEvent.click(screen.getByRole('button', { name: 'Elegir vuelo' }));
  expect(onSelect).toHaveBeenCalledTimes(1);
});
test('HotelCard: disponibilidad y estado de selección', () => {
  const onSelect = jest.fn();
  const view = render(<HotelCard hotel={options.hotels[2]} selected={false} onSelect={onSelect} />);
  expect(screen.getByRole('button')).toBeDisabled();
  view.rerender(<HotelCard hotel={options.hotels[0]} selected onSelect={onSelect} />);
  const button = screen.getByRole('button', { name: 'Hotel elegido ✓' });
  expect(button).toHaveAttribute('aria-pressed', 'true');
  fireEvent.click(button);
  expect(onSelect).toHaveBeenCalledTimes(1);
});
test('TripSearch: comunica datos válidos al componente padre', () => {
  const onApply = jest.fn();
  render(<TripSearch search={DEFAULT_SEARCH} onApply={onApply} loading={false} />);
  fireEvent.change(screen.getByLabelText('Viajeros'), { target: { value: '4' } });
  fireEvent.click(screen.getByRole('button', { name: /Buscar opciones/ }));
  expect(onApply).toHaveBeenCalledWith({ ...DEFAULT_SEARCH, travelers: '4' });
});
test('ServiceError: permite reintentar pero no mientras carga', () => {
  const onRetry = jest.fn();
  const view = render(<ServiceError message="Error temporal" onRetry={onRetry} loading={false} />);
  expect(screen.getByRole('alert')).toHaveTextContent('Error temporal');
  fireEvent.click(screen.getByRole('button', { name: 'Volver a intentar' }));
  expect(onRetry).toHaveBeenCalledTimes(1);
  view.rerender(<ServiceError message="Error temporal" onRetry={onRetry} loading />);
  expect(screen.getByRole('button')).toBeDisabled();
});
test('Loading: comunica el estado de espera', () => {
  render(<Loading />);
  expect(screen.getByRole('status')).toHaveTextContent('Consultando opciones');
});
