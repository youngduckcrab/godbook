---
title: 평면 선형 연립 방정식의 점근 안정 판정
title_en: Asymptotic Stability Test for Planar Linear Systems
aliases: [2차원 선형계의 안정성, 대각합과 행렬식에 의한 판정, 감쇠 진동자의 안정성, planar linear systems, trace-determinant criterion, damped oscillator]
kind: theorem
field: ordinary-differential-equations
msc: ["34D20", "34A30"]
level: undergrad
proof: full
summary: "2 × 2 실행렬 A 에 대하여 x′ = Ax 의 원점이 점근 안정인 것은 정확히 대각합이 음수이고 행렬식이 양수일 때이다. 특성다항식의 두 복소수 근의 합과 곱이 대각합과 행렬식이라는 것과, 근이 실수가 아니면 서로 켤레라는 것으로 증명한다. 행렬식이 0 이하이면 0 이상인 실고윳값이 있다. 2계 상수계수 방정식 y″ + py′ + qy = 0 의 모든 해가 0 으로 가는 것은 정확히 p 와 q 가 모두 양수일 때이다."
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, limit-at-infinity, matrix, trace, determinant, characteristic-polynomial, characteristic-polynomial-2x2, real-eigenvalues-2x2, eigenvalue-and-eigenvector, eigenvalue-iff-root, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-roots-of-characteristic-polynomial, polynomial-ring, factorization-of-real-polynomials, constant-coefficient-linear-equation, constant-coefficient-linear-system, eigenvalue-method, equilibrium-and-stability, stability-of-linear-systems]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "3.2절 Linear autonomous first-order systems, 2차원 경우의 논의 (pp.68–69), Problem 3.14 (p.73); 9.1절 Stability of linear systems, Problem 9.2 (p.255)"
    checked: original
    note: "출처 Problem 9.2(p.255)는 2 × 2 실행렬 A 에서 T = tr(A), D = det(A) 로 두고 A 가 asymptotically stable 인 것은 정확히 D > 0 이고 T < 0 일 때라는 것을 보이라 하고, 힌트로 T = α₁ + α₂, D = α₁α₂ 를 준다. 이 항목의 (1)은 그 진술이고, 증명은 같은 두 식에서 근이 실수인 경우와 서로 켤레인 경우를 나눈다. 같은 Problem 의 3 × 3 판정과 쌍곡성(hyperbolic)은 이 항목이 진술하지 않는다. 출처 3.2절(pp.68–69)은 두 고윳값의 실수부의 부호에 따라 source, sink, saddle 등을 나누고, Problem 3.14(p.73)는 (T, D) 평면을 그 경우들의 영역으로 나누라고 한다. 이 항목은 그 가운데 점근 안정인 영역 T < 0 < D 만 진술한다."
  - ref: lebl-diffyqs
    loc: "2.4.2 소절 Free undamped motion (p.98), 2.4.3 소절 Free damped motion (pp.99–101); 3.5절 Case 6 (pp.149–150), Table 3.1 (p.150), Exercise 3.5.1 과 3.5.101 (p.151); 8.2.2 소절 Table 8.1 (p.358)"
    checked: original
    note: "출처 Table 3.1(p.150)은 2 × 2 동차계를 고윳값이 'real and both negative'이면 sink, 'complex with negative real part'이면 spiral sink 로 적고, Table 8.1(p.358)은 그 둘을 asymptotically stable 로 적는다. 출처 Exercise 3.5.1(p.151)은 mx″ + cx′ + kx = 0 (m > 0, c ≥ 0, k > 0)을 1계 연립으로 바꾸고 m, c, k 에 따라 그 표의 어느 경우가 되는지 분류하라고 한다. 이 항목의 (3)은 p = c/m, q = k/m 인 경우를 판정으로 진술한 것이다. 출처 2.4.3 소절(pp.100–101)은 c > 0 인 질량–용수철 방정식의 해가 t → ∞ 에서 0 으로 간다고 일반해의 식에서 읽는다. 출처 3.5절 Case 6(pp.149–150)은 고윳값이 −1 ± 2i 인 행렬의 해가 돌며 줄어드는 spiral sink 를 그린다. 예시 '근이 실수가 아닌 점근 안정'은 고윳값이 −1 ± √2 i 인 같은 경우이다. 출처 Exercise 3.5.101(p.151)의 (e) x′ = x − 4y, y′ = −4x + y 는 대각 성분이 같고 대칭인 행렬로 안장점이 되는 예이고, 반례 '대각합이 음수인 안장점'도 같은 모양의 행렬이다. 출처 2.4.2 소절(p.98)은 감쇠가 없는 운동 mx″ + kx = 0 의 일반해를 A cos(ω₀t) + B sin(ω₀t) (ω₀ = √(k/m))로 적는다. 확인 질문 '$y'' + 4y = 0$의 모든 해는 $0$으로 가는가? $y'' + 4y' = 0$은 어떤가?'의 앞 방정식은 m = 1, k = 4 인 경우이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(계승 어림과 (3)의 경계 경우 b = 0, 예시 행렬의 근 재계산). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$A$는 $2 \times 2$ 실행렬이다. 대각합 $\operatorname{tr} A$, 행렬식 $\det A$, 특성다항식 $p_A$, 고윳값은 [[trace|대각합]], [[determinant|행렬식]], [[characteristic-polynomial|특성다항식]], [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 것이다. "$A$의 특성다항식의 복소수 근"은 [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]의 것이고, 실수부 $\operatorname{Re}$는 [[complex-field]]의 것이다. $x' = Ax$와 "$0$이 $x' = Ax$의 점근 안정인 평형점이다"는 [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (1)의 것이다.

