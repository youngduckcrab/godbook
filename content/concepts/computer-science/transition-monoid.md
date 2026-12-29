---
title: 전이 모노이드
title_en: Transition Monoid
aliases: [오토마톤의 전이 모노이드, 단어가 정하는 상태의 변환, 정규언어와 유한 모노이드, transition monoid of an automaton, state transformation]
kind: theorem
field: computer-science
msc: ["68Q70", "68Q45", "20M35"]
level: undergrad
summary: 오토마톤에서 단어 하나는 상태마다 그 단어를 읽은 뒤의 상태를 대응시키는 함수를 정한다. 이 함수들은 이어 붙이기에 맞춘 곱셈으로 유한 모노이드를 이루고, 이 모노이드가 오토마톤의 언어를 알아본다. 따라서 언어가 정규언어인 것은 정확히 어떤 유한 모노이드가 그 언어를 알아볼 때이다.
requires: [recognition-by-a-finite-monoid, monoid, free-monoid, binary-operation, function-composition, inverse-function, deterministic-finite-automaton, formal-language, number-of-functions, subset-of-finite-set, examples-of-finite-automata, string-of-symbols]
proof: full
sources:
  - ref: bojanczyk-languages-finite-semigroups
    loc: "1.1절, p.5, Example 1.2 의 (3); pp.8–9, Theorem 1.6의 (1)에서 (2); p.10, Exercise 9"
    checked: original
    note: "출처는 비결정적 오토마톤에서 시작해 단어마다 상태 사이의 이항관계를 대응시킨다. 이 항목은 결정적 오토마톤에서 시작하므로 관계가 함수이다. (3)과 (4)는 각주 4 와 Exercise 9 가 말하는 늘어남을 다룬다. (4)의 오토마톤은 글자가 nⁿ 개이고, 그 전이 모노이드는 Example 1.2 의 (3)에 나오는 Q 에서 Q 로의 함수 전체의 모노이드이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 작은 언어에서 구문 모노이드와 단어의 개수를 셈해 맞추고 곱과 합성의 순서를 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
