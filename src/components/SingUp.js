import React from 'react'

export default function SingUp(props) {
  return (
  <form onSubmit={props.handlesingup}>
    <div>
      <div className="mb-3 ">
        <label htmlfor="exampleInputEmail1" className="form-label" >
          First Name
        </label>
        <input
          type="email"
          className="form-control"
          id="exampleInputEmail1"
          aria-describedby="emailHelp"
        /></div>
      <div className="mb-3 ">
        <label htmlfor="exampleInputEmail1" className="form-label">
          Last Name
        </label>
        <input
          type="email"
          className="form-control"
          id="exampleInputEmail1"
          aria-describedby="emailHelp"
        /></div>
        </div>
      <div className="mb-3">
        <labelhtml htmlfor="exampleInputEmail1" className="form-label">
          Email address
        </labelhtml>
        <input
          type="email"
          className="form-control"
          id="exampleInputEmail1"
          aria-describedby="emailHelp"
        />
        <div id="emailHelp" className="form-text">
         
        </div>
      </div>
      <>
      <div className="mb-3">
        <label htmlfor="exampleInputPassword1" className="form-label">
          Password
        </label>
        <input
          type="password"
          className="form-control"
          id="exampleInputPassword1"
        />
      </div>
      <div className="mb-3">
        <label htmlfor="exampleInputPassword1" className="form-label">
          Confirm Password
        </label>
        <input
          type="password"
          className="form-control"
          id="exampleInputPassword1"
        />
      </div>
      </>
      <div className="mb-3 form-check">
        <input type="checkbox" className="form-check-input" id="exampleCheck1" />
        <label className="form-check-label" htmlfor="exampleCheck1">
          Remember me 
        </label>
      </div>
      <button type="submit" className="btn btn-primary" >
        Submit
      </button>
    </form>
  )
}
