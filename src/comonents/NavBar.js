import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Badge } from 'react-bootstrap';


const NavBar = ({setCategories} ) => {
  return (
            <Navbar bg="info" data-bs-theme="light">
        <Container>
          <Navbar.Brand href="#home">
            <Badge bg='danger' className='p-3' >Polimer News</Badge>

          </Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link onClick={()=> setCategories('general') } >General</Nav.Link>
            <Nav.Link  onClick={()=> setCategories('business')}  > Business </Nav.Link>
            <Nav.Link  onClick={()=> setCategories('sports') } >Sports</Nav.Link>
            <Nav.Link  onClick={()=> setCategories('entertainment') } >Entertainment</Nav.Link>

          </Nav>
        </Container>
      </Navbar>
  )
}

export default NavBar
