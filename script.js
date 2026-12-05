




document.addEventListener("DOMContentLoaded", () => {

/* =====================================================
   1. COLOUR DATA
===================================================== */

const colourCodes = {
    "Mustard Yellow": "#D6A21E",
    "Olive Green": "#708238",
    "Rust": "#B7410E",
    "Coral": "#FF7F50",
    "Warm Beige": "#D8B99C",
    "Navy Blue": "#000080",
    "Lavender": "#B57EDC",
    "Emerald Green": "#046307",
    "Rose Pink": "#F4C2C2",
    "Burgundy": "#800020",
    "Teal": "#008080",
    "Soft Pink": "#F8C8DC",
    "Ivory": "#FFFFF0",
    "Sage Green": "#B2AC88",
    "Dusty Rose": "#DCAE96"
};


/* =====================================================
   2. OUTFIT CATEGORY DATA
===================================================== */

const productCategories = {

    western: {
        title: "Western Wear",
        names: [
            "Casual Top",
            "Elegant Dress",
            "Wide Leg Jeans Outfit",
            "Crop Top Outfit",
            
        ],
        basePrice: 799
    },

    ethnic: {
        title: "Ethnic Wear",
        names: [
            "Straight Kurta Set",
            "Anarkali Suit",
            "Palazzo Suit",
            "Sharara Set",
            
        ],
        basePrice: 999
    },

    traditional: {
        title: "Traditional Wear",
        names: [
            "Traditional Saree",
            "Silk Saree",
            "Half Saree",
            "Traditional Lehenga",
           
        ],
        basePrice: 1499
    },

    "indo-western": {
        title: "Indo-Western Wear",
        names: [
            "Modern Co-ord Set",
            "Minimalist Dress",
            "Statement Outfit",
            "Chic Jumpsuit",
           
        ],
        basePrice: 1199
    }

};


/* =====================================================
   3. INITIALIZE IMAGE SLOTS
===================================================== */

const allColours = Object.keys(colourCodes);
const categoryKeys = Object.keys(productCategories);

const outfitImages = {};

allColours.forEach(colour => {

    outfitImages[colour] = {};

    categoryKeys.forEach(category => {

        outfitImages[colour][category] = [
            "", "", "", ""
        ];

    });

});


/* =====================================================
   4. MUSTARD YELLOW IMAGES
===================================================== */

outfitImages["Mustard Yellow"].western = [

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRWhXmY8kJBy2iBmpX8BROELA7GiO_35IqfWfGXIEVgg&s=10",

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTppC2KllDBrvczewMXyhrNaTxfa9rInjJKGw7UBxdcyQ&s=10",

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQ0oXd1NU_MMOCo_5vErXJ7cKsxBkHBBKlcTzF1ee_Bg&s",

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUaQc6QHWH6-R-uHvwwbNa0eNN-3JhZjXyHYRloTiPoA&s=10",

    
];


outfitImages["Mustard Yellow"].ethnic = [

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlrLByZhcG5dTPqqZQUB9dnK1AmnxkQ7sb_RjWiy3hEA&s=10",

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUmIDd7FfQ-FCBgmZ2K9Vj3CLUd2SG9jDN-ebiW8m8RA&s=10",

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTF0erLFGL5DYycyVwFKEX3_t8xl79eqLiOBaiN9cZtmA&s=10",

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk42B6fcb-Fd2hRXZAT-21P34io1yinVpHtLB2OKBf5w&s",

    
];


outfitImages["Mustard Yellow"].traditional = [

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfJcQosOUo-UkPKAgWZsMBTwP_utv1fwVY84zlLZghmA&s=10",

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJhpVu8Kg8WLOA24pH-zDbZOMiUupG6aenC6wQY_vVog&s=10",

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvIFhemdOjI3Zp4w0ug8GgIBm9MbZdPDdksbeNMp9_mw&s=10",

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYbyMk3TU2tMgjJfsYCkkH21stM-lz2BdZvJ68-bMS1Q&s=10",

    
];


outfitImages["Mustard Yellow"]["indo-western"] = [


    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcxRRpE8poTmHEoh8FLoc68G-7ipHOaKle3_0mvt4s6Q&s=10",

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSF9jSP0UJEj8U--NLNJ_XSpRvMKpYeBgjoQlyGVrMzcA&s=10",

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZAfu58zAnW6skkoiBmBX3bvuBg8yFDJOkixJ4sztS6A&s=10",

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKp6OK7NDS4u3AqMMHW0ya3EjwbQElRdAhPkovIQ9M7A&s",

    
];


/* =====================================================
   5. NAVY BLUE IMAGES
===================================================== */

outfitImages["Navy Blue"].western = [

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5MwV2da3o68zy4HZbti4sNjyLzQ7M3AGnT5NemdBWBA&s",

    "https://www.wforwoman.com/cdn/shop/files/23FEW19309-219035_1.jpg?v=1721310506",

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRR_FxIsvKXIRmJso1Ycqxlu8gLjWXI3KsMmIsDsfuTMw&s=10",

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSx7CubvrurIoNfaTZxoBo0FYF-gzkdyCCOzAKKyyqKkQ&s",

   
];


outfitImages["Navy Blue"].ethnic = [

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFvT7wX9SNcRkbJQlgk9_jghjdfv0tPZ7mW9wCm1thpg&s=10",

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFBOGJ7QQItABWRis3fOqagzE_G2KS1QIHXVDxNOs01Q&s=10",

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjFOZdznR67NYI7Bm3zkiMiObiI7x74vvVJ12TGoJ3iQ&s",

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0FZq3FyBTwVXaR7ut0F3e-VRronFkT3-oYtscbphSag&s=10",

    
];


outfitImages["Navy Blue"].traditional = [

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWMUd6LQt_ouYTsGsIpSbG4zyJbxz-jXOaeZzCtQD0Gw&s=10",

    "https://i.pinimg.com/originals/63/e7/77/63e7777057b671a870b7f212ea71874b.jpg",

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSPMsmuvLIgSuZL3nS3z9C1kX9zNzDsAqP2mXNDzxzXA&s=10",

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFiveDb371wtdzr8bIs5VagMJah8xDDLaJ6-OLUkT50Q&s=10",

   
];


outfitImages["Navy Blue"]["indo-western"] = [

    "https://i.pinimg.com/736x/5c/5c/97/5c5c97b2e3d90a36487af6df4835d499.jpg",

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6T61FJwEMY3yngHWluuUfjUUJgmXLMpU83KwgMLIBDw&s=10",

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR--jnhWX2t881qEcW-1YIcpCqSm2yUgiuujJ1NpBNyVA&s=10",

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_LJoHnfrP4NilqrYB0EKwdzDml1YOibGD_I3SdT2Axw&s=10",

    
];


outfitImages["Rust"].western = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbpJdnchh7d7fz2bRAWaUTUhpOLlvQrm5PQvgblhfnxw&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_nis49GxNrQhrhcvor5-vnaOoYTd1T3aD2qORycO-YQ&s",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSafJGUfkznzl7aK9jS8KqGsYqlfuTgP12I7BFhK_zPQ&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7RveLCbyoNJyzntGjKegMYIk9m6-dn5ejVPnjSt00qg&s=10",

 
];


outfitImages["Rust"].ethnic = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqYCdtgtFrBRDJbCbvuYoraqFTXp96Fu9_gaogLIogPA&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlnIoccav9--Awv7I2iuk68ZCaR7AAubs1t2FpCTSS7A&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqfWYgbeoMSf0W0jv2-dhPtAXKPBq6L_ggB5yDRyQu1w&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcFirkyp5Y-_S3sGudkWM6jH2mw7UhyGlIUwKG34ODvg&s=10",

   
];

