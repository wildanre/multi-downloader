import type { ReactNode } from 'react'
import { useMemo, useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import {
  ArrowDownToLine,
  ArrowRight,
  CheckCircle2,
  Clock3,
  Link2,
  ShieldCheck,
  Video,
} from 'lucide-react'

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

type PlatformId = 'facebook' | 'instagram' | 'x' | 'threads' | 'tiktok'

type DownloadResult = {
  title: string
  format: string
  quality: string
  duration: string
  size: string
}

type Platform = {
  id: PlatformId
  name: string
  color: string
  bg: string
  icon: ReactNode
}

const platforms: Platform[] = [
  {
    id: 'facebook',
    name: 'Facebook',
    color: '#1877F2',
    bg: 'rgba(24,119,242,0.12)',
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-current">
        <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.099 4.388 23.094 10.125 24v-8.438H7.078v-3.49h3.047V9.412c0-3.03 1.792-4.705 4.533-4.705 1.313 0 2.686.235 2.686.235v2.97H15.83c-1.491 0-1.956.93-1.956 1.884v2.262h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.099 24 12.073Z" />
      </svg>
    ),
  },
  {
    id: 'instagram',
    name: 'Instagram',
    color: '#E4405F',
    bg: 'rgba(228,64,95,0.12)',
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-current">
        <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm8.5 1.5h-8.5A4.25 4.25 0 0 0 3.5 7.75v8.5a4.25 4.25 0 0 0 4.25 4.25h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5a4.25 4.25 0 0 0-4.25-4.25Zm-4.25 3.25A5.25 5.25 0 1 1 6.75 12 5.26 5.26 0 0 1 12 6.75Zm0 1.5A3.75 3.75 0 1 0 15.75 12 3.75 3.75 0 0 0 12 8.25Zm5.63-2.38a1.12 1.12 0 1 1-1.13 1.12 1.13 1.13 0 0 1 1.13-1.12Z" />
      </svg>
    ),
  },
  {
    id: 'x',
    name: 'X',
    color: '#111111',
    bg: 'rgba(17,17,17,0.1)',
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-current">
        <path d="M18.244 2H21.5l-7.11 8.129L22.75 22h-6.545l-5.123-6.708L5.2 22H1.94l7.607-8.696L1.5 2h6.711l4.63 6.12L18.244 2Zm-1.143 18.044h1.804L7.234 3.86H5.3l11.801 16.184Z" />
      </svg>
    ),
  },
  {
    id: 'threads',
    name: 'Threads',
    color: '#101010',
    bg: 'rgba(16,16,16,0.08)',
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-current">
        <path d="M16.38 11.16c-.15-.07-.31-.14-.47-.2-.11-2.17-1.35-3.4-3.46-3.47-2.33-.07-3.9 1.3-4.46 3.1l1.88.51c.36-1.11 1.18-1.83 2.5-1.79 1.09.03 1.67.54 1.88 1.61a8.5 8.5 0 0 0-2.7.47c-1.72.65-2.63 1.84-2.56 3.45.08 1.92 1.68 3.17 4.05 3.17 2.55 0 4.23-1.31 4.59-3.58.14-.89.11-1.85-.11-2.8.85.58 1.34 1.45 1.34 2.58 0 2.1-1.68 3.66-4 3.66-2.55 0-4.3-1.75-4.3-4.37V6h-2v7.29c0 3.73 2.57 6.35 6.28 6.35 3.48 0 6-2.38 6-5.66 0-2.05-.95-3.67-2.66-4.82ZM13 16.36c-1.19 0-2-.52-2.03-1.4-.03-.72.42-1.28 1.33-1.62.58-.22 1.3-.35 2.12-.39.07.45.08.88.02 1.28-.17 1.3-.95 2.13-2.44 2.13Z" />
      </svg>
    ),
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    color: '#111111',
    bg: 'rgba(37,244,238,0.12)',
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-current">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-1.81V15.3a6.57 6.57 0 1 1-6.57-6.57c.27 0 .54.02.8.05v3.23a3.35 3.35 0 1 0 2.55 3.25V2h3.22a4.84 4.84 0 0 0 3.77 4.69Z" />
      </svg>
    ),
  },
]

const stats = [
  { label: 'Platform aktif', value: '5' },
  { label: 'UI siap deploy', value: '100%' },
  { label: 'Frontend stack', value: 'React + TanStack + shadcn/ui' },
]

function fakeDownload(url: string, platform: PlatformId): Promise<DownloadResult> {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve({
        title: `Sample ${platform} video`,
        format: 'MP4',
        quality: '1080p',
        duration: '00:43',
        size: url.length > 32 ? '18.4 MB' : '12.1 MB',
      })
    }, 1200)
  })
}

