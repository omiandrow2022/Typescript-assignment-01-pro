Title: Type Aliases vs Interface in TypeScript: Core Differences & When To Use Which

Introduction

I am leaning Typescript and we will quickly see the differences between type and interface.They are not the same and as a beginner i always used mix them together.

Body

First of all interface is mainly made for objects .Declaration Merging means if we have same interface twice it will merge them and make them one interface.

Example-1:
            interface User {
            name: string;
            }
            interface User {
            age: number;
            }
Final User: { name: string; age: number }


On the other hand Type aliases cannot merge.if we write the same type twice it it throws an error.Yet Type is more flexible. A type alias can be describe unions, primitives, tuples, and intersections. An interface cannot do these things.

example-2:

            type Status = "active" | "inactive";
            type Coordinate = [number, number];


we use interface when we are building objects, classes, or we might need to add more properties later and type alias when we need unions, tuples, or simple one-time shapes that will not be merged .     


Conclusion,

Interfaces are built for open, extendable object shapes with merging support.Type aliases are more usefull for all kinds of types.If we work with plain objects and expect future extension,should pick interface on the other hand If we need unions, tuples, or fixed combined types, choose type alias. They are both useful tools. Just we need to know that when and where we should use these powerfull tools.