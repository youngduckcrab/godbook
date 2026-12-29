---
title: CHSH 부등식
title_en: The CHSH Inequality
aliases: [CHSH inequality, CHSH game, CHSH 놀이, CHSH 게임, 벨 부등식, Bell inequality, Clauser–Horne–Shimony–Holt]
kind: theorem
field: quantum-theory
msc: ["81P40", "81P68"]
level: undergrad
summary: "두 답의 합이 두 질문의 곱과 같으면 이기는 CHSH 놀이를 정의하고, 성공 확률을 네 기댓값의 합 하나로 적는다. 결정적 전략에서 이 합은 2나 −2뿐이고, 따라서 공유 난수 전략의 성공 확률은 4분의 1 이상 4분의 3 이하임을 증명한다. 두 끝값을 주는 전략도 적는다."
requires: [two-player-game-strategies, integers-modulo-n, sum-over-a-finite-set, discrete-probability-space]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 4, 4.3 The CHSH game, CHSH game description, pp.109–110; Limitations of classical strategies, pp.110–111"
    checked: original
    note: "pp.109–110 에 놀이의 규칙이 있다. p.110 은 네 질문에서 모두 이긴다고 하면 답 사이의 등식이 서로 맞지 않는다는 것으로 결정적 전략의 한계를 보이고, 늘 0 이라고 답하는 전략을 예로 든다. p.111 은 확률적 전략도 4분의 3 을 넘지 못한다고 적는다. 이 항목의 (2), (3), (4)에 해당한다. 이 항목은 네 기댓값의 합으로 증명하여 아래쪽 한계도 함께 얻는다."
  - ref: de-wolf-quantum-computing
    loc: "17.2절 CHSH: Clauser-Horne-Shimony-Holt, p.147; 17장 연습문제 4, p.152; 연습문제 7 (b), p.153"
    checked: original
    note: "출처는 네 조건을 법 2 로 더하면 0 = 1 이 되는 것으로 결정적 전략의 한계를 보이고, 확률적 전략은 결정적 전략 위의 확률분포라는 것에서 4분의 3 의 한계를 얻는다. 첫째 확인 질문이 같은 논법이다. 연습문제 4 는 네 질문 각각에서 4분의 3 이상의 확률로 이기는 공유 난수 전략을 묻는다. 연습문제 7 (b)는 양자 전략의 성공 확률을 네 기댓값의 합으로 적게 한다. (1)과 같은 꼴의 식이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
놀이, 답의 확률표 $p$, 성공 확률 $s_G(p)$, 결정적 전략 $(f, g)$와 그 확률표 $d_{f, g}$, 공유 난수 전략, 결정적 전략의 최대 성공 확률 $c(G)$, $E_{ij}(p)$는 [[two-player-game-strategies|두 사람 협력 놀이와 전략]]의 것이다. $\mathbb{Z}_2 = \{0, 1\}$의 합과 곱은 [[integers-modulo-n|법 2의 정수]]의 것이고, $c \in \mathbb{Z}_2$일 때 $(-1)^c$는 $c = 0$이면 $1$, $c = 1$이면 $-1$이다.

**CHSH 놀이.** $I = J = A = B = \mathbb{Z}_2$이고, 모든 $(i, j) \in \mathbb{Z}_2 \times \mathbb{Z}_2$에서 $\pi(i, j) = \tfrac{1}{4}$이며, $V(i, j, a, b) = 1$인 것이 정확히 $a + b = ij$일 때인 놀이를 **CHSH 놀이**(CHSH game)라 한다. 곧 질문이 $(1, 1)$이면 두 답이 달라야 이기고, 나머지 세 질문에서는 두 답이 같아야 이긴다. 아래에서 $G$는 CHSH 놀이이다. 답의 확률표 $p$에 대하여
$$
\begin{aligned}
K(p) = {}&E_{00}(p) + E_{01}(p) \\
&+ E_{10}(p) - E_{11}(p)
\end{aligned}
$$
를 $p$의 **CHSH 합**이라 한다.

다음이 성립한다.

