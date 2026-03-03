const {test, expect } = require ('@playwright/test');

test("My first test", async function({page})
{
    expect(2.0).toBe(2.0);
})

test ("My second test", async function({page})
{
    expect(false).toBeFalsy();
}
)

test("My third test", async function ({page}){
    expect("Hello World").toContain("No");
})

test("My fourth test", async function ({page}){
    expect(true).toBeTruthy();
})

test.skip("My fifth test", async function ({page}){
    expect(true).toBeTruthy();
})

test("My sixth test", async function ({page})
{
    expect("Vignesh Ararvind".includes("Vignesh")).toBeTruthy();
}
)