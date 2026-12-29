---
title: 두 사람 협력 놀이와 전략
title_en: Two-Player Cooperative Games and Strategies
aliases: [nonlocal game, 비국소 게임, 두 사람 협력 놀이, 결정적 전략, 공유 난수 전략, 양자 전략, deterministic strategy, shared randomness, quantum strategy, XOR game]
kind: definition
field: quantum-theory
msc: ["81P45", "81P68"]
level: undergrad
summary: "서로 말을 주고받지 못하는 두 사람이 질문을 하나씩 받고 답하여 함께 이기거나 지는 놀이를 유한집합과 유한 확률로 정의한다. 결정적 전략, 공유 난수 전략, 양자 전략을 답의 확률표로 나타내고 성공 확률을 정한다. 공유 난수가 결정적 전략의 최대 성공 확률을 넘지 못함과, 두 답의 놀이에서 성공 확률을 ±1 관측량의 기댓값으로 쓰는 식을 증명한다."
requires: [quantum-register, rank-one-operators, quantum-state-vector, projective-measurement, observable-and-expectation, pauli-and-hadamard-operators, joint-register, vector-operator-correspondence, partial-measurement-of-a-joint-register, bell-basis, discrete-probability-space, sum-over-a-finite-set, maximum-of-finite-set, number-of-functions, image-of-finite-set, integers-modulo-n, unitary-map, complex-adjoint-map]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 4, 4.3 The CHSH game, Nonlocal games, pp.107–109; Limitations of classical strategies, pp.110–111; CHSH game strategy, pp.111–112"
    checked: original
    note: "pp.107–109 는 질문의 쌍의 확률과 이기는 규칙으로 놀이를 정하고, 질문을 받은 뒤에는 서로 연락할 수 없다고 한다. pp.110–111 은 CHSH 놀이에서 결정적 전략을 질문의 함수로 정하고, 확률적 전략은 결정적 전략을 무작위로 고르는 것이므로 평균이 최댓값을 넘지 않는다고 적는다. 이 항목의 (2)는 그 말을 모든 놀이에서 증명한 것이다. 출처는 양자 전략을 CHSH 놀이의 예로 보여 준다(pp.111–112). 이 항목은 모든 놀이에 쓸 꼴로 상태벡터와 사영 측정으로 정의한다."
  - ref: de-wolf-quantum-computing
    loc: "1.2.2절 Observables, p.5; 17.1절 Quantum non-locality, p.146; 17.2절 CHSH: Clauser-Horne-Shimony-Holt, p.147; 17장 연습문제 2, p.151, 7, p.152"
    checked: original
    note: "p.146 은 입력을 받아 연락 없이 출력을 내는 두 사람의 상황을 고전적인 경우와 얽힌 상태를 나눠 가진 경우로 나누어 말한다. p.147 은 확률적 전략을 결정적 전략 위의 확률분포로 본다. 연습문제 7 은 결과가 ±1 인 관측량으로 답을 내게 하고 두 답의 곱의 기댓값을 A ⊗ B 의 기댓값으로 쓰게 한다. 이 항목의 (4)의 (iii)에 해당한다. p.5 는 두 부분을 따로 잰 결과의 곱과 A ⊗ B 를 잰 결과의 통계가 같다고 적는다. (4)의 (iii)의 첫 식과 이어진다. 17장 연습문제 2 는 EPR 쌍의 두 큐비트를 모두 X 로 잴 때 결과가 늘 같음을 보이라고 한다. 예시 '벨 상태벡터를 나누어 가진 양자 전략'에서 두 질문이 모두 1 인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터와 작용소, $\mathsf{I}$는 [[quantum-register|레지스터와 상태공간]]의 것이고, 직교사영은 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], 상태벡터는 [[quantum-state-vector|상태벡터와 전역 위상]], 사영 측정은 [[projective-measurement|사영 측정]], $\pm 1$ 관측량은 [[observable-and-expectation|관측량과 기댓값]], $\otimes$는 [[joint-register|합친 레지스터와 텐서곱]]의 것이다. $\mathbb{Z}_2$와 그 덧셈은 [[integers-modulo-n|법 2의 정수]]의 것이고, $c \in \mathbb{Z}_2$일 때 $(-1)^c$는 $c = 0$이면 $1$, $c = 1$이면 $-1$이다. 이산 확률공간과 확률 질량 함수는 [[discrete-probability-space|이산 확률공간]], 실수의 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이며, $I$에서 $A$로의 함수 전체의 집합 $A^I$는 [[number-of-functions|함수의 개수]]의 것이다.

