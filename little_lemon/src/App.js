import './App.css';

function App() {
  return (
    <div className="App">
      <nav>
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Menu</li>
          <li>Reservations</li>
          <li>Order Online</li>
          <li>Login</li>
        </ul>
      </nav>
      <main>
        <section className="hero">
          <div>
            <h1>Little Lemon</h1>
            <h2>Chicago</h2>
            <p>
              We are a family owned <span>Mediterranean</span> restaurant,
              focused on traditional recipes served with a modern twist.
            </p>
          </div>
          <img src="/lemon.svg" alt="Little Lemon logo" />
        </section>
        <section>
          <h3>Specials</h3>
          <h4>Greek salad</h4>
          <h5>Bruschetta</h5>
          <h6>Lemon dessert</h6>
          <p>Fresh ingredients, <span>made daily</span>.</p>
        </section>
      </main>
    </div>
  );
}

export default App;
