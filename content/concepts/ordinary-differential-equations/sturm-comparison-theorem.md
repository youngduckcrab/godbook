---
title: 스투름 비교 정리
title_en: Sturm's Comparison Theorem
aliases: [스투름의 비교 정리, 스투름 분리 정리, 슈투름 비교 정리, Sturm comparison theorem, Sturm separation theorem, Sturm–Picone]
kind: theorem
field: ordinary-differential-equations
msc: ["34C10"]
level: undergrad
summary: "u″ + Pu = 0 과 v″ + Qv = 0 의 0 이 아닌 해의 영점을 견준다. 이웃한 두 영점 사이에서 P ≤ Q 이면 v 는 그 사이에 영점을 갖거나 u 의 상수배이다. 같은 방정식의 일차독립인 두 해의 영점은 서로 엇갈리고, Q 를 상수와 견주면 이웃한 영점의 간격을 위아래로 어림할 수 있다. 한 끝에서 방정식이 정해지지 않는 구간에서 쓰는 꼴도 증명한다."
requires: [interval, real-valued-function, continuous-function, derivative, higher-derivative, finite-set, definition-of-pi, one-sided-limit, linear-equation-of-order-n, linear-independence, adding-or-removing-an-element, subset-of-finite-set, maximum-of-finite-set, intermediate-value-theorem, derivatives-of-cosine-and-sine, chain-rule, periodicity-of-trigonometric-functions, wronskian, derivative-and-monotonicity]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "5.5절 Oscillation theory, Lemma 5.19, p.170, Theorem 5.20 (Sturm)과 그 증명, pp.170–171, 식 (5.96), p.171; Problem 5.26, 5.27, p.174, Problem 5.30, p.175"
    checked: original
    note: "출처의 Theorem 5.20 은 계수 p, q, r 이 있는 스투름–리우빌 방정식 둘을 견주고, 프뤼퍼 각의 단조성(Lemma 5.19)으로 증명한다. 이 항목은 p = 1 인 u″ + Pu = 0 과 v″ + Qv = 0 만 다루며, 출처의 λ₀r₀ − q₀ 와 λ₁r₁ − q₁ 이 P 와 Q 이다. 각을 쓰지 않고 u′v − uv′ 의 도함수가 (Q − P)uv 라는 것으로 증명한다. 그 도함수의 식은 출처 Problem 5.30 의 (5.111)에서 p₀ = p₁ 인 경우이다. (4)의 (ii), (iii)은 Problem 5.27 의 두 부등식에 등호가 성립하는 경우를 더한 것이고, (4)의 (iv)는 Problem 5.26 의 가정 q > 0 을 q ≥ 0 으로 넓힌 것이다. (5)는 출처 정리의 가정 가운데 한 끝에서 론스키안이 0 인 경우를, 그 끝에서 방정식이 정해지지 않아도 되도록 극한으로 적은 것이다."
  - ref: bishop-riemannian-geometry
    loc: "9.4 Comparisons for Scalar Riccati Equations, Theorem 9.9 (The Sturm Comparison Theorem), p.59"
    checked: original
    note: "j″ = −Hj 와 k″ = −Kk 의 0 에서 함께 0 인 두 해를 H ≥ K 일 때 견주어, j 의 다음 영점이 k 의 다음 영점보다 늦지 않다고 증명 없이 적는다. (2)에서 두 해가 왼쪽 끝의 영점을 함께 갖는 경우이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 예시의 수치와 매개변수 적분의 연속의 근거, 단원 글의 일반 문장을 고쳤다. 지휘자가 진술·증명을 읽고 수치 예를 다시 계산했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
구간과 그 기호는 [[interval]], 실함수와 상수배, 제한은 [[real-valued-function]], 연속은 [[continuous-function]], 도함수는 [[derivative]], 이계도함수는 [[higher-derivative|고계 도함수]], 유한집합은 [[finite-set]], 원주율은 [[definition-of-pi|원주율]], 오른쪽에서의 수렴은 [[one-sided-limit|한쪽 극한]]의 것이다. $y'' + P(t)y = 0$은 [[linear-equation-of-order-n|n계 선형 방정식]]에서 $n = 2$이고 계수가 $a_1 = 0$, $a_0 = P$, 오른쪽이 $0$인 것이며 그 해도 그 항목의 것이다. 해의 일차독립은 [[linear-independence]]의 것이다.

