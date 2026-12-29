---
title: CHSH 놀이의 양자 전략
title_en: A Quantum Strategy for the CHSH Game
aliases: [CHSH quantum strategy, CHSH 게임의 양자 전략, CHSH 부등식의 위반, violation of the CHSH inequality, quantum nonlocality]
kind: theorem
field: quantum-theory
msc: ["81P40", "81P68"]
level: undergrad
summary: "벨 상태벡터를 나누어 가진 두 사람이 큐비트마다 두 관측량 가운데 하나를 재는 CHSH 놀이의 전략을 적는다. 네 기댓값을 대각합으로 계산하여 어느 질문에서나 이길 확률이 ½+√2/4, 곧 π/8의 코사인의 제곱이고, 공유 난수 전략의 한계 3/4보다 큼을 증명한다."
requires: [two-player-game-strategies, chsh-game-classical-bound, quantum-register, quantum-state-vector, projective-measurement, observable-and-expectation, pauli-and-hadamard-operators, joint-register, vector-operator-correspondence, partial-measurement-of-a-joint-register, bell-basis, rank-one-operators, complex-self-adjoint-map, trace-of-linear-map-over-a-field, square-root-exists, cosine-and-sine, trigonometric-addition-formulas, trigonometric-values-and-pi-estimates]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 4, 4.3 The CHSH game, CHSH game strategy, pp.111–118; Geometric picture, pp.118–122; Lesson 7, Spectral theorem, Example 2, p.187"
    checked: original
    note: "출처는 벨 상태를 나누어 갖고 질문에 따라 정한 각만큼 큐비트를 돌린 뒤 기준 측정으로 재는 전략을 적는다. 각은 첫째 사람이 0, π/4, 둘째 사람이 π/8, −π/8 이고, 이 항목의 관측량 Z, X, (Z+X)/√2, (Z−X)/√2 를 재는 것과 같다. pp.115–118 은 질문마다 네 답의 확률을 코사인으로 계산하여 이길 확률이 모두 같음을 보인다. 이 항목은 관측량의 대각합으로 계산한다. pp.118–122 는 두 사람이 재는 기저를 각으로 나타내고 답이 같을 확률을 두 각의 차이의 코사인의 제곱으로 적는다. p.187 은 아다마르 행렬의 스펙트럼 분해를 각 π/8 의 벡터로 적는다. 예시 '둘째 사람이 재는 기저를 각으로 적기'와 겹친다."
  - ref: de-wolf-quantum-computing
    loc: "17.2절 CHSH: Clauser-Horne-Shimony-Holt, pp.147–148"
    checked: original
    note: "출처의 전략은 (e₀₀ − e₁₁)/√2 에서 시작하고 다른 각을 쓴다. 네 질문에서 이길 확률이 모두 cos(π/8)의 제곱이라는 결론은 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
양자 전략, 답의 확률표 $p$, $s_G(p)$, $E_{ij}(p)$는 [[two-player-game-strategies|두 사람 협력 놀이와 전략]]의 것이고, CHSH 놀이 $G$와 CHSH 합 $K(p)$는 [[chsh-game-classical-bound|CHSH 부등식]]의 것이다. $\mathsf{I}$와 작용소는 [[quantum-register|레지스터와 상태공간]], $\mathsf{X}$, $\mathsf{Z}$, $\mathsf{H}$는 [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]], $\pm 1$ 관측량은 [[observable-and-expectation|관측량과 기댓값]], $\beta_{00}$은 [[bell-basis|벨 상태벡터]]의 것이다. $\sqrt{2}$는 [[square-root-exists|제곱근의 존재]]의 것이고, $\cos$는 [[cosine-and-sine|코사인과 사인]]의 것이다.

**전략.** 두 사람이 큐비트 $X = Y = \mathbb{Z}_2$를 하나씩 갖고 $X \times Y$의 상태벡터는 $\beta_{00}$이다. 첫째 사람은 질문 $i$를 받으면 $X$에서 $A_i$를, 둘째 사람은 질문 $j$를 받으면 $Y$에서 $B_j$를 잰다. 여기서
$$
\begin{aligned}
A_0 &= \mathsf{Z}, & B_0 &= \tfrac{1}{\sqrt{2}}(\mathsf{Z} + \mathsf{X}), \\
A_1 &= \mathsf{X}, & B_1 &= \tfrac{1}{\sqrt{2}}(\mathsf{Z} - \mathsf{X})
\end{aligned}
$$
이다. 두 사람 모두 결과가 $1$이면 $0$, $-1$이면 $1$이라고 답한다.

