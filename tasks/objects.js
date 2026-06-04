// 'use strict';

const carDetails = {
    name: 'Ford Mustang',
    yearBought: 2005,
    getName: function() {
      return this.name;
    },
    isRegistered: true,
}

var name = 'Ford Ranger';

var getCarName = carDetails.getName;


console.log(getCarName());
console.log(getCarName.bind(carDetails)());
console.log(carDetails.getName());
