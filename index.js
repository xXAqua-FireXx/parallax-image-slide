const container = document.getElementById('container')

window.onmousedown = e => {
    container.dataset.mouseDownAt = e.clientX;
}
window.onmouseup = e => {
    container.dataset.mouseDownAt = '0'
    container.dataset.prevPerc = container.dataset.percentage
}

window.onmousemove = e => {
    if(container.dataset.mouseDownAt === '0') return;

    const mouseDelta = parseFloat(container.dataset.mouseDownAt)- e.clientX,
          maxDelta = window.innerWidth/2;

    const percentage = (mouseDelta/maxDelta)*-100;

    let nextPercentage = parseFloat(container.dataset.prevPerc) + percentage;
    nextPercentage = Math.min(nextPercentage,0)
    nextPercentage = Math.max(nextPercentage,-100)

    container.dataset.percentage = nextPercentage

    // document.getElementById('container').style.setProperty('transform',`translate(${nextPercentage}%,0%)`)
    document.getElementById('container').animate({
        transform: `translate(${nextPercentage}%,0%)`
    },{duration:800,fill:"forwards"})
    // console.log(nextPercentage + 100)
    for(const image of document.getElementsByClassName('obj')){
        image.animate({
            objectPosition:`${nextPercentage+100}% 50%`
        },{duration:800,fill:"forwards"})
    }
    
}


