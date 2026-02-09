import { useState, useRef } from "react";
import { ListaNotas } from './ListaNotas';

export const NotasApp = () => {
    const [nuevaNota, setNuevaNota] = useState<string>('')
    const [listaNotas, setListaNotas] = useState<string[]>([])
    const textareaRef = useRef<HTMLTextAreaElement | null>(null)

    const handleAddNote = () => {
        if (nuevaNota.trim() === '') return
        setListaNotas(notasAnteriores => [...notasAnteriores, nuevaNota])
        setNuevaNota('')

        if (textareaRef.current) {
            textareaRef.current.style.height = "auto"
        }
    }

    const handleBorrarNota = (index: number) => {
        setListaNotas(notas => notas.filter((_, i) => i !== index))
    }

    return (
        <div className="app-container">
            <div className="notas-app">
                <header className="app-header">
                    <div className="header-content">
                        <h1>Lista de Notas</h1>
                    </div>
                    <div className="contador">
                        <span>{listaNotas.length}</span>
                        <span className="contador-texto">
                            {listaNotas.length === 1 ? 'nota' : 'notas'}
                        </span>
                    </div>
                </header>

                <div className="formulario-container">
                    <div className="form-note">
                        <textarea
                            ref={textareaRef}
                            value={nuevaNota}
                            onChange={(e) => { 
                                setNuevaNota(e.target.value)
                                e.target.style.height = "auto"
                                e.target.style.height = `${e.target.scrollHeight}px`
                            }}
                            placeholder="Escribe tu nota aquí..."
                            rows={1}
                            className="input-nota"
                        />
                        <button 
                            onClick={handleAddNote}
                            disabled={nuevaNota.trim() === ''}
                            className="btn-agregar"
                        >
                            Agregar Nota
                        </button>
                    </div>
                </div>

                {listaNotas.length === 0 ? (
                    <div className="lista-vacia">
                        <p>No hay notas aún</p>
                        <span>Comienza agregando tu primera nota</span>
                    </div>
                ) : (
                    <ListaNotas listaNotas={listaNotas} borrarNota={handleBorrarNota} />
                )}
            </div>
        </div>
    )
}