outfitImages["Rust"].traditional = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQM1XiDGVemJaUKcidstR6dJaHVs-G60REvuLhdEJlzHg&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkrrcSrRsIf8T99vxXW_DPt3hTtlmnRAUCoF-rekWz8g&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJPBM9g0hoFt2apc8rrrUqgPp1TJMJunil-DBav_-E2w&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6nRlUHf5iI0oJbUwCdi4z6bmGp8w3f-avTDGTGh9WcA&s=10",


   
];



outfitImages["Rust"]["indo-western"] = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPifY59uIQfXDG34DAqGgzQDsdIDPGkGbd2TOViQHdyA&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIMnOXj8--f2b48XU7PJ41IyA0p_sOhfMpxhMrBvpFlg&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtEKLz-CDMkTZAY5ujBWKC4U1KI7NYJLb60EVVuzIHKQ&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-pq05ons7MNTi_MyyW9GV6b9giX0OcZIDoZJ61auEdw&s=10",

];
outfitImages["Coral"].western = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTw8u46_L2GyCLln0_rQ7TEuLyQ2G2doFAxaZoVdl-FgA&s",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdhwHAgeEuZGU9CNwSjBsSjw4sBVV9fySUaQN5iHUjMQ&s",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPXSLjEY87l1mTAkVAH9KfKs9kSYmWBaJyfsz0W58THA&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRzpjrwJhoALqHbolbOQfd2QyPqR-cxDwJmCkuJ-TChg&s=10"
 
];


outfitImages["Coral"].ethnic = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUN0kiEob_wN3iuyRuGMT3WwtnQMiIJadYLe9NLYu05w&s",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSbSDhv3iTgRfIFoymRq7kdUEK9lVcXRRG42DQHXE_GQ&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKT8QBe7o9o9fJM26xSsGrME2l9CBaWB-ADRt2msX0Hw&s",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQUwy5LHUTFb1ctF88TuXcprIdT6rTQq27cxYGXyYRxw&s=10"
   
];

outfitImages["Coral"].traditional = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQV4GhFX2EhBSA-3BVDOAo79eIWIWUCfwCqrC7SoxwCsg&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7rio0iwudsgJspg3AL6rQbZGtFgwnJDlt2rAi0gEbaQ&s",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVsIot_mLPenxAq_W2VdCmQ7kygHS7lElKsG6ac0fSNg&s",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLFXXCpJNDzUrYzesxRjZKPuad-1N5QrtyAt3YGePwJg&s=10"

   
];



outfitImages["Coral"]["indo-western"] = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlR2ziZAfDQVBk2mEXh8Nry4V5y9UpeeQ8hUcX_eKQQw&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLVZctsh8_4i26O2SZtzYCf9NDBxQYivNOvpUpMryfRQ&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNwJ6JM7brag2NY5STx3KJtHAs2_W0x6JiwhvDrZ3nGA&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2nLzOK7vHfKLusaHulIcm21KB6WKdc25jo1S01oE0qg&s=10"

];
outfitImages["Olive Green"].western = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnnmuHi_O3puZpm-V1yk_RV67UoSTpQ4Ov5IWFozbFOQ&s=10",
"https://img.tatacliq.com/images/i25//437Wx649H/MP000000027304843_437Wx649H_202507090255045.jpeg",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgKLXwaGbxXdHMcsMgH1O1b6nu3RWDSPWhLXQPM1vfoA&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCJlTmRAXQmSHR8k22Izz5iqV0I8vE6bya7LlLFPBM4A&s=10"
];


