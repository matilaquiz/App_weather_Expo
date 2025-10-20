import axios from "axios";
import { useEffect, useState } from "react";

export function useClima(ciudad="cordoba") {
  const [clima, setClima] = useState(null);
  const [error, setError] = useState(null);

    useEffect(() => {
        if (!ciudad) return;
        const fetch = async () => {
            try {
                const respuesta = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=9d8030355e6d68d7c3e2fba8e54e6850
&units=metric&lang=es`)
            setClima(respuesta.data)

        } catch (error) {
            setError(error)
        }
    }
    fetch();
},[ciudad])

return {clima, error};
}