// Convierte los fragmentos marcados con **texto** en <strong> sin interpretar HTML.
export function RichText({ text }: { text: string }) {
  return text.split("**").map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-medium text-fg">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}
