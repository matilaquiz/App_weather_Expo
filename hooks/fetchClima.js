import axios from "axios";
import { useEffect, useState } from "react";
import { Alert } from "react-native";
import {ClimaContext} from '../Components/ClimaContext.js';
import React from 'react';

export function useClima(ciudad) {
  const [clima, setClima] = useState(null);
  const [error, setError] = useState(null);
  const [Cargando, setCargando] = useState(false);
  const { setClimaContext } = React.useContext(ClimaContext);

    useEffect(() => {
        if (!ciudad) {
            setError("Ingresa una ciudad para ver el clima");
            setClima(null);
            setClimaContext(null);
            setCargando(false);
            return;
        }
        const fetch = async () => {
            try {
                setCargando(true);
                setError(null);
                const respuesta = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=9d8030355e6d68d7c3e2fba8e54e6850
&units=metric&lang=es`)
            setClima(respuesta.data)
            setClimaContext(respuesta.data);

        } catch (error) {
            if (error.response.status === 404) {
                setError("Ciudad no encontrada");
            } else {
                setError("Error al obtener el clima: " + error.message);
            }
            setClima(null)
        } finally {
            setCargando(false);
        }
    }
    fetch();
},[ciudad])

return {clima, error, Cargando};
}