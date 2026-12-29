---
title: 신호 불가능 정리
title_en: The No-Signalling Theorem
aliases: [no-signalling theorem, no-signaling theorem, no-communication theorem, 무신호 정리, 신호 불가능성]
kind: theorem
field: quantum-theory
msc: ["81P40", "81P45"]
level: undergrad
summary: "합친 레지스터의 한쪽에서 어떤 일반 측정을 하더라도 결과를 잊으면 다른 쪽의 줄인 밀도작용소가 바뀌지 않는다. 따라서 다른 쪽에서 재는 결과의 확률은 이쪽에서 무엇을 쟀는지에 달려 있지 않다. 두 사람 놀이의 양자 전략에서 한 사람의 답의 확률이 상대의 질문과 상관없다는 것도 따라 나온다."
requires: [general-measurement, partial-trace, density-operator, two-player-game-strategies, quantum-teleportation, projective-measurement, quantum-register, rank-one-operators, quantum-state-vector, joint-register, complex-adjoint-map, discrete-probability-space, bell-basis]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 2, p.50; Lesson 9, p.280; Lesson 11, Partial measurements, pp.331–333"
    checked: original
    note: "p.50 은 기준 측정에서 한쪽만 잴 때의 확률을 성분의 합으로 적고, 다른 쪽을 쟀는지에 달려 있을 수 없다고 설명한다. p.280 은 벨 상태벡터를 나누어 가졌을 때 한 사람이 무엇을 하든 다른 사람의 큐비트의 상태에 영향이 없다고 적는다. pp.331–333 은 한쪽을 일반 측정으로 잴 때의 확률이 줄인 상태만으로 정해진다는 것과, 다른 쪽에 남는 조건부 상태의 식을 준다. 이 항목의 (2)의 (iii)이 그 조건부 상태이다."
  - ref: de-wolf-quantum-computing
    loc: "17.1절, p.145; 18장 연습문제 7, p.162"
    checked: original
    note: "p.145 는 EPR 쌍에서 한 사람이 재어도 다른 사람에게는 차이가 없다고 말하고, 이때의 결과를 나누어 가진 동전 던지기에 견준다. '상관은 있고 소식은 없는 경우'의 첫 부분이 같은 상황이다. 18장의 연습문제는 얽힌 순수 상태에서 한쪽의 유니터리 연산으로 정보를 줄 수 없음을 보이라고 한다. 이 항목은 밀도작용소와 일반 측정에서 부분대각합의 성질로 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터와 $\mathsf{I}$는 [[quantum-register|레지스터와 상태공간]]의 것이고, $uv^*$는 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], 상태벡터는 [[quantum-state-vector|상태벡터와 전역 위상]], 사영 측정은 [[projective-measurement|사영 측정]], $\otimes$는 [[joint-register|합친 레지스터와 텐서곱]], 밀도작용소는 [[density-operator|밀도작용소]], $\operatorname{tr}_X$와 줄인 밀도작용소는 [[partial-trace|부분대각합과 줄인 밀도작용소]], 크라우스 족, 일반 측정의 확률, 측정 뒤 밀도작용소, 결과를 잊은 밀도작용소는 [[general-measurement|일반 측정과 크라우스 족]], 놀이, 질문과 답, 답의 확률표 $p(a, b \mid i, j)$, 세 가지 전략은 [[two-player-game-strategies|두 사람 협력 놀이와 전략]]의 것이다. 수반사상은 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], 이산 확률공간은 [[discrete-probability-space|이산 확률공간]]의 것이다.

$X$, $Y$, $Z$, $Z'$은 레지스터이고 $\rho$는 $X \times Y$의 밀도작용소이다. $(K_a)_{a \in A}$는 $X$에서 $Z$로의 크라우스 족, $(L_b)_{b \in B}$는 $Y$에서 $Z'$으로의 크라우스 족이다. 첫째 사람이 $X$를, 둘째 사람이 $Y$를 갖고 있다고 읽는다. 다음이 성립한다.

1. (한쪽에서 재고 결과를 알리지 않으면) $X$에서만 재고 결과를 잊은 $Z \times Y$의 밀도작용소를 $Y$로 줄인 것은 처음의 것과 같다. 곧
   $$
   \begin{aligned}
   &\operatorname{tr}_Z \sum_{a \in A} (K_a \otimes \mathsf{I}_Y)\,\rho\,(K_a \otimes \mathsf{I}_Y)^* \\
   &\quad = \operatorname{tr}_X \rho
   \end{aligned}
   $$
   이다. 특히 $X$에 유니터리 사상을 쓰거나, 레지스터를 붙이거나, $X$를 사영 측정으로 재고 결과를 잊어도 $Y$로 줄인 밀도작용소는 바뀌지 않는다.
