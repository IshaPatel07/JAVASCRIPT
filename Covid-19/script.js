const API = 'https://api.rootnet.in/covid19-in/stats/latest';

const covidTable = document.getElementById('covidTable');

fetch(API)
    .then((response)=> {
        return response.json();
    })
    .then ((data)=>{
        const states = data.data.regional;

        states.forEach((state,index)=>{
            const row = document.createElement('tr');

            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${state.loc}</td>
                <td>${state.confirmedCasesIndian}</td>
                <td>${state.confirmedCasesForeign}</td>
                <td>${state.discharged}</td>
                <td>${state.deaths}</td>
                <td>${state.totalConfirmed}</td>
            `;
            covidTable.appendChild(row);
        })
    })