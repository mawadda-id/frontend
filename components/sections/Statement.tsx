import { statement } from "@/lib/content";

/** The page's one statement (dealt moment: word-highlight). Its words turn to ink as they are read. */
export function Statement() {
  return (
    <section className="section statement" id={statement.id} data-moment="word-highlight" aria-label={statement.label}>
      <div className="wrap">
        <p className="t-label">{statement.label}</p>
        <p className="mo-wh__text">
          {statement.before}
          <strong>{statement.strong}</strong>
        </p>
        <div className="statement__stat">
          <p>{statement.stat}</p>
          <p className="t-small">{statement.source}</p>
        </div>
      </div>
    </section>
  );
}
