---
title: 치렐손 한계
title_en: Tsirelson's Bound
aliases: [Tsirelson bound, Tsirelson's inequality, Cirel'son bound, 치렐손 부등식, 치렐슨 한계]
kind: theorem
field: quantum-theory
msc: ["81P40", "81P68"]
level: undergrad
summary: "CHSH 놀이의 모든 양자 전략에서 네 기댓값의 합의 절댓값이 2√2 이하이고 성공 확률이 ½+√2/4 이하임을 증명한다. 레지스터의 크기에는 제한이 없다. 네 기댓값을 노름이 1인 벡터의 내적으로 읽고 코시–슈바르츠 부등식과 평행사변형 법칙을 쓴다. 이 한계는 큐비트 하나씩을 나누어 가진 전략이 이룬다."
requires: [two-player-game-strategies, chsh-game-classical-bound, chsh-game-quantum-strategy, quantum-state-vector, observable-and-expectation, joint-register, pauli-and-hadamard-operators, complex-inner-product-space, norm-in-complex-inner-product-space, complex-cauchy-schwarz-inequality, square-root-exists]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 4, 4.3 The CHSH game, p.118"
    checked: original
    note: "출처는 어떤 얽힌 상태와 측정을 골라도 앞에서 구한 성공 확률보다 나을 수 없다는 것을 치렐손의 부등식이라는 이름으로 증명 없이 적는다. 이 항목의 (3)의 위쪽 한계이다."
  - ref: de-wolf-quantum-computing
    loc: "17.2절 CHSH: Clauser-Horne-Shimony-Holt, p.148; 17장 연습문제 7, pp.152–153"
    checked: original
    note: "p.148 은 한계를 말하고, EPR 쌍 하나보다 많은 얽힘을 써도 마찬가지라고 적으며 연습문제 7 을 가리킨다. 첫째 확인 질문과 같은 내용이다. 연습문제는 네 기댓값의 합을 주는 작용소의 제곱을 계산하고 그 기댓값을 어림하는 길로 단계를 나눈다. 성공 확률을 이 합으로 적는 (b)는 이 항목이 인용하는 CHSH 부등식의 (1)과 같은 식이다. 이 항목은 작용소를 제곱하지 않고 네 벡터의 내적에 평행사변형 법칙을 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
양자 전략, 답의 확률표 $p$, 성공 확률 $s_G(p)$, $E_{ij}(p)$는 [[two-player-game-strategies|두 사람 협력 놀이와 전략]]의 것이고, CHSH 놀이 $G$와 CHSH 합 $K(p)$는 [[chsh-game-classical-bound|CHSH 부등식]]의 것이다. 복소 내적공간은 [[complex-inner-product-space|복소 내적과 복소 내적공간]], 노름은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], $\sqrt{2}$는 [[square-root-exists|제곱근의 존재]]의 것이다.

1. (네 벡터의 부등식) $V$가 복소 내적공간이고 $a_0, a_1, b_0, b_1 \in V$의 노름이 모두 $1$ 이하이면
   $$
   \begin{aligned}
   -2\sqrt{2} \le \operatorname{Re}\bigl(&\langle a_0, b_0 \rangle + \langle a_0, b_1 \rangle \\
   &+ \langle a_1, b_0 \rangle - \langle a_1, b_1 \rangle\bigr) \\
   &\le 2\sqrt{2}
   \end{aligned}
   $$
   이다.
2. (CHSH 합의 한계) CHSH 놀이의 모든 양자 전략의 확률표 $p$에서 $-2\sqrt{2} \le K(p) \le 2\sqrt{2}$이다. 두 사람의 레지스터 $X$, $Y$의 원소의 개수에는 제한이 없다.
3. (성공 확률의 한계) CHSH 놀이의 모든 양자 전략의 확률표 $p$에서
   $$
   \tfrac{1}{2} - \tfrac{\sqrt{2}}{4} \le s_G(p) \le \tfrac{1}{2} + \tfrac{\sqrt{2}}{4}
   $$
   이다. 특히 $s_G(p) < 1$이다.
