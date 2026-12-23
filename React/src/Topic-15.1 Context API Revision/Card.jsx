import React from 'react'
import { useContext } from 'react';
import ProductContext from './context/ProductContext';

const Card = () => {
	const {id,name,price}= useContext(ProductContext);
	return (
		<div>
			<h4>Card component</h4>
			<h5>Product ID:{id}</h5>
			<h5>Product Name:{name}</h5>
			<h5>Product Price:{price}</h5>

		</div>
	)
}

export default Card