1. (성공 확률) 모든 답의 확률표 $p$에서 $s_G(p) = \tfrac{1}{2} + \tfrac{1}{8}K(p)$이다.
2. (결정적 전략) 모든 결정적 전략 $(f, g)$에서 $K(d_{f, g})$는 $2$이거나 $-2$이다. 곧 결정적 전략의 성공 확률은 $\tfrac{3}{4}$이거나 $\tfrac{1}{4}$이다.
3. (CHSH 부등식) $p$가 결정적 전략이나 공유 난수 전략의 확률표이면
   $$
   -2 \le K(p) \le 2
   $$
   이고, 따라서 $\tfrac{1}{4} \le s_G(p) \le \tfrac{3}{4}$이다.
4. (끝값을 주는 전략) 모든 $i$, $j$에서 $f(i) = 0$, $g(j) = 0$이면 $K(d_{f, g}) = 2$이고 성공 확률은 $\tfrac{3}{4}$이다. 모든 $i$, $j$에서 $f(i) = 0$, $g(j) = 1$이면 $K(d_{f, g}) = -2$이고 성공 확률은 $\tfrac{1}{4}$이다. 특히 $c(G) = \tfrac{3}{4}$이다.
:::

:::english
Games, tables of answer probabilities $p$, the success probability $s_G(p)$, deterministic strategies $(f, g)$ and their tables $d_{f, g}$, shared randomness strategies, the largest success probability $c(G)$ of the deterministic strategies, and $E_{ij}(p)$ are as in the item on two-player cooperative games and strategies. Sums and products in $\mathbb{Z}_2 = \{0, 1\}$ are those of the integers modulo $2$, and for $c \in \mathbb{Z}_2$, $(-1)^c$ is $1$ if $c = 0$ and $-1$ if $c = 1$.

**The CHSH game.** The game with $I = J = A = B = \mathbb{Z}_2$, $\pi(i, j) = \tfrac{1}{4}$ for all $(i, j) \in \mathbb{Z}_2 \times \mathbb{Z}_2$, and $V(i, j, a, b) = 1$ if and only if $a + b = ij$, is called the **CHSH game**. That is, for the questions $(1, 1)$ the two answers must differ in order to win, and for the other three pairs of questions they must agree. Below, $G$ is the CHSH game. For a table of answer probabilities $p$,
$$
\begin{aligned}
K(p) = {}&E_{00}(p) + E_{01}(p) \\
&+ E_{10}(p) - E_{11}(p)
\end{aligned}
$$
is called the **CHSH sum** of $p$.

The following hold.

1. (Success probability) For every table of answer probabilities $p$, $s_G(p) = \tfrac{1}{2} + \tfrac{1}{8}K(p)$.
2. (Deterministic strategies) For every deterministic strategy $(f, g)$, $K(d_{f, g})$ is $2$ or $-2$. That is, the success probability of a deterministic strategy is $\tfrac{3}{4}$ or $\tfrac{1}{4}$.
3. (The CHSH inequality) If $p$ is the table of a deterministic strategy or of a shared randomness strategy, then
   $$
   -2 \le K(p) \le 2 ,
   $$
   and hence $\tfrac{1}{4} \le s_G(p) \le \tfrac{3}{4}$.
4. (Strategies giving the extreme values) If $f(i) = 0$ and $g(j) = 0$ for all $i$, $j$, then $K(d_{f, g}) = 2$ and the success probability is $\tfrac{3}{4}$. If $f(i) = 0$ and $g(j) = 1$ for all $i$, $j$, then $K(d_{f, g}) = -2$ and the success probability is $\tfrac{1}{4}$. In particular $c(G) = \tfrac{3}{4}$.
:::

## 직관

첫째 사람은 자기 질문 $i$만 알고 $j$를 모릅니다. $i = 1$을 받았을 때 $j = 0$이면 둘째 사람과 같은 답을, $j = 1$이면 다른 답을 내야 하는데 어느 쪽인지 알 수 없습니다. 둘째 사람도 $j = 1$일 때 같은 처지입니다. 네 질문 가운데 셋은 "늘 $0$"이라는 약속만으로 이길 수 있고, 나머지 하나까지 챙기려고 답을 바꾸면 다른 질문에서 지게 됩니다.