outfitImages["Olive Green"].ethnic = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVgJ-FxYVF0n27Q8V9jK5u81lH2flJ5hw38V8Fyy4Zag&s=10",
"https://m.media-amazon.com/images/I/71oSBvNZhPL._AC_UY350_.jpg",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLiWpqOpuKEIkNwzh63-qM9rcBhViNSFJA052rQlnWGg&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkCDyQdVb4ajMtbSirdoxnk_G_0vBcAihRDmmh2uO-BA&s"
];

outfitImages["Olive Green"].traditional = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzwMAib1PwMJf5R5sBy-mOfb8SVwuzD0PP-6d2V0rueA&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZP69Tv9u685Bs_bsAqdl3o7Sfqss9N9HqMCHQ-kcpaw&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcZOXtXyNm-m1CTodAFHYOCs8mZdiSj6ZfSObQ-AxQng&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShuwGbJ0YtlyVwIG4yEwVEo8ti4OcYNunXz5eaP323Tg&s=10"

   
];

outfitImages["Olive Green"]["indo-western"] = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrCIFowNqCK35Ylx2l_vTY5GONuBhyH9qAOfGMwJ9Apw&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4I-XC04olvPLaeonClD4M0uVZpQqv1wNiyz4cir_f_w&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwcGns25D83hqTINQ_Ic9k71DgJKN_OgkJv7seF_bT9g&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-9BLVHlK-VAbzxGHt_GmYEfmM6FC7N5wfezcENh0mWg&s"
];
outfitImages["Warm Beige"].western = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwS0IdICnUfskwl1U640V_jjrHaScf2H_h6He7X0mWsQ&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUhOkXFN3NT4SYgaxNTB19uLI-HkhrTvjiPo-bUhqWmw&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZX7cuyOg878fUJlHAJuCBc8CVlAwNpBaXFUlmV4WkgQ&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHAfTZq39PtPMpUVNRl29xp8g2OX3hdSpdbZEcMzqgOw&s=10"
];



outfitImages["Warm Beige"].ethnic = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKzg1ZWStWR6DgGsIKWO-o2y2yqLNZUSSLucBvW5bClQ&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq-Hd9Uz23l8HpMcLip_l3-_T1fnujfCpLcubVhop7LQ&s",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQppeUnsp7yRyCwdq3F3QZ0IDk65UegZmQIocIIi3skw&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRL2sw-yztN2cb56BfJkEq5h2olxxhtgKwVdBBHmslY8A&s=10"
];

outfitImages["Warm Beige"].traditional = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4cELwqiDw8p0wCMpZ_uHqspmwtpJUjg3IlHpi8dXreA&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKzg1ZWStWR6DgGsIKWO-o2y2yqLNZUSSLucBvW5bClQ&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTflX5_mg7Ha9UIlJ2tCj31yhEwB_IckGQQ4EcJGaM66w&s",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1p60pD66c3bSmqVKUSKznw06YxA28SyllHC1G3p3yFg&s=10" 
];

outfitImages["Warm Beige"]["indo-western"] = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_9UoP4PR1uAlA1a_pWyGDPNCdlBtKb7LhnR7T3yQF-g&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXh-W8PVzyd_FgsXJb_jI8bNaavQynfU_uX_vzX2gWQA&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScEOnOK1x5vEeMnBxxDyeu7OFSCbVaN02MyrnfsydHcQ&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT59syW0xo7L95uwUthDf0Gmq1TQQtp12ZPUG4xJgxrew&s"
];

outfitImages["Lavender"].western = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAVMbPcobPWE4n4XUherWeWk3fXMfvvxtJv4nMkojCow&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTclgcFM-9AO8nCQZ959rRxbKPPrwsK2ZiPJGLq9XZ2lA&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNOUNSvn7EmhjesiBTMpXOCd_6EMgpeTyPz1XQpiIobA&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPGIQTZX9z5C2hwWqDlFbLAtfG8z0o2R0_XytTrfFYLAwOSqjRVgMLO5Y&s=10"
];


outfitImages["Lavender"].ethnic = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCxC47mRhit67s50Pxn65J_FKmC4fH-ocHPy3t41EiUA&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdx7DARAsuJWpFxxUE2-ZNgWcsoEm0U55wY1KrriWPUw&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaQ7EYOuV5d_prFg9IQTl8-iiG_aIoUxeSpV8Y2_VlKQ&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBJ7ymbLu8KFKiM2gcwoMggTbLrxxuW6Jzzooap5IiHA&s=10"
];

outfitImages["Lavender"].traditional = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIiQEKK1nqMhU_1sxXbsK9FoZlsaRAFHLCcmNxAXyObw&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9Yj_k-9FLW5PnTqru76zwLE1Hk04t400avHC9X6HihA&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIvbKIwljTNt_ApkNfH_SCO4ZdhFAEscPGpCySfymFZw&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1Z6Uiw9hwQDUwf9iwzVGZTDNWxtZaJrQXmVGfLvfxsA&s=10"
   
];

outfitImages["Lavender"]["indo-western"] = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbaafbVt23fLj34MOXkogmWM2WPG5OIWNJP6FZVu3csQ&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAVMbPcobPWE4n4XUherWeWk3fXMfvvxtJv4nMkojCow&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTe75ysDrHdSycuoP7mLjli0W8PQqU4es0Ce29iJku3A&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxgIARLtEaoG80MemdGI_6xfn8_mJIPQVw6M8bel7z6Q&s=10"
];

