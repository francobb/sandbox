const exercises = [
  { path: '/todo', name: 'Todo List' },
  { path: '/stories', name: 'Stories' },
  { path: '/nested', name: 'Nested Checkbox' },
  { path: '/counter', name: 'Counter' },
  { path: '/accordion', name: 'Accordion' },
  { path: '/tabs', name: 'Tabs' },
  { path: '/debounce', name: 'Debounce' },
  { path: '/toggle', name: 'Toggle Boolean' },
];

export default function Home() {
  return (
    <div>
      <h1>Practice Exercises</h1>
      <ul>
        {exercises.map((e) => (
          <li key={e.path}>
            <a href={e.path}>{e.name}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
