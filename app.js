function BankAccount (name,amount) {
  this.name = name
  this.amount = amount
  


}
BankAccount.prototype.withdraw  = function (withdrawamount) {
    this.amount -= withdrawamount
  }
BankAccount.prototype.deposite  = function (amount) {
    this.amount += amount
  }

 
let Ayan = new BankAccount('Ayan',120)
console.log(Ayan.withdraw(100));
console.log(Ayan);



