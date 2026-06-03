import LanguageSwitcher from '@/components/LanguageSwitcher'
import { contactPageLabels } from '@/data/contactPage'
import { pdfLibraryPageLabels } from '@/data/pdfLibrary'
import { useLanguage } from '@/i18n/useLanguage'
import { cn } from '@/lib/utils'
import {
	BarChart3,
	BookOpen,
	FileText,
	FolderOpen,
	Home,
	List,
	Mail,
	Menu,
	X,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const Header = () => {
	const location = useLocation()
	const [mobileOpen, setMobileOpen] = useState(false)
	const { language, t } = useLanguage()
	const pdfLibraryLabel =
		t.header.pages.pdfLibrary ?? pdfLibraryPageLabels[language]
	const contactLabel = contactPageLabels[language]

	useEffect(() => {
		setMobileOpen(false)
	}, [location.hash, location.pathname])

	const navItems = useMemo(
		() => [
			{ path: '/', label: t.header.pages.home, icon: Home },
			{ path: '/dictionary', label: t.header.pages.dictionary, icon: BookOpen },
			{
				path: '/statistics',
				label: t.header.pages.statistics,
				icon: BarChart3,
			},
			{ path: '/preface', label: t.header.pages.preface, icon: FileText },
			{
				path: '/abbreviations',
				label: t.header.pages.abbreviations,
				icon: List,
			},
			{ path: '/pdf-lugatlar', label: pdfLibraryLabel, icon: FolderOpen },
			{ path: '/contact', label: contactLabel, icon: Mail },
		],
		[contactLabel, pdfLibraryLabel, t],
	)

	return (
		<header className='sticky top-0 z-50 border-b bg-card/80 shadow-sm backdrop-blur-md'>
			<div className='container mx-auto flex items-center justify-between gap-3 px-4 py-3'>
				<Link to='/' className='section-reveal flex items-center gap-2'>
					<div className='float-gentle flex h-10 w-10 overflow-hidden items-center justify-center rounded-xl bg-background shadow-md shadow-primary/20'>
						<img
							src='/logo.png'
							alt='Logo'
							className='w-full h-full object-cover'
						/>
					</div>
					<div className='hidden sm:block'>
						<p
							className='text-sm font-bold leading-tight text-foreground'
							style={{ fontFamily: "'Playfair Display', serif" }}
						>
							{t.common.siteTitle}
						</p>
						<p className='text-xs text-muted-foreground'>
							{t.common.siteSubtitle}
						</p>
					</div>
				</Link>

				<div className='hidden md:flex items-center gap-3'>
					<nav className='section-reveal section-delay-1 flex items-center gap-1 rounded-full border border-border/80 bg-background/70 px-2 py-1 shadow-[0_16px_34px_-26px_hsl(var(--foreground)/0.18)] backdrop-blur-sm'>
						{navItems.map(item => {
							const Icon = item.icon
							const isActive = location.pathname === item.path
							return (
								<Link
									key={item.path}
									to={item.path}
									className={cn(
										'button-polish flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold',
										isActive
											? 'button-primary-polish bg-primary text-primary-foreground'
											: 'text-muted-foreground hover:bg-muted/90 hover:text-foreground',
									)}
								>
									<Icon className='h-4 w-4' />
									{item.label}
								</Link>
							)
						})}
					</nav>
					<LanguageSwitcher className='section-reveal section-delay-2' />
				</div>

				<button
					className='button-polish section-reveal rounded-xl border border-border/80 bg-background/80 p-2 hover:bg-muted md:hidden'
					onClick={() => setMobileOpen(!mobileOpen)}
					aria-label={mobileOpen ? t.common.close : t.common.menu}
				>
					{mobileOpen ? (
						<X className='h-5 w-5' />
					) : (
						<Menu className='h-5 w-5' />
					)}
				</button>
			</div>

			{mobileOpen && (
				<div className='section-reveal md:hidden border-t bg-card/95 p-2 backdrop-blur-sm'>
					<nav className='space-y-1'>
						{navItems.map(item => {
							const Icon = item.icon
							const isActive = location.pathname === item.path
							return (
								<Link
									key={item.path}
									to={item.path}
									className={cn(
										'button-polish flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold',
										isActive
											? 'button-primary-polish bg-primary text-primary-foreground'
											: 'border border-transparent text-muted-foreground hover:bg-muted hover:text-foreground',
									)}
								>
									<Icon className='h-4 w-4' />
									{item.label}
								</Link>
							)
						})}
					</nav>

					<div className='mt-3 border-t px-1 pt-3'>
						<LanguageSwitcher className='w-full' />
					</div>
				</div>
			)}
		</header>
	)
}

export default Header
