Title: Access Modifiers in TypeScript OOP: public, private, protected and readonly .

Introduction

When we write classes in TypeScript access modifiers controls where our classess properties will be accessed. So that no one can cange the properties easily .The four common ones are public, private, protected and readonly.They help us protect data and follow the OOP rules.In this blog, we are going to learn each modifier with simple code examples.

Body

public  is the default modifier. If we do not write any modifier, the property is public automatically. public member can be access anywhere like outside the class and inside the class also.


example-public-1:
        class Employee {
        public name: string;
        constructor(name: string) {
            this.name = name;
        }
        }
        const emp = new Employee("Omi");
        console.log(emp.name);




Private members can only be used inside the same class. But compare to Public it's very strict .We cannot use it out side of the class.

Example-private-02:
        class Employee {
        private salary: number;
        constructor(salary: number) {
            this.salary = salary;
        }
        showSalary() {
            console.log(this.salary);
        }
        }



Protected is a similar to private, but it has one difference: child classes can access protected members, outside the class.


Example-protected-03:

        class Employee {
        protected baseSalary: number;
        constructor(baseSalary: number) {
            this.baseSalary = baseSalary;
        }
        }
        class Manager extends Employee {
        getBonus() {
            console.log(this.baseSalary * 0.2); 
        }
        }



readonly stops us from changing a property after it is set. we can set in constructor but we cannot reassign it .Readonly does not hide the value like private. 

Example-readonly:

        class Car {
        readonly model: string;
        constructor(model: string) {
            this.model = model;
        }
        }
        const car = new Car("Civic");


Conclusion,
To the sum up: public is open everywhere, private only inside the same class, protected  for the class and its children,and readonly locks values from being reassigned.these modifiers keeps our class data safe