2. (양쪽에서 재기) $\rho$를 $X \times Y$에서 $Z \times Z'$으로의 크라우스 족 $(K_a \otimes L_b)_{(a, b) \in A \times B}$로 잴 때 결과 $(a, b)$의 확률을 $p(a, b)$라 하자.
   - (i) 모든 $b \in B$에서 $\sum_{a \in A} p(a, b)$는 $\operatorname{tr}_X \rho$를 $(L_b)_{b \in B}$로 잴 때 결과 $b$의 확률이다. 모든 $a \in A$에서 $\sum_{b \in B} p(a, b)$는 $\operatorname{tr}_Y \rho$를 $(K_a)_{a \in A}$로 잴 때 결과 $a$의 확률이다. 따라서 앞의 합은 $(K_a)_{a \in A}$가 어떤 크라우스 족인지에, 뒤의 합은 $(L_b)_{b \in B}$가 어떤 크라우스 족인지에 달려 있지 않다.
   - (ii) $p(a, b)$는 $X$를 먼저 재고 $Y$를 재든 $Y$를 먼저 재고 $X$를 재든, 차례로 재어 $X$ 쪽 결과가 $a$이고 $Y$ 쪽 결과가 $b$일 확률이다.
   - (iii) $\sum_{b \in B} p(a, b) > 0$인 $a$에서 $X$를 $(K_a)_{a \in A}$로 재어 결과 $a$를 얻은 뒤의 밀도작용소를 $Y$로 줄인 것을 $\tau_a$라 하자. $\pi(a) = \sum_{b \in B} p(a, b)$로 쓰면 $\sum_{a \in A,\, \pi(a) > 0} \pi(a)\,\tau_a = \operatorname{tr}_X \rho$이다. $\tau_a$ 하나하나는 $\operatorname{tr}_X \rho$와 다를 수 있다.
3. (놀이의 전략) $I$, $J$, $A$, $B$가 놀이의 질문과 답의 집합이고 $p(a, b \mid i, j)$가 결정적 전략, 공유 난수 전략, 양자 전략 가운데 어느 하나의 답의 확률표라 하자. 모든 $b \in B$, $j \in J$에서 $\sum_{a \in A} p(a, b \mid i, j)$는 $i \in I$에 달려 있지 않고, 모든 $a \in A$, $i \in I$에서 $\sum_{b \in B} p(a, b \mid i, j)$는 $j \in J$에 달려 있지 않다. 상태벡터 $\psi$와 $(P^i_a)$, $(Q^j_b)$로 된 양자 전략에서는
   $$
   \sum_{a \in A} p(a, b \mid i, j) = \operatorname{tr}\bigl(Q^j_b \operatorname{tr}_X(\psi\psi^*)\bigr)
   $$
   이다.
:::

:::english
Registers, $\mathsf{I}$, $uv^*$, state vectors, projective measurements, $\otimes$, density operators, $\operatorname{tr}_X$ and reduced density operators, Kraus families with their outcome probabilities, post-measurement density operators and density operators with the outcome forgotten, and games with their questions, answers, answer probability tables $p(a, b \mid i, j)$ and three kinds of strategies are as in their entries.

$X$, $Y$, $Z$, $Z'$ are registers and $\rho$ is a density operator of $X \times Y$. $(K_a)_{a \in A}$ is a Kraus family from $X$ to $Z$ and $(L_b)_{b \in B}$ one from $Y$ to $Z'$. We think of the first person as holding $X$ and the second as holding $Y$. The following hold.

