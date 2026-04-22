import Button from "../../components/Button";
import { Link } from "react-router-dom";


export default function Langues() {
    return (
        <div>

            <h1 className="ml-5 mt-20 font-bold text-xl underline">Langues :</h1>

            <div className="mt-5">

                <div className="flags flex gap-20 items-center justify-center border border-dark">


                    <Link to="/france">
                        <img className="rounded-lg h-20 object-scale-down" src="./flags/france.png" alt="France Flag" />
                    </Link>


                    <Link to="/angleterre">
                        <img className="rounded-lg h-20 object-scale-down" src="./flags/angleterre.png" alt="England Flag" />
                    </Link>

                </div>

            </div>

        </div>

    )
}