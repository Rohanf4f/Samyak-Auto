import { useEffect, useState } from "react";
import { getProducts } from "../../../api/productApi";

export const useProduct = ()=>{

    const [products, setProducts] = useState([]);

    useEffect(() => { getProducts().then(setProducts); }, []);


    return products;
}