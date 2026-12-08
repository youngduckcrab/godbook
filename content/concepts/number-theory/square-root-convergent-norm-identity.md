---
title: √d 의 수렴분수와 p² − dq²
title_en: Convergents of √d and p² − dq²
aliases: [√d 의 수렴분수의 노름, 수렴분수의 노름 등식, p_k² − d q_k², norm of convergents of square root, convergents of square root of d and Q_k]
kind: theorem
field: number-theory
msc: ["11A55", "11D09"]
level: undergrad
summary: √d 의 수렴분수의 분자와 분모 p_k, q_k 와 라그랑주의 점화식의 Q_k 사이에 0 이상인 모든 k 에서 p_{k−1}² − d q_{k−1}² = (−1)^k Q_k 가 성립한다. Q_k 는 늘 양수이고, k ≥ 1 이면 Q_k = 1 인 것은 정확히 √d 의 가장 작은 주기 L 이 k 를 나눌 때이다. 그래서 p_{k−1}² − d q_{k−1}² 이 ±1 인 것은 L | k 일 때뿐이고 그 값은 (−1)^k 이다.
requires: [prime-number, real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, divisibility, continued-fraction-convergents, convergent-determinant-identity, infinite-continued-fraction, continued-fraction-tail, irrationality-of-square-root-of-nonsquare, quadratic-field-in-reals, lagrange-continued-fraction-theorem, reduced-quadratic-irrational, continued-fraction-of-square-root]
proof: full
sources:
  - ref: oi-wiki-continued-fraction-pell
    loc: "Pell 方程, 求解方法 절, PQa 算法 소절의 定理와 증명, pell-equation.md:139–227; Pell 方程 소절, pell-equation.md:232–242와 示例 268–302, 둘째 定理와 증명, pell-equation.md:260–264"
    checked: original
    note: "출처의 定理(171–178행)는 (P_0 + √D)/Q_0 의 수렴분수의 분자와 분모 A_k, B_k(A_{−1} = 1, A_{−2} = 0, B_{−1} = 0, B_{−2} = 1)와 G_k = Q_0A_k − P_0B_k 에 대하여 G_{k−1}² − DB_{k−1}² = (−1)^kQ_0Q_k 를 진술한다. P_0 = 0, Q_0 = 1 로 두면 G_k = A_k 이고 이 항목의 (1)의 둘째 식이 된다. 출처의 A_k, B_k 는 이 사이트의 p_k, q_k 와 같은 번호를 쓴다(A_{−1} = p_{−1} = 1). 출처의 증명(180–212행)은 꼬리 공식에 ω_k = (P_k + √D)/Q_k 를 넣고 유리 부분과 무리 부분을 비교해 G_{k−1} = P_kB_{k−1} + Q_kB_{k−2}, DB_{k−1} = P_kG_{k−1} + Q_kG_{k−2} 를 얻은 뒤 수렴분수의 차의 공식으로 맺는다. 이 항목의 (1)의 증명이 P_0 = 0, Q_0 = 1 에서 같은 길을 가며, 그 두 식을 (1)의 첫째 식으로 진술한다. 출처는 A_{−2} = 0, B_{−2} = 1 까지 정해 두므로(161행) 그 증명은 k = 0 에서도 통한다. 이 사이트의 p_k, q_k 는 k ≥ −1 에서만 정해지므로, 이 항목은 (1)의 첫째 식을 k ≥ 1 에서 진술하고 둘째 식의 k = 0 은 p_{−1} = 1, q_{−1} = 0 으로 따로 확인한다. Pell 方程 소절(234–242행)은 (P_0, Q_0, D) = (0, 1, D) 에서 (−1)^kQ_k = 1 이면 (A_{k−1}, B_{k−1}) 이 펠 방정식의 해이고, 주기 ℓ 번째 완전몫이 ⌊√D⌋ + √D 여서 Q_ℓ = 1 이므로 ℓ 이 짝수이면 (A_{ℓ−1}, B_{ℓ−1}), 홀수이면 (A_{2ℓ−1}, B_{2ℓ−1}) 이 해라고 적는다. 이 항목의 (4)가 그 근거가 되는 등식이다. 둘째 定理(260–264행)는 Q_k = 1 이면 ℓ 이 k 를 나눈다는 것을 진술하고 증명한다. 이 항목의 (3)의 ⇒ 방향이 그것이고, ⇐ 방향은 같은 문서의 242행의 Q_ℓ = 1 을 주기로 넓힌 것이다. 예시 '$\\sqrt{29}$에서 $p_{k-1}^2 - 29 q_{k-1}^2$'의 표는 출처의 示例(268–302행)가 D = 14, 41 에서 k, P, Q, a, A, B, G, G² − DB² 를 늘어놓는 표와 같은 발상이고, D = 41 은 이 예처럼 주기 ℓ = 3 이 홀수여서 G_2² − 41B_2² = −1, G_5² − 41B_5² = 1 이다. 반례 '$\\sqrt{d}$가 아닌 $2 + \\sqrt{7}$에서는 등식이 맞지 않는다'가 쓰는 p_0 − 2q_0 은 출처 172행의 G_k = Q_0A_k − P_0B_k 에서 (P_0, Q_0) = (2, 1) 로 둔 것이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, $(-1)^k$는 [[power-of-a-real-number|실수의 거듭제곱]]의 것, $L \mid k$는 [[divisibility|나누어떨어짐 (약수와 배수)]]의 것이다. 무한 단순 연분수와 그 수렴분수의 분자와 분모 $p_k$, $q_k$($k \ge -1$)는 [[infinite-continued-fraction|무한 단순 연분수]]와 [[continued-fraction-convergents|수렴분수와 점화식]]의 (6)의 것이고, 완전몫 $r_k$는 [[continued-fraction-tail|연분수의 꼬리와 완전몫]]의 것이다.

