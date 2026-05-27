import { DioAccount } from "./DioAccount"

export class CompanyAccount extends DioAccount {
  getValidateStatus: boolean = this.isValid()

  constructor(name: string, accountNumber: number){
    super(name, accountNumber)
  }

  getLoan = (loan: number): void => {
    if(this.getValidateStatus){
      let balance: number = this.getBalance()
      balance += loan
      console.log('Valor do empréstimo depositado na sua conta no valor de: R$ '+ loan)
      this.deposit(loan)
    }
  }
    
}