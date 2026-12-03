---
title: 상수계수 방정식의 일반해
title_en: General Solution of a Linear Equation with Constant Coefficients
aliases: [상수계수 선형 방정식의 일반해, 상수계수 방정식의 기저, 특성다항식으로 쓴 일반해, 2계 상수계수 방정식의 일반해, general solution of constant-coefficient linear ODE, fundamental solutions of constant-coefficient equation]
kind: theorem
field: ordinary-differential-equations
msc: ["34A30"]
level: undergrad
summary: "방정식의 특성다항식을 서로소인 (X − r)^m 과 ((X − a)² + b²)^k (b > 0) 의 곱으로 나누면, 인수마다의 함수 t^j exp(rt) (j < m) 와 t^j exp(at)cos(bt), t^j exp(at)sin(bt) (j < k) 를 모두 이어 붙인 n 개의 함수가 동차 상수계수 방정식의 해 공간의 기저이다. 특성다항식의 복소수 근 α + βi 마다 exp(αt)cos(βt) 가 해이고, 2계 방정식의 해는 판별식의 부호에 따라 세 꼴로 쓰인다."
requires: [real-number-arithmetic, interval, real-valued-function, real-function-space, subspace, linear-combination-and-span, linear-independence, basis, dimension, independent-subspaces, concatenating-bases, square-root-exists, polynomial-ring, degree-of-a-polynomial, finite-products-in-a-commutative-ring, coprime-polynomials-and-bezout, irreducible-polynomial, complex-number, complex-field, cosine-and-sine, factorization-of-real-polynomials, linear-equation-of-order-n, solution-space-of-order-n-equation, constant-coefficient-linear-equation, exponential-solutions-and-repeated-roots, real-solutions-from-complex-roots]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "2.2절 Constant-coefficient second-order linear ODEs, 2.2.1소절 Theorem 2.2.1 (p.85), 2.2.3소절 Theorem 2.2.3 (p.88); 2.3절 Higher-order linear ODEs, 2.3.2소절 Constant-coefficient higher-order ODEs, 첫 문단, Example 2.3.3, 'repeated k times' 문단, 'complex roots always come in pairs' 문단 (pp.92–93); 연습문제 2.2.9, 2.2.11 (p.89)"
    checked: original
    note: "출처 2.3.2소절(p.92)은 n계 상수계수 방정식에서 'the song and dance is exactly the same as it was for second order' 라 하고 n 개의 일차독립인 해를 찾으면 된다고 한 뒤, 실근은 e^{rx}, k 번 겹친 실근은 e^{rx}, xe^{rx}, …, x^{k−1}e^{rx}, k 번 겹친 켤레 복소수 근 α ± iβ 는 x^j e^{αx}cos(βx), x^j e^{αx}sin(βx) (j < k) 의 일차결합을 해로 적는다(p.93). 근 전체에서 모은 함수가 일차독립이라는 것은 증명하지 않는다(Example 2.3.3 에서 e^{−x}, e^x, e^{3x} 에 대해 'as can easily be checked' 라 한다). 이 항목의 (1)이 그 일반적인 꼴이고, 인수마다의 해 공간이 일차독립이라는 것을 핵의 분해로 보인다. (2)의 초깃값 문제는 Example 2.3.3(p.93)이 y(0), y′(0), y″(0) 에서 계수를 연립 방정식으로 구하는 것과 같은 발상이다. (4)는 Theorem 2.2.1(p.85)과 Theorem 2.2.3(p.88)을 맨 앞 계수가 1 인 방정식으로 모은 것이다. 출처의 판별식 b² − 4ac 가 (4)의 p² − 4q 이다. (3)의 (ii)는 출처 2.2.3소절(p.88)이 근 α ± iβ 에서 e^{αx}cos(βx) 를 해로 얻는 것과 같은 함수를 실근까지 한 꼴로 적은 것이다. 예시 '$y''' - 3y' + 2y = 0$의 해 공간과 초깃값 문제'는 Example 2.3.3(pp.92–93)과 같은 발상(세 해의 일차결합에서 y(0), y′(0), y″(0) 으로 계수를 구한다)이다. 확인 질문 '$y'' + 4y' + 13y = 0$의 해는 무엇인가?' 는 Exercise 2.2.11(p.89)의 y″ + 6y′ + 13y = 0 과 같은 발상(켤레 복소수 근 한 쌍인 2계 방정식)이고, 확인 질문 '$y'' - 3y' = 0$에서 $y(0) = 1$, $y'(0) = 3$인 해는 무엇인가?' 는 Exercise 2.2.9(p.89)의 y″ + 9y′ = 0, y(0) = 1, y′(0) = 1 과 같은 발상(근 0 과 다른 실근 하나인 2계 초깃값 문제)이다."
  - ref: teschl-ode-dynamical-systems
    loc: "3.3절 Linear autonomous equations of order n, Theorem 3.7과 그 증명, (3.55)와 그 뒤의 Example (pp.74–75)"
    checked: original
    note: "출처 Theorem 3.7(pp.74–75)은 특성다항식을 (z − α_j)^{a_j} 의 곱으로 쓰고 x_{j,k}(t) = t^k exp(α_j t) (0 ≤ k < a_j) 가 n 개의 일차독립인 해라 하며, 'In particular, any other solution can be written as a linear combination of these solutions' 라 한다. 증명은 연립 방정식의 조르당 블록에서 첫 성분을 모아 해 공간을 생성한다는 것을 얻고 'Since this space is n dimensional, all functions must be present' 로 일차독립을 얻는다. (3.55)(p.75)는 실수 해를 얻으려면 α_j = λ_j + iω_j 에서 t^k e^{λ_j t}cos(ω_j t), t^k e^{λ_j t}sin(ω_j t) 를 쓰면 된다고 한 문장으로 적는다. 이 항목은 복소수 근 대신 실계수 다항식의 인수분해에서 출발해 실함수만으로 (1)을 증명하고, 조르당 꼴을 쓰지 않는다. 출처 (3.55) 뒤의 Example(p.75) ẍ + ω₀²x = 0 은 ω₀ > 0 이면 cos(ω₀t), sin(ω₀t), ω₀ = 0 이면 1, t 가 기저라 하는데, (4)의 (iii)과 (ii)에서 p = 0, q = ω₀² 인 경우이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(예의 특수해 −3t² − t³ 와 ½t e^{−t} sin t 재계산). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$n$은 자연수이고 $I$는 [[interval|구간]]이다. $\mathcal{Y}_I$, 미분 사상 $\mathsf{D}$, $E_c$, $\cos_b$, $\sin_b$, $p_j|_I$, "$I$ 위의 $f$의 방정식", 방정식의 특성다항식은 [[constant-coefficient-linear-equation|상수계수 선형 방정식과 특성다항식]]의 것이고, 해 공간과 그 원소의 표현은 [[solution-space-of-order-n-equation|n계 선형 방정식의 해 공간]]의 것이다. 부분공간, 일차결합과 생성, 일차독립, 기저, 차원은 [[subspace]], [[linear-combination-and-span]], [[linear-independence]], [[basis]], [[dimension]]의 것이고, 부분공간들의 일차독립과 합은 [[independent-subspaces|일차독립인 부분공간들]]의 것이며, 기저를 "차례로 이어 붙인 열"은 [[concatenating-bases|기저를 이어 붙이기]]의 (2)의 것이다. 다항식환 $\mathbb{R}[X]$, 차수, 모닉, 거듭제곱, 서로소, 기약은 [[polynomial-ring]], [[degree-of-a-polynomial]], [[finite-products-in-a-commutative-ring]], [[coprime-polynomials-and-bezout]], [[irreducible-polynomial]]의 것이고, 다항식의 복소수 근은 [[factorization-of-real-polynomials|실계수 다항식의 인수분해]]의 것이다. 복소수의 $a + bi$ 꼴과 실수부 $\operatorname{Re}$, 허수부 $\operatorname{Im}$은 [[complex-field]]와 [[complex-number]]의 것이다.

