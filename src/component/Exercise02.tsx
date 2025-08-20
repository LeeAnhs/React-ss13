import React, { Component } from "react";

type State = {
  id: number;
  name: string;
  birthday: string;
  address: string;
}

class Exercise02 extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      id: 1,
      name: "Rau Văn Má",
      birthday: "36/36/3636",
      address: "Thanh Hoá"
    };
  }

  render() {
    return (
      <div>
        <h3 style={{ marginLeft: "40%", fontSize: 38 }}>Thông tin cá nhân</h3>
        <p style={{ marginLeft: "40%", fontSize: 15 }}>ID: {this.state.id}</p>
        <p style={{ marginLeft: "40%", fontSize: 15 }}>Họ và tên: {this.state.name}</p>
        <p style={{ marginLeft: "40%", fontSize: 15 }}>Ngày sinh: {this.state.birthday}</p>
        <p style={{ marginLeft: "40%", fontSize: 15 }}>Địa chỉ: {this.state.address}</p>
      </div>
    );
  }
}

export default Exercise02;
