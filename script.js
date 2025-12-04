document.addEventListener('DOMContentLoaded', () => {
      $('#opentrailModel').click();
    // --- Data for Card Rendering ---
    const categories = [
        "Apparel", "Corporate Gifts",  "Photo Gifts",
        "Drinkware", "Awards & Trophies", "Business Stationery"
    ];

    const images = ["appral.png"];
    // --- Card Rendering Logic ---
    function createCardHTML(title) {
        return `
        <div class="col-6 col-md-4 col-lg-2 mb-4">
            <div class="card card-clickable" onclick="handleCardClick('${title}')">
                <div class="card-body text-center p-3">
                    <div class="card-img-top bg-info bg-opacity-10 border rounded mb-2 placeholder-box">
                        <div class="placeholder-content"><img class="cardImgSize" src="img/appral.png"/></div>
                    </div>
                    <h6 class="card-title mb-0 card-title-fontsize">${title}</h6>
                </div>
            </div>
        </div>`;
    }

    function renderCards(containerId, data) {
        const container = document.getElementById(containerId);
        if (!container) return;
        let html = '';
        // Repeat the categories array to fill up two rows as per the wireframe
        const fullData = [...data];
        
        // Use a subset of the full data for the best sellers section to show 
        // two rows of 4 items each (8 total items)
        let renderData = fullData; 
        if(containerId === 'best-sellers') {
            renderData = categories.slice(0, 4).concat(categories.slice(4, 8)); // 8 items total
        }

        renderData.forEach(title => {
            html += createCardHTML(title);
        });
        container.innerHTML = html;
    }

    // Render all sections
    renderCards('popular-categories', categories);
    renderCards('business-needs', categories);
    renderCards('best-sellers', categories);


    // --- Card Click Handler (Simulated Action) ---
    window.handleCardClick = (title) => {
        window.location.href = 'demo.html';
        //console.log(`Card Clicked: ${title}`);
        // In a real application, this would redirect the user:
        // window.location.href = `/products?category=${encodeURIComponent(title)}`;
        //alert(`Navigating to ${title} products page.`);
    };

    // --- Slider Interval Setup ---
    // The main image slider is set to 10 seconds (10000ms) in the HTML data attribute.
    // The customer review slider is set to 5 seconds (5000ms) in the HTML data attribute.

    // If you need *custom* JS for the slider instead of data attributes, 
    // you would initialize them like this:
    
    const mainCarousel = document.getElementById('mainImageSlider');
    if (mainCarousel) {
        new bootstrap.Carousel(mainCarousel, {
            interval: 3000 // 5 seconds
        });
    }
    /*
    const reviewCarousel = document.getElementById('customerReviewCarousel');
    if (reviewCarousel) {
        new bootstrap.Carousel(reviewCarousel, {
            interval: 5000 // 5 seconds
        });
    }
    */
});



//sign in and Sign up 
document.addEventListener('DOMContentLoaded', () => {
    // ... (Existing script.js content like card rendering) ...

    // --- Modal Form Submission Handlers (Basic Validation & Feedback) ---

    const signInForm = document.getElementById('signInForm');
    if (signInForm) {
        signInForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Basic form validation (Bootstrap's required attribute handles empty fields)
            const email = document.getElementById('signInEmail').value;
            const password = document.getElementById('signInPassword').value;

            console.log('Attempting Sign In:', { email, password });
            alert(`Sign In attempt for: ${email}. (Simulated success)`);

            // In a real application: Send data to server, then close modal on success
            const signInModal = bootstrap.Modal.getInstance(document.getElementById('signInModal'));
            signInModal.hide();
        });
    }

    const signUpForm = document.getElementById('signUpForm');
    if (signUpForm) {
        signUpForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const email = document.getElementById('signUpEmail').value;
            const name = document.getElementById('signUpName').value;
            
            console.log('Attempting Sign Up:', { name, email });
            alert(`New account creation for: ${name}. (Simulated success)`);

            // In a real application: Send data to server, then close modal on success
            const signUpModal = bootstrap.Modal.getInstance(document.getElementById('signUpModal'));
            signUpModal.hide();
        });
    }

    const forgotPasswordForm = document.getElementById('forgotPasswordForm');
    if (forgotPasswordForm) {
        forgotPasswordForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const email = document.getElementById('resetEmail').value;
            
            console.log('Password Reset Request:', { email });
            alert(`Password reset link sent to: ${email}. (Simulated success)`);

            // Close the modal
            const forgotPasswordModal = bootstrap.Modal.getInstance(document.getElementById('forgotPasswordModal'));
            forgotPasswordModal.hide();
        });
    }

    // --- Modal Switching Feature (Seamless transition between Sign In/Sign Up) ---
    const modals = [
        document.getElementById('signInModal'),
        document.getElementById('signUpModal'),
        document.getElementById('forgotPasswordModal')
    ];

    modals.forEach(modalElement => {
        if (modalElement) {
            modalElement.addEventListener('show.bs.modal', function (event) {
                // If the trigger button has data-bs-dismiss="modal", Bootstrap handles the closing.
                // We just need to make sure the other modal is hidden.
                
                // Hide any other modal that might be open, just in case
                modals.forEach(otherModal => {
                    if (otherModal !== modalElement) {
                        const instance = bootstrap.Modal.getInstance(otherModal);
                        if (instance) instance.hide();
                    }
                });
            });
        }
    });
});