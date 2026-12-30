import React, { Suspense, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import SiteRouter from './lib/SiteRouter';
import { signInUrl } from './lib/authHandoff';
import PageLoader from './components/PageLoader';
import CookieConsent from './components/cookies/CookieConsent';
import { AuthProvider } from './contexts/AuthContext';
import { NavigationProvider } from './contexts/NavigationContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { UserProvider } from './contexts/UserContext';
import PublicLayout from './layouts/PublicLayout';

const University = React.lazy(() => import('./pages/courses/University'));
const Courses = React.lazy(() => import('./pages/courses/Courses'));
const Professors = React.lazy(() => import('./pages/courses/Professors'));
const FacultyProfile = React.lazy(() => import('./pages/faculty/FacultyProfile'));
const InternList = React.lazy(() => import('./pages/intern/InternList'));
const InternProfile = React.lazy(() => import('./pages/intern/InternProfile'));
const ModuleSupportPage = React.lazy(() => import('./pages/common/ModuleSupportPage'));
const Contact = React.lazy(() => import('./pages/common/Contact'));
const CourseDetail = React.lazy(() => import('./pages/courses/CourseDetail'));
const BloodCourse = React.lazy(() => import('./pages/courses/BloodCourse'));
const Applications = React.lazy(() => import('./pages/courses/Applications'));
const NotFound = React.lazy(() => import('./pages/other/NotFound'));

/** /auth, /login and /signup -> auth.anoneurx.com, and back to this site afterwards */
const ToAuth = ({ mode }: { mode?: string }) => {
  const { search } = useLocation();
  useEffect(() => {
    const params = new URLSearchParams(search);
    window.location.replace(signInUrl(mode ?? params.get('mode'), params.get('redirect')));
  }, [mode, search]);
  return <PageLoader />;
};

/** Routes use app paths, which src/lib/site.ts maps to this site's addresses. */
function App() {
  return (
    <SiteRouter>
      <AuthProvider>
        <NavigationProvider>
          <UserProvider>
            <NotificationProvider>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<PublicLayout />}>
                    <Route path="faculty/:department/:name" element={<FacultyProfile />} />
                    <Route path="intern" element={<InternList />} />
                    <Route path="intern/:internId" element={<InternProfile />} />
                    <Route path="intern/:department/:name" element={<InternProfile />} />
                    <Route path="university" element={<University />} />
                    <Route path="courses" element={<Courses />} />
                    <Route path="courses/blood-language" element={<BloodCourse />} />
                    <Route path="courses/blood-language/:chapterId" element={<BloodCourse />} />
                    <Route path="courses/:courseId" element={<CourseDetail />} />
                    <Route path="courses/:courseId/enroll" element={<Applications />} />
                    <Route path="faculty" element={<Professors />} />
                    <Route path="university/contact" element={<Contact />} />
                    <Route path="university/support" element={<ModuleSupportPage configKey="university-support" />} />
                    <Route path="professors" element={<Navigate to="/faculty" replace />} />
                    <Route path="auth" element={<ToAuth />} />
                    <Route path="login" element={<ToAuth mode="login" />} />
                    <Route path="signup" element={<ToAuth mode="signup" />} />
                    <Route path="*" element={<NotFound />} />
                  </Route>
                </Routes>
              </Suspense>
              <CookieConsent />
            </NotificationProvider>
          </UserProvider>
        </NavigationProvider>
      </AuthProvider>
    </SiteRouter>
  );
}

export default App;
