///// 01
type ItemId = String|Number ;
type ItemCategory = "electronics"|"books" |"personal";
enum ItemStatue {
    lost,
    found,
    returned
} 
let z = 10;
let x= 5; 
let y:number = 5;

///// 02

interface Lostitem {
    id:number,
    name:string,
    category:string,
    status:string,
    description?:string,
    readonly reportedAt:string
}

let item1:Lostitem={id:101,name:"pen",category:"Tools",status:"Lost",reportedAt:"Zahraa branch"};
let item2:Lostitem={id:102,name:"notebook",category:"Tools",status:"Lost",reportedAt:"Zahraa branch"};

///// 03

// !!! I added a default vale for reportedat to make the functoin return the interface !!!

function reportItem(name:string,category:string,id:number,status:string="Lost",reportedAt:string="zahraa branch"){
    let Item:Lostitem = {id:id,name:name,category:category,status,reportedAt:reportedAt}
    return Item;
}


function findItem(id:number,items:Lostitem[]){
    return items.find((x) => x.id === id)
}

///// 04


let reportItems:Lostitem[] = [item1,item2];
let item_location:[string,number];
console.log(item1)

///// 05 

type ItemID = string|number 

function handleID(id: ItemID) {
        if (typeof id === "number") {
            console.log("Item ID is a number "+id);
        } else {
            console.log("Item ID is a string: "+id);
        }
}

///// 06

function wrapInResponse<T>(data: T): { success: boolean; data: T } {
    return { success: true, data };
   }

const singleResponse = wrapInResponse<Lostitem>(item1);
const listResponse = wrapInResponse<Lostitem[]>(reportItems);   


///// 07 

    function updateItem(item: Lostitem, updates: Lostitem) {
        return { ...item, ...updates };
    }


///// 08 

class RescueTeam {
            readonly name: string;
            private items: Lostitem[];

            constructor(name: string) {
                this.name = name;
                this.items = [];
            }

            addItem(item: Lostitem):void{
                this.items.push(item);
            }

            displayItems(){
                console.log(this.items)
            }
        }


