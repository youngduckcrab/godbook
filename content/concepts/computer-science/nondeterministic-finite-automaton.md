---
title: 비결정적 유한 오토마톤
title_en: Nondeterministic Finite Automaton
aliases: [비결정적 오토마톤, 비결정성, 비결정적 오토마톤의 달림, NFA, nondeterminism, nondeterministic automaton]
kind: definition
field: computer-science
msc: ["68Q45"]
level: undergrad
summary: 한 상태에서 같은 글자로 갈 수 있는 상태가 여럿이거나 없어도 되는 오토마톤을 정의한다. 처음 상태에서 끝 상태까지 단어를 읽으며 가는 달림이 하나라도 있으면 그 단어를 받아들인다. 두 상태 사이에 단어를 읽는 달림이 있다는 관계가 단어를 이어 붙이는 것과 맞고, 결정적 오토마톤이 그 특별한 경우임을 보인다.
requires: [deterministic-finite-automaton, formal-language, string-of-symbols, function, cartesian-product, finite-set, injective-surjective-bijective, image-and-preimage]
sources:
  - ref: moore-automata-languages-grammars
    loc: "2절, pp.4–5, Definition 2, pp.5–6 (두 기계 가운데 하나를 골라 달리기, 여집합에 대한 설명)"
    checked: original
    note: "출처의 비결정적 오토마톤은 처음 상태가 하나이고 전이를 멱집합으로 가는 함수 δ : S × A → 𝒫(S) 로 준다. 이 항목은 처음 상태의 집합 I 와 전이의 집합 E ⊆ Q × Σ × Q 로 적는다. (p, a, q) ∈ E 인 것이 출처의 q ∈ δ(p, a) 이다. 받아들인다는 말의 정의(끝 상태에서 끝나는 계산이 하나라도 있다)는 출처와 같다. 예시 '처음 상태를 여럿 두기'는 pp.5–6 에서 두 기계 가운데 하나를 골라 달리게 하는 것과 같은 발상이다. 반례 '끝 상태를 뒤집어도 여집합이 되지 않는다'는 받아들인다는 정의가 대칭이 아니어서 여집합을 바로 다루기 어렵다는 p.6 의 설명에 해당한다."
  - ref: mathlib4-formal-languages
    loc: "Mathlib/Computability/NFA.lean:55 (NFA), 270 (Path), 299 (accepts_iff_exists_path), 338 (toNFA_evalFrom_match), 349 (toNFA_correct)"
    checked: original
    note: "형식화도 처음 상태의 집합을 허락한다. 받아들임을 상태의 집합을 옮기는 것으로 정의하고 길이 있는 것과 같다는 것을 정리로 둔다. (2)는 toNFA_evalFrom_match 와 toNFA_correct 에 해당한다."
  - ref: bojanczyk-languages-finite-semigroups
    loc: "1.1절, p.9, Theorem 1.6 의 (1)에서 (2)"
    checked: original
    note: "단어에 달림이 있는 상태의 쌍 전체의 관계를 대응시키면 이어 붙이기가 관계의 합성이 된다는 것이 증명에 쓰인다. 이 관계가 이 항목의 R_w 이고, 그 사실이 (1)(iii)이다."
  - ref: coq-reglang
    loc: "nfa.v:170 (nfa_plus), 179 (nfa_plus_correct)"
    checked: original
    note: "두 오토마톤의 상태를 서로 만나지 않게 모아 합집합의 언어를 받아들이게 하는 구성이고, 예시 '처음 상태를 여럿 두기'와 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음. 보완: 정규표현식 재귀의 정의역, 별의 예의 화살표 방향, 아덴의 급수 조건"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
