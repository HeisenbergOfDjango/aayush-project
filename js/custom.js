(function($) {

    "use strict";
	
	$(window).on("load", function() {
	
        /* ----------------------------------------------------------- */
		/*  PRELOADER ANIMATION
		/* ----------------------------------------------------------- */
	
		var pageTransitionAnimationDuration = 500
		var preloader = $(".preloader");
		pageTransition({
			target: document.querySelector('.page'),
			delay: 0,
			duration: pageTransitionAnimationDuration,
			classActive: 'animated',
			conditions: function (event, link) {
				return
				!/(\#|callto:|tel:|mailto:|:\/\/)/.test(link)
				&& !event.currentTarget.hasAttribute('data-lightgallery')
				&& event.currentTarget.getAttribute('href') !== 'javascript:void(0);';
			},
			onTransitionStart: function (options) {
				setTimeout(function () {
					preloader.removeClass('loaded');
				}, options.duration * .75);
			},
			onReady: function () {
				preloader.addClass('loaded');
			}
		});
		
		/* ----------------------------------------------------------- */
        /*  TEXT ROTATOR ANIMATION
        /* ----------------------------------------------------------- */
		if ($("#selector").length) {
			$("#selector").animatedHeadline({
				 animationType: "clip"
			});
		}
		
	});

    jQuery(document).ready(function($) {
		
		/* ----------------------------------------------------------- */
        /*  STRETCHY NAVIGATION
        /* ----------------------------------------------------------- */
		
		if ($(".cd-stretchy-nav").length > 0) {
			var n = $(".cd-stretchy-nav");
			n.each(function() {
				var n = $(this),
					t = n.find(".cd-nav-trigger");
				t.on("click", function(t) {
					t.preventDefault(), n.toggleClass("nav-is-visible")
				})
			}), $(document).on("click", function(t) {
				!$(t.target).is(".cd-nav-trigger") && !$(t.target).is(".cd-nav-trigger span") && n.removeClass("nav-is-visible");
			})
		}
		$("body.light.dark-header .cd-stretchy-nav ul li a").on('click', function() {
			if ($(this).hasClass("home")) {
				$(".cd-stretchy-nav").addClass('lighter');
			}
			else
			{
				$(".cd-stretchy-nav").removeClass('lighter');
			}
		});
		
		$("body.light.dark-header .link-portfolio-one, body.light.dark-header .link-portfolio-two").on('click', function() {
			$(".cd-stretchy-nav").removeClass('lighter');
		});
		$("body.light #portfolio-items li a").on('click', function() {
			$(".cd-stretchy-nav").addClass('lighter-in-portfolio');
		});
		/* ----------------------------------------------------------- */
        /*  LINK TO ABOUT SECTION
        /* ----------------------------------------------------------- */
 
		$(".link-portfolio-one").on("click", function(e) {
			var tabNum = $(this).index();
			var nthChild = tabNum + 3;
			$("#main > section.active").removeClass("active");
			$("#main > section:nth-child(" + nthChild + ")").addClass("active");
			$(".stretchy-nav li:first-child").removeClass("active");
			$(".stretchy-nav li:nth-child(2)").addClass("active");
			 e.preventDefault();
        });
		
		/* ----------------------------------------------------------- */
        /*  LINK TO PORTFOLIO SECTION
        /* ----------------------------------------------------------- */
		
		$(".link-portfolio-two").on("click", function(e) {
			var tabNum = $(this).index();
			var nthChild = tabNum + 3;
			$("#main > section.active").removeClass("active");
			$("#main > section:nth-child(" + nthChild + ")").addClass("active");
			$(".stretchy-nav li:nth-child(1)").removeClass("active");
			$(".stretchy-nav li:nth-child(3)").addClass("active");
			 e.preventDefault();
        });
		
		/* ----------------------------------------------------------- */
        /*  LINK TO CONTACT SECTION
        /* ----------------------------------------------------------- */
		
		$('a[href="#contact"]').on("click", function(e) {
			$("#main > section.active").removeClass("active");
			$("#main > section#contact").addClass("active");
			$(".stretchy-nav li.active, .navigation li.active").removeClass("active");
			$(".stretchy-nav li:last-child, .navigation li:last-child").addClass("active");
			e.preventDefault();
        });
		
        /* ----------------------------------------------------------- */
        /*  AJAX CONTACT FORM
        /* ----------------------------------------------------------- */

        $(".contactform").on("submit", function() {
            $(".output_message").text("Loading...");

            var form = $(this);
            $.ajax({
                url: form.attr("action"),
                method: form.attr("method"),
                data: form.serialize(),
                success: function(result) {
                    if (result == "success") {
                        $(".form-inputs").css("display", "none");
                        $(".box p").css("display", "none");
                        $(".contactform").find(".output_message").addClass("success");
                        $(".output_message").text("Message Sent!");
                    } else {
                        $(".tabs-container").css("height", "440px");

                        $(".contactform").find(".output_message").addClass("error");
                        $(".output_message").text("Error Sending!");
                    }
                }
            });

            return false;
        });

        /* ----------------------------------------------------------- */
        /*  PAGE ANIMATION
        /* ----------------------------------------------------------- */

        checkScreenSize();

        function checkScreenSize() {
            var newWindowWidth = $(window).width();
            if (newWindowWidth < 1025) {
                $('#nav > li').on('click', function(e) {
                    e.preventDefault();
                    $('#main').addClass('open');
                });
            } else {}
        }
        var resizeTimer;
        $(window).on('resize', function(e) {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function() {
                checkScreenSize();
            }, 250);
        });
		
		/* ----------------------------------------------------------- */
        /*  STOP VIDEOS WHEN CLICK DETECTED ON MENU LINKS
        /* ----------------------------------------------------------- */

		function stop_videos() {
			var video = document.getElementById("video");
			if (video.paused !== true && video.ended !== true) {
				video.pause();
			}
			$('.youtube-video')[0].contentWindow.postMessage('{"event":"command","func":"' + 'pauseVideo' + '","args":""}', '*');
		}
		
		/* ----------------------------------------------------------- */
        /*  MAIN NAVIGATION MENU
        /* ----------------------------------------------------------- */
 
        // MAIN NAVIGATION MENU
        $(".navigation > li a, .stretchy-nav > li a").on("click", function(e) {
            e.preventDefault();
            var targetSection = $(this).attr("href");
            
            if (targetSection && targetSection !== "#" && targetSection !== "#0") {
                // Remove active class from all navigation items
                $(".navigation > li, .stretchy-nav > li").removeClass("active");
                
                // Add active class to clicked navigation item
                $(this).closest("li").addClass("active");
                
                // Remove active class from all sections
                $("#main > section.active").removeClass("active");
                
                // Add active class to target section
                $(targetSection).addClass("active");
                
                stop_videos();
                $(".cd-stretchy-nav").removeClass('lighter-in-portfolio');
            }
        });
		
		// Handle project portfolio items
		if (($('.project-info-container').hasClass('slide-in')) && ($(window).width() > 1024)){
			setTimeout(function(){ 
				$('.project-info-container').removeClass('slide-in');
			$('.close-project').removeClass('is-visible');
			if( is_firefox ) {
				$('.portfolio-container').removeClass('slide-out').one('webkitTransitionEnd otransitionend oTransitionEnd msTransitionEnd transitionend', function(){
					$('.portfolio-container').removeClass('overflow-hidden');
				});
			} else {
				$('.portfolio-container').removeClass('slide-out');
				$('.portfolio-container').removeClass('overflow-hidden');
			}
			}, 600);
		}
		
		/* ----------------------------------------------------------- */
        /*  SHOW/HIDE SECTIONS - Handle hash navigation on page load
        /* ----------------------------------------------------------- */
		
        if (window.location.hash) {
            var hash = window.location.hash;
            // Remove active from all sections
            $("#main > section.active").removeClass("active");
            // Add active to target section
            $(hash).addClass("active");
            
            // Update navigation
            $(".navigation > li, .stretchy-nav > li").removeClass("active");
            $(hash + " a").closest("li").addClass("active");
        }
        window.userInteractionTimeout = null;
        window.userInteractionInHTMLArea = false;
        window.onBrowserHistoryButtonClicked = null;
        $(document).ready(function() {
            $(document).mousedown(function() {
                clearTimeout(window.userInteractionTimeout);
                window.userInteractionInHTMLArea = true;
                window.userInteractionTimeout = setTimeout(function() {
                    window.userInteractionInHTMLArea = false;
                }, 500);
            });
            $(document).keydown(function() {
                clearTimeout(window.userInteractionTimeout);
                window.userInteractionInHTMLArea = true;
                window.userInteractionTimeout = setTimeout(function() {
                    window.userInteractionInHTMLArea = false;
                }, 500);
            });
            if (window.history && window.history.pushState) {
                $(window).on('popstate', function() {
                    if (!window.userInteractionInHTMLArea) {
                        if (window.location.hash && $('#link-' + window.location.hash.replace(/^#/, '')).length) {
                            $('#link-' + window.location.hash.replace(/^#/, '')).trigger('click');
                        }
                        if (!window.location.hash) {
                            $('#link-work').trigger('click');
                        }
                    }
                    if (window.onBrowserHistoryButtonClicked) {
                        window.onBrowserHistoryButtonClicked();
                    }
                });
            }
        });
		
		/* ----------------------------------------------------------- */
        /*  BACK TO MAIN SECTION IN MOBILE
        /* ----------------------------------------------------------- */

        $('#back-mobile').on('click', function(e) {
            $('#main').removeClass('open');
			stop_videos();
        });	
		
		
		/* ----------------------------------------------------------- */
        /*  NEW PROJECT CARDS SYSTEM
        /* ----------------------------------------------------------- */
		
		// Project data
		var projectDetails = {
			1: {
				title: "HR Analytics Dashboard",
				image: "img/projects/project-1.jpg",
				description: "Developed a comprehensive Power BI dashboard to enhance HR analytics capabilities. Analyzed workforce trends, visualized turnover rates, hiring patterns, and employee satisfaction metrics. Enabled faster decision-making with real-time dashboards.",
				tech: "Power BI, SQL, Excel",
				achievement: "30% Reduction in Reporting Time",
				role: "Data Analyst & Developer"
			},
			2: {
				title: "E-Healthcare Platform",
				image: "img/projects/project-2.jpg",
				description: "Developed a comprehensive online medical subscription and pharmaceutical store platform. Designed and implemented the back-end functionality using Python (Django), created a user-friendly responsive front-end utilizing HTML, CSS, and Bootstrap. Managed database using SQLite 3 and performed API testing.",
				tech: "Python (Django), HTML, CSS, Bootstrap, SQLite3, Postman",
				achievement: "Full-stack Development",
				role: "Full Stack Developer"
			}
		};

		// Open project modal
		$('.project-card-new').on('click', function(event){
			event.preventDefault();
			var projectId = $(this).data('project');
			var project = projectDetails[projectId];
			
			if (project) {
				var modalHTML = `
					<img src="${project.image}" alt="${project.title}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 10px 10px 0 0;" />
					<div style="padding: 20px;">
						<h2 style="color: #333; margin-bottom: 15px; font-size: 26px; font-weight: 700; text-transform: uppercase;">${project.title}</h2>
						<p style="color: #555; margin-bottom: 20px; line-height: 1.8; font-size: 15px;">${project.description}</p>
						<div style="margin-top: 20px; padding-top: 15px; border-top: 1px solid #eee;">
							<p style="margin-bottom: 10px;"><strong style="color: #333;">Technologies:</strong> <span style="color: #666;">${project.tech}</span></p>
							<p style="margin-bottom: 10px;"><strong style="color: #333;">Key Achievement:</strong> <span style="color: #666;">${project.achievement}</span></p>
							<p style="margin-bottom: 0;"><strong style="color: #333;">Role:</strong> <span style="color: #666;">${project.role}</span></p>
						</div>
					</div>
				`;
				$('#modalBody').html(modalHTML);
				$('#projectModal').fadeIn(300);
				$('body').addClass('overflow-hidden');
			}
		});

		// Close modal
		$('.modal-close, .project-modal').on('click', function(event){
			if ($(event.target).hasClass('project-modal') || $(event.target).hasClass('modal-close')) {
				event.preventDefault();
				$('#projectModal').fadeOut(300);
				$('body').removeClass('overflow-hidden');
			}
		});
		
		// Prevent modal close when clicking inside
		$('.modal-content').on('click', function(event){
			event.stopPropagation();
		});
		
		/* ----------------------------------------------------------- */
        /*  SLIDER IN PORTFOLIO
        /* ----------------------------------------------------------- */
		$('.portfolio-slider').carousel({
			pause: true,
			interval: false
		});
		
	});

    /* ----------------------------------------------------------- */

})(jQuery);