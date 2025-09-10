import Features from "./components/features";
import Footer from "./components/footer";
import Header from "./components/header";
import Info from "./components/info";
import Subscribe from "./components/subscribe";
import TabletThree from "./components/tabletthree";
import TabletTwo from "./components/tablettwo";
import Works from "./components/works";
export default function Home() {
  return (
    <>
      <main className="font-mono">

      <Header/>
      <TabletTwo/>
      <TabletThree/>
      <Features/>
      <Works/>
      <Info/>
      <Subscribe/>
      <Footer/>

      
      </main>


      <footer className="">
       
      </footer>
    </>
  );
}
