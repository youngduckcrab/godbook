---
title: 아크탄젠트와 실계수 유리함수의 원시함수
title_en: The Arctangent and Antiderivatives of Real Rational Functions
aliases: [아크탄젠트, 역탄젠트, 유리함수의 적분, arctangent, inverse tangent, integration of rational functions]
kind: theorem
field: real-analysis
msc: ["26A36", "26A09"]
level: undergrad
summary: 탄젠트의 역함수로 아크탄젠트를 정의하고 도함수를 구한다. 분모의 근이 없는 구간에서 실계수 유리함수는 유리함수, 일차식의 절댓값의 로그, 근이 없는 이차식의 로그, 아크탄젠트의 일차결합인 원시함수를 갖는다.
requires: [cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, inverse-cosine, trigonometric-addition-formulas, square-root-exists, real-valued-function, interval, derivative, derivative-rules, chain-rule, derivative-and-monotonicity, inverse-of-strictly-monotone-function, derivative-of-inverse-function, natural-logarithm, absolute-value, antiderivative-and-integral-of-power, injective-surjective-bijective, inverse-function, polynomials-and-polynomial-functions, evaluation-homomorphism, formal-derivative, factorization-of-real-polynomials, derivations-on-a-rational-function-field, partial-fractions-over-a-field, order-at-an-irreducible-polynomial, hermite-reduction, finite-sum-of-reals]
proof: full
sources:
  - ref: chen-kauers-koutschan-creative-telescoping
    loc: "1.2절 Rational Integration: Ostrogradsky–Hermite reduction, p. 8"
    checked: original
    note: "출처는 복소수 계수의 유리함수의 부정적분이 유리함수와 로그의 일차결합이라는 것을 적는다. 이 항목은 실수 계수로 구간 위의 원시함수를 다루고, 복소수의 로그 대신 근이 없는 이차식의 로그와 아크탄젠트를 쓴다."
  - ref: lebl-basic-analysis-2
    loc: "11.4절 11.4.4소절 Exercises, Exercise 11.4.11 (p.168)"
    checked: original
    note: "출처의 연습문제는 열린구간 (−π/2, π/2) 에서 탄젠트가 순증가임을 보여 역함수 arctan 이 있다고 하고, 그 도함수가 1/(1 + x²) 임을 보이라고 한다. 이 항목의 정의와 (1)이 같은 길이다. 예시의 arctan 1 = π/4 는 연습문제의 d)에서 급수의 합을 구할 때에도 쓰인다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 표수와 p∤p' 의 가정이 빠졌던 직관을 고치고 유일성 증명의 끝 경우를 보충했다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
코사인 $\cos$와 사인 $\sin$은 [[cosine-and-sine|코사인과 사인]], $\pi$는 [[definition-of-pi|원주율]], $\arccos$는 [[inverse-cosine|아크코사인]], $\ln$은 [[natural-logarithm|자연로그]]의 것이다. [[interval|구간]], [[derivative|미분가능과 도함수]], [[derivative-and-monotonicity|순증가]], [[antiderivative-and-integral-of-power|원시함수]], [[square-root-exists|제곱근]]은 그 항목들의 것이다. $B \in \mathbb{R}[X]$의 실수 $x$에서의 값 $B(x)$와 근은 [[evaluation-homomorphism|대입 준동형]]의 것이다.

**아크탄젠트.** $J = (-\pi/2, \pi/2)$를 열린구간이라 하자. $\theta \in J$이면 $0 < \cos \theta$이므로 $T(\theta) = \dfrac{\sin \theta}{\cos \theta}$로 정한 함수 $T : J \to \mathbb{R}$가 있다. 아래 (1)의 (i)에 의해 $T$는 전단사이다. 그 [[inverse-function|역함수]]를 $\arctan : \mathbb{R} \to J$로 쓰고 **아크탄젠트**(arctangent)라 한다. 곧 실수 $x$와 $\theta \in J$에 대하여 $\arctan x = \theta$인 것은 정확히 $\dfrac{\sin \theta}{\cos \theta} = x$일 때이다.

