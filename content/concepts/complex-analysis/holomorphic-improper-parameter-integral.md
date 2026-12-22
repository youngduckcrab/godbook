---
title: 매개변수에 대해 정칙인 이상적분
title_en: Improper Integrals Depending Holomorphically on a Parameter
aliases: [이상적분으로 정한 정칙함수, 매개변수를 갖는 이상적분의 정칙성, "holomorphic improper parameter integral", "holomorphy of Mellin-type integrals"]
kind: theorem
field: complex-analysis
msc: ["30E20", "30A99"]
level: undergrad
summary: "두 변수에 대해 연속이고 매개변수 s 에 대해 정칙인 함수 h(t, s) 의 t 에 대한 이상적분은, 각 점의 둘레에서 수렴하는 이상적분을 갖는 함수로 눌리면 s 의 정칙함수이다. 닫힌구간으로 자른 적분이 국소적으로 고르게 수렴한다는 것을 꼬리의 어림으로 보이고 바이어슈트라스 정리를 쓴다. 적분 안에서 s 로 미분해도 된다."
requires: [interval, complex-number, complex-field, modulus-of-complex-number, complex-plane-as-metric-space, metric-space-examples, continuous-map, open-set-in-metric-space, complex-derivative, improper-integral-of-complex-valued-function, locally-uniform-convergence, holomorphic-parameter-integral, weierstrass-convergence-theorem, continuity-of-complex-operations, uniform-convergence, holomorphic-derivatives-and-cauchy-estimates, convergence-of-complex-sequences, right-half-plane, addition-law-of-complex-exponential, continuity-of-complex-exponential, derivative-of-complex-exponential, derivative-of-complex-valued-function, calculus-of-complex-valued-improper-integrals, limits-of-exponential-logarithm-and-powers, complex-power-of-a-positive-real, calculus-of-complex-powers, p-integrals]
proof: full
sources:
  - ref: mathlib4-fourier-gamma
    loc: "mellin_hasDerivAt_of_isBigO_rpow (Mathlib/Analysis/MellinTransform.lean:319–395), mellin_differentiableAt_of_isBigO_rpow (MellinTransform.lean:400–405), mellin 의 정의 (MellinTransform.lean:88–91)"
    checked: original
    note: "출처는 h(t, s) = t^(s − 1)f(t), 적분 구간 (0, ∞) 인 경우를 다룬다. f 가 0 과 무한대 가까이에서 거듭제곱으로 눌린다는 가정에서, 그 적분이 s 에 대해 미분가능하고 도함수는 적분 안에서 s 로 미분한 것임을 보인다. 적분은 르베그 적분이고, 증명은 s 로 미분한 피적분함수를 원판에서 함께 누르는 함수를 찾아 적분 안의 미분에 관한 일반 정리를 쓴다. 이 항목은 h 자신을 누르는 함수만 가정한다. 도함수를 누르는 일은 코시 부등식이 대신하고, 정칙성은 바이어슈트라스 정리에서 얻는다. 이 항목의 진술은 이 경우를 일반 h 로 넓혀 적은 것이다."
  - ref: lebl-guide-complex-analysis
    loc: "3.4.1 소절 Holomorphic functions via integrals, Lemma 3.4.1 과 Corollary 3.4.2, pp.81–82"
    checked: original
    note: "출처 Lemma 3.4.1 은 닫힌구간 [0, 1] 위의 적분에 대한 진술이다. 이 항목은 같은 꼴의 진술을 이상적분으로 옮긴 것이고, 닫힌구간의 경우를 인용해 쓴다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
닫힌구간 $[c, d]$는 [[interval]]의 것이고, 복소수와 $\operatorname{Re}$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{R}$에는 보통 거리를, $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]를 주고, $\mathbb{R} \times \mathbb{C}$에는 이 둘로 만든 [[metric-space-examples|최대 거리]]를, 그 부분집합에는 부분공간 거리를 준다. 연속은 이 거리의 거리위상에 대한 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 열린 공 $B(p, r)$도 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. 정칙함수와 도함수는 [[complex-derivative|복소 미분]], 이상적분의 구간, 국소 적분가능, 이상적분 $\int_J$와 그 수렴·절대수렴, 표준 소진 구간열은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]], 국소적으로 고른 수렴은 [[locally-uniform-convergence|국소적으로 고른 수렴]]의 것이다.

