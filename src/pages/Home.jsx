import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'


const Home = () => {
     const navigate=useNavigate()
   
  const [products,setProducts]=useState([])
  const [loading,setLoading]= useState(false)

 


  useEffect(()=>{
axios.get('https://fakestoreapi.com/products')
.then(res=>{
  setProducts(res.data)
setLoading(false)
})
.catch(err=>{console.error(err)
  setLoading(false)
  })
  },[])

  if(loading){
    return <h2 className='text-center mt-10'>Loading...</h2>
  }
     const handleClick=()=>{
    navigate("/cart")
  }


  return (
   
   <div className='min-h-screen p-2'>
     <Navbar/>
    <h1 className='text-3xl font-bold mb-5'>Our Products</h1>

    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
      {products.map(product=>(
        <div key={product.id} className="bg-white p-4 rounded shadow">
            <img src={product.image} alt={product.title}  className="h-40 w-full object-contain mb-2" />
        <h2>{product.title}</h2>
        <p>Rs{product.price}</p>
         <div className='flex justify-center mt-7'>
         <button className='bg-blue-500 p-3 text-l text-white rounded shadow hover:bg-blue-600 transition  ' onClick={handleClick}>Add to cart</button>
          </div>
        
          
      </div>
      ))}
     
          
     
    </div>
    
   </div>
  )
}

export default Home