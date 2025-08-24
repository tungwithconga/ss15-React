import React, { Component } from 'react'
import Exercise01 from './components/Exercise01'
import Exercise02 from './components/Exercise02'
import Exercise03 from './components/Exercise02'
import Exercise04 from './components/Exercise02'
import Exercise05 from './components/Exercise02'

export default class App extends Component {
  render() {
    return (
      <div>
        <Exercise01 />
        <Exercise02 />
        <Exercise03 />
        <Exercise04 />
        <Exercise05 />
      </div>
    )
  }
}