다음이 성립한다. $x$는 실수이다.

1. (아크탄젠트의 성질)
   - (i) $T$는 순증가인 전단사이다. $\arctan$는 순증가이고 $-\dfrac{\pi}{2} < \arctan x < \dfrac{\pi}{2}$이다.
   - (ii) $\arctan 0 = 0$이고 $\arctan(-x) = -\arctan x$이다. 또
     $$
     \begin{aligned}
     \cos(\arctan x) &= \frac{1}{\sqrt{1 + x^2}}, \\
     \sin(\arctan x) &= \frac{x}{\sqrt{1 + x^2}}
     \end{aligned}
     $$
     이다.
   - (iii) $\arctan$는 미분가능한 함수이고 $\arctan'(x) = \dfrac{1}{1 + x^2}$이다.
   - (iv) $\arctan x = \dfrac{\pi}{2} - \arccos\Bigl(\dfrac{x}{\sqrt{1 + x^2}}\Bigr)$이다.
2. (기본이 되는 원시함수) $r$, $a$, $b$가 실수이고 $0 < b$라 하자.
   - (i) $I$가 $r \notin I$인 구간이면 $\ln|x - r|$로 정한 함수 $I \to \mathbb{R}$는 $\dfrac{1}{x - r}$로 정한 함수의 원시함수이다.
   - (ii) $\dfrac{1}{2}\ln\bigl((x - a)^2 + b^2\bigr)$로 정한 함수 $\mathbb{R} \to \mathbb{R}$는 $\dfrac{x - a}{(x - a)^2 + b^2}$로 정한 함수의 원시함수이다.
   - (iii) $\dfrac{1}{b}\arctan\Bigl(\dfrac{x - a}{b}\Bigr)$로 정한 함수 $\mathbb{R} \to \mathbb{R}$는 $\dfrac{1}{(x - a)^2 + b^2}$로 정한 함수의 원시함수이다.
3. (실계수 유리함수) $A, B \in \mathbb{R}[X]$이고 $B \ne 0$이며, $I$가 $B$의 근을 원소로 갖지 않는 구간이라 하자. $f(x) = \dfrac{A(x)}{B(x)}$로 정한 $f : I \to \mathbb{R}$에 대하여, 정수 $s, t \ge 0$과 $I$에 근이 없는 $Q \in \mathbb{R}[X]$, $P \in \mathbb{R}[X]$, $B$의 근 $r_1, \dots, r_s$, 실수 $\lambda_i, \mu_j, \nu_j, a_j, b_j$($0 < b_j$)가 있어
   $$
   \begin{aligned}
   &F(x) \\
   &= \frac{P(x)}{Q(x)} + \sum_{i=1}^{s} \lambda_i\ln|x - r_i| \\
   &\ + \sum_{j=1}^{t} \mu_j\ln\bigl((x - a_j)^2 + b_j^2\bigr) \\
   &\ + \sum_{j=1}^{t} \nu_j\arctan\Bigl(\frac{x - a_j}{b_j}\Bigr)
   \end{aligned}
   $$
   로 정한 $F : I \to \mathbb{R}$가 $f$의 원시함수이다. $j$마다 $(X - a_j)^2 + b_j^2$은 $B$를 나눈다. $f$의 원시함수는 모두 $F$에 실수 하나를 더한 것이다.
:::

:::english
Here $\cos$, $\sin$, $\pi$, $\arccos$ and $\ln$ are those of the corresponding items, as are intervals, differentiability and derivatives, strictly increasing functions, antiderivatives and square roots. The value $B(x)$ of $B \in \mathbb{R}[X]$ at a real number $x$ and the notion of root are those of the evaluation homomorphism.

