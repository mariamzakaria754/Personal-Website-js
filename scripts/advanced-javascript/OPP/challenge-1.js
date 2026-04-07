/*ES6 Classes */
class Laptop {
  constructor(brand, model, batteryPercentage = 100) {
    this.brand = brand;
    this.model = model;
    this.batteryPercentage = batteryPercentage;
  }

  useSoftware() {
    const oldBattery = this.batteryPercentage;
    if (this.batteryPercentage >= 15) {
      this.batteryPercentage -= 15;
      console.log("Laptop is ON ");
      console.log(
        `The battery decreased by ${oldBattery - this.batteryPercentage} %`,
      );
      console.log(`The new battery level ${this.batteryPercentage} %`);
    } else {
      console.log("Battery too low to open app");
    }
  }

  charge(amount) {
    this.batteryPercentage += amount;

    if (this.batteryPercentage > 100) this.batteryPercentage = 100;
    if (this.batteryPercentage < 0) this.batteryPercentage = 0;

    if (this.batteryPercentage < 20) {
      console.log(" Warning: Battery low!");
      console.log(`The new battery level:${this.batteryPercentage}%`);
    } else {
      console.log("Charging... ");
      console.log(`The new battery level:${this.batteryPercentage}%`);
    }
  }
}

const laptop1 = new Laptop("Hp", "XPS");
laptop1.useSoftware();
laptop1.charge(5);

console.log("===============================================================");

const laptop2 = new Laptop("Dell", "Inspiron");
laptop2.useSoftware();
laptop2.charge(30);

/*Constructor Function */
/*function Laptop(brand, model, batteryPercentage = 100) {
  this.brand = brand;
  this.model = model;
  this.batteryPercentage = batteryPercentage;
}

Laptop.prototype.useSoftware = function () {
  const oldBattery = this.batteryPercentage;
  if (this.batteryPercentage >= 15) {
    this.batteryPercentage -= 15;
    console.log("Laptop is ON ");
    console.log(
      `The battery decreased by ${oldBattery - this.batteryPercentage} %`,
    );
    console.log(`The new battery level ${this.batteryPercentage} %`);
  } else {
    console.log("Battery too low to open app");
  }
};

Laptop.prototype.charge = function (amount) {
  this.batteryPercentage += amount;

   if (this.batteryPercentage > 100) this.batteryPercentage = 100;
  if (this.batteryPercentage < 0) this.batteryPercentage = 0;


 if (this.batteryPercentage < 20) {
    console.log(" Warning: Battery low!");
        console.log(`The new battery level:${this.batteryPercentage}%`);
  }else{

    console.log("Charging... ");
    console.log(`The new battery level:${this.batteryPercentage}%`);}
};

const laptop1 = new Laptop("Hp", "XPS");
laptop1.useSoftware();
laptop1.charge(5);

console.log("===============================================================");

const laptop2 = new Laptop("Dell", "Inspiron");
laptop2.useSoftware();
laptop2.charge(30);*/
