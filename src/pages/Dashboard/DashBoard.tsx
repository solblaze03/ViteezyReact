import { PDFViewer } from '@react-pdf/renderer'

import { useEffect, useMemo, useState } from 'react'
import CvPreview from './components/CvPreview'
import FormEditor from './components/FormEditor'
import { FormField } from './model/FormField'

export default function DashBoard(){

    const [ name , setName ] = useState<FormField>(new FormField())
    const [ debouncedName, setDebouncedName ] = useState(new FormField())

    useEffect( () => {
        const timeout = setTimeout( () => {
            setDebouncedName(name)
        }, 500) 

        return () => clearTimeout(timeout);
    }, [name] )

    const pdfDocument = useMemo( () => {

        return <CvPreview name={debouncedName}></CvPreview>
    }, [debouncedName] ) 

    return(
        <>
            <div className='flex flex-row'>
                <FormEditor formField={name} setFormField={setName}  ></FormEditor>
                <PDFViewer className='flex-1/6' showToolbar={false} >
                    {pdfDocument}
                </PDFViewer>
            </div>
        </>
    )
}