outfitImages["Emerald Green"].western = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRT4gTnvpjwC5a4Dlsg6ncg48srqBNteLL1lQPczHInSA&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcAWSSzLMUaP_r7vvtBfJ5cDcUAZLKczf30IIBUlBZ2g&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmB75X5c2dx9nF-dvULQ4AC57j7DeNfO77_mbe0QKqsw&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMOGdApKYYr5hK4qdRjha5xOrvjx0SVH_XCxawjZVJhw&s=10"
];


outfitImages["Emerald Green"].ethnic = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQd0Cc7Oy51loFaKOfRdVMb4CfsLnzHt8jBxK2H-APBKg&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScRr9-Z7lcJNo9JJI4P_GKDDYRAnh6shKjElvOo9IvOQ&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSK-6T5zevOifT-Pu40jSqkX28--ob76diBXIfIfNkKRQ&s",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0Z5SolVOOoHpWL6bwsfHlaguYG77iiUg4immTOuk1eg&s=10"
];

outfitImages["Emerald Green"].traditional = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3illtDTpNKj4kHKyfxC0bHknvqeXOEuSjN_MPrhxeGg&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHWpaSu_imJEitzJdUeMFLMz2w-QA-S6oxf4EyW9Jk3w&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQso2U0Z3xJxnN1YR2GcLQd8tyZDsaNlJFyGhWP41J8aQ&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNd4oQH27x-jQd9zaIsWHAF9wn7pHcxOIn7AoIHVu-Fg&s"

   
];

outfitImages["Emerald Green"]["indo-western"] = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdMF-WVl4MYsyBGjqNTt3968ITBKiFkXIRE4hnJRlcHg&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdHfuoBG-pnGmdjAr-lbpVHCxOE8pphs8IkTOo6ASpTA&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEz2vt0cPDOv5ve2y0eCs5jA_rC2HDtuw02Kcl05rN1g&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStKNm3OiFS1i4EfLsWNjvJMb8eBU3ZL7p58pYqaceRTg&s=10"
];

outfitImages["Rose Pink"].western = [
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFoI3UxPMrlg1CaxVHRYV61zhzmJxmSwCifvpXWqxp0w&s=10",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnzdS4Ek2xYVuDpuohoCntc4seexnc7mmyWn9jVeqXcg&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5xHutDUsrbkNIK_-7NVc_hMrLskmOhlCPfe4MzYEgZg&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIqO5slsAY5PyCRSrkoSdGvbGK_74dzoSExL7lP307WQ&s=10"

];

outfitImages["Rose Pink"].ethnic = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSo0GUnbaXplhV4hjMnSDoGJZdksJDT0EFLAQPOyCPLhA&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQW_inmRE0ky2M1UlXRwwgt-aAvqTRTi6kMsHULpF74-Q&s",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiiuWHTox7DJsK_46AS80IDjxEwrhELxxI_OBnOnMW8A&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_64KmF1khYctcvObOQES_voK9kxn7-CyPZ-wSrL4mDA&s"
];

outfitImages["Rose Pink"].traditional = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvCQGYLkHJQYbzK5o3aSrEnhGbDZ2wNwPMgz4mAEC-HQ&s",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRp6DwLt9TVsvyOR-WuFyCIoCg7j8Rjl4JEz9DIc24nQ&s",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBIVn3Dp-WnvCTQ7LhGxERTmEXQEf_WWDeAenoTAYNWg&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRl-WIAAMstEUJcYUsgiiTGV2dGfQNCJx_suI-IdubfCQ&s=10"
   
];

outfitImages["Rose Pink"]["indo-western"] = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9qX5XmrLy3hm0u4AI63CvGqJMo1T6YAiftOF85Jf1UQ&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQs6C5ISWbOQwsLwK1nnQBgWckn0_nljB0NhhfRknt8Ew&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkG9-DH3LsSN5NrKsQ5GbRjkwGXlAUIRQCdufsDsD2Yw&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZy8lMUELdFqxWxKfpgytLKeuCIZWHKFPJyq8JVjpZmA&s"
];

outfitImages["Burgundy"].western = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKZ_XKyYV8hc8Xuqvfi_VB9i3ZOGkbAlc80r3GUoQdEw&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROm9g4a7q03rRlBcoMnSEHgSjbWPkuFMoeFNuctNY8Rw&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaCUnMBhFI2TOfp-UxODm4aYRPCCUgEMiCwNaQP_538Q&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkur2iKN9w3PQ4Zxz0ymZb8JEJGHTmVbL5XGZ_kDzO4Q&s=10"
];


outfitImages["Burgundy"].ethnic = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJWHDpR4sC90ON9kh-UtJJs3Zu0Gen6HzLIu2-PaBEaA&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1p89xBQa7a9YBBZ7knoJ9eDoALh32NcKdQEw2vttbkw&s",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQam3ooqlO8ICsNCSDUrh5AbHf7Z86p5HSl6PHzMyMXiw&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWPVohdSC3zlYuox-wQVdmGnZiDwOJJZri8XxqAm03Zg&s=10"    

];

outfitImages["Burgundy"].traditional = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTujCZUeEb-q3aQydgjWxe_RDL77OccsfI6DWCJRKrFgw&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThDhluDS7RN_SaQMoTS8agqXV8quhVChhKxn0MKntLxQ&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRa_gJorRVh2dY2A9wFBlsfjdqfMf9aGR4Ns86WUga_cQ&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFe0MT-k8ESAS0Vtm8gxGLWSOQPfn3bbTKeRqe408-GA&s=10"    

   
];

