
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import AppLayout from './layouts/app-layout'
import LandingPage from './pages/landing'
import Onboarding from './pages/Onboarding'
import JobListing from './pages/job-listing'
import JobPage from './pages/job'
import MyJobs from './pages/my-jobs'
import PostJob from './pages/post-job'
import SaveJob from './pages/saved-job'
import { ThemeProvider } from './components/ui/theme-provider'
import ProtectedRoute from './components/protected-route'


const router = createBrowserRouter([
  {
    element:<AppLayout/>,
    children:[
      {
        path: '/',
        element: <LandingPage/>
      },
      {
        path: '/Onboarding',
        element: 
        <ProtectedRoute>
          <Onboarding/>
        </ProtectedRoute>
      },
      {
        path: '/jobs',
        element:
         <ProtectedRoute>
           <JobListing/>
         </ProtectedRoute>
      },
      {
        path: '/job/:id',
        element:
         <ProtectedRoute>
           <JobPage/>
         </ProtectedRoute>
      },
      {
        path: '/myjob',
        element:
         <ProtectedRoute>
           <MyJobs/>
         </ProtectedRoute> 
      },
      {
        path: '/postjob',
        element:
        <ProtectedRoute>
          <PostJob/>
        </ProtectedRoute>
      },
      {
        path: '/saved-jobs',
        element: 
         <ProtectedRoute>
           <SaveJob/>
         </ProtectedRoute>
      },
    ],
  },
]);

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <RouterProvider router={router}/>
    </ThemeProvider>
  )
}

export default App
