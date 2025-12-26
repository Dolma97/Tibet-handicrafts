import logo from "../assets/logo.png"
import bag1 from "../assets/bag1.jpg"
import bag2 from "../assets/bag2.jpg"
import bag3 from "../assets/bag3.jpg"
import bag4 from "../assets/bag4.jpg"
import bag5 from "../assets/bag5.jpg"
import cloth1 from "../assets/cloth1.jpg"
import cloth11 from "../assets/clothe1.1.jpg"
import cloth12 from "../assets/cloth1.2.jpg"
import dress1 from "../assets/dress1.jpg"
import dress2 from "../assets/dress2.jpg"
import hboy2 from "../assets/hboy2.jpg"
import healingbowl from "../assets/healingbowl.jpg"
import healingbowl2 from "../assets/healingbowl2.jpg"
import hboy1 from "../assets/hippie boy.jpg"
import jewellery1 from "../assets/jewellery1.jpg"
import jewellery2 from "../assets/jewellery2.jpg"
import model1 from "../assets/model1.jpg"  
import model11 from "../assets/model1.1.jpg"
import model2 from "../assets/model2.jpg"
import model3 from "../assets/model3.jpg"
import model5 from "../assets/model5.jpg"
import model7 from "../assets/model7.jpg"
import model8 from "../assets/model8.jpg"
import model9 from "../assets/model9.jpg"
import pant1 from "../assets/pant1.jpg"
import pant2 from "../assets/pant2.jpg"
import shirt from "../assets/shirt.jpg"
import skirt1 from "../assets/skirt1.jpg"
import skirt2 from "../assets/skirt2.jpg"
import skirtmini from "../assets/skirtmini.jpg"
import bin from "../assets/binimage.png"
import paypal from "../assets/paypal.png"
import applepay from "../assets/applepay.png"

export const assets = {
    logo,
    bag1, bag2, bag3, bag4, bag5, cloth1, cloth11, cloth12, dress1, dress2, hboy2, healingbowl, healingbowl2, 
    hboy1, jewellery1, jewellery2, model1, model11, model2, model3, model5, model7,model8, model9, pant1,pant2,
    shirt, skirt1, skirt2, skirtmini, bin, paypal, applepay
}

export const products = [
    {
        _id: "aaa",
        name: "Traditional wear clthes",
        description: "jfhdghrudghyuryghurygurgu",
        price: 100,
        image: [model1],
        category: "women",
        seizes: ["S", "M", "L"],
        date: 135674657,
        bestSeller: true,
        delivery_fee: 10
    },
    {
        _id: "aaab",
        name: "Traditional wear clthes",
        description: "jfhdghrudghyuryghurygurgu",
        price: 100,
        image: [model2],
        category: "women",
        seizes: ["S", "M", "L"],
        date: 135674657,
        bestSeller: false,
        delivery_fee: 10
    },
    {
        _id: "aac",
        name: "Traditional wear clthes",
        description: "jfhdghrudghyuryghurygurgu",
        price: 100,
        image: [cloth1],
        category: "men",
        seizes: ["S", "M", "L"],
        date: 135674657,
        bestSeller: false,
        delivery_fee: 10
    },
     {
        _id: "aaah",
        name: "Traditional wear clthes",
        description: "jfhdghrudghyuryghurygurgu",
        price: 100,
        image: [model1],
        category: "women",
        seizes: ["S", "M", "L"],
        date: 135674657,
        bestSeller: true,
        delivery_fee: 10
    },
     {
        _id: "aaak",
        name: "Traditional wear clthes",
        description: "jfhdghrudghyuryghurygurgu",
        price: 100,
        image: [model5],
        category: "women",
        seizes: ["S", "M", "L"],
        date: 135674657,
        bestSeller: true
    },
     {
        _id: "aaal",
        name: "Traditional wear clthes",
        description: "jfhdghrudghyuryghurygurgu",
        price: 40,
        image: [model3],
        category: "women",
        subCategory: "Dresses",
        seizes: ["S", "M", "L"],
        date: 135674657,
        bestSeller: true
    },
    {
        _id: "aaall",
        name: "Traditional wear clthes",
        description: "jfhdghrudghyuryghurygurgu",
        price: 60,
        image: [model8],
        category: "women",
        subCategory: "Dresses",
        seizes: ["S", "M", "L"],
        date: 135674657,
        bestSeller: true
    },
     {
        _id: "aaakl",
        name: "Traditional wear clthes",
        description: "jfhdghrudghyuryghurygurgu",
        price: 90,
        image: [hboy2],
        category: "men",
        subCategory: "Dresses",
        seizes: ["S", "M", "L"],
        date: 135674657,
        bestSeller: true
    },
    {
        _id: "1",
        name: "Buttom wear",
        description: "jfhdghrudghyuryghurygurgu",
        price: 90,
        image: [pant1],
        category: "men",
        subCategory: "Bottoms",
        seizes: ["S", "M", "L"],
        date: 135674657,
        bestSeller: true
    },
    
     {
        _id: "11",
        name: "Buttom wear2",
        description: "jfhdghrudghyuryghurygurgu",
        price: 90,
        image: [pant2,pant1],
        category: "men",
        subCategory: "Bottoms",
        seizes: ["S", "M", "L"],
        date: 135674657,
        bestSeller: true
    },

     {
        _id: "12",
        name: "Buttom wear3",
        description: "jfhdghrudghyuryghurygurgu",
        price: 90,
        image: [skirt1],
        category: "women",
        subCategory: "Bottoms",
        seizes: ["S", "M", "L"],
        date: 135674657,
        bestSeller: true
    }, 

    
     {
        _id: "123",
        name: "Top wear3",
        description: "jfhdghrudghyuryghurygurgu",
        price: 50,
        image: [cloth1],
        category: "men",
        subCategory: "Tops",
        seizes: ["S", "M", "L"],
        date: 135674657,
        bestSeller: false
    }, 
        {
        _id: "1234",
        name: "Top wear3",
        description: "jfhdghrudghyuryghurygurgu",
        price: 50,
        image: [cloth12],
        category: "men",
        subCategory: "Tops",
        seizes: ["S", "M", "L"],
        date: 135674657,
        bestSeller: false
    }, 

        {
        _id: "1a",
        name: "Bag",
        description: "jfhdghrudghyuryghurygurgu",
        price: 100,
        image: [bag1],
        
        subCategory: "Bags",
        
        date: 135674657,
        bestSeller: false
    }, 
       {
        _id: "1ab",
        name: "Bag",
        description: "jfhdghrudghyuryghurygurgu",
        price: 100,
        image: [bag2],
        
        subCategory: "Bags",
        
        date: 135674657,
        bestSeller: false
    }, 
      
       {
        _id: "1aa",
        name: "Bag",
        description: "jfhdghrudghyuryghurygurgu",
        price: 100,
        image: [bag4],
        
        subCategory: "Bags",
        
        date: 135674657,
        bestSeller: false
    }, 
   {
        _id: "2a",
        name: "Jewellwery",
        description: "jfhdghrudghyuryghurygurgu",
        price: 40,
        image: [jewellery1],
        
        subCategory: "Jewellery",
        
        date: 135674657,
        bestSeller: false
    },
    {
        _id: "2ab",
        name: "Jewellwery",
        description: "jfhdghrudghyuryghurygurgu",
        price: 40,
        image: [jewellery2],
        
        subCategory: "Jewellery",
        
        date: 135674657,
        bestSeller: false
    },  

    
    
    
]