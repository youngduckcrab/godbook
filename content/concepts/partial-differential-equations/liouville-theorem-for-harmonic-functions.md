---
title: 조화함수의 리우빌 정리
title_en: Liouville's Theorem for Harmonic Functions
aliases: [아래로 유계인 조화함수는 상수, 평면 전체의 양의 조화함수, 다항식 크기로 눌린 조화함수, Liouville theorem for harmonic functions, positive harmonic functions on the plane]
kind: theorem
field: partial-differential-equations
msc: ["31A05", "35J05", "35B53"]
level: undergrad
summary: "평면 전체에서 조화이고 위로 유계이거나 아래로 유계인 함수는 상수함수이다. 더 넓게, 위쪽만 ‖x‖ 의 m 제곱의 크기로 눌린 조화함수는 m 차까지의 조화다항식의 일차결합이다. 앞의 것은 하르나크 부등식에서, 뒤의 것은 원마다 셈한 푸리에 계수가 반지름에 따르지 않는다는 것에서 얻는다."
requires: [real-function-space, real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, power-of-a-real-number, archimedean-property, norm-in-inner-product-space, cauchy-schwarz-inequality, open-ball, finite-sum-of-reals, sum-of-a-series, cosine-and-sine, riemann-integral, linearity-of-the-integral, monotonicity-of-the-integral, exponential-function, partial-derivative, second-partial-derivatives, mean-value-property-of-harmonic-functions, dirichlet-problem-on-a-disc, fourier-series-and-dirichlet-problem, harnack-inequality]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "7.1절 Harmonic Functions, Exercise 7.1.7, Exercise 7.1.9, Remark 7.1.8 (pp.168–169); 7.2.2소절 Mean-value property, Exercise 7.2.14 (p.178); 7.2.4소절 Harnack's principle, Exercise 7.2.24 (p.182); 7.3.2소절 Schwarz reflection principle, Exercise 7.3.9 (p.187)"
    checked: original
    note: "Exercise 7.1.9 는 평면 전체에서 조화이고 0 이상인 함수가 상수임을 보이게 한다. 상수를 더하거나 부호를 바꾸면 (1)이 된다. Remark 7.1.8 은 정칙함수에서의 유계에 해당하는 것이 조화함수에서는 0 이상이라는 것이라고 설명한다. Exercise 7.1.7 은 평면 전체의 조화함수가 어떤 조건에서 다항식의 실수부가 되는지를 다루며 (2)의 결론과 닿아 있다. Exercise 7.2.14 는 중심에서 0 인 조화함수의 절댓값의 적분이 양수 부분의 적분의 두 배라는 것이고, (2)의 증명에서 위쪽 어림만으로 절댓값의 적분을 누르는 것과 같은 생각이다. Exercise 7.2.24 는 하르나크 부등식으로 (1)을 증명하게 하고, 이 항목의 (1)의 증명이 그 길이다. Exercise 7.3.9 는 위쪽 반평면에서 양수이고 실수축에서 0 인 조화함수가 허수부의 양수배뿐임을 보이게 한다. 반례 '반평면에서는 아래로 유계라도 상수가 아닐 수 있다'와 닿아 있다."
  - ref: dionne-partial-differential-equations
    loc: "Harmonic Functions 절, laplace.tex:345–409 (Liouville's Theorem)"
    checked: original
    note: "출처는 ℝⁿ 전체에서 유계인 조화함수가 상수라는 것을, 중심이 다른 두 큰 공 위의 평균을 견주어 증명한다. 이 항목은 평면에서 다루고 한쪽으로만 유계인 함수까지 하르나크 부등식으로 얻는다."
  - ref: mathlib4-harmonic-functions
    loc: "Complex/Harmonic/Liouville.lean:49 (InnerProductSpace.bounded_harmonic_on_complex_plane_is_constant)"
    checked: original
    note: "복소평면 전체에서 유계인 조화함수가 상수라는 정리이다. 함수의 값은 실수 위의 노름공간에 들고, 실숫값인 경우를 정칙함수의 실수부로 써서 정칙함수의 리우빌 정리로 증명한다."
  - ref: beck-first-course-complex-analysis
    loc: "Harmonic Functions 장의 연습문제, source/exercises-chap6.ptx:154–165"
    checked: original
    note: "복소평면에서 조화이고 유계인 함수가 상수임을 보이는 연습문제이다. 힌트는 조화함수를 정칙함수의 실수부로 쓰고 리우빌 정리를 쓰라는 것이다."
  - ref: arcozzi-functional-analysis
    loc: "1.4절 Basic theory of harmonic functions, (ii) (p.17)"
    checked: original
    note: "유계인 조화함수가 상수라는 것을, 급수의 계수를 반지름이 r 인 원 위의 적분으로 적고 r 을 크게 하여 증명한다. (2)의 증명은 같은 길을 유계 대신 한쪽 어림으로 간 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
