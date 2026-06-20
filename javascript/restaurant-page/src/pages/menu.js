function createMenu() {
    const menuDiv = document.createElement('div');
    menuDiv.classList.add("menu-page");

    // ----- headers ------
    const headers = document.createElement('div');
    headers.classList.add('headers');

    const headers_h3 = document.createElement('h3');
    headers_h3.textContent = "our menu";
    const headers_h1 = document.createElement('h1');
    headers_h1.textContent = "A Taste of Naples";

    headers.append(headers_h3,headers_h1);

    // ----- menu section -----
    const menuSection = document.createElement('div');
    menuSection.classList.add('menu-section');

    const categories = ["Antipasti", "Pasta" ,"Secondi", "Dolci"];

    // items must be ordered by category!
    const itemsData = [
        {
            name: "Bruschetta al pomodoro",
            desc: "Grilled bread, vine tomatoes, basil, garlic",
            price: 9,    
        },
        {
            name: "Burrata e prosciutto",
            desc: "Burrata, san daniele prosciutto, fig",
            price: 14,    
        },
        {
            name: "Carpaccio di manzo",
            desc: "Thin-sliced beed, arugula, parmesan",
            price: 13,    
        },
        {
            name: "Tagliatelle al tartufo",
            desc: "Fresh egg pasta, black truffle, parmesan",
            price: 22,    
        },
        {
            name: "Spaghetti alle vongole",
            desc: "Clams, garlic, white wine, chilli",
            price: 19,    
        },
        {
            name: "Ravioli di zucca",
            desc: "Pumpkin ravioli, sage butter, parmesan",
            price: 18,    
        },
        {
            name: "Saltimbocca alla romana",
            desc: "Veal, prosciutto, sage, marsala",
            price: 26,    
        },
        {
            name: "Branzino al forno",
            desc: "Roasted sea bass, lemnon, capers",
            price: 24,    
        },
        {
            name: "Pollo alla cacciatora",
            desc: "Braised chicken, tomato, olives, herbs",
            price: 21,    
        },
        {
            name: "Tiramisu",
            desc: "Mascarpone, espresso, cocoa",
            price: 9,    
        },
        {
            name: "Panna cotta",
            desc: "Vanilla cream, berry compote",
            price: 8,    
        },
        {
            name: "Cannoli sicilianni",
            desc: "Ricotta, candied orange, pistachio",
            price: 8,    
        },
    ];

    categories.forEach((category, index) => {
        const categoryDiv = document.createElement('div');
        categoryDiv.classList.add('category');

        const header = document.createElement('h2');
        header.textContent = category;

        const hr = document.createElement('hr');

        const itemsDiv = document.createElement('div');
        itemsDiv.classList.add('items');

        // grab this category's 3 items from the flat array
        const categoryItems = itemsData.slice(index * 3, index * 3 + 3);

        categoryItems.forEach(({name,desc,price}) => {
            const itemDiv = document.createElement('div');
            itemDiv.classList.add('item');

            const itemDesc = document.createElement('div');
            itemDesc.classList.add('item-description');

            const itemH3 = document.createComment('h3');
            itemH3.textContent = name;

            const itemP = document.createElement('p');
            itemP.textContent = desc;

            itemDesc.append(itemH3,itemP);

            const itemPrice = document.createElement('div');
            itemPrice.classList.add('price');
            itemPrice.textContent = `$${price}`;

            itemDiv.append(itemDesc, itemPrice);
            itemsDiv.appendChild(itemDiv);
        });

        categoryDiv.append(header, hr, itemsDiv);
        menuSection.appendChild(categoryDiv);
    });
    

    menuDiv.append(headers, menuSection);
    
    return menuDiv;
};

export default createMenu;