$f$를 차수가 $n$인 모닉 다항식이라 하고, $\mathcal{N}$을 $I$ 위의 $f$의 방정식의 해 공간이라 하자.

**인수분해와 인수마다의 열.** 자연수 $s$, 모닉 기약 다항식의 열 $g_1, \dots, g_s$, 자연수의 열 $e_1, \dots, e_s$가 다음 두 조건을 만족한다고 하자. (가) $f = g_1^{e_1} \cdots g_s^{e_s}$이다. (나) $i \ne j$이면 $g_i \ne g_j$이고 $g_i^{e_i}$와 $g_j^{e_j}$는 서로소이다. 실계수 다항식의 인수분해의 (3)을 최고차계수가 $1$인 $f$에 쓰면 이런 열이 있다. 그 (2)에 의해 각 $g_j$는 어떤 실수 $r$에 대한 $X - r$이거나 $0 < b$인 어떤 실수 $a$, $b$에 대한 $(X - a)^2 + b^2$이고, $r$과 $a$, $b$는 $g_j$로 하나로 정해진다. $j \in \{1, \dots, s\}$마다 길이 $d_j = e_j \deg g_j$인 $\mathcal{Y}_I$의 열 $\mathcal{B}_j$를 다음과 같이 정한다.

- $g_j = X - r$이면 $d_j = e_j$이고, $\mathcal{B}_j$의 $l$번째 항($1 \le l \le e_j$)은 $(p_{l-1}|_I)E_r$, 곧 $t \in I$에서의 값이 $t^{l-1}\exp(rt)$인 함수이다.
- $g_j = (X - a)^2 + b^2$이면 $d_j = 2e_j$이고, $\mathcal{B}_j$의 $l$번째 항은 $1 \le l \le e_j$이면 $(p_{l-1}|_I)E_a\cos_b$, $e_j < l \le 2e_j$이면 $(p_{l-1-e_j}|_I)E_a\sin_b$이다. 곧 $t \in I$에서의 값이 차례로 $t^{l-1}\exp(at)\cos(bt)$, $t^{l-1-e_j}\exp(at)\sin(bt)$인 함수이다.