부호로 적으면 까닭이 한눈에 보입니다. 결정적 전략의 답을 $1$과 $-1$로 바꾸어 적으면 $K$는 $\alpha_0(\beta_0 + \beta_1) + \alpha_1(\beta_0 - \beta_1)$입니다. $\beta_0$과 $\beta_1$은 같거나 다르므로 두 괄호 가운데 하나는 $0$이고, 다른 하나는 $2$나 $-2$입니다. 난수를 나누어 가지면 이런 수들의 평균이 되므로 $-2$와 $2$ 사이를 벗어나지 못합니다.

물리학에서는 이런 부등식을 벨 부등식이라 부르고, 실험 결과가 이 범위를 벗어나는지를 두고 자연을 설명하는 방법을 논합니다. 이 항목이 증명하는 것은 공유 난수 전략의 확률표에 관한 부등식뿐이고, 실험에 관한 말은 하지 않습니다.

## 증명

:::idea
성공 확률을 $E_{ij}$ 네 개의 합으로 바꾼다. 결정적 전략에서 $E_{ij}$는 첫째 사람의 부호와 둘째 사람의 부호의 곱이므로 묶어서 계산할 수 있고, 공유 난수 전략은 그 평균이다.
:::

:::hint
$\alpha_0, \alpha_1, \beta_0, \beta_1$이 모두 $1$이나 $-1$일 때 $\alpha_0\beta_0 + \alpha_0\beta_1 + \alpha_1\beta_0 - \alpha_1\beta_1$을 $\alpha_0$과 $\alpha_1$로 묶어 보라.
:::

:::hint
$K(p)$는 확률표 $p$에 관하여 어떤 식인가? 확률표가 평균이면 $K$는 어떻게 되는가?
:::

:::proof
두 사람 협력 놀이와 전략을 **T** 로 줄여 쓴다.

**(1)** CHSH 놀이는 $t(i, j) = ij$로 둔 T 의 (4)의 (v)의 놀이이다. $(-1)^{ij}$는 $(i, j) = (1, 1)$일 때만 $-1$이고 나머지에서 $1$이다. $\pi(i, j) = \tfrac{1}{4}$이므로
$$
s_G(p) = \tfrac{1}{2} + \tfrac{1}{2} \cdot \tfrac{1}{4}K(p)
$$
이다.

**(2)** $\alpha_i = (-1)^{f(i)}$, $\beta_j = (-1)^{g(j)}$로 두면 모두 $1$이거나 $-1$이다. T 의 (4)의 (ii)에 의해 $E_{ij}(d_{f, g}) = \alpha_i\beta_j$이므로
$$
\begin{aligned}
K(d_{f, g}) = {}&\alpha_0(\beta_0 + \beta_1) \\
&+ \alpha_1(\beta_0 - \beta_1)
\end{aligned}
$$
이다. $\beta_1 = \beta_0$이면 이것은 $2\alpha_0\beta_0$이고, $\beta_1 = -\beta_0$이면 $2\alpha_1\beta_0$이다. 어느 쪽이든 $2$이거나 $-2$이다. (1)에 넣으면 성공 확률은 $\tfrac{1}{2} + \tfrac{2}{8} = \tfrac{3}{4}$이거나 $\tfrac{1}{2} - \tfrac{2}{8} = \tfrac{1}{4}$이다.

**(3)** 결정적 전략에서는 (2)이다. $p$가 공유 난수 전략 $(\Omega, m)$, $(f_\omega, g_\omega)$의 확률표라 하자. $p$는 $m(\omega)$를 곱한 $d_{f_\omega, g_\omega}$의 합이고, $E_{ij}(p)$는 $p$의 값에 상수를 곱해 더한 것이므로, [[sum-over-a-finite-set|유한집합 위의 합]]의 순서를 바꾸면 $E_{ij}(p) = \sum_{\omega \in \Omega} m(\omega)\,E_{ij}(d_{f_\omega, g_\omega})$이다. 따라서
$$
K(p) = \sum_{\omega \in \Omega} m(\omega)\,K(d_{f_\omega, g_\omega})
$$
이다. (2)에 의해 $K(d_{f_\omega, g_\omega})$는 모두 $-2$ 이상 $2$ 이하이고, $(\Omega, m)$은 [[discrete-probability-space|이산 확률공간]]이므로 $m(\omega) \ge 0$이고 $\sum_{\omega \in \Omega} m(\omega) = 1$이다. 그러므로 $-2 \le K(p) \le 2$이다. (1)에 넣으면 성공 확률의 부등식이다.