**놀이.** $I$, $J$, $A$, $B$가 공집합이 아닌 유한집합이고 $\pi$가 $I \times J$ 위의 확률 질량 함수이며 $V : I \times J \times A \times B \to \{0, 1\}$이 함수라 하자. 이것들의 모임 $G = (I, J, A, B, \pi, V)$를 **두 사람 협력 놀이**(two-player cooperative game), 줄여서 놀이라 한다. $I$와 $J$의 원소를 첫째 사람과 둘째 사람이 받는 **질문**, $A$와 $B$의 원소를 두 사람이 내는 **답**이라 한다. $V(i, j, a, b) = 1$이면 질문 $(i, j)$에 답 $(a, b)$가 **이긴다**고 한다.

**답의 확률표.** $(a, b, i, j) \in A \times B \times I \times J$에서의 값을 $p(a, b \mid i, j)$로 쓰는 실숫값 함수 $p$가 $G$의 **답의 확률표**인 것은 정확히 모든 $(i, j) \in I \times J$에서 $(a, b)$에 $p(a, b \mid i, j)$를 대응시키는 함수가 $A \times B$ 위의 확률 질량 함수일 때이다. 세로줄은 자리를 나누는 기호일 뿐이다. 이 항목에서 $\sum_{(i, j)}$는 $I \times J$ 위의 합이고 $\sum_{(a, b)}$는 $A \times B$ 위의 합이다. 답의 확률표 $p$의 **성공 확률**을
$$
\begin{aligned}
s_G(p) = {}&\sum_{(i, j)} \pi(i, j) \\
&\quad \cdot \sum_{(a, b)} V(i, j, a, b)\, p(a, b \mid i, j)
\end{aligned}
$$
로 정한다.

**전략.** 다음 세 가지를 $G$의 **전략**(strategy)이라 한다. 전략마다 답의 확률표가 하나 정해지고, 그 성공 확률을 전략의 성공 확률이라 한다.

- (결정적 전략) 함수 $f : I \to A$와 $g : J \to B$의 쌍 $(f, g)$이다. 확률표 $d_{f, g}(a, b \mid i, j)$는 $a = f(i)$이고 $b = g(j)$이면 $1$, 아니면 $0$이다.
- (공유 난수 전략) $\Omega$가 유한집합인 이산 확률공간 $(\Omega, m)$과, $\omega \in \Omega$마다 정해진 결정적 전략 $(f_\omega, g_\omega)$이다. 확률표는
  $$
  \begin{aligned}
  &p(a, b \mid i, j) \\
  &\quad = \sum_{\omega \in \Omega} m(\omega)\, d_{f_\omega, g_\omega}(a, b \mid i, j)
  \end{aligned}
  $$
  이다.
- (양자 전략) 레지스터 $X$, $Y$, $X \times Y$의 상태벡터 $\psi$, $i \in I$마다 정해진 $X$의 사영 측정 $(P^i_a)_{a \in A}$, $j \in J$마다 정해진 $Y$의 사영 측정 $(Q^j_b)_{b \in B}$이다. 확률표는
  $$
  p(a, b \mid i, j) = \lVert (P^i_a \otimes Q^j_b)\psi \rVert^2
  $$
  이다.

다음이 성립한다. 아래에서 $G$는 위와 같은 놀이이다.

1. (확률표와 성공 확률)
   - (i) 위의 세 함수는 모두 답의 확률표이다. 양자 전략에서 $p(a, b \mid i, j) = \langle (P^i_a \otimes Q^j_b)\psi, \psi \rangle$이다.
   - (ii) $p$가 답의 확률표이면 $0 \le s_G(p) \le 1$이다.
   - (iii) 결정적 전략의 성공 확률은 $\sum_{(i, j)} \pi(i, j)\, V(i, j, f(i), g(j))$이다.
2. (공유 난수로 얻는 것) $G$의 결정적 전략의 성공 확률 가운데 가장 큰 것이 있다. 이것을 $c(G)$로 쓰자. 공유 난수 전략의 확률표가 $p$이고 $\omega$에서의 결정적 전략의 성공 확률이 $s_\omega$이면
   $$
   s_G(p) = \sum_{\omega \in \Omega} m(\omega)\, s_\omega \le c(G)
   $$
   이다. 등호가 성립하는 것은 정확히 $m(\omega) > 0$인 모든 $\omega \in \Omega$에서 $s_\omega = c(G)$일 때이다.