이상적분의 구간 $J$와 $(\mathbb{C}, d)$의 열린집합 $G$, 함수 $h : J \times G \to \mathbb{C}$가 다음을 만족한다고 하자.

- $h$는 연속이다.
- $J$의 모든 $t$에서, $s$에서의 값이 $h(t, s)$인 함수 $h_t : G \to \mathbb{C}$는 정칙함수이다.
- (점의 둘레에서 누르기) $G$의 모든 점 $p$에 대하여, $B(p, r) \subseteq G$인 실수 $r > 0$과 국소 적분가능한 함수 $u : J \to \mathbb{R}$가 있어, $J$의 모든 $t$와 $B(p, r)$의 모든 $s$에서 $|h(t, s)| \le u(t)$이고 $\int_J u$가 수렴한다.

그러면 다음이 성립한다.

1. (**정칙**) $G$의 모든 $s$에서 $t$에서의 값이 $h(t, s)$인 함수 $J \to \mathbb{C}$는 연속이고 그 이상적분은 절대수렴한다.
   $$
   H(s) = \int_J h(t, s)\,dt
   $$
   로 정한 함수 $H : G \to \mathbb{C}$는 정칙함수이다.
2. (**자른 적분의 국소적으로 고른 수렴**) $([c_n, d_n])$이 $J$의 표준 소진 구간열이고
   $$
   H_n(s) = \int_{c_n}^{d_n} h(t, s)\,dt
   $$
   로 정한 함수를 $H_n : G \to \mathbb{C}$라 하면, $H_n$은 정칙함수이고 $(H_n)$은 $H$로 국소적으로 고르게 수렴한다.
3. (**적분 안의 미분**) $G$의 모든 $s$에서 $t$에서의 값이 $h_t'(s)$인 함수 $J \to \mathbb{C}$는 연속이고 그 이상적분은 절대수렴하며
   $$
   H'(s) = \int_J h_t'(s)\,dt
   $$
   이다.

세 번째 가정의 $r$과 $u$는 $p$마다 달라도 된다.
:::

:::english
The closed interval $[c, d]$ is that of the entry on intervals, complex numbers and $\operatorname{Re}$ are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ and the convention for writing real numbers in the place of complex numbers those of the entry on the field of complex numbers, and the absolute value that of the entry on the modulus. $\mathbb{R}$ carries its usual metric, $\mathbb{C}$ the metric of the entry on the complex plane as a metric space, $\mathbb{R} \times \mathbb{C}$ the maximum metric made from these two, and its subsets the subspace metric. Continuity is that of the entry on continuous maps between topological spaces, for the metric topology of this metric. The open ball $B(p, r)$ is also that of the entry on the complex plane as a metric space, and open sets are those of $(\mathbb{C}, d)$ in the sense of the entry on open sets in a metric space. Holomorphic functions and derivatives are those of the entry on the complex derivative; intervals for improper integrals, local integrability, the improper integral $\int_J$, its convergence and absolute convergence, and the standard exhausting intervals those of the entry on improper integrals of complex-valued functions; and locally uniform convergence that of the entry on locally uniform convergence.

Suppose that an interval $J$ for improper integrals, an open set $G$ of $(\mathbb{C}, d)$ and a function $h : J \times G \to \mathbb{C}$ satisfy the following.

- $h$ is continuous.
- For every $t$ in $J$, the function $h_t : G \to \mathbb{C}$ whose value at $s$ is $h(t, s)$ is holomorphic.
- (Domination around a point) For every point $p$ of $G$ there are a real number $r > 0$ with $B(p, r) \subseteq G$ and a locally integrable function $u : J \to \mathbb{R}$ such that $|h(t, s)| \le u(t)$ for every $t$ in $J$ and every $s$ in $B(p, r)$, and $\int_J u$ converges.

Then the following hold.

1. (Holomorphy) For every $s$ in $G$ the function $J \to \mathbb{C}$ whose value at $t$ is $h(t, s)$ is continuous, and its improper integral converges absolutely. The function $H : G \to \mathbb{C}$ defined by
   $$
   H(s) = \int_J h(t, s)\,dt
   $$
   is holomorphic.