다음이 성립한다.

1. (기저) 모든 $j$에서 $\mathcal{B}_j$는 $\operatorname{Ker}(g_j^{e_j})(\mathsf{D})$의 기저이다. 부분공간들 $\operatorname{Ker}(g_1^{e_1})(\mathsf{D}), \dots, \operatorname{Ker}(g_s^{e_s})(\mathsf{D})$는 일차독립이고 그 합은 $\mathcal{N}$이다. $\mathcal{B}_1, \dots, \mathcal{B}_s$를 차례로 이어 붙인 열은 길이가 $d_1 + \cdots + d_s = n$이고 $\mathcal{N}$의 기저이다. 따라서 $I$ 위의 $f$의 방정식의 해는 정확히 이 $n$개의 함수의 일차결합이고, 그 계수는 해로 하나씩 정해진다.
2. (초깃값 문제와 비동차 방정식) 이 기저를 $\varphi_1, \dots, \varphi_n$이라 하자.
   - (i) $t_0 \in I$이고 $c \in \mathbb{R}^n$이면, $I$ 위에서 초깃값 문제 "$I$ 위의 $f$의 방정식, $y(t_0) = c_1$, …, $y^{(n-1)}(t_0) = c_n$"의 해는 $\varphi_1, \dots, \varphi_n$의 일차결합 가운데 정확히 하나이다.
   - (ii) $g : I \to \mathbb{R}$가 연속함수이고 $y_p$가 $I$ 위에서 계수가 $f$의 방정식과 같고 오른쪽이 $g$인 $n$계 선형 방정식의 해라 하자. 함수 $y : I \to \mathbb{R}$가 $I$ 위에서 그 방정식의 해인 것은 정확히 실수 $c_1, \dots, c_n$이 있어 $y = y_p + c_1\varphi_1 + \cdots + c_n\varphi_n$일 때이고, 그 $c_1, \dots, c_n$은 하나씩 정해진다.
3. (복소수 근과 해)
   - (i) 실수 $x$가 $f$의 어떤 복소수 근의 실수부인 것은 정확히, 어떤 $j$에서 $g_j = X - x$이거나 $0 < b$인 어떤 실수 $b$에 대하여 $g_j = (X - x)^2 + b^2$일 때이다. 따라서 $\rho$가 실수일 때, $f$의 모든 복소수 근 $z$에서 $\operatorname{Re} z < \rho$인 것은 정확히, $g_j = X - r$인 모든 $j$에서 $r < \rho$이고 $g_j = (X - a)^2 + b^2$ ($0 < b$)인 모든 $j$에서 $a < \rho$일 때이다.
   - (ii) $z$가 $f$의 복소수 근이고 $\alpha = \operatorname{Re} z$, $\beta = \operatorname{Im} z$라 하면, $E_\alpha\cos_\beta$와 $E_\alpha\sin_\beta$는 $I$ 위의 $f$의 방정식의 해이다. 곧 $t \in I$에서의 값이 $\exp(\alpha t)\cos(\beta t)$, $\exp(\alpha t)\sin(\beta t)$인 함수는 해이다. $\beta = 0$이면 $E_\alpha\cos_\beta = E_\alpha$이다.
