import "./App.css";

function App() {
  const handleSubmit = async (e) => {
    console.log(e)
    e.preventDefault()

    const formData = new FormData(e.target);
    const username = formData.get("username");
    const password = formData.get("password");

    console.log("username:", username);
    console.log("password:", password);
    const response=await fetch("https://localhost:3000",{
      body:JSON.stringify({username,password}),
      method:"POST",
      headers:{
        "Constest-Type":"application/json",
      },
    });

    console.log("Form submitted:");
  };
  return (
    <>
      <div className="container">
        <h2>Login</h2>
        <form className="form" action="" onSubmit={handleSubmit}>
          <label htmlFor="username">Username:</label>
          <br />
          <input
            name="username"
            id="username"
            type="text"
            placeholder="Enter Username"
          />
          <br />
          <br />
          <label htmlFor="password">Password</label>
          <br />
          <input
            name="password"
            id="password"
            type="password"
            placeholder="Enter Password"
          />
          <br />
          <br />
          <button>Sign in</button>
          <p>
            Don't have an account? <a href="">Sign UP</a>
          </p>
        </form>
      </div>
    </>
  );
}

export default App;
