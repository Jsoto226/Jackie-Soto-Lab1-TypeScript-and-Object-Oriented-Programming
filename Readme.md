Critical Thinking

After completing the lab, consider the following questions:

<h2> 1. How does TypeScript enforce type safety in this object-oriented program? <h4> Red squiggly lines on the bottom of the code. I had a lot of typos in my code, and TypeScript realized that some of the commands were not matching one another. Using 'override' helped me match some of the method of the product, also verifying if i used certain numbers i.e. 50 for example if it was considered a number or a text instead. 


<br>

<h2> 2. How did inheritance reduce code 
duplication for PhysicalProduct and DigitalProduct? <h4> I normally use food analogies to understand code. However for this one, it was really hard, so I decided to focus on my previous career, fashion design instead. I thought of it as products at any online store, and used it as a blank inventory tag. Each product needed a SKU, name, and price. And once that product was labled, I distrubuted the weight and status of said product being digital or not.
<br>
<h2> 3. What are the benefits of using encapsulation and access modifiers (public, private, protected) in this context? <h4> Using 'Public' for the SKU and name for main.ts file be able to read them directly. I privatized 'weight & filesize' and implemented gettings to display them according to weight and/or file size. Adding price protected subclasses so the calculations be accurate for when the base prices can get sorted accordinly to sticker prices.
<br>
<h2> 4. If you had to add a new type of product (e.g., a SubscriptionProduct), how would polymorphism make this extension straightforward? <h4> Maybe have 'SubscriptionProduct' extend 'Product' to have its own 'getPricedWithTax'() method to add it in the inventory array. It's like adding a new item to the inventory tracker, just asking the same question.
