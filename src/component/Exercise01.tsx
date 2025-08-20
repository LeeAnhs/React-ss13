import React, { Component } from "react";

interface Exercise01State {
  name: string;
}

class Exercise01 extends Component<{}, Exercise01State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      name: "Nguyễn Minh Sơn",
    };
  }

  render() {
    return (
      <div>
        <h1 style={{ textAlign: "center", marginTop: 100, fontSize: 48 }}>
          Họ và tên: <b>{this.state.name}</b>
        </h1>
      </div>
    );
  }
}

export default Exercise01;