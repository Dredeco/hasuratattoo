import { useEffect, useRef, useState } from 'react'
import { studio } from '../data/studio.js'
import Reveal from './Reveal.jsx'

const initial = {
  intent: studio.intents[0],
  name: '',
  phone: '',
  idea: '',
  style: studio.styleOptions[0],
  placement: studio.placements[0],
  size: studio.sizes[4],
  notes: '',
}

export default function ProjectForm() {
  const [fields, setFields] = useState(initial)
  const [result, setResult] = useState(null)
  const formRef = useRef(null)

  useEffect(() => {
    const form = formRef.current
    if (!form) return undefined
    return bindFieldValidity(form)
  }, [])

  function update(event) {
    const { name, value } = event.target
    setFields((current) => ({ ...current, [name]: value }))
  }

  function submit(event) {
    event.preventDefault()
    const lines = [
      `Olá, ${studio.name}. ${fields.intent}.`,
      `Nome: ${fields.name.trim()}`,
      `Telefone: ${fields.phone.trim()}`,
      `Ideia: ${fields.idea.trim()}`,
      `Estilo: ${fields.style}`,
      `Local no corpo: ${fields.placement}`,
      `Tamanho: ${fields.size}`,
      fields.notes.trim() ? `Observações: ${fields.notes.trim()}` : null,
    ].filter(Boolean)

    const message = lines.join('\n')
    const url = `https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(message)}`
    setResult({ url })
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="section below" id="projeto">
      <div className="section-head">
        <Reveal>
          <h2>O pedido abre uma conversa, não um horário fechado.</h2>
        </Reveal>
        <p className="section-lead">
          A agenda do mês é curta. Envie a ideia pelo formulário. O WhatsApp abre com o texto
          pronto, e o estúdio responde se o projeto cabe, o que falta e como o valor se forma.
        </p>
      </div>

      <div className="project-layout">
        <ol className="steps">
          {studio.steps.map((step, index) => (
            <li key={step.title}>
              <span className="index">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <form className="project-form" ref={formRef} onSubmit={submit}>
          <div className="field">
            <label htmlFor="intent">O que você precisa</label>
            <select id="intent" name="intent" value={fields.intent} onChange={update}>
              {studio.intents.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>

          <div className="form-grid">
            <div className="field">
              <label htmlFor="name">Nome</label>
              <input
                id="name"
                name="name"
                autoComplete="name"
                required
                minLength={2}
                value={fields.name}
                onChange={update}
                aria-invalid="false"
                data-error="name-error"
              />
              <p id="name-error" className="field-error">
                Erro. Diga como podemos te chamar, com pelo menos duas letras.
              </p>
            </div>
            <div className="field">
              <label htmlFor="phone">WhatsApp</label>
              <p id="phone-hint" className="field-hint">
                Com DDD, no formato (11) 90000-0000.
              </p>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                required
                pattern={'(?:\\D*\\d){10,}\\D*'}
                title="Informe um telefone com DDD, com pelo menos 10 dígitos."
                placeholder="(11) 90000-0000"
                value={fields.phone}
                onChange={update}
                aria-invalid="false"
                aria-describedby="phone-hint"
                data-error="phone-error"
              />
              <p id="phone-error" className="field-error">
                Erro. Informe um telefone com DDD, com pelo menos 10 dígitos.
              </p>
            </div>
          </div>

          <div className="field">
            <label htmlFor="idea">A ideia</label>
            <p id="idea-hint" className="field-hint">
              Uma ou duas frases bastam.
            </p>
            <textarea
              id="idea"
              name="idea"
              required
              minLength={12}
              rows={4}
              value={fields.idea}
              onChange={update}
              aria-invalid="false"
              aria-describedby="idea-hint"
              data-error="idea-error"
            />
            <p id="idea-error" className="field-error">
              Erro. Conte a ideia em uma ou duas frases.
            </p>
          </div>

          <div className="form-grid form-grid-3">
            <div className="field">
              <label htmlFor="style">Estilo</label>
              <select id="style" name="style" value={fields.style} onChange={update}>
                {studio.styleOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="placement">Local no corpo</label>
              <select id="placement" name="placement" value={fields.placement} onChange={update}>
                {studio.placements.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="size">Tamanho aproximado</label>
              <select id="size" name="size" value={fields.size} onChange={update}>
                {studio.sizes.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="field">
            <label htmlFor="notes">Observações</label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              value={fields.notes}
              onChange={update}
              placeholder="Primeira tatuagem, cobertura, prazo ou alergia que o artista precise saber"
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              Abrir no WhatsApp
            </button>
            <p className="form-note">
              O valor não sai automático. Ele depende do desenho, do tamanho e das horas de sessão.
            </p>
          </div>

          {result ? (
            <p className="form-result" role="status">
              Mensagem pronta.{' '}
              <a href={result.url} target="_blank" rel="noreferrer">
                Abrir a conversa no WhatsApp
              </a>{' '}
              se a janela não abriu.
            </p>
          ) : null}
        </form>
      </div>
    </section>
  )
}

function bindFieldValidity(form) {
  const announcer = document.createElement('div')
  announcer.setAttribute('aria-live', 'polite')
  announcer.className = 'visually-hidden'
  document.body.append(announcer)

  const flagged = new WeakSet()
  const announced = new WeakSet()
  let announceTimer
  let announcedField

  const linkError = (el, shown) => {
    const errorId = el.dataset.error
    if (!errorId) return
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId)
    if (shown) ids.push(errorId)
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '))
    else el.removeAttribute('aria-describedby')
  }

  const spokenText = (node) => {
    const copy = node.cloneNode(true)
    copy.querySelectorAll('[aria-hidden="true"]').forEach((node) => node.remove())
    return copy.textContent.replace(/\s+/g, ' ').trim()
  }

  const announceError = (el) => {
    const error = document.getElementById(el.dataset.error)
    if (!error) return
    const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : ''
    clearTimeout(announceTimer)
    announcer.textContent = ''
    announcedField = el
    announceTimer = setTimeout(() => {
      announcer.textContent = label + spokenText(error)
    }, 500)
  }

  const syncAria = (el, announce = false) => {
    if (!el.matches?.('input, select, textarea')) return
    const invalid = needsFallback
      ? el.classList.contains('user-invalid-fallback')
      : el.matches(':user-invalid')
    if (invalid) {
      if (announce && !announced.has(el)) {
        announceError(el)
        announced.add(el)
      }
      el.setAttribute('aria-invalid', 'true')
      linkError(el, true)
      flagged.add(el)
    } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
      el.setAttribute('aria-invalid', 'false')
      linkError(el, false)
      flagged.delete(el)
      announced.delete(el)
      if (announcedField === el) {
        clearTimeout(announceTimer)
        announcer.textContent = ''
      }
    }
  }

  const needsFallback = !CSS.supports('selector(:user-invalid)')
  const dirtyState = new WeakMap()

  const updateFallback = (input) => {
    const isValid = input.validity.valid
    input.classList.toggle('user-invalid-fallback', !isValid)
    input.classList.toggle('user-valid-fallback', isValid)
    syncAria(input)
  }

  const onBlur = (event) => {
    const input = event.target
    if (!input.matches?.('input, select, textarea')) return
    if (needsFallback && input.checkValidity) {
      const state = dirtyState.get(input) || { hasInteracted: false, hasBlurred: false }
      state.hasBlurred = true
      dirtyState.set(input, state)
      if (state.hasInteracted) updateFallback(input)
    }
    syncAria(input, true)
  }

  const onInput = (event) => {
    const input = event.target
    if (!input.matches?.('input, select, textarea')) return
    if (needsFallback && input.checkValidity) {
      const state = dirtyState.get(input) || { hasInteracted: false, hasBlurred: false }
      state.hasInteracted = true
      dirtyState.set(input, state)
      if (state.hasBlurred) updateFallback(input)
    }
    if (input.hasAttribute('aria-invalid')) syncAria(input)
  }

  const onInvalid = (event) => {
    const input = event.target
    announced.add(input)
    if (needsFallback) {
      dirtyState.set(input, { hasInteracted: true, hasBlurred: true })
      updateFallback(input)
    }
    syncAria(input)
  }

  form.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el))
  form.addEventListener('blur', onBlur, true)
  form.addEventListener('input', onInput)
  form.addEventListener('change', onInput)
  form.addEventListener('invalid', onInvalid, true)

  return () => {
    clearTimeout(announceTimer)
    announcer.remove()
    form.removeEventListener('blur', onBlur, true)
    form.removeEventListener('input', onInput)
    form.removeEventListener('change', onInput)
    form.removeEventListener('invalid', onInvalid, true)
  }
}
