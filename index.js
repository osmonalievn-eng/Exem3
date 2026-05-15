const vagArr = [
    { 
        title: "tomato", 
        price: 110 
    },
    { 
        title: "tomato", 
        price: 110 
    },
    { 
        title: "cucumber", 
        price: 120 
    },
    { 
        title: "chicken", 
        price: 252 
    }
  ];
  
  const uniqueItemsMap = new Map(vagArr.map(item => [item.title, item.price]));

  const sum = Array.from(uniqueItemsMap.values()).reduce((acc, price) => acc + price, 0);
  
  console.log(sum);