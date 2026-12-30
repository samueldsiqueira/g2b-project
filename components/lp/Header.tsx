'use client';

import { useState } from 'react';
import Logo from './Logo';
import { menu } from '@/lib/lp/content';
import lp from './lp.module.css';
import s from './hero.module.css';

export default function Header() {
	const [aberto, setAberto] = useState(false);

	return (
		<header className={s.header}>
			<div className={`${lp.container} ${s.headerIn}`}>
				<a href="#inicio" className={s.marca}>
					<Logo variante="escuro" className={s.logo} />
				</a>
				<nav id="menu-principal" aria-label="Principal" className={`${s.nav} ${aberto ? s.navAberto : ''}`}>
					<ul>
						{menu.map((item) => (
							<li key={item.href}>
								<a href={item.href} onClick={() => setAberto(false)}>
									{item.label}
								</a>
							</li>
						))}
					</ul>
				</nav>
				<a href="#diagnostico" className={`${lp.pill} ${s.cta}`}>
					Agendar diagnóstico
				</a>
				<button
					type="button"
					className={s.burger}
					aria-expanded={aberto}
					aria-controls="menu-principal"
					aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
					onClick={() => setAberto(!aberto)}
				>
					<span />
					<span />
					<span />
				</button>
			</div>
		</header>
	);
}
