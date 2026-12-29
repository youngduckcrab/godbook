---
title: 정규언어의 이어 붙이기와 별
title_en: Concatenation and Star of Regular Languages
aliases: [정규언어의 거듭제곱, 오토마톤 이어 붙이기, closure under concatenation, closure under Kleene star]
kind: theorem
field: computer-science
msc: ["68Q45"]
level: undergrad
summary: 두 유한 오토마톤을 나란히 놓고 첫째의 끝 상태에서 둘째의 처음 상태로 ε-이동을 내면 이어 붙이기의 오토마톤이 되고, 한 오토마톤의 끝 상태에서 자기 처음 상태로 ε-이동을 내면 L⁺ 의 오토마톤이 된다. 따라서 정규언어는 이어 붙이기와 별에 닫혀 있다.
requires: [epsilon-transitions, nondeterministic-finite-automaton, subset-construction, boolean-operations-on-regular-languages, finite-languages-are-regular, laws-of-language-operations, formal-language, well-ordering-principle, mathematical-induction]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "2절, p.6, Proposition 2, Exercise 7"
    checked: original
    note: "(1)의 구성은 Proposition 2 와 같다(출처는 처음 상태가 하나이고, 이 항목은 처음 상태의 집합을 쓴다). 출처는 구성한 오토마톤이 이어 붙이기를 알아본다고만 적고, 이 항목은 달림을 자르는 곳을 정해 증명한다. 별은 출처의 연습문제(Exercise 7)이다. 확인 질문 '정규언어의 거듭제곱이 모두 정규언어라는 것과 합집합에 닫혀 있다는 것만으로 별이 정규언어라고 할 수 있을까요?'도 Exercise 7 에서 묻는 것이다."
  - ref: coq-reglang
    loc: "nfa.v:215 (enfa_conc), 257 (enfa_concP), 267 (enfa_star), 323 (enfa_starP)"
    checked: original
    note: "형식화의 이어 붙이기는 (1)과 같은 구성이다. 별은 처음이자 끝인 상태 하나를 새로 더해 바로 만들고, 이 항목은 상태를 더하지 않고 L⁺ 를 만든 뒤 빈 단어를 합집합으로 더한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음. 보완: 정규표현식 재귀의 정의역, 별의 예의 화살표 방향, 아덴의 급수 조건"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
ε-이동이 있는 유한 오토마톤 $(Q, \Sigma, E, D, I, F)$와 그 언어는 [[epsilon-transitions|ε-이동의 제거]]의 것이고, 비결정적 유한 오토마톤은 [[nondeterministic-finite-automaton|비결정적 유한 오토마톤]]의 것이다. $LM$, $L^n$, $L^{\star}$, $L^{+}$는 [[formal-language|언어와 언어의 연산]]의 것이다. $\Sigma$가 알파벳이고 $\mathcal{N}_1 = (Q_1, \Sigma, E_1, I_1, F_1)$과 $\mathcal{N}_2 = (Q_2, \Sigma, E_2, I_2, F_2)$가 비결정적 유한 오토마톤이라 하자.

1. (이어 붙이기) $Q_1 \cap Q_2 = \emptyset$이면 ε-이동이 있는 유한 오토마톤
   $$
   \begin{aligned}
   (&Q_1 \cup Q_2,\ \Sigma,\ E_1 \cup E_2, \\
   &F_1 \times I_2,\ I_1,\ F_2)
   \end{aligned}
   $$
   의 언어는 $L(\mathcal{N}_1)L(\mathcal{N}_2)$이다.
2. (한 번 이상 되풀이하기) ε-이동이 있는 유한 오토마톤
   $$
   (Q_1,\ \Sigma,\ E_1,\ F_1 \times I_1,\ I_1,\ F_1)
   $$
   의 언어는 $L(\mathcal{N}_1)^{+}$이다.
3. (닫힘) $\Sigma$ 위의 정규언어 $L$, $M$에 대하여 $LM$, $L^n$($n \ge 0$), $L^{+}$, $L^{\star}$는 정규언어이다.
:::

