# C20 System

# Table of contents

1. [Important](#Important)
2. [Introduction](#Introduction)
3. [Installation](#Installation)
4. [UI](#UI)
5. [Architecture diagram](#Architecture-diagram)
6. [Note](#Note)
7. [AI use](#ai-use)
8. [Disclaimer](#disclaimer)

# Important

This is a ***very heavily*** modified version, some features will not work.
This repository was made exclusively to give a general look of the system for interested parties.

I replaced the querys, most variable names and deleted code, breaking a lot of stuff in the process. I did this for security concerns and to "protect" the system in case it keeps being developed.

# Introduction

This is a project that generates an excel file with a data extracted form a database and data that the user selected. It originally used JavaScript, NodeJS, React, ExpressJS and MariaDB. It also uses JWT, bcrypt and .env

The development of this project wasn't completed due to time restraints, the original objective was to create a web system that allowed teachers to select certain activities that they'd do between their classes. This would generate schedules, that would be checked by the supervisors of the academy. The new document, which contained the original schedule and the activities they'd perform is called *C20*.

The original system was able to perform this task, however, there were a lot of things that I would've liked to improve or do such as security, test the inputs, make the system responsive, a notifiction system, etc.

# Installation

While I recommend to use this project as reference only, if you are interested in seeing it work locally, you can follow the next steps. (Keep in mind that due to the modifications, most of the back end will not work. If you follow this steps, you will be able to see most of the front end)

1. Make sure you've installed NodeJS
2. Run `npm install` inside the project folder
3. Run `npm run devf` to see the front end
4. Run `npm run devb` to start the back end

# UI

Here are some images representing the UI.

![Login Page](/Images/login.png)
![Menu Supervisor](/Images/MenuSupervisor.png)
![Menu Supervisor](/Images/MenuSupervisor2.png)
![Menu Teacher](/Images/MenuTeacher.png)
![Make C20](/Images/MakeC20.png)
![Success](/Images/Success.png)
![Previous C20](/Images/Historic.png)
![Status](/Images/Status.png)
![Status](/Images/Status2.png)
![Status](/Images/CircularState.png)

# Architecture diagram

![Architecture Diagram](/Images/Architecture%20Diagram.png)

# Note

When I left the academy I was helping at, I decided to leave the project in hopes that someone would continue its development, if you see some missing files, missing lines of code, etc. It's because there could be some compromising information in them.

Finally, I was originally in charge of the entire development of the system except for the original database, which was kindly provided by a friend that was working with me at the time. However, I had to *heavily* modify the database to suit the system.
I would also like to extend my thanks to the two wonderful teachers that allowed and encouraged me to develop this system.

# AI use

As popular as it is, I didn't want to use AI while developing this system, so I tried to keep its use to a minimum. I used it in:

* In *tableConstAca.jsx* from line 14 to line 28
* Some lines in styles.css
* In *ElaboracionC20.jsx* from lines 65 to 91

# Disclaimer

I'm not the owner of the images presented on this project, which include:
* ipn.svg
* logo_gobierno.png
* logo_ipn.png
* logo_upiicsa.png

I'm not the owner of the color scheme the Mexican Government uses nor I'm affiliated to it in any way.