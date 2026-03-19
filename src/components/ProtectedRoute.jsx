import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function ProtectedRoute({ children, requireSubscription = false }) {
  const { user, canUseApp } = useAuth()
  const location = useLocation()

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (requireSubscription && !canUseApp) {
    return <Navigate to="/subscribe" state={{ from: location }} replace />
  }

  return children
}