**설정.** $I$는 구간이고 $P, Q : I \to \mathbb{R}$는 연속함수이다. $u$는 $I$ 위에서 $y'' + P(t)y = 0$의 해이고 $v$는 $I$ 위에서 $y'' + Q(t)y = 0$의 해이며, 둘 다 값이 $0$인 상수함수가 아니다. 함수의 값이 $0$인 점을 그 함수의 **영점**이라 한다. $\alpha < \beta$가 $u$의 영점이고 $\alpha < t < \beta$인 모든 $t$에서 $u(t) \ne 0$이면 $\alpha$, $\beta$를 $u$의 **이웃한 영점**이라 한다.

다음이 성립한다. (1)은 $u$에 대해 적지만 $v$에 대해서도 성립한다.

1. (영점은 흩어져 있다)
   - (i) $u(t_0) = 0$이면 $u'(t_0) \ne 0$이다.
   - (ii) $p < q$가 $I$의 원소이면 $[p, q]$에 있는 $u$의 영점의 집합은 유한집합이다.
   - (iii) $\alpha < \gamma$가 $u$의 영점이면, $\alpha$보다 큰 $u$의 영점 가운데 가장 작은 $\beta$가 있고, $\alpha$, $\beta$는 $u$의 이웃한 영점이며 $\beta \le \gamma$이다.
2. (**비교**) $\alpha < \beta$가 $u$의 이웃한 영점이고 $[\alpha, \beta]$의 모든 $t$에서 $P(t) \le Q(t)$이면, 다음 둘 가운데 정확히 하나가 성립한다.
   - (i) $v$는 $(\alpha, \beta)$에 영점을 갖는다.
   - (ii) $[\alpha, \beta]$의 모든 $t$에서 $P(t) = Q(t)$이고, $0$이 아닌 실수 $k$가 있어 $[\alpha, \beta]$의 모든 $t$에서 $v(t) = k\,u(t)$이다.

   특히 $[\alpha, \beta]$의 어떤 $t$에서 $P(t) < Q(t)$이면 (i)이 성립한다.
3. (**분리**) $P = Q$이고 $u$, $v$가 일차독립이라 하자. $u$와 $v$는 공통 영점을 갖지 않고, $\alpha < \beta$가 $u$의 이웃한 영점이면 $v$는 $(\alpha, \beta)$에 영점을 정확히 하나 갖는다.
4. (영점의 간격) $m$은 양의 실수이다.
   - (i) $[p, p + \pi/m] \subseteq I$이고 이 구간의 모든 $t$에서 $Q(t) \ge m^2$이면 $v$는 $[p, p + \pi/m]$에 영점을 갖는다. 여기에 더해 이 구간의 어떤 $t$에서 $Q(t) > m^2$이면 $v$는 $(p, p + \pi/m)$에 영점을 갖는다.
   - (ii) $\alpha < \beta$가 $v$의 이웃한 영점이고 $[\alpha, \beta]$의 모든 $t$에서 $Q(t) \ge m^2$이면 $\beta - \alpha \le \pi/m$이다. 등호가 성립하면 $[\alpha, \beta]$의 모든 $t$에서 $Q(t) = m^2$이다.
   - (iii) $\alpha < \beta$가 $v$의 이웃한 영점이고 $[\alpha, \beta]$의 모든 $t$에서 $Q(t) \le m^2$이면 $\beta - \alpha \ge \pi/m$이다. 등호가 성립하면 $[\alpha, \beta]$의 모든 $t$에서 $Q(t) = m^2$이다.
   - (iv) $I$의 모든 $t$에서 $Q(t) \le 0$이면 $v$의 영점은 많아야 하나이다.
