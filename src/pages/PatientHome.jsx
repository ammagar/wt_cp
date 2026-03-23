import React from 'react';
import Header from '../components/Header'
import PatientDashboard from '../components/PatientDashboard';
import Footer from '../components/Footer';
function PatientHome() {
    return (
       <div>
           <>
           <Header />
           <PatientDashboard/>
           <Footer/>
           </> 
        </div>
        
    );
}
export default PatientHome;
