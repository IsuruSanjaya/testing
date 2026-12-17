const appOperations=require('../src/appOperation')

test("Multiplacation property of zero",()=>{
    expect(appOperations(5,0)).toBe(0);
});