3. (양자 전략으로 나타내기)
   - (i) $(f, g)$가 결정적 전략이고 $|X| = |Y| = 1$이라 하자. $P^i_a$를 $a = f(i)$이면 $\mathsf{I}_X$, 아니면 $o$로, $Q^j_b$를 $b = g(j)$이면 $\mathsf{I}_Y$, 아니면 $o$로 두면, $X \times Y$의 어느 상태벡터 $\psi$와 함께든 양자 전략이 되고 그 확률표는 $d_{f, g}$이다.
   - (ii) 모든 공유 난수 전략에는 확률표가 같은 양자 전략이 있다. $X = Y = \Omega$로 둘 수 있다.
4. (답이 $\mathbb{Z}_2$에 있을 때) $A = B = \mathbb{Z}_2$라 하자. 이 번호에서 밑첨자가 붙은 $A_i$, $B_j$는 작용소이다. 답의 확률표 $p$와 $(i, j) \in I \times J$에 대하여
   $$
   E_{ij}(p) = \sum_{(a, b)} (-1)^{a + b}\, p(a, b \mid i, j)
   $$
   로 둔다.
   - (i) $-1 \le E_{ij}(p) \le 1$이고, $c \in \mathbb{Z}_2$이면
     $$
     \begin{aligned}
     &p(0, c \mid i, j) + p(1, c + 1 \mid i, j) \\
     &\quad = \tfrac{1}{2}\bigl(1 + (-1)^cE_{ij}(p)\bigr)
     \end{aligned}
     $$
     이다. 왼쪽은 $a + b = c$인 두 쌍 $(a, b)$에 관한 합이다.
   - (ii) 결정적 전략 $(f, g)$에서 $E_{ij}(d_{f, g}) = (-1)^{f(i)}(-1)^{g(j)}$이다.
   - (iii) $p$가 양자 전략의 확률표이면 $A_i = P^i_0 - P^i_1$과 $B_j = Q^j_0 - Q^j_1$은 $\pm 1$ 관측량이고
     $$
     \begin{aligned}
     E_{ij}(p) &= \langle (A_i \otimes B_j)\psi, \psi \rangle \\
     &= \langle (A_i \otimes \mathsf{I})\psi, (\mathsf{I} \otimes B_j)\psi \rangle
     \end{aligned}
     $$
     이다. $(A_i \otimes \mathsf{I})\psi$와 $(\mathsf{I} \otimes B_j)\psi$는 $X \times Y$의 상태벡터이다.
   - (iv) 거꾸로 $\psi$가 $X \times Y$의 상태벡터이고 $i \in I$마다 $X$의 $\pm 1$ 관측량 $A_i$가, $j \in J$마다 $Y$의 $\pm 1$ 관측량 $B_j$가 정해져 있으면, $P^i_a = \tfrac{1}{2}(\mathsf{I} + (-1)^aA_i)$와 $Q^j_b = \tfrac{1}{2}(\mathsf{I} + (-1)^bB_j)$는 $\psi$와 함께 양자 전략을 이루고, 이 전략에서 (iii)의 관측량은 처음의 $A_i$, $B_j$이다.
   - (v) (답의 합으로 이기는 놀이) 함수 $t : I \times J \to \mathbb{Z}_2$가 있어 $V(i, j, a, b) = 1$인 것이 정확히 $a + b = t(i, j)$일 때라 하자. 그러면 모든 답의 확률표 $p$에서
     $$
     \begin{aligned}
     &s_G(p) - \tfrac{1}{2} \\
     &\ = \tfrac{1}{2}\sum_{(i, j)} \pi(i, j)\,(-1)^{t(i, j)}E_{ij}(p)
     \end{aligned}
     $$
     이다.
:::

:::english
Registers, operators and $\mathsf{I}$ are as in the item on registers and state spaces; orthogonal projections, state vectors, projective measurements, $\pm 1$ observables and $\otimes$ are as in the items of those names. $\mathbb{Z}_2$ and its addition are those of the integers modulo $2$, and for $c \in \mathbb{Z}_2$, $(-1)^c$ is $1$ if $c = 0$ and $-1$ if $c = 1$. Discrete probability spaces, probability mass functions and sums of real numbers over a finite set are as in the items of those names, and $A^I$ is the set of all functions from $I$ to $A$.

**Games.** Let $I$, $J$, $A$, $B$ be nonempty finite sets, $\pi$ a probability mass function on $I \times J$ and $V : I \times J \times A \times B \to \{0, 1\}$ a function. The collection $G = (I, J, A, B, \pi, V)$ is called a **two-player cooperative game**, or a game for short. The elements of $I$ and $J$ are the **questions** received by the first and the second player, and the elements of $A$ and $B$ are the **answers** they give. If $V(i, j, a, b) = 1$, the answers $(a, b)$ are said to **win** for the questions $(i, j)$.

