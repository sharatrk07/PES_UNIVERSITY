import React, {Component} from 'react';

class HelloWorld extends Component {
render() {
//function HelloWorld(){
	const continents = ['Africa', 'America', 'Asia', 'Australia', 'Europe']; 
	const helloContinents = Array.from (continents, c => `Hello ${c}!`);
	const message= helloContinents.join(' ');
	
	return (
			<>
			<h1>{message}</h1>
			</>
			);
		}
	}
	
export default HelloWorld;