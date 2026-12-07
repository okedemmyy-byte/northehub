
import { Component, lazy, Suspense } from "react";

// Components we already know are working
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";

// Load the remaining components independently
const Speakers = lazy(() => import("./components/Speakers"));
const Schedule = lazy(() => import("./components/Schedule"));
const AudienceBanner = lazy(() => import("./components/AudienceBanner"));
const WhyAttend = lazy(() => import("./components/WhyAttend"));
const Registration = lazy(() => import("./components/Registration"));
const Organizers = lazy(() => import("./components/Organizers"));
const Sponsors = lazy(() => import("./components/Sponsors"));
const Contact = lazy(() => import("./components/Contact"));
const FinalCTA = lazy(() => import("./components/FinalCTA"));
const Footer = lazy(() => import("./components/Footer"));

// Error Boundary
class SectionBoundary extends Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError() {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error, info) {
    console.error(
      `Error in ${this.props.name}:`,
      error,
      info
    );
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="bg-red-50 text-red-700 p-6 text-center">
          <p className="font-bold">
            {this.props.name} could not load.
          </p>

          <p className="text-sm mt-2">
            Check the browser console for the error.
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}

// Loading Display
function SectionLoading() {
  return (
    <div className="py-10 text-center text-gray-500">
      Loading section...
    </div>
  );
}

// Reusable Section Wrapper
function LoadSection({ name, children }) {
  return (
    <SectionBoundary name={name}>
      <Suspense fallback={<SectionLoading />}>
        {children}
      </Suspense>
    </SectionBoundary>
  );
}

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <About />

        <LoadSection name="Speakers">
          <Speakers />
        </LoadSection>

        <LoadSection name="Schedule">
          <Schedule />
        </LoadSection>

        <LoadSection name="Audience Banner">
          <AudienceBanner />
        </LoadSection>

        <LoadSection name="Why Attend">
          <WhyAttend />
        </LoadSection>

        <LoadSection name="Registration">
          <Registration />
        </LoadSection>

        <LoadSection name="Organizers">
          <Organizers />
        </LoadSection>

        <LoadSection name="Sponsors">
          <Sponsors />
        </LoadSection>

        <LoadSection name="Contact">
          <Contact />
        </LoadSection>

        <LoadSection name="Final CTA">
          <FinalCTA />
        </LoadSection>
      </main>

      <LoadSection name="Footer">
        <Footer />
      </LoadSection>
    </>
  );
}

export default App;
