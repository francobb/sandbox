import useCounter from '../../hooks/useCounter';

export default function Counter() {
  const { count, increment, decrement, reset } = useCounter();

  return (
    <div>
      <p>Counter: {count}</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}