**(4)** 첫째 전략에서는 T 의 (4)의 (ii)에 의해 네 $E_{ij}$가 모두 $1$이므로 $K = 1 + 1 + 1 - 1 = 2$이다. 둘째 전략에서는 네 $E_{ij}$가 모두 $-1$이므로 $K = -2$이다. 성공 확률은 (1)에서 나온다. (2)에 의해 결정적 전략의 성공 확률은 $\tfrac{3}{4}$ 이하이고 첫째 전략이 $\tfrac{3}{4}$을 주므로 $c(G) = \tfrac{3}{4}$이다.
:::

## 예시와 반례

:::example[답이 질문에 따라 달라지는 전략]
$f(i) = i$이고 $g(j) = 0$이라 합시다. $a + b = i$이므로 $i = ij$인 질문에서 이깁니다. $(0, 0)$, $(0, 1)$, $(1, 1)$에서 이기고 $(1, 0)$에서 집니다. 기댓값으로 보면 $E_{00} = E_{01} = 1$, $E_{10} = E_{11} = -1$이므로 $K = 1 + 1 - 1 + 1 = 2$이고 성공 확률은 역시 $\tfrac{3}{4}$입니다. "늘 $0$"과는 지는 질문이 다릅니다.
:::

:::example[두 전략을 섞기]
공유한 동전이 앞면이면 두 사람 모두 늘 $0$이라 답하고, 뒷면이면 첫째 사람은 늘 $0$, 둘째 사람은 늘 $1$이라 답합시다. 두 경우의 확률이 $\tfrac{1}{2}$씩이면 $K(p) = \tfrac{1}{2} \cdot 2 + \tfrac{1}{2} \cdot (-2) = 0$이고 성공 확률은 $\tfrac{1}{2}$입니다. 섞은 전략의 성공 확률은 섞기 전 두 값 $\tfrac{3}{4}$과 $\tfrac{1}{4}$의 평균입니다.
:::

:::counterexample[CHSH 합이 $4$인 답의 확률표]
(3)의 부등식은 답의 확률표 모두에서 성립하는 것이 아닙니다. $p(a, b \mid i, j)$를 $a + b = ij$이면 $\tfrac{1}{2}$, 아니면 $0$으로 둡시다. 질문마다 값이 $\tfrac{1}{2}$인 쌍이 두 개이므로 답의 확률표입니다. $E_{00} = E_{01} = E_{10} = 1$이고 $E_{11} = -1$이므로 $K(p) = 4$이고 성공 확률은 $1$입니다. (3)에 의해 이 표는 공유 난수 전략의 확률표가 아닙니다. 두 사람 각자의 답만 보면 어느 질문에서나 $0$과 $1$이 $\tfrac{1}{2}$씩이어서 상대의 질문이 드러나지 않는데도 그렇습니다.
:::

## 확인 질문

:::check[결정적 전략이 네 질문에서 모두 이길 수 없다는 것을 $\mathbb{Z}_2$의 덧셈만으로 보일 수 있을까요?]
모두 이긴다면 $f(i) + g(j) = ij$가 네 쌍 $(i, j)$에서 성립합니다. 네 식을 더하면 왼쪽에는 $f(0)$, $f(1)$, $g(0)$, $g(1)$이 두 번씩 나오므로 합이 $0$이고, 오른쪽의 합은 $1$입니다. 모순입니다. 따라서 적어도 한 질문에서는 지고, 성공 확률은 $\tfrac{3}{4}$ 이하입니다.
:::

:::check[이기는 조건을 $a + b = ij + 1$로 바꾼 놀이에서 결정적 전략의 최대 성공 확률은 얼마일까요?]
역시 $\tfrac{3}{4}$입니다. 두 사람 협력 놀이와 전략의 (4)의 (v)에서 네 부호가 모두 바뀌므로 성공 확률은 $\tfrac{1}{2} - \tfrac{1}{8}K(p)$입니다. (3)에 의해 이것은 $\tfrac{3}{4}$ 이하이고, (4)의 둘째 전략에서 $K = -2$이므로 $\tfrac{3}{4}$이 됩니다.
:::
