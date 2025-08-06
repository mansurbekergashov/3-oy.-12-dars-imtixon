function charCounter(str) {
    let index = 0;
    
    let result = {
        harflar: {
            unli: {},
            undosh: {}
        },
        sonlar: {},
        belgilar: {},
        boshJoylar: 0
    };


    const unli = "aeiou";
    const undosh = "bcdfghjklmnpqrstvwxyz";


    while (index < str.length) {

        if (str[index] in result["harflar"]["unli"]) {
            result["harflar"]["unli"][str[index]] += 1;
        }
        else if (unli.includes(str[index].toLowerCase())) {
            result["harflar"]["unli"][str[index]] = 1;
        }
        else if (str[index] in result["harflar"]["undosh"]) {
            result["harflar"]["undosh"][str[index]] += 1;
        }
        else if (undosh.includes(str[index].toLowerCase())) {
            result["harflar"]["undosh"][str[index]] = 1;
        }
        else if (str[index] in result["sonlar"]) {
            result["sonlar"][str[index]] += 1;
        }
        else if (!isNaN(str[index]) && str[index] !== " ") {
            result["sonlar"][str[index]] = 1;
        }
        else if (str[index] === " ") {
            if ("boshJoylar" in result) {
                result["boshJoylar"] += 1;
            } else {
                result["boshJoylar"] = 1;
            }
        }
        else {
            if (str[index] in result["belgilar"]) {
                result["belgilar"][str[index]] += 1;
            } else {
                result["belgilar"][str[index]] = 1;
            }
        }
        index++;

    }

    return result;

}

const lastResult = charCounter("assalomu alaykum, birodarim yaxshimisan? seni 3 marta daladan qidirdim, lekin hech ham topa olmadim!");

console.log(lastResult);   

//------------------------------------------------------------------------------------------------------------------------------














// ---------------------------------------------------
// 2-masala

// Shunaqangi funksiya yozingki, siz yozgan funksiya array va gender parametrlarini qabul qilsin. So'rlagan jins vakillarining o'rtacha yoshini qaytarsin.

// O'rtacha yosh = jami yoshlar / son



function getMiddleAge(array, gender){
    let son =0;
    let jamiYoshlar=0;

    array.forEach((student)=>{
        if (student.gender===gender){
            son+=1;
            jamiYoshlar+=student.age
        }

    });



    let ortachaYosh=0;
    if (son>0){
        ortachaYosh=jamiYoshlar/son;
    };

    return ortachaYosh;
};


const students = [
  { name: "Fotima", gender: "female", id: 1, age: 45 },
  { name: "Aziz", gender: "male", id: 4, age: 32 },
  { name: "Zuhra", gender: "female", id: 2, age: 23 },
  { name: "Malika", gender: "female", id: 3, age: 78 },
  { name: "Mavlon", gender: "male", id: 7, age: 43 },
  { name: "Adiba", gender: "female", id: 54, age: 26 },
];

const result2=getMiddleAge(students, "male");
console.log(Math.floor(result2));

//------------------------------------------------------------------------------------------------------------------------------














// ---------------------------------------------------
// 3-masala

// Ushbu masala juda ham qiziq. 1-masala va 2-masalani ishladingiz. Endi shu 2 ta masalani qanday ishlaganingizni to'liq izohlashtiring. Har bir masalaning har bir qator kodini sharhlang.




// 1-masala uchun sharh:


