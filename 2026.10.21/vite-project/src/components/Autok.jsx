import Auto from "./Auto.jsx";

export default function Autok({ autok, onDelete }) {
  return (
    <div>
      {autok.length > 0 &&
        autok.map((x) => (
          <Auto
            key={x.rendszam}
            {...x}
            onTorles={() => onDelete(x.rendszam)}
          />
        ))}
    </div>
  );
}
