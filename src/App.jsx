import { BrowserRouter, Routes, Route } from "react-router-dom";

import { LanguageProvider } from "./components/language/LanguageContext";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Benefits from "./components/Benefits";
import Categories from "./components/Categories";
import About from "./components/About";
import Ranges from "./components/Ranges";
import NewArrivals from "./components/NewArrivals";
import CustomMerch from "./components/CustomMerch";
import ExpressRange from "./components/ExpressRange";
import PremiumRange from "./components/PremiumRange";
import Brands from "./components/Brands";
import Inspo from "./components/Inspo";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import Policies from "./components/Policies";

import Login from "./components/auth/Login";
import Signup from "./components/auth/Signup";
import ForgotPassword from "./components/auth/ForgotPassword";
function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Benefits />
      <Categories />
      <About />
      <Ranges />
      <NewArrivals />
      <CustomMerch />
      <ExpressRange />
      <PremiumRange />
      <Brands />
      <Inspo />
      <FAQ />
      <CTA />
      <Footer />
    </>
  );
}

function PoliciesPage() {
  return (
    <>
      <Header />
      <Policies />
      <Footer />
    </>
  );
}

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
  path="/forgot-password"
  element={<ForgotPassword />}
/>

          <Route path="/policies" element={<PoliciesPage />} />

        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;