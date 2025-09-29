import React, { useState } from 'react'
import { MDBBtn } from 'mdb-react-ui-kit';
import { useParams } from 'react-router-dom';
import useFetch from '../Hooks/useFetch';
import { useDispatch, useSelector } from 'react-redux';
import { addToWishlist } from '../redux/Slices/wishlistSlice';

function ViewProduct() {
  // const params = useParams()
  // console.log(params)


  const {id} =useParams()
  console.log(id)

  

  const wishlist = useSelector((state)=>state.wishlist)

  const dispatch = useDispatch()


 const handleAddToWishlist=()=>{
  const existinProduct = wishlist.find((item)=>item.id===response.id)
  if(existinProduct){
    alert("product already existing")
  }
  else{
    dispatch(addToWishlist(response))
    alert("product added successfully")
  }
 }

  const response=useFetch(`https://dummyjson.com/products/${id}`)
  console.log(response)

  return (
    <div style={{marginTop:'50px',marginBottom:'50px'}}>
      <div className="row">
        <div className="col-6">
          <img style={{width:'360px',height:'360px',marginLeft:'150px'}} src={response.thumbnail} alt="" />

          <div style={{display:'flex',justifyContent:'space-around'}}>
          <MDBBtn onClick={handleAddToWishlist}>Add to Wishlist</MDBBtn>
          <MDBBtn>Add to Cart</MDBBtn>
          </div>
        </div>
        <div className="col-6">
          <h6>PID:{response.id}</h6>
          <h3>{response.title}</h3>
          <p style={{color:'red'}}>{response.price}</p>
          <h4 style={{color:'green'}}>Brand:{
           response.brand}</h4>
          <h4>Category:{response.category}</h4>
          <p>Descripttion:{response.description}</p>
          <h5 style={{color:'blue'}}>Client Reviwe</h5>
          <div style={{width:'450px',height:'80px',boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',}}>
         <div style={{marginLeft:'20px'}}>
         <p>:Very Satisfied! </p>
         <p> Rating:{response.rating}</p>
         </div>
          </div>
       

        </div>
      </div>
    </div>
  )
}

export default ViewProduct