1. (대각합과 행렬식) $A$의 특성다항식의 모든 복소수 근 $c$에서 $\operatorname{Re} c < 0$인 것은 정확히 $\operatorname{tr} A < 0$이고 $0 < \det A$일 때이다. 따라서 $0$이 $x' = Ax$의 점근 안정인 평형점인 것은 정확히 $\operatorname{tr} A < 0$이고 $0 < \det A$일 때이다.
2. (행렬식이 $0$ 이하) $\det A \le 0$이면 $A$는 $0$ 이상인 실수 고윳값을 갖는다. $\det A < 0$이면 $A$는 양수인 고윳값과 음수인 고윳값을 하나씩 갖는다.
3. (2계 상수계수 방정식) $p$, $q$가 실수라 하고, [[constant-coefficient-linear-equation|상수계수 선형 방정식]]의 $\mathbb{R}$ 위의 $X^2 + pX + q$의 방정식
   $$
   y'' + py' + qy = 0
   $$
   을 생각하자. 이 방정식의 $\mathbb{R}$ 위의 모든 해가 [[limit-at-infinity|무한대에서의 극한]]의 뜻으로 $\infty$에서 $0$으로 수렴하는 것은 정확히 $0 < p$이고 $0 < q$일 때이다.
:::

:::english
Let $A$ be a real $2 \times 2$ matrix. (1) Every complex root of the characteristic polynomial of $A$ has negative real part exactly when $\operatorname{tr} A < 0$ and $\det A > 0$; hence the origin of $x' = Ax$ is asymptotically stable exactly under these two conditions. (2) If $\det A \le 0$, then $A$ has a real eigenvalue $\ge 0$; if $\det A < 0$, it has one positive and one negative eigenvalue. (3) Every solution on $\mathbb{R}$ of $y'' + py' + qy = 0$ tends to $0$ as $t \to \infty$ exactly when $p > 0$ and $q > 0$.
:::

## 직관

$2 \times 2$에서는 특성다항식의 두 복소수 근 $c_1$, $c_2$를 대각합과 행렬식이 모두 정합니다. $c_1 + c_2 = \operatorname{tr} A$이고 $c_1c_2 = \det A$이기 때문입니다. 근이 둘 다 실수이면, 곱이 양수라는 것은 둘의 부호가 같다는 것이고, 거기에 합이 음수이면 둘 다 음수입니다. 근이 실수가 아니면 두 근은 서로 켤레여서 실수부가 같고, 합은 실수부의 두 배, 곱은 절댓값의 제곱이라 늘 양수입니다. 이때는 대각합의 부호만이 실수부의 부호를 정합니다. 두 경우를 모으면 "대각합은 음수, 행렬식은 양수"라는 하나의 조건이 됩니다.

행렬식이 음수이면 두 근이 실수이고 부호가 다르므로, 한 방향으로는 줄어들고 다른 방향으로는 자라는 해가 함께 있습니다. 대각합이 음수여도 이 경우는 점근 안정이 아닙니다.

