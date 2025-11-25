"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/hooks/useTheme'
import { useLocale } from '@/contexts/LocaleContext'
import { SupportModal } from '@/components/SupportModal'
import { Sun, Moon, Monitor, Globe, Heart, Github, Settings } from 'lucide-react'
import Image from 'next/image'

export interface HeaderProps {
  cryptomusEnabled: boolean
  onResetPreferences?: () => void
  hasProfile?: boolean
}

export function Header({ cryptomusEnabled, onResetPreferences, hasProfile }: HeaderProps) {
  const { theme, isDark, toggleTheme } = useTheme()
  const { locale, toggleLocale, t } = useLocale()
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false)

  const getThemeIcon = () => {
    switch (theme) {
      case 'light':
        return <Sun className="h-4 w-4" />
      case 'dark':
        return <Moon className="h-4 w-4" />
      default:
        return <Monitor className="h-4 w-4" />
    }
  }

  const getThemeLabel = () => {
    switch (theme) {
      case 'light':
        return locale === 'tr' ? 'Aydınlık' : 'Light'
      case 'dark':
        return locale === 'tr' ? 'Karanlık' : 'Dark'
      default:
        return locale === 'tr' ? 'Sistem' : 'System'
    }
  }

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between">
          {/* Logo Section */}
          <div className="flex items-center gap-2">
            <div className="relative h-8 w-8">
              <Image
                src="/logo.png"
                alt="RepoHub Logo"
                fill
                className="object-contain"
              />
            </div>
            <span className="hidden font-bold sm:inline-block">
              RepoHub
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-1">
            {/* Preferences Button */}
            {hasProfile && onResetPreferences && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onResetPreferences}
              >
                <Settings className="h-4 w-4" />
                <span className="ml-2 hidden sm:inline">
                  {t('recommendations.customize')}
                </span>
              </Button>
            )}

            {/* Support Button */}
            {cryptomusEnabled && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsSupportModalOpen(true)}
                className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20"
              >
                <Heart className="h-4 w-4" />
                <span className="ml-2 hidden sm:inline">
                  {t('support.title')}
                </span>
              </Button>
            )}

            {/* GitHub Link */}
            <Button
              variant="ghost"
              size="sm"
              asChild
            >
              <a
                href="https://github.com/yusufipk/RepoHub"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="h-4 w-4" />
                <span className="ml-2 hidden sm:inline">
                  GitHub
                </span>
              </a>
            </Button>

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
            >
              {getThemeIcon()}
              <span className="ml-2 hidden sm:inline">
                {getThemeLabel()}
              </span>
            </Button>

            {/* Language Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLocale}
            >
              <Globe className="h-4 w-4" />
              <span className="ml-2 hidden sm:inline font-medium">
                {locale === 'tr' ? 'TR' : 'EN'}
              </span>
            </Button>
          </div>
        </div>
      </header>

      {/* Support Modal */}
      <SupportModal
        isOpen={isSupportModalOpen}
        onClose={() => setIsSupportModalOpen(false)}
      />
    </>
  )
}
