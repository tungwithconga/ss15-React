import React, { Component } from 'react';

type StateType = {
  birthday: string;      
  displayBirthday: string; 
};

export default class BirthdayForm extends Component<{}, StateType> {
  constructor(props: {}) {
    super(props);
    this.state = {
      birthday: "",
      displayBirthday: ""
    };
  }

  render() {
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      this.setState({
        birthday: event.target.value
      });
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      this.setState({
        displayBirthday: this.state.birthday
      });
    };

    return (
      <div>
        <form onSubmit={handleSubmit}>
          <h3>
            {this.state.displayBirthday
              ? `Ngày sinh: ${this.state.displayBirthday}`
              : "Chưa có ngày sinh"}
          </h3>

          <label htmlFor="dob">Ngày sinh:</label><br />
          <input
            type="date"
            id="dob"
            name="dob"
            value={this.state.birthday}
            onChange={handleChange}
          /><br /><br />

          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}
