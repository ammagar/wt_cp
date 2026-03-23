import React from 'react';
import Header from '../components/Header'
import PatientDashboard from '../components/ReceptionistDashboard';
import Footer from '../components/Footer';
import ReceptionistDashboard from '../components/ReceptionistDashboard';

function ReceptionistHome() {
    return (
        <div>
           <>
           <Header />
           <ReceptionistDashboard/>
           <Footer/>
           </> 
        </div>
    );
}



export default ReceptionistHome;