2. (Locally uniform convergence of the truncated integrals) If $([c_n, d_n])$ is the standard sequence of exhausting intervals of $J$ and $H_n : G \to \mathbb{C}$ is the function defined by
   $$
   H_n(s) = \int_{c_n}^{d_n} h(t, s)\,dt ,
   $$
   then $H_n$ is holomorphic and $(H_n)$ converges locally uniformly to $H$.
3. (Differentiation under the integral) For every $s$ in $G$ the function $J \to \mathbb{C}$ whose value at $t$ is $h_t'(s)$ is continuous, its improper integral converges absolutely, and
   $$
   H'(s) = \int_J h_t'(s)\,dt .
   $$

The $r$ and $u$ of the third assumption may differ from one $p$ to another.
:::

## 직관

닫힌구간 위의 적분이 매개변수에 대해 정칙이라는 것은 [[holomorphic-parameter-integral|매개변수에 대해 정칙인 적분]]에서 보았습니다. 이상적분은 닫힌구간 $[c_n, d_n]$ 위의 적분 $H_n(s)$의 극한입니다. 각 $H_n$은 정칙입니다. 그러니 물을 것은 하나입니다. 정칙함수들의 극한 $H$도 정칙입니까?

점마다 수렴한다는 것만으로는 바이어슈트라스 정리를 쓸 수 없습니다. 필요한 것은 한 점의 둘레에서 $s$에 상관없이 함께 통하는 어림입니다. $|h(t, s)| \le u(t)$라는 가정이 그것을 줍니다. $[c_n, d_n]$ 바깥에 남은 $h(\cdot, s)$의 적분은 같은 곳에 남은 $u$의 적분보다 크지 않고, $u$의 남은 적분에는 $s$가 들어 있지 않습니다.

(3)에는 $h_t'(s)$를 누르는 함수가 필요한데, 그것을 따로 가정하지 않아도 됩니다. 정칙함수의 미분계수는 둘레의 값으로 눌립니다. $B(p, r)$에서 $|h_t| \le u(t)$이면 코시 부등식이 $|h_t'(p)| \le u(t)/r$을 줍니다. 매개변수가 복소수이고 $h_t$가 정칙이라서 쓸 수 있는 길입니다.

## 증명

:::idea
점 $p$의 둘레 $B(p, r)$에서 $|H(s) - H_n(s)| \le \int_J u - \int_{c_n}^{d_n} u$이고, 오른쪽은 $s$에 따르지 않으며 $0$으로 간다. 그래서 정칙함수 $H_n$이 $H$로 국소적으로 고르게 수렴하고, 바이어슈트라스 정리가 (1)과 (2)를 준다. (3)은 $H_n'(s)$의 극한을 두 가지로 계산해 얻는다. 이때 $h_t'(s)$를 누르는 함수는 코시 부등식이 준다.
:::

:::hint
$H_n$이 정칙이라는 것은 닫힌구간의 경우에서 바로 나온다. $|H(s) - H_n(s)|$를 $u$로 어림하는데, 그 어림에 $s$가 남지 않게 하자.
:::

:::hint
(3)에서는 $B(p, r)$에서 $|h_t| \le u(t)$라는 것만으로 $|h_t'(p)|$를 누를 수 있다.
:::

:::proof
**1단계: $H$가 정해진다.** $c < d$인 $J$의 원소 $c$, $d$를 잡자. $h$를 $[c, d] \times G$로 제한한 것은 연속이고([[continuity-of-complex-operations|복소수 연산의 연속]]의 (6)의 (i)에서 같은 $\delta$를 쓴다), $[c, d]$의 모든 $t$에서 $h_t$는 정칙함수이다. 따라서 [[holomorphic-parameter-integral|매개변수에 대해 정칙인 적분]]의 가정이 $[c, d]$에서 성립한다.

$s \in G$라 하자. 그 정리의 (1)에 의해 $t$에서의 값이 $h(t, s)$인 함수는 $[c, d]$ 위에서 연속이다. $c$, $d$는 $c < d$인 $J$의 임의의 원소였으므로 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (1)의 (iii)에 의해 이 함수는 $J$에서 연속이고, 같은 번호의 (ii)에 의해 국소 적분가능하다. $p = s$에 세 번째 가정을 써서 $r$과 $u$를 얻으면 $J$의 모든 $t$에서 $|h(t, s)| \le u(t)$이고 $\int_J u$가 수렴하므로, 같은 항목의 (6)의 (i)에 의해 이상적분은 절대수렴한다. 따라서 $H(s)$가 정해진다.