4. (2계) $p$, $q$가 실수이고 $\Delta = p^2 - 4q$라 하자. $I$ 위의 동차 방정식 $y'' + py' + qy = 0$의 특성다항식은 $X^2 + pX + q$이다.
   - (i) $\Delta > 0$이면 $r_1 = (-p + \sqrt{\Delta})/2$와 $r_2 = (-p - \sqrt{\Delta})/2$는 서로 다른 실수이고, $X^2 + pX + q = (X - r_1)(X - r_2)$이며, $E_{r_1}$, $E_{r_2}$가 해 공간의 기저이다.
   - (ii) $\Delta = 0$이면 $r = -p/2$에 대하여 $X^2 + pX + q = (X - r)^2$이고, $E_r$, $(p_1|_I)E_r$가 해 공간의 기저이다.
   - (iii) $\Delta < 0$이면 $a = -p/2$, $b = \sqrt{-\Delta}/2$에 대하여 $0 < b$이고 $X^2 + pX + q = (X - a)^2 + b^2$이며, $E_a\cos_b$, $E_a\sin_b$가 해 공간의 기저이다.
:::

:::english
$n$ is a natural number and $I$ is an interval. $\mathcal{Y}_I$, the differentiation map $\mathsf{D}$, $E_c$, $\cos_b$, $\sin_b$, $p_j|_I$, "the equation of $f$ on $I$" and the characteristic polynomial of an equation are those of the entry on linear equations with constant coefficients, and solution spaces are those of the entry on solution spaces of linear equations of order $n$. "Concatenating in order" is that of the entry on concatenating bases. Complex roots of a polynomial are those of the entry on factoring real polynomials, and $a + bi$, $\operatorname{Re}$, $\operatorname{Im}$ are the usual ones.

Let $f$ be a monic polynomial of degree $n$ and let $\mathcal{N}$ be the solution space of the equation of $f$ on $I$.

**The factorization and the sequence for each factor.** Let $s$ be a natural number, $g_1, \dots, g_s$ a sequence of monic irreducible polynomials and $e_1, \dots, e_s$ a sequence of natural numbers satisfying the following two conditions. (a) $f = g_1^{e_1} \cdots g_s^{e_s}$. (b) If $i \ne j$, then $g_i \ne g_j$ and $g_i^{e_i}$ and $g_j^{e_j}$ are coprime. Applying item (3) of the entry on factoring real polynomials to $f$, whose leading coefficient is $1$, such sequences exist. By item (2) of that entry each $g_j$ is $X - r$ for some real number $r$ or $(X - a)^2 + b^2$ for some real numbers $a$, $b$ with $0 < b$, and $r$ and $a$, $b$ are determined by $g_j$. For each $j \in \{1, \dots, s\}$ define a sequence $\mathcal{B}_j$ in $\mathcal{Y}_I$ of length $d_j = e_j \deg g_j$ as follows.

- If $g_j = X - r$, then $d_j = e_j$ and the $l$th term of $\mathcal{B}_j$ ($1 \le l \le e_j$) is $(p_{l-1}|_I)E_r$, the function with value $t^{l-1}\exp(rt)$ at $t \in I$.
- If $g_j = (X - a)^2 + b^2$, then $d_j = 2e_j$ and the $l$th term of $\mathcal{B}_j$ is $(p_{l-1}|_I)E_a\cos_b$ if $1 \le l \le e_j$ and $(p_{l-1-e_j}|_I)E_a\sin_b$ if $e_j < l \le 2e_j$, that is, the functions with values $t^{l-1}\exp(at)\cos(bt)$ and $t^{l-1-e_j}\exp(at)\sin(bt)$ at $t \in I$, respectively.

Then the following hold.

1. (Basis) For every $j$, $\mathcal{B}_j$ is a basis of $\operatorname{Ker}(g_j^{e_j})(\mathsf{D})$. The subspaces $\operatorname{Ker}(g_1^{e_1})(\mathsf{D}), \dots, \operatorname{Ker}(g_s^{e_s})(\mathsf{D})$ are independent and their sum is $\mathcal{N}$. The sequence obtained by concatenating $\mathcal{B}_1, \dots, \mathcal{B}_s$ in order has length $d_1 + \cdots + d_s = n$ and is a basis of $\mathcal{N}$. Hence the solutions of the equation of $f$ on $I$ are exactly the linear combinations of these $n$ functions, and the coefficients are determined by the solution.
2. (Initial value problems and nonhomogeneous equations) Write this basis as $\varphi_1, \dots, \varphi_n$.
   - (i) If $t_0 \in I$ and $c \in \mathbb{R}^n$, then the solution on $I$ of the initial value problem "the equation of $f$ on $I$, $y(t_0) = c_1$, …, $y^{(n-1)}(t_0) = c_n$" is exactly one of the linear combinations of $\varphi_1, \dots, \varphi_n$.
   - (ii) Let $g : I \to \mathbb{R}$ be continuous and let $y_p$ be a solution on $I$ of the linear equation of order $n$ with the same coefficients as the equation of $f$ and right-hand side $g$. A function $y : I \to \mathbb{R}$ is a solution of that equation on $I$ exactly when there are real numbers $c_1, \dots, c_n$ with $y = y_p + c_1\varphi_1 + \cdots + c_n\varphi_n$, and these $c_1, \dots, c_n$ are uniquely determined.
