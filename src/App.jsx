import React, { useState, useEffect } from 'react';
import './assets/css/tailwind.css';
import { scrollSpy } from 'react-scroll';

// import './assets/scss/icons.scss';

import { Routes, Route } from 'react-router-dom';

import Index from './pages/index.jsx';
import AboutPage from './pages/about.jsx';
import Loader from './component/Loader.jsx';
import NotFound from './pages/not-found.jsx';
import TermsAndConditionsPage from './pages/tnc.jsx';

import IndexTwo from './pages/template/index-two.jsx';
import IndexThree from './pages/template/index-three.jsx';
import IndexFour from './pages/template/index-four.jsx';
import IndexFive from './pages/template/index-five.jsx';
import IndexSix from './pages/template/index-six.jsx';
import IndexSeven from './pages/template/index-seven.jsx';
import IndexEight from './pages/template/index-eight.jsx';
import IndexNine from './pages/template/index-nine.jsx';

import Login from './pages/auth/login.jsx';
import Signup from './pages/auth/signup.jsx';
import ResetPassword from './pages/auth/reset-password.jsx';
import BlogDetail from './pages/template/blog-detail.jsx';
import PortfolioDetail from './pages/template/portfolio-detail.jsx';
import IndexTen from './pages/template/index-ten.jsx';
import IndexTwelve from './pages/template/index-twelve.jsx';
import IndexEleven from './pages/template/index-eleven.jsx';
import TTHBPage from './pages/tthb.jsx';
import BawPage from './pages/baw.jsx';
import OrderEventPage from './pages/admin/OrderEventPage.jsx';
import DashboardPage from './pages/admin/DashboardPage.jsx';
import AdminLayout from './component/layouts/AdminLayout.jsx';
import VolunteerPage from './pages/volunteer.jsx';
import VolunteerTwibbonPage from './pages/twibbonvolunteer.jsx';
import AdminVolunteerPage from './pages/admin/VolunteerPage.jsx';
import ArticlesPage from './pages/articles.jsx';
import TTRBPage from './pages/ttrb.jsx';
import Baw2027Page from './pages/baw2027.jsx';
import PPCPage from './pages/ppc.jsx';
import INSPage from './pages/ins.jsx';

export default function App() {
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    document.documentElement.setAttribute('dir', 'ltr');
    handleRouteChange();

    scrollSpy.update();
  }, []);

  const handleRouteChange = () => {
    setLoading(false);
  };

  return (
    <>
      {loading && <Loader />}
      <Routes>
        <Route path='/login' element={<Login />} />
        <Route
          path='/dashboard'
          element={
            <AdminLayout>
              <DashboardPage />
            </AdminLayout>
          }
        />
        <Route
          path='/dashboard/orders/TTHB'
          element={
            <AdminLayout>
              <OrderEventPage
                eventId='c2314b19-6311-4f4a-9e46-12723df7f74d'
                eventTitle={'Teaching The Healing Brain'}
              />
            </AdminLayout>
          }
        />
        <Route
          path='/dashboard/orders/BAW'
          element={
            <AdminLayout>
              <OrderEventPage
                eventId='29bd3506-0a83-11f1-909d-0a002700000b'
                eventTitle={'Brain Awareness Week'}
              />
            </AdminLayout>
          }
        />
        <Route
          path='/dashboard/volunteer'
          element={
            <AdminLayout>
              <AdminVolunteerPage />
            </AdminLayout>
          }
        />

        <Route path='/' element={<Index />} />
        <Route path='/articles' element={<ArticlesPage />} />
        <Route
          path='/terms-and-conditions'
          element={<TermsAndConditionsPage />}
        />
        <Route path='/teaching-the-healing-brain' element={<TTHBPage />} />
        <Route path='/brain-awareness-week/2026' element={<BawPage />} />
        <Route path='/teaching-the-resilient-brain/' element={<TTRBPage />} />
        <Route path='/brain-awareness-week/2027' element={<Baw2027Page />} />
        <Route path='/perempuan-punya-cerita' element={<PPCPage />} />
        <Route path='/INS' element={<INSPage />} />
        <Route path='/volunteer' element={<VolunteerPage />} />
        <Route path='/volunteer/twibbon' element={<VolunteerTwibbonPage />} />
        <Route path='/assets' element={<NotFound />} />
        <Route path='/src/assets' element={<NotFound />} />
        <Route path='*' element={<NotFound />} />
        {/* <Route path='/index' element={<Index />} />
            <Route path='/index-two' element={<IndexTwo />} />
            <Route path='/index-three' element={<IndexThree />} />
            <Route path='/index-four' element={<IndexFour />} />
            <Route path='/index-five' element={<IndexFive />} />
            <Route path='/index-six' element={<IndexSix />} />
            <Route path='/index-seven' element={<IndexSeven />} />
            <Route path='/index-eight' element={<IndexEight />} />
            <Route path='/index-nine' element={<IndexNine />} />
            <Route path='/index-ten' element={<IndexTen />} />
            <Route path='/index-eleven' element={<IndexEleven />} />
            <Route path='/index-twelve' element={<IndexTwelve />} />
            <Route path='/login' element={<Login />} />
            <Route path='/signup' element={<Signup />} />
            <Route path='/reset-password' element={<ResetPassword />} />
            <Route path='/blog-detail' element={<BlogDetail />} />
            <Route path='/blog-detail/:id' element={<BlogDetail />} />
            <Route path='/portfolio-detail' element={<PortfolioDetail />} /> */}
      </Routes>
    </>
  );
}
