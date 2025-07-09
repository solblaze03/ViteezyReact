import type { EditorProps } from "../../types/EditorProps";

export default function FormHeader ({ formField, setFormField }: EditorProps) {
    return(
    < >
         
                <h2 className="font-bold text-2xl">Encabezado</h2>
                <div className="divider divider-primary"></div>
                <div className="flex flex-col lg:flex-row">

                    <div className="mb-5 w-full m-2">
                        <p >Nombre completo</p>
                        <input type="text" className="input md:w-full lg:flex-1" placeholder="Nombre" onChange={e => setFormField({ ...formField, name: e.target.value })} />
                    </div>

                    <div className="w-full m-2">
                        <p>Correo</p>
                        <input type="text" className="input md:w-full lg:flex-1" placeholder="Correo" onChange={e => setFormField({ ...formField, email: e.target.value })} />
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row">
                    <div className="mb-5 w-full m-2">
                        <p >Teléfono</p>
                        <input type="text" className="input md:w-full lg:flex-1" placeholder="Teléfono" onChange={e => setFormField({ ...formField, phone: e.target.value })} />
                    </div>

                    <div className="w-full m-2">
                        <p>Ubicación</p>
                        <input type="text" className="input md:w-full lg:flex-1" placeholder="Ubicación" onChange={e => setFormField({ ...formField, location: e.target.value })} />
                    </div>
                </div>



            
    </>)
}