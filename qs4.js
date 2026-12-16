const phone={
    brand:"samsung",
    model:"m14",
    price:25000
}
const keys=Object.keys(phone);
for(const key of keys){
    const values=phone[key]
    console.log(key,values);
    
}