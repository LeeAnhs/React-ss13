import React, { Component } from "react";

type User = {
  id: number;
  name: string;
  age: number;
};

type State = {
  users: User[];
};

class Exercise03 extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      users: [
        { id: 1, name: "John", age: 30 },
        { id: 2, name: "Mary", age: 25 },
        { id: 3, name: "Jane", age: 20 },
      ],
    };
  }

  render() {
    return (
      <div style={{ justifyContent: "center", display: "flex"}}>
        <table
          style={{ borderCollapse: "collapse", fontSize: 22 }}>
          <thead>
            <tr>
              <th style={{ border: "1px solid black", padding: 8 }}>Id</th>
              <th style={{ border: "1px solid black", padding: 8 }}>Name</th>
              <th style={{ border: "1px solid black", padding: 8 }}>Age</th>
            </tr>
          </thead>
          <tbody>
            {this.state.users.map((user) => (
              <tr key={user.id}>
                <td style={{ border: "1px solid black", padding: 8 }}>{user.id}</td>
                <td style={{ border: "1px solid black", padding: 8 }}>{user.name}</td>
                <td style={{ border: "1px solid black", padding: 8 }}>{user.age}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}

export default Exercise03;