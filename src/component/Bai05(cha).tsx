import React, { Component } from "react";
import Bai05Con from "./Bai05(con)";

type Product = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

type State = {
  product: Product;
};

class Bai05Cha extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      product: {
        id: 1,
        name: "Rau má",
        price: 36000,
        quantity: 36,
      },
    };
  }

  render() {
    return (
      <div>
        <Bai05Con product={this.state.product} />
      </div>
    );
  }
}

export default Bai05Cha;