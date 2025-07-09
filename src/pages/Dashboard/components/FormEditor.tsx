
import FormHeader from "./FormComponents/FormHeader";
import type { EditorProps } from "../types/EditorProps";
import FormAboutMe from "./FormComponents/FormAboutMe";
import FormExperience from "./FormComponents/FormExperience";



export default function FormEditor({ formField, setFormField }: EditorProps) {
    return (



        <>
            <div className="flex-1 h-screen flex flex-col p-7 overflow-auto">
                <FormHeader formField={formField} setFormField={setFormField}></FormHeader> 
                <FormAboutMe formField={formField} setFormField={setFormField}></FormAboutMe>
                <FormExperience formField={formField} setFormField={setFormField}></FormExperience>
           </div>
        </>
    )
}