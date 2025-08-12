import React, { useState, useEffect } from "react";
import ReactECharts from "echarts-for-react";

function DhistoryUSA() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://disease.sh/v3/covid-19/countries/usa")
      .then(res => res.json())
      .then(json => {
        setData([
          { value: json.cases, name: "Casos" },
          { value: json.deaths, name: "Muertes" },
          { value: json.active, name: "Activos" },
          { value: json.recovered, name: "Recuperados" }
        ]);
      })
      .catch(err => console.error("Error al traer los datos:", err));
  }, []);

  const option = {
    tooltip: { trigger: "item", formatter: "{b}: {c} ({d}%)" },
    legend: { top: "5%", left: "center" },
    series: [
      {
        name: "USA COVID-19",
        type: "pie",
        radius: ["40%", "70%"],
        data: data,
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: "rgba(0, 0, 0, 0.5)"
          }
        }
      }
    ]
  };

  return <ReactECharts option={option} style={{ height: 400 }} />;
}

export default DhistoryUSA;