outfitImages["Burgundy"]["indo-western"] = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTR5GyT9wyiGl-TBeULWTWdGQmnCr3_OBy6ZfRRQBYyAA&s=10",
   "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBFQ7k0ms7GbWWgy_cyLCVYd6Ny5c1UX7NcYrEVR1CzQ&s=10",
   "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKLFPu_klQu3gEejq9d1OKjTCNtivSiaIzD_IZOH2mtw&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8fV-Tm4CUXnsXqJVwItkLCExp5hOSudRJgkdUrag3WQ&s=10"
];

outfitImages["Teal"].western = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ1ecQP1Lcacbjan6ikLoPzla4odbl02VK1NC6tb3d0A&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwXzGMmnE9D2BFmeJVJcvuxgzEB5WtKCxeyfLwnASj9g&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQLFfcca8mcoN7ioRbq9o7c3SoBMs9wvjCnyBtxiXDKw&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsRunoo9VFhKuWLqZdJSgUy3ddXTEDRY-0Lq0PaTFnHd5aNNYi7eMBkzc&s=10"
];


outfitImages["Teal"].ethnic = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFdHc8_QU0P32ZtoFC3eiOWn_uz64RvbTZ1CM2xto1Zw&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEjapaRbzhfeowxzjzHSEoxsMO8FUKF3_dvVCwLDQOZQ&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDK8dP4bmlVwAd4lMY9Awn9DWUegcm7KAI7QMTf5-cHg&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCWSLZfdVEBCxCJ7KcMUk6Na34PaTtYUUf-K15u9LLPA&s"
];

outfitImages["Teal"].traditional = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQapNl07ZUiUX7vDRB_s9N83n2WfMGEKOissaFgIAx9og&s=10",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAlRwTDA4U8wtdthWlvK-Z0UpL87HuLp6MGUe6q8ghTA&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_-fW-6db0lF4hXX3c_vkFupw18qo9DaGr0es-vez9NQ&s=10",
   "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSphoPiLi-6NFUAkmMQNrjJ0xEx4Ome037RxBqj8yCNaw&s=10"
];

outfitImages["Teal"]["indo-western"] = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmpOn_At3c0-G094PmVYhhon4BcTewbjPH2-qDkz2Frw&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR88AaHjAdloHPvMTfpPC6Z4QRDdrHBPAw2961ZnX-Qng&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIntLgk6qzNNP3dk8-QeugMjXUoycBjXXGQy9WaIMrWg&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjt6qzxjhRhXbQETZL8SHWBWNrHG3d5x0Qkh6JjPDrnQ&s=10"
];

outfitImages["Soft Pink"].western = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSldX9nj0809SrX7qNs92CAAOzrdNJz2tWFqfvne03yrw&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTF3dR_pY85YXSJ-J_j-zNa_ZvE9hyu8IEe3OlHtp_xXQ&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuWthOFO_EP17obcSk6Ra1q3aGqzojJON7MxOjuGCx9Q&s",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHkKYXTORwhSMo2aEM0S3T9L4S2w8EAoVzD7GPmxBg4Q&s=10"
];


outfitImages["Soft Pink"].ethnic = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR89D2R3fr6PBt5H-Rjy57a2acEyDMfSAxGAe2FXy_UOQ&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkqf6PFyvnhbLKDPvfe0VwfjkEty3YmCg6V0j38LMHFg&s",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRttfn1S-ttFw04vYi_n9ZXUyK9yV-B-P4AbxEmQHPj3A&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSo0GUnbaXplhV4hjMnSDoGJZdksJDT0EFLAQPOyCPLhA&s=10"
];

outfitImages["Soft Pink"].traditional = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5zVr9S9Wp9D-VCBDsRfwiswcbYU7foAfZmc4WtlQhCw&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjmVdQYjjaYdOioART-HMnJ6SJXvSx3Uu53-LQb7Y_8w&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG4ZEte3XQ4mLaVu03EM9_HR88MoLsB_LhWFdqgCwuQA&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbZnghQftDCVLqLj67mTJP53NdZXVf2ejw8PYDCMQ3PQ&s"

   
];

outfitImages["Soft Pink"]["indo-western"] = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9qX5XmrLy3hm0u4AI63CvGqJMo1T6YAiftOF85Jf1UQ&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsISRCX0Uq8D9QDb0ohc3n6iNotb88Fxih_mVomdQWIA&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcsVBgSGu4ZX17puhsTSxPP_vMjfuApjvaVQhKVPCgkQ&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkG9-DH3LsSN5NrKsQ5GbRjkwGXlAUIRQCdufsDsD2Yw&s=10"
];
outfitImages["Ivory"].western = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkCPxMUszWYqinMtfxEePC2AMD_BjU0ObWCJ_AXIO0Sw&s",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwS0IdICnUfskwl1U640V_jjrHaScf2H_h6He7X0mWsQ&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvEaoLydvp97_5PUct8yYDPOznTvgxjy3AsFzKk6HCzA&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpaX6NadZidsp7-loXTwyoMrZ68GVD0i-yY1EcHw1Hmg&s=10"
];


outfitImages["Ivory"].ethnic = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTn37rBojg5UQUhzbL0X5nEKoRgZ3hQRqyueoN0bfZoAQ&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeVuYHn1P1eI5UCTd0rxe0-PkaImXQoPFUultQYsCRAA&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsQomU1MyNPk3P3yt6rae1_RXcXnCT3JVDMyF-8x9SBg&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTq0xoccEfisGTw_Ndpq8Fz1h2EXiYfyOs0Ia3TKNfIIw&s=10"
];

