import { useEffect, useRef } from 'react'
import { useAuth0 } from '@auth0/auth0-react'
import { useNavigate } from 'react-router-dom'
import { gregisterCustomerApi } from '../../apis/glogin'
import { useAuth } from '../../context/AuthProvider'
import React from 'react'

const RegisterWithGoogle: React.FC = () => {
  const { loginWithPopup, getIdTokenClaims, isAuthenticated } = useAuth0()
  const navigate = useNavigate()
  const { refreshAuth } = useAuth()
  const pendingRegister = useRef(false)

  useEffect(() => {
    if (!isAuthenticated || !pendingRegister.current) return
    pendingRegister.current = false
    getIdTokenClaims()
      .then(claims => {
        if (!claims?.__raw) throw new Error('No ID token received')
          console.log('Google register successful:', claims.__raw)
        return gregisterCustomerApi(claims.__raw)
      })
      .then(() => {
        refreshAuth()
        navigate('/')
      })
      .catch(err => console.error('Google register failed:', err))
  }, [isAuthenticated])

  const handleRegister = async () => {
    try {
      pendingRegister.current = true
      await loginWithPopup()
    } catch (error) {
      pendingRegister.current = false
      console.error('Popup failed:', error)
    }
  }

  return (
    <div className="mt-6 grid grid-cols-1">
      <button
        onClick={handleRegister}
        className="flex w-full items-center justify-center gap-3 rounded-md bg-[#020202] px-3 py-1.5 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#020202] hover:bg-red-500"
      >
        <svg fill="currentColor" className="h-5 w-5" viewBox="0 0 210 210">
          <path
            d="M0,105C0,47.103,47.103,0,105,0c23.383,0,45.515,7.523,64.004,21.756l-24.4,31.696C133.172,44.652,119.477,40,105,40
                c-35.841,0-65,29.159-65,65s29.159,65,65,65c28.867,0,53.398-18.913,61.852-45H105V85h105v20c0,57.897-47.103,105-105,105
                S0,162.897,0,105z"
          />
        </svg>
        <span className="text-sm font-semibold leading-6">Register with Google</span>
      </button>
    </div>
  )
}

export default RegisterWithGoogle
