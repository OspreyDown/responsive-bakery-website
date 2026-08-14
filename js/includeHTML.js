async function includeHTML() {
    const elements = document.querySelectorAll('[data-include-html]');

    for (const element of elements) {
        const file = element.getAttribute('data-include-html');
        if (file) {
            try {
                const response = await fetch(file);
                if (response.ok) {
                    const html = await response.text();
                    element.innerHTML = html;
                } else {
                    element.innerHTML = "Page not found.";
                }
            } catch (error)
            {
                console.error("Fetch error:", error);
                element.innerHTML = "Error loading content.";
            }

            element.removeAttribute('data-include-html');
            await includeHTML(); // Recursively include nested content
            return; // Exit after one include to allow recursion
        }
    }
}

includeHTML();