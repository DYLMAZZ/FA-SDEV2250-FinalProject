# FA-SDEV2250-FinalProject

## Bought Beautifully - Digital Hours Counter

### Project Description

The project is a basic prototype digital counter for Bought Beautifully, a nonprofit based in Sheridan. It is designed to replace the broken Smiirl counter with a digital one that shows total work hours.

This is an initial proof of concept, using a starting number and buttons to test it. Future development would ideally connect this to live API.

---

## Technologies Used

- HTML5 - Structure of the page
- CSS3 - Styling the page.
- JavaScript - Controls the counter functionality.
- jQuery 3.7.1 - Handles button clicks and DOM interactions.
- PQINA Flip - Provides the animated flip counter.
- AJAX - Would be used for future API integration.

---

## Project Structure

```text
FA-SDEV2250-FinalProject/
├── index.html
├── README.md
├── script.js
└── style.css
```

### File Descriptions

**index.html**

Contains the webpage structure, including:
- The Headings
- Animated counter.
- Buttons for increasing the counter.
- Status message.
- External library references.

**style.css**

Basic style of the page (went with olive and gold colors to fit the vibe of the site)

**script.js**

Contains the counter functionality, including:
- Initializing the PQINA Flip counter.
- Storing the counter instance.
- Handling button clicks using jQuery.
- Increasing the counter by the selected amount.
- Updating the status message.

---

## How the Counter Works

The counter uses the PQINA Flip library to display an animated number.

The initial counter value is set in index.html:

```html
<div class="tick"
     data-value="125840"
     data-did-init="setupFlip">
```

When the page loads, PQINA Flip initializes the counter and calls the setupFlip function in script.js.

The setupFlip function saves the counter instance so JavaScript can update it later.

```javascript
window.setupFlip = function(tick) {
    counter = tick;
};
```

The counter is updated by changing its value:

```javascript
counter.value = Number(counter.value) + hours;
```

PQINA Flip automatically animates the number when its value changes.

---

## Button Functionality
There are currently three test buttons:
- +1 Hour
- +2 Hours
- +10 Hours

They each use a data-hours attribute to increase the counter

The buttons are currently here for test purposes

---

## How to Run the Project

1. Download or clone the project.
2. Open the project folder.
3. Open index.html in a web browser. (with an internet connection for external libraries)
4. Click the +1, +2, or +10 buttons to test the counter.

No additional software installation is currently required.

## Future Development

The next developer can continue this project by implementing the following features:

### 1. API Integration and Automatic Updates

Connect the counter to the Bought Beautifully API to retrieve the actual total hours funded Use jQuery AJAX to periodically retrieve updated hours from the API without refreshing the webpage.

### 2. Milestone Celebrations

Add a visual animation or celebration when the counter reaches milestones, such as every 1,000 hours, like simulated confetti or something

### 3. Website Integration

Make a small version of the counter that can be embedded on the Bought Beautifully website.