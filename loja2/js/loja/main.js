function initLoja() {
	let slideInterval;

	/* (function initMenuLoja() {
		const containerMenuItens = document.querySelector(
			".menu [data-menu-items]"
		);
		const allMenuItens = containerMenuItens.querySelectorAll("li");
	})(); */

	(initCarousel = (init = "restart") => {
		const container = document.querySelector('[data-edit="mostrarBanners"]');
		const carouselItens = document.querySelectorAll("[data-carousel] li");
		const carouselControls = document.querySelectorAll(
			"[data-carousel-controls] span"
		);
		const carouselControlDots = document.querySelectorAll(
			"[data-carousel-dots] span"
		);
		const timerSlide = 5000;

		if (
			!container ||
			!carouselItens ||
			!carouselControls ||
			!carouselControlDots
		)
			return;

		const carouselItensArray = Object.values(carouselItens);
		const firstElement = carouselItensArray.find(item => item.dataset['ativo'] === 'true');
		const firstItem = carouselItensArray.indexOf(firstElement);
		const lastElement = [...carouselItensArray].reverse().find(item => item.dataset['ativo'] === 'true');
		const lastItem = carouselItensArray.indexOf(lastElement);

		const limitCarousel =
			carouselItens && carouselItensArray.length - 1;

		const totalCarouselItens = carouselItensArray.filter(
			(item) => item.dataset["ativo"] === "true"
		).length;

		if (totalCarouselItens <= 1) {
			carouselControls.forEach((control) =>
				control.setAttribute("disabled", "")
			);
			carouselControlDots.forEach((control) =>
				control.setAttribute("disabled", "")
			);
		} else {
			carouselControls.forEach((control) =>
				control.removeAttribute("disabled")
			);
			carouselControlDots.forEach((control) =>
				control.removeAttribute("disabled")
			);
		}

		if (firstItem === -1) {
			container.setAttribute("disabled", "");
			return;
		} else container.removeAttribute("disabled");

		carouselItens.forEach((item) => item.classList.remove("active"));
		carouselControlDots.forEach((item) => item.classList.remove("active"));
		carouselItens[firstItem].classList.add("active");
		carouselControlDots[firstItem].classList.add("active");

		(initSlideInterval = (status = "ativo") => {
			if (status == "restart") clearInterval(slideInterval);
			slideInterval = setInterval(() => nextCarousel(), timerSlide);
		})(init);

		let configuracaoPausarSlideHover = container.getAttribute('data-pausar-slider') == 'true';
		if (configuracaoPausarSlideHover) {
			container.addEventListener('mouseover', function (event) {
				clearInterval(slideInterval);
			});
			
			container.addEventListener('mouseout', function () {
				slideInterval = setInterval(() => nextCarousel(), timerSlide / 2);
			});
		}

		const carouselOptions = {
			prev: (p) => prevCarousel(p),
			next: (p) => nextCarousel(p),
		};

		function optionsPrevNextCarousel(pause, callback) {
			const atualCarousel = carouselItensArray.findIndex(item => item.classList.contains('active'));
			carouselItens.forEach((item) => item.classList.remove('active'));
			carouselControlDots.forEach((dot) => dot.classList.remove('active'));
			pause && initSlideInterval("restart");
			return callback(atualCarousel);
		}

		function prevCarousel(pause = false) {
			optionsPrevNextCarousel(pause, (atualCarousel) => {
				if (carouselItensArray[atualCarousel] !== firstElement) {
					const carouselElements = carouselItensArray.filter((item, index) => index < atualCarousel && item.dataset['ativo'] === 'true');
					const carouselIndex = carouselItensArray.indexOf(carouselElements[carouselElements.length - 1]);

					carouselItens[carouselIndex].classList.add('active');
					carouselControlDots[carouselIndex].classList.add('active');
				} else {
					carouselItens[lastItem].classList.add('active');
					carouselControlDots[lastItem].classList.add('active');
				}
			});
		}

		function nextCarousel(pause = false) {
			optionsPrevNextCarousel(pause, (atualCarousel) => {
				if (carouselItensArray[atualCarousel] !== lastElement) {
					const carouselElement = carouselItensArray.find((item, index) => index > atualCarousel && item.dataset['ativo'] === 'true');
					const carouselIndex = carouselItensArray.indexOf(carouselElement);

					carouselItens[carouselIndex].classList.add('active');
					carouselControlDots[carouselIndex].classList.add('active');
				} else {
					carouselItens[firstItem].classList.add('active');
					carouselControlDots[firstItem].classList.add('active');
				}
			});
		}

		carouselItens.forEach((item, index) =>
			item.dataset["ativo"] === "true"
				? totalCarouselItens > 1 &&
				  carouselControlDots[index].removeAttribute("disabled")
				: carouselControlDots[index].setAttribute("disabled", "")
		);

		carouselControls.forEach((control) => {
			const { carouseloptions } = control.dataset;
			control.addEventListener(
				"click",
				() =>
					carouselOptions[carouseloptions] &&
					carouselOptions[carouseloptions](true)
			);
		});
	})("ativo");

	let navbar = $('.menu.navbar');

	if (navbar.length > 0) {
		let corBackground = navbar.css('background')
			.replace('rgb(', '')
			.replace('rgba(', '')
			.replace(')', '')
			.split(', ');
		let cores = {
			r: corBackground[0],
			g: corBackground[1],
			b: corBackground[2],
		};
		
		if ((cores.r * 0.299 + cores.g * 0.587 + cores.b * 0.114) < 186) {
			$('.navbar-toggler').css('background', '#FFF');
		}
	}
}

$(document).ready(() => initLoja());

$(document).on('click', '#dropdownCupons', function (e) {
	e.stopPropagation();
});