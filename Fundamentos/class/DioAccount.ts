export abstract class DioAccount {
    private name: string
    private readonly accountNumber: number
    private balance: number = 0
    private status: boolean = true

  constructor(name: string, accountNumber: number){
    this.name = name
    this.accountNumber = accountNumber
  }

  getName = (): string =>{
    return this.name
  }

  getAccountNumber = (): void => {
    console.log(this.accountNumber)
  }
//
  getBalance = (): number => {
    return this.balance
  }
 //
  currentBalance = ():void => {
    console.log('Saldo atual: R$ '+ this.balance)
  }



//
  deposit = (amount: number): void => {
    if(this.validateStatus()){
          this.balance += amount
          console.log('Depósito realizado com sucesso no valor de R$ ' + amount)
          // console.log('Saldo atual: R$ ' + this.balance)
    
    }
  }

//
  withdraw = (amount: number): void => {
    if(this.validateStatus()){
        if (this.balance >= amount){
            this.balance -= amount
            console.log('Saque realizado com sucesso no valor de R$ ' + amount)
            // console.log('Saldo atual: R$ ' + this.balance)
        }else {
          console.log('Não foi possivel fazer o saque, pois o valor solicitado é maior que o saldo atual')
        }
    }
  }
//

 
  // getBalance = (): void => {
  //   console.log(this.balance)
  // }

  private validateStatus = (): boolean => {
    if(this.status){
        return this.status
    }

    throw new Error('Conta inválida!')
  }

  protected isValid = (): boolean => {
      return this.validateStatus()
    }

}