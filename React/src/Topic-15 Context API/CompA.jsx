import React from 'react'
import CompB from './CompB'
import NameContext from './context/NameContext'

const CompA = () => {
	const username= "Virat Kohli";
	return (

		<div>
			<h2>CompA</h2>
				<NameContext.Provider value={username}>
				<CompB />
			</NameContext.Provider>
		</div>
	)
}

export default CompA
