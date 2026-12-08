---
title: 음의 펠 방정식
title_en: The Negative Pell Equation
aliases: [음의 펠 방정식의 해, x² − dy² = −1, negative Pell equation, solvability of the negative Pell equation, x^2 - dy^2 = -1]
kind: theorem
field: number-theory
msc: ["11D09", "11A55"]
level: undergrad
summary: 음의 펠 방정식 x² − dy² = −1 에 해가 있는 것은 정확히 √d 의 연분수의 가장 작은 주기 L 이 홀수일 때이다. 그때 η = p_{L−1} + q_{L−1}√d 는 가장 작은 양의 해에 해당하고, η² 이 펠 방정식의 기본해에 해당하며, x² − dy² = ±1 의 양의 해는 정확히 η 의 거듭제곱(홀수 번째가 −1, 짝수 번째가 +1)이다. 해가 있으면 d 는 4 의 배수가 아니고 d 의 홀수인 소인수는 모두 4 로 나눈 나머지가 1 이지만, d = 34 처럼 이 조건을 만족해도 해가 없을 수 있다.
requires: [prime-number, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, floor-function, divisibility, congruence-modulo-n, euclids-lemma, quadratic-residue, legendre-symbol-of-minus-one, irrationality-of-square-root-of-nonsquare, quadratic-field-in-reals, real-quadratic-integers, lagrange-continued-fraction-theorem, continued-fraction-of-square-root, square-root-convergent-norm-identity, pell-equation, existence-of-pell-solutions, fundamental-solution-of-pell, structure-of-pell-solutions, pell-solutions-are-convergents]
proof: full
sources:
  - ref: oi-wiki-continued-fraction-pell
    loc: "Pell 方程, 求解方法 절의 负 Pell 方程 소절, pell-equation.md:304–353; 连分数, 纯循环连分数 소절의 例子：√74 的连分数展开 끝 문단, continued-fraction.md:1705"
    checked: original
    note: "출처 306행은 음의 펠 방정식의 해도 √D 의 수렴분수이고 (−1)^kQ_k = −1 인 곳, 곧 주기 끝에서만 나오므로 해가 있는 것은 정확히 순환마디의 길이 ℓ 이 홀수일 때이고 (A_{ℓ−1}, B_{ℓ−1}) 이 음의 펠 방정식의 기본해라고 적는다(이 항목의 (1)과 (2)(i)). 310–317행의 定理는 음의 펠 방정식의 기본해 (x₁, y₁) 에 대하여 x² − Dy² = ±1 의 모든 정수해가 x + y√D = ±(x₁ + y₁√D)^k(k ∈ ℤ)인 (x, y) 의 집합에 속하고 (x₁ + y₁√D)² 에 해당하는 해가 펠 방정식의 기본해라고 진술하며, 319–324행이 그것을 증명한다. 이 항목의 (2)(ii)(iii)은 양의 해만, 자연수 지수로 진술한다. 326–338행은 (A_{ℓ−1} + B_{ℓ−1}√D)^k = A_{kℓ−1} + B_{kℓ−1}√D 이고 k 가 홀수이면 음의 펠 방정식, 짝수이면 펠 방정식의 해라고 적는다. 342–343행의 定理는 해가 있으면 4 ∤ D 이고 D 에 4k + 3 꼴의 소인수가 없다는 것(이 항목의 (3))과, D = 2 이거나 D 가 4k + 1 꼴의 소수이면 해가 있다는 것을 진술한다. 이 항목은 뒤의 방향을 싣지 않는다. 출처의 그 증명(348행)은 Dv² = (u + 1)(u − 1) 과 gcd(u + 1, u − 1) = 2 에서 u + 1, u − 1 이 2α², 2Dβ² 꼴이라고 적는다. 350행은 D = 34 가 그 조건을 만족하지만 x² − 34y² = −1 에 해가 없다고 적고 까닭은 적지 않는다. 이 항목의 (4)가 같은 d 이고, 근거로 L = 4 를 계산한다. 352–353행은 D = 14 에 해가 없고 D = 41 의 가장 작은 양의 해가 (32, 5) 라고 적는다. 예시 'd = 17: 거듭제곱이 번갈아 주는 두 방정식의 해'의 17 과 확인 질문 'd = 37 의 η 와 펠 방정식의 기본해는?'의 37 은 342–343행의 정리의 뒤 방향(D 가 4k + 1 꼴의 소수이면 해가 있다)이 다루는 수이다. 연분수 문서의 √74 예 끝 문단(continued-fraction.md:1705)도 √D 의 순환마디 길이의 홀짝이 x² − Dy² = −1 의 해의 유무를 정한다고 미리 적는다."
  - ref: greicius-elementary-number-theory
    loc: "Pell's equations, Negative Pell's equation 소절, source/s_pells_eqn.ptx:200–247; th_neg_pells, 218–232; th_neg_pell_prime, 236–247"
    checked: original
    note: "출처 211–216행은 d > 2 를 제곱인수 없는 양의 정수로 두고, 양의 정수해 (a, b) 가 있으면 d 의 소인수 p_i 마다 a² ≡ −1 (mod p_i) 이므로 p_i ≢ 3 (mod 4) 라는 필요조건을 적으며, 이 조건이 충분조건은 아니라고 적는다. 이 항목의 (3)은 d 에 제곱인수 조건을 두지 않고 4 ∤ d 도 함께 진술하며, 근거는 같은 사실(−1 이 법 p 의 이차잉여인 소수)이다. th_neg_pells(218–232행)는 Koymans–Pagano(2022)의 정리로, 그 필요조건을 만족하는 제곱인수 없는 d 가운데 음의 펠 방정식에 해가 있는 것의 비율의 극한을 진술한다. th_neg_pell_prime(236–247행)은 소수 p 에 대하여 해가 있는 것이 정확히 p ≢ 3 (mod 4) 일 때라고 진술하며, 그 proof 칸(243–246행)에는 글이 없다. 예시 'd = 17: 거듭제곱이 번갈아 주는 두 방정식의 해'의 17 과 확인 질문 'd = 37 의 η 와 펠 방정식의 기본해는?'의 37 은 th_neg_pell_prime 이 해가 있다고 하는 소수(3 (mod 4) 가 아닌 소수)이고, 확인 질문 'x² − 39y² = −1 에 해가 있는가?'의 결론은 211–216행의 필요조건을 39 의 소인수 3 에 쓴 것과 같다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 거듭제곱 $\alpha^n$과 $(-1)^n$은 [[power-of-a-real-number|실수의 거듭제곱]]의 것, 역수 $\alpha^{-1}$은 실수의 역수이다. 짝수와 홀수는 [[even-and-odd|짝수와 홀수]]의 것, $a \mid b$는 [[divisibility|나누어떨어짐 (약수와 배수)]]의 것, 합동은 [[congruence-modulo-n|n을 법으로 하는 합동]]의 것, 소수는 [[prime-number|소수]]의 것이다. 노름 $N_d(\alpha)$는 [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 것이고, 펠 방정식, 음의 펠 방정식, 그 해와 양의 해는 [[pell-equation|펠 방정식]]의 것, 펠 방정식의 기본해는 [[fundamental-solution-of-pell|펠 방정식의 기본해]]의 것이다.