1. (Measuring one part without telling the outcome) If only $X$ is measured and the outcome is forgotten, the reduction to $Y$ of the resulting density operator of $Z \times Y$ equals the original one: $\operatorname{tr}_Z \sum_{a \in A} (K_a \otimes \mathsf{I}_Y)\,\rho\,(K_a \otimes \mathsf{I}_Y)^* = \operatorname{tr}_X \rho$. In particular, the reduced density operator on $Y$ does not change when a unitary map is applied to $X$, when a register is adjoined to it, or when $X$ is measured by a projective measurement and the outcome is forgotten.
2. (Measuring both parts) Let $p(a, b)$ be the probability of the outcome $(a, b)$ when $\rho$ is measured by the Kraus family $(K_a \otimes L_b)_{(a, b) \in A \times B}$ from $X \times Y$ to $Z \times Z'$.
   - (i) For all $b \in B$, $\sum_{a \in A} p(a, b)$ is the probability of the outcome $b$ when $\operatorname{tr}_X \rho$ is measured by $(L_b)_{b \in B}$. For all $a \in A$, $\sum_{b \in B} p(a, b)$ is the probability of the outcome $a$ when $\operatorname{tr}_Y \rho$ is measured by $(K_a)_{a \in A}$. Hence the former sum does not depend on which Kraus family $(K_a)_{a \in A}$ is, nor the latter on which Kraus family $(L_b)_{b \in B}$ is.
   - (ii) $p(a, b)$ is the probability that measuring in succession gives $a$ on the side of $X$ and $b$ on the side of $Y$, whether $X$ or $Y$ is measured first.
   - (iii) For $a$ with $\sum_{b \in B} p(a, b) > 0$, let $\tau_a$ be the reduction to $Y$ of the density operator after measuring $X$ by $(K_a)_{a \in A}$ with outcome $a$. With $\pi(a) = \sum_{b \in B} p(a, b)$, we have $\sum_{a \in A,\, \pi(a) > 0} \pi(a)\,\tau_a = \operatorname{tr}_X \rho$. An individual $\tau_a$ may differ from $\operatorname{tr}_X \rho$.
3. (Strategies of games) Let $I$, $J$, $A$, $B$ be the sets of questions and answers of a game and let $p(a, b \mid i, j)$ be the answer probability table of a deterministic, shared-randomness or quantum strategy. For all $b \in B$, $j \in J$, $\sum_{a \in A} p(a, b \mid i, j)$ does not depend on $i \in I$, and for all $a \in A$, $i \in I$, $\sum_{b \in B} p(a, b \mid i, j)$ does not depend on $j \in J$. For a quantum strategy given by a state vector $\psi$ and $(P^i_a)$, $(Q^j_b)$, $\sum_{a \in A} p(a, b \mid i, j) = \operatorname{tr}(Q^j_b \operatorname{tr}_X(\psi\psi^*))$.
:::

## 직관

얽힌 두 레지스터를 나누어 가진 두 사람이 있습니다. 첫째 사람이 자기 것을 재면 합친 레지스터의 밀도작용소가 바뀝니다. 그렇다면 무엇을 재는지를 바꾸어 둘째 사람에게 소식을 보낼 수 있을까요? 이 정리는 그럴 수 없다고 말합니다. 첫째 사람이 무엇을 하든, 결과를 따로 알려 주지 않으면 둘째 사람에게 있는 밀도작용소는 그대로입니다. 밀도작용소가 같으면 어떤 측정으로도 차이가 나지 않습니다.

계산으로는 부분대각합이 하는 일이 전부입니다. $X$를 버릴 때 $X$ 쪽의 작용소는 한 바퀴 돌아 $K_a^*K_a$로 모이고, 크라우스 족의 조건 때문에 합하면 사라집니다.

그렇다고 두 사람의 결과가 서로 상관없다는 뜻은 아닙니다. 두 결과를 나중에 모아 견주면 뚜렷한 관계가 있을 수 있습니다. 관계가 있다는 것과 한쪽에서 다른 쪽으로 소식을 보낼 수 있다는 것은 다른 말입니다.

## 증명

:::idea
$\operatorname{tr}_Z\bigl((K_a \otimes \mathsf{I})\,\rho\,(K_a \otimes \mathsf{I})^*\bigr) = \operatorname{tr}_X\bigl(\rho\,(K_a^*K_a \otimes \mathsf{I})\bigr)$이다. 이것을 $a$에 대하여 더하면 $\sum_a K_a^*K_a = \mathsf{I}$이므로 $K_a$가 사라진다. 나머지는 이 식의 대각합이다.
:::

:::hint
부분대각합에서 버리는 쪽에만 쓴 작용소는 뒤로 돌려 붙일 수 있다.
:::

:::hint
(3)에서는 세 전략의 확률표가 모두 양자 전략의 확률표라는 것을 쓴다.
:::

:::proof
이 증명에서 부분대각합과 줄인 밀도작용소를 **T**, 일반 측정과 크라우스 족을 **G**, 합친 레지스터와 텐서곱을 **J**로 줄여 쓴다. T 의 (1)–(5)에서 두 자리의 역할을 바꾼 꼴을 쓴다.

