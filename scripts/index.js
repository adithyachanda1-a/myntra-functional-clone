let bagItems;
onload();
function onload(){
    let bagItemsStr=localStorage.getItem('bagItems');
    bagItems=bagItemsStr ? JSON.parse(bagItemsStr):[];
    displayItemsOnHomePage();
    displaybagicon();


}

function addToBag(itemId){
    bagItems.push(itemId);
    localStorage.setItem('bagItems',JSON.stringify(bagItems));
    displaybagicon();




}

function displaybagicon(){
    let bagItemCountElementcount=document.querySelector('.bag-item-count');
    if(bagItems.length>0){
        bagItemCountElementcount.style.visibility='visible';
        bagItemCountElementcount.innerText=bagItems.length;
    }else{
        bagItemCountElementcount.style.visibility='hidden';

    }

}

function displayItemsOnHomePage(){
    let itemsContainerElement=document.querySelector('.items-container');
    if(!itemsContainerElement){
        return;
    }
    let innerHTML='';
    items.forEach(item=>{
        innerHTML+=`<div class="item-container">
                    <img class="item-image" src="${item.image}" alt="item image">
                    <div class="rating">
                        ${item.rating.stars}⭐|${item.rating.count}
                    </div>
                    <div class="company-name">${item.item_name}</div>
                    <div class="item-name">${item.company}</div>
                    <div class="price">
                        <span class="current-price">Rs ${item.current_price}</span>
                        <span class="original-price">Rs ${item.original_price}</span>
                        <span class="discount">(${item.discount_percentage}% OFF)</span>
                    </div>
                    <button class="btn-add-bag" onclick="addToBag(${item.id})">Add to Bag</button>
                </div>`
    });

    itemsContainerElement.innerHTML=innerHTML;

}
