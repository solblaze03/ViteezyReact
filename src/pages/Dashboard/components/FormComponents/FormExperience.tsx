import {useState} from "react";
import type {EditorProps} from "../../types/EditorProps";
import {Experience} from "../../model/Experience";

export default function FormExperience({formField, setFormField}: EditorProps) {

    const [experience, setExperience] = useState(new Experience())

    return (
        <>

                <h2 className="font-bold text-2xl mt-5">Experiencia laboral</h2>
                <div className="divider divider-primary"></div>


                <div className="mb-5 w-full mt-2">
                    <p>Titulo</p>
                    <input type="text" className="input md:w-full lg:flex-1" placeholder="Titulo" value={experience.titleExperience}
                           onChange={e => setExperience({...experience, titleExperience: e.target.value})}/>
                </div>

                <div className="mb-5 w-full t-2">
                    <p>Empresa</p>
                    <input type="text" className="input md:w-full lg:flex-1" placeholder="Empresa" value={experience.company}
                           onChange={e => setExperience({...experience, company: e.target.value})}/>
                </div>

                <div className="flex flex-col lg:flex-row ">
                    <div className="mb-5 w-full mr-5">
                        <p>Fecha de inicio</p>
                        <input type="month" className="input md:w-full lg:flex-1" placeholder="Fecha de inicio" value={experience.startDate}
                               onChange={e => setExperience({...experience, startDate: e.target.value})}/>
                    </div>

                    <div className="w-full">
                        <p>Fecha de fin</p>
                        <input type="month" className="input md:w-full lg:flex-1" placeholder="Fecha de fin" value={experience.endDate}
                               onChange={e => setExperience({...experience, endDate: e.target.value})}/>
                    </div>

                </div>


            <p>Descripción</p>
            <textarea className="textarea w-full h-36 resize-none" value={experience.description}
                      onChange={e => setExperience({...experience, description: e.target.value})}></textarea>

            <button className="btn btn-secondary mt-5"
                    onClick={() => {
                        setFormField({
                            ...formField,
                            experience: [...formField.experience, experience],
                        });

                        setExperience(new Experience())
                    }

                    }>Guardar Experiencia
            </button>


        </>
    )
} 