import { useEffect,useState } from "react";
import { getCars } from "../api/carsApi";

export const useCars = () => {
    const [cars, setCars] = useState([]);

    useEffect(() => {
        getCars().then((data) => {
            setCars(data);
        });
    }, []);

    return { cars };
};