**Arctangent.** Let $J = (-\pi/2, \pi/2)$ be the open interval. For $\theta \in J$ we have $0 < \cos \theta$, so there is a function $T : J \to \mathbb{R}$ given by $T(\theta) = \dfrac{\sin \theta}{\cos \theta}$. By (1)(i) below, $T$ is a bijection. Its inverse function is written $\arctan : \mathbb{R} \to J$ and called the **arctangent**. That is, for a real number $x$ and $\theta \in J$, $\arctan x = \theta$ exactly when $\dfrac{\sin \theta}{\cos \theta} = x$.

The following hold for real numbers $x$.

1. (Properties of the arctangent)
   - (i) $T$ is a strictly increasing bijection. The function $\arctan$ is strictly increasing and $-\dfrac{\pi}{2} < \arctan x < \dfrac{\pi}{2}$.
   - (ii) $\arctan 0 = 0$ and $\arctan(-x) = -\arctan x$. Moreover
     $$
     \begin{aligned}
     \cos(\arctan x) &= \frac{1}{\sqrt{1 + x^2}}, \\
     \sin(\arctan x) &= \frac{x}{\sqrt{1 + x^2}}.
     \end{aligned}
     $$
   - (iii) $\arctan$ is differentiable and $\arctan'(x) = \dfrac{1}{1 + x^2}$.
   - (iv) $\arctan x = \dfrac{\pi}{2} - \arccos\Bigl(\dfrac{x}{\sqrt{1 + x^2}}\Bigr)$.
2. (Basic antiderivatives) Let $r$, $a$, $b$ be real numbers with $0 < b$.
   - (i) If $I$ is an interval with $r \notin I$, the function $I \to \mathbb{R}$ given by $\ln|x - r|$ is an antiderivative of the function given by $\dfrac{1}{x - r}$.
   - (ii) The function $\mathbb{R} \to \mathbb{R}$ given by $\dfrac{1}{2}\ln\bigl((x - a)^2 + b^2\bigr)$ is an antiderivative of the function given by $\dfrac{x - a}{(x - a)^2 + b^2}$.
   - (iii) The function $\mathbb{R} \to \mathbb{R}$ given by $\dfrac{1}{b}\arctan\Bigl(\dfrac{x - a}{b}\Bigr)$ is an antiderivative of the function given by $\dfrac{1}{(x - a)^2 + b^2}$.
3. (Real rational functions) Let $A, B \in \mathbb{R}[X]$ with $B \ne 0$, let $I$ be an interval containing no root of $B$, and let $f : I \to \mathbb{R}$ be given by $f(x) = \dfrac{A(x)}{B(x)}$. There are integers $s, t \ge 0$, a polynomial $Q \in \mathbb{R}[X]$ without roots in $I$, a polynomial $P \in \mathbb{R}[X]$, roots $r_1, \dots, r_s$ of $B$, and real numbers $\lambda_i, \mu_j, \nu_j, a_j, b_j$ with $0 < b_j$, such that the function $F : I \to \mathbb{R}$ given by
   $$
   \begin{aligned}
   &F(x) \\
   &= \frac{P(x)}{Q(x)} + \sum_{i=1}^{s} \lambda_i\ln|x - r_i| \\
   &\ + \sum_{j=1}^{t} \mu_j\ln\bigl((x - a_j)^2 + b_j^2\bigr) \\
   &\ + \sum_{j=1}^{t} \nu_j\arctan\Bigl(\frac{x - a_j}{b_j}\Bigr)
   \end{aligned}
   $$
   is an antiderivative of $f$. For each $j$, $(X - a_j)^2 + b_j^2$ divides $B$. Every antiderivative of $f$ is $F$ plus a real number.
:::

## 직관

대수로 얻은 식을 실함수의 식으로 옮기는 항목입니다. 앞의 정리들은 $\frac{A}{D}$를 로그 미분의 일차결합으로 쓰는데, $\frac{1}{x^2 + 1}$은 유수가 $\frac{1}{2i}$와 $-\frac{1}{2i}$이므로 실수만으로는 그렇게 쓸 수 없습니다. 실함수에서는 이 자리에 새 함수 하나가 필요하고, 그것이 아크탄젠트입니다. 각을 기울기로 바꾸는 탄젠트를 거꾸로 읽은 함수입니다.