:::english
Finite automata with epsilon transitions $(Q, \Sigma, E, D, I, F)$ and their languages are as in "eliminating epsilon transitions", and nondeterministic finite automata are as in their entry. $LM$, $L^n$, $L^{\star}$ and $L^{+}$ are as in "languages and operations on languages". Let $\Sigma$ be an alphabet and let $\mathcal{N}_1 = (Q_1, \Sigma, E_1, I_1, F_1)$ and $\mathcal{N}_2 = (Q_2, \Sigma, E_2, I_2, F_2)$ be nondeterministic finite automata.

1. (Concatenation) If $Q_1 \cap Q_2 = \emptyset$, the language of the finite automaton with epsilon transitions
   $$
   \begin{aligned}
   (&Q_1 \cup Q_2,\ \Sigma,\ E_1 \cup E_2, \\
   &F_1 \times I_2,\ I_1,\ F_2)
   \end{aligned}
   $$
   is $L(\mathcal{N}_1)L(\mathcal{N}_2)$.
2. (Repeating one or more times) The language of the finite automaton with epsilon transitions
   $$
   (Q_1,\ \Sigma,\ E_1,\ F_1 \times I_1,\ I_1,\ F_1)
   $$
   is $L(\mathcal{N}_1)^{+}$.
3. (Closure) If $L$ and $M$ are regular languages over $\Sigma$, then $LM$, $L^n$ ($n \ge 0$), $L^{+}$ and $L^{\star}$ are regular languages.
:::

## 직관

$LM$의 단어를 읽을 때 어려운 점은 $L$의 조각이 어디에서 끝나는지 모른다는 것입니다. 결정적 오토마톤은 $L$의 끝 상태에 왔을 때 둘째 기계로 넘어갈지, 아직 $L$의 조각을 더 읽을지 정하지 못합니다. ε-이동이 있으면 이 망설임이 사라집니다. 끝 상태마다 둘째 기계의 처음 상태로 가는 문을 달아 두고, 넘어가도 되고 넘어가지 않아도 되게 합니다. 맞는 곳에서 넘어가는 달림이 하나라도 있으면 받아들입니다.

별도 같은 생각입니다. 한 조각을 다 읽고 끝 상태에 왔을 때, 자기 자신의 처음 상태로 돌아가는 문을 지나면 다음 조각을 읽을 수 있습니다. 문을 지난 횟수에 $1$을 더하면 조각의 수입니다. 이렇게 하면 조각이 하나 이상인 $L^{+}$가 되고, 조각이 하나도 없는 $\varepsilon$은 따로 더합니다.

$L = \{a\}^{\star}$, $M = \{b\}^{\star}$를 받아들이는 상태 하나짜리 오토마톤 둘을 이으면, ε-이동의 제거의 직관에서 본 상태 $0, 1$의 오토마톤이 됩니다.

## 증명

:::idea
ε-이동은 모두 "한 조각을 끝내고 다음 조각을 시작한다"는 이동이다. 달림을 ε-이동에서 자르면 조각마다 ε-이동이 없는 달림, 곧 원래 오토마톤의 달림이 된다.
:::

:::hint
(1)에서 처음 상태는 $Q_1$에 있고 끝 상태는 $Q_2$에 있습니다. $Q_2$에 처음 들어가는 걸음은 어떤 걸음일까요?
:::

:::hint
(2)에서는 달림에 있는 ε-이동의 수에 대한 귀납법을 씁니다. 첫 ε-이동에서 잘라 봅시다.
:::

:::proof
$L_1 = L(\mathcal{N}_1)$, $L_2 = L(\mathcal{N}_2)$라 하자. ε-이동을 쓰지 않는 달림에서는 걸음마다 읽는 단어가 글자 하나이므로, 이것은 전이만으로 된 비결정적 유한 오토마톤의 달림과 같은 것이다. 달림을 잇고 자를 때 읽는 단어가 이어지고 나뉘는 것은 [[formal-language|언어와 언어의 연산]]의 (5)(i)이다.

**(1)** $w = uv$이고 $u \in L_1$, $v \in L_2$이면 $\mathcal{N}_1$에서 $u$를 읽는 $I_1$의 상태에서 $f \in F_1$로의 달림과 $\mathcal{N}_2$에서 $v$를 읽는 $i \in I_2$에서 $F_2$의 상태로의 달림이 있다. $(f, i) \in F_1 \times I_2$이므로 둘을 ε-이동 하나로 이으면 $u \varepsilon v = w$를 읽는 달림이다.

