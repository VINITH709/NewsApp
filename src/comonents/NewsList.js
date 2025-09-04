import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import myImage from '../Banner.png';

const NewsList = ({title,description,src,url} ) => {

  return (
    <Card  className='mb-3 d-inline-block mx-3 my-3 px-3 py-3' style={{ width: '470px' }}>
      <Card.Img style={{height:'200px', width:'300' }} variant="top" src={src ? src:myImage } />
      <Card.Body>
        <Card.Title>{title.slice(0,60) }</Card.Title>
        <Card.Text>
        {description? description.slice(0,80): 'Chinese authorities have detained senior diplomat Liu Jianchao for a probe, the Wall Street Journal reported, citing people familiar with the matter.' }
        </Card.Text>
        <Button variant="primary"href={url}  >Read More...</Button>
      </Card.Body>
    </Card>
  );
}


  

export default NewsList
