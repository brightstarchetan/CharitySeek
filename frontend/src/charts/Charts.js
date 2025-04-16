import React from 'react'
import NonprofitChart from './NonprofitChart'
import FoodbankChart from './FoodbankChart'
import VolunteerChart from './VolunteerChart'

function Charts() {
  return (
    <div className="container my-4" style={{ paddingTop: "70px" }}>
        <NonprofitChart />
        <FoodbankChart />
        <VolunteerChart />
    </div>
  )
}

export default Charts
