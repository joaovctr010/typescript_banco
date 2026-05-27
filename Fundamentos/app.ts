import { CompanyAccount } from './class/CompanyAccount'
import { PeopleAccount } from './class/PeopleAccount'
import { StudentAccount } from './class/StudentAccount'

// const peopleAccount: PeopleAccount = new PeopleAccount(1, 'Victor', 10)
// peopleAccount.setName('João')
// console.log(peopleAccount.getName())
// console.log(peopleAccount)
// peopleAccount.deposit(2)

// console.log('-----------------------------')

// const companyAccount: CompanyAccount = new CompanyAccount('DIO', 20)
// companyAccount.deposit(10)
// companyAccount.getAccountNumber()

//----------------------------------------------------------------------//
// const peopleAccount: PeopleAccount = new PeopleAccount(1, 'João', 10)
// peopleAccount.deposit(50)
// peopleAccount.deposit(20)
// peopleAccount.deposit(10)
// peopleAccount.withdraw(30)
// peopleAccount.withdraw(55)


const companyAcount: CompanyAccount = new CompanyAccount('Victor', 11)
companyAcount.deposit(150)
companyAcount.getLoan(1500)
companyAcount.currentBalance()
companyAcount.withdraw(50)
companyAcount.currentBalance()

const studentAccount: StudentAccount = new StudentAccount('Vito', 21)
studentAccount.depositS(100)
studentAccount.currentBalance()