조화함수는 [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]]의 것이고, 조화다항식 $\operatorname{hc}_n$, $\operatorname{hs}_n$은 [[fourier-series-and-dirichlet-problem|푸리에 급수와 원판의 디리클레 문제]]의 것이다. $u : \mathbb{R}^2 \to \mathbb{R}$는 $\mathbb{R}^2$ 전체에서 조화라 하자.

1. (리우빌 정리) 실수 $\beta$가 있어 $\mathbb{R}^2$의 모든 점 $x$에서 $u(x) \ge \beta$이거나, 모든 점 $x$에서 $u(x) \le \beta$이면, $u$는 상수함수이다. 특히 $\mathbb{R}^2$ 전체에서 유계인 조화함수는 상수함수이다.
2. (다항식의 크기로 눌린 조화함수) $m$은 $0$ 이상인 정수이고 $A$는 $0$ 이상인 실수이며, $\mathbb{R}^2$의 모든 점 $x$에서
   $$
   u(x) \le A(1 + \lVert x \rVert)^m
   $$
   이라 하자. 그러면 실수 $\alpha$, $a_1, \dots, a_m$, $b_1, \dots, b_m$이 있어 모든 점 $x$에서
   $$
   \begin{aligned}
   u(x) &= \alpha + \sum_{n=1}^{m}\bigl(a_n\operatorname{hc}_n(x) \\
   &\qquad + b_n\operatorname{hs}_n(x)\bigr)
   \end{aligned}
   $$
   이다. 모든 점 $x$에서 $u(x) \ge -A(1 + \lVert x \rVert)^m$이라고만 가정해도 결론은 같다.
3. (거꾸로) (2)의 오른쪽 꼴로 주어지는 함수 $u$는 $\mathbb{R}^2$ 위의 조화함수이고, $A = |\alpha| + \sum_{n=1}^{m}(|a_n| + |b_n|)$이면 모든 점 $x$에서 $|u(x)| \le A(1 + \lVert x \rVert)^m$이다.
:::

:::english
Let $u : \mathbb{R}^2 \to \mathbb{R}$ be harmonic on all of $\mathbb{R}^2$.