3. (Complex roots and solutions)
   - (i) A real number $x$ is the real part of some complex root of $f$ exactly when, for some $j$, $g_j = X - x$ or $g_j = (X - x)^2 + b^2$ for some real $b$ with $0 < b$. Hence, for a real number $\rho$, every complex root $z$ of $f$ satisfies $\operatorname{Re} z < \rho$ exactly when $r < \rho$ for every $j$ with $g_j = X - r$ and $a < \rho$ for every $j$ with $g_j = (X - a)^2 + b^2$ ($0 < b$).
   - (ii) If $z$ is a complex root of $f$, $\alpha = \operatorname{Re} z$ and $\beta = \operatorname{Im} z$, then $E_\alpha\cos_\beta$ and $E_\alpha\sin_\beta$ are solutions of the equation of $f$ on $I$; that is, the functions with values $\exp(\alpha t)\cos(\beta t)$ and $\exp(\alpha t)\sin(\beta t)$ at $t \in I$ are solutions. If $\beta = 0$, then $E_\alpha\cos_\beta = E_\alpha$.
4. (Order two) Let $p$, $q$ be real numbers and $\Delta = p^2 - 4q$. The characteristic polynomial of the homogeneous equation $y'' + py' + qy = 0$ on $I$ is $X^2 + pX + q$.
   - (i) If $\Delta > 0$, then $r_1 = (-p + \sqrt{\Delta})/2$ and $r_2 = (-p - \sqrt{\Delta})/2$ are distinct real numbers, $X^2 + pX + q = (X - r_1)(X - r_2)$, and $E_{r_1}$, $E_{r_2}$ form a basis of the solution space.
   - (ii) If $\Delta = 0$, then $X^2 + pX + q = (X - r)^2$ for $r = -p/2$, and $E_r$, $(p_1|_I)E_r$ form a basis of the solution space.
   - (iii) If $\Delta < 0$, then for $a = -p/2$ and $b = \sqrt{-\Delta}/2$ we have $0 < b$ and $X^2 + pX + q = (X - a)^2 + b^2$, and $E_a\cos_b$, $E_a\sin_b$ form a basis of the solution space.
:::

## 직관

특성다항식을 실수 안에서 더는 쪼갤 수 없는 조각으로 나누면, 조각은 $X - r$과 $(X - a)^2 + b^2$ 두 가지뿐입니다. 같은 조각을 모아 거듭제곱으로 쓰면 서로 다른 거듭제곱들은 공통인 모닉 약수가 $1$뿐이므로, 해 공간은 거듭제곱마다의 해 공간으로 깔끔하게 나뉩니다([[constant-coefficient-linear-equation|상수계수 선형 방정식과 특성다항식]]의 (4)). 각 조각의 해 공간의 기저는 앞의 두 항목이 이미 구했습니다. $(X - r)^m$에서는 $t^j\exp(rt)$ ($j < m$)이고, $((X - a)^2 + b^2)^k$에서는 $t^j\exp(at)\cos(bt)$와 $t^j\exp(at)\sin(bt)$ ($j < k$)입니다. 나뉜 공간들의 기저를 이어 붙이면 전체의 기저가 됩니다.

개수도 맞습니다. 조각 $X - r$의 $m$제곱은 함수 $m$개를, $(X - a)^2 + b^2$의 $k$제곱은 함수 $2k$개를 주고, 이것은 그 거듭제곱의 차수와 같습니다. 차수를 모두 더하면 $n$이므로 함수는 모두 $n$개이고, 해 공간의 차원도 $n$입니다.

같은 조각을 모으는 것이 중요합니다. $(X - 1)^2$을 $X - 1$과 $X - 1$로 따로 세면 같은 함수 $\exp(t)$가 두 번 나와 기저가 되지 않습니다(아래 반례). (3)은 이 기저의 함수들이 복소수 근의 실수부로 얼마나 빨리 자라거나 줄어드는지를 읽게 해 줍니다. 근 $\alpha + \beta i$에서 오는 $\exp(\alpha t)\cos(\beta t)$는 해이고, 그 크기를 정하는 것은 실수부 $\alpha$입니다.

## 증명

:::idea
서로소인 거듭제곱마다의 해 공간이 일차독립이고 합이 전체 해 공간이므로, 각 해 공간의 기저(앞의 두 항목)를 이어 붙이면 기저이다.
:::

