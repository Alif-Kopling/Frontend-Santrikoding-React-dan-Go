import type { FC } from "react";
import { Link } from "react-router";

const Home: FC = () => {
    return (
        <div className="p-5 mb-4 bg-light rounded-5 shadows-sm">
            <div className="container-fluid py-5">
                <h1 className="display-5 fw-bold">5 REBU??</h1>
                <p className="col-md-12 fs-4">Motto kami AMSSRBLHGSHARKM</p>
                <hr />
                <Link to="/register" className="btn btn-primary btn-lg me-3">REGISTER</Link>
                <Link to="/login" className="btn btn-secondary btn-lg">LOGIN</Link>
            </div>
        </div>
    )
}

export default Home;