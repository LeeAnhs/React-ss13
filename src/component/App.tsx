import React, { Component } from "react";

type State = {
  theme: "light" | "dark";
  language: "english" | "vietnamese";
};

class App extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      theme: "light",
      language: "vietnamese",
    };
  }

  render() {
    const { theme, language } = this.state;
    const isLight = theme === "light";
    const isVietnamese = language === "vietnamese";

    return (
      <div>
        <div
          style={{background: isLight ? "#fff" : "#000",color: isLight ? "#000" : "#fff",border: "2px solid #ddd",margin: 24,padding: 32,width: 600,fontWeight: 700,fontSize: 36,}}>
          Nền: {isLight ? "Sáng" : "Tối"}
          <br />
          Ngôn ngữ: {isVietnamese ? "Tiếng Việt" : "English"}
        </div>
      </div>
    );
  }
}

export default App;