:::hint
해 공간을 핵 $\operatorname{Ker} f(\mathsf{D})$로 보고, 상수계수 선형 방정식과 특성다항식의 (4)를 $f_j = g_j^{e_j}$에 써 보세요.
:::

:::hint
(3)은 실계수 다항식의 인수분해의 (4)의 (iii)이 복소수 근을 $g_j$로 모두 적어 준다는 것에서 나옵니다.
:::

:::proof
"상수계수 (n)"은 [[constant-coefficient-linear-equation|상수계수 선형 방정식과 특성다항식]]의 번호, "중근 (n)"은 [[exponential-solutions-and-repeated-roots|지수함수 해와 중근]]의 번호, "복소수 근 (n)"은 [[real-solutions-from-complex-roots|복소수 근에서 얻는 실수 해]]의 번호, "인수분해 (n)"은 [[factorization-of-real-polynomials|실계수 다항식의 인수분해]]의 번호, "해 공간 (n)"은 [[solution-space-of-order-n-equation|n계 선형 방정식의 해 공간]]의 번호이다.

**(1).** 모든 $j$에서 $f_j = g_j^{e_j}$로 둔다. $g_j$는 모닉이고 차수가 $1$ 이상이므로 [[degree-of-a-polynomial|다항식의 차수]]의 (5)에 의해 $f_j$는 차수가 $e_j\deg g_j = d_j \ge 1$인 모닉 다항식이다. (나)에 의해 $i \ne j$이면 $f_i$와 $f_j$는 서로소이고, (가)에 의해 $f = f_1 \cdots f_s$이다. 상수계수 (4)를 이 열에 쓰면, $K_j = \operatorname{Ker} f_j(\mathsf{D})$에 대하여 $K_j$는 $I$ 위의 $f_j$의 방정식의 해 공간이고, 부분공간들 $K_1, \dots, K_s$는 일차독립이며 $K_1 + \cdots + K_s = \operatorname{Ker} f(\mathsf{D})$이다. 상수계수 (2)의 (iii)에 의해 $\operatorname{Ker} f(\mathsf{D})$는 $\mathcal{N}$과 같은 집합이다.

$\mathcal{B}_j$가 $K_j$의 기저임을 보인다. $g_j = X - r$이면 $\mathcal{B}_j$는 중근의 $w_0, \dots, w_{e_j - 1}$(그 $r$에 대한 것)이고, 중근 (2)를 $m = e_j$에 쓰면 이것은 $\operatorname{Ker}\bigl((X - r)^{e_j}\bigr)(\mathsf{D}) = K_j$의 기저이다. $g_j = (X - a)^2 + b^2$ ($0 < b$)이면 $\mathcal{B}_j$는 복소수 근의 $u_0, \dots, u_{e_j - 1}, v_0, \dots, v_{e_j - 1}$(그 $a$, $b$에 대한 것. $b \ne 0$이다)이고, 복소수 근 (2)를 $k = e_j$에 쓰면 이것은 $K_j$의 기저이다.

[[concatenating-bases|기저를 이어 붙이기]]의 (3)을 $V = \mathcal{Y}_I$, 부분공간의 열 $K_1, \dots, K_s$, 길이의 열 $d_1, \dots, d_s$와 $b_{j,l} = (\mathcal{B}_j$의 $l$번째 항$)$에 쓰면, $\mathcal{B}_1, \dots, \mathcal{B}_s$를 차례로 이어 붙인 열은 $K_1 + \cdots + K_s = \mathcal{N}$의 기저이고 길이는 $d_1 + \cdots + d_s$이다. 인수분해 (3)의 (iv)에 의해 이 합은 $e_1\deg g_1 + \cdots + e_s\deg g_s = \deg f = n$이다. $\mathcal{N}$의 연산은 $\mathbb{R}^I$의 연산을 제한한 것이고 $\mathcal{Y}_I$의 연산도 그러하므로, 이 열은 해 공간 $\mathcal{N}$의 기저이다. 마지막 문장은 [[basis|기저]]의 정의(모든 원소가 이 열의 일차결합으로 꼭 하나씩 쓰인다)이다.

**(2).** (i) 해 공간 (3)에 의해 $I$ 위에서 이 초깃값 문제의 해 $y$가 정확히 하나 있고 $y \in \mathcal{N}$이다. (1)에 의해 $y$는 $\varphi_1, \dots, \varphi_n$의 일차결합이다. 이 일차결합 가운데 다른 것은 초깃값 문제의 해가 아니다. 해는 $y$ 하나뿐이고, (1)에 의해 서로 다른 계수의 일차결합은 서로 다른 함수이기 때문이다.

