type NotaProps = { 
    nota: string
    borrarNota: () => void 
}

export const Nota = ({ nota, borrarNota }: NotaProps) => {
    return (
        <div className="note">
            <span className="nota-texto">{nota}</span>
            <button 
                className="btn-eliminar" 
                onClick={borrarNota}
            >
                Borrar
            </button>
        </div>
    )
}