import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { AppBar, Button, Container, CssBaseline, Stack, Toolbar, Typography } from '@mui/material'
import NotificationsPage from './pages/NotificationsPage'
import PriorityInboxPage from './pages/PriorityInboxPage'
import ErrorBoundary from './components/ErrorBoundary'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CssBaseline />
      <BrowserRouter>
        <AppBar position="static">
          <Container>
            <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
              <Typography variant="h6" component={Link} to="/" sx={{ color: 'inherit', textDecoration: 'none' }}>
                Campus Notification Platform
              </Typography>
              <Stack direction="row" spacing={2}>
                <Button component={Link} to="/" color="inherit">
                  Notifications
                </Button>
                <Button component={Link} to="/priority" color="inherit">
                  Priority Inbox
                </Button>
              </Stack>
            </Toolbar>
          </Container>
        </AppBar>
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<NotificationsPage />} />
            <Route path="/priority" element={<PriorityInboxPage />} />
          </Routes>
        </ErrorBoundary>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
