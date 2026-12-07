import React from 'react';

const Contact= () =>
	{
		return (
			<div className='container' style={pageStyle}>
				<h4 className="center">Contact</h4>
				<p>My Contact page content is here</p>
			</div>
		)
	}

const pageStyle = {
	background: 'green',
	color: 'white',
	padding:'0.10rem'
}
export default Contact;