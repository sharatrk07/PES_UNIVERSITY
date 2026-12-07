import React from "react";

class Clock extends React.Component {
  constructor(props) {
    super(props);
    this.state = { date: new Date() };

    setInterval(() => {
      this.setTime();
    }, 1000);
  }

  setTime() {
    this.setState(() => ({
      date: new Date(),
    }));
  }

  render() {
    return (
      <div>
        <h1>Current time: {this.state.date.toLocaleTimeString()}</h1>
      </div>
    );
  }
}

export default Clock;