5. (**왼쪽 끝에서 방정식이 정해지지 않을 때**) $\gamma < \beta$가 실수이고 $I = (\gamma, \beta]$이며, $I$의 모든 $t$에서 $P(t) \le Q(t)$라 하자. $\gamma < t < \beta$인 모든 $t$에서 $u(t) \ne 0$이고 $u(\beta) = 0$이며, $t$에서의 값이 $u'(t)v(t) - u(t)v'(t)$인 함수 $I \to \mathbb{R}$가 $\gamma$에서 오른쪽에서 $0$으로 수렴한다고 하자. 그러면 $v$는 $(\gamma, \beta)$에 영점을 갖거나, $I$의 모든 $t$에서 $P(t) = Q(t)$이고 $0$이 아닌 실수 $k$가 있어 $v = k\,u$이다.
:::

:::english
Intervals and their notation are those of the entry on intervals; real functions, scalar multiples and restrictions are those of the entry on real-valued functions, continuity is that of the entry on continuous functions, derivatives are those of the entry on derivatives, second derivatives are those of the entry on higher derivatives, finite sets are those of the entry on finite sets, $\pi$ is that of its own entry, and convergence from the right is that of the entry on one-sided limits. $y'' + P(t)y = 0$ is the case $n = 2$ of a linear equation of order $n$ with coefficients $a_1 = 0$, $a_0 = P$ and right-hand side $0$, and its solutions are also those of that entry. Linear independence of solutions is that of the entry on linear independence.

**Setting.** $I$ is an interval and $P, Q : I \to \mathbb{R}$ are continuous functions. $u$ is a solution of $y'' + P(t)y = 0$ on $I$ and $v$ is a solution of $y'' + Q(t)y = 0$ on $I$, and neither is the constant function with value $0$. A point where a function has the value $0$ is called a **zero** of the function. If $\alpha < \beta$ are zeros of $u$ and $u(t) \ne 0$ for all $t$ with $\alpha < t < \beta$, then $\alpha$, $\beta$ are called **consecutive zeros** of $u$.

The following hold. Item (1) is stated for $u$, but it also holds for $v$.

1. (Zeros are isolated)
   - (i) If $u(t_0) = 0$, then $u'(t_0) \ne 0$.
   - (ii) If $p < q$ are elements of $I$, the set of zeros of $u$ in $[p, q]$ is a finite set.
   - (iii) If $\alpha < \gamma$ are zeros of $u$, there is a smallest zero $\beta$ of $u$ among those greater than $\alpha$; $\alpha$, $\beta$ are consecutive zeros of $u$, and $\beta \le \gamma$.
2. (**Comparison**) If $\alpha < \beta$ are consecutive zeros of $u$ and $P(t) \le Q(t)$ for all $t$ in $[\alpha, \beta]$, then exactly one of the following two holds.
   - (i) $v$ has a zero in $(\alpha, \beta)$.
   - (ii) $P(t) = Q(t)$ for all $t$ in $[\alpha, \beta]$, and there is a nonzero real number $k$ with $v(t) = k\,u(t)$ for all $t$ in $[\alpha, \beta]$.

   In particular, if $P(t) < Q(t)$ for some $t$ in $[\alpha, \beta]$, then (i) holds.
3. (**Separation**) Let $P = Q$ and let $u$, $v$ be linearly independent. Then $u$ and $v$ have no common zero, and if $\alpha < \beta$ are consecutive zeros of $u$, then $v$ has exactly one zero in $(\alpha, \beta)$.
4. (Distance between zeros) $m$ is a positive real number.
   - (i) If $[p, p + \pi/m] \subseteq I$ and $Q(t) \ge m^2$ for all $t$ in this interval, then $v$ has a zero in $[p, p + \pi/m]$. If, in addition, $Q(t) > m^2$ for some $t$ in this interval, then $v$ has a zero in $(p, p + \pi/m)$.
   - (ii) If $\alpha < \beta$ are consecutive zeros of $v$ and $Q(t) \ge m^2$ for all $t$ in $[\alpha, \beta]$, then $\beta - \alpha \le \pi/m$. If equality holds, then $Q(t) = m^2$ for all $t$ in $[\alpha, \beta]$.
   - (iii) If $\alpha < \beta$ are consecutive zeros of $v$ and $Q(t) \le m^2$ for all $t$ in $[\alpha, \beta]$, then $\beta - \alpha \ge \pi/m$. If equality holds, then $Q(t) = m^2$ for all $t$ in $[\alpha, \beta]$.
   - (iv) If $Q(t) \le 0$ for all $t$ in $I$, then $v$ has at most one zero.