다음이 성립한다.

1. (양자 전략이다) $A_0$, $A_1$, $B_0$, $B_1$은 $\pm 1$ 관측량이고 $B_0 = \mathsf{H}$, $B_1 = \mathsf{Z}\mathsf{H}\mathsf{Z}$이다. 따라서 두 사람 협력 놀이와 전략의 (4)의 (iv)에 의해 위의 것은 양자 전략이다. 그 확률표를 $p$라 하자.
2. (기댓값) $E_{00}(p) = E_{01}(p) = E_{10}(p) = \tfrac{1}{\sqrt{2}}$이고 $E_{11}(p) = -\tfrac{1}{\sqrt{2}}$이다. 따라서 $K(p) = 2\sqrt{2}$이다.
3. (이길 확률) 모든 $a, b, i, j \in \mathbb{Z}_2$에서 $p(a, b \mid i, j)$는 $a + b = ij$이면 $\tfrac{1}{8}(2 + \sqrt{2})$이고 아니면 $\tfrac{1}{8}(2 - \sqrt{2})$이다. 네 질문 $(i, j)$ 어느 것에서나 이기는 답이 나올 확률은 $\tfrac{1}{2} + \tfrac{\sqrt{2}}{4}$이고
   $$
   \begin{aligned}
   s_G(p) &= \tfrac{1}{2} + \tfrac{\sqrt{2}}{4} \\
   &= (\cos(\pi/8))^2 > \tfrac{3}{4}
   \end{aligned}
   $$
   이다. 특히 $p$는 어떤 공유 난수 전략의 확률표도 아니다.
