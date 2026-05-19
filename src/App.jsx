import "./styles/main.scss";
import ContactForm from "./components/ContactForm";

const features = [
  { id: 1, title: "Accessibility", body: "ARIA roles, labels, and keyboard navigation built-in." },
  { id: 2, title: "SCSS BEM", body: "Block-Element-Modifier keeps styles structured and scalable." },
  { id: 3, title: "ESLint + jsx-a11y", body: "Linting enforces accessibility rules at development time." },
];

function Card({ title, body }) {
  return (
    <article className="card" aria-label={title}>
      <h2 className="card__title">{title}</h2>
      <p className="card__body">{body}</p>
      <button className="card__btn" type="button" aria-label={`Learn more about ${title}`}>
        Learn more
      </button>
    </article>
  );
}

export default function App() {
  return (
    <main className="app" role="main">
      <h1 className="app__title">React + SCSS + A11y</h1>
      <div className="app__grid" role="list">
        {features.map((f) => (
          <div role="listitem" key={f.id}>
            <Card title={f.title} body={f.body} />
          </div>
        ))}
      </div>
      <ContactForm onSubmit={(data) => console.log(data)} />
    </main>
  );
}
