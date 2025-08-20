import React, { Component } from "react";
import Children_Comp from "./Children_Comp";

type State = {
  name: string;
};

class Parent_Comp extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      name: "Nguyễn Văn Nam",
    };
  }

  render() {
    return (
      <div>
        <h1>
          Họ và tên bên component cha: <b>{this.state.name}</b>
        </h1>
        <Children_Comp name={this.state.name} />
      </div>
    );
  }
}

export default Parent_Comp;