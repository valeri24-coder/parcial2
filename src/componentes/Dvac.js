import React, { useState, useEffect } from "react";
import ReactECharts from "echarts-for-react";

function Dvac() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://disease.sh/v3/covid-19/vaccine/coverage/countries?lastdays=1")
      .then(res => res.json())
      .then(json => {
        const formatted = json.map(item => ({
          value: Object.values(item.timeline)[0], // valor de vacunación
          name: item.country                   // nombre del país
        }));
        setData(formatted);
      })
      .catch(err => console.error("Error al traer los datos:", err));
  }, []);

  const option = {
    tooltip: { trigger: "item" },
    series: [
      {
        name: "Vacunas administradas",
        type: "pie",
        radius: "50%",
        data: data,
        emphasis: {
          itemStyle: { shadowBlur: 10, shadowOffsetX: 0, shadowColor: "rgba(0, 0, 0, 0.5)" }
        }
      }
    ]
  };

  return <ReactECharts option={option} style={{ height: 500 }} />;
}

export default Dvac;
