angular.module('myCart',[])
.controller('SLAdd',SLAdd)
.controller('SLShow',SLShow)
.service('CartService',CartService)
function CartService()
{
    var ser = this;
    var items=[];
    ser.addItem = function(itemName,quantity)
    {
        var item ={name:itemName,quantity:quantity};
        items.push(item);
    }
    ser.removeItem = function(index)
    {
        items.splice(index,1);
    }
    ser.showItem = function(){return items;}
}
SLAdd.$inject =['CartService'];
function SLAdd(CartService)
{
    var Adder = this;
    Adder.itemName=""
    Adder.quantity=""
    Adder.addItem=function(){CartService.addItem(Adder.itemName,Adder.quantity)}
}
SLShow.$inject=['CartService'];
function SLShow(CartService)
{
    var Display = this;
    Display.items = CartService.showItem();
    Display.removeItem = function(index){CartService.removeItem(index)}
}


