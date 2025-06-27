import { PDFViewer } from '@react-pdf/renderer'

import { useEffect, useMemo, useState } from 'react'
import CvPreview from './components/CvPreview'
import FormEditor from './components/FormEditor'

export default function DashBoard(){

    const [ name , setName ] = useState<string>("")
    const [ debouncedName, setDebouncedName ] = useState("")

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
                <FormEditor setName={setName} ></FormEditor>
                <PDFViewer className='flex-1'  showToolbar={false}>
                    {pdfDocument}
                </PDFViewer>
            </div>
        </>
    )
}