실계수 기약 다항식은 일차식과 근이 없는 이차식뿐입니다. 그래서 부분분수의 조각도 세 가지뿐이고, 조각마다 로그나 아크탄젠트 하나로 적분됩니다. **유리함수의 원시함수에 나올 수 있는 새 함수는 로그와 아크탄젠트뿐**입니다.

## 증명

:::idea
$T' = \frac{1}{(\cos\theta)^2}$에서 역함수의 도함수를 얻는다. (3)은 에르미트 환원과 부분분수 분해를 실수의 값에 대한 등식으로 옮기고 조각마다 (2)를 쓴다.
:::

:::hint
$T$가 전사임을 보이려면, 주어진 $x$에서 $\cos\theta = \frac{1}{\sqrt{1 + x^2}}$, $\sin\theta = \frac{x}{\sqrt{1 + x^2}}$인 $\theta$를 아크코사인으로 만드세요.
:::

:::hint
$\alpha x + \beta = \alpha(x - a) + (\alpha a + \beta)$로 나누면 이차식의 조각은 (2)의 (ii)와 (iii)의 일차결합입니다.
:::

:::proof
**1.** (i) $\theta \in J$이면 원주율의 (2)의 (iii)에 의해 $0 < \cos \theta$이다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)과 [[derivative-rules|몫의 법칙]]에 의해 $T$는 미분가능하고
$$
\begin{aligned}
T'(\theta) &= \frac{(\cos \theta)^2 + (\sin \theta)^2}{(\cos \theta)^2} \\
&= \frac{1}{(\cos \theta)^2} > 0
\end{aligned}
$$
이다. 도함수와 증가·감소의 (4)에 의해 $T$는 순증가이고, 따라서 단사이다.

