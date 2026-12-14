import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import VideoShowcase from './components/VideoShowcase';
import TextToVideo from './components/TextToVideo';
import ProblemSolution from './components/ProblemSolution';
import SavingsCalculator from './components/SavingsCalculator';
import CourseCurriculum from './components/CourseCurriculum';
import FreeLesson from './components/FreeLesson';
import ResultsSection from './components/ResultsSection';
import CourseContent from './components/CourseContent';
import PricingSection from './components/PricingSection';
import InstructorSection from './components/InstructorSection';
import FAQSection from './components/FAQSection';
import FinalCta from './components/FinalCta';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-cream text-ink">
      <Navbar />
      <main>
        <HeroSection />
        <VideoShowcase />
        <TextToVideo />
        <ProblemSolution />
        <SavingsCalculator />
        <CourseCurriculum />
        <FreeLesson />
        <ResultsSection />
        <CourseContent />
        <PricingSection />
        <InstructorSection />
        <FAQSection />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