5. (**When the equation is not defined at the left end**) Let $\gamma < \beta$ be real numbers, let $I = (\gamma, \beta]$, and let $P(t) \le Q(t)$ for all $t$ in $I$. Suppose that $u(t) \ne 0$ for all $t$ with $\gamma < t < \beta$, that $u(\beta) = 0$, and that the function $I \to \mathbb{R}$ whose value at $t$ is $u'(t)v(t) - u(t)v'(t)$ converges to $0$ from the right at $\gamma$. Then $v$ has a zero in $(\gamma, \beta)$, or $P(t) = Q(t)$ for all $t$ in $I$ and there is a nonzero real number $k$ with $v = k\,u$.
:::

## 직관

$y'' = -Q(t)y$는 $y$를 $0$ 쪽으로 당기는 힘이 $y$에 비례하는 용수철의 방정식으로 읽을 수 있습니다. $Q$가 용수철의 세기이고, 세기가 상수 $m^2$이면 해는 $\sin(mt)$와 $\cos(mt)$의 일차결합이라 영점의 간격이 꼭 $\pi/m$입니다. 용수철이 셀수록 빨리 흔들리므로 영점이 더 촘촘해집니다. (2)와 (4)는 세기가 시각에 따라 변해도 이 생각이 맞다는 것을 말합니다.

(2)의 비교는 어디서 시작하든 통합니다. $u$의 이웃한 두 영점 사이에서 더 센 용수철의 해 $v$는 반드시 한 번은 $0$을 지납니다. 예외는 두 세기가 같고 $v$가 $u$의 상수배여서 두 함수가 끝점에서 함께 $0$이 되는 경우뿐입니다.

(5)는 $1/t^2$처럼 $t = 0$에서 정해지지 않는 계수를 다룰 때 씁니다. 왼쪽 끝에서 $u$가 $0$이라는 조건 대신, 증명에 실제로 쓰이는 $u'v - uv'$의 극한이 $0$이라는 조건을 둡니다.

## 증명

"선형 (n)"은 [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]], "론스키안 (n)"은 [[wronskian|론스키안]], "단조 (n)"은 [[derivative-and-monotonicity|도함수와 증가·감소]]의 번호입니다.

:::idea
$W = u'v - uv'$을 미분하면 $u'v'$이 지워지고 $W' = (Q - P)uv$만 남습니다. $u$의 이웃한 영점 사이에서 $v$의 부호가 바뀌지 않는다고 하면 $W$는 늘어나기만 하는데, 두 끝의 값의 부호는 거꾸로입니다. 그러면 모든 것이 $0$이어야 합니다.
:::

:::hint
$(\alpha, \beta)$에서 $u > 0$이고 $u(\alpha) = u(\beta) = 0$이면 $u'(\alpha)$와 $u'(\beta)$의 부호가 정해집니다. 이것으로 $W(\alpha)$와 $W(\beta)$의 부호를 읽어 보세요.
:::

:::hint
(4)는 (2)에서 한쪽 해를 $\sin(m(t - p))$로, (iv)는 값이 $1$인 상수함수로 잡은 것입니다.
:::

:::proof
$u$와 $v$는 $2$번 미분가능하고 $u'' = -Pu$, $v'' = -Qv$이다(선형 (2)의 (i)). $I$ 위에서 $W(t) = u'(t)v(t) - u(t)v'(t)$로 두면 곱의 법칙에 의해
$$
\begin{aligned}
W' &= u''v + u'v' - u'v' - uv'' \\
&= (Q - P)uv
\end{aligned}
$$
이다. 이 등식을 식 W라 부른다.

$u$를 $-u$로, $v$를 $-v$로 바꾸어도 같은 방정식의 해이고(선형 (4)) 영점은 바뀌지 않는다.

**1의 증명.** (i) $u(t_0) = u'(t_0) = 0$이면 $u$와 값이 $0$인 상수함수는 $t_0$에서 초깃값이 같은 해이므로 선형 (3)의 (ii)에 의해 같다. 이것은 가정에 어긋난다.

