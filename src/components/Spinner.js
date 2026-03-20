import React, { Component } from 'react'
import '../App.css';
import loading from "./Spinner@1x-1.0s-200px-200px.gif";
export default class Spinner extends Component {
  render() {
    return (
      <div className="text-center">
        <img className="my-3" src={loading} alt='loading'/>
      </div>
    )
  }
}
