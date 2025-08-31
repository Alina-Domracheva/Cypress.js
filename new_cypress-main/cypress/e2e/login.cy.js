import * as data from "../helpers/default_data.json"
import * as main_page from "../locators/main_page.json";
import * as result_page from "../locators/result_page.json"

describe('Проверка авторизации', function () {
    beforeEach('Начало теста', function () {
         cy.visit('/');
         cy.get(main_page.fogot_pass_btn).should('have.css', 'color', 'rgb(0, 85, 152)');
      });

    afterEach('Конец теста', function () {
         cy.get(result_page.close).should('be.visible');
        });

    it('Верный логин и неверный пароль', function () {
         cy.get(main_page.email).type("german@dolnikov.ru"); //ввели верный логин
         cy.get(main_page.password).type("iLoveqastudio7"); //ввели неверный пароль
         cy.get(main_page.login_button).click(); //Нажимаю Войти

         cy.get(result_page.title).contains('Такого логина или пароля нет'); //Проверяю, что после авт. вижу текст
         cy.get(result_page.title).should('be.visible'); //Проверяем, что текст неусп.авт. виден пользователю
     })

    it('Неверный логин и верный пароль', function () {
         cy.get(main_page.email).type("german1@dolnikov.ru"); //ввели неверный логин
         cy.get(main_page.password).type("iLoveqastudio1"); //ввели верный пароль
         cy.get(main_page.login_button).click(); //Нажимаю Войти
         
         cy.get(result_page.title).contains('Такого логина или пароля нет'); //Проверяю, что после авт. вижу текст
         cy.get(result_page.title).should('be.visible'); //Проверяем, что текст авт. виден пользователю
     })
     

    it('Верный логин и верный пароль', function () {
         cy.get(main_page.email).type("german@dolnikov.ru"); //ввели верный логин
         cy.get(main_page.password).type("iLoveqastudio1"); //ввели верный пароль
         cy.get(main_page.login_button).click(); //Нажимаю Войти
         
         cy.get(result_page.title).contains('Авторизация прошла успешно'); //Проверяю, что после авт. вижу текст
         cy.get(result_page.title).should('be.visible'); //Проверяем, что текст усп.авт. виден пользователю
     })

    it('Логин без @ и верный пароль', function () {
         cy.get(main_page.email).type("germandolnikov.ru"); //ввели логин без @
         cy.get(main_page.password).type("iLoveqastudio1"); //ввели верный пароль
         cy.get(main_page.login_button).click(); //Нажимаю Войти
         
         cy.get(result_page.title).contains('Нужно исправить проблему валидации'); //Проверяю, что после авт. вижу текст
         cy.get(result_page.title).should('be.visible'); //Проверяем, что текст авт. виден пользователю        
     })

    it('Восстановление пароля', function () {
        cy.get('#forgotEmailButton').click();
        cy.get('#mailForgot').type("german@dolnikov.ru");
        cy.get('#restoreEmailButton').click();
        cy.get('#messageHeader').contains('Успешно отправили пароль на e-mail');
    })

    it('Логин заглавными буквами и верный пароль', function () {
         cy.get(main_page.email).type("GerMan@Dolnikov.ru"); //ввели логин заглавными буквами
         cy.get(main_page.password).type("iLoveqastudio1"); //ввели верный пароль
         cy.get(main_page.login_button).click(); //Нажимаю Войти
         
         cy.get(result_page.title).contains('Авторизация прошла успешно'); //Проверяю, что после авт. вижу текст
         cy.get(result_page.title).should('be.visible'); //Проверяем, что текст авт. виден пользователю 
     })
    

 }) 