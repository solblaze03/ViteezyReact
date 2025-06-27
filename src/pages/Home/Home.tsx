import { Link } from "react-router-dom";

export default function Home() {
    return (
        <>
            <div
                className="hero h-[78vh] bg-[url(https://th.bing.com/th/id/R.528299d44206fe6f7c9c8f7a230405fe?rik=wVHObFG6XV3dCQ&pid=ImgRaw&r=0)]"
            >
                <div className="hero-overlay"></div>
                <div className="hero-content text-neutral-content text-center">
                    <div className="max-w-md">
                        <h1 className="mb-5 text-5xl font-bold">Crea tu curriculum en segundos</h1>
                        <p className="mb-5">
                            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
                            quasi. In deleniti eaque aut repudiandae et a id nisi.
                        </p>
                        <button className="btn btn-primary" ><Link to="/DashBoard">Crear CV</Link></button>
                    </div>
                </div>
            </div>
        </>
    )
}