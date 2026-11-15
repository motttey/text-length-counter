import "bulma/css/bulma.css";

import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer'
import Main from './components/Main';

export default async function Page() {
  const style = {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    minHeight: "100dvh"
  };

  return (
    <div style={style}>
      <Header />
      <Main />
      <Footer />
    </div>
  );
}
