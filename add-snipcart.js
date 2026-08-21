const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Add Snipcart CSS to Head
if (!html.includes('snipcart.css')) {
  html = html.replace('</head>', `
    <link rel="preconnect" href="https://app.snipcart.com" />
    <link rel="preconnect" href="https://cdn.snipcart.com" />
    <link rel="stylesheet" href="https://cdn.snipcart.com/themes/v3.4.1/default/snipcart.css" />
  </head>`);
}

// 2. Add Snipcart JS and API Key to Body
if (!html.includes('snipcart.js')) {
  html = html.replace('</body>', `
    <script async src="https://cdn.snipcart.com/themes/v3.4.1/default/snipcart.js"></script>
    <div hidden id="snipcart" data-api-key="YOUR_SNIPCART_API_KEY"></div>
  </body>`);
}

// 3. Add Cart Button next to the User button
if (!html.includes('snipcart-checkout')) {
  html = html.replace(/<button id="user-btn"[^>]*>([\s\S]*?)<\/button>/, match => {
    return match + `
      <button class="snipcart-checkout fixed bottom-6 left-48 z-[100] bg-[#111] border border-[#ff0000]/40 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition-transform flex items-center gap-2">
        <iconify-icon icon="lucide:shopping-cart" class="text-xl"></iconify-icon>
        <span>Cart</span>
        <span class="snipcart-items-count bg-[#ff0000] text-black text-xs px-2 py-0.5 rounded-full ml-1">0</span>
      </button>
    `;
  });
}

// 4. Make Admin Login more visible
if (html.includes('admin-login-link')) {
  html = html.replace(
    'class="text-xs text-white/30 hover:text-[#ff0000] transition-colors"',
    'class="text-sm font-bold text-white/80 hover:text-[#ff0000] transition-colors bg-black/50 p-2 rounded-lg border border-white/10"'
  );
}

// 5. Update Add Buttons to Snipcart buttons
// We need to parse each product block to get its name, price, and ID.
let productIdCounter = 1;

html = html.replace(/<div class="reveal bg-\[#111\] border border-white\/5 rounded-\[2\.5rem\] p-8 flex flex-col group cursor-pointer hover:border-\[#ff0000\]\/40 transition-all duration-500 h-full">([\s\S]*?)<span class="text-xs font-bold uppercase tracking-widest text-white group-hover:text-\[#ff0000\] transition-colors flex items-center gap-2">Add <iconify-icon icon="lucide:arrow-right"><\/iconify-icon><\/span>\s*<\/div>/g, (match, inner) => {
  
  // Extract Name (e.g. <h3 class="...">Product Name</h3>)
  let nameMatch = inner.match(/<h3[^>]*>([^<]+)<\/h3>/);
  let name = nameMatch ? nameMatch[1].trim() : `Item ${productIdCounter}`;
  
  // Extract Price (e.g. <span class="text-xl font-bold text-[#ff0000]">$65.00</span>)
  let priceMatch = inner.match(/<span[^>]*>\$([\d\.]+)<\/span>/);
  let price = priceMatch ? priceMatch[1] : "0.00";
  
  // Replace the Add button with a Snipcart Add Button
  let snipcartBtn = `<button class="snipcart-add-item text-xs font-bold uppercase tracking-widest text-white group-hover:text-[#ff0000] transition-colors flex items-center gap-2"
    data-item-id="product-${productIdCounter}"
    data-item-price="${price}"
    data-item-name="${name}"
    data-item-url="/"
    >Add To Cart <iconify-icon icon="lucide:arrow-right"></iconify-icon></button></div>`;
    
  productIdCounter++;
  
  return `<div class="reveal bg-[#111] border border-white/5 rounded-[2.5rem] p-8 flex flex-col group cursor-pointer hover:border-[#ff0000]/40 transition-all duration-500 h-full">${inner}${snipcartBtn}`;
});

fs.writeFileSync('index.html', html);
console.log('Successfully added Snipcart!');
