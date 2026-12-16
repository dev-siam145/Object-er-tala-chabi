const profile={
    name:"siam",
    age:28,
    profession:"programmer"
}
const profileKeys=Object.keys(profile);
const hasProfession=profileKeys.includes("profession");
console.log(hasProfession);
