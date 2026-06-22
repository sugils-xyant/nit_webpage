import Navbar from "./components/Navbar";
import DeadlineRunner from "./components/DeadlineRunner";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import BackToTop from "./components/BackToTop";
import AboutConference from "./sections/AboutConference";
import AboutDepartment from "./sections/AboutDepartment";
import Benefits from "./sections/Benefits";
import Timeline from "./sections/Timeline";
import Tracks from "./sections/Tracks";
import DiscussionAreas from "./sections/DiscussionAreas";
import Leadership from "./sections/Leadership";
import Speakers from "./sections/Speakers";
import Committee from "./sections/Committee";
import Registration from "./sections/Registration";
import Awards from "./sections/Awards";
import Venue from "./sections/Venue";
import Accommodation from "./sections/Accommodation";
import Footer from "./sections/Footer";

function App() {
  return (
    <>
      <Navbar />
      <DeadlineRunner />
      <Hero />
      <Stats />
      <AboutConference />
      <AboutDepartment />
      <Benefits />
      <Timeline />
      <Tracks />
      <DiscussionAreas />
      <Leadership />
      <Speakers />
      <Committee />
      <Registration />
      <Awards />
      <Venue />
      <Accommodation />
      <Footer />
      <BackToTop />
    </>
  );
}

export default App;
