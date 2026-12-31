---
title: 대화형 증명과 그래프의 비동형
title_en: Interactive Proofs and Graph Non-Isomorphism
aliases: [대화형 증명, 증명자와 검증자, 완전성과 건전성, 그래프 비동형의 대화형 증명, interactive proof, prover, verifier, completeness, soundness, graph non-isomorphism protocol]
kind: definition
field: computer-science
msc: ["68Q10", "94A60"]
level: undergrad
summary: 동전을 던지는 검증자가 무엇이든 할 수 있는 증명자와 말을 주고받은 뒤 주장을 받아들일지 정하는 것을 대화형 증명이라 한다. 맞는 주장이 받아들여질 확률과 틀린 주장이 받아들여질 확률의 한계를 정하고, 되풀이하면 뒤의 것이 거듭제곱으로 작아짐을 증명한다. 두 그래프가 동형이 아니라는 것을 믿게 하는 대화가 그 예이다.
requires: [symmetric-encryption-scheme, one-time-pad, uniform-distribution, independent-random-variables, random-variable-and-its-distribution, graph, graph-isomorphism, symmetric-group, function-composition, finite-set, mathematical-induction]
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "18.2절 The Graph Non-Isomorphism Protocol, p. 120–122, Theorem 72, p. 121–122; 18.3절, Definition 74, p. 124"
    checked: original
    note: "그래프 비동형의 규약과 두 확률이 출처에 있다. 출처의 정의는 완전성 1, 건전성 1/2 인 경우이고 증명자가 증거를 받아 빨리 계산하는 것까지 넣는다. 이 항목은 두 확률을 문자로 두고 증명자의 계산은 묻지 않는다. 출처는 이 규약에서 검증자가 배우는 것이 없다고 말로 설명하고 증명은 하지 않는다고 적으며, 이 항목은 그 성질을 주장하지 않는다. 규약을 k 번 되풀이해 속을 확률을 2^{-k} 으로 줄인다는 말이 p. 122 와 p. 124 에 있고, (2)와 '스무 번 되풀이하기'가 이것이다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "lec_14_zero_knowledge.md:96–110, 124–161, 172–179, #proofsystemdef"
    checked: original
    note: "출처는 두 확률을 0.9 와 0.1 로 잡고 검증자가 다항 시간에 계산할 것을 요구한다. 이 항목은 검증자의 규칙이 유한한 표로 주어진다고만 하고 걸리는 시간은 정의에 넣지 않는다. 증명을 보여 주기만 하는 경우를 이차잉여의 제곱근으로 설명하는 곳은 (3)과, 이차잉여가 아님을 보이는 규약(139–161줄)은 (4)와 같은 생각이다. 그 규약에서도 검증자는 동전으로 고른 것을 섞어 보내고, 증명자가 동전을 맞히는지 본다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
무작위 원소와 "균등하다"는 [[symmetric-encryption-scheme|대칭 암호 체계]]의 것이고, 확률공간의 표본공간은 모두 유한집합이다. 그래프와 동형은 [[graph|그래프]], [[graph-isomorphism|그래프의 동형]]의 것이다.

**대화.** $I$가 집합, $r$이 자연수, $A$와 $B$가 공집합이 아닌 유한집합이라 하자. $I$의 원소를 **입력**이라 한다. **검증자**(verifier) $\mathcal{V}$는 확률공간 $\Omega$와 함수
$$
\begin{aligned}
V_i &: I \times \Omega \times B^{i-1} \to A \\
&\qquad (1 \le i \le r), \\
V_{\mathrm{acc}} &: I \times \Omega \times B^r \to \{0, 1\}
\end{aligned}
$$
로 이루어진다. **전략**이란 함수 $P_i : A^i \to B$($1 \le i \le r$)의 묶음이다. 입력 $x$에서 검증자와 전략의 대화는 $\Omega$에서 $\omega$를 뽑고 $i = 1, \dots, r$에서 차례로
$$
\begin{aligned}
a_i &= V_i(x, \omega, b_1, \dots, b_{i-1}), \\
b_i &= P_i(a_1, \dots, a_i)
\end{aligned}
$$
로 정하는 것이고, $V_{\mathrm{acc}}(x, \omega, b_1, \dots, b_r) = 1$이면 검증자가 **받아들인다**고 한다. 전략을 고르는 쪽을 **증명자**(prover)라 한다. 증명자는 $\omega$를 보지 못하고 $a_i$만 본다. 증명자가 $\omega$와 독립인 동전으로 전략을 뽑는 것을 **무작위 전략**이라 한다.