outfitImages["Ivory"].traditional = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdrPQq1zxyahwIKAkBGrVGjU4JwZM1J_OIjx4LNzVZug&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSrz1y7i0f_h6QHewaHS7NHOoA1hIoGuEX7aqxmvg-HA&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQczvv-HL3aGC0MU6fanGSO8-5VBQZTL6A28VF07MtRQ&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBQSxMgwHH29xa6wZO_Rep7nnE94464D5qA5s_9mb7nQ&s=10"
   
];

outfitImages["Ivory"]["indo-western"] = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5LqWHCalfaC1Kd_VIE0UehAOUhMEke4_ERC4YQ5D4fg&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQqraWd0ST7RcnC2iQMubn5r02_41WahuGFYJII2OdFw&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrT2GKvWMYZvkmfL0AE6BzHiRrOdN6MbpBRso4huNOKQ&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoJSfzJEFTC4cDaQtPxbyMnn4jeCyOnUkoe8sB3gqlGA&s=10"
];

outfitImages["Sage Green"].western = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjC2RhMwHW4pHN5yc6zKtcpIei4ls2ATCVbqPyV-3dvQ&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTw38-3qpXnbkIXEPP4N9rKHfwlIc3akHy-lPEBadXXw&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7JUpX2cWHmL92JSXjRiW86IWB1ONevQfjRyfJo0ZTlA&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAza_eQJIpRCJf1ZkD8xJ_9ryi1ipaZfeP8kDj0gvAFw&s"
];


outfitImages["Sage Green"].ethnic = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzrqlOCTdAkrAF1OxAGMHeYLgC1FeDdrcMyVpSMdJy7w&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC4E68cmFYOwMJ73klIX0p0vLvXfK7mPA2StOsLiWq_Q&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-O5_kzQ9bcj_SNyxf3JC8ctQYU_uIj4xHXJxKau-EEQ&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHXMz9vFPe5hO7B0cIiYXGDbznY3YVNpQWHWmBbY4ReBnut0YB_8H7NgA&s=10"

];

outfitImages["Sage Green"].traditional = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4qZfLGUyzyxwgF66trkUvZ7ZXEi5SqaqTcWwarXuxHA&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoPpZx-BqZ-ci61jpSm8jQwZN0v78Ux52qecfvT7Yj9A&s",
   "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR59u21LGSzEEw4rcd8yWfr94jyYcxgcUJqTMiDl8NJ_A&s=10",
   "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxo0GL9Bd8_TbteBQcRZmCZTJc5pH0R0hpXNaUN_C1zA&s=10"
];

outfitImages["Sage Green"]["indo-western"] = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiNOjKwtLRgsvknL582VKL-FipBGJXHrPFGLhfcU_iMA&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTp6whQlK-5BLyj9l71Q2Jtx9GfruSdQv7Ut1LhWX02IQ&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRz7K6iLqVPOh1ShjGEsUNt3qqFt5jpZj9CFgvMkYAXcA&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDFXmH14gl65z3tmufMesAtwSMJY9boKghYbKY1imRsQ&s=10"

];

outfitImages["Dusty Rose"].western = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPycKIIrtLi-VfIhrpM2KoINENOY3_yYcqsHNPWrGRmg&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWKcNC65mWF1nk6Z5GMJjUuQCTT6Z47K-TE2c6h_57JQ&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2rBSEU810UWlTb2AvvCHGIWBitnJvvJ6KIfdRbVVR7w&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXKSQbvDRXm9yCDtvwESSAgyWQ2WFyDGApV_YFIbW_aA&s"
];


outfitImages["Dusty Rose"].ethnic = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQcjR2GSrA1NLRNVqLtW6xMtuSKEEVpKCoYof8JndqzQ&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEod7m8yIXswT_RwzWOhL-qZoCcVy1ROaNaAChqNDU1A&s",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxRcxgGRN4bJBe4HfvpxAt4XbUOclkkdkxE1Flp0UMCQ&s",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQvY9GVXBOIa4P5QNAgtS4qmwzjl0E6enoT9bjSveF7g&s=10"
];

outfitImages["Dusty Rose"].traditional = [
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFAcSOvnWclg9m17sE-97eGCI6Dhulg8sTJPUIVvu7BA&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTl-mz58g5wz0OLVHOCwWp1UVT4HOFZOdD6AXy4bu1E8w&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSJYRxB-yTqKIUqsmYatsAFY5RNz0mPtO0VHIR3S1vcg&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBi7Ewcdpvx1clHqz3xLiJhPBZNTDHhkKrgO-y6WEffw&s=10" 
   
];

outfitImages["Dusty Rose"]["indo-western"] = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq8P6uL9KR9-Tl6WXKrrE7MVhjfgvVRndY6bNr-YMEUQ&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuhpkRz_sG6M_O3GBO-a_Q4m8lk4Wi_wqtTLVaU2pKHQ&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSzmg4hZUayHOBLKDTIbxHYJHlgOQTE_6HRtvC5dMZgA&s",
   "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4HJy-szu4aCL-k7FEe42Bd-ut67PJ7XLJ4vAFKAlUwg&s" 
];




/* =====================================================
   6. SKIN TONE COLOUR RECOMMENDATIONS
===================================================== */