(ii) 먼저 $I$의 각 점 $s$에 대하여 양수 $\delta$가 있어, $t \in I$이고 $0 < |t - s| < \delta$이면 $u(t) \ne 0$이다. $u(s) \ne 0$이면 $u$의 연속에서 나온다. $u(s) = 0$이면 (i)에 의해 $u'(s) \ne 0$이므로 $s$ 가까이에서 차분몫 $u(t)/(t - s)$가 $0$이 아니다.

$A$를 $[p, x]$에 있는 $u$의 영점의 집합이 유한집합인 $x \in [p, q]$ 전체의 집합이라 하자($x = p$이면 $[p, x]$를 $\{p\}$로 읽는다). $p \in A$이고 $A$는 $q$를 상계로 가지므로 $s = \sup A$가 있고 $p \le s \le q$이다. $s$에 대한 위의 $\delta$를 잡으면 상한의 성질에 의해 $s - \delta < x \le s$인 $x \in A$가 있다. $y = \min\{q, s + \delta/2\}$로 두면 $[p, y]$에 있는 $u$의 영점은 $[p, x]$에 있거나 $s$이다. 유한집합에 원소 하나를 더한 것과 유한집합의 부분집합은 유한집합이므로([[adding-or-removing-an-element]], [[subset-of-finite-set|유한집합의 부분집합]]) $y \in A$이고, 따라서 $y \le s$이다. $s + \delta/2 > s$이므로 $y = q$이다. 곧 $q \in A$이다.

(iii) $[\alpha, \gamma]$에 있는 $u$의 영점 가운데 $\alpha$가 아닌 것의 집합은 (ii)에 의해 유한집합이고 $\gamma$를 원소로 가지므로 최솟값 $\beta$가 있다([[maximum-of-finite-set]]의 (1)). $\beta \le \gamma$이고, $\gamma$보다 큰 영점은 $\beta$보다 크며, $(\alpha, \beta)$에는 $u$의 영점이 없다.

**2의 증명.** (ii)가 성립하면 $(\alpha, \beta)$에서 $v = ku$는 $0$이 아니므로 (i)은 성립하지 않는다. 이제 (i)이 성립하지 않는다고 하고 (ii)를 보이자. $u$와 $v$는 $(\alpha, \beta)$에서 $0$이 아니고 연속이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 부호가 일정하다. 필요하면 $-u$, $-v$로 바꾸어 둘 다 $(\alpha, \beta)$에서 양수라 하자. 연속이므로 $v(\alpha) \ge 0$, $v(\beta) \ge 0$이다. $t > \alpha$인 $t \in (\alpha, \beta)$에서 $u(t)/(t - \alpha) > 0$이므로 $u'(\alpha) \ge 0$이고 (1)의 (i)에 의해 $u'(\alpha) > 0$이다. 같은 까닭으로 $u'(\beta) < 0$이다. $u(\alpha) = u(\beta) = 0$이므로
$$
\begin{aligned}
W(\alpha) &= u'(\alpha)v(\alpha) \ge 0, \\
W(\beta) &= u'(\beta)v(\beta) \le 0
\end{aligned}
$$
이다. 한편 $[\alpha, \beta]$에서 식 W의 오른쪽은 $0$ 이상이므로 단조 (3)에 의해 $W$는 $[\alpha, \beta]$에서 단조증가이다. 따라서 $0 \le W(\alpha) \le W(t) \le W(\beta) \le 0$이고, $W$는 $[\alpha, \beta]$에서 $0$이다. 그러면 $W' = 0$이므로 $(\alpha, \beta)$에서 $(Q - P)uv = 0$이고, $uv > 0$이므로 $Q = P$이다. $P$와 $Q$가 연속이므로 $[\alpha, \beta]$에서 $P = Q$이다. 또 $u'(\alpha) > 0$이고 $W(\alpha) = 0$이므로 $v(\alpha) = 0$이다.

$k = v'(\alpha)/u'(\alpha)$로 두자. $[\alpha, \beta]$에서 $v$와 $ku$는 같은 방정식 $y'' + P(t)y = 0$의 해이고 $\alpha$에서의 값은 둘 다 $0$, 도함수의 값은 둘 다 $v'(\alpha)$이다. 선형 (3)의 (i)에 의해 $[\alpha, \beta]$에서 $v = ku$이다. (1)의 (i)에 의해 $v'(\alpha) \ne 0$이므로 $k \ne 0$이다. 부호를 바꾸었으면 $k$의 부호만 바뀐다.

