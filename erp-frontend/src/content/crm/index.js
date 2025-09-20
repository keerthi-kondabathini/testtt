import React from 'react'
import CustomGrid from '../../components/CustomFields/CustomGrid';
import CustomDetailCard from './components/CustomDetailCard';
import AdditionalLeadDetails from './components/AdditionalLeadDetails';
import AdditionalClientDetails from './components/AdditionalClientDetails';
import Queries from './components/Queries';
import SupportTickets from './components/SupportTickets';
import OrdersSummary from './components/OrdersSummary';
import Quotations from './components/Quotations';
import CommunicationHistory from './components/CommunicationHistory';
import Comments from './components/Comments';

const index = () => {
  return (
    <CustomGrid xs={12} md={12} color={'white'} padding={1} >
        <CustomGrid xs={12} md={4} gap={1}>
            <CustomDetailCard
            title={'Lead Details'}
            personName={'John Doe'}
            email={'johndoe@gmail.com'}
            phone={'+1 9999999999'}
            />

            <AdditionalLeadDetails/>
            <Comments/>
        </CustomGrid>
        
        <CustomGrid xs={12} md={4} gap={1}>    
            <Queries/>
            <AdditionalClientDetails/> 
            <CommunicationHistory/>   
        </CustomGrid>

        <CustomGrid xs={12} md={4} gap={1}>
            <SupportTickets/>
            <OrdersSummary/>
            <Quotations/>
        </CustomGrid>

    </CustomGrid>
  )
}

export default index;