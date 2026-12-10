
// this is a module
export function fillTemplate(template, tracker){
    let output = template.replace(/\{\{ID}\}/g,tracker.id);
    output = output.replace(/\{\{NAME}\}/g,tracker.title);
    output = output.replace(/\{\{IMAGE}\}/g,tracker.image);
    output = output.replace(/\{\{CATEGORY}\}/g,tracker.category);
    output = output.replace(/\{\{PRICE}\}/g,tracker.price.toFixed(2));
   

    return output;
};  