마지막 문장은 (ii)이면 $P(t) < Q(t)$인 $t$가 없다는 것에서 나온다.

**3의 증명.** $u(s) = v(s) = 0$이면 $\operatorname{Wr}(u, v)(s) = u(s)v'(s) - u'(s)v(s) = 0$이므로(론스키안 (5)) 론스키안 (4)에 의해 $u$, $v$는 일차종속이다. 따라서 공통 영점은 없다. $\alpha < \beta$가 $u$의 이웃한 영점이면 $v(\alpha) \ne 0$이므로 (2)의 (ii)는 성립하지 않고, (2)에 의해 $v$는 $(\alpha, \beta)$에 영점을 갖는다. $v$가 $(\alpha, \beta)$에 영점을 둘 이상 가지면 (1)의 (iii)에 의해 $(\alpha, \beta)$에 $v$의 이웃한 영점 $\alpha' < \beta'$이 있다. 같은 결과를 $u$와 $v$를 바꾸어 쓰면 $u$는 $(\alpha', \beta')$에 영점을 갖는데, 이것은 $\alpha$, $\beta$가 $u$의 이웃한 영점이라는 것에 어긋난다.

**4의 증명.** 실수 $p$에 대하여 $w(t) = \sin(m(t - p))$는 [[derivatives-of-cosine-and-sine]]의 (1)과 [[chain-rule|연쇄 법칙]]에 의해 $\mathbb{R}$ 위에서 $y'' + m^2y = 0$의 해이고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)에 의해 영점은 정확히 $p + \pi n/m$($n$은 정수)이다. 따라서 $p$, $p + \pi/m$은 $w$의 이웃한 영점이다.

(i) (2)를 $u$, $P$ 자리에 $w$, 값이 $m^2$인 상수함수를 넣고 $\alpha = p$, $\beta = p + \pi/m$으로 쓴다. $v$는 $(p, p + \pi/m)$에 영점을 갖거나, $[p, p + \pi/m]$에서 $w$의 상수배이므로 $v(p) = 0$이다. 어떤 $t$에서 $Q(t) > m^2$이면 (2)의 마지막 문장에 의해 앞의 경우이다.

(ii) $\beta - \alpha > \pi/m$이면 $p = \alpha + \frac12(\beta - \alpha - \pi/m)$으로 둘 때 $[p, p + \pi/m] \subseteq (\alpha, \beta)$이므로 (i)에 의해 $v$는 $(\alpha, \beta)$에 영점을 갖게 되어 가정에 어긋난다. $\beta - \alpha = \pi/m$인데 $[\alpha, \beta]$의 어떤 $t$에서 $Q(t) > m^2$이면 (i)에 의해 $(\alpha, \beta)$에 영점이 있게 되어 역시 어긋난다.

(iii) $\beta - \alpha \le \pi/m$이라 하자. $p = \alpha$인 $w$는 $(\alpha, \beta)$에 영점을 갖지 않는다. (2)를 $u$, $P$ 자리에 $v$, $Q$를, $v$, $Q$ 자리에 $w$, 상수함수 $m^2$을 넣어 쓰면 (2)의 (ii)가 성립한다. 곧 $[\alpha, \beta]$에서 $Q = m^2$이고 $w$는 $v$의 상수배이므로 $w(\beta) = 0$이다. $0 < \beta - \alpha \le \pi/m$이므로 $\beta - \alpha = \pi/m$이다. 따라서 $\beta - \alpha < \pi/m$일 수 없고, 등호가 성립하면 $[\alpha, \beta]$에서 $Q = m^2$이다.

(iv) 값이 $1$인 상수함수는 $y'' + 0\cdot y = 0$의 해이다. $v$의 영점이 둘 이상이면 (1)의 (iii)에 의해 이웃한 영점 $\alpha < \beta$가 있다. (2)를 $u$, $P$ 자리에 $v$, $Q$를, $v$, $Q$ 자리에 상수함수 $1$, $0$을 넣어 쓰면, $1$은 영점이 없으므로 $[\alpha, \beta]$에서 $1 = k\,v(t)$인 $k$가 있다. $t = \alpha$를 넣으면 $1 = 0$이 되어 어긋난다.