거꾸로 $r_0, \dots, r_m$과 $c_1, \dots, c_m$이 $w$를 읽는 달림이고 $r_0 \in I_1$, $r_m \in F_2$라 하자. $r_m \in Q_2$이므로 $r_j \in Q_2$인 $j$가 있고, 그 가운데 가장 작은 것을 $j$라 하자([[well-ordering-principle|정렬 원리]]). $r_0 \in Q_1$이고 $Q_1 \cap Q_2 = \emptyset$이므로 $j \ge 1$이고 $r_0, \dots, r_{j-1} \in Q_1$이다. $E_1$의 전이는 $Q_1$ 안에서, $E_2$의 전이는 $Q_2$ 안에서 움직이므로 $r_{j-1}$에서 $r_j$로의 걸음은 ε-이동이다. 따라서 $r_{j-1} \in F_1$, $r_j \in I_2$, $c_j = \varepsilon$이다. ε-이동은 $F_1 \subseteq Q_1$에서 $I_2 \subseteq Q_2$로만 가므로 처음 $j - 1$걸음은 $E_1$의 전이이고, $Q_2$에서 시작하는 걸음은 $E_2$의 전이뿐이므로 뒤의 상태도 모두 $Q_2$에 있고 뒤의 걸음은 $E_2$의 전이이다. $u = c_1 \cdots c_{j-1}$, $v = c_{j+1} \cdots c_m$이라 하면 $u \in L_1$, $v \in L_2$이고 $w = u\varepsilon v = uv$이다.

**(2)** 이 오토마톤을 $\mathcal{M}$이라 하자. 먼저 $n \ge 1$이면 $L_1^n \subseteq L(\mathcal{M})$임을 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $n = 1$이면 $\mathcal{N}_1$의 달림이 $\mathcal{M}$의 달림이다. $n$에서 성립하고 $w = uv$, $u \in L_1^n$, $v \in L_1$이면, $u$를 읽는 $I_1$의 상태에서 $f \in F_1$로의 달림과 $v$를 읽는 $i \in I_1$에서 $F_1$의 상태로의 달림을 ε-이동 $(f, i)$로 이으면 된다.

거꾸로 $d \ge 0$이고 $I_1$의 상태에서 $F_1$의 상태로 가는 $\mathcal{M}$의 달림이 ε-이동을 정확히 $d$번 쓰면 읽는 단어가 $L_1^{d+1}$의 원소임을 $d$에 대한 귀납법으로 보인다. $d = 0$이면 $\mathcal{N}_1$의 달림이므로 읽는 단어는 $L_1$의 원소이다. $d$에서 성립하고 달림이 ε-이동을 $d + 1$번 쓴다고 하자. 첫 ε-이동이 $j$번째 걸음이면 $r_{j-1} \in F_1$, $r_j \in I_1$이다. 앞부분 $r_0, \dots, r_{j-1}$은 $\mathcal{N}_1$의 달림이므로 $c_1 \cdots c_{j-1} \in L_1$이고, 뒷부분 $r_j, \dots, r_m$은 ε-이동을 $d$번 쓰므로 $c_{j+1} \cdots c_m \in L_1^{d+1}$이다. [[laws-of-language-operations|언어 연산의 법칙]]의 (4)에 의해 읽는 단어는 $L_1L_1^{d+1} = L_1^{d+2}$의 원소이다. 따라서 $L(\mathcal{M}) \subseteq L_1^{+}$이다.

**(3)** [[subset-construction|부분집합 구성]]의 (3)에 의해 $L$과 $M$을 언어로 갖는 비결정적 유한 오토마톤이 있고, 비결정적 유한 오토마톤의 (3)에 의해 상태의 집합이 만나지 않게 잡을 수 있다. (1), (2)와 ε-이동의 제거의 (3)에 의해 $LM$과 $L^{+}$는 정규언어이다. $L^0 = \{\varepsilon\}$은 [[finite-languages-are-regular|유한 언어는 정규언어이다]]의 (1)에 의해 정규언어이므로, $n$에 대한 귀납법에 의해 $L^{n+1} = L^nL$도 정규언어이다. 언어와 언어의 연산의 (1)에 의해 $L^{\star} = \{\varepsilon\} \cup L^{+}$이므로 [[boolean-operations-on-regular-languages|정규언어의 여집합과 교집합]]의 (3)에 의해 $L^{\star}$도 정규언어이다.
:::