**2단계: (1)과 (2).** $n$을 자연수라 하자. $c_n < d_n$이므로 1단계에서 본 대로 [[holomorphic-parameter-integral|매개변수에 대해 정칙인 적분]]의 (1)에 의해 $H_n$은 정칙함수이다.

$p \in G$라 하고 세 번째 가정의 $r$과 $u$를 잡는다. $B(p, r)$의 모든 $s$와 모든 자연수 $n$에서 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (8)의 (i)에 의해
$$
\begin{aligned}
&|H(s) - H_n(s)| \\
&\quad \le \int_J u - \int_{c_n}^{d_n} u
\end{aligned}
$$
이다. 오른쪽을 $\tau_n$이라 하면 $\tau_n$은 $s$에 따르지 않고, 같은 항목의 (4)의 (i)과 (8)의 (ii)에 의해 $(\tau_n)$은 $0$으로 수렴한다. [[uniform-convergence|고른 수렴]]의 (4)에 의해 $(H_n)$은 $B(p, r)$ 위에서 $H$로 고르게 수렴한다. $p$는 $G$의 임의의 점이었으므로 $(H_n)$은 $H$로 국소적으로 고르게 수렴한다. 이것이 (2)이다. [[weierstrass-convergence-theorem|정칙함수열의 바이어슈트라스 정리]]의 (1)에 의해 $H$는 정칙함수이다. 이것이 (1)이다.

**3단계: (3).** $p \in G$라 하고 $v(t) = h_t'(p)$로 정한 함수를 $v : J \to \mathbb{C}$라 하자. $c < d$인 $J$의 모든 원소 $c$, $d$에서 [[holomorphic-parameter-integral|매개변수에 대해 정칙인 적분]]의 (3)에 의해 $v$는 $[c, d]$ 위에서 연속이다. 1단계와 같이 $v$는 $J$에서 연속이고 국소 적분가능하다.

