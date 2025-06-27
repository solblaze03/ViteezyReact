export default function FormEditor( { setName } : { setName: (name : string) => void  }  ){
    return (

        

        <>
            <div className="flex-1 h-screen flex flex-col items-center p-5 bg-amber-200 overflow-auto">
                <input type="text" className="input m-5" placeholder="Nombre" onChange={e => setName(e.target.value)}/>

                <input type="text" className="input" placeholder="Correo"/>
                
            </div>
        </>
    )
}