**설정.** $d$를 제곱수가 아닌 자연수라 하고, 가장 작은 주기 $L$과 $p_k$, $q_k$($k \ge -1$)는 [[square-root-convergent-norm-identity|√d 의 수렴분수와 p² − dq²]]의 설정의 것이라 하자.

다음이 성립한다.

1. (해가 있을 조건) 음의 펠 방정식 $x^2 - dy^2 = -1$에 해가 있는 것은 정확히 $L$이 홀수일 때이다.
2. ($L$이 홀수일 때) $L$이 홀수라 하고 $\eta = p_{L-1} + q_{L-1}\sqrt{d}$라 하자.
   - (i) (가장 작은 양의 해) $(p_{L-1}, q_{L-1})$은 음의 펠 방정식의 양의 해이고, 음의 펠 방정식의 모든 양의 해 $(x, y)$에 대하여 $p_{L-1} \le x$, $q_{L-1} \le y$, $\eta \le x + y\sqrt{d}$이다.
   - (ii) (제곱은 펠 방정식의 기본해) $(x_1, y_1)$을 펠 방정식의 기본해라 하면
     $$
     \begin{aligned}
     \eta^2 &= x_1 + y_1\sqrt{d} \\
     &= p_{2L-1} + q_{2L-1}\sqrt{d}
     \end{aligned}
     $$
     이다.
   - (iii) (양의 해 전체) 자연수 $n$마다 $\eta^n = X_n + Y_n\sqrt{d}$인 정수 $X_n$, $Y_n$이 하나씩 있고, $(X_n, Y_n)$은 $x^2 - dy^2 = (-1)^n$의 양의 해이다. 거꾸로 펠 방정식이나 음의 펠 방정식의 양의 해 $(x, y)$마다 $(x, y) = (X_n, Y_n)$인 자연수 $n$이 정확히 하나 있고, $(x, y)$가 음의 펠 방정식의 해인 것은 정확히 $n$이 홀수일 때이다.
