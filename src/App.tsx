/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import Layout from './components/Layout';
import Home from './pages/Home';
import Browse from './pages/Browse';
import Detail from './pages/Detail';
import Compare from './pages/Compare';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="browse" element={<Browse />} />
          <Route path="car/:id" element={<Detail />} />
          <Route path="compare" element={<Compare />} />
        </Route>
      </Routes>
      <Analytics />
    </BrowserRouter>
  );
}