1. (Liouville's theorem) If there is a real $\beta$ with $u(x) \ge \beta$ for all $x$, or with $u(x) \le \beta$ for all $x$, then $u$ is constant. In particular a bounded harmonic function on $\mathbb{R}^2$ is constant.
2. (Harmonic functions of polynomial size) Let $m \ge 0$ be an integer and $A \ge 0$, and suppose that for all $x$
   $$
   u(x) \le A(1 + \lVert x \rVert)^m.
   $$
   Then there are real numbers $\alpha$, $a_1, \dots, a_m$, $b_1, \dots, b_m$ such that for all $x$
   $$
   \begin{aligned}
   u(x) &= \alpha + \sum_{n=1}^{m}\bigl(a_n\operatorname{hc}_n(x) \\
   &\qquad + b_n\operatorname{hs}_n(x)\bigr).
   \end{aligned}
   $$
   The same conclusion holds if one assumes only $u(x) \ge -A(1 + \lVert x \rVert)^m$ for all $x$.
3. (Conversely) A function $u$ of the form on the right in (2) is harmonic on $\mathbb{R}^2$, and with $A = |\alpha| + \sum_{n=1}^{m}(|a_n| + |b_n|)$ it satisfies $|u(x)| \le A(1 + \lVert x \rVert)^m$ for all $x$.
:::

## 직관

조화함수는 한 점에서의 값이 둘레의 평균이라, 한 곳에서 커지면 다른 곳에서 작아져야 합니다. 평면 전체에서 조화인 함수가 상수가 아니라면 어느 쪽으로도 끝없이 갈 수밖에 없다는 것이 (1)입니다. 아래쪽이 막혀 있으면 위쪽으로도 갈 수 없습니다.

증명에서는 원판을 키웁니다. 점 $x$를 정해 두고 반지름 $R$를 크게 하면, $x$는 원판의 크기에 견주어 중심에 아주 가까운 점이 됩니다. 하르나크 부등식의 두 상수는 $R$가 커지면 $1$에 가까워지므로 $x$에서의 값과 중심의 값이 같아집니다.

(2)는 얼마나 빨리 커지는지에 따라 함수가 정해진다는 것입니다. 원점을 중심으로 하는 원마다 $u$의 푸리에 계수를 셈하면, $n$번째 계수는 반지름의 $n$제곱에 비례해 커져야 합니다. $u$가 $\lVert x \rVert^m$의 크기로 눌려 있으면 $n > m$인 계수는 그렇게 커질 수 없으므로 $0$입니다. 위쪽만 눌러도 되는 까닭은 원 위의 평균이 $u(0, 0)$으로 정해져 있어서, 위로 많이 가지 못하면 아래로도 평균적으로 많이 가지 못하기 때문입니다.

## 증명

:::idea
(1)은 반지름이 $R$인 원판에서 하르나크 부등식을 쓰고 $R$를 크게 합니다. (2)는 계수 $R^{-n}\alpha_n(R)$가 $R$에 따르지 않는다는 것과 $|\alpha_n(R)|$의 어림을 견줍니다.
:::

:::hint
$u \ge \beta$이면 $u - \beta$는 $0$ 이상인 조화함수입니다.
:::

:::hint
실수 $s$에서 $|s| = 2\max(s, 0) - s$입니다. 이것을 $|u|$의 원 위의 평균에 쓰세요.
:::

:::proof
**1의 증명.** $u \ge \beta$라 하고 $v = u - \beta$라 하자. $v$는 $\mathbb{R}^2$ 위의 $0$ 이상인 조화함수이다(조화함수의 평균값 성질의 (4)). $x \in \mathbb{R}^2$, $\rho = \lVert x \rVert$라 하고 $R > \rho$라 하자. [[harnack-inequality|하르나크 부등식]]의 (1)을 $B((0, 0), R)$에서 쓰면
$$
\begin{aligned}
\frac{R - \rho}{R + \rho}\,v(0, 0) &\le v(x) \\
&\le \frac{R + \rho}{R - \rho}\,v(0, 0)
\end{aligned}
$$
이다. $\frac{R + \rho}{R - \rho} = 1 + \frac{2\rho}{R - \rho}$이고 $\frac{R - \rho}{R + \rho} = 1 - \frac{2\rho}{R + \rho}$이므로, $R > \rho$인 모든 $R$에서
$$
|v(x) - v(0, 0)| \le \frac{2\rho}{R - \rho}\,v(0, 0)
$$
이다. 오른쪽은 $R$를 크게 하면 어느 양수보다도 작아지므로 $v(x) = v(0, 0)$이다. $x$는 아무 점이므로 $v$는, 따라서 $u$는 상수함수이다. $u \le \beta$이면 $-u \ge -\beta$이므로 $-u$에 같은 것을 쓴다.

**2의 증명.** $R > 0$이라 하자. $u$의 $C((0, 0), R)$로의 제한은 연속이고 안에서 조화이므로, $S_R = \{y : \lVert y \rVert = R\}$로의 $u$의 제한을 경계값으로 하는 디리클레 문제의 해이다. $\tilde{u}_R(t) = u(R\cos t, R\sin t)$로 두고, 그 계수를
$$
\begin{aligned}
\alpha_n(R) &= \frac{1}{\pi}\int_{-\pi}^{\pi}\tilde{u}_R(t)\cos(nt)\,dt, \\
\beta_n(R) &= \frac{1}{\pi}\int_{-\pi}^{\pi}\tilde{u}_R(t)\sin(nt)\,dt
\end{aligned}
$$
라 하자($n \ge 0$).

**계수는 반지름에 따르지 않는다.** $0 < R < R'$이라 하자. 푸리에 급수와 원판의 디리클레 문제의 (6)을 $C((0, 0), R')$과 $r = R/R'$에 쓰면 $(R/R')^n\alpha_n(R') = \alpha_n(R)$이다. 곧 $R^{-n}\alpha_n(R) = R'^{-n}\alpha_n(R')$이고, $\beta_n$도 그렇다. 그러므로 $0$ 이상인 정수 $n$마다 모든 $R > 0$에서
$$
\begin{aligned}
a_n &= R^{-n}\alpha_n(R), \\
b_n &= R^{-n}\beta_n(R)
\end{aligned}
$$
인 실수 $a_n$, $b_n$이 정해진다.

**어림.** 실수 $s$에서 $|s| = 2\max(s, 0) - s$이다. $\lVert x \rVert = R$이면 가정에 의해 $\max(u(x), 0) \le A(1 + R)^m$이므로 $|\tilde{u}_R(t)| \le 2A(1 + R)^m - \tilde{u}_R(t)$이다. 적분하고 [[dirichlet-problem-on-a-disc|원판의 디리클레 문제]]의 (6)의 첫 식을 쓰면
$$
\begin{aligned}
&\frac{1}{2\pi}\int_{-\pi}^{\pi}|\tilde{u}_R(t)|\,dt \\
&\quad \le 2A(1 + R)^m - u(0, 0)
\end{aligned}
$$
이다. $|\cos(nt)| \le 1$이므로 [[monotonicity-of-the-integral|적분의 단조성]]의 (3)과 (5)에 의해
$$
\begin{aligned}
|\alpha_n(R)| &\le \frac{1}{\pi}\int_{-\pi}^{\pi}|\tilde{u}_R(t)|\,dt \\
&\le 4A(1 + R)^m + 2|u(0, 0)|
\end{aligned}
$$
이고, $|\beta_n(R)|$도 그렇다.

$n > m$이고 $R \ge 1$이라 하자. $(1 + R)^m \le 2^mR^m$이고, $R^{m-n} \le R^{-1}$이며 $R^{-n} \le R^{-1}$이므로
$$
\begin{aligned}
|a_n| &= R^{-n}|\alpha_n(R)| \\
&\le \frac{2^{m+2}A + 2|u(0, 0)|}{R}
\end{aligned}
$$
이다. $1$ 이상인 모든 $R$에서 그러하므로 $a_n = 0$이다. 같은 까닭으로 $b_n = 0$이다.

**결론.** $x \in \mathbb{R}^2$라 하고 $R > \lVert x \rVert$인 $R$를 잡는다. 푸리에 급수와 원판의 디리클레 문제의 (2)의 마지막 식에서 $p = (0, 0)$으로 두면
$$
\begin{aligned}
u(x) &= \frac{a_0}{2} + \sum_{n=1}^{\infty}\bigl(a_n\operatorname{hc}_n(x) \\
&\qquad + b_n\operatorname{hs}_n(x)\bigr)
\end{aligned}
$$
이고, $n > m$인 항은 모두 $0$이다. $\alpha = a_0/2$로 두면 된다.

$u \ge -A(1 + \lVert x \rVert)^m$이면 $-u$에 같은 것을 쓰고 계수의 부호를 바꾼다.

**3의 증명.** $\operatorname{hc}_n$과 $\operatorname{hs}_n$은 푸리에 급수와 원판의 디리클레 문제의 (2)에 의해 조화이므로 그 일차결합과 상수의 합도 조화이다. 같은 (2)에 의해 $|\operatorname{hc}_n(x)|$와 $|\operatorname{hs}_n(x)|$는 $\lVert x \rVert^n$ 이하이고, $1 \le n \le m$이면 $\lVert x \rVert^n \le (1 + \lVert x \rVert)^m$이다. 더하면 된다.
:::

## 예시와 반례

:::example[일차로 눌린 조화함수]
$\mathbb{R}^2$에서 조화이고 모든 $x$에서 $u(x) \le 3 + 2\lVert x \rVert$라 합니다. $3 + 2\lVert x \rVert \le 3(1 + \lVert x \rVert)$이므로 (2)를 $m = 1$로 쓰면 $u(x) = \alpha + a_1x_1 + b_1x_2$입니다. 이때 $\alpha \le 3$이고, $x = s(a_1, b_1)$에서 $s$를 크게 하면 $\sqrt{a_1^2 + b_1^2} \le 2$여야 합니다. 거꾸로 이 두 조건을 만족하면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 가정이 성립합니다.
:::

:::counterexample[반평면에서는 아래로 유계라도 상수가 아닐 수 있다]
$H = \{x \in \mathbb{R}^2 : x_2 > 0\}$에서 $u(x) = x_2$는 조화이고 양수이지만 상수가 아닙니다. (1)은 $\mathbb{R}^2$ 전체에서 조화인 함수에 대한 것입니다. 증명에서 반지름 $R$를 얼마든지 크게 할 수 있어야 하는데, $H$에 포함되는 원판은 중심이 정해지면 반지름을 끝없이 키울 수 없습니다.
:::

:::counterexample[다항식의 크기로 눌리지 않는 조화함수]
$u(x) = \exp(x_1)\cos x_2$는 $\partial_1\partial_1u = u$이고 $\partial_2\partial_2u = -u$이므로 $\mathbb{R}^2$에서 조화입니다. $u(s, 0) = \exp(s)$는 어떤 $A$와 $m$에 대해서도 모든 $s \ge 0$에서 $A(1 + s)^m$ 이하일 수 없습니다. $u$는 (2)의 결론의 꼴이 아닙니다. 그 꼴이라면 (3)에 의해 그런 $A$와 $m$이 있어야 하기 때문입니다.
:::

## 확인 질문

:::check[평면 전체에서 조화인 두 함수의 차가 위로 유계이면 두 함수는 어떤 관계인가?]
두 함수의 차는 $\mathbb{R}^2$ 전체에서 조화이고 위로 유계이므로 (1)에 의해 상수함수입니다. 곧 한 함수는 다른 함수에 상수를 더한 것입니다.
:::

:::check[(2)에서 m = 0 이면 결론은 무엇인가?]
가정은 $u \le A$이고, $n \ge 1$인 항이 없으므로 $u$는 상수함수 $\alpha$입니다. (1)에서 $u$가 위로 유계인 경우와 같은 결론입니다.
:::
