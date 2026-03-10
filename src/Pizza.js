import './App.css';
function PizzaApp () {
return (
  <div className='main'>
    <Header />
    <Menu />
    <Footer />

  </div>
)
};

function Pizza() {
  return (
    <div>
      <img src="pizzas/P1.jpg" alt="Nyc"/>
      <h3>Nyc Pizza</h3>
      <p>This is a special Pizza in Nyc</p>
    </div>
  )
};

function Header() {
  return (
    <header>
      <h1>Fast Pizza</h1>
    </header>
  )
};

function Menu () {
  return (
    <div>
      <Pizza />
      <Pizza />
      <Pizza />
      <Pizza />
      <Pizza />
      <Pizza />
    </div>
  )
};

function Footer () {
  return (
  <footer>
    <h3>Enjoy Your Pizza</h3>
  </footer>
  )
};



export default PizzaApp;
