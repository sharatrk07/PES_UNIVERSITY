import React, { Component } from 'react';
class Greetings extends Component {
  render() {
    const { name } = this.props; // Access props
    return (
      <div>
        <h1>Hello, {name}!</h1>
        <p>Welcome to React with Class Components.</p>
      </div>
    );
  }
}
export default Greetings;