function App() {
  const [activePlatform, setActivePlatform] = useState<PlatformId>('facebook')
  const [url, setUrl] = useState('')

  const selectedPlatform = useMemo(
    () => platforms.find((platform) => platform.id === activePlatform) ?? platforms[0],
    [activePlatform],
  )

  const downloadMutation = useMutation({
    mutationFn: async () => fakeDownload(url, activePlatform),
  })

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-8 px-4 py-8 md:px-6 lg:px-8">
      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card className="border-slate-200/80 bg-white/90 shadow-xl shadow-slate-200/50 backdrop-blur">
          <CardHeader className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="flex flex-col gap-4">
              <Badge variant="secondary" className="w-fit rounded-full px-4 py-1 text-sm">
                Multi Downloader
              </Badge>
              <div className="flex flex-col gap-3">
                <CardTitle className="text-4xl tracking-tight text-slate-950 md:text-5xl">
                  Download video lintas platform dalam satu dashboard.
                </CardTitle>
                <CardDescription className="max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
                  Frontend modern untuk mengelola unduhan video dari Facebook, Instagram, X,
                  Threads, dan TikTok. UI ini disiapkan untuk integrasi backend downloader dan
                  deployment ke GitHub serta Vercel.
                </CardDescription>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
              <div className="flex items-center gap-2 font-medium text-slate-900">
                <ShieldCheck className="size-4" />
                Production-ready frontend
              </div>
              <p className="mt-2 max-w-xs leading-6">
                Menggunakan React, TanStack Query, dan shadcn/ui dengan struktur yang siap
                dikembangkan ke API downloader.
              </p>
            </div>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            {stats.map((stat) => (
              <Card key={stat.label} className="border-slate-200 bg-slate-50/80 shadow-none">
                <CardContent className="flex flex-col gap-2 p-5">
                  <span className="text-sm text-slate-500">{stat.label}</span>
                  <span className="text-lg font-semibold text-slate-950">{stat.value}</span>
                </CardContent>
              </Card>
            ))}
          </CardContent>
        </Card>

        <Card className="border-slate-200/80 bg-slate-950 text-white shadow-xl shadow-slate-300/30">
          <CardHeader>
            <CardTitle className="text-2xl text-white">Platform coverage</CardTitle>
            <CardDescription className="text-slate-300">
              Menggunakan logo brand asli dalam bentuk SVG agar identitas platform tetap konsisten.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            {platforms.map((platform) => (
              <div
                key={platform.id}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-4"
              >
                <div
                  className="flex size-11 items-center justify-center rounded-2xl"
                  style={{ color: platform.color, backgroundColor: platform.bg }}
                >
                  {platform.icon}
                </div>
                <div className="flex flex-col">
                  <span className="font-medium text-white">{platform.name}</span>
                  <span className="text-sm text-slate-400">Video downloader</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
        <Card className="border-slate-200/80 bg-white/90 shadow-xl shadow-slate-200/50">
          <CardHeader>
            <CardTitle className="text-2xl text-slate-950">Downloader workspace</CardTitle>
            <CardDescription className="text-slate-600">
              Pilih platform, tempel URL video, lalu teruskan ke backend downloader.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-6">
            <Tabs value={activePlatform} onValueChange={(value) => setActivePlatform(value as PlatformId)}>
              <TabsList className="grid h-auto grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-2 md:grid-cols-5">
                {platforms.map((platform) => (
                  <TabsTrigger
                    key={platform.id}
                    value={platform.id}
                    className="flex items-center gap-2 rounded-xl px-3 py-3 data-[state=active]:bg-white"
                  >
                    <span style={{ color: platform.color }}>{platform.icon}</span>
                    <span>{platform.name}</span>
                  </TabsTrigger>
                ))}
              </TabsList>

              {platforms.map((platform) => (
                <TabsContent key={platform.id} value={platform.id} className="mt-6">
                  <Card className="border-slate-200 bg-slate-50/80 shadow-none">
                    <CardContent className="flex flex-col gap-4 p-5">
                      <div className="flex items-center gap-3">
                        <div
                          className="flex size-11 items-center justify-center rounded-2xl"
                          style={{ color: platform.color, backgroundColor: platform.bg }}
                        >
                          {platform.icon}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-950">{platform.name} video URL</p>
                          <p className="text-sm text-slate-500">
                            Tempel tautan video {platform.name} untuk memulai proses download.
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col gap-3 md:flex-row">
                        <div className="relative flex-1">
                          <Link2 className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                          <Input
                            value={activePlatform === platform.id ? url : ''}
                            onChange={(event) => {
                              setActivePlatform(platform.id)
                              setUrl(event.target.value)
                            }}
                            placeholder={`https://${platform.id}.com/...`}
                            className="h-12 rounded-xl border-slate-200 bg-white pl-11"
                          />
                        </div>
                        <Button
                          onClick={() => {
                            setActivePlatform(platform.id)
                            void downloadMutation.mutateAsync()
                          }}
                          disabled={!url || downloadMutation.isPending}
                          className="h-12 rounded-xl px-6"
                        >
                          <ArrowDownToLine data-icon="inline-start" />
                          {downloadMutation.isPending && activePlatform === platform.id
                            ? 'Memproses'
                            : 'Download'}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>

            <Alert className="border-amber-200 bg-amber-50 text-amber-950">
              <Clock3 className="size-4" />
              <AlertTitle>Catatan implementasi</AlertTitle>
              <AlertDescription className="leading-6">
                Frontend ini belum melakukan scraping atau unduhan langsung. Endpoint downloader
                sebaiknya dihubungkan ke backend yang sesuai dengan kebijakan platform dan hukum
                yang berlaku.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>

        <Card className="border-slate-200/80 bg-white/90 shadow-xl shadow-slate-200/50">
          <CardHeader>
            <CardTitle className="text-2xl text-slate-950">Preview hasil download</CardTitle>
            <CardDescription className="text-slate-600">
              Panel hasil ini menampilkan status dari proses yang dipicu melalui TanStack Query.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-6">
              {downloadMutation.data ? (
                <div className="flex flex-col gap-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="flex size-12 items-center justify-center rounded-2xl"
                        style={{ color: selectedPlatform.color, backgroundColor: selectedPlatform.bg }}
                      >
                        {selectedPlatform.icon}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-950">{downloadMutation.data.title}</p>
                        <p className="text-sm text-slate-500">Source: {selectedPlatform.name}</p>
                      </div>
                    </div>
                    <Badge className="rounded-full bg-emerald-600 text-white hover:bg-emerald-600">
                      Ready
                    </Badge>
                  </div>
                  <Separator />
                  <div className="grid grid-cols-2 gap-4 text-sm md:grid-cols-4">
                    <InfoBlock label="Format" value={downloadMutation.data.format} />
                    <InfoBlock label="Quality" value={downloadMutation.data.quality} />
                    <InfoBlock label="Duration" value={downloadMutation.data.duration} />
                    <InfoBlock label="Size" value={downloadMutation.data.size} />
                  </div>
                  <Button className="h-11 rounded-xl">
                    <CheckCircle2 data-icon="inline-start" />
                    Simulasi download selesai
                  </Button>
                </div>
              ) : (
                <div className="flex min-h-64 flex-col items-center justify-center gap-4 text-center">
                  <div className="flex size-16 items-center justify-center rounded-3xl bg-slate-900 text-white">
                    <Video className="size-7" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <p className="text-lg font-semibold text-slate-950">Belum ada video diproses</p>
                    <p className="max-w-sm text-sm leading-6 text-slate-500">
                      Tempel URL pada panel kiri untuk melihat simulasi metadata video yang akan
                      diunduh.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="grid gap-4">
              <WorkflowStep
                step="01"
                title="Input URL"
                description="Pengguna memasukkan URL video dari platform yang dipilih."
              />
              <WorkflowStep
                step="02"
                title="Resolve metadata"
                description="Frontend memanggil backend downloader untuk mengambil metadata dan file."
              />
              <WorkflowStep
                step="03"
                title="Return download link"
                description="Hasil dikirim sebagai tautan file, kualitas, ukuran, dan status unduhan."
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="h-11 rounded-xl border-slate-300">
              Hubungkan ke API downloader
              <ArrowRight data-icon="inline-end" />
            </Button>
          </CardFooter>
        </Card>
      </section>
    </main>
  )
}

function InfoBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <p className="text-xs uppercase tracking-[0.16em] text-slate-400">{label}</p>
      <p className="mt-2 text-sm font-semibold text-slate-950">{value}</p>
    </div>
  )
}

function WorkflowStep({
  step,
  title,
  description,
}: {
  step: string
  title: string
  description: string
}) {
  return (
    <div className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-sm font-semibold text-white">
        {step}
      </div>
      <div className="flex flex-col gap-1">
        <p className="font-semibold text-slate-950">{title}</p>
        <p className="text-sm leading-6 text-slate-500">{description}</p>
      </div>
    </div>
  )
}

export default App