**Tables of answer probabilities.** A real-valued function $p$, whose value at $(a, b, i, j) \in A \times B \times I \times J$ is written $p(a, b \mid i, j)$, is a **table of answer probabilities** for $G$ if and only if for every $(i, j) \in I \times J$ the function sending $(a, b)$ to $p(a, b \mid i, j)$ is a probability mass function on $A \times B$. The vertical bar only separates the arguments. In this item $\sum_{(i, j)}$ is a sum over $I \times J$ and $\sum_{(a, b)}$ is a sum over $A \times B$. The **success probability** of a table $p$ is
$$
\begin{aligned}
s_G(p) = {}&\sum_{(i, j)} \pi(i, j) \\
&\quad \cdot \sum_{(a, b)} V(i, j, a, b)\, p(a, b \mid i, j) .
\end{aligned}
$$

**Strategies.** The following three are called **strategies** for $G$. Each strategy determines a table of answer probabilities, whose success probability is called the success probability of the strategy.

- (Deterministic strategy) A pair $(f, g)$ of functions $f : I \to A$ and $g : J \to B$. Its table $d_{f, g}(a, b \mid i, j)$ is $1$ if $a = f(i)$ and $b = g(j)$, and $0$ otherwise.
- (Shared randomness strategy) A discrete probability space $(\Omega, m)$ with $\Omega$ a finite set, together with a deterministic strategy $(f_\omega, g_\omega)$ for each $\omega \in \Omega$. Its table is
  $$
  \begin{aligned}
  &p(a, b \mid i, j) \\
  &\quad = \sum_{\omega \in \Omega} m(\omega)\, d_{f_\omega, g_\omega}(a, b \mid i, j)
  \end{aligned} .
  $$
- (Quantum strategy) Registers $X$, $Y$, a state vector $\psi$ of $X \times Y$, a projective measurement $(P^i_a)_{a \in A}$ of $X$ for each $i \in I$, and a projective measurement $(Q^j_b)_{b \in B}$ of $Y$ for each $j \in J$. Its table is
  $$
  p(a, b \mid i, j) = \lVert (P^i_a \otimes Q^j_b)\psi \rVert^2 .
  $$

The following hold, where $G$ is a game as above.

1. (Tables and success probability)
   - (i) The three functions above are all tables of answer probabilities. For a quantum strategy, $p(a, b \mid i, j) = \langle (P^i_a \otimes Q^j_b)\psi, \psi \rangle$.
   - (ii) If $p$ is a table of answer probabilities, then $0 \le s_G(p) \le 1$.
   - (iii) The success probability of a deterministic strategy is $\sum_{(i, j)} \pi(i, j)\, V(i, j, f(i), g(j))$.
2. (What shared randomness gives) Among the success probabilities of the deterministic strategies for $G$ there is a largest one; write $c(G)$ for it. If $p$ is the table of a shared randomness strategy and $s_\omega$ is the success probability of the deterministic strategy at $\omega$, then
   $$
   s_G(p) = \sum_{\omega \in \Omega} m(\omega)\, s_\omega \le c(G) .
   $$
   Equality holds if and only if $s_\omega = c(G)$ for all $\omega \in \Omega$ with $m(\omega) > 0$.
3. (Representation by quantum strategies)
   - (i) Let $(f, g)$ be a deterministic strategy and $|X| = |Y| = 1$. Let $P^i_a$ be $\mathsf{I}_X$ if $a = f(i)$ and $o$ otherwise, and let $Q^j_b$ be $\mathsf{I}_Y$ if $b = g(j)$ and $o$ otherwise. Together with any state vector $\psi$ of $X \times Y$ these form a quantum strategy, and its table is $d_{f, g}$.
   - (ii) For every shared randomness strategy there is a quantum strategy with the same table. One can take $X = Y = \Omega$.
