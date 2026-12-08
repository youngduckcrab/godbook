---
title: 펠 방정식의 양의 해는 수렴분수
title_en: Positive Solutions of Pell's Equation Are Convergents
aliases: [펠 방정식의 해와 수렴분수, 기본해를 연분수로 구하기, solutions of Pell's equation are convergents, computing the fundamental solution by continued fractions]
kind: theorem
field: number-theory
msc: ["11D09", "11A55"]
level: undergrad
summary: x² − dy² = ±1 의 양의 해 (x, y) 에서 x/y 는 |√d − x/y| < 1/(2y²) 을 만족하므로 르장드르의 수렴분수 판정에 의해 √d 의 수렴분수이고, x = p_n, y = q_n 이다. 그래서 x² − dy² = s 의 양의 해는 정확히 주기 끝의 수렴분수 (p_{mL−1}, q_{mL−1}) 가운데 (−1)^{mL} = s 인 것이고, 펠 방정식의 기본해는 L 이 짝수이면 (p_{L−1}, q_{L−1}), 홀수이면 (p_{2L−1}, q_{2L−1}) 이다.
requires: [prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, divisibility, greatest-common-divisor, rational-and-irrational-numbers, irrationality-of-square-root-of-nonsquare, continued-fraction-convergents, convergent-error-bounds, legendre-convergent-criterion, lagrange-continued-fraction-theorem, continued-fraction-of-square-root, square-root-convergent-norm-identity, floor-function, pell-equation, existence-of-pell-solutions, fundamental-solution-of-pell]
proof: full
sources:
  - ref: oi-wiki-continued-fraction-pell
    loc: "Pell 方程, 求解方法 절의 Pell 方程 소절, 定理와 증명, pell-equation.md:244–258; 마무리 문단, pell-equation.md:266; 示例, pell-equation.md:268–302; 负 Pell 方程 소절의 정리 증명, pell-equation.md:346"
    checked: original
    note: "출처 244행은 기본해가 주기 끝에 나온다는 것의 두 근거로 (가) 양의 해의 x/y 가 모두 √D 의 수렴분수라는 것과 (나) 주기 끝 말고는 Q_k = 1 인 곳이 없고 A_k, B_k 가 번호와 함께 커진다는 것을 든다. 246–247행의 定理는 x² − Dy² = N 의 양의 정수해에서 |N| < √D 이면 x/y 가 √D 의 수렴분수라고 진술한다. 이 항목의 (1)(2)는 N = ±1 인 경우이다. 출처의 증명(249–258행)은 N > 0 이면 x > y√D 에서 |x/y − √D| < 1/(2y²) 을 얻어 르장드르 판정을 쓰고, N < 0 이면 1/√D 에 대한 방정식으로 옮겨 같은 논법과 倒数定理(역수의 수렴분수)를 쓴다. 이 항목은 s = −1 인 경우도 y ≤ x 에서 x + y√d > 2y 를 얻어 √d 에 직접 르장드르 판정을 쓴다. 출처는 x/y 가 수렴분수라는 데서 (x, y) = (A_k, B_k) 로 넘어가며, 이 항목의 (1)(ii)의 gcd(x, y) = 1 이 그 근거이다. 266행은 ℓ 이 짝수이면 (A_{ℓ−1}, B_{ℓ−1}), 홀수이면 (A_{2ℓ−1}, B_{2ℓ−1}) 이 기본해라고 적는다(이 항목의 (4)). 예시 'd = 21: 여섯째 수렴분수가 기본해'의 표는 268–282행의 D = 14 의 표와 같은 발상이다(두 수 모두 ℓ 이 짝수이고 (A_{ℓ−1}, B_{ℓ−1}) 이 기본해이다). 반례 'd = 21 에서 수렴분수 5/1'처럼 ±1 이 아닌 값을 갖는 수렴분수는 268–302행의 표의 G² − DB² 열(D = 14 의 −5, 2, D = 41 의 −5, 5)에도 나온다. 확인 질문 'd = 2, 해 (1, 1) 에서 (1)과 (2)는 어떻게 되는가?'의 (1, 1) 은 346행이 x² − 2y² = −1 의 해로 드는 것과 같다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 절댓값은 [[absolute-value|절댓값]]의 것, $(-1)^k$는 [[power-of-a-real-number|실수의 거듭제곱]]의 것, $\gcd$는 [[greatest-common-divisor|최대공약수]]의 것이다. 펠 방정식, 음의 펠 방정식, 그 해와 양의 해는 [[pell-equation|펠 방정식]]의 것이고, 펠 방정식의 기본해는 [[fundamental-solution-of-pell|펠 방정식의 기본해]]의 것이다.

**설정.** $d$를 제곱수가 아닌 자연수라 하고, $a_0$, $\sqrt{d}$의 연분수 전개의 항 $a_k$, $(0, 1, d)$에서 시작한 $\sqrt{d}$의 $P_k$, $Q_k$, 가장 작은 주기 $L$, $p_k$, $q_k$($k \ge -1$)는 [[square-root-convergent-norm-identity|√d 의 수렴분수와 p² − dq²]]의 설정의 것이라 하자. $p_k$, $q_k$는 무리수 $\sqrt{d}$의 $p_k$, $q_k$([[convergent-error-bounds|수렴분수의 오차 어림]]의 것)와 같다. 아래에서 $s$는 $1$이거나 $-1$이다.

다음이 성립한다.

1. (해의 세 성질) $x$, $y$가 자연수이고 $x^2 - dy^2 = s$이면
   - (i) $y \le x$이다.
   - (ii) $\gcd(x, y) = 1$이다.
   - (iii) $\Bigl|\sqrt{d} - \dfrac{x}{y}\Bigr| < \dfrac{1}{2y^2}$이다.
2. (해는 수렴분수) $x$, $y$가 자연수이고 $x^2 - dy^2 = s$이면 $x = p_n$, $y = q_n$인 $0$ 이상인 정수 $n$이 있고, 그런 $n$은 모두 $L \mid n + 1$과 $s = (-1)^{n+1}$을 만족한다.
3. (양의 해 전체) $x^2 - dy^2 = s$의 양의 해는 정확히 $(p_{mL-1}, q_{mL-1})$($m$은 자연수이고 $(-1)^{mL} = s$)이다.
4. (펠 방정식의 기본해) $L$이 짝수이면 펠 방정식의 기본해는 $(p_{L-1}, q_{L-1})$이고, $L$이 홀수이면 $(p_{2L-1}, q_{2L-1})$이다.
:::

:::english
Arithmetic and order of real numbers are as in the entries on the arithmetic and order of real numbers, absolute values are as in the entry on absolute value, $(-1)^k$ is a power of a real number, and $\gcd$ is as in the entry on the greatest common divisor. Pell's equation, the negative Pell equation, their solutions and positive solutions are as in the entry on Pell's equation, and the fundamental solution of Pell's equation is as in the entry on it.

**Setting.** Let $d$ be a natural number that is not a perfect square, and let $a_0$, the terms $a_k$ of the continued fraction expansion of $\sqrt{d}$, the numbers $P_k$, $Q_k$ of $\sqrt{d}$ starting from $(0, 1, d)$, the least period $L$, and $p_k$, $q_k$ ($k \ge -1$) be as in the setting of the entry on convergents of $\sqrt{d}$ and $p^2 - dq^2$. The numbers $p_k$, $q_k$ are the $p_k$, $q_k$ of the irrational number $\sqrt{d}$ in the sense of the entry on error bounds for convergents. Below, $s$ is $1$ or $-1$.

The following hold.

1. (Three properties of solutions) If $x$, $y$ are natural numbers with $x^2 - dy^2 = s$, then
   - (i) $y \le x$;
   - (ii) $\gcd(x, y) = 1$;
   - (iii) $\Bigl|\sqrt{d} - \dfrac{x}{y}\Bigr| < \dfrac{1}{2y^2}$.
2. (Solutions are convergents) If $x$, $y$ are natural numbers with $x^2 - dy^2 = s$, then there is an integer $n \ge 0$ with $x = p_n$ and $y = q_n$, and every such $n$ satisfies $L \mid n + 1$ and $s = (-1)^{n+1}$.
3. (All positive solutions) The positive solutions of $x^2 - dy^2 = s$ are exactly the pairs $(p_{mL-1}, q_{mL-1})$ with $m$ a natural number and $(-1)^{mL} = s$.
4. (The fundamental solution of Pell's equation) If $L$ is even, the fundamental solution of Pell's equation is $(p_{L-1}, q_{L-1})$; if $L$ is odd, it is $(p_{2L-1}, q_{2L-1})$.
:::

## 직관

[[existence-of-pell-solutions|펠 방정식에 자명하지 않은 해가 있다]]는 주기가 끝나는 곳의 수렴분수에서 해를 찾았습니다. 이 항목은 거꾸로 **모든** 양의 해가 그곳에서만 나온다는 것을 보입니다. 그래서 연분수를 계산하는 것만으로 해를 빠짐없이 찾을 수 있고, 그 가운데 가장 작은 것이 펠 방정식의 기본해입니다.

열쇠는 두 단계입니다. 먼저 양의 해 $(x, y)$에서 $x - y\sqrt{d} = s/(x + y\sqrt{d})$이므로 $x/y$는 $\sqrt{d}$에 $1/(y(x + y\sqrt{d}))$만큼 가깝고, $x + y\sqrt{d} > 2y$이어서 이것은 $1/(2y^2)$보다 작습니다. 이만큼 가까운 분수는 [[legendre-convergent-criterion|르장드르의 수렴분수 판정]]에 의해 반드시 수렴분수입니다. 다음으로 $x$와 $y$는 서로소이므로 분수가 같을 뿐 아니라 분자와 분모가 그대로 $p_n$, $q_n$입니다. 그러면 [[square-root-convergent-norm-identity|√d 의 수렴분수와 p² − dq²]]의 노름 등식이 $p_n^2 - dq_n^2 = (-1)^{n+1}Q_{n+1}$이라고 말하므로, 값이 $\pm 1$이려면 $Q_{n+1} = 1$, 곧 $n + 1$이 $L$의 배수여야 합니다.

$x + y\sqrt{d} > 2y$에는 $y \le x$가 필요합니다. 음의 펠 방정식에서는 $x < y\sqrt{d}$이지만, $d \ge 2$이므로 $x^2 = dy^2 - 1 \ge 2y^2 - 1 \ge y^2$이어서 여전히 $y \le x$입니다. 등호는 $d = 2$, $(x, y) = (1, 1)$에서 나옵니다.

## 증명

:::idea
양의 해의 x/y 는 √d 와 1/(2y²) 보다 가깝다. 르장드르의 수렴분수 판정과 서로소에서 (x, y) = (p_n, q_n) 이고, 노름 등식의 값이 ±1 이 되는 번호는 주기의 배수에서 하나를 뺀 것뿐이다.
:::

:::hint
(1)(iii)은 $\sqrt{d} - \dfrac{x}{y} = \dfrac{-s}{y(x + y\sqrt{d})}$에서 시작한다. $\sqrt{d} > 1$과 (i)로 분모를 아래에서 누른다.
:::

:::proof
**쓰는 사실.** 정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이고, 정수의 합·차·곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (10)에 의해 정수 사이의 부등식은 정수로 읽으나 실수로 읽으나 같고, 그 번호는 "순서 (7)의 (iii)"처럼 짚는다. [[square-root-convergent-norm-identity|√d 의 수렴분수와 p² − dq²]]의 번호는 "노름 등식 (4)"처럼, [[existence-of-pell-solutions|펠 방정식에 자명하지 않은 해가 있다]]의 번호는 "존재 (2)"처럼 짚는다.

$\sqrt{d}$의 연분수 전개의 $a_0$은 $a_0 < \sqrt{d} < a_0 + 1$인 자연수이므로([[continued-fraction-of-square-root|√d 의 연분수]]의 설정) $1 \le a_0 < \sqrt{d}$이고, [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)과 (3)에 의해 $\sqrt{d}$는 무리수이고 $d \ge 2$이다. 설정의 마지막 문장은 두 항목이 모두 $\sqrt{d}$의 연분수 전개를 [[continued-fraction-convergents|수렴분수와 점화식]]의 (6)의 점화식에 넣어 $p_k$, $q_k$를 정한다는 것이다.

**(1)** (i) $x^2 = dy^2 + s \ge 2y^2 - 1$이다($d \ge 2$, $y^2 \ge 0$, $s \ge -1$). $y \ge 1$이므로 $y^2 \ge 1$이고 $2y^2 - 1 = y^2 + (y^2 - 1) \ge y^2$이다. 따라서 $x^2 \ge y^2$이고, $x$, $y$가 양수이므로 순서 (7)의 (iii)에 의해 $y \le x$이다.

(ii) $x$, $y$는 $0$이 아니므로 $g = \gcd(x, y)$가 있고, 최대공약수의 (i)에 의해 $g \ge 1$이다. $g$는 공약수이므로 $x = gu$, $y = gv$인 정수 $u$, $v$가 있고 $s = x^2 - dy^2 = g(ux - dvy)$이다. $ux - dvy$는 정수이므로 $g \mid s$이고, $s = \pm 1$이므로 $1 = g \cdot (s(ux - dvy))$에서 $g \mid 1$이다. [[prime-number|소수]]의 진술에 의해 자연수 $1$의 양의 약수 $g$는 $g \le 1$이므로 (L2)에 의해 $g = 1$이다.

(iii) $\alpha = x + y\sqrt{d}$라 하자. $x \ge 1$, $y \ge 1$이므로 $\alpha > 0$이고, 실수의 계산으로 $(x - y\sqrt{d})\alpha = x^2 - dy^2 = s$이므로 $x - y\sqrt{d} = s\alpha^{-1}$이다. 따라서
$$
\Bigl|\sqrt{d} - \frac{x}{y}\Bigr| = \frac{|x - y\sqrt{d}|}{y} = \frac{1}{y\alpha}
$$
이다($|s| = 1$). $\sqrt{d} > 1$이고 $y > 0$이므로 순서 (4)의 (i)에 의해 $y\sqrt{d} > y$이고, (i)에 의해 $x \ge y$이므로 순서 (2)의 (iv)에 의해 $\alpha = x + y\sqrt{d} > y + y = 2y$이다. $y > 0$이므로 $y\alpha > 2y^2 > 0$이고, 순서 (6)의 (ii)에 의해 $\dfrac{1}{y\alpha} < \dfrac{1}{2y^2}$이다.

**(2)** (1)에 의해 무리수 $\sqrt{d}$, 정수 $x$, 자연수 $y$가 [[legendre-convergent-criterion|르장드르의 수렴분수 판정]]의 가정을 만족하고 $\gcd(x, y) = 1$이므로, $x = p_n$이고 $y = q_n$인 $0$ 이상인 정수 $n$이 있다. 그런 $n$을 하나 잡자. 노름 등식 (1)을 $k = n + 1 \ge 1$에 쓰면 $s = x^2 - dy^2 = p_n^2 - dq_n^2$은 $1$ 또는 $-1$이므로, 노름 등식 (4)에 의해 $L \mid n + 1$이고 $p_n^2 - dq_n^2 = (-1)^{n+1}$이다. 따라서 $s = (-1)^{n+1}$이다.

**(3)** $m$이 자연수이고 $(-1)^{mL} = s$이면 존재 (2)에 의해 $p_{mL-1}$, $q_{mL-1}$은 자연수이고 $p_{mL-1}^2 - dq_{mL-1}^2 = (-1)^{mL} = s$이므로 $(p_{mL-1}, q_{mL-1})$은 양의 해이다. 거꾸로 $(x, y)$가 양의 해이면 (2)에 의해 $x = p_n$, $y = q_n$, $L \mid n + 1$, $s = (-1)^{n+1}$인 $0$ 이상인 정수 $n$이 있다. $n + 1 = Lm$인 정수 $m$이 있고, $Lm = n + 1 \ge 1 > 0$이며 $L > 0$이므로 $m > 0$이다(만약 $m \le 0$이면 (Z2)에 의해 $Lm \le 0$). 따라서 $m$은 자연수이고 $n = mL - 1$, $(-1)^{mL} = s$이다.

**(4)** 먼저 홀짝을 정리한다. $m$이 짝수이면 $m = 2c$이고 $mL = 2(cL)$이므로 $mL$은 짝수이다. $m = 2c + 1$이고 $L = 2e + 1$이면 $mL = 2(2ce + c + e) + 1$은 홀수이다. $L = 2e$이면 $mL = 2(me)$는 짝수이다. 짝수이면서 홀수인 정수는 없다(짝수와 홀수의 진술). 따라서 $L$이 짝수이면 모든 자연수 $m$에서 $mL$은 짝수이고, $L$이 홀수이면 $mL$이 짝수인 것은 정확히 $m$이 짝수일 때이다. [[power-of-a-real-number|실수의 거듭제곱]]의 (5)에 의해 $(-1)^{mL} = 1$인 것은 정확히 $mL$이 짝수일 때이다(짝수이면 $1$, 홀수이면 $-1 \ne 1$).

$L$이 짝수라 하자. (3)에 의해 펠 방정식의 양의 해는 정확히 $(p_{mL-1}, q_{mL-1})$($m$은 자연수)이다. 자연수 $m \ge 2$이면 존재 (4)에 의해 $p_{L-1} < p_{mL-1}$이므로, 모든 양의 해 $(x, y)$에서 $p_{L-1} \le x$이다. $(p_{L-1}, q_{L-1})$은 $m = 1$로 둔 양의 해이므로 기본해의 정의에 의해 펠 방정식의 기본해이다.

$L$이 홀수라 하자. (3)에 의해 펠 방정식의 양의 해는 정확히 $(p_{mL-1}, q_{mL-1})$($m$은 짝수인 자연수)이다. 짝수인 자연수 $m$은 $m = 2c$($c$는 자연수 — $c \le 0$이면 $m \le 0$)이고, $c \ge 2$이면 $2 < m$이므로 존재 (4)에 의해 $p_{2L-1} < p_{mL-1}$이다. 따라서 모든 양의 해 $(x, y)$에서 $p_{2L-1} \le x$이고, $(p_{2L-1}, q_{2L-1})$은 $m = 2$로 둔 양의 해이므로 펠 방정식의 기본해이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = 21: 여섯째 수렴분수가 기본해]
$16 < 21 < 25$이므로 $a_0 = 4$입니다. [[lagrange-continued-fraction-theorem|라그랑주의 연분수 정리]]의 (2)의 점화식으로 계산하면

| $k$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|---|
| $P_k$ | $0$ | $4$ | $1$ | $3$ | $3$ | $1$ | $4$ |
| $Q_k$ | $1$ | $5$ | $4$ | $3$ | $4$ | $5$ | $1$ |
| $a_k$ | $4$ | $1$ | $1$ | $2$ | $1$ | $1$ | $8$ |
| $p_k$ | $4$ | $5$ | $9$ | $23$ | $32$ | $55$ | |
| $q_k$ | $1$ | $1$ | $2$ | $5$ | $7$ | $12$ | |

이고, $a_1, \dots, a_5$는 $2a_0 = 8$이 아니고 $a_6 = 8$이므로 [[continued-fraction-of-square-root|√d 의 연분수]]의 (3)에 의해 $L = 6$입니다. $L$이 짝수이므로 (4)에 의해 펠 방정식의 기본해는 $(p_5, q_5) = (55, 12)$이고, $55^2 - 21 \cdot 12^2 = 3025 - 3024 = 1$입니다. 주기 안의 수렴분수에서는 $p_{k-1}^2 - 21q_{k-1}^2$이 $k = 1, \dots, 5$에서 차례로 $-5$, $4$, $-3$, $4$, $-5$로, $(-1)^kQ_k$와 같습니다. $L$이 짝수이므로 (3)에 의해 음의 펠 방정식 $x^2 - 21y^2 = -1$의 양의 해는 없고, [[pell-equation|펠 방정식]]의 (5)에 의해 해도 없습니다.
:::

:::counterexample[d = 21 에서 수렴분수 5/1]
(2)의 거꾸로, 곧 "$\sqrt{d}$의 수렴분수의 분자와 분모는 $\pm 1$의 해"는 성립하지 않을 수 있습니다. $d = 21$에서 $p_1/q_1 = 5/1$은 수렴분수이지만 $5^2 - 21 \cdot 1^2 = 4$입니다. 노름 등식의 값 $(-1)^{n+1}Q_{n+1}$에서 $Q_2 = 4 \ne 1$이기 때문이고, (2)대로 $\pm 1$이 나오는 것은 $n + 1$이 $L = 6$의 배수일 때뿐입니다.
:::

## 확인 질문

:::check[d = 12 의 펠 방정식의 기본해를 연분수로 구하면?]
$9 < 12 < 16$이므로 $a_0 = 3$입니다. $P_1 = 3$, $Q_1 = (12 - 9)/1 = 3$, $a_1 = \lfloor (3 + \sqrt{12})/3 \rfloor = 2$이고, $P_2 = 2 \cdot 3 - 3 = 3$, $Q_2 = (12 - 9)/3 = 1$, $a_2 = \lfloor 3 + \sqrt{12} \rfloor = 6 = 2a_0$이므로 $L = 2$입니다. $L$이 짝수이므로 (4)에 의해 기본해는 $(p_1, q_1)$이고, $p_1 = a_1a_0 + 1 = 7$, $q_1 = a_1 = 2$입니다. $49 - 12 \cdot 4 = 1$입니다.
:::

:::check[d = 2, 해 (1, 1) 에서 (1)과 (2)는 어떻게 되는가?]
$1 - 2 = -1$이므로 $(1, 1)$은 음의 펠 방정식의 양의 해입니다. (1)(i)의 등호 $y = x$가 이 경우입니다. (iii)은 $|\sqrt{2} - 1| = \sqrt{2} - 1 < 1/2$입니다($\sqrt{2} < 3/2$). $a_0 = 1$이고 $P_1 = 1$, $Q_1 = (2 - 1)/1 = 1$, $a_1 = \lfloor 1 + \sqrt{2} \rfloor = 2 = 2a_0$이므로 $L = 1$이고, $p_0 = a_0 = 1$, $q_0 = 1$이므로 (2)의 $n$은 $0$입니다. $L = 1$이 $n + 1 = 1$을 나누고 $(-1)^{n+1} = -1$입니다.
:::
