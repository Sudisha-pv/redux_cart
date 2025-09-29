import React from 'react'
import {
  MDBCard,
  MDBCardBody,
  MDBCardTitle,
  MDBCardText,
  MDBCardImage,
  MDBBtn,
  MDBRipple
} from 'mdb-react-ui-kit';
import { MdRemoveShoppingCart } from "react-icons/md";
import { FaShoppingCart } from "react-icons/fa";
import {Link} from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux';
import { deleteFromWishlist } from '../redux/Slices/wishlistSlice';
import { addToCart } from '../redux/Slices/cartSlice';

function Wishlist() {

  const cart = useSelector(state=>state.cart)

const wishlist = useSelector(state=>state.wishlist)
console.log(wishlist);

const dispatch = useDispatch()

const handleAddToCart = (item)=>{
  const existingProduct = cart.find((product)=>product.id===item.id)
  if(existingProduct){
      alert("Product already in the cart")
  }
  else{
      dispatch(addToCart(item))
      alert("product added")
  }
}




  return (
    <div style={{ marginBottom: '50px',marginTop:'50px' }}> 
{
  wishlist.length>0?
  wishlist.map((item)=>(


    
      <div style={{ display: 'flex', justifyContent: 'left', marginTop: '20px' }}>
        
      <MDBCard style={{ maxWidth: '250px',maxHeight:'450px',boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)'  }}>
        <MDBRipple rippleColor="light" rippleTag="div" className="bg-image hover-overlay">
          <MDBCardImage
            src={item.thumbnail}
            fluid
            alt="..."
          />
          <a>
            <div
              className="mask"
              style={{ backgroundColor: 'rgba(251, 251, 251, 0.15)' }}
            ></div>
          </a>
        </MDBRipple>
        <MDBCardBody>
        <MDBCardTitle style={{textAlign:'center'}}>{item.title}</MDBCardTitle>
        <div style={{marginLeft:'50px'}}>
            
        <MdRemoveShoppingCart onClick={()=>dispatch(deleteFromWishlist(item.id))
          
        } style={{ width: '30px', height: '30px', cursor: 'pointer', marginRight: '15px' }} />
          <FaShoppingCart onClick={()=>handleAddToCart(item)} style={{ width: '30px', height: '30px', cursor: 'pointer' }} />
        </div>
        </MDBCardBody>
      </MDBCard> 
    </div>

  ))

  : " "
}

    <div style={{marginTop:'50px'}}>

    
    {
      wishlist.length==0 &&
      <div>
      <img style={{marginLeft:'400px',width:'400px',height:'400px'}} src="https://img.freepik.com/free-vector/supermarket-shopping-cart-concept-illustration_114360-22408.jpg" alt="" />

     <div style={{textAlign:'center'}}>
     <h2>your wishlist is empty</h2>
    <Link to={'/'}> <MDBBtn>Shop More</MDBBtn></Link>
     </div>
    </div>
    }
    </div>
    </div> 
  )
}

export default Wishlist