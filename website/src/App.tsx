import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import WaterRipple from './components/WaterRipple'
import MouseGlow from './components/MouseGlow'
import SearchModal from './components/SearchModal'
import Home from './pages/Home'
import PlatformOverview from './pages/PlatformOverview'
import OSDesktopProduct from './pages/OSDesktopProduct'
import AIAssistant from './pages/AIAssistant'
import MobileExperience from './pages/MobileExperience'
import Security from './pages/Security'
import Technology from './pages/Technology'
import Integrations from './pages/Integrations'
import Modules from './pages/Modules'
import WhoWeServe from './pages/WhoWeServe'
import Features from './pages/Features'
import Pricing from './pages/Pricing'
import Comparison from './pages/Comparison'
import Contact from './pages/Contact'
import Support from './pages/Support'
import Versions from './pages/Versions'
import IFRS16Page from './pages/modules/IFRS16Page'
import IAS16Page from './pages/modules/IAS16Page'
import AssetRegisterPage from './pages/modules/AssetRegisterPage'
import JournalsPage from './pages/modules/JournalsPage'
import ConsolidationPage from './pages/modules/ConsolidationPage'
import ICCockpitPage from './pages/modules/ICCockpitPage'
import OwnershipOSRPage from './pages/modules/OwnershipOSRPage'
import NCIPage from './pages/modules/NCIPage'
import GoodwillPage from './pages/modules/GoodwillPage'
import FXCurrencyPage from './pages/modules/FXCurrencyPage'
import DashboardsPage from './pages/modules/DashboardsPage'
import ReportStudioPage from './pages/modules/ReportStudioPage'
import ExcelIntegrationPage from './pages/modules/ExcelIntegrationPage'
import ProcessWorkflowPage from './pages/modules/ProcessWorkflowPage'
import OfficeOverview from './pages/integrations/OfficeOverview'
import ExcelOfficePage from './pages/integrations/ExcelPage'
import WordPage from './pages/integrations/WordPage'
import PowerPointPage from './pages/integrations/PowerPointPage'
import GettingStarted from './pages/docs/GettingStarted'
import PlatformOverviewDoc from './pages/docs/PlatformOverviewDoc'
import ModulesDoc from './pages/docs/ModulesDoc'
import IFRS16Doc from './pages/docs/IFRS16Doc'
import ConsolidationDoc from './pages/docs/ConsolidationDoc'
import SecurityDoc from './pages/docs/SecurityDoc'
import ReportingDoc from './pages/docs/ReportingDoc'
import ExcelDoc from './pages/docs/ExcelDoc'
import AIDoc from './pages/docs/AIDoc'
import MobileDoc from './pages/docs/MobileDoc'
import VersionHistoryDoc from './pages/docs/VersionHistoryDoc'
import IFRS16Overview from './pages/docs/ifrs16/Overview'
import IFRS16GettingStarted from './pages/docs/ifrs16/GettingStarted'
import IFRS16LeaseCreation from './pages/docs/ifrs16/LeaseCreation'
import IFRS16Measurement from './pages/docs/ifrs16/Measurement'
import IFRS16Events from './pages/docs/ifrs16/Events'
import IFRS16Journals from './pages/docs/ifrs16/Journals'
import IFRS16Scenarios from './pages/docs/ifrs16/Scenarios'
import IFRS16Lessor from './pages/docs/ifrs16/Lessor'
import ConsolidationOverview from './pages/docs/consolidation/Overview'
import ConsolidationOwnership from './pages/docs/consolidation/Ownership'
import ConsolidationICCockpit from './pages/docs/consolidation/ICCockpit'
import ConsolidationNCI from './pages/docs/consolidation/NCI'
import ConsolidationStatements from './pages/docs/consolidation/Statements'
import OnboardingOverview from './pages/docs/onboarding/Overview'
import OnboardingCompanySetup from './pages/docs/onboarding/CompanySetup'
import OnboardingUsers from './pages/docs/onboarding/Users'
import AdminSecurity from './pages/docs/admin/Security'
import AdminSettings from './pages/docs/admin/Settings'
import OfficeIntegrationsOverview from './pages/docs/office-integrations/Overview'
import OfficeExcelDoc from './pages/docs/office-integrations/Excel'
import OfficeWordDoc from './pages/docs/office-integrations/Word'
import OfficePowerPointDoc from './pages/docs/office-integrations/PowerPoint'
import OfficeFormulasDoc from './pages/docs/office-integrations/Formulas'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#0a0f1a] bg-grid relative">
        <div className="fixed inset-0 bg-radial-large pointer-events-none" />
        <MouseGlow />
        <WaterRipple />
        <ScrollToTop />
        <SearchModal />
        <Navbar />
        <main className="relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/product/platform" element={<PlatformOverview />} />
            <Route path="/product/os-desktop" element={<OSDesktopProduct />} />
            <Route path="/product/ai" element={<AIAssistant />} />
            <Route path="/product/mobile" element={<MobileExperience />} />
            <Route path="/product/security" element={<Security />} />
            <Route path="/product/technology" element={<Technology />} />

            <Route path="/modules" element={<Modules />} />

            <Route path="/features" element={<Features />} />
            <Route path="/modules/ifrs16" element={<IFRS16Page />} />
            <Route path="/modules/ias16" element={<IAS16Page />} />
            <Route path="/modules/asset-register" element={<AssetRegisterPage />} />
            <Route path="/modules/journals" element={<JournalsPage />} />
            <Route path="/modules/consolidation" element={<ConsolidationPage />} />
            <Route path="/modules/ic-cockpit" element={<ICCockpitPage />} />
            <Route path="/modules/ownership-osr" element={<OwnershipOSRPage />} />
            <Route path="/modules/nci" element={<NCIPage />} />
            <Route path="/modules/goodwill" element={<GoodwillPage />} />
            <Route path="/modules/fx-currency" element={<FXCurrencyPage />} />
            <Route path="/modules/dashboards" element={<DashboardsPage />} />
            <Route path="/modules/report-studio" element={<ReportStudioPage />} />
            <Route path="/modules/excel-integration" element={<ExcelIntegrationPage />} />
            <Route path="/modules/process-workflow" element={<ProcessWorkflowPage />} />

            <Route path="/docs/getting-started" element={<GettingStarted />} />
            <Route path="/docs/platform" element={<PlatformOverviewDoc />} />
            <Route path="/docs/modules" element={<ModulesDoc />} />
            <Route path="/docs/ifrs16" element={<IFRS16Doc />} />
            <Route path="/docs/consolidation" element={<ConsolidationDoc />} />
            <Route path="/docs/security" element={<SecurityDoc />} />
            <Route path="/docs/reporting" element={<ReportingDoc />} />
            <Route path="/docs/excel" element={<ExcelDoc />} />
            <Route path="/docs/ai" element={<AIDoc />} />
            <Route path="/docs/mobile" element={<MobileDoc />} />
            <Route path="/docs/versions" element={<VersionHistoryDoc />} />

            <Route path="/docs/ifrs-16" element={<IFRS16Overview />} />
            <Route path="/docs/ifrs-16/getting-started" element={<IFRS16GettingStarted />} />
            <Route path="/docs/ifrs-16/lease-creation" element={<IFRS16LeaseCreation />} />
            <Route path="/docs/ifrs-16/measurement" element={<IFRS16Measurement />} />
            <Route path="/docs/ifrs-16/events" element={<IFRS16Events />} />
            <Route path="/docs/ifrs-16/journals" element={<IFRS16Journals />} />
            <Route path="/docs/ifrs-16/scenarios" element={<IFRS16Scenarios />} />
            <Route path="/docs/ifrs-16/lessor" element={<IFRS16Lessor />} />

            <Route path="/docs/consolidation-overview" element={<ConsolidationOverview />} />
            <Route path="/docs/consolidation/ownership" element={<ConsolidationOwnership />} />
            <Route path="/docs/consolidation/ic-cockpit" element={<ConsolidationICCockpit />} />
            <Route path="/docs/consolidation/nci" element={<ConsolidationNCI />} />
            <Route path="/docs/consolidation/statements" element={<ConsolidationStatements />} />

            <Route path="/docs/onboarding" element={<OnboardingOverview />} />
            <Route path="/docs/onboarding/company-setup" element={<OnboardingCompanySetup />} />
            <Route path="/docs/onboarding/users" element={<OnboardingUsers />} />

            <Route path="/docs/admin/security" element={<AdminSecurity />} />
            <Route path="/docs/admin/settings" element={<AdminSettings />} />

            <Route path="/docs/office-integrations" element={<OfficeIntegrationsOverview />} />
            <Route path="/docs/office-integrations/excel" element={<OfficeExcelDoc />} />
            <Route path="/docs/office-integrations/word" element={<OfficeWordDoc />} />
            <Route path="/docs/office-integrations/powerpoint" element={<OfficePowerPointDoc />} />
            <Route path="/docs/office-integrations/formulas" element={<OfficeFormulasDoc />} />

            <Route path="/pricing" element={<Pricing />} />
            <Route path="/support" element={<Support />} />
            <Route path="/versions" element={<Versions />} />
            <Route path="/who-we-serve" element={<WhoWeServe />} />
            <Route path="/comparison" element={<Comparison />} />
            <Route path="/architecture" element={<Technology />} />
            <Route path="/integrations" element={<Integrations />} />
            <Route path="/integrations/office" element={<OfficeOverview />} />
            <Route path="/integrations/office/excel" element={<ExcelOfficePage />} />
            <Route path="/integrations/office/word" element={<WordPage />} />
            <Route path="/integrations/office/powerpoint" element={<PowerPointPage />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