**대화형 증명.** $L \subseteq I$이고 $0 \le s \le c \le 1$이라 하자. 다음 두 조건을 만족하는 $\mathcal{V}$를 완전성이 $c$이고 건전성이 $s$인 $L$의 **대화형 증명**(interactive proof)이라 한다.

- (**완전성**, completeness) $x \in L$이면 받아들일 확률이 $c$ 이상인 무작위 전략이 있다.
- (**건전성**, soundness) $x \in I - L$이면 모든 무작위 전략에서 받아들일 확률이 $s$ 이하이다.

다음이 성립한다.

1. (동전은 돕지 않는다) 입력 $x$에서 무작위 전략이 받아들여질 확률은, 동전을 쓰지 않는 어떤 전략이 받아들여질 확률 이하이다. 따라서 건전성은 동전을 쓰지 않는 전략에서만 확인하면 된다.
2. (차례로 되풀이하기) $t$가 자연수이고 $\mathcal{V}$가 완전성이 $c$, 건전성이 $s$인 $L$의 대화형 증명이라 하자. 서로 독립인 새 동전으로 대화를 $t$번 차례로 하고, $t$번 모두 받아들일 때만 받아들이는 검증자는 완전성이 $c^t$, 건전성이 $s^t$인 $L$의 대화형 증명이다.
3. (보여 주기만 하는 증명) $Q \subseteq I \times B$이고 $L$이 $(x, b) \in Q$인 $b \in B$가 있는 $x$ 전체의 집합이면, 동전 없이 $b$ 하나를 받아 $(x, b) \in Q$일 때만 받아들이는 검증자는 완전성이 $1$, 건전성이 $0$인 $L$의 대화형 증명이다.
4. (그래프의 비동형) $X$가 공집합이 아닌 유한집합이고 $S_X$가 [[symmetric-group|대칭군]]이라 하자. 꼭짓점 집합이 $X$인 그래프 $G = (X, E)$와 $\pi \in S_X$에 대하여 $\pi(G) = (X, \{\pi(e) : e \in E\})$로 쓴다. 입력은 꼭짓점 집합이 $X$인 그래프의 쌍 $(G_0, G_1)$이다. 검증자는 $\{0, 1\} \times S_X$에서 균등한 $(\beta, \pi)$를 뽑아 $H = \pi(G_\beta)$를 보내고, 답 $b \in \{0, 1\}$을 받아 $b = \beta$일 때만 받아들인다.
   - (i) $G_0$과 $G_1$이 동형이 아니면, 받아들일 확률이 $1$인 전략이 있다.
   - (ii) $G_0$과 $G_1$이 동형이면 $H$와 $\beta$는 독립이고, 모든 무작위 전략에서 받아들일 확률은 정확히 $\frac{1}{2}$이다.

   따라서 이것은 동형이 아닌 쌍 전체의 집합의, 완전성이 $1$이고 건전성이 $\frac{1}{2}$인 대화형 증명이다.
:::

:::english
All sample spaces are finite.

**Interaction.** Let $I$ be a set, $r$ a natural number and $A$, $B$ nonempty finite sets. Elements of $I$ are called **inputs**. A **verifier** $\mathcal{V}$ consists of a probability space $\Omega$ and functions $V_i : I \times \Omega \times B^{i-1} \to A$ ($1 \le i \le r$) and $V_{\mathrm{acc}} : I \times \Omega \times B^r \to \{0, 1\}$. A **strategy** is a family of functions $P_i : A^i \to B$ ($1 \le i \le r$). On input $x$, the interaction draws $\omega$ from $\Omega$ and puts, for $i = 1, \dots, r$ in turn, $a_i = V_i(x, \omega, b_1, \dots, b_{i-1})$ and $b_i = P_i(a_1, \dots, a_i)$; the verifier **accepts** if $V_{\mathrm{acc}}(x, \omega, b_1, \dots, b_r) = 1$. The party choosing the strategy is the **prover**, who sees the $a_i$ but not $\omega$. A **randomized strategy** draws a strategy with coins independent of $\omega$.

**Interactive proofs.** Let $L \subseteq I$ and $0 \le s \le c \le 1$. The verifier $\mathcal{V}$ is an **interactive proof** for $L$ with completeness $c$ and soundness $s$ if

- (**completeness**) for $x \in L$ some randomized strategy is accepted with probability at least $c$;
- (**soundness**) for $x \in I - L$ every randomized strategy is accepted with probability at most $s$.

The following hold.