**설정.** $d$를 제곱수가 아닌 자연수라 하고, $a_0$, $\sqrt{d}$의 연분수 전개의 항 $a_k$와 완전몫 $r_k$, $(0, 1, d)$에서 시작한 $\sqrt{d}$의 $P_k$, $Q_k$, 그리고 가장 작은 주기 $L$은 [[continued-fraction-of-square-root|√d 의 연분수]]의 설정과 (3)의 것이라 하자. $p_k$, $q_k$는 $\sqrt{d}$의 연분수 전개의 것이다. 따라서 $p_{-1} = 1$, $q_{-1} = 0$, $p_0 = a_0$, $q_0 = 1$이다.

다음이 성립한다.

1. (노름 등식) $1$ 이상인 모든 $k$에서
   $$
   \begin{aligned}
   p_{k-1} &= P_k q_{k-1} + Q_k q_{k-2}, \\
   d q_{k-1} &= P_k p_{k-1} + Q_k p_{k-2}
   \end{aligned}
   $$
   이다. $0$ 이상인 모든 $k$에서
   $$
   p_{k-1}^2 - d q_{k-1}^2 = (-1)^k Q_k
   $$
   이다. 같은 말로, $-1$ 이상인 모든 $k$에서 $p_k^2 - d q_k^2 = (-1)^{k+1} Q_{k+1}$이다.
2. ($Q_k$의 범위) $0$ 이상인 모든 $k$에서 $Q_k \ge 1$이고, 특히 $Q_k \ne -1$이다. $Q_0 = 1$이고, $k \ge 1$이면 $1 \le Q_k \le 2a_0$이다.
3. ($Q_k = 1$인 번호) $k \ge 1$이면, $Q_k = 1$인 것은 정확히 $L \mid k$일 때이다. $k = 0$이면 $Q_0 = 1$이고 $L \mid 0$이다. 따라서 $0$ 이상인 모든 $k$에서 $Q_k = 1$인 것은 정확히 $L \mid k$일 때이다.
4. (값이 $\pm 1$인 번호) $k \ge 1$이라 하자. $p_{k-1}^2 - d q_{k-1}^2$이 $1$ 또는 $-1$인 것은 정확히 $L \mid k$일 때이고, 그때
   $$
   p_{k-1}^2 - d q_{k-1}^2 = (-1)^k
   $$
   이며 $p_{k-1}$, $q_{k-1}$은 자연수이다. 특히 $p_{L-1}^2 - d q_{L-1}^2 = (-1)^L$이고 $p_{2L-1}^2 - d q_{2L-1}^2 = 1$이다.
