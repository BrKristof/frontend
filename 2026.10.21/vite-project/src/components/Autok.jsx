import Auto from "./Auto.jsx"

export default function Autok({ autok, onDelete }){
    return (
        autok.map(x => <Auto key={x.rendszam} {...x} onTorles={() => onDelete(x.rendszam)} />)
    )
}