2계 방정식 $y'' + py' + qy = 0$의 동반행렬은 대각합이 $-p$, 행렬식이 $q$입니다. 질량–용수철 방정식에서 $p$는 마찰, $q$는 용수철의 세기에 해당하고, 둘 다 양수일 때 해가 진동하든 진동하지 않든 모든 해가 $0$으로 갑니다.

## 증명

:::idea
[[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]의 (3)으로 두 근의 합과 곱을 대각합과 행렬식으로 쓰고, 근이 실수인 경우와 실수가 아닌 경우를 나눈다. 점근 안정은 [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (2)로 옮긴다. (3)은 그 항목의 (4)와 동반행렬에 (1)을 쓴 것이다.
:::

:::hint
근 $c_1$의 허수부가 $0$이 아니면 $\overline{c_1}$도 근이고 $\overline{c_1} \ne c_1$이므로 $\overline{c_1} = c_2$입니다. 그러면 $c_1 + c_2 = 2\operatorname{Re} c_1$이고 $c_1c_2 = |c_1|^2$입니다.
:::

:::proof
**(1)** 특성다항식의 복소수 근의 (2)와 (3)에 의해 복소수 $c_1$, $c_2$가 있어 $A$의 특성다항식의 복소수 근은 정확히 $c_1$과 $c_2$이고, $c_1 + c_2 = \iota(\operatorname{tr} A)$, $c_1c_2 = \iota(\det A)$이다. 두 경우로 나눈다.

$\operatorname{Im} c_1 = 0$인 경우. $c_2 = \iota(\operatorname{tr} A) - c_1$이므로 $\operatorname{Im} c_2 = 0 - 0 = 0$이다. $\lambda_k = \operatorname{Re} c_k$라 하면 $c_k = \iota(\lambda_k)$이고([[complex-field]]의 $a + bi$ 꼴), $\iota$가 덧셈과 곱셈을 지키며 단사이므로 $\lambda_1 + \lambda_2 = \operatorname{tr} A$, $\lambda_1\lambda_2 = \det A$이다. 근의 실수부는 $\lambda_1$, $\lambda_2$이다. 둘 다 음수이면 합은 음수이고 곱은 양수이다. 거꾸로 $\lambda_1\lambda_2 > 0$이면 둘 다 $0$이 아니고 부호가 같으며, 둘 다 양수이면 합이 양수이므로 $\lambda_1 + \lambda_2 < 0$이면 둘 다 음수이다.

$\operatorname{Im} c_1 \ne 0$인 경우. 특성다항식의 복소수 근의 (5)에 의해 $\overline{c_1}$도 근이므로 $\overline{c_1}$은 $c_1$이거나 $c_2$이다. [[complex-conjugate|켤레복소수]]의 (1)에 의해 $\operatorname{Im}\overline{c_1} = -\operatorname{Im} c_1 \ne \operatorname{Im} c_1$이므로 $\overline{c_1} \ne c_1$이고, 따라서 $c_2 = \overline{c_1}$이다. 켤레복소수의 (3)에 의해 $\iota(\operatorname{tr} A) = c_1 + \overline{c_1} = \iota(2\operatorname{Re} c_1)$이므로 $\operatorname{Re} c_1 = \operatorname{tr} A/2$이고, 켤레복소수의 (1)에 의해 $\operatorname{Re} c_2 = \operatorname{Re} c_1$이다. 또 [[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해 $\iota(\det A) = c_1\overline{c_1} = \iota(|c_1|^2)$이므로 $\det A = |c_1|^2$이고, $c_1 \ne 0$이므로 같은 항목의 (1)에 의해 $0 < \det A$이다. 따라서 이 경우 두 근의 실수부가 음수인 것은 정확히 $\operatorname{tr} A < 0$일 때이고, 그때 $0 < \det A$는 늘 성립한다.

두 경우 모두 첫 문장이 성립한다. 둘째 문장은 선형 연립 방정식의 점근 안정의 (2)에서 (i)과 (iv)가 같다는 것이다.

**(2)** $\det A = 0$이면 [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (3)에 의해 $0$이 $A$의 고윳값이다. $\det A < 0$이라 하자. [[real-eigenvalues-2x2|2 × 2 행렬의 실고윳값]]의 판별식은 $\operatorname{disc} A = (\operatorname{tr} A)^2 - 4\det A > 0$이므로, 같은 항목의 (4)에 의해 실수 $\lambda_1$, $\lambda_2$가 있어 $p_A = (t - \lambda_1)(t - \lambda_2)$이고 $A$의 고윳값은 정확히 $\lambda_1$과 $\lambda_2$이다. [[characteristic-polynomial-2x2|2 × 2 행렬의 특성다항식]]의 (4)에 의해 $\lambda_1\lambda_2 = \det A < 0$이므로 둘 가운데 하나는 양수이고 하나는 음수이다.

**(3)** $f = X^2 + pX + q$라 하자. 상수계수 선형 방정식의 (5)의 $C_f$는 성분이 차례로($(1, 1)$, $(1, 2)$, $(2, 1)$, $(2, 2)$) $0$, $1$, $-q$, $-p$인 행렬이므로, 2 × 2 행렬의 특성다항식의 (1)에 의해 $\operatorname{tr} C_f = 0 + (-p) = -p$이고 $\det C_f = 0 \cdot (-p) - 1 \cdot (-q) = q$이다. 같은 항목의 (5)의 (ii)에 의해 $C_f$의 특성다항식의 복소수 근은 정확히 $f$의 복소수 근이다. 선형 연립 방정식의 점근 안정의 (4)에 의해 $\mathbb{R}$ 위의 모든 해가 $0$으로 수렴하는 것은 정확히 $f$의 모든 복소수 근의 실수부가 음수일 때이고, 위의 (1)을 $C_f$에 쓰면 그것은 정확히 $-p < 0$이고 $0 < q$일 때이다.
:::

## 예시와 반례

:::example[근이 실수가 아닌 점근 안정]
$A$의 성분이 차례로 $-1$, $-2$, $1$, $-1$이라 합시다. $\operatorname{tr} A = -2 < 0$이고 $\det A = (-1)(-1) - (-2)(1) = 3 > 0$이므로 (1)에 의해 원점은 점근 안정입니다. 판별식은 $(-2)^2 - 4 \cdot 3 = -8 < 0$이어서 $A$에는 실고윳값이 없고, 특성다항식의 복소수 근은 $-1 + \sqrt{2}\,i$와 $-1 - \sqrt{2}\,i$입니다. 실수부 $-1$은 증명의 둘째 경우처럼 $\operatorname{tr} A/2$이고, $|{-1} + \sqrt{2}\,i|^2 = 1 + 2 = 3 = \det A$입니다.
:::

:::counterexample[대각합이 음수인 안장점]
$A$의 성분이 차례로 $-1$, $2$, $2$, $-1$이라 합시다. $\operatorname{tr} A = -2 < 0$이지만 $\det A = 1 - 4 = -3 < 0$이므로 (1)에 의해 원점은 점근 안정이 아닙니다. (2)에 의해 부호가 다른 두 고윳값이 있고, 실제로 $p_A(x) = x^2 + 2x - 3 = (x - 1)(x + 3)$이므로 고윳값은 $1$과 $-3$입니다. $A(1, 1) = (1, 1)$이므로 [[eigenvalue-method|고윳값 방법]]의 (1)에 의해 $(1, 1)$에서 출발한 해는 $\exp(t)(1, 1)$이고 한없이 멀어집니다. 대각합만 보아서는 판정할 수 없습니다.
:::

## 확인 질문

:::check[$y'' + 4y = 0$의 모든 해는 $0$으로 가는가? $y'' + 4y' = 0$은 어떤가?]
첫째는 $p = 0$, $q = 4$이고 둘째는 $p = 4$, $q = 0$입니다. 어느 쪽도 $0 < p$이고 $0 < q$인 조건을 만족하지 않으므로 (3)에 의해 $0$으로 가지 않는 해가 있습니다. 둘째 방정식에서는 상수함수 $y = 1$이 해이므로 그런 해를 바로 볼 수 있습니다. $y'' = 0$이고 $y' = 0$이기 때문입니다.
:::

:::check[성분이 차례로 $1$, $-2$, $1$, $-1$인 행렬에서 원점은 점근 안정인가?]
$\operatorname{tr} A = 0$이고 $\det A = (1)(-1) - (-2)(1) = 1$입니다. 대각합이 음수가 아니므로 (1)에 의해 점근 안정이 아닙니다. 특성다항식은 $x^2 + 1$이고 복소수 근 $i$, $-i$의 실수부는 $0$이어서, [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (3)이 $0$으로 가지 않는 해를 줍니다.
:::