:::

:::english
Arithmetic and order of real numbers are those of [[real-number-arithmetic]], [[real-order-axioms]] and [[order-properties-of-reals]], $(-1)^k$ is that of [[power-of-a-real-number]], and $L \mid k$ is that of [[divisibility]]. Infinite simple continued fractions and the numerators and denominators $p_k$, $q_k$ ($k \ge -1$) of their convergents are those of [[infinite-continued-fraction]] and (6) of [[continued-fraction-convergents]], and complete quotients $r_k$ are those of [[continued-fraction-tail]].

**Setting.** Let $d$ be a natural number that is not a perfect square, and let $a_0$, the terms $a_k$ and complete quotients $r_k$ of the continued fraction expansion of $\sqrt{d}$, the $P_k$, $Q_k$ of $\sqrt{d}$ starting from $(0, 1, d)$, and the least period $L$ be as in the setting and (3) of [[continued-fraction-of-square-root]]. Let $p_k$, $q_k$ be those of the continued fraction expansion of $\sqrt{d}$. Thus $p_{-1} = 1$, $q_{-1} = 0$, $p_0 = a_0$, $q_0 = 1$.

Then:

1. (Norm identity) For every $k \ge 1$,
   $$
   \begin{aligned}
   p_{k-1} &= P_k q_{k-1} + Q_k q_{k-2}, \\
   d q_{k-1} &= P_k p_{k-1} + Q_k p_{k-2}.
   \end{aligned}
   $$
   For every $k \ge 0$,
   $$
   p_{k-1}^2 - d q_{k-1}^2 = (-1)^k Q_k.
   $$
   Equivalently, $p_k^2 - d q_k^2 = (-1)^{k+1} Q_{k+1}$ for every $k \ge -1$.
2. (Range of $Q_k$) $Q_k \ge 1$ for every $k \ge 0$; in particular $Q_k \ne -1$. $Q_0 = 1$, and $1 \le Q_k \le 2a_0$ for $k \ge 1$.
3. (Indices with $Q_k = 1$) For $k \ge 1$, $Q_k = 1$ if and only if $L \mid k$. For $k = 0$, $Q_0 = 1$ and $L \mid 0$. Hence $Q_k = 1$ if and only if $L \mid k$, for every $k \ge 0$.
4. (Indices with value $\pm 1$) Let $k \ge 1$. Then $p_{k-1}^2 - d q_{k-1}^2$ equals $1$ or $-1$ if and only if $L \mid k$, and in that case
   $$
   p_{k-1}^2 - d q_{k-1}^2 = (-1)^k
   $$
   and $p_{k-1}$, $q_{k-1}$ are natural numbers. In particular $p_{L-1}^2 - d q_{L-1}^2 = (-1)^L$ and $p_{2L-1}^2 - d q_{2L-1}^2 = 1$.
:::

## 직관

수렴분수 $\dfrac{p_{k-1}}{q_{k-1}}$은 $\sqrt{d}$에 가까우므로 $p_{k-1} - q_{k-1}\sqrt{d}$는 작고, 그래서 정수 $p_{k-1}^2 - d q_{k-1}^2 = (p_{k-1} - q_{k-1}\sqrt{d})(p_{k-1} + q_{k-1}\sqrt{d})$도 작게 머뭅니다. (1)은 그 값이 정확히 무엇인지 말합니다. 완전몫 $r_k = \dfrac{P_k + \sqrt{d}}{Q_k}$의 분모 $Q_k$에 부호 $(-1)^k$를 붙인 것입니다. 부호가 번갈아 바뀌는 것은 수렴분수가 $\sqrt{d}$의 양쪽을 번갈아 오가기 때문이고, $Q_k$가 나오는 것은 꼬리 공식 $\sqrt{d} = \dfrac{r_k p_{k-1} + p_{k-2}}{r_k q_{k-1} + q_{k-2}}$에 $r_k$를 넣고 유리 부분과 $\sqrt{d}$의 계수를 맞대면 $Q_k$가 수렴분수의 차의 공식 $p_{k-1}q_{k-2} - p_{k-2}q_{k-1} = (-1)^k$와 곱해져 나오기 때문입니다.

