/**
 * VR AIM LAB — Main Entry Bootstrapper
 * Registers the A-Frame `vr-aim-lab` component and wires all modular subsystems.
 */
import { GameManager } from './js/core/game-manager.js';
import { ClassicMap } from './js/maps/classic-map.js';
import { MilitaryMap } from './js/maps/military-map.js';
import { CyberpunkMap } from './js/maps/cyberpunk-map.js';

AFRAME.registerComponent('vr-aim-lab', {
	init() {
		this.gameManager = null;
		this.booted = false;
		this.onSceneLoaded = this.onSceneLoaded.bind(this);
		if (this.el.hasLoaded) {
			this.onSceneLoaded();
		} else {
			this.el.addEventListener('loaded', this.onSceneLoaded, { once: true });
		}
	},

	async onSceneLoaded() {
		if (this.booted) return;
		this.booted = true;

		const gm = new GameManager(this.el);
		gm.registerMaps([
			new ClassicMap(this.el),
			new MilitaryMap(this.el),
			new CyberpunkMap(this.el)
		]);
		await gm.init();
		this.gameManager = gm;
	},

	tick(time, delta) {
		if (this.gameManager) {
			this.gameManager.tick(time, Math.min(delta || 16, 50));
		}
	}
});

function attachGameComponent() {
	const scene = document.getElementById('game-scene');
	if (scene && !scene.hasAttribute('vr-aim-lab')) {
		scene.setAttribute('vr-aim-lab', '');
	}
}

if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', attachGameComponent, { once: true });
} else {
	attachGameComponent();
}
