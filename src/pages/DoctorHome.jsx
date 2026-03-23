import React from 'react';
import Header from '../components/Header'
import Dashboard from '../components/DoctorDashboard';
import Footer from '../components/Footer';

function DoctorHome() {
    return (
        <div>
           <>
           <Header />
           <DoctorDashboard/>
           <Footer/>
           </> 
        </div>
    );
}



export default DoctorHome;