[[continued-fraction-of-square-root|√d 의 연분수]]에 의해 $k \ge 1$에서 $Q_k$는 $1$과 $2a_0$ 사이의 자연수이고, $Q_k = 1$은 완전몫이 $a_0 + \sqrt{d}$로 돌아오는 자리, 곧 한 주기가 끝나는 자리입니다. 그래서 $p^2 - dq^2$이 $\pm 1$이 되는 수렴분수는 주기의 끝에서만 나오고, 그 부호는 번호의 홀짝으로 정해집니다. 펠 방정식의 해를 찾는 6단원이 이 사실에서 출발합니다.

## 증명

:::idea
(1)은 [[continued-fraction-tail|연분수의 꼬리와 완전몫]]의 (4)의 꼬리 공식에 $r_k = \dfrac{P_k + \sqrt{d}}{Q_k}$를 넣고 [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 (1)로 유리 부분과 $\sqrt{d}$의 계수를 비교한 뒤 [[convergent-determinant-identity|수렴분수의 행렬식 항등식과 기약성]]의 (1)을 쓴다. (2)–(4)는 √d 의 연분수의 (2)와 (3)이다.
:::

:::hint
$p_{k-1} \cdot (\text{첫째 식}) - q_{k-1} \cdot (\text{둘째 식})$을 계산하면 $Q_k$의 계수가 $p_{k-1}q_{k-2} - p_{k-2}q_{k-1}$이 된다.
:::

:::proof
**쓰는 사실.** 정수의 성질 (Z1)은 [[prime-number|소수]]의 진술에서 받아들인 것이고, 정수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]의 (10)에 의해 실수의 부등식으로 쓴다. [[continued-fraction-convergents|수렴분수와 점화식]]의 (6)에 의해 $p_k$, $q_k$($k \ge -1$)는 정수이고, $0 \le j \le m$인 $p_j$, $q_j$는 유한 연분수 $a_0, \dots, a_m$의 것과 같으므로, 유한 연분수에 대한 사실을 그대로 쓴다.

