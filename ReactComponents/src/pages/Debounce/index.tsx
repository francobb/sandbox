import { useState } from 'preact/hooks';
import useDebounce from '../../hooks/useDebounce';

export default function Debounce() {
  const [keyword, setKeyword] = useState('');
  const debouncedKeyword = useDebounce(keyword, 1000);

  return (
    <div>
      <input value={keyword} onChange={(e) => setKeyword((e.target as HTMLInputElement).value)} />
      <p>Debounced keyword: {debouncedKeyword}</p>
    </div>
  );
}
