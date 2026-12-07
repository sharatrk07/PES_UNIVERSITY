import React, {Component} from 'react';

export default class BorderWrap extends Component {
	render() {
const borderedStyle = 
{border: "1px dotted gold", padding: 2, margin:5}; 
	return (
			<div style={borderedStyle}>
				<h3>{this.props.children}</h3>
			</div>
			);
	}
}
//export default BorderWrap;

