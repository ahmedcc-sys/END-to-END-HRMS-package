import { Grid, Paper, Typography, Box, Avatar, Chip } from '@mui/material';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import ArticleIcon from '@mui/icons-material/Article';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

function GradientCard({ title, value, icon, gradient, change }) {
    return (
        <Paper
            sx={{
                p: 3,
                height: 160,
                background: gradient,
                color: 'white',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden'
            }}
            elevation={4}
        >
            <Box sx={{ position: 'absolute', right: -20, top: -20, opacity: 0.2 }}>
                {icon}
            </Box>
            <Box>
                <Typography variant="subtitle1" fontWeight="500" sx={{ opacity: 0.9 }}>
                    {title}
                </Typography>
                <Typography variant="h3" fontWeight="bold" sx={{ mt: 1 }}>
                    {value}
                </Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={1}>
                <Chip 
                    label={change} 
                    size="small" 
                    sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 'bold' }} 
                />
                <Typography variant="body2" sx={{ opacity: 0.8 }}>from last month</Typography>
            </Box>
        </Paper>
    );
}

export default function DashboardOverview() {
    return (
        <Box>
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" fontWeight="bold" color="text.primary">Welcome back, Admin 👋</Typography>
                <Typography variant="body1" color="text.secondary">Here's what's happening with your workforce today.</Typography>
            </Box>

            <Grid container spacing={3}>
                <Grid item xs={12} md={4}>
                    <GradientCard 
                        title="Total Employees" 
                        value="12" 
                        gradient="linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)"
                        icon={<PeopleOutlineIcon sx={{ fontSize: 120 }}/>} 
                        change="+2"
                    />
                </Grid>
                <Grid item xs={12} md={4}>
                    <GradientCard 
                        title="Monthly Payroll" 
                        value="$45k" 
                        gradient="linear-gradient(135deg, #10b981 0%, #059669 100%)"
                        icon={<AttachMoneyIcon sx={{ fontSize: 120 }}/>} 
                        change="+8%"
                    />
                </Grid>
                <Grid item xs={12} md={4}>
                    <GradientCard 
                        title="Documents Stored" 
                        value="34" 
                        gradient="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)"
                        icon={<ArticleIcon sx={{ fontSize: 120 }}/>} 
                        change="+12"
                    />
                </Grid>

                <Grid item xs={12} md={8}>
                    <Paper sx={{ p: 3 }}>
                        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                             <Typography variant="h6">Workforce Trends</Typography>
                             <TrendingUpIcon color="primary" />
                        </Box>
                        <Box sx={{ height: 250, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#f8fafc', borderRadius: 2 }}>
                            <Typography color="text.secondary">Chart Placeholder (Integrate Recharts here)</Typography>
                        </Box>
                    </Paper>
                </Grid>

                <Grid item xs={12} md={4}>
                    <Paper sx={{ p: 0, overflow: 'hidden' }}>
                        <Box sx={{ p: 2, bgcolor: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                            <Typography variant="h6">Recent Activity</Typography>
                        </Box>
                        {[
                            { text: 'Ahmed joined Engineering', time: '2 hours ago', color: '#3b82f6' },
                            { text: 'Sara updated contract', time: '5 hours ago', color: '#10b981' },
                            { text: 'Salary disbursed', time: '1 day ago', color: '#6366f1' },
                        ].map((item, index) => (
                            <Box key={index} sx={{ p: 2, display: 'flex', gap: 2, borderBottom: '1px solid #f1f5f9' }}>
                                <Avatar sx={{ width: 32, height: 32, bgcolor: item.color, fontSize: 12 }}>
                                    {item.text[0]}
                                </Avatar>
                                <Box>
                                    <Typography variant="body2" fontWeight="500">{item.text}</Typography>
                                    <Typography variant="caption" color="text.secondary">{item.time}</Typography>
                                </Box>
                            </Box>
                        ))}
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
}