(ii) 해 공간 (5)에 의해 $y$가 해인 것은 정확히 $y = y_p + h$인 $h \in \mathcal{N}$이 있을 때이고 그런 $h$는 하나뿐이다. (1)에 의해 $h \in \mathcal{N}$인 것은 정확히 $h$가 $\varphi_1, \dots, \varphi_n$의 일차결합일 때이고 그 계수는 하나씩 정해진다.

**(3).** (i) 인수분해 (4)의 (iii)에 의해 복소수 $z$가 $f$의 복소수 근인 것은 정확히, 어떤 $j$와 실수 $r$에 대하여 $g_j = X - r$이고 $z = \iota(r)$이거나, 어떤 $j$와 $0 < b$인 실수 $a$, $b$에 대하여 $g_j = (X - a)^2 + b^2$이고 $z$가 $a + bi$와 $a - bi$ 가운데 하나일 때이다. 복소수체의 (2)의 (ii)에 의해 $\operatorname{Re}\iota(r) = r$이고, 그 (4)에 의해 $a - bi = a + (-b)i$이므로 $\operatorname{Re}(a + bi) = \operatorname{Re}(a - bi) = a$이다. 따라서 $f$의 복소수 근의 실수부는 정확히 그런 $r$과 $a$이고, 첫 문장이 나온다. 둘째 문장: 모든 복소수 근의 실수부가 $\rho$보다 작다는 것은 첫 문장에 의해 그런 $r$과 $a$가 모두 $\rho$보다 작다는 것과 같다.

(ii) [[complex-field|복소수체]]의 (4)에 의해 $z = \alpha + \beta i$이다. $\beta = 0$이면 같은 (4)에 의해 $z = \alpha + 0i = \iota(\alpha)$이므로 인수분해 (4)의 (i)에 의해 $\alpha$는 $f$의 근이고, 상수계수 (3)의 (iv)에 의해 $E_\alpha$는 해이다. [[cosine-and-sine|코사인과 사인]]의 (2)에 의해 $\cos 0 = 1$, $\sin 0 = 0$이므로 $\cos_0$은 값이 $1$인 상수함수이고 $\sin_0$은 값이 $0$인 상수함수이다. 따라서 $E_\alpha\cos_0 = E_\alpha$는 해이고, $E_\alpha\sin_0$은 영함수이므로 해 공간 $\mathcal{N}$의 원소, 곧 해이다. $\beta \ne 0$이면 인수분해 (4)의 (ii)를 $a = \alpha$, $b = \beta$에 써서 $(X - \alpha)^2 + \beta^2 \mid f$이고, 복소수 근 (3)을 $a = \alpha$, $b = \beta$, $k = 1$에 쓰면 $u_0 = E_\alpha\cos_\beta$와 $v_0 = E_\alpha\sin_\beta$는 해이다.

**(4).** $y'' + py' + qy = 0$은 $a_1 = p$, $a_0 = q$인 상수계수 선형 방정식이므로 특성다항식은 $X^2 + pX + q$이다.