$x$가 실수라 하고 $c = \frac{1}{\sqrt{1 + x^2}}$, $s = \frac{x}{\sqrt{1 + x^2}}$로 두자. $0 < c$이고 $c^2 + s^2 = 1$이다. 아크코사인의 (4)의 (ii)에 의해, $0 \le x$이면 $\theta = \arccos c$, $x < 0$이면 $\theta = -\arccos c$가 $\cos \theta = c$, $\sin \theta = s$를 만족한다. $0 < c$이므로 같은 항목의 (5)에 의해 $0 \le \arccos c < \pi/2$이고, $\theta \in J$이다. 이때 $T(\theta) = \frac{s}{c} = x$이다. 그러므로 $T$는 전단사이고, 역함수 $\arctan$는 [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 (2)에 의해 순증가이다.

(ii) 위에서 $\theta = \arctan x$이므로 두 식이 성립한다. $T(0) = 0$이고, 코사인과 사인의 (3)에 의해 $T(-\theta) = -T(\theta)$이므로 앞의 두 등식도 성립한다.

(iii) $T$는 미분가능하고 $T'$은 $0$이 되지 않으므로 [[derivative-of-inverse-function|역함수의 미분]]의 (2)에 의해 $\arctan$는 미분가능하고, (ii)에 의해 $\arctan'(x) = (\cos(\arctan x))^2 = \frac{1}{1 + x^2}$이다.

(iv) $\theta = \arctan x$라 하고 $\varphi = \frac{\pi}{2} - \theta$로 두면 $0 < \varphi < \pi$이다. [[trigonometric-addition-formulas|덧셈정리]]의 (2)와 $\cos(\pi/2) = 0$, $\sin(\pi/2) = 1$에 의해 $\cos \varphi = \sin \theta = \frac{x}{\sqrt{1 + x^2}}$이다. 아크코사인의 (2)에 의해 $\varphi = \arccos\bigl(\frac{x}{\sqrt{1 + x^2}}\bigr)$이다.

**2.** (i) $x, y \in I$이고 $x < r < y$이면 구간의 정의에 의해 $r \in I$가 되므로, $I$의 모든 $x$에서 $r < x$이거나 $I$의 모든 $x$에서 $x < r$이다. 첫째이면 $\ln|x - r| = \ln(x - r)$이고 [[chain-rule|연쇄 법칙]]에 의해 도함수는 $\frac{1}{x - r}$이다. 둘째이면 $\ln|x - r| = \ln(r - x)$이고 도함수는 $\frac{-1}{r - x} = \frac{1}{x - r}$이다.

(ii) $0 < b^2 \le (x - a)^2 + b^2$이므로 연쇄 법칙에 의해 도함수는 $\frac{1}{2} \cdot \frac{2(x - a)}{(x - a)^2 + b^2}$이다. (iii) 연쇄 법칙과 (1)의 (iii)에 의해 도함수는
$$
\begin{aligned}
&\frac{1}{b} \cdot \frac{1}{b} \cdot \frac{1}{1 + \bigl(\frac{x - a}{b}\bigr)^2} \\
&\quad = \frac{1}{(x - a)^2 + b^2}
\end{aligned}
$$
이다.

**3.** $\mathbb{R}(z)$가 $\mathbb{R}$ 위의 $z$의 [[derivations-on-a-rational-function-field|유리함수체]]이고, $\mathbb{R}$의 원소가 상수이며 $z' = 1$이라 하자.

*값으로 옮기기.* $I$에 근이 없는 $M, N \in \mathbb{R}[X]$과 $U, V \in \mathbb{R}[X]$가 $\frac{U(z)}{M(z)} = \frac{V(z)}{N(z)}$를 만족하면 $\mathbb{R}[X]$에서 $UN = VM$이므로, 모든 $x \in I$에서 $\frac{U(x)}{M(x)} = \frac{V(x)}{N(x)}$이다. 그래서 분모 하나가 $I$에 근이 없는 유리함수 $w = \frac{U(z)}{M(z)}$는 $I$ 위의 실함수 $\tilde{w}$를 정한다. $\mathbb{R}[X]$의 값에 대한 등식에서 $\widetilde{w_1 + w_2} = \tilde{w}_1 + \tilde{w}_2$이고 $\widetilde{cw} = c\tilde{w}$($c$는 실수)이다. [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (2)와 몫의 법칙에 의해 $\tilde{w}$는 미분가능하고 그 도함수는
$$
\frac{U'(x)M(x) - U(x)M'(x)}{M(x)^2}
$$
이다. $U(z)' = U'(z)$, $M(z)' = M'(z)$이므로([[order-at-an-irreducible-polynomial|기약 다항식에서의 차수와 로그 미분]]의 (5)의 (ii)) 이것은 $\widetilde{w'}$이다.

*원시함수.* $\phi = \frac{A(z)}{B(z)}$로 두면 $f = \tilde{\phi}$이다. $\phi = 0$이면 $F = 0$이면 된다($P = 0$, $Q = 1$, $s = t = 0$). $\phi \ne 0$이면 [[hermite-reduction|에르미트 환원]]을 $\phi = g' + \frac{A_1}{D}$라 하자. 그 항목의 (4)에 의해 $g$의 분모와 $D$는 $\phi$의 분모를 나누고, [[partial-fractions-over-a-field|체 위의 부분분수 분해]]의 (1)에 의해 $\phi$의 분모는 $B(z)$를 나눈다. 따라서 $g = \frac{P(z)}{Q(z)}$이고 $Q$는 $I$에 근이 없으며, $\tilde{g}$는 $\widetilde{g'}$의 원시함수이다.

$D$는 서로 다른 모닉 기약 다항식의 곱이고, [[factorization-of-real-polynomials|실계수 다항식의 인수분해]]의 (2)에 의해 각각 $z - r_i$ 또는 $(z - a_j)^2 + b_j^2$($0 < b_j$)이다. 이것들은 $B(z)$를 나누므로 $r_i$는 $B$의 근이고 $I$에 속하지 않는다. $A_1 = 0$이거나 $\deg A_1 < \deg D$이므로 부분분수 분해의 (2)에 의해
$$
\begin{aligned}
\frac{A_1}{D} &= \sum_{i=1}^{s} \frac{\lambda_i}{z - r_i} \\
&\quad + \sum_{j=1}^{t} \frac{\alpha_jz + \beta_j}{(z - a_j)^2 + b_j^2}
\end{aligned}
$$
인 실수 $\lambda_i, \alpha_j, \beta_j$가 있다. $\alpha_jz + \beta_j = \alpha_j(z - a_j) + (\alpha_ja_j + \beta_j)$이므로, $\mu_j = \frac{\alpha_j}{2}$, $\nu_j = \frac{\alpha_ja_j + \beta_j}{b_j}$로 두고 값으로 옮긴 뒤 (2)와 미분의 선형성을 쓰면 $F$의 도함수는 $\widetilde{g'} + \widetilde{A_1/D} = f$이다. 마지막 주장은 원시함수와 거듭제곱의 적분의 (1)이다.
:::

## 예시와 반례

:::example[로그와 아크탄젠트가 함께 나오는 경우]
$f(x) = \dfrac{x + 3}{x^2 + 2x + 5}$라 합시다. 분모는 $(x + 1)^2 + 2^2$이고 근이 없으므로 $I = \mathbb{R}$로 둘 수 있습니다. $x + 3 = (x + 1) + 2$이므로
$$
\begin{aligned}
F(x) &= \frac{1}{2}\ln(x^2 + 2x + 5) \\
&\quad + \arctan\Bigl(\frac{x + 1}{2}\Bigr)
\end{aligned}
$$
가 원시함수입니다. (2)의 (iii)의 $\dfrac{1}{b} = \dfrac{1}{2}$과 분자의 $2$가 약분됩니다.
:::

:::example[아크탄젠트의 값]
$\theta = \dfrac{\pi}{4}$에서 $2\theta = \dfrac{\pi}{2}$이므로 배각 공식에 의해 $(\cos\theta)^2 - (\sin\theta)^2 = 0$이고, 둘 다 양수이므로 $\cos\theta = \sin\theta$입니다. 따라서 $\arctan 1 = \dfrac{\pi}{4}$입니다. (1)의 (iii)과 원시함수의 성질에서 $\displaystyle\int_0^1 \frac{1}{1 + x^2}\,dx = \frac{\pi}{4}$를 얻습니다.
:::

:::counterexample[분모의 근을 건너뛰는 집합]
$\dfrac{1}{x}$을 $x \ne 0$인 실수 전체에서 생각하면 (3)의 마지막 주장이 깨집니다. $x < 0$에서 $\ln|x|$, $x > 0$에서 $\ln|x| + 1$인 함수도 모든 점에서 도함수가 $\dfrac{1}{x}$이지만, $\ln|x|$와의 차는 상수가 아닙니다. $0$이 아닌 실수 전체의 집합은 구간이 아닙니다.
:::

## 확인 질문

:::check[함수 1/(x² + 1)² 의 원시함수 하나는 무엇입니까?]
$\dfrac{1}{(x^2 + 1)^2}$은 $\dfrac{x}{2(x^2 + 1)}$의 도함수와 $\dfrac{1}{2} \cdot \dfrac{1}{x^2 + 1}$의 합입니다. 따라서 $\dfrac{x}{2(x^2 + 1)} + \dfrac{1}{2}\arctan x$가 원시함수입니다.
:::

:::check[탄젠트의 정의역을 (−π/2, π/2) 로 줄인 까닭은 무엇입니까?]
$\cos(\theta + \pi) = -\cos\theta$이고 $\sin(\theta + \pi) = -\sin\theta$이므로 $\dfrac{\sin\theta}{\cos\theta}$는 $\theta$와 $\theta + \pi$에서 같은 값을 갖습니다. $\cos\theta \ne 0$인 모든 $\theta$에서 정하면 단사가 아니어서 역함수가 없습니다.
:::