/*  function charCounter(str) {   // charCounter degan funksiya ochdim
    let index = 0;                // index degan o'zgaruvchi ochib 0 ga tengladim
    
    let result = {                // result degan bo'sh obyekt ochdim
        harflar: {                // resultni ichiga harflar obyektini ochdim
            unli: {},             // harflar obyektini ichiga unli degan bo'sh obyekt ochdim
            undosh: {}            // va xuddi shuni undoshini ham ochdim
        },                        // result yopildi
        sonlar: {},               // endi resultni ichiga sonlar degan bo'sh obyekt ochdim
        belgilar: {},             // resultni ichiga belgilar degan bo'sh obyekt ochdim
        boshJoylar: 0
    };                            // result yopildi


    const unli = "aeiou";         // unli degan o'zgaruvchiga unli harflarni string ko'rinishida saqladim
    const undosh = "bcdfghjklmnpqrstvwxyz";           // undosh degan o'zgaruvchiga undosh harflarni string ko'rinishida saqladim


    while (index < str.length) {                                 // str uzunligi tugaguncha while siklini ochdim

        if (str[index] in result["harflar"]["unli"]) {           // agar strning indexdagi harfi result["harflar"]["unli"] obyektida mavjud bo'lsa
            result["harflar"]["unli"][str[index]] += 1;          // unli obyektidagi shu harfni 1 ga oshirdim
        }
        else if (unli.includes(str[index].toLowerCase())) {      // agar unli o'zgaruvchida strning indexdagi harfi mavjud bo'lsa
            result["harflar"]["unli"][str[index]] = 1;           // unli obyektiga shu harfni 1 ga tenglab qo'ydim
        }
        else if (str[index] in result["harflar"]["undosh"]) {    // agar strning indexdagi harfi result["harflar"]["undosh"] obyektida mavjud bo'lsa
            result["harflar"]["undosh"][str[index]] += 1;        // undosh obyektidagi shu harfni 1 ga oshirdim
        }
        else if (undosh.includes(str[index].toLowerCase())) {    // agar undosh o'zgaruvchi ichida strning indexdagi harfi bo'lsa  
            result["harflar"]["undosh"][str[index]] = 1;         // result ichidagi undosh obyektiga shu harfni 1 ga tenglab qo'ydim
        }
        else if (str[index] in result["sonlar"]) {               // agar strning indexdagi harfi result["sonlar"] obyektida mavjud bo'lsa
            result["sonlar"][str[index]] += 1;                   // sonlar obyektidagi shu harfni 1 ga oshirdim
        }
        else if (!isNaN(str[index]) && str[index] !== " ") {     // agar strning indexdagi harfi son bo'lsa(!isNaN) va bo'sh joy bo'lmasa
            result["sonlar"][str[index]] = 1;                    // sonlar obyektiga shu harfni 1 ga tenglab qo'ydim
        }
        else if (str[index] === " ") {                           // agar strning indexdagi harfi bo'sh joyga teng bo'lsa 
            if ("boshJoylar" in result) {                        // agar boshJoylar obyekti result obyekti ichida mavjud bo'lsa
                result["boshJoylar"] += 1;                       // boshJoylar obyektidagi qiymatini 1 ga oshirdim  
            } else {                                             // aks holda
                result["boshJoylar"] = 1;                        // boshJoylar obyektidagi qiymatni 1 ga tenglab qo'ydim
            }
        }                                                       
        else {                                                   // aks holda 
            if (str[index] in result["belgilar"]) {              // agar strning indexdagi harfi result ichidagi belgilar obyekti ichida bo'lsa 
                result["belgilar"][str[index]] += 1;             // belgilar obyektidagi shu harfni 1 ga oshirdim
            } else {                                             // aks holda
                result["belgilar"][str[index]] = 1;              // belgilar obyektiga shu harfni 1 ga tenglab qo'ydim
            }                                       
        }                                                        // shartlar yopildi , tugadi
        index+=1;                                                // while sikli cheksiz ishlab ketmasligi uchun indexni 1 ga oshirdim

    }                                                            // while sikli yopildi 

    return result;                                               // funksiya oxirida yakuniy result obyektini qaytardim

}                                                                // funksiya yopildi



const lastResult = charCounter("assalomu alaykum, birodarim yaxshimisan? seni 3 marta daladan qidirdim, lekin hech ham topa olmadim!");          //lastResult o'zgaruvchisiga charCounter funksiyasini chaqirib, unga matn uzatdim

console.log(lastResult);   */                                                                                                                    // consolga lastResult obyektini chiqardim




//----------------------------------------------------------------------------------







// 2-masala uchun sharh:



/* function getMiddleAge(array, gender){                           // getMiddleAge degan funksiya ochdim va ichiga array va gender parametrlarini berdim
    let son = 0;                                                // son degan o'zgaruvchi ochdim va 0 ga tengladim
    let jamiYoshlar=0;                                          // jamiYoshlar degan o'zgaruvchi ochdim va uni ham 0 ga tengladim

    array.forEach((student)=>{                                  // array parametriga forEach metodini qo'lladim   va ichiga arrow function yozdim , function parametriga student ni berdim
        if (student.gender===gender){                           // agar student obyektining genderi funksiya parametridagi genderga teng bo'lsa
            son+=1;                                             // sonni 1 ga oshirdim 
            jamiYoshlar+=student.age                            // jamiYoshlar o'zgaruvchisiga student obyekti ichidagi age ni qo'shdim
        }                                                       // shart yopildi

    });                                                         // funksiya yopildi



    let ortachaYosh=0;                                          // ortachaYosh degan o'zgaruvchi ochdim va 0 ga tengladim
    if (son>0){                                                 // agar son 0 dan katta bo'lsa 
        ortachaYosh=jamiYoshlar/son;                            // ortachaYosh ni topish uchun jamiYoshlarni songa bo'ldim
    };                                                          // shart yopildi

    return ortachaYosh;                                         // ortachaYosh qaytarildi
};


const students = [                                              // students degan array ochdim va uni ichiga bir nechta obyekt qo'shdim
  { name: "Fotima", gender: "female", id: 1, age: 45 },         // birinchi obyekt
  { name: "Aziz", gender: "male", id: 4, age: 32 },             // ikkinchi obyekt
  { name: "Zuhra", gender: "female", id: 2, age: 23 },          // uchinchi obyekt
  { name: "Malika", gender: "female", id: 3, age: 78 },         // to'rtinchi obyekt
  { name: "Mavlon", gender: "male", id: 7, age: 43 },           // beshinchi obyekt
  { name: "Adiba", gender: "female", id: 54, age: 26 },         // oltinchi obyekt
];                                                              // array yopildi

const result2=getMiddleAge(students, "female");                 // result2 degan o'zgaruvchi ochdim va getMiddleAge ni chaqirib ichiga argument sifatida students ni va "male" yoki "female" qiymat berdim
console.log(Math.floor(result2)); */                            // consolga result2 ni chiqardim



//-----------------------------------------------------------------------------------------------------------------------------------------------


















// ---------------------------------------------------
// 4-masala

// Ushbu oyda qiynalgan mavzularingiz ro'yhatini to'liq yozing.


// ushbu oyda men bir nechta obyektlarga murojatt qilishga qiynaldim