**(1)** $S_a = \rho\,(K_a \otimes \mathsf{I}_Y)^* \in L(\mathbb{C}^{Z \times Y}, \mathbb{C}^{X \times Y})$라 하자. T 의 (3)의 (ii)를 자리를 바꾸어 $K_a \in L(\mathbb{C}^X, \mathbb{C}^Z)$와 $S_a$에 쓰면
$$
\begin{aligned}
\operatorname{tr}_Z\bigl((K_a \otimes \mathsf{I})\,S_a\bigr) &= \operatorname{tr}_X\bigl(S_a\,(K_a \otimes \mathsf{I})\bigr) \\
&= \operatorname{tr}_X\bigl(\rho\,(K_a^*K_a \otimes \mathsf{I})\bigr)
\end{aligned}
$$
이다. 부분대각합은 선형이므로 $a$에 대하여 더하면 $\operatorname{tr}_X(\rho\,(\mathsf{I} \otimes \mathsf{I})) = \operatorname{tr}_X \rho$이다. 뒤의 문장은 G 의 (4)의 (i)–(iii)이 이 일들이 모두 크라우스 족임을 말하는 데서 나온다.

**(2)** G 의 (5)의 (ii)에 의해 $(K_a \otimes L_b)_{(a, b) \in A \times B}$는 크라우스 족이다. $a \in A$일 때
$$
D_a = \operatorname{tr}_Z\bigl((K_a \otimes \mathsf{I})\,\rho\,(K_a \otimes \mathsf{I})^*\bigr)
$$
로 두자. J 의 (2)의 (iii)에 의해 $K_a \otimes L_b = (\mathsf{I}_Z \otimes L_b)(K_a \otimes \mathsf{I}_Y)$이고, T 의 (1)과 (3)의 (i)에서 자리를 바꾼 꼴에 의해
$$
\begin{aligned}
p(a, b) &= \operatorname{tr}\bigl((K_a \otimes L_b)\,\rho\,(K_a \otimes L_b)^*\bigr) \\
&= \operatorname{tr}(L_b\,D_a\,L_b^*)
\end{aligned}
$$
이다.

(i) (1)에 의해 $\sum_{a \in A} D_a = \operatorname{tr}_X \rho$이므로 $\sum_{a \in A} p(a, b) = \operatorname{tr}(L_b(\operatorname{tr}_X \rho)L_b^*)$이고, 이것은 $\operatorname{tr}_X \rho$에서 결과 $b$의 확률이다. 이 식에 $(K_a)_{a \in A}$는 나타나지 않는다. 뒤의 문장은 두 자리의 역할을 바꾼 것이다.

