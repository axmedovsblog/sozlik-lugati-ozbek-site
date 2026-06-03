import { articleItems, authorProfile } from '@/data/profile'
import { useLanguage } from '@/i18n/useLanguage'
import {
	Download,
	ExternalLink,
	Mail,
	Newspaper,
	Phone,
	Send,
} from 'lucide-react'

const Footer = () => {
	const { t } = useLanguage()
	const year = new Date().getFullYear()
	const downloadLabel = t.library?.openCta ?? 'Yuklab olish'
	const articlePagesLabel = t.footer.articlePagesLabel ?? 'Muallif maqolasi'
	const viewLabel = t.footer.viewLabel ?? "Ko'rish"

	return (
		<footer className='border-t bg-card/70 backdrop-blur-sm'>
			<div className='container mx-auto grid gap-6 px-4 py-8 xl:grid-cols-[0.9fr_1.5fr]'>
				<div className='section-reveal surface-panel rounded-[2rem] p-5 md:p-6'>
					<div className='flex items-center gap-3'>
						<div className='float-gentle flex h-11 w-11 items-center justify-center rounded-xl bg-background shadow-md shadow-primary/20 overflow-hidden'>
							<img
								src='/logo.png'
								alt='Logo'
								className='h-full w-full object-cover'
							/>
						</div>
						<div>
							<p
								className='text-base font-bold text-foreground'
								style={{ fontFamily: "'Playfair Display', serif" }}
							>
								{t.common.siteTitle}
							</p>
							<p className='text-sm text-muted-foreground'>
								{t.common.siteSubtitle}
							</p>
						</div>
					</div>
					<div className='mt-5 space-y-3'>
						<p className='text-sm font-semibold uppercase tracking-wide text-foreground'>
							{t.footer.rightsTitle}
						</p>
						<p className='text-base font-semibold text-foreground'>
							{authorProfile.name}
						</p>
						<div className='mt-4 border-t border-border/50 pt-4'>
							<p className='text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1'>
								{t.footer.advisorTitle}
							</p>
							<p className='text-base font-semibold text-foreground'>
								Maxmaraimova Sh.T.
							</p>
							<p className='text-xs font-medium text-muted-foreground mt-0.5'>
								filologiya fanlari doktori, professor
							</p>
						</div>
						<p className='max-w-md text-sm leading-relaxed text-muted-foreground mt-4'>
							{t.footer.rightsDescription}
						</p>
					</div>
				</div>

				<div className='grid gap-6'>
					<section className='section-reveal section-delay-1'>
						<h2 className='mb-3 text-sm font-semibold uppercase tracking-wide text-foreground'>
							{t.footer.articlesTitle}
						</h2>
						<div className='grid gap-3 md:grid-cols-2'>
							{articleItems.map((item, index) => (
								<div
									key={item.title}
									className='surface-panel card-lift section-reveal block rounded-[1.75rem] p-4'
									style={{
										animationDelay: `${100 + index * 70}ms`,
										animationFillMode: 'backwards',
									}}
								>
									<div className='flex items-start gap-3'>
										<div
											className='float-gentle flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10'
											style={{ animationDelay: `${index * 220}ms` }}
										>
											<Newspaper className='h-4 w-4 text-primary' />
										</div>
										<div className='min-w-0 flex-1'>
											<p className='line-clamp-2 text-[15px] font-semibold leading-6 text-foreground'>
												{item.title}
											</p>
											<div className='mt-1 flex flex-wrap gap-2 text-xs text-muted-foreground'>
												<span>{item.format}</span>
												<span>-</span>
												<span>{item.meta}</span>
											</div>
											{item.pages ? (
												<div className='mt-3 inline-flex max-w-full items-center rounded-full bg-primary/10 px-3 py-1 text-[11px] font-semibold text-primary'>
													{articlePagesLabel}: {item.pages}
												</div>
											) : null}
											<div className='mt-3 flex flex-wrap gap-2'>
												{item.startPage ? (
													<a
														href={`/${encodeURI(item.file)}#page=${item.startPage}`}
														target='_blank'
														rel='noreferrer'
														className='button-polish inline-flex items-center gap-1.5 rounded-full bg-secondary/55 px-3 py-2 text-[11px] font-semibold text-foreground'
													>
														<ExternalLink className='h-3.5 w-3.5' />
														<span>{viewLabel}</span>
													</a>
												) : null}
												<a
													href={`/${encodeURI(item.file)}`}
													download
													className='button-polish inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-2 text-[11px] font-semibold text-primary'
												>
													<Download className='h-3.5 w-3.5' />
													<span>{downloadLabel}</span>
												</a>
											</div>
										</div>
									</div>
								</div>
							))}
						</div>
					</section>

					<section className='section-reveal section-delay-2'>
						<h2 className='mb-3 text-sm font-semibold uppercase tracking-wide text-foreground'>
							{t.footer.contactTitle}
						</h2>
						<div className='grid gap-3 md:grid-cols-2 xl:grid-cols-3 text-sm'>
							<a
								href={authorProfile.telegramUrl}
								target='_blank'
								rel='noreferrer'
								className='surface-panel card-lift button-polish section-reveal flex items-center gap-3 rounded-[1.75rem] p-4'
								style={{
									animationDelay: '160ms',
									animationFillMode: 'backwards',
								}}
							>
								<div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10'>
									<Send className='h-4 w-4 text-primary' />
								</div>
								<div className='min-w-0'>
									<p className='text-[11px] uppercase tracking-wide text-muted-foreground'>
										{t.footer.telegramLabel}
									</p>
									<p className='font-medium text-foreground'>
										{authorProfile.telegram}
									</p>
								</div>
							</a>

							<a
								href={authorProfile.emailUrl}
								className='surface-panel card-lift button-polish section-reveal flex items-center gap-3 rounded-[1.75rem] p-4'
								style={{
									animationDelay: '240ms',
									animationFillMode: 'backwards',
								}}
							>
								<div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10'>
									<Mail className='h-4 w-4 text-primary' />
								</div>
								<div className='min-w-0'>
									<p className='text-[11px] uppercase tracking-wide text-muted-foreground'>
										{t.footer.emailLabel}
									</p>
									<p className='break-all font-medium text-foreground'>
										{authorProfile.email}
									</p>
								</div>
							</a>

							<a
								href={authorProfile.phoneUrl}
								className='surface-panel card-lift button-polish section-reveal flex items-center gap-3 rounded-[1.75rem] p-4'
								style={{
									animationDelay: '320ms',
									animationFillMode: 'backwards',
								}}
							>
								<div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10'>
									<Phone className='h-4 w-4 text-primary' />
								</div>
								<div className='min-w-0'>
									<p className='text-[11px] uppercase tracking-wide text-muted-foreground'>
										{t.footer.phoneLabel}
									</p>
									<p className='font-medium text-foreground'>
										{authorProfile.phone}
									</p>
								</div>
							</a>
						</div>
					</section>
				</div>
			</div>

			<div className='border-t'>
				<div className='container mx-auto px-4 py-4 text-sm text-muted-foreground'>
					{authorProfile.name} | {t.footer.copyright(year)}
				</div>
			</div>
		</footer>
	)
}

export default Footer
