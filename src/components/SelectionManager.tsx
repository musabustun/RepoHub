"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useLocale } from '@/contexts/LocaleContext'
import { Package, SelectedPackage } from '@/types'
import { X, PackageOpen, Download, Trash2 } from 'lucide-react'

interface SelectionManagerProps {
  selectedPackages: SelectedPackage[]
  onPackageRemove: (pkgId: string) => void
  onClearAll: () => void
  onGenerateScript: () => void
}

export function SelectionManager({
  selectedPackages,
  onPackageRemove,
  onClearAll,
  onGenerateScript
}: SelectionManagerProps) {
  const { t } = useLocale()

  if (selectedPackages.length === 0) {
    return (
      <Card className="w-full border-dashed">
        <CardContent className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="bg-muted p-4 rounded-full mb-3">
              <PackageOpen className="h-8 w-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">{t('selection.none')}</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              {t('selection.title')}
              <span className="px-2 py-0.5 text-sm font-medium rounded-md bg-muted">
                {selectedPackages.length}
              </span>
            </CardTitle>
            <CardDescription>
              {t('selection.description')}
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onClearAll}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              {t('selection.clear_all')}
            </Button>
            <Button
              onClick={onGenerateScript}
              size="sm"
            >
              <Download className="h-4 w-4 mr-2" />
              {t('selection.generate_script')}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 max-h-80 overflow-y-auto custom-scrollbar pr-2">
          {selectedPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="group flex items-center justify-between p-3 bg-muted/50 hover:bg-muted rounded-lg transition-colors"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-medium truncate">{pkg.name}</h4>
                  <span className="text-xs bg-background border px-2 py-0.5 rounded">
                    {pkg.version}
                  </span>
                </div>
                {pkg.description && (
                  <p className="text-sm text-muted-foreground truncate mb-1">
                    {pkg.description}
                  </p>
                )}
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  {pkg.type && <span className="px-1.5 py-0.5 bg-background border rounded text-xs">{pkg.type.toUpperCase()}</span>}
                  {pkg.repository && (
                    <>
                      <span>•</span>
                      <span className="px-1.5 py-0.5 bg-background border rounded text-xs">{pkg.repository}</span>
                    </>
                  )}
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onPackageRemove(pkg.id)}
                className="ml-3 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