**5의 증명.** $v$가 $(\gamma, \beta)$에 영점을 갖지 않는다고 하자. 2의 증명에서처럼 $u$와 $v$가 $(\gamma, \beta)$에서 양수라 해도 된다. 그러면 $v(\beta) \ge 0$이고 $u'(\beta) < 0$이므로 $W(\beta) = u'(\beta)v(\beta) \le 0$이다. $I$에서 $W' = (Q - P)uv \ge 0$이므로 $W$는 단조증가이다. $t \in I$이면 $\gamma < s < t$인 모든 $s$에서 $W(s) \le W(t)$이고 $W(s)$는 $s$가 $\gamma$로 갈 때 $0$으로 수렴하므로 $0 \le W(t)$이다. 따라서 $0 \le W(t) \le W(\beta) \le 0$이고 $W$는 $I$에서 $0$이다. 2의 증명에서처럼 $I$에서 $P = Q$이고, $u'(\beta) \ne 0$이므로 $v(\beta) = 0$이다. $k = v'(\beta)/u'(\beta)$로 두면 $v$와 $ku$는 $\beta$에서 초깃값이 같은 해이므로 선형 (3)의 (ii)에 의해 $I$에서 $v = ku$이고, (1)의 (i)에 의해 $k \ne 0$이다.
:::

## 예시와 반례

:::example[$\sin t$와 $\cos t$]
둘은 $\mathbb{R}$ 위에서 $y'' + y = 0$의 일차독립인 해입니다. $\sin$의 이웃한 영점은 $\pi n$과 $\pi(n + 1)$이고, 그 사이에 있는 $\cos$의 영점은 $\pi n + \tfrac{\pi}{2}$ 하나입니다. (3)이 말하는 대로입니다. 이 방정식의 다른 해 $\sin t + \cos t$의 영점도 $\pi n$과 $\pi(n + 1)$ 사이에 하나씩 있습니다.
:::

:::example[$y'' + t\,y = 0$의 영점]
$I$가 $[0, \infty)$이고 $Q(t) = t$라 합시다. $n$이 자연수이면 $t \ge n^2$에서 $Q(t) \ge n^2$이므로 (4)의 (i)에 의해 $0$이 아닌 해는 $[n^2, n^2 + \pi/n]$에 영점을 갖습니다. 따라서 영점은 무한히 많습니다. $\alpha \ge n^2$인 이웃한 영점의 간격은 (4)의 (ii)에 의해 $\pi/n$ 이하이므로, 오른쪽으로 갈수록 영점은 얼마든지 촘촘해집니다.
:::

:::counterexample[$P \le Q$의 방향이 바뀐 경우]
$u(t) = \sin(2t)$는 $y'' + 4y = 0$의 해이고 $v(t) = \sin t$는 $y'' + y = 0$의 해입니다. $0$과 $\tfrac{\pi}{2}$는 $u$의 이웃한 영점이지만 $v$는 $\bigl(0, \tfrac{\pi}{2}\bigr)$에 영점을 갖지 않고, $u$의 상수배도 아닙니다. 계수가 $4$와 $1$이므로 (2)의 가정 $P \le Q$가 성립하지 않습니다.
:::

## 확인 질문

:::check[(2)에서 $v$가 $(\alpha, \beta)$에 영점을 둘 이상 가질 수 있는가?]
있습니다. $u(t) = \sin t$, $P = 1$, $v(t) = \sin(3t)$, $Q = 9$이면 $u$의 이웃한 영점 $0$과 $\pi$ 사이에 $v$의 영점 $\tfrac{\pi}{3}$과 $\tfrac{2\pi}{3}$가 있습니다. 정확히 하나라는 것은 (3)에서처럼 두 방정식이 같을 때의 결론입니다.
:::

:::check[(4)의 (iv)에서 영점이 하나인 해와 영점이 없는 해를 $Q(t) = -1$에서 찾아라.]
$y'' - y = 0$의 해 $\exp(t) - \exp(-t)$의 영점은 $0$ 하나이고, 해 $\exp(t)$는 영점을 갖지 않습니다. 이 방정식의 $0$이 아닌 해 가운데 영점이 둘인 것은 없습니다.
:::
