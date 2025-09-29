import React from 'react'
import { MDBTable, MDBTableHead, MDBTableBody } from 'mdb-react-ui-kit';
import { MDBBtn } from 'mdb-react-ui-kit';
import { MdDelete } from "react-icons/md";
import { useDispatch, useSelector } from 'react-redux';
import { decrementCart, deleteFromCart, incrementCart } from '../redux/Slices/cartSlice';
import { Link } from 'react-router-dom';

function Cart() {

  const cart = useSelector((state)=>state.cart)
  console.log(cart);

  const dispatch = useDispatch()
  
  return (
    <div>
   <div style={{display:'flex',justifyContent:'space-around'}}>
   <MDBTable style={{ width: '900px', marginLeft: '50px', marginTop:'50px' ,boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)'}} >
      <MDBTableHead>
        <tr>
          <th scope='col'>#</th>
          <th scope='col'>Title</th>
          <th scope='col'>Image</th>
          <th scope='col'>Quantity</th>
          <th scope='col'>Price</th>
          <th scope='col'>Action</th>
         
        </tr>
      </MDBTableHead>
      <MDBTableBody>
        {
          cart.length>0? cart.map(product=>(
            <tr>
            <th scope='row'>{product.id}</th>
            <td>{product.title}</td>
            <td><img style={{width:'30px',height:'30px'}} src={product.thumbnail} alt="" /></td>
            <td className='d-flex justify-content-evenly'>
         
          <MDBBtn  onClick={() => dispatch(decrementCart(product.id))} >-</MDBBtn>
          <input type="text" value={product.quantity} readOnly style={{width:'30px'}} />
          <MDBBtn  onClick={() => dispatch(incrementCart(product.id))} >+</MDBBtn>
         
            </td>
            <td>{product.taotalPrice}</td>
            <td>
    <MdDelete onClick={()=>dispatch(deleteFromCart(product.id))} style={{ cursor: 'pointer', color: 'red', fill: 'red', width: '20px', height: '20px' }} />
  </td>
  
          </tr>
          )) :""
        }
        

        <tr>
          <td>
          <div style={{display:'flex',justifyContent:'space-between'}}>
          <MDBBtn style={{backgroundColor:'orange',height:'50px'}}>empty cart</MDBBtn>
         <Link to={'/'}>
         <MDBBtn style={{backgroundColor:'green',marginLeft:'20px'}}>shop more</MDBBtn>
         </Link>
          </div>
          </td>
          
          
        </tr>
       
      
      </MDBTableBody>
    </MDBTable>

    <div style={{width:'300px',height:'120px',boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',marginTop:'50px'}}>
      <h4 style={{marginTop:'10px',marginLeft:'20px'}}>  Total Amount : $
                            {cart.reduce((total, product) => total + product.taotalPrice, 0).toFixed(
                                2
                            )}</h4> <br />
      <MDBBtn style={{backgroundColor:'green',marginLeft:'100px'}}>CHECKOUT</MDBBtn>
    </div>
   </div>
    </div>
  )
}

export default Cart