4. (Answers in $\mathbb{Z}_2$) Let $A = B = \mathbb{Z}_2$. In this part, $A_i$ and $B_j$ with subscripts are operators. For a table of answer probabilities $p$ and $(i, j) \in I \times J$ put
   $$
   E_{ij}(p) = \sum_{(a, b)} (-1)^{a + b}\, p(a, b \mid i, j) .
   $$
   - (i) We have $-1 \le E_{ij}(p) \le 1$, and for $c \in \mathbb{Z}_2$
     $$
     \begin{aligned}
     &p(0, c \mid i, j) + p(1, c + 1 \mid i, j) \\
     &\quad = \tfrac{1}{2}\bigl(1 + (-1)^cE_{ij}(p)\bigr)
     \end{aligned} .
     $$
     The left side is the sum over the two pairs $(a, b)$ with $a + b = c$.
   - (ii) For a deterministic strategy $(f, g)$, $E_{ij}(d_{f, g}) = (-1)^{f(i)}(-1)^{g(j)}$.
   - (iii) If $p$ is the table of a quantum strategy, then $A_i = P^i_0 - P^i_1$ and $B_j = Q^j_0 - Q^j_1$ are $\pm 1$ observables and
     $$
     \begin{aligned}
     E_{ij}(p) &= \langle (A_i \otimes B_j)\psi, \psi \rangle \\
     &= \langle (A_i \otimes \mathsf{I})\psi, (\mathsf{I} \otimes B_j)\psi \rangle .
     \end{aligned}
     $$
     The vectors $(A_i \otimes \mathsf{I})\psi$ and $(\mathsf{I} \otimes B_j)\psi$ are state vectors of $X \times Y$.
   - (iv) Conversely, let $\psi$ be a state vector of $X \times Y$, and let a $\pm 1$ observable $A_i$ of $X$ be given for each $i \in I$ and a $\pm 1$ observable $B_j$ of $Y$ for each $j \in J$. Then $P^i_a = \tfrac{1}{2}(\mathsf{I} + (-1)^aA_i)$ and $Q^j_b = \tfrac{1}{2}(\mathsf{I} + (-1)^bB_j)$ form, together with $\psi$, a quantum strategy, and the observables of (iii) for this strategy are the given $A_i$, $B_j$.
   - (v) (Games won by the sum of the answers) Suppose that there is a function $t : I \times J \to \mathbb{Z}_2$ such that $V(i, j, a, b) = 1$ if and only if $a + b = t(i, j)$. Then for every table of answer probabilities $p$
     $$
     \begin{aligned}
     &s_G(p) - \tfrac{1}{2} \\
     &\ = \tfrac{1}{2}\sum_{(i, j)} \pi(i, j)\,(-1)^{t(i, j)}E_{ij}(p) .
     \end{aligned}
     $$
:::

## 직관

두 사람은 한편입니다. 놀이의 규칙과 질문이 나오는 확률은 미리 알고 있고, 만나서 작전을 짤 수도 있습니다. 하지만 질문을 받은 뒤에는 말을 주고받지 못합니다. 세 전략의 정의에는 이 제한이 모두 같은 꼴로 들어 있습니다. 첫째 사람의 답을 정하는 $f$, $f_\omega$, $P^i_a$에는 $j$가 나오지 않고, 둘째 사람의 $g$, $g_\omega$, $Q^j_b$에는 $i$가 나오지 않습니다.

세 전략의 차이는 두 사람이 미리 나누어 가지는 것입니다. 결정적 전략은 약속만 나누고, 공유 난수 전략은 같은 난수 $\omega$를 나누며, 양자 전략은 상태벡터 $\psi$의 두 레지스터를 하나씩 나눕니다. (3)에 의해 뒤의 것이 앞의 것을 품습니다. 난수를 나누면 답을 다채롭게 섞을 수는 있지만 성공 확률의 최댓값은 커지지 않습니다. 평균은 가장 큰 값을 넘지 못하기 때문입니다. 양자 전략에서는 이 논법을 쓸 수 없습니다. 확률표를 결정적 전략의 평균으로 적을 수 있다는 보장이 없기 때문입니다.

여기서 말하는 놀이와 전략은 게임이론의 것과 이름만 비슷합니다. 게임이론 입문 강의의 전략형 게임에서는 저마다 자기 보수를 크게 하려 하고, 섞은 전략의 난수는 서로 나누지 않습니다. 이 항목의 두 사람은 함께 이기거나 함께 집니다.

## 증명

:::idea
성공 확률은 확률표에 관하여 일차식이다. 그래서 확률표가 평균이면 성공 확률도 평균이다. 답이 두 가지일 때는 $a + b = 0$일 확률과 $1$일 확률의 합과 차를 알면 충분하고, 그 차가 $E_{ij}$이다.
:::

:::hint
공유 난수 전략의 성공 확률에서 $\omega$에 관한 합을 맨 바깥으로 꺼내면 무엇이 남는가?
:::

:::hint
공유 난수 $\omega$를 두 사람이 똑같이 읽게 하려면 $\Omega \times \Omega$의 상태벡터를 어떻게 잡아야 하는가?
:::

:::hint
$\sum_{a, b} (-1)^{a}(-1)^{b}\, P^i_a \otimes Q^j_b$를 두 인자로 나누어 써 보라.
:::

:::proof
합친 레지스터와 텐서곱을 **J**, 관측량과 기댓값을 **O** 로 줄여 쓴다. 이 증명의 합은 모두 유한집합 위의 합이고, 유한집합 위의 합의 (4), (6), (7)로 계산한다. $\mathbb{Z}_2$의 네 경우를 보면 $(-1)^{a + b} = (-1)^a(-1)^b$이다.

