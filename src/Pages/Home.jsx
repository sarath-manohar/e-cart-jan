import React, { useEffect } from 'react'
import { Button, Card, Col, Row, Spinner } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { fetchProducts } from '../Redux/slice/productSlice'
import Header from '../Components/Header'
import { addToWishList } from '../Redux/slice/wishlistSlice'
import { addToCart } from '../Redux/slice/cartSlice'

function Home() {
    const dispatch =useDispatch()
    const {allProducts,loading,error}=useSelector(state=>state.productReducer)
    const{wishlist}=useSelector(state=>state.wishlistReducer)
    const cart = useSelector(state=>state.cartReducer)


    const handleWishList=(product)=>{
        const existingProduct = wishlist.find(item=>item.id==product.id)
        if(existingProduct){
            alert("items already exist")
        }else{
            dispatch(addToWishList(product))
            alert("item added")
        }

    }

    const handleCart=(product)=>{
        const existingProduct = cart.find(item=>item.id==product.id)
        if(existingProduct){
            dispatch(addToCart(product))
            alert("items added")
        }else{
            dispatch(addToCart(product))
            alert("item added")
        }

    }

    useEffect(()=>{
      dispatch(fetchProducts())
    },[])

console.log(allProducts);


    return (
       <>
        <Header insideHome/>
        <div style={{ marginTop: "100px" }} className='container-fluid'>
           {
            loading?<div className='text-center mt-5'>
                 <Spinner animation="border" variant="primary" />
            </div>:
           
           <Row>
               { allProducts.length>0?allProducts.map(product=>(
 <Col className='m-3' key={product?.id}>
 <Card style={{ width: '18rem' }}>
     <Link to={`/view/${product?.id}`}><Card.Img variant="top" src={product?.thumbnail} /></Link>
     <Card.Body>
         <Card.Title className='text-warning'>{product?.title.slice(0,10)}</Card.Title>
         <Card.Text>
         {product?.description.slice(0,50)}
         </Card.Text>
         <div className='d-flex justify-content-between'>
<Button className='btn btn-light'onClick={()=>handleWishList(product)} ><i className='fa-solid fa-heart text-danger '></i></Button>
<Button className='btn btn-light'onClick={()=>handleCart(product)} ><i className='fa-solid fa-cart-shopping text-info '></i></Button>
</div>
     </Card.Body>
 </Card>
</Col>
               )):null
               }
            </Row>}

        </div>
       
       </>
    )
}

export default Home
