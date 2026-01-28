"use strict";

const inputTextElement = document.querySelector('#boxarea');
const buttonElement = document.querySelector('.btn');
const warningMessage = document.querySelector('#warning-message');

buttonElement.addEventListener('click', function () {
  const inputValue = inputTextElement.value.trim();
  const ul = document.querySelector('#list-item');

  if (!inputValue) {
    warningMessage.textContent = "Please type something before adding.";
    return;
  }

  // Clear any warning message
  warningMessage.textContent = "";

  // Create list item
  const li = document.createElement('li');
  li.textContent = inputValue;

  // Create delete button
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '❌';
  deleteBtn.style.marginLeft = '10px';
  deleteBtn.style.cursor = 'pointer';

  li.appendChild(deleteBtn);
  ul.appendChild(li);

  // Clear input
  inputTextElement.value = '';

  // Delete functionality
  deleteBtn.addEventListener('click', function () {
    ul.removeChild(li);
  });
});
