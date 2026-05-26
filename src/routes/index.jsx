import { createBrowserRouter } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import ReverseShell from '../pages/ReverseShell';
import BindShell from '../pages/BindShell';
import MSFVenom from '../pages/MSFVenom';
import HoaxShell from '../pages/HoaxShell';
import Listeners from '../pages/Listeners';
import Encoders from '../pages/Encoders';
import Obfuscators from '../pages/Obfuscators';
import CheatSheets from '../pages/CheatSheets';
import Favorites from '../pages/Favorites';
import Recent from '../pages/Recent';
import Settings from '../pages/Settings';

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <Layout>
        <ReverseShell />
      </Layout>
    ),
  },
  {
    path: '/bind-shells',
    element: (
      <Layout>
        <BindShell />
      </Layout>
    ),
  },
  {
    path: '/msfvenom',
    element: (
      <Layout>
        <MSFVenom />
      </Layout>
    ),
  },
  {
    path: '/hoaxshell',
    element: (
      <Layout>
        <HoaxShell />
      </Layout>
    ),
  },
  {
    path: '/listeners',
    element: (
      <Layout>
        <Listeners />
      </Layout>
    ),
  },
  {
    path: '/encoders',
    element: (
      <Layout>
        <Encoders />
      </Layout>
    ),
  },
  {
    path: '/obfuscators',
    element: (
      <Layout>
        <Obfuscators />
      </Layout>
    ),
  },
  {
    path: '/cheatsheets',
    element: (
      <Layout>
        <CheatSheets />
      </Layout>
    ),
  },
  {
    path: '/favorites',
    element: (
      <Layout>
        <Favorites />
      </Layout>
    ),
  },
  {
    path: '/recent',
    element: (
      <Layout>
        <Recent />
      </Layout>
    ),
  },
  {
    path: '/settings',
    element: (
      <Layout>
        <Settings />
      </Layout>
    ),
  },
]);