오토마톤과 $\hat{\delta}$는 [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 것이고, 모노이드와 모노이드 준동형은 [[monoid|모노이드]]의 것이며, 언어를 알아본다는 말은 [[recognition-by-a-finite-monoid|유한 모노이드로 언어 알아보기]]의 것이다. $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$가 상태가 $n$개인 결정적 유한 오토마톤이라 하자. 단어 $w \in \Sigma^*$마다 함수 $\delta_w : Q \to Q$를
$$
\delta_w(q) = \hat{\delta}(q, w) \qquad (q \in Q)
$$
로 정하고
$$
T(\mathcal{A}) = \{\delta_w : w \in \Sigma^*\}
$$
로 둔다.

1. (단어와 합성) $\delta_\varepsilon$은 $Q$ 위의 [[inverse-function|항등함수]] $i_Q$이고, 모든 $u, v \in \Sigma^*$에서 $\delta_{uv} = \delta_v \circ \delta_u$이다.
2. (전이 모노이드) $f, g \in T(\mathcal{A})$에 $f \cdot g = g \circ f$를 대응시키는 것은 $T(\mathcal{A})$ 위의 이항연산이고, 이 연산으로 $T(\mathcal{A})$는 항등원이 $i_Q$인 모노이드이다. 이것을 $\mathcal{A}$의 **전이 모노이드**(transition monoid)라 한다. $w$에 $\delta_w$를 대응시키는 함수 $\Sigma^* \to T(\mathcal{A})$는 전사인 모노이드 준동형이고 $L(\mathcal{A})$를 알아본다. 특히 모든 $u, v \in \Sigma^*$에서 $\delta_u \cdot \delta_v = \delta_{uv}$이다.
3. (유한 모노이드로 하는 판정) $T(\mathcal{A})$는 유한집합이고 $|T(\mathcal{A})| \le n^n$이다. 따라서 언어 $L \subseteq \Sigma^*$가 정규언어인 것은 정확히 $L$을 알아보는 유한 모노이드가 있을 때이다.
4. (한계에 이르는 예) 자연수 $n$마다, 상태가 $n$개이고 $|T(\mathcal{A})| = n^n$인 결정적 유한 오토마톤 $\mathcal{A}$가 있다.
:::

:::english
Automata and $\hat{\delta}$ are as in "deterministic finite automaton", monoids and monoid homomorphisms are as in "monoid", and recognizing a language is as in "recognizing a language by a finite monoid". Let $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$ be a deterministic finite automaton with $n$ states. For each word $w \in \Sigma^*$ define a function $\delta_w : Q \to Q$ by
$$
\delta_w(q) = \hat{\delta}(q, w) \qquad (q \in Q)
$$
and put
$$
T(\mathcal{A}) = \{\delta_w : w \in \Sigma^*\}.
$$

1. (Words and composition) $\delta_\varepsilon$ is the identity function $i_Q$ on $Q$, and $\delta_{uv} = \delta_v \circ \delta_u$ for all $u, v \in \Sigma^*$.
2. (The transition monoid) Sending $f, g \in T(\mathcal{A})$ to $f \cdot g = g \circ f$ is a binary operation on $T(\mathcal{A})$, and with it $T(\mathcal{A})$ is a monoid with identity $i_Q$. It is called the **transition monoid** of $\mathcal{A}$. The function $\Sigma^* \to T(\mathcal{A})$ sending $w$ to $\delta_w$ is a surjective monoid homomorphism and recognizes $L(\mathcal{A})$. In particular $\delta_u \cdot \delta_v = \delta_{uv}$ for all $u, v \in \Sigma^*$.
3. (Criterion by finite monoids) $T(\mathcal{A})$ is a finite set and $|T(\mathcal{A})| \le n^n$. Hence a language $L \subseteq \Sigma^*$ is regular exactly when some finite monoid recognizes $L$.
4. (An example attaining the bound) For every natural number $n$ there is a deterministic finite automaton $\mathcal{A}$ with $n$ states and $|T(\mathcal{A})| = n^n$.
:::

## 직관

오토마톤이 단어의 가운데 조각만 읽는다고 합시다. 조각을 읽기 시작할 때의 상태를 모르면 끝난 뒤의 상태도 모릅니다. 그러나 "처음에 $0$이었으면 끝에 $2$, 처음에 $1$이었으면 끝에 $0$, ..."처럼 모든 경우를 적은 표는 만들 수 있습니다. 이 표가 $\delta_w$입니다. 이웃한 두 조각의 표를 차례로 따라가면 이은 조각의 표가 됩니다. 앞 항목의 쪽지로 이 표를 쓰는 것입니다. 상태가 유한 개이면 표도 유한 가지뿐입니다.

곱하는 순서를 조심해야 합니다. 단어는 왼쪽부터 읽으므로 $uv$를 읽을 때 $\delta_u$가 먼저 일어납니다. 합성 기호는 오른쪽 함수를 먼저 쓰므로 $\delta_{uv} = \delta_v \circ \delta_u$로 순서가 바뀌어 보입니다. 그래서 $T(\mathcal{A})$의 곱셈을 합성의 순서를 바꾼 $f \cdot g = g \circ f$로 정했습니다. 그러면 단어의 순서와 곱의 순서가 같아집니다.

## 증명

:::idea
$\hat{\delta}(q, uv) = \hat{\delta}(\hat{\delta}(q, u), v)$를 함수의 말로 옮긴다.
:::

:::hint
$w \in L(\mathcal{A})$인지는 함수 $\delta_w$의 $q_0$에서의 값만 보면 압니다.
:::

:::hint
(4)에서는 글자의 수에 제한이 없습니다. $Q$에서 $Q$로의 함수 하나하나를 글자로 삼아 봅시다.
:::

:::proof
**(1)** $\delta_\varepsilon(q) = \hat{\delta}(q, \varepsilon) = q$이다. 결정적 유한 오토마톤의 (1)에 의해 $\delta_{uv}(q) = \hat{\delta}(\hat{\delta}(q, u), v) = \delta_v(\delta_u(q))$이다.

**(2)** $f = \delta_u$, $g = \delta_v$이면 (1)에 의해 $g \circ f = \delta_{uv} \in T(\mathcal{A})$이므로 이항연산이고, $\delta_u \cdot \delta_v = \delta_{uv}$이다. [[function-composition|합성]]의 결합법칙에 의해
$$
\begin{aligned}
(f \cdot g) \cdot k &= k \circ (g \circ f) \\
&= (k \circ g) \circ f = f \cdot (g \cdot k)
\end{aligned}
$$
이다. $i_Q = \delta_\varepsilon \in T(\mathcal{A})$이고 $f \cdot i_Q = i_Q \circ f = f$, $i_Q \cdot f = f \circ i_Q = f$이다. 따라서 $T(\mathcal{A})$는 모노이드이다. $w$에 $\delta_w$를 대응시키는 함수는 $\delta_{uv} = \delta_u \cdot \delta_v$, $\delta_\varepsilon = i_Q$이므로 준동형이고, $T(\mathcal{A})$의 정의에 의해 전사이다. $P = \{f \in T(\mathcal{A}) : f(q_0) \in F\}$로 두면 $w \in L(\mathcal{A})$인 것은 정확히 $\delta_w(q_0) \in F$, 곧 $\delta_w \in P$일 때이다.

**(3)** [[number-of-functions|함수의 개수]]의 (3)에 의해 $Q$에서 $Q$로의 함수는 $n^n$개이고, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 그 부분집합 $T(\mathcal{A})$는 원소가 $n^n$개 이하인 유한집합이다. $L$이 정규언어이면 $L = L(\mathcal{A})$인 $\mathcal{A}$를 잡아 (2)에 의해 유한 모노이드 $T(\mathcal{A})$가 $L$을 알아본다. 거꾸로는 유한 모노이드로 언어 알아보기의 (2)이다.

**(4)** $Q = \{1, \dots, n\}$이라 하고 $\Sigma$를 $Q$에서 $Q$로의 함수 전체의 집합이라 하자. $\Sigma$는 유한집합이므로 알파벳이다. $\delta(q, f) = f(q)$로 두고 처음 상태는 $1$, 끝 상태의 집합은 $\{1\}$로 한다. 글자 $f$ 하나로 된 단어에서 $\delta_f = f$이므로 $T(\mathcal{A})$는 $Q$에서 $Q$로의 함수를 모두 원소로 갖는다. (3)에 의해 $|T(\mathcal{A})| = n^n$이다.
:::

## 예시와 반례

:::example[상태가 둘이고 전이 모노이드의 원소가 넷인 오토마톤]
글자가 둘뿐이어도 $n = 2$에서는 한계 $2^2 = 4$에 이릅니다. 상태가 $0$, $1$이고 $a$는 두 상태를 맞바꾸며 $b$는 둘 다 $0$으로 보낸다고 합시다. 함수를 $0$과 $1$에서의 값의 차례로 적으면 다음과 같습니다.

| 단어 | $0$에서의 값 | $1$에서의 값 |
|---|---|---|
| $\varepsilon$ | $0$ | $1$ |
| $a$ | $1$ | $0$ |
| $b$ | $0$ | $0$ |
| $ba$ | $1$ | $1$ |

$\{0, 1\}$에서 자신으로의 함수는 이 넷뿐입니다. $ab$를 읽으면 $\delta_b(\delta_a(q)) = 0$이므로 $\delta_{ab} = \delta_b$이고, $\delta_{ba}$와 다릅니다. 전이 모노이드는 교환법칙을 만족하지 않을 수 있습니다.
:::

:::example[bb 를 품지 않는 단어]
[[examples-of-finite-automata|유한 오토마톤의 예]]의 (4)의 오토마톤에서 상태 $0, 1, 2$에서의 값을 차례로 적으면, 서로 다른 함수는 여섯 가지입니다.

| 단어 | 값 | 단어 | 값 |
|---|---|---|---|
| $\varepsilon$ | $0, 1, 2$ | $ab$ | $1, 1, 2$ |
| $a$ | $0, 0, 2$ | $ba$ | $0, 2, 2$ |
| $b$ | $1, 2, 2$ | $bb$ | $2, 2, 2$ |

$aa$는 $a$와, $aba$는 $a$와, $bab$는 $b$와 같은 함수를 줍니다. $\delta_{bb}$는 무엇과 곱해도 $\delta_{bb}$입니다. 한계 $3^3 = 27$보다 훨씬 적습니다.
:::

:::counterexample[합성의 순서를 바꾸지 않으면]
$T(\mathcal{A})$의 곱을 보통의 합성 $f \circ g$로 정하면 $w$에 $\delta_w$를 대응시키는 함수는 준동형이 아닐 수 있습니다. 첫 예시에서 $\delta_a \circ \delta_b$는 $b$를 먼저 읽은 $\delta_{ba}$이고, $\delta_{ab}$와 다릅니다.
:::

## 확인 질문

:::check[글자가 하나뿐인 오토마톤의 전이 모노이드는 교환법칙을 만족할까요?]
만족합니다. $\Sigma = \{a\}$이면 모든 단어가 $a^k$ 꼴이고 $\delta_{a^k} \cdot \delta_{a^l} = \delta_{a^{k+l}} = \delta_{a^l} \cdot \delta_{a^k}$입니다.
:::

:::check[끝 상태의 집합을 바꾸면 전이 모노이드가 바뀔까요?]
바뀌지 않습니다. $\delta_w$를 정하는 데 $q_0$과 $F$는 쓰이지 않습니다. 바뀌는 것은 모노이드의 원소 가운데 어느 것에 "예"라고 답하는지, 곧 부분집합 $P$입니다.
:::
