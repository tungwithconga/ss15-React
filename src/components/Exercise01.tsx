import React, { Component } from 'react'
type StateType = {
    email: string;
}
export default class Exercise01 extends Component<{},StateType> {
    constructor(props: {}) {
        super(props);
        this.state = {
            email: "",
        }
    }
    
  render() {
   const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({
            email: event.target.value
        });
    }
    const submit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault(); 
        console.log(this.state);
    }
    return (
      <div>
        <form action="" onSubmit={submit}  >
            <label htmlFor="">Email</label>
            <input type="text" name='email' onChange = {handleChange}/>
            <button type="submit">Submit</button>
        </form>
      </div>
    )
  }
}
