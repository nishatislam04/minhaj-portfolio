# todo

## homepage improvement

- [x] remove the orbit shit fully from the hero
- [x] shadcn skeleton loading implement
- [] update homepage contact form to use shadcn form components
- [x] add a new section in project showcase for - Client projects

## admin form

- [ ] TOOLBOX
let me explain the datamodel for our toolbox section.
title - text input.
color - this section coloring (shadcn color picker)
sort order - text input type with number input validation
above title meaning the toolboxes fall into that title category. like frontend, backend, framework etc

then there is a items json. here we will have some inputs like
title - text input
icon - file input
color - text input

and consider above 3 input a grouped section. we will have a add button. clicking on it will render another set of above 3 inputs. so that we can add multiple toolboxes into one category. and like before also render a delete button

in the page server component, we look for existing data. if not exist, render the create component otherwise data with a edit component. both of these components are separate. use react hook form & zod schema validation and vercel blob file uploading
follow nextjs best practices & implementation nextjs caching. make the implementation modular
add this item in the admin panel sidebar
also take a look at our schema toolbox model for reference and existing admin form ui components for better references. use the admin hook for form management

- [ ] PROJECT

now we will implement project portfolio section.
this is quite complex because there are many attributes. so follow nextjs, use hook form, shadcn best practices to implement this task.

create form

project title - text input
project company name - text input
project year - text input
project status - dropdown
category (i really cant put it in a place. should it be a text input or dropdown?)
short description - text area
full description - text area
should featured check box
priority number
sort order - text input but strict to number
has live demo - check box
is private - checkbox
is comming soon - checkbox
