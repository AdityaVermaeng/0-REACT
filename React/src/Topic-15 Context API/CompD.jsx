import React from 'react'
import { useContext } from 'react';
import NameContext from './context/NameContext';

const CompD = () => {
	const username= useContext(NameContext);
	return (
		<div>
			<h4>CompD</h4>
			<h3>username: {username}</h3>
		</div>
	)
}

export default CompD
