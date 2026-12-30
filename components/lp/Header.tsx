'use client';

import { useRef, useState } from 'react';
import Logo from './Logo';
import { menu } from '@/lib/lp/content';
import lp from './lp.module.css';
import s from './hero.module.css';

export default function Header() {
	const [aberto, setAberto] = useState(false);
	const botao = useRef<HTMLButtonElement>(null);

	// Escape closes the open menu and hands the focus back to its button.
	function tecla(e: React.KeyboardEvent) {
		if (e.key !== 'Escape' || !aberto) return;
		setAberto(false);
		botao.current?.focus();
	}

	return (
		<header className={s.header} onKeyDown={tecla}>
			<div className={`${lp.container} ${s.headerIn}`}>
				<a href="#inicio" className={s.marca}>
					<Logo variante="escuro" className={s.logo} />
				</a>
				{/* before the menu in the DOM so Tab goes from the button into the items; CSS keeps it on the right */}
				<button
					ref={botao}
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
			</div>
		</header>
	);
}
