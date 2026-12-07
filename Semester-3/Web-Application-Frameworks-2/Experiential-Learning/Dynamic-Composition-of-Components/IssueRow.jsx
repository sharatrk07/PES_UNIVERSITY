import React, {Component} from 'react';

class IssueRow extends Component {
	render() {
		const issue = this.props.issue;
	return (
		<tr>
			<td>{issue.id}</td>
			<td>{issue.status}</td>
			<td>{issue.owner}</td>
			<td>{issue.created.toDateString()}</td>
			<td>{issue.effort}</td>
			<td>{issue.completionDate ? 
			issue.completionDate.toDateString() : ''}</td>
			<td>{issue.title}</td>
		</tr>

		);
	}
	
}
export default IssueRow;



	//const style = this.props.rowStyle; 
	
	//	<tr>
	//	<td style={style}>{this.props.issue_id}</td>
	//	 <td style={style}>{this.props.issue_title}</td>
	//	<td style={style}>{this.props.children}</td>
	//	</tr>
	