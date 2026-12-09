import Auto from "./Auto.jsx";

export default function Autok({ autok, onDelete }) {
  return (
      autok.length > 0 &&
        autok.map((x) => (
          <Auto
            key={x.rendszam}
            {...x}
            onTorles={() => onDelete(x.rendszam)}
          />
        ))
  );
}
