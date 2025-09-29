import React from 'react';
import {
  MDBContainer,
  MDBNavbar,
  MDBNavbarBrand,
  MDBInput
} from 'mdb-react-ui-kit';
import { MdFavorite } from "react-icons/md";
import { FaShoppingCart } from "react-icons/fa";
import { Link } from 'react-router-dom';

function Header() {
  return (
    <div>
      <MDBNavbar light bgColor="light">
        <MDBContainer fluid>
          <MDBNavbarBrand href="#">
            <img
              src="https://img.freepik.com/premium-vector/shopping-cart-icon-isolated-white-background-vector-illustration_736051-305.jpg"
              height="30"
              alt="Shopping Cart Icon"
              loading="lazy"
            />
            <h1>Daily Cart</h1>
          </MDBNavbarBrand>
          <div style={{ display: 'flex', alignItems: 'center', marginLeft: 'auto', marginRight: '30px' }}>
            <MDBInput label="Search Product" id="form1" type="text" style={{ marginRight: '15px' }} />
           <Link to='/wishlist'><MdFavorite style={{ width: '30px', height: '30px', cursor: 'pointer', marginLeft: '20px' }} /></Link>
            <Link to='/cart'><FaShoppingCart style={{ width: '30px', height: '30px', cursor: 'pointer',marginLeft: '10px' }} /></Link>
          </div>
        </MDBContainer>
      </MDBNavbar>
    </div>
  );
}

export default Header;