## 예시와 반례

:::example[ab 를 되풀이하는 단어]
$L = \{ab\}$를 받아들이는 비결정적 오토마톤으로 상태 $0, 1, 2$, 전이 $(0, a, 1)$, $(1, b, 2)$, $I = \{0\}$, $F = \{2\}$를 잡읍시다. (2)는 ε-이동 $(2, 0)$을 더합니다. $abab$를 읽는 달림은 $0, 1, 2, 0, 1, 2$이고 걸음마다 읽는 단어는 $a, b, \varepsilon, a, b$입니다. ε-이동을 한 번 썼으므로 조각은 둘입니다. ε-이동의 제거의 (2)로 없애면 $2$에서 $a$를 읽어 $1$로 가는 전이가 생기고, $q \rightsquigarrow 2$인 $q$는 $2$뿐이므로 끝 상태는 $\{2\}$ 그대로입니다.
:::

:::counterexample[처음 상태를 끝 상태로 만들기만 하면]
$L^{\star}$를 얻으려고 처음 상태를 끝 상태에 넣고 끝 상태에서 처음 상태로 ε-이동을 내면 틀릴 수 있습니다. $L = \{a\}^{\star}\{b\}$를 상태 $0, 1$, 전이 $(0, a, 0)$, $(0, b, 1)$, $I = \{0\}$, $F = \{1\}$로 받아들인다고 합시다. $0$을 끝 상태에 넣으면 $a$를 읽고 $0$에 있으므로 $a$를 받아들입니다. 그런데 $L^{\star}$의 단어는 $\varepsilon$이거나 $b$로 끝나므로 $a \notin L^{\star}$입니다. 처음 상태로 돌아오는 전이가 있으면 "아직 아무 조각도 시작하지 않았다"와 "조각을 읽는 중이다"를 구별하지 못합니다. 그래서 (2)는 $L^{+}$까지만 만들고 $\varepsilon$은 합집합으로 더합니다.
:::

:::counterexample[두 상태 집합이 만나면]
(1)에서 $Q_1 \cap Q_2 = \emptyset$이라는 조건을 빼면 안 됩니다. 두 오토마톤이 같은 상태 $0$, $1$을 쓰고 $E_1 = \{(0, a, 1)\}$, $E_2 = \{(0, b, 1)\}$, $I_1 = I_2 = \{0\}$, $F_1 = F_2 = \{1\}$이라 합시다. 이어 붙이기는 $\{ab\}$입니다. 그런데 상태와 전이를 그대로 합치고 ε-이동 $(1, 0)$을 더하면 $a$ 하나만 읽고 $1$에 있어도 끝 상태이므로 $a$를 받아들입니다.
:::

## 확인 질문

:::check[정규언어의 거듭제곱이 모두 정규언어라는 것과 합집합에 닫혀 있다는 것만으로 별이 정규언어라고 할 수 있을까요?]
할 수 없습니다. $L^{\star}$는 거듭제곱 $L^n$을 $n \ge 0$ 전체에 대해 합친 것이고, 정규언어가 닫혀 있는 것은 유한 개의 합집합입니다. 무한 개의 합집합은 정규언어가 아닐 수 있습니다. 그래서 (2)처럼 되풀이를 한 기계 안에 넣어야 합니다.
:::

:::check[(2)의 오토마톤에서 I₁ 과 F₁ 이 만나면 어떤 일이 생길까요?]
$i \in I_1 \cap F_1$이면 $\varepsilon \in L(\mathcal{N}_1)$이고, ε-이동 $(i, i)$가 생깁니다. $i$에서 제자리로 도는 문이므로 읽는 단어는 달라지지 않습니다. 이때 $\varepsilon \in L_1^{+}$이고 $L_1^{+} = L_1^{\star}$이므로 결과도 맞습니다.
:::
