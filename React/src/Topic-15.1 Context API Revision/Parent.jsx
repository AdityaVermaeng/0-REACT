import React from 'react'
import Child from './Child'
import ProductContext from './context/ProductContext'

const Parent = () => {
	const obj={
		id:1,
		name:"Samsung s26",
		price:87000
	}
	return (

		<div>
			<h2>Parent Component</h2>
			<ProductContext.Provider value={obj}>
				<Child />
			</ProductContext.Provider>
		</div>
	)
}

export default Parent
