const isSuccess = true;

const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    if (isSuccess) {
      resolve(5);
    } else {
      reject("error - 404");
    }
  }, 2000);
});

myPromise
  .then((result) => {
    console.log(result);
    return result * 2;
  })
  .then((result) => {
    console.log(result);
    return result + 10;
  })
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  })
  .finally(() => {
    console.log("delete spiner");
  });

// practice
/**
  Випадковий проміс
 Створіть функцію randomPromise, яка повертає проміс, 
який випадковим чином виконується або відхиляється.
 Використайте метод then, щоб обробити виконання проміса та 
вивести повідомлення "Проміс виконано".
 Використайте метод catch, щоб обробити помилку, якщо 
проміс відхиляється, і вивести повідомлення "Помилка проміса".
 Використайте метод finally для виведення повідомлення
"Робота з промісом завершена" незалежно від того, чи було виконання успішним, чи виникла помилка.
  Послідовний проміс
 Створіть функцію getRandomNumber, яка повертає проміс, 
що генерує випадкове число.
 Використайте метод then, щоб обробити результат першого проміса, 
додати до нього число 10 та вивести результат.
 Використайте метод catch, щоб обробити помилки у будь-якому 
з промісів та вивести повідомлення "Помилка проміса".
 Використайте метод finally для виведення повідомлення 
"Робота з промісом завершена" незалежно від того, чи було виконання успішним, чи виникла помилка.
 */
// const fetchUserFromServer = (user) => {
//   return new Promise((res, rej) => {
//     console.log(Fetching data for ${user});
//     setTimeout(() => {
//       const isSucces = false
//       if (isSucces) {
//         res("get user");
//       } else {
//         rej("no data");
//       }
//     }, 2000)

//   })
// };
// fetchUserFromServer("Masha")
//   .then(result => console.log(result))
//   .catch(err => console.log(err));

// const randomPromise = () => {
//   return new Promise((resolve, reject) => {
//     const isSuccess = Math.random() < 0.5;
//     if (isSuccess) {
//       resolve("Проміс виконано");
//     } else {
//       reject("Помилка проміса");
//     }
//   });
// };


// randomPromise()
// .then(result => console.log(result))
// .catch(err => console.log(err))
// .finally(() => console.log("Робота з промісом завершена"));


const getRanddomNumber = () =>{
return new Promise((resolve, reject) => {
const isSucces = Math.floor(Math.random() * 10 - 1 + 1)
if (isSucces) {
    resolve(isSucces)
}else{
  reject("Помилка проміса")  
}
})
}

// getRanddomNumber()
// .then(result => {
//  console.log(result + 10);
 
// })
// .catch(error => {
//     console.log(error);
    
// })
// .finally(() =>{
//     console.log("Робота з промісом завершена");
    
// })




// Створимо функцію makePromise(options), 
// яка буде створювати і повертати проміси з різною затримкою виконання.
const makePromise = ({shouldResolve = true, delay = 2000, value}) => {    
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldResolve) {
      resolve(value)
      }else{
        reject(value)
      }
    }, delay);
  })
};
makePromise({
    value: "Some value",
    delay: 2000,
    shouldResolve: true
})
.then(result => console.log(result))
.catch(error => console.log(error))





makePromise({
    value: "Flower",
    delay: 1500,
    shouldResolve: false
})
.then(result => console.log(result))
.catch(error => console.log(error))


makePromise({
    value: "Wowa",
})
.then(result => console.log(result))
.catch(error => console.log(error))


const makePromiseSync = (value, shouldResolve = true)=>{
if (shouldResolve) {
 return Promise.resolve(value)
}else{
 return Promise.reject(value)
}
}
makePromiseSync("sync")
.then(result => console.log(result))
.catch(error => console.log(error))

const promise1 = makePromise({ value: "a", delay: 2000 })
const promise2 = makePromise({ value: "b", delay: 1000 })
const promise3 = makePromise({ value: "c", delay: 1500 })

Promise.all([promise1, promise2, promise3])
.then((result) => {
  console.log(result);
})


.catch((error)  => {
console.log(error);

})


const pr4 = makePromise({ value: "1", delay: 1500, shouldResolve: false })
const pr5 = makePromise({ value: "1", delay: 2500 })
const pr6 = makePromise({ value: "6", delay: 2000 })
let data = 5
Promise.allSettled([pr4, pr5, pr6])
.then((result) => {
  console.log(result);
 data = result
  const markUp = result.map((item) => {
   return `<li>${item.value ? item.value : item.reason}<li/>`
  }).join("")
  document.body.innerHTML = markUp
  console.log(markUp);
  
})
console.log(data);



// Змагання промісів

const randomDelay = (value) => {
  return new Promise((resolve) => {
    const delay = Math.floor(Math.random() * 4001) + 1000;

    setTimeout(() => {
      resolve(value);
    }, delay);
  });
};

const promises = [
  randomDelay("Перший проміс"),
  randomDelay("Другий проміс"),
  randomDelay("Третій проміс"),
  randomDelay("Четвертий проміс"),
  randomDelay("П'ятий проміс")
];

Promise.race(promises)
  .then((result) => {
    console.log("Найшвидший проміс:", result);
  })
  .catch((error) => {
    console.log(error);
  });

