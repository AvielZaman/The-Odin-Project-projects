function createHome() {
    const homeDiv = document.createElement('div');
    homeDiv.classList.add("home-page");

    // ----- top content -----
    const topContent = document.createElement('div');
    topContent.classList.add("top-content");

    const top_h3 = document.createElement('h3');
    top_h3.textContent = "AUTHENTIC ITALIAN DINING";

    const top_h1 = document.createElement('h1');
    top_h1.textContent = "Bella Cucina ";

    const top_p = document.createElement('p');
    top_p.innerHTML = 'Handmade pasta, wood-fired pizza and family recipes<br>passed down for three generations.';

    const top_img = document.createElement('img');
    top_img.classList.add('content-img');

    topContent.append(top_h3, top_h1, top_p, top_img);

    // ----- bottom content -----
    const bottomContent = document.createElement('div');
    bottomContent.classList.add("bottom-content");

    // header_p_bottom
    const bottom_header = document.createElement('div');
    bottom_header.classList.add('header_p_bottom');

    const bottom_header_h1 = document.createElement('h1');
    bottom_header_h1.textContent = "Our specialties";

    const bottom_header_p = document.createElement('p');
    bottom_header_p.textContent = "A few favorites from our kitchen";

    bottom_header.append(bottom_header_h1, bottom_header_p);

    // specialties
    const bottom_specialties = document.createElement('div');
    bottom_specialties.classList.add('specialties');

    const specialsData = [
        {
            imgClass: 'img1',
            name: 'Margherita Pizza',
            desc: 'San Marzano tomatoes, basil, mozzarella',
        },
        {
            imgClass: 'img2',
            name: 'Tagliatelle al tartufo',
            desc: 'Fresh egg pasta, black truffle, parmesan',
        },
        {
            imgClass: 'img3',
            name: 'Tiramisu',
            desc: 'Mascarpone, espresso, cocoa',
        },
    ];

    specialsData.forEach(({ imgClass, name, desc }) => {
        const bottom_special = document.createElement('div');
        bottom_special.classList.add('special');

        const special_img = document.createElement('img');
        special_img.classList.add('special-img', imgClass);

        const description = document.createElement('div');
        description.classList.add('description');

        const heading = document.createElement('h2');
        heading.textContent = name;

        const text = document.createElement('p');
        text.textContent = desc;

        description.append(heading, text);
        bottom_special.append(special_img, description);
        bottom_specialties.appendChild(bottom_special);
    });

    bottomContent.append(bottom_header, bottom_specialties);
    homeDiv.append(topContent, bottomContent);

    return homeDiv;
};

export default createHome;