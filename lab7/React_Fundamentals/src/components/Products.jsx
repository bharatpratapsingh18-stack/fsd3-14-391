const Products = () => {
    const [products,setProducts] = useState([]);
    const loadProducts = async() => {
        try{
            const res = await fetch("https://dummyjson.com/quotes");
            const data = await res.json();
            setProducts(data);
            console.log(data);
        }catch(error){
            console.log("Error:",error);
        }
    };
    useEffect(()=>{
        loadProducts();

    },[])
  return (
    <>
    <h1>Total {products.total}Producs Foundt</h1>
    {
      product[0].title
    }
    </>
  )
}

export default Products