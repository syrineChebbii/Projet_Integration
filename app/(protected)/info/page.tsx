import React from 'react'
import { requireInfoSetup } from '@/lib/session'
import InfoSetupWizard from '@/components/auth/InfoSetupWizard'

const UserInfoPage = async () => {
  await requireInfoSetup();

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="flex w-full flex-col items-center justify-center px-6 py-12 lg:w-1/2">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <h1 className="mb-2 text-2xl font-bold text-foreground">
              Complétez votre profil
            </h1>
            <p className="text-sm text-muted-foreground">
              Encore quelques étapes pour accéder à MarketAI
            </p>
          </div>
          <InfoSetupWizard />
        </div>
      </div>
    </div>
  )
}

export default UserInfoPage