(ii) $K_a \otimes L_b$는 $(\mathsf{I}_Z \otimes L_b)(K_a \otimes \mathsf{I}_Y)$이기도 하고 $(K_a \otimes \mathsf{I}_{Z'})(\mathsf{I}_X \otimes L_b)$이기도 하다. G 의 (6)에 의해 앞의 것은 $X$를 먼저 재고 $Y$를 재는 크라우스 족이고, 뒤의 것은 $Y$를 먼저 재고 $X$를 재는 크라우스 족이다.

(iii) G 의 (5)의 (i)과 (i)에 의해 $\pi(a) = \operatorname{tr}((K_a \otimes \mathsf{I})\,\rho\,(K_a \otimes \mathsf{I})^*)$이다. $\pi(a) > 0$이면 $\tau_a = \pi(a)^{-1}D_a$이고, $\pi(a) = 0$이면 G 의 (1)의 (i)에 의해 $D_a = o$이다. 따라서 합은 $\sum_{a \in A} D_a = \operatorname{tr}_X \rho$이다. 다를 수 있다는 것은 아래의 반례 '결과를 알려 준 경우'가 보여 준다.

**(3)** 두 사람 협력 놀이와 전략의 (3)에 의해 결정적 전략과 공유 난수 전략의 확률표도 양자 전략의 확률표이므로 양자 전략만 보면 된다. G 의 (4)의 (i)에 의해 $(P^i_a)_{a \in A}$와 $(Q^j_b)_{b \in B}$는 크라우스 족이고, G 의 (1)의 (ii)에 의해 $p(a, b \mid i, j) = \lVert (P^i_a \otimes Q^j_b)\psi \rVert^2$은 $\rho = \psi\psi^*$를 $(P^i_a \otimes Q^j_b)_{(a, b) \in A \times B}$로 잴 때의 확률이다. (2)의 (i)에 의해 $\sum_{a \in A} p(a, b \mid i, j)$는 $\operatorname{tr}_X(\psi\psi^*)$를 $(Q^j_b)_{b \in B}$로 잴 때 결과 $b$의 확률 $\operatorname{tr}(Q^j_b \operatorname{tr}_X(\psi\psi^*))$이고, 이 식에 $i$는 나타나지 않는다. $j$에 관한 문장도 같다.
:::

## 예시와 반례

:::example[상관은 있고 소식은 없는 경우]
[[bell-basis|벨 상태벡터]] $\beta_{00} = \tfrac{1}{\sqrt{2}}(e_{00} + e_{11})$을 두 사람이 나누어 가집시다. 두 사람이 모두 기준 측정으로 재면 결과 $(0, 0)$과 $(1, 1)$의 확률이 $\tfrac{1}{2}$씩이고 두 결과는 언제나 같습니다. 첫째 사람이 $\tfrac{1}{\sqrt{2}}(e_0 + e_1)$과 $\tfrac{1}{\sqrt{2}}(e_0 - e_1)$로 재면 네 쌍의 확률이 모두 $\tfrac{1}{4}$이 되어 상관이 없어집니다. 그러나 두 경우 모두 둘째 사람의 결과는 $0$과 $1$이 $\tfrac{1}{2}$씩입니다. 둘째 사람은 자기 결과만 보고는 첫째 사람이 어느 쪽으로 쟀는지, 재기는 했는지도 가릴 수 없습니다.
:::

:::example[순간이동에서 두 비트를 듣기 전]
[[quantum-teleportation|순간이동]]에서는 상태벡터 $u$의 큐비트 $Q$와 $\beta_{00}$의 큐비트 $A$를 보내는 사람이, $\beta_{00}$의 다른 큐비트 $B$를 받는 사람이 갖고 있습니다. 처음에 $B$로 줄인 밀도작용소는 $\tfrac{1}{2}\mathsf{I}$이고, 여기에 $u$는 나타나지 않습니다. (1)에 의해 보내는 사람이 $Q \times A$를 재어도 결과를 알려 주지 않는 한 그대로 $\tfrac{1}{2}\mathsf{I}$입니다. 두 비트를 듣기 전에는 받는 사람이 자기 큐비트로 무엇을 재든 $u$에 대하여 아무것도 알 수 없습니다.
:::

:::counterexample[결과를 알려 준 경우]
$\beta_{00}$에서 첫째 사람이 기준 측정으로 재어 결과 $0$을 얻고 그것을 둘째 사람에게 말해 주면, 둘째 사람의 밀도작용소는 $\tfrac{1}{2}\mathsf{I}$가 아니라 $e_0e_0^*$입니다. (2)의 (iii)의 $\tau_0 = e_0e_0^*$, $\tau_1 = e_1e_1^*$는 $\operatorname{tr}_X \rho = \tfrac{1}{2}\mathsf{I}$와 다르고, 반씩 섞어야 $\tfrac{1}{2}\mathsf{I}$가 됩니다. (1)에서 결과를 잊는다는 조건을 뺄 수 없습니다.
:::

:::counterexample[합친 레지스터 전체의 변화]
$\beta_{00}$의 첫째 큐비트에 $e_0$을 $e_0$으로, $e_1$을 $-e_1$로 보내는 유니터리 사상을 쓰면 $\tfrac{1}{\sqrt{2}}(e_{00} - e_{11})$이 됩니다. 이것은 $\beta_{00}$과 직교하므로 두 큐비트를 함께 재면 확률 $1$로 가려낼 수 있습니다. 바뀌지 않는 것은 둘째 큐비트로 줄인 밀도작용소이지 합친 레지스터의 밀도작용소가 아닙니다.
:::

## 확인 질문

:::check[(1)의 식에서 $\sum_{a} K_a^*K_a = \mathsf{I}$라는 조건을 빼면 어떻게 될까요?]
증명에서 $\operatorname{tr}_X\bigl(\rho\,(\sum_a K_a^*K_a \otimes \mathsf{I})\bigr)$까지만 얻습니다. 예컨대 $\beta_{00}\beta_{00}^*$에 $K = e_0e_0^*$ 하나만 쓰면 왼쪽은 $\tfrac{1}{2}\,e_0e_0^*$가 되어 $\operatorname{tr}_X \rho = \tfrac{1}{2}\mathsf{I}$와 다릅니다. 결과 하나만 골라 남기는 것은 일반 측정이 아니기 때문입니다.
:::

:::check[$I = J = A = B = \{0, 1\}$에서 $(a, b) = (0, i)$이면 $1$, 아니면 $0$인 답의 확률표는 양자 전략에서 나올까요?]
나오지 않습니다. 둘째 사람의 답 $b = 0$의 확률 $\sum_a p(a, 0 \mid i, j)$는 $i = 0$이면 $1$이고 $i = 1$이면 $0$입니다. (3)에 어긋납니다. 둘째 사람이 상대의 질문 $i$를 늘 알아맞히는 표이기 때문입니다.
:::
