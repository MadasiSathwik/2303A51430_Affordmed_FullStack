import { useEffect, useState } from 'react'
import { Box, Button, Card, CardContent, Chip, Container, Grid, Pagination, Skeleton, Stack, Typography } from '@mui/material'
import { logger } from '../shared/logger/logger'
import { useNotifications, type NotificationFilter } from '../hooks/useNotifications'
import EmptyState from '../components/EmptyState'
import NetworkError from '../components/NetworkError'
import { format } from 'date-fns'

const filterOptions: NotificationFilter[] = ['All', 'Placement', 'Result', 'Event']

const formatTimestamp = (isoDate: string) => {
  return format(new Date(isoDate), 'PP p')
}

const NotificationsPage = () => {
  const [page, setPage] = useState(1)
  const [filter, setFilter] = useState<NotificationFilter>('All')
  const { data, isLoading, isError, refetch } = useNotifications(page, 8, filter)
  const notifications = data?.notifications ?? []
  const totalItems = data?.total ?? notifications.length

  useEffect(() => {
    logger.info('frontend', 'page', 'Notifications page mounted')
  }, [])

  useEffect(() => {
    logger.info('frontend', 'state', `Filter changed to ${filter}`)
    setPage(1)
  }, [filter])

  const handlePageChange = (_event: unknown, value: number) => {
    setPage(value)
    logger.info('frontend', 'state', `Page changed to ${value}`)
  }

  return (
    <Container sx={{ py: 4 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={4} spacing={2}>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            Campus Notifications
          </Typography>
          <Typography color="text.secondary">Placement, result, and event updates in one feed.</Typography>
        </Box>
        <Button variant="contained" onClick={() => refetch()}>
          Refresh
        </Button>
      </Stack>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} mb={3}>
        {filterOptions.map((option) => (
          <Button
            key={option}
            variant={filter === option ? 'contained' : 'outlined'}
            onClick={() => setFilter(option)}
          >
            {option}
          </Button>
        ))}
      </Stack>

      {isLoading ? (
        <Grid container spacing={2}>
          {Array.from({ length: 4 }).map((_, index) => (
            <Grid key={index} item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Skeleton width="40%" height={28} />
                  <Skeleton width="80%" />
                  <Skeleton width="60%" />
                  <Skeleton width="30%" />
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : isError ? (
        <NetworkError onRetry={refetch} />
      ) : notifications.length === 0 ? (
        <EmptyState title="No notifications yet" message="Check back later for placement, result, and event alerts." />
      ) : (
        <>
          <Grid container spacing={2}>
            {notifications.map((notification) => (
              <Grid key={notification.id} item xs={12} md={6}>
                <Card
                  variant="outlined"
                  sx={{
                    borderLeft: notification.read ? '4px solid transparent' : '4px solid #1976d2',
                    backgroundColor: notification.read ? 'background.paper' : 'rgba(25, 118, 210, 0.04)',
                  }}
                >
                  <CardContent>
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1} mb={1}>
                      <Typography variant="h6">{notification.title}</Typography>
                      <Chip label={notification.notification_type} color={notification.notification_type === 'Placement' ? 'success' : notification.notification_type === 'Result' ? 'primary' : 'warning'} size="small" />
                    </Stack>
                    <Typography color="text.secondary" paragraph>
                      {notification.body}
                    </Typography>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="body2" color="text.secondary">
                        {formatTimestamp(notification.created_at)}
                      </Typography>
                      <Chip label={notification.read ? 'Read' : 'Unread'} size="small" color={notification.read ? 'default' : 'info'} />
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
          <Box display="flex" justifyContent="center" mt={4}>
            <Pagination
              count={Math.max(1, Math.ceil(totalItems / 8))}
              page={page}
              onChange={handlePageChange}
              color="primary"
            />
          </Box>
        </>
      )}
    </Container>
  )
}

export default NotificationsPage
