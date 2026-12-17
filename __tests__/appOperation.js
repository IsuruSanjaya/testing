const appOperations=require('../src/appOperation')

test("Multiplacation property of zero",()=>{
    expect(appOperations.multiply(5,0)).toBe(0);
});


test("adding two values ",()=>{
    expect(appOperations.add(5,5)).toBe(10);
});