const skinToneColours = {

    fair: [
        "Navy Blue",
        "Burgundy",
        "Emerald Green",
        "Lavender",
        "Rose Pink",
        "Teal",
        "Dusty Rose",
        "Sage Green"
    ],

    light: [
        "Coral",
        "Lavender",
        "Navy Blue",
        "Rose Pink",
        "Teal",
        "Burgundy",
        "Emerald Green",
        "Soft Pink"
    ],

    medium: [
        "Mustard Yellow",
        "Olive Green",
        "Rust",
        "Coral",
        "Burgundy",
        "Emerald Green",
        "Teal",
        "Dusty Rose"
    ],

    olive: [
        "Olive Green",
        "Rust",
        "Mustard Yellow",
        "Burgundy",
        "Emerald Green",
        "Navy Blue",
        "Warm Beige",
        "Teal"
    ],

    tan: [
        "Mustard Yellow",
        "Rust",
        "Emerald Green",
        "Burgundy",
        "Coral",
        "Teal",
        "Warm Beige",
        "Olive Green"
    ],

    deep: [
        "Mustard Yellow",
        "Ivory",
        "Emerald Green",
        "Burgundy",
        "Coral",
        "Teal",
        "Soft Pink",
        "Lavender"
    ]

};


/* =====================================================
   7. SELECTED OPTIONS
===================================================== */

let selectedSkinTone = "";
let selectedColour = "";
let selectedCategory = "";

let cart = [];


/* =====================================================
   8. HTML ELEMENTS
===================================================== */

const skinCards =
    document.querySelectorAll(".skin-tone-card");

const categoryButtons =
    document.querySelectorAll(".outfit-category");

const skinMessage =
    document.getElementById("skin-selection-message");

const colourResults =
    document.getElementById("colour-results");

const outfitCategoriesElement =
    document.getElementById("outfit-categories");

const productResults =
    document.getElementById("product-results");


/* CART ELEMENTS */

const cartDisplay =
    document.getElementById("cart-count");

const cartButton =
    document.getElementById("cart-button");

const cartPanel =
    document.getElementById("cart-panel");

const cartItems =
    document.getElementById("cart-items");

const cartTotal =
    document.getElementById("cart-total");

const closeCart =
    document.getElementById("close-cart");


/* =====================================================
   9. GENERATE 300 PRODUCTS
===================================================== */

const dressProducts = [];

let productId = 1;

Object.entries(productCategories).forEach(
    ([category, details]) => {

        details.names.forEach((outfitName, index) => {

            allColours.forEach(colour => {

                const productImage =
                    outfitImages[colour][category][index];

                dressProducts.push({

                    id: productId++,

                    name: `${colour} ${outfitName}`,

                    category: category,

                    categoryName: details.title,

                    colour: colour,

                    price: details.basePrice + (index * 100),

                    image: productImage,

                    quantity: 1

                });

            });

        });

    }
);


/* =====================================================
   10. RESET SELECTIONS
===================================================== */

function resetCategorySelection() {

    selectedColour = "";
    selectedCategory = "";

    categoryButtons.forEach(button => {
        button.classList.remove("active");
    });

    document.querySelectorAll(".colour-option").forEach(button => {
        button.classList.remove("active");
    });

    if (productResults) {
        productResults.innerHTML = "";
    }

}


/* =====================================================
   11. SHOW COLOUR RECOMMENDATIONS
===================================================== */

function showColourRecommendations() {

    resetCategorySelection();

    if (!selectedSkinTone) {

        if (colourResults) {
            colourResults.innerHTML = "";
        }

        if (outfitCategoriesElement) {
            outfitCategoriesElement.hidden = true;
        }

        return;

    }

    const recommendedColours =
        skinToneColours[selectedSkinTone] || [];

    if (!colourResults) {
        console.error("HTML element #colour-results not found.");
        return;
    }

    colourResults.innerHTML = `

        <h3>Colours Recommended For You</h3>

        <p>
            Choose a colour to explore matching outfits.
        </p>

        <div class="colour-grid">

            ${recommendedColours.map(colour => `

                <button
                    type="button"
                    class="colour-option"
                    data-colour="${colour}"
                >

                    <span
                        class="colour-swatch"
                        style="background-color:${colourCodes[colour]}"
                    ></span>

                    <span>${colour}</span>

                </button>

            `).join("")}

        </div>

        <p id="selected-colour-message"></p>

    `;
// Keep outfit styles hidden until a colour is selected
if (outfitCategoriesElement) {
    outfitCategoriesElement.hidden = true;
}

// Automatically scroll to colour recommendations
requestAnimationFrame(() => {
    colourResults.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});
   

}


/* =====================================================
   12. SKIN TONE SELECTION
===================================================== */

if (skinCards.length === 0) {
    console.error("No elements with class .skin-tone-card found.");
}

skinCards.forEach(card => {

    card.addEventListener("click", () => {

        skinCards.forEach(item => {
            item.classList.remove("active");
        });

        card.classList.add("active");

        selectedSkinTone = card.dataset.skin;

        if (skinMessage) {

            skinMessage.textContent =
                "Skin tone selected: " + selectedSkinTone;

        }

        showColourRecommendations();

    });

});


/* =====================================================
   13. COLOUR SELECTION
===================================================== */

if (colourResults) {

    colourResults.addEventListener("click", event => {

        const button =
            event.target.closest(".colour-option");

        if (!button) {
            return;
        }

        selectedColour = button.dataset.colour;

        selectedCategory = "";

        document.querySelectorAll(".colour-option")
            .forEach(item => {
                item.classList.remove("active");
            });

        button.classList.add("active");

        categoryButtons.forEach(item => {
            item.classList.remove("active");
        });

        if (productResults) {
            productResults.innerHTML = "";
        }

        const selectedMessage =
            document.getElementById("selected-colour-message");

        if (selectedMessage) {

            selectedMessage.textContent =
                "Selected colour: " + selectedColour +
                ". Now choose your outfit style.";

        }
        // Show outfit styles and scroll to them
if (outfitCategoriesElement) {

    outfitCategoriesElement.hidden = false;

    requestAnimationFrame(() => {
        outfitCategoriesElement.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });

}

    });

} else {
    console.error("HTML element #colour-results not found.");
}


