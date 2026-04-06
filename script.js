fetch('data.json')
  .then(response => response.json())
  .then(data => {
    const container = document.getElementById('product-list');

    data.forEach(product => {
      const div = document.createElement('div');
      div.className = 'product';

      div.innerHTML = `
        <img src="${product.image}" width="100%">
        <h3>${product.name}</h3>
        <p>${product.price}</p>
      `;

      container.appendChild(div);
    });
  });