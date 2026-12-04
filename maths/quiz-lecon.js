export const choice = (prompt, answer, explanation, distractors) => ({
  prompt, answer, explanation, options: [answer, ...distractors],
});
export const trueFalse = (prompt, correct, explanation) =>
  choice(prompt, correct ? "Vrai" : "Faux", explanation, [correct ? "Faux" : "Vrai"]);

export function writtenQuestions(rows) {
  return rows.trim().split("\n").map(line => {
    const [prompt, answer, explanation, ...distractors] = line.split("|");
    return distractors.length
      ? choice(prompt, answer, explanation, distractors)
      : { prompt, answer, explanation };
  });
}

export function startLesson(banks) {
  const element = id => document.getElementById(id);
  const menu = element("menu");
  const game = element("game");
  const result = element("result");
  const question = element("question");
  const figure = element("figure");
  const controls = element("controls");
  const feedback = element("feedback");
  const next = element("next");
  const buttons = [...menu.querySelectorAll("button")];
  const library = banks.map(bank => Array.isArray(bank) ? [bank] : bank.groups);
  let selected = 0;
  let previous = [];
  let deck, position, score, locked;

  function progress(completed) {
    element("bar").style.width = `${completed * 10}%`;
    element("progress").setAttribute("aria-valuenow", completed);
    element("quiz-score").textContent = `Score : ${score}/10`;
  }

  function begin(index) {
    const groups = library[index];
    const sample = pool => shuffle(pool).sort((a, b) => Number(previous.includes(a)) - Number(previous.includes(b)));
    // A mixed exercise includes at least one question from each skill.
    const first = groups.map(group => sample(group)[0]);
    const remaining = sample(groups.flat().filter(item => !first.includes(item)));
    deck = shuffle([...first, ...remaining.slice(0, 10 - first.length)]);
    previous = deck;
    selected = index;
    score = position = 0;
    element("exercise").textContent = buttons[index].textContent;
    menu.hidden = result.hidden = true;
    game.hidden = false;
    show();
  }

  function show() {
    const item = deck[position];
    locked = false;
    element("count").textContent = `Question ${position + 1}/10`;
    progress(position);
    feedback.textContent = "";
    feedback.className = "feedback";
    next.hidden = true;
    question.textContent = item.prompt;
    figure.innerHTML = item.figure ? item.figure(false) : "";
    controls.replaceChildren();
    if (item.order) {
      showOrder(item);
    } else if (item.options) {
      const options = document.createElement("div");
      options.className = "options";
      for (const option of shuffle(item.options)) {
        const button = makeButton(option, "option", () => grade(item, option));
        options.append(button);
      }
      controls.append(options);
    } else {
      const form = document.createElement("form");
      const label = document.createElement("label");
      label.htmlFor = "reply";
      label.textContent = item.unit ? `Ta réponse en ${item.unit}` : "Ta réponse";
      const field = document.createElement("input");
      field.id = "reply";
      field.className = "answer";
      field.required = true;
      field.autocomplete = "off";
      if (typeof item.answer === "number") field.inputMode = "decimal";
      else if (/^\d+$/.test(item.answer)) field.inputMode = "numeric";
      const submit = makeButton("Valider", "primary");
      submit.type = "submit";
      form.append(label, field, submit);
      form.addEventListener("submit", event => {
        event.preventDefault();
        if (field.value.trim()) grade(item, field.value);
      });
      controls.append(form);
    }
    question.focus();
  }

  function showOrder(item) {
    const picked = [];
    const sequence = document.createElement("ol");
    sequence.setAttribute("aria-label", "Ton parcours");
    sequence.setAttribute("aria-live", "polite");
    const options = document.createElement("div");
    options.className = "options";
    const reset = makeButton("Effacer l’ordre", "secondary", () => {
      picked.length = 0;
      sequence.replaceChildren();
      for (const button of options.children) button.disabled = false;
      submit.disabled = true;
      options.firstElementChild.focus();
    });
    const submit = makeButton("Valider l’ordre", "primary", () => grade(item, picked.join(" → ")));
    do {
      options.replaceChildren(...shuffle(item.order).map(organ => makeButton(organ, "option", event => {
        picked.push(organ);
        event.currentTarget.disabled = true;
        const step = document.createElement("li");
        step.textContent = organ;
        sequence.append(step);
        submit.disabled = picked.length < item.order.length;
        if (submit.disabled) options.querySelector("button:enabled").focus();
        else submit.focus();
      })));
    } while ([...options.children].map(button => button.textContent).join(" → ") === item.answer);
    submit.disabled = true;
    const actions = document.createElement("div");
    actions.className = "row";
    actions.append(reset, submit);
    controls.append(sequence, options, actions);
  }

  function makeButton(text, className, action) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.textContent = text;
    if (action) button.addEventListener("click", action);
    return button;
  }

  function normalize(value) {
    return value.trim().toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "")
      .replace(/œ/g, "oe").replace(/’/g, "'").replace(/\s+/g, " ")
      .replace(/^(?:le |la |les |l'|un |une |des )/, "");
  }

  function grade(item, reply) {
    if (locked) return;
    locked = true;
    const number = reply.trim().replace(",", ".");
    const correct = typeof item.answer === "number"
      ? /^\d+(?:\.\d+)?$/.test(number) && Number(number) === item.answer
      : [item.answer, ...(item.accept || [])].some(answer => normalize(answer) === normalize(reply));
    score += Number(correct);
    for (const input of controls.querySelectorAll("button, input")) {
      input.disabled = true;
      if (item.options && input.textContent === item.answer) input.classList.add("correct");
      if (item.options && !correct && input.textContent === reply) input.classList.add("wrong");
    }
    if (item.figure) figure.innerHTML = item.figure(true);
    const answer = typeof item.answer === "number"
      ? `${item.answer.toLocaleString("fr-FR")} ${item.unit}`
      : item.answer;
    feedback.className = `feedback ${correct ? "good" : "bad"}`;
    feedback.textContent = `${correct ? "Bonne réponse !" : `Réponse attendue : ${answer}.`} ${item.explanation}`;
    progress(position + 1);
    next.textContent = position === 9 ? "Voir mon bilan →" : "Suivant →";
    next.hidden = false;
    next.focus();
  }

  function home() {
    game.hidden = result.hidden = true;
    menu.hidden = false;
    buttons[selected].focus();
  }

  buttons.forEach((button, index) => button.addEventListener("click", () => begin(index)));
  document.querySelectorAll("[data-menu]").forEach(button => button.addEventListener("click", home));
  element("replay").addEventListener("click", () => begin(selected));
  next.addEventListener("click", () => {
    if (!locked) return;
    if (++position < deck.length) {
      show();
    } else {
      game.hidden = true;
      result.hidden = false;
      renderResult(score, 10);
      result.focus();
    }
  });
}
