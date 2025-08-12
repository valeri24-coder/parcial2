
import React, { useState, useEffect } from "react";
import ReactECharts from "echarts-for-react";

function Diagrama() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://disease.sh/v3/covid-19/all")
      .then(res => res.json())
      .then(json => {
        const formatted = [
          { value: json.cases, name: "Casos" },
          { value: json.deaths, name: "Muertes" },
          { value: json.active, name: "Activos" },
          { value: json.recovered, name: "Recuperados" }
        ];
        setData(formatted);
      })
      .catch(err => console.error("Error al traer los datos:", err));
  }, []);

  const option = {
    tooltip: {
      trigger: 'item',
      formatter: "{a} <br/>{b}: {c} ({d}%)"
    },
    legend: {
      top: '5%',
      left: 'center'
    },
    series: [
      {
        name: 'COVID-19 Global',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: false,
          position: 'center'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 18,
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: false
        },
        data: data
      }
    ]
  };

  return <ReactECharts option={option} style={{ height: 400 }} />;
}

export default Diagrama;
