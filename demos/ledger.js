// 中文：虚构门店数据仅在当前页面中保存。 English: Fictional shop records exist only in the current page.
const shops = [
  {name:'演示门店 A', district:'示例一区', checked:false},
  {name:'演示门店 B', district:'示例一区', checked:true},
  {name:'演示门店 C', district:'示例二区', checked:false}
];
const district = document.querySelector('#district');
const table = document.querySelector('tbody');
const total = document.querySelector('#total');
function render(){
  const rows = shops.filter(shop=>district.value==='全部'||shop.district===district.value);
  total.textContent = rows.filter(shop=>shop.checked).length+' / '+rows.length+' 家已核查';
  table.replaceChildren();
  for(const shop of rows){
    const row=table.insertRow();
    for(const text of [shop.name,shop.district,shop.checked?'已核查':'待核查']) row.insertCell().textContent=text;
    const button=document.createElement('button');
    button.type='button';
    button.textContent=shop.checked?'已完成':'标记已核查';
    button.disabled=shop.checked;
    button.addEventListener('click',()=>{shop.checked=true;render()});
    row.insertCell().append(button);
  }
}
district.addEventListener('change',render);
render();