4. (한계에 이름) $|X| = |Y| = 2$인 양자 전략 가운데 (2)와 (3)의 위쪽 등호를 이루는 것이 있고 아래쪽 등호를 이루는 것이 있다. 곧 CHSH 놀이의 양자 전략의 성공 확률 가운데 가장 큰 것은 $\tfrac{1}{2} + \tfrac{\sqrt{2}}{4}$이고 가장 작은 것은 $\tfrac{1}{2} - \tfrac{\sqrt{2}}{4}$이다.
:::

:::english
Quantum strategies, tables of answer probabilities $p$, the success probability $s_G(p)$ and $E_{ij}(p)$ are as in the item on two-player cooperative games and strategies; the CHSH game $G$ and the CHSH sum $K(p)$ are as in the item on the CHSH inequality. Complex inner product spaces, their norm and $\sqrt{2}$ have their usual meaning.

1. (An inequality for four vectors) If $V$ is a complex inner product space and $a_0, a_1, b_0, b_1 \in V$ all have norm at most $1$, then
   $$
   \begin{aligned}
   -2\sqrt{2} \le \operatorname{Re}\bigl(&\langle a_0, b_0 \rangle + \langle a_0, b_1 \rangle \\
   &+ \langle a_1, b_0 \rangle - \langle a_1, b_1 \rangle\bigr) \\
   &\le 2\sqrt{2} .
   \end{aligned}
   $$
2. (Bound for the CHSH sum) For the table $p$ of every quantum strategy for the CHSH game, $-2\sqrt{2} \le K(p) \le 2\sqrt{2}$. There is no restriction on the numbers of elements of the registers $X$, $Y$ of the two players.
3. (Bound for the success probability) For the table $p$ of every quantum strategy for the CHSH game,
   $$
   \tfrac{1}{2} - \tfrac{\sqrt{2}}{4} \le s_G(p) \le \tfrac{1}{2} + \tfrac{\sqrt{2}}{4} .
   $$
   In particular $s_G(p) < 1$.
4. (The bounds are attained) Among the quantum strategies with $|X| = |Y| = 2$ there is one attaining the upper equalities in (2) and (3), and there is one attaining the lower equalities. That is, the largest success probability of a quantum strategy for the CHSH game is $\tfrac{1}{2} + \tfrac{\sqrt{2}}{4}$ and the smallest is $\tfrac{1}{2} - \tfrac{\sqrt{2}}{4}$.
:::

## 직관

결정적 전략에서는 $1$이나 $-1$인 수 $\beta_0$, $\beta_1$에 대하여 $\beta_0 + \beta_1$과 $\beta_0 - \beta_1$ 가운데 하나가 $0$이었습니다. 양자 전략에서는 수 대신 노름이 $1$인 벡터 $b_0$, $b_1$이 그 자리에 옵니다. 벡터는 비스듬히 놓일 수 있으므로 $b_0 + b_1$과 $b_0 - b_1$이 둘 다 $0$이 아닐 수 있습니다. 둘은 $b_0$, $b_1$을 두 변으로 하는 평행사변형의 두 대각선입니다. 대각선의 길이의 제곱의 합은 언제나 $4$이므로, 둘을 함께 길게 할 수는 없습니다. 길이의 합은 두 대각선이 똑같이 $\sqrt{2}$일 때 가장 커서 $2\sqrt{2}$입니다.

이 논법에는 벡터가 어느 공간에 있는지가 나오지 않습니다. 그래서 두 사람이 아무리 큰 레지스터를 나누어 가져도 같은 한계가 적용됩니다.

이 항목은 사영 측정과 상태벡터로 정의한 양자 전략에 관한 정리입니다. 공유 난수의 한계 $\tfrac{3}{4}$과 이 한계 사이의 값이 실험에서 나오는지, 그것이 자연에 관하여 무엇을 뜻하는지는 물리학의 물음이고 이 강의에서 증명하지 않습니다.

## 증명

:::idea
네 내적을 $\langle a_0, b_0 + b_1 \rangle + \langle a_1, b_0 - b_1 \rangle$로 묶고 코시–슈바르츠 부등식을 쓴다. 남는 $\lVert b_0 + b_1 \rVert + \lVert b_0 - b_1 \rVert$는 평행사변형 법칙으로 어림한다.
:::

