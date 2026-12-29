import Home from "../component/home/Home.jsx";
import Portfolio from "../component/portfolio/Portfolio.jsx";


const RoutesConfig = [

    {
        path: "/",
        element: <Home/>

    },

    // The previous portfolio, kept for reference while the redesign is reviewed
    {
        path: "/classic",
        element: <Portfolio/>

    },

]


export default RoutesConfig
