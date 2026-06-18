import { useEffect, useState } from 'react'
import { Box, Button, Card, CardContent, Container, FormControl, InputLabel, MenuItem, Select, Stack, Typography } from '@mui/material'
import type { SelectChangeEvent } from '@mui/material/Select'
import { logger } from '../shared/logger/logger'
import { usePriorityNotifications } from '../hooks/usePriorityNotifications'
import EmptyState from '../components/EmptyState'
import NetworkError from '../components/NetworkError'
import Skeleton from '@mui/material/Skeleton'

const selectorOptions = [3, 5, 10]

const PriorityInboxPage = () => {
  const [topN, setTopN] = useState(5)
  const { data, isLoading, isError, refetch } = usePriorityNotifications(topN)
  const items = data ?? []

  useEffect(() => {
    logger.info('frontend', 'page', 'Priority inbox page mounted')
  }, [])

  useEffect(() => {
    logger.info('frontend', 'state', `Page changed to ${topN}`)
  }, [topN])

  const handleTopNChange = (event: SelectChangeEvent<number>) => {
    const selected = Number(event.target.value)
    setTopN(selected)
    logger.info('frontend', 'state', `Filter changed to ${selected}`)
  }

  return (
    <Container sx={{ py: 4 }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" spacing={2} alignItems="center" mb={4}>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            Priority Inbox
          </Typography>
          <Typography color="text.secondary">Top unread notifications ranked by urgency.</Typography>
        </Box>
        <Stack direction="row" spacing={2} alignItems="center">
          <FormControl size="small" sx={{ minWidth: 140 }}>
            <InputLabel id="topn-select-label">Top N</InputLabel>
            <Select labelId="topn-select-label" value={topN} label="Top N" onChange={handleTopNChange}>
              {selectorOptions.map((value) => (
                <MenuItem key={value} value={value}>{value}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <Button variant="contained" onClick={() => refetch()}>
            Refresh
          </Button>
        </Stack>
      </Stack>

      {isLoading ? (
        <Stack spacing={2}>
          {Array.from({ length: 3 }).map((_, idx) => (
            <Card key={idx}>
              <CardContent>
                <Skeleton variant="rectangular" width="100%" height={60} />
              </CardContent>
            </Card>
          ))}
        </Stack>
      ) : isError ? (
        <NetworkError onRetry={refetch} />
      ) : items.length === 0 ? (
        <EmptyState title="No priority notifications" message="There are no unread notifications to rank." />
      ) : (
        <Stack spacing={2}>
          {items.map((notification, index) => (
            <Card key={notification.id} variant="outlined">
              <CardContent>
                <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems="flex-start" spacing={2}>
                  <Box>
                    <Typography variant="subtitle2" color="text.secondary">
                      #{index + 1} • {notification.notification_type}
                    </Typography>
                    <Typography variant="h6" mt={1}>
                      {notification.title}
                    </Typography>
                    <Typography color="text.secondary" mt={1}>
                      {notification.body}
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: { xs: 'left', sm: 'right' } }}>
                    <Typography variant="body2" color="text.secondary">
                      Score {notification.priorityScore.toFixed(0)}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mt={1}>
                      {new Date(notification.created_at).toLocaleString()}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}
    </Container>
  )
}

export default PriorityInboxPage