3. (필요조건) 음의 펠 방정식에 해가 있으면 $4 \nmid d$이고, $d$를 나누는 홀수인 소수 $p$는 모두 $p \equiv 1 \pmod 4$를 만족한다.
4. ($d = 34$) $d = 34$는 (3)의 결론을 만족한다. 곧 $4 \nmid 34$이고, $34$를 나누는 홀수인 소수는 $17$ 하나이며 $17 \equiv 1 \pmod 4$이다. 그러나 $d = 34$이면 $L = 4$이고, 음의 펠 방정식 $x^2 - 34y^2 = -1$에는 해가 없다. 따라서 (3)의 거꾸로는 성립하지 않는다.
:::

:::english
Arithmetic and order of real numbers are as in the entries on the arithmetic and order of real numbers, powers $\alpha^n$ and $(-1)^n$ are powers of real numbers, and $\alpha^{-1}$ is the reciprocal of a real number. Even and odd are as in the entry on even and odd numbers, $a \mid b$ is divisibility, congruences are congruences modulo $n$, and primes are as in the entry on prime numbers. The norm $N_d(\alpha)$ is as in the entry on $\mathbb{Q}(\sqrt{d})$ inside the reals; Pell's equation, the negative Pell equation, their solutions and positive solutions are as in the entry on Pell's equation, and the fundamental solution of Pell's equation is as in the entry on it.

**Setting.** Let $d$ be a natural number that is not a perfect square, and let the least period $L$ and $p_k$, $q_k$ ($k \ge -1$) be as in the setting of the entry on convergents of $\sqrt{d}$ and $p^2 - dq^2$.

The following hold.