**(1)** (i) $d_{f, g}(\cdot, \cdot \mid i, j)$는 $(f(i), g(j))$에서 $1$이고 나머지에서 $0$이므로 값이 $0$ 이상이고 합이 $1$이다. 이산 확률공간의 (3)에 의해 확률 질량 함수이다. 공유 난수 전략의 $p$는 값이 $0$ 이상이고, 합의 순서를 바꾸면
$$
\sum_{(a, b)} p(a, b \mid i, j) = \sum_{\omega \in \Omega} m(\omega) \cdot 1 = 1
$$
이다. 양자 전략에서는 $(i, j)$마다 [[partial-measurement-of-a-joint-register|일부 레지스터의 측정]]의 (2)의 (i)을 $(P^i_a)_{a \in A}$와 $(Q^j_b)_{b \in B}$에 쓴다. 같은 항목의 (1)의 (i)에 의해 $P^i_a \otimes Q^j_b$는 직교사영이므로, 사영 측정의 (2)에 의해 $\lVert (P^i_a \otimes Q^j_b)\psi \rVert^2 = \langle (P^i_a \otimes Q^j_b)\psi, \psi \rangle$이다.

(ii) $0 \le V \le 1$이고 $p$의 값이 $0$ 이상이므로 $(i, j)$마다 안쪽 합은 $0$ 이상이고 $\sum_{(a, b)} p(a, b \mid i, j) = 1$ 이하이다. 여기에 $\pi(i, j) \ge 0$을 곱해 더하면 $0 \le s_G(p) \le \sum_{(i, j)} \pi(i, j) = 1$이다.

(iii) $p = d_{f, g}$이면 안쪽 합에서 $(a, b) = (f(i), g(j))$인 항만 남는다.

