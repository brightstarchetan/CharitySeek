import React from 'react'
import NonprofitChart from './NonprofitChart'
import FoodbankChart from './FoodbankChart'
import VolunteerChart from './VolunteerChart'

function Charts() {
  return (
    <div className="container my-4" style={{ paddingTop: "70px" }}>
        <h1 className="text-center mb-4">Visualizations</h1>
        <p className="text-center mb-4">Explore visualizations for this site below:</p>
        <NonprofitChart />
        <FoodbankChart />
        <VolunteerChart />
        <p className="text-center mb-4">Explore visualizations for our developer site, ASPIRE, below:</p>

    </div>
  )
}

export default Charts
