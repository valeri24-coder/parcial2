import React, { useState, useEffect } from "react";
import ReactECharts from "echarts-for-react";

function Dhistory() {
  const [dates, setDates] = useState([]);
  const [cases, setCases] = useState([]);

  useEffect(() => {
    fetch("https://disease.sh/v3/covid-19/historical/all?lastdays=all") 
      .then(res => res.json())
      .then(json => {
        const caseData = json.cases;
        setDates(Object.keys(caseData));       
        setCases(Object.values(caseData));    
      })
      .catch(err => console.error("Error al traer los datos:", err));
  }, []);

  const option = {
    tooltip: {
      trigger: 'axis'
    },
    xAxis: {
      type: 'category',
      data: dates
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        data: cases,
        type: 'line',
        smooth: true,
        name: "Casos",
        lineStyle: {
          color: '#fda7e0ff',
          width: 2
        }
      }
    ]
  };

  return <ReactECharts option={option} style={{ height: 400 }} />;
}

export default Dhistory;
