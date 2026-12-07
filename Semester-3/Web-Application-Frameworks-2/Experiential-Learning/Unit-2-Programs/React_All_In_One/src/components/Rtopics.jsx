import React from "react";

class Rtopics extends React.Component {
  static defaultProps = {
    testTopics: [
      "React Js",
      "Node.Js",
      "Components",
      "ES6",
      "LifeCycleMethods",
      "Event Handlers",
      "Routers",
      "React Hooks",
    ],
  };

  constructor(props) {
    super(props);

    this.state = {
      testName: "ReactJs Test",
      showTopics: false, // Track whether to show or hide topics
    };

    this.toggleTopics = this.toggleTopics.bind(this);
  }

  // Method to toggle the topics
  toggleTopics() {
    this.setState((prevState) => ({
      showTopics: !prevState.showTopics,
    }));
  }

  // Method to render the list of topics
  listOfTopics() {
    return (
      <ul>
        {this.props.testTopics.map((topic, index) => (
          <li key={index}>{topic}</li>
        ))}
      </ul>
    );
  }

  render() {
    return (
      <div>
        <h2>Test Information</h2>
        <p>{this.state.testName}</p>

        {/* Conditionally render topics */}
        {this.state.showTopics && (
          <div>
            <h3>Test Topics:</h3>
            {this.listOfTopics()}
          </div>
        )}

        {/* Toggle button */}
        <button onClick={this.toggleTopics}>
          {this.state.showTopics ? "Hide Topics" : "Show Topics"}
        </button>
      </div>
    );
  }
}

export default Rtopics;