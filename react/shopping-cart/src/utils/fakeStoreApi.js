async function fetchProductById(productId) {
    const response =  await fetch(`https://fakestoreapi.com/products/${productId}`)
    if(!response.ok){
        throw new Error(`Response Status: ${response.status}`);
    }

    const product = await response.json();
    return product;
}

// when calling, need to do : const product = await fetchProductById(productId);

/* response:
    { 
     "id": 0,
     "title": "string",
     "price": 0.1,
     "description": "string",
     "category": "string",
     "image": "http://example.com"
     }
*/

export default fetchProductById;