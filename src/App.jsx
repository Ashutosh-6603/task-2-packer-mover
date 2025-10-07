import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import "./App.css";
import Services from "./components/Services/Services";
import News from "./components/News/News";
import QuoteForm from "./components/QuoteForm/QuoteForm";
import Process from "./components/Process/Process";
import Team from "./components/Team/Team";
import Testimonials from "./components/Testimonials/Testimonials";
import WeProvide from "./components/WeProvide/WeProvide";
import Partners from "./components/Partners/Partners";
import Twitter from "./components/Twitter/Twitter";

function App() {
  return (
    <div>
      <Header />
      <main>
        <Hero />
        <Services />
        <News />
        <QuoteForm />
        <Process />
        <Team />
        <Testimonials />
        <WeProvide />
        <Partners />
        <Twitter />
      </main>
      <Footer />
    </div>
  );
}

export default App;
