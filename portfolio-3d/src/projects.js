export const PROJECTS = [
  ['SafeSight','safesight','AI'],['Commit Critter','commit-critter','Tools'],['GlamCam','glamcam','AI'],
  ['Price Prophet','price-prophet','AI'],['PosePlay','poseplay','Games'],['StackSleuth','stacksleuth','Tools'],
  ['ReelRoom','reelroom','Web'],['ScamShield UPI','scamshield-upi','Tools'],['Museboard','museboard','Web'],
  ['Agent Atelier','agent-atelier','AI'],['PaperTrail','papertrail','AI'],['Exhibit A','exhibit-a','AI'],
  ['Nova','nova','AI'],['Portfolio','portfolio','Web'],['Bestseller Lens','bestseller-lens','Tools'],
  ['Voice Assistant','voice-assistant','AI'],['Brew & Beyond','brew-and-beyond','Web'],
].map(([name,slug,category])=>({name,category,img:`projects/${slug}.jpg`}))
