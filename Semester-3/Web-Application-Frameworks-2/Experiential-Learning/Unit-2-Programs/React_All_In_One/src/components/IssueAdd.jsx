import React from "react";
class IssueAdd extends React.Component {
  render() {
    return (
      <form name="IssueAdd" onSubmit={this.props.handleSubmit}>
        <input type="text" name="owner" placeholder="Owner" />
        <input type="text" name="title" placeholder="Title" />
        <button type="submit">Add</button>
      </form>
    );
  }
}

export default IssueAdd;