**(1)의 첫째 식.** $k \ge 1$이라 하자. [[continued-fraction-tail|연분수의 꼬리와 완전몫]]의 (4)에 의해 $E = r_k q_{k-1} + q_{k-2} > 0$이고 $\sqrt{d} = \dfrac{r_k p_{k-1} + p_{k-2}}{E}$이다. 곧 $\sqrt{d}\,(r_k q_{k-1} + q_{k-2}) = r_k p_{k-1} + p_{k-2}$이다. $r_k = \dfrac{P_k + \sqrt{d}}{Q_k}$이고 $Q_k \ne 0$이므로 양변에 $Q_k$를 곱하면
$$
\begin{aligned}
&\sqrt{d}\,\bigl((P_k + \sqrt{d}) q_{k-1} + Q_k q_{k-2}\bigr) \\
&\quad = (P_k + \sqrt{d}) p_{k-1} + Q_k p_{k-2}
\end{aligned}
$$
이다. $\sqrt{d}\sqrt{d} = d$이므로 왼쪽은 $d q_{k-1} + (P_k q_{k-1} + Q_k q_{k-2})\sqrt{d}$이고, 오른쪽은 $(P_k p_{k-1} + Q_k p_{k-2}) + p_{k-1}\sqrt{d}$이다. 네 수 $d q_{k-1}$, $P_k q_{k-1} + Q_k q_{k-2}$, $P_k p_{k-1} + Q_k p_{k-2}$, $p_{k-1}$은 정수이므로 유리수이고, [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 (1)에 의해 $\mathbb{Q}(\sqrt{d})$의 원소를 $x + y\sqrt{d}$($x$, $y$는 유리수)로 쓰는 방법은 하나뿐이다. 따라서
$$
\begin{aligned}
d q_{k-1} &= P_k p_{k-1} + Q_k p_{k-2}, \\
p_{k-1} &= P_k q_{k-1} + Q_k q_{k-2}
\end{aligned}
$$
이다.

**(1)의 둘째 식.** $k = 0$이면 $p_{-1}^2 - d q_{-1}^2 = 1 - 0 = 1$이고 $(-1)^0 Q_0 = 1$이다. $k \ge 1$이면 위의 둘째 식에 $p_{k-1}$을, 첫째 식에 $q_{k-1}$을 곱해 빼면
$$
\begin{aligned}
&p_{k-1}^2 - d q_{k-1}^2 \\
&\quad = (P_k q_{k-1} + Q_k q_{k-2}) p_{k-1} \\
&\qquad - (P_k p_{k-1} + Q_k p_{k-2}) q_{k-1} \\
&\quad = Q_k\,(p_{k-1} q_{k-2} - p_{k-2} q_{k-1})
\end{aligned}
$$
이다. [[convergent-determinant-identity|수렴분수의 행렬식 항등식과 기약성]]의 (1)을 유한 연분수 $a_0, \dots, a_{k-1}$과 번호 $k - 1$에 쓰면 $p_{k-1} q_{k-2} - p_{k-2} q_{k-1} = (-1)^{(k-1)+1} = (-1)^k$이다. 따라서 $p_{k-1}^2 - d q_{k-1}^2 = (-1)^k Q_k$이다. 마지막 문장은 $k$를 $k + 1$로 바꾼 것이다($k \ge -1$이면 $k + 1 \ge 0$이다).

**(2)** $Q_0 = 1$이다. $k \ge 1$이면 [[continued-fraction-of-square-root|√d 의 연분수]]의 (2)에 의해 $1 \le Q_k \le 2a_0$이다. 어느 경우든 $Q_k \ge 1 > -1$이므로 $Q_k \ne -1$이다.

**(3)** $k \ge 1$이면 √d 의 연분수의 (2)에 의해 $Q_k = 1$인 것은 $r_k = a_0 + \sqrt{d}$인 것과 같고, 그 (3)에 의해 이것은 $L \mid k$인 것과 같다. $k = 0$이면 $Q_0 = 1$이고 $0 = 0 \cdot L$이므로 $L \mid 0$이다.

**(4)** $k \ge 1$이라 하자. (1)에 의해 $p_{k-1}^2 - d q_{k-1}^2 = (-1)^k Q_k$이고, (2)에 의해 $Q_k \ge 1$이다. $(-1)^k$는 $1$ 또는 $-1$이므로, 이 값이 $1$ 또는 $-1$인 것은 정확히 $Q_k = 1$일 때이다($Q_k \ge 2$이면 그 값은 $Q_k$ 또는 $-Q_k$이고 $1$도 $-1$도 아니다). (3)에 의해 이것은 $L \mid k$인 것과 같고, 그때 값은 $(-1)^k$이다. $k - 1 \ge 0$이고 $a_0$은 자연수이므로 수렴분수와 점화식의 (2)에 의해 $p_{k-1} > 0$이고 $q_{k-1} > 0$이며, 정수이므로 (Z1)에 의해 자연수이다. $L \mid L$, $L \mid 2L$이고 $(-1)^{2L} = 1$이므로 마지막 문장이 나온다. $\blacksquare$
:::

## 예시와 반례

:::example[$\sqrt{29}$에서 $p_{k-1}^2 - 29 q_{k-1}^2$]
$\sqrt{29} = [5; \overline{2, 1, 1, 2, 10}]$이고 $L = 5$입니다. 점화식으로 계산한 값은 다음과 같습니다.

| $k$ | $p_{k-1}$ | $q_{k-1}$ | $p_{k-1}^2 - 29 q_{k-1}^2$ | $Q_k$ |
|---|---|---|---|---|
| $0$ | $1$ | $0$ | $1$ | $1$ |
| $1$ | $5$ | $1$ | $-4$ | $4$ |
| $2$ | $11$ | $2$ | $5$ | $5$ |
| $3$ | $16$ | $3$ | $-5$ | $5$ |
| $4$ | $27$ | $5$ | $4$ | $4$ |
| $5$ | $70$ | $13$ | $-1$ | $1$ |
| $10$ | $9801$ | $1820$ | $1$ | $1$ |

$k = 1, \dots, 4$에서 값의 절댓값은 $Q_k \ge 2$이고, $\pm 1$은 $L = 5$의 배수 $k = 5$, $k = 10$에서 처음 나옵니다. $L$이 홀수이므로 $k = 5$에서는 $(-1)^5 = -1$이고, $70^2 - 29 \cdot 13^2 = 4900 - 4901 = -1$입니다. $k = 2L = 10$에서 $9801^2 - 29 \cdot 1820^2 = 96059601 - 96059600 = 1$입니다.
:::

:::counterexample[$\sqrt{d}$가 아닌 $2 + \sqrt{7}$에서는 등식이 맞지 않는다]
(1)의 등식은 $P_0 = 0$, $Q_0 = 1$인 $\sqrt{d}$에 대한 것입니다. $2 + \sqrt{7} = [\overline{4; 1, 1, 1}]$은 $(2, 1, 7)$에서 시작하고 $P_1 = 4 \cdot 1 - 2 = 2$, $Q_1 = \dfrac{7 - 4}{1} = 3$입니다. 그런데 $p_0 = 4$, $q_0 = 1$에서 $p_0^2 - 7 q_0^2 = 16 - 7 = 9$이어서 $(-1)^1 Q_1 = -3$과 다릅니다. 이 수에서는 $p_0 - 2q_0 = 2$로 바꾼 $2^2 - 7 \cdot 1^2 = -3$이 $(-1)^1 Q_1$과 같습니다. 아래 역사와 맥락의 일반형은 $p_{k-1}$ 자리에 $Q_0 p_{k-1} - P_0 q_{k-1}$을 둡니다.
:::

## 역사와 맥락

OI Wiki의 펠 방정식 문서는 표준꼴 $\dfrac{P_0 + \sqrt{D}}{Q_0}$의 연분수를 계산하는 점화식을 "PQa 알고리즘"이라 부르고, 그 수렴분수에 대한 이 항목의 일반형 $(Q_0 p_{k-1} - P_0 q_{k-1})^2 - D q_{k-1}^2 = (-1)^k Q_0 Q_k$를 펠 방정식과 일반화된 펠 방정식 $x^2 - Dy^2 = N$을 푸는 중심 도구로 쓴다. 이 항목은 $\sqrt{d}$, 곧 $(P_0, Q_0) = (0, 1)$인 경우만 다룬다.

## 확인 질문

:::check[$\sqrt{19}$에서 $p_5^2 - 19 q_5^2$은?]
$\sqrt{19} = [4; \overline{2, 1, 3, 1, 2, 8}]$이고 $L = 6$입니다. (1)의 마지막 문장을 $k = 5$에 쓰면 $p_5^2 - 19 q_5^2 = (-1)^6 Q_6 = Q_6$이고, $6 = L$이므로 (3)에 의해 $Q_6 = 1$입니다. 실제로 $p_5 = 170$, $q_5 = 39$이고 $170^2 - 19 \cdot 39^2 = 28900 - 28899 = 1$입니다.
:::

:::check[$\sqrt{10}$에서 $p_k^2 - 10 q_k^2$의 부호는?]
$\sqrt{10} = [3; \overline{6}]$이므로 $L = 1$이고, (3)에 의해 모든 $k \ge 0$에서 $Q_k = 1$입니다. (1)에 의해 $p_k^2 - 10 q_k^2 = (-1)^{k+1}$이어서 $k$가 짝수이면 $-1$, 홀수이면 $1$입니다. $p_0 = 3$, $q_0 = 1$에서 $9 - 10 = -1$이고, $p_1 = 19$, $q_1 = 6$에서 $361 - 360 = 1$입니다.
:::
