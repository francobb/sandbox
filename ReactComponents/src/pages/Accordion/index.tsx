import { useState } from 'preact/hooks';

export default function Accordion() {
  const [htmlToggle, setHtmlToggle] = useState(false);
  const [cssToggle, setCssToggle] = useState(false);
  const [jsToggle, setJsToggle] = useState(false);

  return (
    <div>
      <div>
        <div onClick={() => setHtmlToggle(!htmlToggle)}>
          HTML
          <span
            aria-hidden={true}
            className={htmlToggle ? 'accordion-icon accordion-icon--rotated' : 'accordion-icon accordion-icon--default'}
          />
        </div>
        {htmlToggle && (
          <div>
            The HyperText Markup Language or HTML is the standard markup language for documents designed to be displayed in a web browser.
          </div>
        )}
      </div>
      <div>
        <div onClick={() => setCssToggle(!cssToggle)}>
          CSS
          <span
            aria-hidden={true}
            className={cssToggle ? 'accordion-icon accordion-icon--rotated' : 'accordion-icon accordion-icon--default'}
          />
        </div>
        {cssToggle && (
          <div>
            Cascading Style Sheets is a style sheet language used for describing the presentation of a document written in a markup language such as HTML or XML.
          </div>
        )}
      </div>
      <div>
        <div onClick={() => setJsToggle(!jsToggle)}>
          JavaScript
          <span
            aria-hidden={true}
            className={jsToggle ? 'accordion-icon accordion-icon--rotated' : 'accordion-icon accordion-icon--default'}
          />
        </div>
        {jsToggle && (
          <div>
            JavaScript, often abbreviated as JS, is a programming language that is one of the core technologies of the World Wide Web, alongside HTML and CSS.
          </div>
        )}
      </div>
    </div>
  );
}
