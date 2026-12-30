export class StringUtils{
    static extractPrice(rawTest:string):number{
        const match = rawTest.replace(/[^0-9.]/g, '');
        return parseFloat(match);
    }

    //This utility function strips out non-numeric characters (like currency symbols, letters,
    //  spaces, or commas) 
    // from a string and converts the remaining text into a floating-point number.

    //It is commonly used in test automation and web scraping to convert UI price text
    //  (e.g., "$29.99", "Price: £14.50", or " ₹ 499.00 ") 
    // into raw numbers that can be asserted, compared, or summed.

    static generateRandomZip():string{
        return Math.floor(10000 + Math.random() * 90000).toString();
    }

    //$$\text{Result} = min + \text{Math.random()} \times (max - min + 1)$$
}