1. (Coins do not help) On an input $x$, the probability that a randomized strategy is accepted is at most that of some strategy without coins. Hence soundness need only be checked for strategies without coins.
2. (Sequential repetition) Let $t$ be a natural number and $\mathcal{V}$ an interactive proof for $L$ with completeness $c$ and soundness $s$. The verifier that carries out the interaction $t$ times in sequence with fresh, mutually independent coins and accepts only if all $t$ interactions accept is an interactive proof for $L$ with completeness $c^t$ and soundness $s^t$.
3. (Proofs that are merely shown) If $Q \subseteq I \times B$ and $L$ is the set of $x$ for which some $b \in B$ has $(x, b) \in Q$, then the verifier that uses no coins, receives one $b$ and accepts only if $(x, b) \in Q$ is an interactive proof for $L$ with completeness $1$ and soundness $0$.
4. (Graph non-isomorphism) Let $X$ be a nonempty finite set and $S_X$ its symmetric group. For a graph $G = (X, E)$ with vertex set $X$ and $\pi \in S_X$ write $\pi(G) = (X, \{\pi(e) : e \in E\})$. Inputs are pairs $(G_0, G_1)$ of graphs with vertex set $X$. The verifier draws $(\beta, \pi)$ uniform on $\{0, 1\} \times S_X$, sends $H = \pi(G_\beta)$, receives an answer $b \in \{0, 1\}$ and accepts only if $b = \beta$.
   - (i) If $G_0$ and $G_1$ are not isomorphic, some strategy is accepted with probability $1$.
   - (ii) If $G_0$ and $G_1$ are isomorphic, then $H$ and $\beta$ are independent and every randomized strategy is accepted with probability exactly $\frac{1}{2}$.

   Hence this is an interactive proof with completeness $1$ and soundness $\frac{1}{2}$ for the set of non-isomorphic pairs.
:::

## 직관

색을 구별하지 못하는 친구에게 두 공의 색이 다르다는 것을 믿게 하고 싶습니다. 친구는 두 공을 등 뒤로 가져가 바꾸거나 그대로 둔 뒤 다시 보여 주고 "바꾸었니?" 하고 묻습니다. 색이 정말 다르면 우리는 늘 맞힙니다. 색이 같다면 찍을 수밖에 없으므로 절반은 틀립니다. 스무 번을 내리 맞히면 친구는 두 공이 다르다고 믿을 만합니다. 친구가 스스로 색을 보게 된 것은 아닙니다.

(4)는 이 놀이를 그래프로 옮긴 것입니다. 꼭짓점의 이름을 뒤섞는 것이 공을 등 뒤로 가져가는 일입니다. 두 그래프가 동형이면 뒤섞은 뒤에는 어느 쪽에서 왔는지 알 길이 없습니다. 두 그래프가 동형이라는 것은 동형사상 하나를 보여 주면 되지만, 동형이 아니라는 것을 짧게 보여 주는 방법은 떠올리기 어렵습니다. 대화와 동전이 그 일을 해냅니다.

증명자의 계산에는 한계를 두지 않습니다. 틀린 주장은 아무리 센 증명자도 밀어붙일 수 없어야 하기 때문입니다. 그 대신 (4)의 (i)의 증명자는 $H$가 어느 그래프와 동형인지 알아내야 하고, 이 항목은 그것을 빨리 하는 방법을 말하지 않습니다. 검증자가 하는 일은 치환 하나를 뽑아 그래프를 옮기고 답을 견주는 것뿐입니다.

## 성질의 증명

:::proof
"고정하기"는 [[symmetric-encryption-scheme|대칭 암호 체계]]의 (1)이다.

**(1)** 증명자의 동전 $\rho$를 고정하면 동전을 쓰지 않는 전략이다. $\rho$와 $\omega$가 독립이므로 고정하기의 (i)에 의해 받아들일 확률은 그 전략들의 확률의 평균이고, 평균은 가장 큰 것 이하이다.

**(2)** $x \in L$이면 확률이 $c$ 이상인 무작위 전략을 매번 새 동전으로 쓴다. $t$번의 결과가 서로 독립이므로 모두 받아들일 확률은 $c^t$ 이상이다.

$x \in I - L$이라 하자. (1)에 의해 동전을 쓰지 않는 전략만 보면 된다. $t$에 대한 [[mathematical-induction|수학적 귀납법]]을 쓴다. $t = 1$이면 가정이다. $t \ge 2$라 하고 처음 $t - 1$번의 검증자의 동전 $\omega_1, \dots, \omega_{t-1}$을 고정하자. 그러면 처음 $t - 1$번에 오간 말이 모두 정해지므로, 마지막 번에 증명자가 하는 일은 $\mathcal{V}$에 대한 하나의 전략이다. $\omega_t$는 앞의 동전과 독립이므로 고정한 값마다 마지막 번에 받아들일 확률은 $s$ 이하이다. 처음 $t - 1$번이 모두 받아들여지는 값에 대해서만 고정하기의 (i)으로 평균하면, 모두 받아들일 확률은 처음 $t - 1$번이 모두 받아들여질 확률의 $s$배 이하이고, 귀납 가정에 의해 $s \cdot s^{t-1} = s^t$ 이하이다.

