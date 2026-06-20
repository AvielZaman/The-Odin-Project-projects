function createContact() {
    const contactDiv = document.createElement('div');
    contactDiv.classList.add("contact-page");

    /* ----- headers ----- */
    const headersDiv = document.createElement('div');
    headersDiv.classList.add('headers');

    const header_h3 = document.createElement('h3');
    header_h3.textContent = "GET IN TOUCH";

    const header_h1 = document.createElement('h1');
    header_h1.textContent = "We'd love to host you";

    headersDiv.append(header_h3, header_h1);

    /* ----- container (form + info) section ----- */
    const containerDiv = document.createElement('div');
    containerDiv.classList.add('container');

    // form section
    const formDiv = document.createElement('div');
    formDiv.classList.add('form-side');

    const form = document.createElement('form');
    const fieldset = document.createElement('fieldset');
    const legend = document.createElement('legend');
    legend.textContent = "Send a message";
    const br = document.createElement('br');

    const inputsDiv = document.createElement('div');
    inputsDiv.classList.add('inputs');

    const name_input = document.createElement('input');
    name_input.type = 'text';
    name_input.id = "full_name";
    name_input.name = "full_name";
    name_input.placeholder = "Full name";

    const email_input = document.createElement('input');
    email_input.type = 'email';
    email_input.id = "email";
    email_input.name = "email";
    email_input.placeholder = "Email address";

    const text_area = document.createElement('textarea');
    text_area.id = "message";
    text_area.name = "message";
    text_area.placeholder = "Your message";

    inputsDiv.append(name_input, email_input, text_area);
    fieldset.append(legend, br, inputsDiv);
    form.appendChild(fieldset);

    const btn = document.createElement('button');
    btn.classList.add('btn');
    btn.textContent = "Send message";

    formDiv.append(form, btn);

    // info section
    const infoDiv = document.createElement('div');
    infoDiv.classList.add('info-side');

    const contact = document.createElement('div');
    contact.classList.add('contact');

    const contact_h3 = document.createElement('h3');
    contact_h3.textContent = "Visit us";

    const detailsDiv = document.createElement('div');
    detailsDiv.classList.add('details');

    const location_p = document.createElement('p');
    const location_p_icon_span = document.createElement('span');
    location_p_icon_span.classList.add('icon');
    location_p_icon_span.textContent = "📍";
    const location_p_span = document.createElement('span');
    location_p_span.textContent = 'Derech HaShalom, Tel Aviv';
    location_p.append(location_p_icon_span, location_p_span);

    const phone_p = document.createElement('p');
    const phone_p_icon_span = document.createElement('span');
    phone_p_icon_span.classList.add('icon');
    phone_p_icon_span.textContent = "📞";
    const phone_p_span = document.createElement('span');
    phone_p_span.textContent = '+972 3-555-0123';
    phone_p.append(phone_p_icon_span, phone_p_span);

    const email_p = document.createElement('p');
    const email_p_icon_span = document.createElement('span');
    email_p_icon_span.classList.add('icon');
    email_p_icon_span.textContent = "✉";
    const email_p_span = document.createElement('span');
    email_p_span.textContent = 'hello@bellacucina.com';
    email_p.append(email_p_icon_span, email_p_span);

    const dates_p = document.createElement('p');
    const dates_p_icon_span = document.createElement('span');
    dates_p_icon_span.classList.add('icon');
    dates_p_icon_span.textContent = "🕐";
    const dates_p_span = document.createElement('span');
    dates_p_span.textContent = 'Sun-Fri, 12:00-00:00';
    dates_p.append(dates_p_icon_span, dates_p_span);

    detailsDiv.append(location_p, phone_p, email_p, dates_p);

    const locationImg = document.createElement('div');
    locationImg.classList.add('location-img');

    contact.append(contact_h3, detailsDiv, locationImg);
    infoDiv.appendChild(contact);
    containerDiv.append(formDiv, infoDiv);
    contactDiv.append(headersDiv, containerDiv);

    return contactDiv;
};

export default createContact;