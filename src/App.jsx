import React, { useState } from 'react'

import './App.css'

function App() {

  const iniData=[
    


    { date: "2022-09-01", views: 100, article: "Article 1" },

    { date: "2023-09-01", views: 100, article: "Article 1" },

    { date: "2023-09-02", views: 150, article: "Article 2" },

    { date: "2023-09-02", views: 120, article: "Article 3" },

    { date: "2020-09-03", views: 200, article: "Article 4" }




  ]
  const [data, setData] = useState(iniData)

  const byDate=()=>{
    const byData=[...data].sort((a,b)=>{
      const dateA=new Date(a.date)
      const dateB=new Date(b.date)
      if(dateA<dateB) return 1
      if(dateA>dateB) return -1

      return b.views-a.views
    })
    setData(byData)
  }

  const byViews=()=>{
    const byData=[...data].sort((a,b)=>{
      if(a.views<b.views) return 1
      if(a.views>b.views) return -1
      
      const dateA=new Date(a.date)
      const dateB=new Date(b.date)
      return dateB-dateA
    })
    setData(byData)
  }

  return (
    <div>
      <h1>Date and Views Table</h1>

      <div>
        <button onClick={byDate}>Sort by Date</button>
        <button onClick={byViews}>Sort by Views</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Views</th>
            <th>Article</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row,ind)=>(
            <tr key={ind}>
              <td>{row.date}</td>
              <td>{row.views}</td>
              <td>{row.article}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App
