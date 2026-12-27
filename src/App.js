import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Catalogue from './Catalogue';
import Reservations from './Reservations';
import TestImmer from './TestImmer';
import Disponibles from './Disponibles';
import Detail from './Detail';
import {useLocaux} from "./useLocaux.js"
import {useReservations} from "./useReservations";

import {useDispatch, useSelector} from "react-redux";
import {useEffect} from "react";
import {chargerLocaux} from "./locauxThunk.js";

export default function App() {

const dispatch = useDispatch();

const locaux = useSelector(s=>s.locaux.items);

const {reservations : listeReservation,
        chargement : loading,
        erreur : error} = useReservations("/reservations.json");

useEffect(()=> {
    dispatch(chargerLocaux());
},[dispatch]);

  return (
    <main>
      <header className="entete">
        <h1>Location de locaux</h1>

        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Catalogue />} />
            <Route path="/reservations" element={<Reservations />} />
            <Route path="/disponibles" element={<Disponibles locaux={locaux}/>} />
            <Route path="/testImmer" element={<TestImmer/>} />
            <Route path="/reservations/:id" element={<Detail reservations={listeReservation}/>} />
            <Route path="*" element={<p>Page introuvable</p>} />
          </Routes>
        </BrowserRouter>

      </header>
    </main>
  );
}
