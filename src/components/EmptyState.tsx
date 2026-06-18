import { Box, Typography } from '@mui/material'

interface EmptyStateProps {
  title: string
  message: string
}

const EmptyState = ({ title, message }: EmptyStateProps) => (
  <Box sx={{ textAlign: 'center', py: 8, px: 2 }}>
    <Typography variant="h5" gutterBottom>
      {title}
    </Typography>
    <Typography color="text.secondary">{message}</Typography>
  </Box>
)

export default EmptyState