4. (부호를 바꾼 전략) $B_0$, $B_1$을 $-B_0$, $-B_1$로 바꾸어도 양자 전략이고, 그 확률표 $p'$에서 $K(p') = -2\sqrt{2}$, $s_G(p') = \tfrac{1}{2} - \tfrac{\sqrt{2}}{4}$이다.
:::

:::english
Quantum strategies, tables of answer probabilities $p$, $s_G(p)$ and $E_{ij}(p)$ are as in the item on two-player cooperative games and strategies; the CHSH game $G$ and the CHSH sum $K(p)$ are as in the item on the CHSH inequality. $\mathsf{I}$ and operators are as in the item on registers and state spaces; $\mathsf{X}$, $\mathsf{Z}$, $\mathsf{H}$ are the Pauli and Hadamard operators; $\pm 1$ observables are as in the item on observables, and $\beta_{00}$ is as in the item on Bell state vectors. The number $\sqrt{2}$ and the function $\cos$ have their usual meaning.

**The strategy.** The two players hold one qubit each, $X = Y = \mathbb{Z}_2$, and the state vector of $X \times Y$ is $\beta_{00}$. On the question $i$ the first player measures $A_i$ on $X$, and on the question $j$ the second player measures $B_j$ on $Y$, where
$$
\begin{aligned}
A_0 &= \mathsf{Z}, & B_0 &= \tfrac{1}{\sqrt{2}}(\mathsf{Z} + \mathsf{X}), \\
A_1 &= \mathsf{X}, & B_1 &= \tfrac{1}{\sqrt{2}}(\mathsf{Z} - \mathsf{X}) .
\end{aligned}
$$
Both players answer $0$ if the outcome is $1$ and $1$ if the outcome is $-1$.

The following hold.

1. (This is a quantum strategy) $A_0$, $A_1$, $B_0$, $B_1$ are $\pm 1$ observables, $B_0 = \mathsf{H}$ and $B_1 = \mathsf{Z}\mathsf{H}\mathsf{Z}$. Hence, by (4)(iv) of the item on two-player cooperative games and strategies, the above is a quantum strategy. Let $p$ be its table.
2. (Expectations) $E_{00}(p) = E_{01}(p) = E_{10}(p) = \tfrac{1}{\sqrt{2}}$ and $E_{11}(p) = -\tfrac{1}{\sqrt{2}}$. Hence $K(p) = 2\sqrt{2}$.
3. (Probability of winning) For all $a, b, i, j \in \mathbb{Z}_2$, $p(a, b \mid i, j)$ is $\tfrac{1}{8}(2 + \sqrt{2})$ if $a + b = ij$ and $\tfrac{1}{8}(2 - \sqrt{2})$ otherwise. For each of the four pairs of questions $(i, j)$ the probability that the answers win is $\tfrac{1}{2} + \tfrac{\sqrt{2}}{4}$, and
   $$
   \begin{aligned}
   s_G(p) &= \tfrac{1}{2} + \tfrac{\sqrt{2}}{4} \\
   &= (\cos(\pi/8))^2 > \tfrac{3}{4} .
   \end{aligned}
   $$
   In particular $p$ is not the table of any shared randomness strategy.
4. (The strategy with signs changed) If $B_0$, $B_1$ are replaced by $-B_0$, $-B_1$, the result is again a quantum strategy, and for its table $p'$ we have $K(p') = -2\sqrt{2}$ and $s_G(p') = \tfrac{1}{2} - \tfrac{\sqrt{2}}{4}$.
:::

## 직관

[[bell-basis|벨 상태벡터]] $\beta_{00}$을 나누어 가진 두 사람이 같은 관측량 $\mathsf{Z}$를 재면 답이 늘 같고, $\mathsf{X}$를 재어도 늘 같습니다. 한 사람이 $\mathsf{Z}$, 다른 사람이 $\mathsf{X}$를 재면 같을 확률이 반반입니다. 둘째 사람은 $\mathsf{Z}$와 $\mathsf{X}$의 중간인 $B_0$을 고릅니다. 그러면 첫째 사람이 어느 쪽을 재든 꽤 높은 확률로 답이 같습니다. $B_1$은 $\mathsf{Z}$와는 $B_0$만큼 가깝고 $\mathsf{X}$와는 반대쪽에 있습니다. 그래서 질문 $(1, 1)$에서만 답이 다르기 쉬운데, 이것이 바로 놀이가 바라는 것입니다.

결정적 전략은 네 질문 가운데 하나를 포기하고 셋을 확실히 이깁니다. 이 양자 전략은 어느 질문도 확실히 이기지 못하는 대신 네 질문에서 똑같이 약 $0.854$의 확률로 이깁니다.

## 증명

:::idea
$\beta_{00}$에서 $A \otimes B$의 기댓값은 $\tfrac{1}{2}\operatorname{tr}(AB^T)$이다. 파울리 작용소의 곱의 대각합만 알면 네 기댓값이 나온다. 답의 확률 하나하나는 두 사영을 $\mathsf{I}$와 관측량으로 풀어 계산한다.
:::

:::hint
$\operatorname{tr}(\mathsf{Z}\mathsf{Z})$, $\operatorname{tr}(\mathsf{Z}\mathsf{X})$, $\operatorname{tr}(\mathsf{X}\mathsf{X})$는 각각 얼마인가?
:::

:::hint
$\tfrac{1}{2}(\mathsf{I} + (-1)^aA_i) \otimes \tfrac{1}{2}(\mathsf{I} + (-1)^bB_j)$를 네 항으로 풀면 $\beta_{00}$에서 항마다 기댓값은 얼마인가?
:::

:::proof
파울리 작용소와 아다마르 작용소를 **P**, 두 사람 협력 놀이와 전략을 **T** 로 줄여 쓴다.

**(1)** P 의 (1)에 의해 $\mathsf{Z}$, $\mathsf{X}$, $\mathsf{H}$는 자기수반이고 제곱이 $\mathsf{I}$이므로 $\pm 1$ 관측량이다. P 의 (3)에 의해 $B_0 = \mathsf{H}$이다. P 의 (2)에 의해 $\mathsf{Z}\mathsf{X}\mathsf{Z} = -\mathsf{X}\mathsf{Z}\mathsf{Z} = -\mathsf{X}$이므로
$$
\begin{aligned}
\mathsf{Z}\mathsf{H}\mathsf{Z} &= \tfrac{1}{\sqrt{2}}(\mathsf{Z}\mathsf{X}\mathsf{Z} + \mathsf{Z}\mathsf{Z}\mathsf{Z}) \\
&= \tfrac{1}{\sqrt{2}}(\mathsf{Z} - \mathsf{X}) = B_1
\end{aligned}
$$
이다. $B_1$은 자기수반 작용소의 실수 계수 일차결합이므로 [[complex-self-adjoint-map|자기수반]]이고, $B_1B_1 = \mathsf{Z}\mathsf{H}\mathsf{Z}\mathsf{Z}\mathsf{H}\mathsf{Z} = \mathsf{I}$이므로 $\pm 1$ 관측량이다. 답 $a$는 결과 $(-1)^a$에 해당하므로 그 사영은 $P^i_a = \tfrac{1}{2}(\mathsf{I} + (-1)^aA_i)$이고 $Q^j_b = \tfrac{1}{2}(\mathsf{I} + (-1)^bB_j)$이다. T 의 (4)의 (iv)를 쓴다.

**(2)** 행렬을 보면 $\mathsf{X}^T = \mathsf{X}$이고 $\mathsf{Z}^T = \mathsf{Z}$이므로 $B_j^T = B_j$이다. T 의 (4)의 (iii)과 [[vector-operator-correspondence|벡터와 작용소의 대응]]의 (4)의 (iv)에 의해
$$
\begin{aligned}
E_{ij}(p) &= \langle (A_i \otimes B_j)\beta_{00}, \beta_{00} \rangle \\
&= \tfrac{1}{2}\operatorname{tr}(A_iB_j)
\end{aligned}
$$
이다. P 의 (4)에 의해 $\operatorname{tr}(\mathsf{Z}\mathsf{Z}) = \operatorname{tr}(\mathsf{X}\mathsf{X}) = 2$이고 $\operatorname{tr}(\mathsf{Z}\mathsf{X}) = \operatorname{tr}(\mathsf{X}\mathsf{Z}) = 0$이다. [[trace-of-linear-map-over-a-field|대각합]]은 선형이므로 $\operatorname{tr}(A_0B_0) = \operatorname{tr}(A_0B_1) = \operatorname{tr}(A_1B_0) = \tfrac{2}{\sqrt{2}}$이고 $\operatorname{tr}(A_1B_1) = -\tfrac{2}{\sqrt{2}}$이다. 이것이 네 기댓값을 준다. $K(p) = \tfrac{4}{\sqrt{2}} = 2\sqrt{2}$이다.

**(3)** T 의 (1)의 (i)에 의해 $p(a, b \mid i, j) = \langle (P^i_a \otimes Q^j_b)\beta_{00}, \beta_{00} \rangle$이다. $P^i_a \otimes Q^j_b$를 풀면
$$
\begin{aligned}
\tfrac{1}{4}\bigl(&\mathsf{I} \otimes \mathsf{I} + (-1)^aA_i \otimes \mathsf{I} \\
&+ (-1)^b\,\mathsf{I} \otimes B_j \\
&+ (-1)^{a+b}A_i \otimes B_j\bigr)
\end{aligned}
$$
이다([[joint-register|합친 레지스터와 텐서곱]]의 (2)의 (ii)). $\operatorname{tr} \mathsf{X} = \operatorname{tr} \mathsf{Z} = 0$이므로 $\operatorname{tr} A_i = \operatorname{tr} B_j = 0$이고, (2)와 같은 식에 의해 가운데 두 항의 기댓값은 $\tfrac{1}{2}\operatorname{tr} A_i = 0$, $\tfrac{1}{2}\operatorname{tr} B_j = 0$이다. 따라서
$$
p(a, b \mid i, j) = \tfrac{1}{4}\bigl(1 + (-1)^{a+b}E_{ij}(p)\bigr)
$$
이다. (2)에 의해 $E_{ij}(p) = (-1)^{ij}\tfrac{\sqrt{2}}{2}$이므로 $a + b = ij$이면 이 값은 $\tfrac{1}{4}(1 + \tfrac{\sqrt{2}}{2}) = \tfrac{1}{8}(2 + \sqrt{2})$이고, 아니면 $\tfrac{1}{8}(2 - \sqrt{2})$이다. 질문마다 $a + b = ij$인 쌍은 두 개이므로 이길 확률은 $\tfrac{1}{4}(2 + \sqrt{2}) = \tfrac{1}{2} + \tfrac{\sqrt{2}}{4}$이다. 네 값의 평균인 $s_G(p)$도 같다.

[[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 $(\cos(\pi/8))^2 = \tfrac{1}{2}(1 + \cos(\pi/4))$이고, [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π의 어림]]의 (1)에 의해 $\cos(\pi/4) = \tfrac{\sqrt{2}}{2}$이므로 이 수는 $\tfrac{1}{2} + \tfrac{\sqrt{2}}{4}$이다. $1 < 2$이므로 $1 < \sqrt{2}$이고 $\tfrac{1}{2} + \tfrac{\sqrt{2}}{4} > \tfrac{3}{4}$이다. CHSH 부등식의 (3)에 의해 공유 난수 전략의 성공 확률은 $\tfrac{3}{4}$ 이하이므로 $p$는 공유 난수 전략의 확률표가 아니다.

**(4)** $-B_j$도 자기수반이고 제곱이 $\mathsf{I}$이므로 $\pm 1$ 관측량이다. (2)의 식에서 네 기댓값의 부호가 모두 바뀌므로 $K(p') = -2\sqrt{2}$이고, CHSH 부등식의 (1)에 의해 $s_G(p') = \tfrac{1}{2} - \tfrac{2\sqrt{2}}{8}$이다.
:::

## 예시와 반례

:::example[둘째 사람이 재는 기저를 각으로 적기]
$v_\theta = \cos\theta\, e_0 + \sin\theta\, e_1$이라 합시다. $B_0$을 재어 답이 $0$인 사영은 $Q^0_0 = \tfrac{1}{2}(\mathsf{I} + \mathsf{H})$이고, 그 대각성분은 $\tfrac{1}{2} \pm \tfrac{\sqrt{2}}{4}$, 나머지 두 성분은 $\tfrac{\sqrt{2}}{4}$입니다. 배각 공식에 의해 이 값들은 $(\cos(\pi/8))^2$, $(\sin(\pi/8))^2$, $\cos(\pi/8)\sin(\pi/8)$입니다. 곧 $Q^0_0 = v_{\pi/8}v_{\pi/8}^*$입니다([[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]]의 (1)). 마찬가지로 $B_1$에서 답이 $0$인 사영은 $v_{-\pi/8}v_{-\pi/8}^*$이고, 첫째 사람은 $\mathsf{Z}$에서 $v_0v_0^*$, $\mathsf{X}$에서 $v_{\pi/4}v_{\pi/4}^*$입니다. 네 각을 늘어놓으면 $-\tfrac{\pi}{8}, 0, \tfrac{\pi}{8}, \tfrac{\pi}{4}$이고, 이웃한 두 각은 늘 $\tfrac{\pi}{8}$만큼 떨어져 있습니다. 질문 $(1, 1)$에서 쓰는 두 각 $\tfrac{\pi}{4}$와 $-\tfrac{\pi}{8}$만 멀리 떨어져 있습니다.
:::

:::counterexample[벨 상태벡터를 나누어 갖기만 해서는 나아지지 않음]
같은 $\beta_{00}$에서 둘째 사람도 첫째 사람처럼 $B_0 = \mathsf{Z}$, $B_1 = \mathsf{X}$를 잰다고 합시다. $E_{00} = E_{11} = 1$이고 $E_{01} = E_{10} = 0$이므로 $K = 1 + 0 + 0 - 1 = 0$이고 성공 확률은 $\tfrac{1}{2}$입니다. "늘 $0$이라고 답한다"는 약속보다 못합니다. 얽힌 상태벡터만으로는 모자라고, 재는 관측량을 놀이에 맞게 골라야 합니다.
:::

## 확인 질문

:::check[두 사람 가운데 누가 먼저 재는지에 따라 이길 확률이 달라질까요?]
달라지지 않습니다. [[partial-measurement-of-a-joint-register|일부 레지스터의 측정]]의 (2)의 (i)에 의해 결과의 쌍 $(a, b)$의 확률은 어느 쪽을 먼저 재든 $\lVert (P^i_a \otimes Q^j_b)\beta_{00} \rVert^2$입니다. 그래서 순서를 맞추려고 연락할 필요도 없습니다.
:::

:::check[이 전략에서 첫째 사람이 자기 답만 보고 둘째 사람이 받은 질문을 짐작할 수 있을까요?]
없습니다. (3)에서 $a$를 정하고 $b$에 관하여 더하면 $\tfrac{1}{8}(2 + \sqrt{2}) + \tfrac{1}{8}(2 - \sqrt{2}) = \tfrac{1}{2}$입니다. 첫째 사람의 답은 $i$와 $j$가 무엇이든 $0$과 $1$이 반반입니다. 두 답을 한자리에 모아 견주어야 상관이 보입니다.
:::
