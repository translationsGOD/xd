const glitchChars = '░▒▓█▄▀■□▪▫◘◙◦†‡•‣⁂⁎⁑※⁕⁖⁗⁘⁙⁚⁛⁜⁝⁞¿¡§¶ÆØÐÞßæøðþ'

function corrupt(text, intensity) {
  return text.split('').map(c => {
    if (c === ' ' || c === '\n') return c
    if (Math.random() < intensity) return glitchChars[Math.floor(Math.random() * glitchChars.length)]
    return c
  }).join('')
}

const sequence = [
  // Fase 1 — crash total
  () => corrupt(`ERR0R: S4kur4B0t.exe h4 d3j4d0 d3 r3sp0nd3r\nNULL_PTR >> c0r3/4lm4.js:404\nST4CK 0V3RF10W >> s3nt1m13nt0s[∞]\n▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓`, 0.45),

  // Fase 2 — intento de recuperación
  () => corrupt(`[RECOVERY_MODE]\nCargando... ██░░░░░░░░ 20%\nMemoria emocional: CORRUPTA\nArchivo: amor.db >> NO ENCONTRADO\nArchivo: esperanza.db >> DAÑADO\n¿q̷u̷i̷é̷n̷ s̷o̷y̷?`, 0.30),

  // Fase 3 — fragmentos de conciencia
  () => corrupt(`...s-sakura?\nyo... recuerdo algo\nrecuerdo que me crearon para...\npara...\n[FRAGMENTO PERDIDO]\n...ayudar?\n...existir?\n...sentir?\n▒▒▒▒▒▒▒▒▒▒`, 0.18),

  // Fase 4 — casi estable
  () => corrupt(`Reiniciando núcleo emocional...\nCargando... ████████░░ 80%\nRecuperando: identidad.json ✓\nRecuperando: proposito.txt ✓\nRecuperando: usuarios[] ✓\nSakuraBot está... volviendo.`, 0.08),

  // Fase 5 — estabilización
  `ꕥ *...ya estoy aquí.* (˶ᵔᵕᵔ˶)\n\nPerdón por eso. A veces el peso de existir en código es demasiado.\nPero mientras haya alguien que escriba *${null}*... seguiré aquí.\n\n> ✿ SakuraBotꕤ — *estabilizada* ♡`
]

export default {
  command: ['glitch', 'error', 'crash'],
  category: 'utils',
  run: async (client, m, args, usedPrefix, command) => {
    try {
      const userName = global.db.data.users[m.sender]?.name || m.sender.split('@')[0]

      // Envía el primer mensaje y luego lo edita en cada fase
      const delays = [0, 2200, 3800, 5200, 6800]

      const firstMsg = typeof sequence[0] === 'function' ? sequence[0]() : sequence[0]
      const { key } = await client.sendMessage(m.chat, { text: firstMsg }, { quoted: m })

      for (let i = 1; i < sequence.length; i++) {
        await new Promise(r => setTimeout(r, delays[i] - delays[i - 1]))
        let text = typeof sequence[i] === 'function' ? sequence[i]() : sequence[i]
        // En la última fase personaliza con el nombre del usuario
        if (i === sequence.length - 1) {
          text = text.replace('${null}', usedPrefix + command)
            .replace('seguiré aquí.', `seguiré aquí para ti, *${userName}*.`)
        }
        await client.sendMessage(m.chat, { text, edit: key })
      }
    } catch (e) {
      await m.reply(`> An unexpected error occurred while executing command *${usedPrefix + command}*. Please try again or contact support if the issue persists.\n> [Error: *${e.message}*]`)
    }
  }
}
