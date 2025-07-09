import type { FormField } from "../model/FormField";

export type EditorProps = {
    formField: FormField;
    setFormField: React.Dispatch<React.SetStateAction<FormField>>
}