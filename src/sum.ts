
export function
sum_list_elements(numbers: number[]):
number{
    return numbers.reduce((acc, val)=>
        acc+val, 0)
}