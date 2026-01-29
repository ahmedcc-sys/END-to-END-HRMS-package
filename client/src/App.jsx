import { useState, useEffect } from 'react'
import DashboardLayout from './components/DashboardLayout';
import DashboardOverview from './components/DashboardOverview';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';
import DocumentUpload from './components/DocumentUpload';
import { Grid, Box } from '@mui/material';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  const renderContent = () => {
    switch(currentView) {
        case 'dashboard':
            return <DashboardOverview />;
        case 'employees':
            return (
                <Grid container spacing={3}>
                    <Grid item xs={12} md={4}>
                        <EmployeeForm onEmployeeAdded={handleRefresh} />
                    </Grid>
                    <Grid item xs={12} md={8}>
                        <EmployeeList refreshTrigger={refreshKey} />
                    </Grid>
                </Grid>
            );
        case 'documents':
            return <DocumentUpload />;
        default:
            return <DashboardOverview />;
    }
  };

  return (
    <DashboardLayout currentView={currentView} onViewChange={setCurrentView}>
        {renderContent()}
    </DashboardLayout>
  )
}

export default App