**(2)** 함수의 개수의 (3)에 의해 $A^I$와 $B^J$는 유한집합이고, $A$와 $B$가 공집합이 아니므로 상수함수가 있어 공집합이 아니다. 결정적 전략의 성공 확률 전체의 집합은 유한집합 $A^I \times B^J$의 상이므로 [[image-of-finite-set|유한집합의 상]]에 의해 공집합이 아닌 유한집합이고, [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 최댓값 $c(G)$를 갖는다.

확률표 $p$를 $s_G(p)$에 넣고 $\omega$에 관한 합을 맨 바깥으로 옮기면
$$
\begin{aligned}
s_G(p) &= \sum_{\omega \in \Omega} m(\omega)\, s_G(d_{f_\omega, g_\omega}) \\
&= \sum_{\omega \in \Omega} m(\omega)\, s_\omega
\end{aligned}
$$
이다. $\sum_{\omega \in \Omega} m(\omega) = 1$이므로
$$
c(G) - s_G(p) = \sum_{\omega \in \Omega} m(\omega)\bigl(c(G) - s_\omega\bigr)
$$
이고 오른쪽의 항은 모두 $0$ 이상이다. 따라서 $s_G(p) \le c(G)$이다. $0$ 이상인 항의 유한 합이 $0$인 것은 정확히 모든 항이 $0$일 때이므로, 등호는 정확히 $m(\omega) > 0$인 모든 $\omega$에서 $s_\omega = c(G)$일 때 성립한다.

**(3)** (i) $o$와 $\mathsf{I}_X$는 직교사영이고 $\sum_{a \in A} P^i_a = P^i_{f(i)} = \mathsf{I}_X$이므로 $(P^i_a)_{a \in A}$는 사영 측정이다. $(Q^j_b)_{b \in B}$도 그렇다. $P^i_a \otimes Q^j_b$는 $a = f(i)$이고 $b = g(j)$이면 $\mathsf{I}_{X \times Y}$이고 아니면 $o$이다. $\lVert \psi \rVert = 1$이므로 확률표는 $d_{f, g}$이다. $|X| = |Y| = 1$은 쓰지 않았다. 원소가 하나인 레지스터로도 된다는 뜻이다.

(ii) $\Omega$는 이산 확률공간의 (1)에 의해 공집합이 아닌 유한집합이므로 레지스터이다. $X = Y = \Omega$로 두고
$$
\psi = \sum_{\omega \in \Omega} \sqrt{m(\omega)}\; e_\omega \otimes e_\omega
$$
라 하자. J 의 (1)의 (ii)에 의해 $\psi$의 $(\omega, \omega')$에서의 값은 $\omega = \omega'$이면 $\sqrt{m(\omega)}$, 아니면 $0$이므로 $\lVert \psi \rVert^2 = \sum_{\omega \in \Omega} m(\omega) = 1$이다. $\omega$에서의 값이 $f_\omega(i)$인 함수 $\Omega \to A$에 사영 측정의 (4)의 (ii)를 쓰면
$$
P^i_a = \sum_{\substack{\omega \in \Omega \\ f_\omega(i) = a}} e_\omega e_\omega^*
$$
은 사영 측정을 이룬다. 같은 방법으로 $g_\omega(j)$에서 $Q^j_b$를 만든다. $P^i_ae_\omega$는 $f_\omega(i) = a$이면 $e_\omega$, 아니면 $0$이고 $Q^j_be_\omega$도 마찬가지이므로, $(P^i_a \otimes Q^j_b)\psi$는 $f_\omega(i) = a$이고 $g_\omega(j) = b$인 $\omega$에 관한 $\sqrt{m(\omega)}\, e_\omega \otimes e_\omega$의 합이다. 그 노름의 제곱은 그런 $\omega$에 관한 $m(\omega)$의 합이고, 이것은 $\sum_{\omega \in \Omega} m(\omega)\, d_{f_\omega, g_\omega}(a, b \mid i, j)$이다.

**(4)** (i) $c \in \mathbb{Z}_2$일 때 $a + b = c$인 $(a, b)$에 관한 $p(a, b \mid i, j)$의 합을 $q_c$로 쓰자. $q_0 + q_1 = 1$이고 $q_0 - q_1 = E_{ij}(p)$이므로 $q_0 = \tfrac{1}{2}(1 + E_{ij}(p))$, $q_1 = \tfrac{1}{2}(1 - E_{ij}(p))$이다. $q_0, q_1 \ge 0$이므로 $-1 \le E_{ij}(p) \le 1$이다.

(ii) 합에서 $(a, b) = (f(i), g(j))$인 항만 남는다.

(iii) $P^i_0 + P^i_1 = \mathsf{I}$이므로 O 의 (3)의 (iii)에 의해 $A_i$는 $\pm 1$ 관측량이고, $B_j$도 그렇다. J 의 (2)의 (ii)에 의해
$$
\begin{aligned}
A_i \otimes B_j &= (P^i_0 - P^i_1) \otimes (Q^j_0 - Q^j_1) \\
&= \sum_{(a, b)} (-1)^{a+b}\, P^i_a \otimes Q^j_b
\end{aligned}
$$
이다. (1)의 (i)에 의해 첫 등식이 나온다. $A_i \otimes B_j = (\mathsf{I} \otimes B_j)(A_i \otimes \mathsf{I})$이고 $(\mathsf{I} \otimes B_j)^* = \mathsf{I} \otimes B_j^* = \mathsf{I} \otimes B_j$이므로([[joint-register|합친 레지스터와 텐서곱]]의 (2)의 (iii), (iv)) 둘째 등식이 성립한다. O 의 (3)의 (i)에 의해 $A_i$와 $B_j$는 [[unitary-map|유니터리 사상]]이고, J 의 (2)의 (v)에 의해 $A_i \otimes \mathsf{I}$와 $\mathsf{I} \otimes B_j$도 그러하므로 두 벡터는 상태벡터이다.

(iv) O 의 (3)의 (ii)에 의해 $P^i_0$과 $P^i_1$은 직교사영이고 합이 $\mathsf{I}$이며 $P^i_0 - P^i_1 = A_i$이다. $Q^j_b$도 그렇다.

(v) $(i, j)$를 정하면 $V(i, j, a, b)\, p(a, b \mid i, j)$의 합은 $a + b = t(i, j)$인 $(a, b)$에 관한 $p(a, b \mid i, j)$의 합이고, (i)에 의해 $\tfrac{1}{2}\bigl(1 + (-1)^{t(i, j)}E_{ij}(p)\bigr)$이다. $\pi(i, j)$를 곱해 더하고 $\sum_{(i, j)} \pi(i, j) = 1$을 쓴다.
:::

## 예시와 반례

:::example[상대가 받은 질문 맞히기]
$I = J = A = B = \mathbb{Z}_2$이고 $\pi$의 값은 모두 $\tfrac{1}{4}$이며, $a = j$이고 $b = i$일 때만 이긴다고 합시다. 두 사람이 저마다 상대의 질문을 맞혀야 합니다. 결정적 전략에서 첫째 사람이 맞는 것은 $f(i) = j$인 $(i, j)$이고, 이런 쌍은 $i$마다 하나씩 모두 두 개입니다. 따라서 성공 확률은 $\tfrac{2}{4} = \tfrac{1}{2}$ 이하입니다. $f(i) = i$, $g(j) = j$로 두면 $i = j$인 두 쌍에서 둘 다 맞으므로 $c(G) = \tfrac{1}{2}$입니다.

두 사람이 서로 상의 없이 답을 하나씩 고르면, 예컨대 둘 다 늘 $0$이라고 답하면 이기는 쌍은 $(0, 0)$ 하나뿐이라 성공 확률이 $\tfrac{1}{4}$입니다. "우리가 받은 질문은 같다"고 미리 약속하면 맞을 때 함께 맞으므로 $\tfrac{1}{2}$이 됩니다.
:::

:::example[벨 상태벡터를 나누어 가진 양자 전략]
$I = J = \mathbb{Z}_2$이고 $\psi = \beta_{00}$([[bell-basis|벨 상태벡터]])이라 합시다. 두 사람이 똑같이 질문 $0$에는 관측량 $\mathsf{Z}$를, 질문 $1$에는 $\mathsf{X}$를 씁니다. 두 작용소는 [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]]의 (1)에 의해 $\pm 1$ 관측량이므로 (4)의 (iv)에 의해 양자 전략이 됩니다. [[vector-operator-correspondence|벡터와 작용소의 대응]]의 (4)의 (iv)와 $\mathsf{Z}^T = \mathsf{Z}$, $\mathsf{X}^T = \mathsf{X}$에 의해 $E_{ij} = \tfrac{1}{2}\operatorname{tr}(A_iB_j)$입니다. 따라서 $E_{00} = E_{11} = 1$이고 $E_{01} = E_{10} = \tfrac{1}{2}\operatorname{tr}(\mathsf{Z}\mathsf{X}) = 0$입니다. (4)의 (i)에 의해 질문이 같으면 두 답이 확률 $1$로 같고, 질문이 다르면 두 답이 같을 확률이 $\tfrac{1}{2}$입니다.
:::

:::counterexample[어느 전략에서도 나오지 않는 답의 확률표]
위의 '상대가 받은 질문 맞히기'에서 $p(a, b \mid i, j)$를 $(a, b) = (j, i)$이면 $1$, 아니면 $0$으로 두면 이것도 답의 확률표이고 성공 확률이 $1$입니다. 하지만 어떤 양자 전략의 확률표도 아닙니다. 양자 전략이라면 일부 레지스터의 측정의 (2)의 (iii)에 의해
$$
\sum_{b \in B} p(a, b \mid i, j) = \lVert (P^i_a \otimes \mathsf{I})\psi \rVert^2
$$
이어서 첫째 사람의 답의 확률이 $j$에 따라 달라지지 않습니다. 이 표에서는 $a = 0$일 확률이 $j = 0$이면 $1$이고 $j = 1$이면 $0$입니다. (3)에 의해 결정적 전략이나 공유 난수 전략의 확률표도 아닙니다. 답의 확률표라는 말만으로는 두 사람이 말을 주고받지 못한다는 조건이 들어가지 않습니다.
:::

## 확인 질문

:::check[공유 난수를 쓰면 성공 확률의 최댓값은 그대로입니다. 그러면 공유 난수로 새로 얻는 것은 무엇이 있을까요?]
확률표가 다양해집니다. 예컨대 $\Omega = \mathbb{Z}_2$에 확률 $\tfrac{1}{2}$씩을 주고 두 사람이 모두 $\omega$라고 답하면, 답 $(0, 0)$과 $(1, 1)$이 확률 $\tfrac{1}{2}$씩으로 나옵니다. 결정적 전략의 확률표는 값이 $0$과 $1$뿐이므로 이 표를 만들 수 없습니다.
:::

:::check[양자 전략의 상태벡터가 곱 상태벡터 $\psi = u \otimes v$이면 성공 확률이 $c(G)$를 넘을 수 있을까요?]
넘을 수 없습니다. 일부 레지스터의 측정의 (2)의 (iv)에 의해 $p(a, b \mid i, j) = p^i(a)\, q^j(b)$ 꼴이고, $p^i$와 $q^j$는 확률 질량 함수입니다. $q^j$들을 그대로 두면 성공 확률은 $i$마다 $\sum_{a \in A} p^i(a)\, r_i(a)$ 꼴인 수를 더한 것입니다. $r_i(a)$가 가장 큰 $a$를 $f(i)$로 하여 확률 $1$로 $f(i)$라고 답하게 바꾸면 성공 확률은 작아지지 않습니다. 둘째 사람의 답도 같은 방법으로 바꾸면 결정적 전략이 되고, 그 성공 확률은 $c(G)$ 이하입니다.
:::
