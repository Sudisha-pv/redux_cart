import React, { useEffect, useState } from 'react'
import {
  MDBCard,
  MDBCardBody,
  MDBCardTitle,
  MDBCardText,
  MDBCardImage,
  MDBBtn
} from 'mdb-react-ui-kit';
import { Link } from 'react-router-dom'; 
import useFetch from '../Hooks/useFetch';

function Home() {

  const[data,setData]=useState([])

const response=useFetch("https://dummyjson.com/products")
console.log(response)
console.log(data)

useEffect(()=>{
   setData(response.products)
},[response.products])

  return (
    <div >
      <div className='row'>
      {data?data.map((product)=>
      <div className='col'>
       <MDBCard style={{width:"250px",margin:"50px",boxShadow:"2px 4px 6px"}}>
      <MDBCardImage src={product.thumbnail} position='top' alt='...' />
      <MDBCardBody>
        <MDBCardTitle style={{fontSize:"25px",fontWeight:"bold",color:"black"}}>{product.title} 
<p style={{fontSize:"25px",fontWeight:"bold",color:"black"}}>{product.price}</p>
<p style={{fontSize:"25px",fontWeight:"bold",color:"black"}}>{product.availabilityStatus}</p>
</MDBCardTitle>
<Link to={`/view/${product.id}`}>
        <MDBBtn color="dark" href='#'>View Product</MDBBtn>
        </Link>
      </MDBCardBody>
    </MDBCard>
    </div>
    
):(
  "no products"
)}
</div>
    </div>
  )
}

export default Home