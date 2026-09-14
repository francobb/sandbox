import useBoolean from '../../hooks/useBoolean';

export default function ToggleBoolean() {
  const { value, setTrue, setFalse } = useBoolean();
  const toggle = () => (value ? setFalse() : setTrue());

  return (
    <div>
      <p>{value ? 'enabled' : 'disabled'}</p>
      <button onClick={toggle}>Toggle</button>
    </div>
  );
}