1. (When there are solutions) The negative Pell equation $x^2 - dy^2 = -1$ has a solution exactly when $L$ is odd.
2. (When $L$ is odd) Let $L$ be odd and $\eta = p_{L-1} + q_{L-1}\sqrt{d}$.
   - (i) (Least positive solution) $(p_{L-1}, q_{L-1})$ is a positive solution of the negative Pell equation, and every positive solution $(x, y)$ of the negative Pell equation satisfies $p_{L-1} \le x$, $q_{L-1} \le y$ and $\eta \le x + y\sqrt{d}$.
   - (ii) (The square is the fundamental solution of Pell's equation) If $(x_1, y_1)$ is the fundamental solution of Pell's equation, then
     $$
     \begin{aligned}
     \eta^2 &= x_1 + y_1\sqrt{d} \\
     &= p_{2L-1} + q_{2L-1}\sqrt{d}.
     \end{aligned}
     $$
   - (iii) (All positive solutions) For each natural number $n$ there are unique integers $X_n$, $Y_n$ with $\eta^n = X_n + Y_n\sqrt{d}$, and $(X_n, Y_n)$ is a positive solution of $x^2 - dy^2 = (-1)^n$. Conversely, for every positive solution $(x, y)$ of Pell's equation or of the negative Pell equation there is exactly one natural number $n$ with $(x, y) = (X_n, Y_n)$, and $(x, y)$ is a solution of the negative Pell equation exactly when $n$ is odd.
3. (Necessary condition) If the negative Pell equation has a solution, then $4 \nmid d$, and every odd prime $p$ dividing $d$ satisfies $p \equiv 1 \pmod 4$.
4. ($d = 34$) $d = 34$ satisfies the conclusion of (3): $4 \nmid 34$, the only odd prime dividing $34$ is $17$, and $17 \equiv 1 \pmod 4$. But for $d = 34$ we have $L = 4$, and the negative Pell equation $x^2 - 34y^2 = -1$ has no solution. Hence the converse of (3) fails.
:::

## 직관

[[pell-solutions-are-convergents|펠 방정식의 양의 해는 수렴분수]]에 의해 $x^2 - dy^2 = \pm 1$의 양의 해는 모두 주기 끝의 수렴분수 $(p_{mL-1}, q_{mL-1})$이고, 그 값은 $(-1)^{mL}$입니다. $L$이 짝수이면 $mL$은 늘 짝수여서 값이 늘 $+1$이므로 음의 펠 방정식의 해는 하나도 나오지 않습니다. $L$이 홀수이면 $m = 1, 2, 3, \dots$에서 값이 $-1, +1, -1, \dots$로 번갈아 나옵니다((1)).

$L$이 홀수일 때 가장 작은 양의 해 $\eta$를 제곱하면 노름이 $(-1)^2 = 1$이 되어 펠 방정식의 해가 나오는데, 이것이 바로 펠 방정식의 기본해입니다((2)(ii)). 그러면 [[structure-of-pell-solutions|펠 방정식의 모든 해]]의 칸 나누기를 한 단계 더 잘게 할 수 있습니다. $1 < \eta < \eta^2 < \eta^3 < \cdots$ 사이에는 노름이 $\pm 1$인 가역원이 없고, 홀수 번째 거듭제곱은 음의 펠 방정식, 짝수 번째는 펠 방정식의 해입니다((2)(iii)).

(3)은 합동으로 얻는 간단한 필요조건입니다. $x^2 + 1 = dy^2$이므로 $d$의 약수는 모두 $x^2 + 1$을 나눕니다. 그런데 $x^2 + 1$은 $4$로 나누어떨어지지 않고, $x^2 + 1$을 나누는 홀수인 소수는 $4$로 나눈 나머지가 $1$이어야 합니다. 이 조건은 충분조건이 아닙니다. $d = 34$는 조건을 모두 만족하지만 $\sqrt{34}$의 가장 작은 주기가 짝수 $4$여서 해가 없습니다((4)).

## 증명

:::idea
(1)과 (2)(i)은 "양의 해는 주기 끝의 수렴분수"와 분모가 커진다는 사실에서 바로 나온다. (2)(ii)는 ε ≤ η² 을 기본해의 최소성으로, η² ≤ ε 을 노름이 −1 인 εη⁻¹ 이 η 이상이라는 것으로 얻는다. (2)(iii)은 음의 해 u 에 η⁻¹ 을 곱해 펠 방정식의 해로 옮긴다.
:::

:::hint
(3)의 첫 부분은 $x$가 짝수일 때와 홀수일 때 $x^2 + 1$을 $4c + 1$, $4c + 2$ 꼴로 쓰는 것으로 충분하다.
:::

:::proof
**쓰는 사실.** 정수의 성질 (Z2), (Z3)은 [[prime-number|소수]]의 진술에서 받아들인 것이고, 정수의 합·차·곱이 정수라는 것과 모든 정수가 짝수이거나 홀수이고 둘 다는 아니라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (10)에 의해 정수 사이의 부등식은 정수로 읽으나 실수로 읽으나 같고, 그 번호는 "순서 (4)의 (i)"처럼 짚는다. 번호는 [[existence-of-pell-solutions|펠 방정식에 자명하지 않은 해가 있다]]의 것을 "존재 (4)"처럼, [[pell-solutions-are-convergents|펠 방정식의 양의 해는 수렴분수]]의 것을 "수렴분수 (3)"처럼, [[fundamental-solution-of-pell|펠 방정식의 기본해]]의 것을 "기본해 (3)"처럼, [[structure-of-pell-solutions|펠 방정식의 모든 해]]의 것을 "모든 해 (4)"처럼, [[real-quadratic-integers|√d 를 붙인 정수환과 노름]]의 것을 "ℤ[√d] (5)"처럼, [[pell-equation|펠 방정식]]의 것을 "펠 (1)"처럼, [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 것을 "ℚ(√d) (3)(i)"처럼, [[power-of-a-real-number|실수의 거듭제곱]]의 것을 "거듭제곱 (5)"처럼 짚는다.

**홀짝.** 자연수 $m$에 대하여, $L$이 짝수이면 $L = 2e$에서 $mL = 2(me)$는 짝수이다. $L = 2e + 1$이 홀수이면, $m = 2c$일 때 $mL = 2(cL)$은 짝수이고 $m = 2c + 1$일 때 $mL = 2(2ce + c + e) + 1$은 홀수이다. 거듭제곱 (5)에 의해 $(-1)^{mL}$은 $mL$이 짝수이면 $1$, 홀수이면 $-1$이다. 따라서 $(-1)^{mL} = -1$인 것은 정확히 $L$과 $m$이 모두 홀수일 때이다.

**(1)** $L$이 홀수이면 존재 (2)를 $n = 1$에 써서 $(p_{L-1}, q_{L-1})$은 음의 펠 방정식의 양의 해이다. 거꾸로 음의 펠 방정식에 해 $(x, y)$가 있으면 펠 (5)에 의해 부호를 바꾼 네 쌍 가운데 양의 해가 있고, 수렴분수 (3)에 의해 그것은 $(-1)^{mL} = -1$인 자연수 $m$에 대한 $(p_{mL-1}, q_{mL-1})$이다. 홀짝 문단에 의해 $L$은 홀수이다.

**(2)(i)** 앞 문단에서 $(p_{L-1}, q_{L-1})$은 양의 해이다. $(x, y)$가 음의 펠 방정식의 양의 해이면 수렴분수 (3)과 홀짝 문단에 의해 $(x, y) = (p_{mL-1}, q_{mL-1})$인 홀수인 자연수 $m$이 있다. $m = 1$이면 등호이다. $m > 1$이면 존재 (4)에 의해 $p_{L-1} < x$, $q_{L-1} < y$이다. 어느 경우든 $p_{L-1} \le x$, $q_{L-1} \le y$이다. 펠 (1), (5)에 의해 $\eta$와 $x + y\sqrt{d}$는 $1$보다 큰 가역원이므로 ℤ[√d] (5)에 의해 $\eta \le x + y\sqrt{d}$이다.

**(2)(ii)** $\varepsilon = x_1 + y_1\sqrt{d}$라 하자. 수렴분수 (4)에 의해 $L$이 홀수이므로 $(x_1, y_1) = (p_{2L-1}, q_{2L-1})$이고, 둘째 등호가 성립한다.

*$\varepsilon \le \eta^2$.* ℚ(√d) (3)(i)에 의해 $N_d(\eta^2) = N_d(\eta)^2 = (-1)^2 = 1$이고, ℤ[√d] (2), (3)에 의해 $\eta^2$은 노름이 $1$인 $\mathbb{Z}[\sqrt{d}]$의 가역원이다. 펠 (5)에 의해 $\eta > 1$이므로 순서 (4)의 (i)에 의해 $\eta^2 > \eta > 1$이다. 기본해 (3)에 의해 $\varepsilon \le \eta^2$이다.

*$\eta^2 \le \varepsilon$.* 존재 (4)를 $m = 1 < 2 = n$에 쓰면 $q_{L-1} < q_{2L-1}$이고, $\eta$와 $\varepsilon$은 $1$보다 큰 가역원이므로 ℤ[√d] (5)에 의해 $\eta < \varepsilon$이다. ℤ[√d] (3)에 의해 $\eta^{-1} = N_d(\eta)\eta' = -\eta'$이고 이것은 $\mathbb{Z}[\sqrt{d}]$의 가역원이다. $v = \varepsilon\eta^{-1}$이라 하면 $v$는 가역원끼리의 곱이므로 가역원이고, ℚ(√d) (3)(i)에 의해 $N_d(v) = N_d(\varepsilon)N_d(-\eta') = 1 \cdot N_d(\eta) = -1$이다. $\eta^{-1} > 0$(순서 (6)의 (i))이므로 $\eta < \varepsilon$에 곱하면 순서 (4)의 (i)에 의해 $1 < v$이다. $\mathbb{Z}[\sqrt{d}]$의 정의에 의해 $v = x + y\sqrt{d}$인 정수 $x$, $y$가 있고, ℤ[√d] (4)(ii)에 의해 $x, y \ge 1$이며, 펠 (1)에 의해 $x^2 - dy^2 = -1$이다. 곧 $(x, y)$는 음의 펠 방정식의 양의 해이므로 (2)(i)에 의해 $\eta \le v$이다. $\eta > 0$이므로 순서 (4)의 (iii)에 의해 $\eta^2 = \eta\eta \le \eta v = \varepsilon$이다.

순서 (1)의 (ii)에 의해 $\eta^2 = \varepsilon$이다.

**(2)(iii)** ℤ[√d] (2)와 (1)(iii)에 의해 $X_n$, $Y_n$은 하나씩 있다. ℚ(√d) (3)(i)에 의해 $N_d(\eta^n) = (-1)^n$이고 거듭제곱 (5)에 의해 이것은 $1$이거나 $-1$이다. 거듭제곱 (6)의 (iv)에 의해 $1 \le \eta^{n-1} < \eta^n$이므로 $\eta^n > 1$이고, 펠 (1), (5)에 의해 $(X_n, Y_n)$은 $x^2 - dy^2 = (-1)^n$의 양의 해이다.

거꾸로 $(x, y)$가 $x^2 - dy^2 = s$($s = \pm 1$)의 양의 해이고 $u = x + y\sqrt{d}$라 하자. 펠 (1), (5)에 의해 $u$는 노름이 $s$인 가역원이고 $u > 1$이다.

- $s = 1$이면 모든 해 (4)에 의해 어떤 자연수 $k$에서 $u = \varepsilon^k$이고, (2)(ii)와 거듭제곱 (2)의 (ii)에 의해 $u = (\eta^2)^k = \eta^{2k}$이다.
- $s = -1$이면 (2)(i)에 의해 $\eta \le u$이다. $w = u\eta^{-1}$이라 하면 앞과 같이 $w$는 가역원이고 $N_d(w) = (-1)(-1) = 1$이며, $\eta^{-1} > 0$을 곱하면 순서 (4)의 (iii)에 의해 $1 \le w$이다. $w = 1$이면 $u = \eta$이다. $w > 1$이면 ℤ[√d] (4)(ii)와 펠 (1)에 의해 $w$는 펠 방정식의 양의 해에 해당하므로 모든 해 (4)에 의해 어떤 자연수 $k$에서 $w = \varepsilon^k = \eta^{2k}$이고, $u = w\eta = \eta^{2k+1}$이다(거듭제곱 (2)의 (i)).

어느 경우든 $u = \eta^n$인 자연수 $n$이 있고, ℤ[√d] (1)(iii)의 유일성에 의해 $(x, y) = (X_n, Y_n)$이다. 그런 $n$이 둘 $n < \tilde{n}$이라면 $\eta^n = \eta^{\tilde{n}}$인데, 거듭제곱 (6)의 (iv)에 의해 $\eta^{\tilde{n} - n} > 1$이고 (6)의 (i)에 의해 $\eta^n > 0$이므로, 거듭제곱 (2)의 (i)과 순서 (4)의 (i)에 의해 $\eta^{\tilde{n}} = \eta^n\eta^{\tilde{n} - n} > \eta^n$이어서 어긋난다. 마지막으로 $s = N_d(u) = N_d(\eta^n) = (-1)^n$이므로, 거듭제곱 (5)에 의해 $s = -1$인 것은 정확히 $n$이 홀수일 때이다.

**(3)** $(x, y)$가 음의 펠 방정식의 해라 하자. 그러면 $x^2 + 1 = dy^2$이다.

*$4 \nmid d$.* $4 \mid d$라 하면 $d = 4e$이고 $x^2 + 1 = 4(ey^2)$이다. $c = ey^2$이라 하자. $x = 2k$가 짝수이면 $x^2 + 1 = 4k^2 + 1$이므로 $4(c - k^2) = 1$이고, $x = 2k + 1$이 홀수이면 $x^2 + 1 = 4(k^2 + k) + 2$이므로 $4(c - k^2 - k) = 2$이다. 그런데 정수 $t$에 대하여 $4t$는 $1$도 $2$도 아니다. $t \ge 1$이면 (Z3)에 의해 $4t \ge 4 > 2$이고, $t \le 0$이면 (Z2)에 의해 $4t \le 0 < 1$이기 때문이다. 어느 경우든 어긋나므로 $4 \nmid d$이다.

*홀수인 소인수.* $p$가 $d$를 나누는 홀수인 소수이면 $d = pf$인 정수 $f$가 있고 $x^2 - (-1) = x^2 + 1 = p(fy^2)$이므로 $x^2 \equiv -1 \pmod p$이다. [[legendre-symbol-of-minus-one|−1 의 르장드르 기호]]의 (3)에 의해 $p \equiv 1 \pmod 4$이다.

**(4)** $25 < 34 < 36$이므로 $a_0 = 5$이다. [[lagrange-continued-fraction-theorem|라그랑주의 연분수 정리]]의 (2)의 점화식 $a_k = \lfloor (P_k + \sqrt{34})/Q_k \rfloor$, $P_{k+1} = a_kQ_k - P_k$, $Q_{k+1} = (34 - P_{k+1}^2)/Q_k$와 $5 < \sqrt{34} < 6$으로 계산하면
$$
\begin{aligned}
&(P_1, Q_1, a_1) = (5, 9, 1), \\
&(P_2, Q_2, a_2) = (4, 2, 4), \\
&(P_3, Q_3, a_3) = (4, 9, 1), \\
&(P_4, Q_4, a_4) = (5, 1, 10)
\end{aligned}
$$
이다. 예를 들어 $10/9 < (5 + \sqrt{34})/9 < 11/9$이므로 $a_1 = 1$이고, $9/2 < (4 + \sqrt{34})/2 < 5$이므로 $a_2 = 4$이다. $a_1$, $a_2$, $a_3$은 $2a_0 = 10$이 아니고 $a_4 = 10$이므로 [[continued-fraction-of-square-root|√d 의 연분수]]의 (3)에 의해 $L = 4$이다. $L$이 짝수이므로 (1)에 의해 음의 펠 방정식에 해가 없다.

$34 = 8 \cdot 4 + 2$이고 $0 < 2 < 4$이므로 [[quadratic-residue|이차잉여]]의 (8)의 (i)에 의해($n = 34$, $k = 5$, $36 > 34$) $4 \nmid 34$이다. $17$에서는 $(4 + 1)^2 = 25 > 17$이고 $17 = 8 \cdot 2 + 1 = 5 \cdot 3 + 2 = 4 \cdot 4 + 1$이므로 이차잉여의 (8)에 의해 $17$은 소수이다. $17 - 1 = 4 \cdot 4$이므로 $17 \equiv 1 \pmod 4$이다. $p$가 $34 = 2 \cdot 17$을 나누는 홀수인 소수이면 [[euclids-lemma|유클리드의 보조정리]]의 (1)에 의해 $p \mid 2$이거나 $p \mid 17$이다. 이차잉여의 (5)에 의해 $p \ge 3$이다. 이차잉여의 (8)의 (ii)를 $n = 2$, $k = 1$에 쓰면 $2$는 소수이므로 $2$의 양의 약수는 $1$과 $2$뿐이고, 따라서 $p \nmid 2$이다. 따라서 $p \mid 17$이고, $17$의 양의 약수는 $1$과 $17$뿐이며 $p \ne 1$이므로 $p = 17$이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = 17: 거듭제곱이 번갈아 주는 두 방정식의 해]
$16 < 17 < 25$이므로 $a_0 = 4$이고, $P_1 = 4$, $Q_1 = (17 - 16)/1 = 1$, $a_1 = \lfloor 4 + \sqrt{17} \rfloor = 8 = 2a_0$입니다. [[continued-fraction-of-square-root|√d 의 연분수]]의 (3)에 의해 $L \mid 1$이므로 $L = 1$이고, 이것은 홀수입니다. (2)에 의해 $\eta = p_0 + q_0\sqrt{17} = 4 + \sqrt{17}$이고 $16 - 17 = -1$입니다.

- $\eta^2 = 33 + 8\sqrt{17}$이고 $33^2 - 17 \cdot 8^2 = 1089 - 1088 = 1$입니다. (2)(ii)에 의해 펠 방정식의 기본해는 $(33, 8)$입니다.
- $\eta^3 = (4 + \sqrt{17})(33 + 8\sqrt{17}) = 268 + 65\sqrt{17}$이고 $268^2 - 17 \cdot 65^2 = 71824 - 71825 = -1$입니다.

또 $\eta^4 = (\eta^2)^2 = 2177 + 528\sqrt{17}$입니다. (2)(iii)에 의해 $x^2 - 17y^2 = \pm 1$의 양의 해는 모두 $\eta^n$에 해당하고, $\eta^n$은 $n$이 커질수록 커지므로 [[real-quadratic-integers|√d 를 붙인 정수환과 노름]]의 (5)에 의해 유리수 부분도 커집니다. 따라서 $x \le 268$인 양의 해는 $(4, 1)$, $(33, 8)$, $(268, 65)$ 셋뿐입니다.
:::

:::counterexample[d = 17: 펠 방정식의 기본해의 거듭제곱에 없는 해]
[[structure-of-pell-solutions|펠 방정식의 모든 해]]는 펠 방정식의 해만 다룹니다. $d = 17$에서 $\varepsilon = 33 + 8\sqrt{17}$의 거듭제곱 $\varepsilon^k$는 노름이 모두 $1$이므로 음의 펠 방정식의 해 $(4, 1)$에 해당하지 않습니다. 크기로 보아도 $\varepsilon^0 = 1 < 4 + \sqrt{17} < \varepsilon$이어서 $4 + \sqrt{17}$은 두 거듭제곱 사이에 있습니다. 음의 펠 방정식의 해까지 모두 얻으려면 $\varepsilon$ 대신 $\eta$의 거듭제곱을 써야 합니다.
:::

## 확인 질문

:::check[d = 37 의 η 와 펠 방정식의 기본해는?]
$36 < 37 < 49$이므로 $a_0 = 6$이고, $P_1 = 6$, $Q_1 = 1$, $a_1 = \lfloor 6 + \sqrt{37} \rfloor = 12 = 2a_0$이므로 [[continued-fraction-of-square-root|√d 의 연분수]]의 (3)에 의해 $L = 1$입니다. $\eta = 6 + \sqrt{37}$이고 $36 - 37 = -1$입니다. (2)(ii)에 의해 펠 방정식의 기본해는 $\eta^2 = 73 + 12\sqrt{37}$에서 $(73, 12)$이고, $73^2 - 37 \cdot 12^2 = 5329 - 5328 = 1$입니다.
:::

:::check[x² − 39y² = −1 에 해가 있는가?]
없습니다. $39 = 3 \cdot 13$이고, [[quadratic-residue|이차잉여]]의 (8)의 (ii)를 $n = 3$, $k = 1$에 쓰면 $3$은 소수이므로 $3$은 $39$를 나누는 홀수인 소수입니다. 그런데 $3 \equiv 3 \pmod 4$이고 [[legendre-symbol-of-minus-one|−1 의 르장드르 기호]]의 (3)에 의해 $3 \equiv 1 \pmod 4$는 함께 성립하지 않습니다. 따라서 (3)의 결론이 거짓이므로 해가 없습니다. 연분수로 보아도 $a_0 = 6$, $P_1 = 6$, $Q_1 = 3$, $a_1 = 4$, $P_2 = 6$, $Q_2 = 1$, $a_2 = 12 = 2a_0$이어서 $L = 2$는 짝수입니다.
:::
