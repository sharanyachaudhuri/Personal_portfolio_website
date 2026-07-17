import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import AboutMe from './pages/AboutMe'
import Education from './pages/Education'
import InternshipExperience from './pages/InternshipExperience'
import CaseStudies from './pages/CaseStudies'
import MessagingCaseStudy from './pages/case-studies/MessagingCaseStudy'
import LinkedInCaseStudy from './pages/case-studies/LinkedInCaseStudy'
import Projects from './pages/Projects'
import Resume from './pages/Resume'
import Contact from './pages/Contact'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<AboutMe />} />
        <Route path="education" element={<Education />} />
        <Route path="internship-experience" element={<InternshipExperience />} />
        <Route path="case-studies" element={<CaseStudies />} />
        <Route path="case-studies/messaging-as-product-strategy" element={<MessagingCaseStudy />} />
        <Route path="case-studies/linkedin-micro-detailing" element={<LinkedInCaseStudy />} />
        <Route path="projects" element={<Projects />} />
        <Route path="resume" element={<Resume />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>
  )
}

export default App
