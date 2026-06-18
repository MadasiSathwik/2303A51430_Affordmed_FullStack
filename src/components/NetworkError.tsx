import { Box, Button, Typography } from '@mui/material'

interface NetworkErrorProps {
  message?: string
  onRetry?: () => void
}

const NetworkError = ({ message, onRetry }: NetworkErrorProps) => (
  <Box sx={{ textAlign: 'center', px: 2, py: 8 }}>
    <Typography variant="h5" gutterBottom>
      Network error
    </Typography>
    <Typography color="text.secondary" sx={{ mb: 2 }}>
      {message ?? 'Unable to load notifications. Please try again.'}
    </Typography>
    {onRetry ? (
      <Button variant="contained" onClick={onRetry}>
        Retry
      </Button>
    ) : null}
  </Box>
)

export default NetworkError
