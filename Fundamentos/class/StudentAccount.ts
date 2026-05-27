import { DioAccount } from "./DioAccount"

export class StudentAccount extends DioAccount{
    constructor(name: string, accountNumber: number){
        super(name, accountNumber)
    }

    depositS = (amount: number) => {
        this.deposit(amount + 10)
    }


}