:::hint
$\lVert a_0 \rVert \le 1$이면 $\operatorname{Re}\langle a_0, b_0 + b_1 \rangle$는 무엇보다 클 수 없는가?
:::

:::hint
$r^2 + s^2 \le 4$인 실수 $r$, $s$에서 $r + s$는 얼마까지 커질 수 있는가? $(r - s)^2 \ge 0$을 써 보라.
:::

:::hint
양자 전략의 $E_{ij}$를 $\pm 1$ 관측량을 한쪽씩 쓴 두 벡터의 내적으로 적어 보라.
:::

:::proof
**(1)** 괄호 안의 복소수를 $z$라 하자. 내적은 둘째 자리에서 합을 보존하고 차도 보존하므로
$$
z = \langle a_0, b_0 + b_1 \rangle + \langle a_1, b_0 - b_1 \rangle
$$
이다. $r = \lVert b_0 + b_1 \rVert$, $s = \lVert b_0 - b_1 \rVert$로 두자. [[complex-cauchy-schwarz-inequality|복소 내적공간의 코시–슈바르츠 부등식]]의 (2)에 의해 $\operatorname{Re}\langle a_0, b_0 + b_1 \rangle \le \lVert a_0 \rVert\, r \le r$이고 $\operatorname{Re}\langle a_1, b_0 - b_1 \rangle \le \lVert a_1 \rVert\, s \le s$이므로 $\operatorname{Re} z \le r + s$이다.

복소 내적공간의 노름의 (7), 곧 평행사변형 법칙에 의해
$$
r^2 + s^2 = 2\bigl(\lVert b_0 \rVert^2 + \lVert b_1 \rVert^2\bigr) \le 4
$$
이다. $(r + s)^2 = 2(r^2 + s^2) - (r - s)^2$이므로 $(r + s)^2 \le 8 = (2\sqrt{2})^2$이다. $r + s \ge 0$이고 $2\sqrt{2} > 0$이므로 제곱근의 존재의 (2)에 의해 $r + s \le 2\sqrt{2}$이다. 따라서 $\operatorname{Re} z \le 2\sqrt{2}$이다.

$a_0$, $a_1$을 $-a_0$, $-a_1$로 바꾸어도 노름은 $1$ 이하이고 $z$는 $-z$로 바뀐다. 지금 보인 것을 여기에 쓰면 $-\operatorname{Re} z \le 2\sqrt{2}$이다.

**(2)** $p$가 상태벡터 $\psi$와 사영 측정 $(P^i_a)$, $(Q^j_b)$로 된 양자 전략의 확률표라 하자. $A_i = P^i_0 - P^i_1$, $B_j = Q^j_0 - Q^j_1$이고
$$
\begin{aligned}
a_i &= (A_i \otimes \mathsf{I})\psi, \\
b_j &= (\mathsf{I} \otimes B_j)\psi
\end{aligned}
$$
로 두자. 두 사람 협력 놀이와 전략의 (4)의 (iii)에 의해 네 벡터는 $\mathbb{C}^{X \times Y}$의 [[quantum-state-vector|상태벡터]]이므로 노름이 $1$이고, $E_{ij}(p) = \langle a_i, b_j \rangle$이다. 왼쪽의 $E_{ij}(p)$는 확률에 $1$이나 $-1$을 곱해 더한 실수이다. 따라서 네 내적은 모두 실수이고, $K(p)$는 (1)의 괄호 안의 수이며 그 실수부와 같다. (1)을 $V = \mathbb{C}^{X \times Y}$에 쓴다.

**(3)** CHSH 부등식의 (1)에 의해 $s_G(p) = \tfrac{1}{2} + \tfrac{1}{8}K(p)$이고 $\tfrac{1}{8} \cdot 2\sqrt{2} = \tfrac{\sqrt{2}}{4}$이므로 (2)에서 나온다. $2 < 4$이므로 $\sqrt{2} < 2$이고, $\tfrac{1}{2} + \tfrac{\sqrt{2}}{4} < 1$이다.

