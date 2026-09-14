import { useState } from 'preact/hooks';

export default function Tabs() {
  const [value, setValue] = useState('html');

  return (
    <div>
      <div>
        <button onClick={() => setValue('html')}>HTML</button>
        <button onClick={() => setValue('css')}>CSS</button>
        <button onClick={() => setValue('js')}>JavaScript</button>
      </div>
      <div>
        {value === 'html' && (
          <p>The HyperText Markup Language or HTML is the standard markup language for documents designed to be displayed in a web browser.</p>
        )}
        {value === 'css' && (
          <p>Cascading Style Sheets is a style sheet language used for describing the presentation of a document written in a markup language such as HTML or XML.</p>
        )}
        {value === 'js' && (
          <p>JavaScript, often abbreviated as JS, is a programming language that is one of the core technologies of the World Wide Web, alongside HTML and CSS.</p>
        )}
      </div>
    </div>
  );
}
