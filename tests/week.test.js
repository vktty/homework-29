const week = require('../functions/week.js');

describe('Week', () => {
    describe('each number has its day', () => {
        test('1 has to be monday', () => {
            expect(week(1)).toBe('Понеділок')
        })
        test('2 has to be tuesday', () => {
            expect(week(2)).toBe('Вівторок')
        })
        test('3 has to be wednesday', () => {
            expect(week(3)).toBe('Середа')
        })
        test('4 has to be thursday', () => {
            expect(week(4)).toBe('Четвер')
        })
        test('5 has to be friday', () => {
            expect(week(5)).toBe('П\'ятниця')
        })
        test('6 has to be saturday', () => {
            expect(week(6)).toBe('Субота')
        })
        test('7 has to be sunday', () => {
            expect(week(7)).toBe('Неділя')
        })
        test('9 has to be null', () => {
            expect(week(9)).toBeNull()
        })
    });


    describe('Proper results', () => {
        const value = [
            { value: 1, result: 'Понеділок' },
            { value: 3, result: 'Середа' },
            { value: 7, result: 'Неділя' },
            { value: 9, result: null },
            { value: 1.5, result: null },
            { value: '2', result: null },
        ];

        value.forEach(({ value, result }) => {
            test(`for each ${value} should return proper ${result}`, () => {
                expect(week(value)).toBe(result);
            })
        })
    });

});