/* =====================================================
   14. OUTFIT CATEGORY SELECTION
===================================================== */

if (categoryButtons.length === 0) {
    console.error("No elements with class .outfit-category found.");
}

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        if (!selectedSkinTone) {
            return;
        }

        if (!selectedColour) {

            const selectedMessage =
                document.getElementById("selected-colour-message");

            if (selectedMessage) {
                selectedMessage.textContent =
                    "Please choose a colour first.";
            }

            return;

        }

        selectedCategory = button.dataset.category;

        if (!productCategories[selectedCategory]) {
            console.error(
                "Category does not match productCategories:",
                selectedCategory
            );
            return;
        }

        categoryButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        showProducts();

    });

});


/* =====================================================
   15. DISPLAY MATCHING OUTFITS
===================================================== */

function showProducts() {

    if (!productResults) {
        console.error("HTML element #product-results not found.");
        return;
    }

    if (!selectedColour || !selectedCategory) {
        return;
    }

    const matchedProducts = dressProducts.filter(product => {

        return product.colour === selectedColour &&
               product.category === selectedCategory;

    });

    const categoryTitle =
        productCategories[selectedCategory].title;

    productResults.innerHTML = `

        <h3>
            ${selectedColour} - ${categoryTitle}
        </h3>

        <p>
            Explore your personalised outfit collection.
        </p>

        <div class="product-grid">

            ${matchedProducts.map(product => `

                <div class="product-card">

                    ${
                        product.image
                        ? `
                            <img
                                src="${product.image}"
                                alt="${product.name}"
                                loading="lazy"
                                onerror="this.onerror=null;this.style.display='none';this.nextElementSibling.style.display='flex';"
                            >

                            <div
                                class="image-placeholder"
                                style="display:none; height:250px; align-items:center; justify-content:center; background:#f9e2e5; color:#741b3a;"
                            >
                                Image unavailable
                            </div>
                        `
                        : `
                            <div
                                class="image-placeholder"
                                style="height:250px; display:flex; align-items:center; justify-content:center; background:#f9e2e5; color:#741b3a;"
                            >
                                Add your outfit image
                            </div>
                        `
                    }

                    <div class="product-info">

                        <h4>${product.name}</h4>

                        <p class="product-colour">
                            ${product.colour}
                        </p>

                        <p class="product-price">
                            ₹${product.price.toLocaleString("en-IN")}
                        </p>

                        <button
                            type="button"
                            class="add-to-cart"
                            data-id="${product.id}"
                        >
                            Add to Cart
                        </button>

                    </div>

                </div>

            `).join("")}

        </div>

    `;

    productResults.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


/* =====================================================
   16. ADD TO CART
===================================================== */

document.addEventListener("click", event => {

    const button =
        event.target.closest(".add-to-cart");

    if (!button) {
        return;
    }

    const id = Number(button.dataset.id);

    const product =
        dressProducts.find(item => item.id === id);

    if (!product) {
        return;
    }

    const existingItem =
        cart.find(item => item.id === id);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

    button.textContent = "Added to Cart";

    setTimeout(() => {

        if (button.isConnected) {
            button.textContent = "Add to Cart";
        }

    }, 1000);

});


/* =====================================================
   17. UPDATE CART
===================================================== */

function updateCart() {

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const totalPrice = cart.reduce(
        (total, item) =>
            total + (item.price * item.quantity),
        0
    );

    if (cartDisplay) {
        cartDisplay.textContent = totalItems;
    }

    if (cartTotal) {

        cartTotal.textContent =
            "₹" + totalPrice.toLocaleString("en-IN");

    }

    if (cartItems) {

        if (cart.length === 0) {

            cartItems.innerHTML =
                "<p>Your cart is empty.</p>";

        } else {

            cartItems.innerHTML = cart.map(item => `

                <div class="cart-item">

                    <div class="cart-item-details">

                        <h4>${item.name}</h4>

                        <p>
                            ₹${item.price.toLocaleString("en-IN")}
                            × ${item.quantity}
                        </p>

                    </div>

                    <button
                        type="button"
                        class="remove-cart-item"
                        data-id="${item.id}"
                    >
                        Remove
                    </button>

                </div>

            `).join("");

        }

    }

}


/* =====================================================
   18. REMOVE FROM CART
===================================================== */

document.addEventListener("click", event => {

    const button =
        event.target.closest(".remove-cart-item");

    if (!button) {
        return;
    }

    const id = Number(button.dataset.id);

    cart = cart.filter(item => item.id !== id);

    updateCart();

});


/* =====================================================
   19. OPEN CART
===================================================== */

if (cartButton && cartPanel) {

    cartButton.addEventListener("click", () => {

        cartPanel.style.display = "block";

        updateCart();

    });

}


/* =====================================================
   20. CLOSE CART
===================================================== */

if (closeCart && cartPanel) {

    closeCart.addEventListener("click", () => {

        cartPanel.style.display = "none";

    });

}


/* =====================================================
   21. INITIALIZE ZELVORA
===================================================== */

updateCart();

console.log("ZELVORA loaded successfully!");

console.log(
    "Total products generated:",
    dressProducts.length
);

console.log(
    "Total colours:",
    allColours.length
);

console.log(
    "Total categories:",
    categoryKeys.length
);

});