알파벳, 단어, 언어는 [[formal-language|언어와 언어의 연산]]의 것이고, 결정적 유한 오토마톤과 $\hat{\delta}$는 [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 것이다. $\Sigma$가 알파벳이라 하자.

**오토마톤.** $Q$가 유한집합이고 $E \subseteq Q \times \Sigma \times Q$, $I \subseteq Q$, $F \subseteq Q$일 때 다섯을 묶은 $\mathcal{N} = (Q, \Sigma, E, I, F)$를 $\Sigma$ 위의 **비결정적 유한 오토마톤**(nondeterministic finite automaton)이라 한다. $Q$의 원소를 상태, $E$의 원소를 **전이**(transition), $I$의 원소를 처음 상태, $F$의 원소를 끝 상태라 한다. $Q = \emptyset$도 허락한다.

**달림.** $w = a_1 a_2 \cdots a_n$($a_i \in \Sigma$, $n \ge 0$)이고 $p, q \in Q$라 하자. $p_0 = p$, $p_n = q$이고 $1 \le i \le n$인 모든 $i$에서 $(p_{i-1}, a_i, p_i) \in E$인 상태의 열 $p_0, p_1, \dots, p_n$을 $w$를 읽는 $p$에서 $q$로의 **달림**(run)이라 한다. 그런 달림이 있는 $(p, q)$ 전체의 집합을
$$
R_w \subseteq Q \times Q
$$
로 쓴다.

**언어.** 어떤 $p \in I$와 $q \in F$에서 $(p, q) \in R_w$이면 $\mathcal{N}$이 $w$를 **받아들인다**고 하고, 받아들이는 단어 전체의 언어를 $L(\mathcal{N})$으로 쓴다.

다음이 성립한다. 아래에서 $\mathcal{N} = (Q, \Sigma, E, I, F)$는 비결정적 유한 오토마톤이다.

1. (단어와 관계) $p, q \in Q$, $a \in \Sigma$, $u, v \in \Sigma^*$라 하자.
   - (i) $(p, q) \in R_\varepsilon$인 것은 정확히 $p = q$일 때이다.
   - (ii) $(p, q) \in R_a$인 것은 정확히 $(p, a, q) \in E$일 때이다.
   - (iii) $(p, q) \in R_{uv}$인 것은 정확히 $(p, r) \in R_u$이고 $(r, q) \in R_v$인 $r \in Q$가 있을 때이다.
2. (결정적인 것은 비결정적인 것의 특별한 경우) $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$가 결정적 유한 오토마톤이고 $E = \{(p, a, \delta(p, a)) : p \in Q,\ a \in \Sigma\}$이면, 비결정적 유한 오토마톤 $(Q, \Sigma, E, \{q_0\}, F)$에서 $(p, q) \in R_w$인 것은 정확히 $q = \hat{\delta}(p, w)$일 때이고, 그 언어는 $L(\mathcal{A})$이다.
3. (상태의 이름 바꾸기) $h : Q \to Q'$이 집합 $Q'$으로 가는 전단사이고 $E' = \{(h(p), a, h(q)) : (p, a, q) \in E\}$이면, $\mathcal{N}' = (Q', \Sigma, E', h(I), h(F))$은 비결정적 유한 오토마톤이고 $L(\mathcal{N}') = L(\mathcal{N})$이다. 따라서 $\Sigma$ 위의 두 비결정적 유한 오토마톤이 있으면, 언어를 바꾸지 않고 상태의 집합 $Q_1$, $Q_2$를 $\{0\} \times Q_1$, $\{1\} \times Q_2$로 바꾸어 서로 만나지 않게 할 수 있다.
4. (끝의 경우) $\varepsilon \in L(\mathcal{N})$인 것은 정확히 $I \cap F \ne \emptyset$일 때이다. $I = \emptyset$이거나 $F = \emptyset$이면 $L(\mathcal{N}) = \emptyset$이다.
:::

:::english
Alphabets, words and languages are as in "languages and operations on languages", and deterministic finite automata and $\hat{\delta}$ are as in "deterministic finite automaton". Let $\Sigma$ be an alphabet.

**Automata.** If $Q$ is a finite set, $E \subseteq Q \times \Sigma \times Q$, $I \subseteq Q$ and $F \subseteq Q$, the five-tuple $\mathcal{N} = (Q, \Sigma, E, I, F)$ is called a **nondeterministic finite automaton** over $\Sigma$. The elements of $Q$ are called states, those of $E$ **transitions**, those of $I$ initial states, and those of $F$ accepting states. The case $Q = \emptyset$ is allowed.

**Runs.** Let $w = a_1 a_2 \cdots a_n$ ($a_i \in \Sigma$, $n \ge 0$) and $p, q \in Q$. A sequence of states $p_0, p_1, \dots, p_n$ with $p_0 = p$, $p_n = q$ and $(p_{i-1}, a_i, p_i) \in E$ for all $1 \le i \le n$ is called a **run** from $p$ to $q$ reading $w$. The set of all $(p, q)$ for which there is such a run is written
$$
R_w \subseteq Q \times Q.
$$

**Languages.** If $(p, q) \in R_w$ for some $p \in I$ and $q \in F$, we say that $\mathcal{N}$ **accepts** $w$, and the language of all accepted words is written $L(\mathcal{N})$.

The following hold. Below, $\mathcal{N} = (Q, \Sigma, E, I, F)$ is a nondeterministic finite automaton.

1. (Words and relations) Let $p, q \in Q$, $a \in \Sigma$ and $u, v \in \Sigma^*$.
   - (i) $(p, q) \in R_\varepsilon$ exactly when $p = q$.
   - (ii) $(p, q) \in R_a$ exactly when $(p, a, q) \in E$.
   - (iii) $(p, q) \in R_{uv}$ exactly when there is $r \in Q$ with $(p, r) \in R_u$ and $(r, q) \in R_v$.
2. (Deterministic automata as a special case) If $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$ is a deterministic finite automaton and $E = \{(p, a, \delta(p, a)) : p \in Q,\ a \in \Sigma\}$, then in the nondeterministic finite automaton $(Q, \Sigma, E, \{q_0\}, F)$ we have $(p, q) \in R_w$ exactly when $q = \hat{\delta}(p, w)$, and its language is $L(\mathcal{A})$.
3. (Renaming states) If $h : Q \to Q'$ is a bijection onto a set $Q'$ and $E' = \{(h(p), a, h(q)) : (p, a, q) \in E\}$, then $\mathcal{N}' = (Q', \Sigma, E', h(I), h(F))$ is a nondeterministic finite automaton and $L(\mathcal{N}') = L(\mathcal{N})$. Hence, given two nondeterministic finite automata over $\Sigma$, we can replace their sets of states $Q_1$, $Q_2$ by $\{0\} \times Q_1$, $\{1\} \times Q_2$ and so make them disjoint without changing the languages.
4. (Extreme cases) $\varepsilon \in L(\mathcal{N})$ exactly when $I \cap F \ne \emptyset$. If $I = \emptyset$ or $F = \emptyset$, then $L(\mathcal{N}) = \emptyset$.
:::

## 직관

결정적 오토마톤은 갈림길이 없는 길을 걷습니다. 지금 있는 곳과 다음 글자가 다음 곳을 하나로 정합니다. 비결정적 오토마톤에서는 갈림길이 있습니다. 같은 글자로 갈 수 있는 곳이 둘일 수도 있고, 하나도 없어 막힐 수도 있습니다. 어떤 단어를 받아들이느냐는 "잘 고르면 끝 상태에 닿을 수 있는가"로 정합니다. 막히는 길이 아무리 많아도 닿는 길이 하나 있으면 됩니다. 미로에 출구로 가는 길이 있느냐고 묻는 것과 같습니다. 확률로 고르는 것이 아니며, 받아들이는 길이 드물다고 해서 덜 받아들이는 것도 아닙니다.

이런 기계를 왜 생각할까요? 만들기가 쉽기 때문입니다. "끝에서 둘째 글자가 $a$인 단어"를 알아보고 싶다고 합시다. 왼쪽부터 읽는 동안에는 지금 글자가 끝에서 둘째인지 알 수 없습니다. 비결정적 오토마톤은 "이것이 끝에서 둘째이다"라고 짐작하고 움직인 뒤, 맞았는지만 확인합니다. 상태가 $0, 1, 2$이고 $I = \{0\}$, $F = \{2\}$인 다음 표가 그렇게 합니다. 칸에는 갈 수 있는 상태 전체의 집합을 적습니다.

| 상태 | $a$ | $b$ |
|---|---|---|
| $0$ (처음) | $\{0, 1\}$ | $\{0\}$ |
| $1$ | $\{2\}$ | $\{2\}$ |
| $2$ (끝) | $\emptyset$ | $\emptyset$ |

$bab$를 읽는 달림에는 $0, 0, 1, 2$가 있으므로 받아들입니다. $0, 0, 0, 0$도 달림이지만 끝 상태에 닿지 않을 뿐이고, 받아들이는 데 방해가 되지 않습니다. $abb$를 읽을 때는 $a$에서 $1$로 가면 $b$를 읽어 $2$에 간 뒤 막히고, $0$에 머물면 끝까지 $0$입니다. 그래서 받아들이지 않습니다.

## 성질의 증명

:::proof
**(1)** (i) $n = 0$이면 달림은 상태 하나로 된 열 $p_0$이고 $p_0 = p$, $p_0 = q$이다. (ii) $n = 1$이면 달림은 $p, q$이고 조건은 $(p, a, q) \in E$이다. (iii) $u = a_1 \cdots a_m$, $v = a_{m+1} \cdots a_n$이면 [[string-of-symbols|기호열]]의 (3)(vi)에 의해 $uv = a_1 \cdots a_n$이다. $p_0, \dots, p_n$이 $uv$를 읽는 $p$에서 $q$로의 달림이면 $r = p_m$으로 둘 때 $p_0, \dots, p_m$은 $u$를, $p_m, \dots, p_n$은 $v$를 읽는 달림이다. 거꾸로 $u$를 읽는 $p$에서 $r$로의 달림과 $v$를 읽는 $r$에서 $q$로의 달림을 $r$에서 이으면 $uv$를 읽는 달림이다.

**(2)** $(p_{i-1}, a_i, p_i) \in E$인 것은 정확히 $p_i = \delta(p_{i-1}, a_i)$일 때이므로, 여기의 달림은 결정적 유한 오토마톤의 달림과 같은 것이다. [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 (3)에 의해 $w$에서 $p$부터의 달림은 하나뿐이고 $\hat{\delta}(p, w)$에서 끝난다. 처음 상태가 $q_0$ 하나이므로 언어도 같다.

**(3)** $h$가 전단사이므로 $Q'$은 유한집합이다. $h$가 단사이므로 $(h(p), a, h(q)) \in E'$인 것은 정확히 $(p, a, q) \in E$일 때이다. $h$가 전사이므로 $Q'$의 원소의 열은 모두 $h(p_0), \dots, h(p_n)$ 꼴이고, 이것이 $\mathcal{N}'$에서 $w$를 읽는 달림인 것은 정확히 $p_0, \dots, p_n$이 $\mathcal{N}$에서 $w$를 읽는 달림일 때이다. $h(p_0) \in h(I)$, $h(p_n) \in h(F)$인 것은 정확히 $p_0 \in I$, $p_n \in F$일 때이므로 언어가 같다. 뒤 문장은 $h(q) = (0, q)$와 $h(q) = (1, q)$를 쓴 것이다. 첫째 성분이 다르므로 두 집합은 만나지 않는다.

**(4)** (1)(i)에 의해 $\varepsilon \in L(\mathcal{N})$인 것은 정확히 $p = q$인 $p \in I$, $q \in F$가 있을 때이다. $I$나 $F$가 공집합이면 받아들임의 조건을 만족하는 $p$나 $q$가 없다.
:::

## 예시와 반례

:::example[두 단어 가운데 하나로 시작하는 단어]
$\Sigma = \{a, b\}$에서 $aa$나 $ab$로 시작하는 단어를 알아봅시다. 상태를 $0, 1, 2, 3$으로 하고 $(0, a, 1)$, $(0, a, 2)$, $(1, a, 3)$, $(2, b, 3)$, $(3, a, 3)$, $(3, b, 3)$을 전이로, $I = \{0\}$, $F = \{3\}$으로 둡니다. 첫 $a$에서 다음 글자를 짐작합니다. 짐작이 틀리면 막히지만 맞는 짐작의 달림이 있습니다. $aba$를 읽는 달림은 $0, 2, 3, 3$ 하나뿐이고 받아들입니다. $b$로 시작하는 단어를 읽는 달림은 $0$에서 하나도 없습니다.
:::

:::example[처음 상태를 여럿 두기]
처음 상태를 여럿 허락하면 합집합이 쉬워집니다. 상태의 집합이 만나지 않는 두 비결정적 오토마톤의 상태, 전이, 처음 상태, 끝 상태를 각각 합치면 언어는 두 언어의 합집합입니다. 전이가 두 상태 집합 사이를 넘지 않으므로, 처음에 고른 쪽에서 끝까지 갑니다. 상태의 수는 곱이 아니라 합입니다.
:::

:::counterexample[끝 상태를 뒤집어도 여집합이 되지 않는다]
위 직관의 표에서 $F$를 $\{0, 1\}$로 바꾸어 봅시다. $ab$를 읽는 달림에는 $0, 0, 0$이 있으므로 $ab$를 받아들입니다. 그런데 $ab$는 끝에서 둘째 글자가 $a$이므로 원래의 오토마톤도 받아들였습니다. 비결정적 오토마톤이 받아들이지 않는다는 것은 모든 달림이 실패한다는 뜻이고, 실패하는 달림이 하나 있다는 뜻이 아닙니다. 결정적 오토마톤에서는 달림이 하나뿐이어서 둘이 같은 말이었습니다.
:::

## 확인 질문

:::check[전이가 하나도 없는 비결정적 오토마톤의 언어는 무엇일까요?]
길이가 $1$ 이상인 단어를 읽는 달림이 없으므로 언어는 $\emptyset$이거나 $\{\varepsilon\}$입니다. (4)에 의해 $I \cap F \ne \emptyset$이면 $\{\varepsilon\}$, 아니면 $\emptyset$입니다.
:::

:::check[상태가 유한 개이면 길이가 n 인 단어 하나를 읽는 달림도 유한 개일까요?]
그렇습니다. 달림은 상태의 길이 $n + 1$인 열이므로 많아야 $|Q|^{n+1}$개입니다. 전이가 모두 있을 때, 곧 $E = Q \times \Sigma \times Q$일 때 모든 상태의 열이 달림이므로 처음과 끝을 정하지 않고 세면 정확히 그만큼 있습니다.
:::
