import React, { Component } from 'react'

type StateType = {
    color: string;
    displayColor: string; 
}
export default class Exercise02 extends Component<{}, StateType> {
    constructor(props: {}) {
        super(props);
        this.state = {
            color: "",
            displayColor:""
        };
    }
  render() {
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({
            color: event.target.value
        });
    }
    const colorName = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        console.log(this.state.color);
        this.setState({
            displayColor: this.state.color
        });
    }
    return (
      <div>
        <form action="" onSubmit={colorName}>
            <h1>Color:{this.state.displayColor}</h1>
            <label htmlFor="">Màu sắc</label><br />
            <input type="color" name='color' onChange={handleChange} /><br />
            <button type='submit'>Submit</button>
        </form>
      </div>
    )
  }
}
