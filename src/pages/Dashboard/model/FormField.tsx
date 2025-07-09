import { Education } from "./Education";
import { Experience } from "./Experience";

export class FormField {
    name: string = '';
    email: string = '';
    phone: string= '';
    location: string = '';

    aboutMe: string = ''

    experience : Experience[] = []

    education: Education[] = []




}