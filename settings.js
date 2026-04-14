import fs from 'fs';
import { watchFile, unwatchFile } from 'fs'
import { fileURLToPath, pathToFileURL } from 'url'

global.owner = ['52281153507']
global.botNumber = ''

global.sessionName = 'Sessions/Owner'
global.version = '^2.0 - Latest'
global.dev = "Hҽƈԋσ ƈσɳ αɱσɾ ρσɾ ☾⊙◗♗Ϝ♗€☈☂€♔☋"
global.links = {
api: 'Pσƚҽɳƈιαԃσ ρσɾ EɳɠιɳҽʂCԋαԃ',
channel: "https://whatsapp.com/channel/0029VbCYFitJJhzcfBl4xW2z",
github: "https://github.com/githubhackin",
gmail: "pousupremo58@gmail.com"
}
global.my = {
ch: '120363424727319390@newsletter',
name: 'ƛƇЄƤƬЄƝ ƛ ƧƛƘƲƦƛƁƠƬ ЄƝ ƧƲ ƇƠƦƛȤóƝ',
}

global.mess = {
socket: '《✧》 Este comando solo puede ser ejecutado por un Socket.',
admin: '《✧》 Este comando solo puede ser ejecutado por los Administradores del Grupo.',
botAdmin: '《✧》 Este comando solo puede ser ejecutado si el Socket es Administrador del Grupo.'
}

global.APIs = {
axi: { url: "https://apiaxi.i11.eu", key: null },
vreden: { url: "https://api.vreden.web.id", key: null },
nekolabs: { url: "https://api.nekolabs.web.id", key: null },
siputzx: { url: "https://api.siputzx.my.id", key: null },
delirius: { url: "https://api.delirius.store", key: null },
ootaizumi: { url: "https://api.ootaizumi.web.id", key: null },
stellar: { url: "https://api.yuki-wabot.my.id", key: "YukiBot-MD" },
apifaa: { url: "https://api-faa.my.id", key: null },
xyro: { url: "https://api.xyro.site", key: null },
yupra: { url: "https://api.yupra.my.id", key: null }
}

let file = fileURLToPath(import.meta.url)
watchFile(file, () => {
  unwatchFile(file)
  import(`${pathToFileURL(file).href}?update=${Date.now()}`)
})