$p$에 대한 세 번째 가정의 $r$과 $u$를 잡는다. $J$의 모든 $t$에서 $h_t$는 정칙함수이고 $B(p, r)$ 위에서 $|h_t| \le u(t)$이므로, [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (4)를 $n = 1$로 써서 $|v(t)| \le u(t)/r$을 얻는다. $\int_J u$가 수렴하므로 $\int_J u/r$도 수렴하고, [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (6)의 (i)에 의해 $v$의 이상적분은 절대수렴한다.

모든 자연수 $n$에서 [[holomorphic-parameter-integral|매개변수에 대해 정칙인 적분]]의 (3)에 의해 $H_n'(p) = \int_{c_n}^{d_n} v$이다. [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (4)의 (ii)에 의해 복소수열 $(H_n'(p))$는 $\int_J v$로 수렴한다. 한편 (2)와 [[weierstrass-convergence-theorem|정칙함수열의 바이어슈트라스 정리]]의 (2)에 의해 $(H_n'(p))$는 $H'(p)$로 수렴한다. 극한은 하나뿐이므로([[convergence-of-complex-sequences|복소수열의 수렴]]의 (2)) $H'(p) = \int_J h_t'(p)\,dt$이다.
:::

## 예시와 반례

:::example[$\exp(-st)$의 이상적분]
$J = [0, \infty)$, $G = \mathbb{H}_0$([[right-half-plane|오른쪽 반평면]])이고 $h(t, s) = \exp(-st)$라 합시다. $st$는 $(t, s)$에 대해 연속이므로 [[continuity-of-complex-exponential|복소 지수함수의 연속]]의 (3)에 의해 $h$는 연속이고, $t$를 고정하면 $h_t$는 정칙함수이며 $h_t'(s) = -t\exp(-st)$입니다([[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (3)).

$p \in \mathbb{H}_0$이고 $r = (\operatorname{Re} p)/2$이면 [[right-half-plane|오른쪽 반평면]]의 (3)에 의해 $B(p, r)$의 모든 $s$에서 $r < \operatorname{Re} s$입니다. 그래서 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)에 의해
$$
\begin{aligned}
|\exp(-st)| &= \exp(-t\operatorname{Re} s) \\
&\le \exp(-rt)
\end{aligned}
$$
입니다. $\int_0^\infty \exp(-rt)\,dt$는 수렴하므로([[p-integrals]]의 (4)) 세 번째 가정은 $u(t) = \exp(-rt)$로 성립합니다. 이제 값을 구합시다. $t$에서의 값이 $-\exp(-st)/s$인 함수의 도함수는 $\exp(-st)$이고([[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8)), 이 함수의 왼쪽 끝값은 $-1/s$입니다. 절댓값이 $\exp(-t\operatorname{Re} s)/|s|$이므로 오른쪽 끝값은 $0$입니다([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)). [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (4)에 의해 $H(s) = 1/s$입니다. (3)에 의해
$$
\begin{aligned}
\int_0^\infty t\exp(-st)\,dt &= -H'(s) \\
&= \frac{1}{s^2}
\end{aligned}
$$
입니다.
:::

:::counterexample[반평면 전체에서 통하는 $u$가 없는 $\exp(-st)$]
위 예시에서 $u$ 하나가 $G = \mathbb{H}_0$ 전체에서 통하기를 바라면 안 됩니다. $J$의 모든 $t$와 $\mathbb{H}_0$의 모든 $s$에서 $|\exp(-st)| \le u(t)$라 합시다. $s$로 양의 실수 $1/n$을 넣으면 $\exp(-t/n) \le u(t)$이고, $n$을 키우면 $1 \le u(t)$입니다. 그러면 모든 양의 실수 $d$에서 $\int_0^d u \ge d$이므로 $\int_J u$는 수렴하지 않습니다.

그런데도 $H(s) = 1/s$는 $\mathbb{H}_0$에서 정칙입니다. 정리의 세 번째 가정이 $p$마다 $r$과 $u$를 따로 허락하는 것이 이런 경우를 담기 위해서입니다.
:::

## 확인 질문

:::check[$t^{-s}$를 $1$부터 적분한 함수의 도함수]
$J = [1, \infty)$, $G = \mathbb{H}_1$이고 $h(t, s) = t^{-s}$라 합시다. 정리의 가정을 확인하고 $H(s)$를 구한 뒤, $\int_1^\infty t^{-2}\ln t\,dt$의 값을 구하십시오.

**답.** $h(t, s) = \exp(-s\ln t)$는 연속이고 $t$마다 $s$에 대해 정칙이며 $h_t'(s) = -(\ln t)\,t^{-s}$입니다([[calculus-of-complex-powers|양수의 복소 거듭제곱의 미분과 적분]]의 (1)). $p \in \mathbb{H}_1$이고 $r = (\operatorname{Re} p - 1)/2$이면 $B(p, r)$에서 $1 + r < \operatorname{Re} s$이므로 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (2)에 의해 $|t^{-s}| \le t^{-(1 + r)}$이고, $1 + r > 1$이므로 $\int_1^\infty t^{-(1 + r)}\,dt$는 수렴합니다([[p-integrals]]의 (1)). $t$에서의 값이 $t^{1-s}/(1 - s)$인 함수의 도함수가 $t^{-s}$이고, 이 함수의 왼쪽 끝값은 $1/(1 - s)$, 오른쪽 끝값은 $0$입니다($|t^{1-s}| = t^{1 - \operatorname{Re} s}$이고 $1 - \operatorname{Re} s < 0$입니다). 그래서 [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (4)에 의해 $H(s) = 1/(s - 1)$입니다. (3)에 의해
$$
\int_1^\infty (\ln t)\,t^{-s}\,dt = \frac{1}{(s - 1)^2}
$$
이고, $s = 2$로 두면 구하는 값은 $1$입니다.
:::

:::check[$u$가 $p$마다 달라도 되는 까닭은 무엇입니까?]
증명에서 $H$가 $G$ 전체에서 정칙이라는 결론은 $G$ 전체에서 함께 통하는 어림 없이 나왔습니다. 어디에서 그것이 가능해졌습니까?

**답.** 국소적으로 고른 수렴의 정의입니다. 이 정의는 점 $p$마다 고르게 수렴하는 원판 $B(p, r)$이 하나 있기를 요구할 뿐이고, $\tau_n$이 $0$으로 가는 빠르기는 $p$에 따라 달라도 됩니다. 바이어슈트라스 정리는 이 가정만으로 극한이 정칙이라고 말합니다. $r$과 $u$도 점 $p$ 하나를 다루는 동안에만 쓰므로, 모든 $p$에서 $r$과 $u$를 한꺼번에 골라 둘 필요가 없습니다.
:::
