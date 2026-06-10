const { getFullName, isAdult, isStudentValid } = require('../src/utils/students');

describe('Gestion des élèves', () => {
    describe('getFullName', () => {
        test('getFullName retourne "Emma Martin"', () => {
            const student = { firstName: 'Emma', lastName: 'Martin' };
            expect(getFullName(student)).toBe('Emma Martin');
        });
    });

    describe('isAdult', () => {
        test('18 ans est majeur', () => {
            const student = { age: 18 };
            expect(isAdult(student)).toBe(true);
        });

        test('17 ans est mineur', () => {
            const student = { age: 17 };
            expect(isAdult(student)).toBe(false);
        });
    });

    describe('isStudentValid', () => {
        test('élève complet retourne true', () => {
            const student = { firstName: 'Emma', lastName: 'Martin', age: 18 };
            expect(isStudentValid(student)).toBe(true);
        });

        test('élève sans âge retourne false', () => {
            const student = { firstName: 'Emma', lastName: 'Martin' };
            expect(isStudentValid(student)).toBe(false);
        });

        test('élève sans prénom retourne false', () => {
            const student = { lastName: 'Martin', age: 18 };
            expect(isStudentValid(student)).toBe(false);
        });
    });
});
