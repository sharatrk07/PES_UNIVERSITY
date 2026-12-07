import React, {Component} from 'react';
import IssueRow from '../components/IssueRow';
//import BorderWrap from '../components/BorderWrap';

class IssueTable extends Component {

render() {
	
	const issueRows = this.props.issues.map(issue =>
	<IssueRow key={issue.id} issue={issue} />)

	/*const rowStyle = 
	{border: "1px solid silver", padding: 6}; */
	return(
		<fragment>
		{/*
		<BorderWrap>
		Child Prop Element Displaying
		</BorderWrap> */}
		<h4>Placeholder from Table</h4>
		<table className="bordered-table">
		<thead>
		<tr>
			<th>Id</th>
			<th>Status</th>
			<th>Owner</th>
			<th>Created</th>
			<th>Effort</th>
			<th>Completion Date</th>
			<th>Title</th>
			</tr>
			</thead>
		<tbody>{issueRows}</tbody>
		</table>


		{/*
		<table style={{borderCollapse: "collapse"}}>
			<thead>
				<tr>
				<th style={rowStyle}>ID</th>
				<th style={rowStyle}>Title</th>
				</tr>
			</thead>
			<tbody>
			{issueRows}
	
			<IssueRow  rowStyle={rowStyle} 
			           issue_id={1} >
			           Error in console 
		  	           {/*issue_title="Error in console" > 
			            somehow pass Issue 1 data to this } 
			 </IssueRow>
			<IssueRow rowStyle={rowStyle} 
			           issue_id={2}>
			           <div>Missing <b>Buttom</b> Border</div>
		
			           {/*issue_title="Missing Buttom Border" >
			             somehow pass Issue 2 data to this } 
			</IssueRow>
			*/}
	
			</fragment>
			
			
			);
	}
}
export default IssueTable;