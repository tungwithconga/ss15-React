import React, { Component } from 'react';

type StateType = {
  progress: number;
  displayProgress: number | null;
};

export default class ProgressForm extends Component<{}, StateType> {
  constructor(props: {}) {
    super(props);
    this.state = {
      progress: 0,
      displayProgress: null
    };
  }

  render() {
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      this.setState({
        progress: parseInt(event.target.value)
      });
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      this.setState({
        displayProgress: this.state.progress
      });
    };

    return (
      <div>
        <form onSubmit={handleSubmit}>
          <h3>
            Tiến độ hoàn thành:{" "}
            {this.state.displayProgress !== null
              ? `${this.state.displayProgress} %`
              : "%"}
          </h3>
          <input
            type="range"
            min="0"
            max="100"
            value={this.state.progress}
            onChange={handleChange}
          />
          <br /><br />
          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}