(i) $\Delta > 0$이면 [[square-root-exists|제곱근의 존재]]의 (1)과 (2)에 의해 $\sqrt{\Delta} > 0$이므로 $r_1 - r_2 = \sqrt{\Delta} \ne 0$이다. $r_1 + r_2 = -p$이고 $r_1r_2 = (p^2 - \Delta)/4 = q$이므로 $(X - r_1)(X - r_2) = X^2 - (r_1 + r_2)X + r_1r_2 = X^2 + pX + q$이다. $s = 2$, $g_1 = X - r_1$, $g_2 = X - r_2$, $e_1 = e_2 = 1$로 두면 $g_1$, $g_2$는 차수가 $1$인 모닉 다항식이라 기약이고([[irreducible-polynomial|기약 다항식]]의 (3)의 (ii)), $g_1 \ne g_2$이며, [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (5)에 의해 서로소이다. (1)을 쓰면 $\mathcal{B}_1 = E_{r_1}$, $\mathcal{B}_2 = E_{r_2}$를 이어 붙인 열이 기저이다.

(ii) $\Delta = 0$이면 $q = p^2/4$이므로 $(X - r)^2 = X^2 + pX + p^2/4 = X^2 + pX + q$이다. 중근 (2)를 $m = 2$에 쓰면 $w_0 = E_r$, $w_1 = (p_1|_I)E_r$가 기저이다.

(iii) $\Delta < 0$이면 $-\Delta > 0$이므로 $\sqrt{-\Delta} > 0$이고 $b > 0$이다. $b^2 = -\Delta/4 = q - p^2/4$이므로 $(X - a)^2 + b^2 = X^2 + pX + p^2/4 + q - p^2/4 = X^2 + pX + q$이다. 복소수 근 (2)를 $k = 1$에 쓰면 $u_0 = E_a\cos_b$, $v_0 = E_a\sin_b$가 기저이다. $\blacksquare$
:::

## 예시와 반례

:::example[$y''' - 3y' + 2y = 0$의 해 공간과 초깃값 문제]
특성다항식은 $f = X^3 - 3X + 2$이고 $f(1) = 0$이므로 $X - 1$로 나누면 $f = (X - 1)(X^2 + X - 2) = (X - 1)^2(X + 2)$입니다. $s = 2$, $g_1 = X - 1$, $e_1 = 2$, $g_2 = X + 2 = X - (-2)$, $e_2 = 1$로 두면 (가)가 성립하고, $X - 1$과 $X + 2$는 차수가 $1$이라 모닉 기약 다항식이며([[irreducible-polynomial|기약 다항식]]의 (3)의 (ii)), 서로 다르고, [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (5)에 의해 $(X - 1)^2$과 $X + 2$는 서로소이므로 (나)도 성립합니다. (1)에 의해 어느 구간 위에서나 $\exp(t)$, $t\exp(t)$, $\exp(-2t)$가 해 공간의 기저입니다.

$\mathbb{R}$ 위에서 $y(0) = 0$, $y'(0) = 0$, $y''(0) = 9$인 해를 구해 봅니다. $y = c_1\exp(t) + c_2t\exp(t) + c_3\exp(-2t)$라 하면 $y' = (c_1 + c_2 + c_2t)\exp(t) - 2c_3\exp(-2t)$, $y'' = (c_1 + 2c_2 + c_2t)\exp(t) + 4c_3\exp(-2t)$이므로 $t = 0$에서
$$
\begin{aligned}
c_1 + c_3 &= 0, \\
c_1 + c_2 - 2c_3 &= 0, \\
c_1 + 2c_2 + 4c_3 &= 9
\end{aligned}
$$
입니다. 첫 식에서 $c_1 = -c_3$이고 둘째 식에서 $c_2 = 3c_3$이며, 셋째 식에 넣으면 $9c_3 = 9$입니다. 따라서 $c_3 = 1$, $c_1 = -1$, $c_2 = 3$이고, (2)의 (i)에 의해 해는 $(-1 + 3t)\exp(t) + \exp(-2t)$ 하나입니다.
:::

:::counterexample[$(X - 1)^2$을 $X - 1$ 두 개로 따로 세면 기저를 얻지 못한다]
$y'' - 2y' + y = 0$의 특성다항식은 $(X - 1)^2$입니다. $s = 2$, $g_1 = g_2 = X - 1$, $e_1 = e_2 = 1$로 두어도 (가) $f = g_1g_2$는 성립하지만 (나)는 성립하지 않습니다($g_1 = g_2$이고, $X - 1$은 $g_1$과 $g_2$를 함께 나누는 $1$이 아닌 모닉 다항식이라 둘은 서로소가 아닙니다). 이 열로 $\mathcal{B}_1$, $\mathcal{B}_2$를 정하면 둘 다 $E_1$ 하나로 된 열이고, 이어 붙인 열 $E_1$, $E_1$은 $1\cdot E_1 + (-1)E_1 = o$이므로 일차독립이 아닙니다. 같은 조각을 $(X - 1)^2$으로 모으면 $s = 1$, $e_1 = 2$이고 기저는 $\exp(t)$, $t\exp(t)$입니다. 이 예는 (나)를 뺄 수 없다는 것을 보여 줍니다.
:::

## 확인 질문

:::check[$y'' + 4y' + 13y = 0$의 해는 무엇인가?]
$p = 4$, $q = 13$이므로 $\Delta = 16 - 52 = -36 < 0$입니다. (4)의 (iii)에서 $a = -2$, $b = \sqrt{36}/2 = 3$이고 $X^2 + 4X + 13 = (X + 2)^2 + 9$입니다. 해는 정확히 $t$에서의 값이 $\exp(-2t)\bigl(c_1\cos(3t) + c_2\sin(3t)\bigr)$인 함수들입니다.
:::

:::check[$y'' - 3y' = 0$에서 $y(0) = 1$, $y'(0) = 3$인 해는 무엇인가?]
$\Delta = 9 > 0$이고 $r_1 = (3 + 3)/2 = 3$, $r_2 = 0$입니다. 해는 $c_1\exp(3t) + c_2$ 꼴이고 $c_1 + c_2 = 1$, $3c_1 = 3$에서 $c_1 = 1$, $c_2 = 0$입니다. 해는 $\exp(3t)$입니다.
:::
