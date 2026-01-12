import { createContext, useEffect, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const ProductContext = createContext();

export const ProductProvider = ({children}) => {
    const [ProductData,setProductData] = useState([]);
    const [MensWatch,setMensWatch] = useState([]);
    const [MixData,setMixData] = useState([]);
    const [womenData,setWomenData] = useState([]);
    const [fashionData,setFashionData] = useState([]);
    const [mensShirt,setMensShirt] = useState([])

    useEffect(() => {
       async function fecthData() {
         const data = await Promise.all([
            fetch("https://dummyjson.com/products/search?q=phone").then(res => res.json()),
            fetch("https://dummyjson.com/products/search?q=watch").then(res => res.json()),
            fetch("https://dummyjson.com/products/search?q=men").then(res => res.json()),
            fetch("https://dummyjson.com/products/search?q=women").then(res => res.json()),
            fetch("https://dummyjson.com/products/search?q=fashion").then(res => res.json()),
            fetch("https://dummyjson.com/products/search?q=shirt").then(res => res.json())
        ]) 
        setProductData(data[0].products)
        setMensWatch(data[1].products)
        setMixData(data[2].products)
        setWomenData(data[3].products)
        setFashionData(data[4].products)
        setMensShirt(data[5].products)
       }  
       fecthData()
    }, [])

    const allProducts = [
        ...ProductData.map(p => ({...p, uid:`phones-${p.id}`})),
        ...MensWatch.map(p => ({...p, uid:`watches-${p.id}`})),
        ...MixData.map(p => ({...p, uid:`mix-${p.id}`})),
        ...womenData.map(p => ({...p, uid:`womenData-${p.id}`})),
        ...fashionData.map(p => ({...p, uid:`fashionData-${p.id}`})),
        ...mensShirt.map(p => ({...p, uid:`mensShirt-${p.id}`}))
    ];
    
    return (
        <ProductContext.Provider value={{allProducts}}>
            {children}
        </ProductContext.Provider>
    )
}