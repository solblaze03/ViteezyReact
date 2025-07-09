import type { EditorProps } from "../../types/EditorProps";

export default function FormAboutMe({ formField, setFormField }: EditorProps){
    return (
        <>
            
            <h2 className="font-bold text-2xl mt-5">Sobre mi</h2>
            <div className="divider divider-primary"></div>
            <textarea className="textarea w-full h-36 resize-none" onChange={e => setFormField({ ...formField,aboutMe : e.target.value })}></textarea>



            
        </>
    )
}