import React from "react";
import IssueTable from "./IssueTable";
import IssueAdd from "./IssueAdd";
import IssueFilter from "./IssueFilter";
import issues from "../utils/Issues";

class IssueList extends React.Component {
  constructor() {
    super();
    this.state = { issues: [] };
    this.createIssue = this.createIssue.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  componentDidMount() {
    this.setState({ issues });
  }

  createIssue(issue) {
    issue.id = this.state.issues.length + 1;
    issue.created = new Date();
    const newIssues = [...this.state.issues, issue];
    this.setState({ issues: newIssues });
  }

  handleSubmit(e) {
    e.preventDefault();
    const form = document.forms.IssueAdd;
    const issue = {
      owner: form.owner.value,
      title: form.title.value,
      status: "New",
    };

    this.createIssue(issue);

    form.owner.value = "";
    form.title.value = "";
  }

  render() {
    return (
      <React.Fragment>
        <h1>Issue Tracker Application</h1>
        <hr />
        <IssueFilter />
        <hr />
        <IssueTable issues={this.state.issues} />
        <hr />
        <IssueAdd handleSubmit={this.handleSubmit} />
        <hr />
      </React.Fragment>
    );
  }
}

export default IssueList;