**(3)** $x \in L$이면 $(x, b) \in Q$인 $b$를 보내는 전략이 있고, $x \notin L$이면 받아들여지는 $b$가 없다. 검증자가 먼저 보내는 말은 정해진 한 글자로 둔다.

**(4)** [[graph-isomorphism|그래프의 동형]]의 (5)에 의해 $\pi(G)$는 그래프이고 $\pi$는 $G$에서 $\pi(G)$로의 동형사상이다. 정의에서 $\sigma, \pi \in S_X$이면 $\pi(\sigma(G)) = (\pi \circ \sigma)(G)$이다.

(i) $H$는 $G_\beta$와 동형이다. $H$가 $G_0$과 $G_1$ 모두와 동형이면 그래프의 동형의 (3)에 의해 $G_0$과 $G_1$이 동형이므로, $H$와 동형인 것은 $G_\beta$ 하나이다. 그 번호를 답하는 전략은 언제나 받아들여진다.

(ii) $\varphi$가 $G_0$에서 $G_1$로의 동형사상이라 하자. $\varphi \in S_X$이고 그래프의 동형의 (5)의 하나뿐이라는 것에 의해 $\varphi(G_0) = G_1$이다. 따라서 $\pi(G_1) = (\pi \circ \varphi)(G_0)$이다. $\pi$가 $S_X$에서 균등하면 [[one-time-pad|일회용 암호표]]의 (1)에 의해 $\pi \circ \varphi$도 균등하므로 $\pi(G_0)$과 $\pi(G_1)$은 같은 분포를 갖는다. 고정하기의 (ii)를 $\beta$를 고정해 쓰면 $\beta$와 $H$는 독립이다. 동전을 쓰지 않는 전략은 함수 $b(H)$이고, $H$를 고정하면 $\beta = b(H)$일 확률은 $\frac{1}{2}$이다. 무작위 전략에서도 동전을 고정할 때마다 $\frac{1}{2}$이므로 평균도 $\frac{1}{2}$이다.
:::

## 예시와 반례

:::example[꼭짓점이 셋인 두 쌍]
$X = \{1, 2, 3\}$이라 합시다. $G_0$의 변이 $\{1, 2\}$ 하나이고 $G_1$의 변이 $\{2, 3\}$ 하나이면 두 그래프는 동형입니다. $H$는 변이 하나인 세 그래프 가운데 하나이고, $\beta$가 무엇이든 확률은 $\tfrac{1}{3}$씩입니다. $G_1$의 변을 $\{1, 2\}$, $\{2, 3\}$ 둘로 바꾸면 동형이 아니고, 증명자는 $H$의 변의 수만 세어 언제나 맞힙니다.
:::

:::example[스무 번 되풀이하기]
(4)의 대화를 $20$번 차례로 하면 (2)에 의해 완전성은 $1$이고 건전성은 $2^{-20}$, 곧 백만분의 일보다 작습니다. 처음의 완전성이 $1$보다 작은 증명에서는 모두 받아들일 때만 받아들이는 방법이 완전성도 $c^t$으로 떨어뜨립니다.
:::

:::counterexample[동전을 보여 주는 검증자]
(4)의 검증자가 $H$와 함께 $\pi$도 보내면 건전성이 무너집니다. $G_0 \ne G_1$이면 증명자는 $\pi(G_0) = H$인지 확인해 $\beta$를 언제나 알아내므로, 동형이면서 서로 다른 두 그래프에서도 확률 $1$로 받아들여집니다. 이 증명은 검증자가 동전을 감추는 데 기대고 있습니다.
:::

## 확인 질문

:::check[(4)에서 $G_0 = G_1$이면 증명자가 확률 $\tfrac{1}{2}$보다 잘할 수 있나요?]
할 수 없습니다. 두 그래프가 같으면 항등함수가 동형사상이므로 (ii)가 그대로 쓰입니다. $H$는 $\beta$에 관해 아무것도 말해 주지 않습니다.
:::

:::check[건전성이 $\tfrac{1}{2}$인 증명에서 검증자가 받아들였다면, 주장이 옳을 확률이 $\tfrac{1}{2}$ 이상이라고 할 수 있나요?]
할 수 없습니다. 건전성은 주장이 틀렸을 때 받아들일 확률의 한계이고, 확률은 검증자의 동전에 대한 것입니다. 주장이 옳을 확률이라는 말에는 주장이 어떤 분포에서 뽑혔는지가 필요한데, 정의는 그런 분포를 두지 않습니다.
:::