**(4)** [[chsh-game-quantum-strategy|CHSH 놀이의 양자 전략]]의 (2)와 (3)의 전략이 위쪽 등호를, 그 항목의 (4)의 전략이 아래쪽 등호를 이룬다. 두 전략의 레지스터는 모두 큐비트이다.
:::

## 예시와 반례

:::example[한계를 이루는 전략의 두 대각선]
CHSH 놀이의 양자 전략에서 쓴 $B_0 = \tfrac{1}{\sqrt{2}}(\mathsf{Z} + \mathsf{X})$, $B_1 = \tfrac{1}{\sqrt{2}}(\mathsf{Z} - \mathsf{X})$를 증명에 넣어 봅시다. $B_0 + B_1 = \sqrt{2}\,\mathsf{Z}$이고 $B_0 - B_1 = \sqrt{2}\,\mathsf{X}$이므로 $b_0 + b_1 = \sqrt{2}\,(\mathsf{I} \otimes \mathsf{Z})\beta_{00}$, $b_0 - b_1 = \sqrt{2}\,(\mathsf{I} \otimes \mathsf{X})\beta_{00}$입니다. [[pauli-and-hadamard-operators|파울리 작용소]]는 유니터리 사상이므로 두 벡터의 노름은 모두 $\sqrt{2}$입니다. 두 대각선의 길이가 같아 $r + s = 2\sqrt{2}$가 됩니다. 또 $A_0 = \mathsf{Z}$이고 $(\mathsf{Z} \otimes \mathsf{I})\beta_{00} = (\mathsf{I} \otimes \mathsf{Z})\beta_{00}$이므로 $b_0 + b_1 = \sqrt{2}\,a_0$이고, 같은 방법으로 $b_0 - b_1 = \sqrt{2}\,a_1$입니다. 코시–슈바르츠 부등식을 쓴 두 곳에서도 등호가 성립합니다.
:::

:::example[한 사람이 질문을 무시할 때]
양자 전략에서 첫째 사람이 질문과 상관없이 같은 관측량을 재면, 곧 $A_0 = A_1$이면 $E_{0j} = E_{1j}$이므로 $K(p) = 2E_{00}(p)$입니다. $E_{00}(p) \le 1$이므로 $K(p) \le 2$이고 성공 확률은 $\tfrac{3}{4}$ 이하입니다. 어떤 상태벡터를 나누어 가졌든 공유 난수의 한계를 넘지 못합니다. $\tfrac{3}{4}$을 넘으려면 첫째 사람이 질문에 따라 다른 관측량을 재어야 합니다.
:::

:::counterexample[상대의 질문을 드러내지 않아도 양자 전략이 아닌 표]
$p(a, b \mid i, j)$를 $a + b = ij$이면 $\tfrac{1}{2}$, 아니면 $0$으로 둔 답의 확률표에서는 CHSH 합이 $4$이고 성공 확률이 $1$입니다. (3)에 의해 이 표는 어떤 양자 전략의 확률표도 아닙니다. 그런데 질문이 무엇이든 두 사람은 저마다 $0$과 $1$을 $\tfrac{1}{2}$씩의 확률로 답합니다. 각자의 답의 확률이 상대의 질문에 따라 달라지지 않는다는 조건만으로는 양자 전략의 확률표라고 말할 수 없습니다.
:::

## 확인 질문

:::check[두 사람이 큐비트를 백 개씩 나누어 가지면 CHSH 놀이의 성공 확률을 더 높일 수 있을까요?]
없습니다. (3)은 레지스터의 크기와 상관없이 성립하고, (4)에 의해 큐비트 하나씩으로 이미 한계에 이릅니다.
:::

:::check[두 사람이 공유 난수로 여러 양자 전략 가운데 하나를 골라 쓰면 한계를 넘을 수 있을까요?]
없습니다. 난수 $\omega$가 정하는 양자 전략의 성공 확률을 $s_\omega$라 하면, 전체의 성공 확률은 확률 $m(\omega)$를 곱한 $s_\omega$의 합입니다. (3)에 의해 $s_\omega$가 모두 $\tfrac{1}{2} + \tfrac{\sqrt{2}}{4}$ 이하이므로 그 평균도 그 이하입니다.
:::
