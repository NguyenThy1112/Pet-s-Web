if(localStorage.getItem("cart")==null){
    localStorage.setItem("cart",JSON.stringify([]));
}
getElementById('show').innerHTML(show());
function show(){
    // var cartcount=document.getElementById("countcart");
    // var cart=JSON.parse(localStorage.getItem("cart"));
    // var countc=cart.length;
    // cartcount.inner=countc;
}
function addtocart(x){
    var boxsp = x.parentElement.parentElement;
    // var img=boxsp.querySelector("img").src;
    var name=document.getElementById('name').innerHTML;
    var cost=document.getElementById('cost').innerHTML;
    var sp={
        // "img": img,
        "name":name,
        "cost": cost
    };
    var cart=JSON.parse(localStorage.getItem("cart"));
    cart.push(sp);
    localStorage.setItem("cart",JSON.stringify(cart));
    alert("Đã Thêm Vào Giỏ Hàng");
    // var cartcount=document.getElementById('countcart');
    // var countc=cart.length;
    // cartcount.innerHTML=countc;
}
function loadgiohang(){
    var cart=JSON.parse(localStorage.getItem("cart"));
    var cart_html="";
    // let thanhtien=sp['cost']*1;
    for(let i=0;i<cart.length;i++){
        const sp=cart[i];
        cart_html+='<tr><td>'+(i+1)+'</td><td>'+sp['name']+'</td><td>'+sp['cost']+'</td><td><button class="btn btn-primary" onclick="removeitem(this)">Xóa</button></td></tr>';
    }
    document.getElementById('cart').innerHTML=cart_html;
}
function removeitem(x){
    var boxsp=x.parentElement.parentElement;
    var stt_san_pham_xoa=boxsp.querySelector("td").innerHTML-1;
    var cart=JSON.parse(localStorage.getItem("cart"));
    cart.splice(stt_san_pham_xoa,1);
    localStorage.setItem("cart",JSON.stringify(cart));
    alert("Bạn đã xóa thành công");
    loadgiohang();
}