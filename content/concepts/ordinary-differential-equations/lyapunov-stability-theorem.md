---
title: 랴푸노프의 안정 정리
title_en: Lyapunov's Stability Theorem
aliases: [랴푸노프 함수, 강한 랴푸노프 함수, 랴푸노프의 직접 방법, Lyapunov function, Liapunov function, strict Lyapunov function, direct method of Lyapunov]
kind: theorem
field: ordinary-differential-equations
msc: ["34D20", "37B25"]
level: undergrad
proof: full
summary: "평형점에서만 0 이고 둘레에서 양수인 함수가 해를 따라 커지지 않으면 평형점은 안정이고, 평형점이 아닌 곳에서 줄어들기만 하면 점근 안정이다. 평형점으로 끌려오는 점의 집합을 구 위의 최솟값으로 적는다."
requires: [set, subset, set-operations, function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, upper-bound-and-supremum, least-upper-bound-property, interval, derivative-and-monotonicity, intermediate-value-theorem, limit-at-infinity, limits-of-monotone-functions, real-function-space, standard-basis, norm-in-inner-product-space, open-set-in-metric-space, open-ball, closed-set, continuous-map, continuity-in-metric-spaces, compact-space, closed-subset-of-compact, heine-borel-in-rn, continuity-of-maps-into-rn, curves-and-mean-value-inequality, continuously-differentiable-map, equilibrium-and-stability, flow-of-an-autonomous-system, invariant-set-of-an-autonomous-system, omega-limit-set, limit-set-in-a-compact-set, derivative-along-solutions]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "6.6절 Stability via Liapunov's method, 식 (6.35), (6.36)과 정의 (pp.200–201), Lemma 6.11, Lemma 6.12, Theorem 6.13 (p.201), Theorem 6.14 와 식 (6.40) (p.202)"
    checked: original
    note: "출처의 Liapunov function 은 x₀ 의 열린 근방 위의 연속함수로, x₀ 에서 0 이고 다른 점에서 양수이며 해를 따라 커지지 않는 것이다(식 (6.36)). 같음이 일어나지 않으면 'a strict Liapunov function' 이라 한다. 미분가능을 가정하지 않으며, 미분가능한 경우에 식 (6.40)을 적는다. 이 항목은 연속미분가능한 함수만 다루고 해를 따른 도함수의 부호로 정의한다. (1)은 출처 Theorem 6.13, (2)는 Theorem 6.14 의 'This is for example the case if L is a strict Liapunov function' 이다. 출처는 L 의 값이 δ 이하인 점의 집합에서 x₀ 을 품는 연결 성분 S_δ 를 쓰고(Lemma 6.11, 6.12), Lemma 6.12 의 증명에서 자연수마다 점을 골라 수렴하는 부분수열을 뽑는다. 이 항목은 그 대신 구 위의 최솟값 m 을 쓴다((3))."
  - ref: planetmath-dynamical-systems
    loc: "Lyapunov function, 34-00-LyapunovFunction.tex:51–62"
    checked: original
    note: "출처는 원점에서 0 인 연속미분가능한 함수가 원점의 모든 열린 공에서 양수인 점을 하나 이상 가지면 'Lyapunov function' 이라 부르고, 해를 따른 도함수가 원점의 근방에서 'positive definite' 이면 원점이 불안정하다고 적는다. 같은 이름을 불안정을 보이는 함수에 쓴 것이고, 이 항목의 랴푸노프 함수와 뜻이 다르다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $U$는 $\mathbb{R}^n$의 열린집합이며, $f : U \to \mathbb{R}^n$은 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다. 최대 해 $\varphi_x : I_x \to \mathbb{R}^n$과 평형점, 안정, 점근 안정, "$\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $p$로 수렴한다"는 말은 그 항목의 것이고, 앞쪽 불변은 [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]]의 것이다. 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이고, 닫힌 공 $C(p, r)$는 [[open-ball]], 콤팩트 부분집합은 [[compact-space]]의 것이다. 해를 따른 도함수 $V_f$는 [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 것이다. $p \in U$는 $x' = f(x)$의 평형점이고, $O$는 $p \in O \subseteq U$인 $\mathbb{R}^n$의 열린집합이다.

**랴푸노프 함수.** 연속미분가능한 함수 $V : O \to \mathbb{R}$가 $O$에서 $p$의 **랴푸노프 함수**(Lyapunov function)라는 것은 정확히 다음 셋이 성립할 때이다.

- (a) $V(p) = 0$이다.
- (b) $x \ne p$인 모든 $x \in O$에서 $0 < V(x)$이다.
- (c) 모든 $x \in O$에서 $V_f(x) \le 0$이다.

여기에 더해 $x \ne p$인 모든 $x \in O$에서 $V_f(x) < 0$이면 $V$를 $O$에서 $p$의 **강한 랴푸노프 함수**(strict Lyapunov function)라 한다. $f(p) = 0$이므로 $V_f(p) = 0$은 언제나 성립한다.

다음이 성립한다.

1. (안정) $O$에서 $p$의 랴푸노프 함수가 있으면 $p$는 안정이다.
2. (점근 안정) $O$에서 $p$의 강한 랴푸노프 함수가 있으면 $p$는 점근 안정이다.
3. (갇히는 집합과 끌려오는 집합) $V$가 $O$에서 $p$의 랴푸노프 함수이고 $r$이 $C(p, r) \subseteq O$인 양수라 하자.
   - (i) $\lVert x - p \rVert = r$인 $x \in \mathbb{R}^n$ 전체의 집합 위에서 $V$의 최솟값 $m$이 있고 $0 < m$이다.
   - (ii) $\lVert x - p \rVert < r$이고 $V(x) < m$이면, $0 \le t$인 모든 실수 $t$가 $I_x$에 들고 그 모든 $t$에서 $\lVert \varphi_x(t) - p \rVert < r$이고 $V(\varphi_x(t)) \le V(x)$이다.
   - (iii) $0 < c < m$이면 $\{x \in C(p, r) : V(x) \le c\}$는 콤팩트이고 앞쪽 불변이며, $\lVert x - p \rVert < \delta$인 모든 $x$가 이 집합에 드는 양수 $\delta$가 있다.
   - (iv) $V$가 강한 랴푸노프 함수이면, $\lVert x - p \rVert < r$이고 $V(x) < m$인 모든 $x$에서 $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $p$로 수렴한다.
:::

:::english
$n$ is a natural number, $U$ is an open subset of $\mathbb{R}^n$, and $f : U \to \mathbb{R}^n$ satisfies the assumption of the entry on equilibrium points and asymptotic stability. The maximal solution $\varphi_x : I_x \to \mathbb{R}^n$, equilibrium points, stability, asymptotic stability and the phrase "$\varphi_x(t)$ converges to $p$ as $t$ tends to $\infty$" are those of that entry, and forward invariant sets are those of the entry on invariant sets of an autonomous system. Continuous differentiability is that of the entry on continuously differentiable maps, the closed ball $C(p, r)$ is that of the entry on open balls, and compact subsets are those of the entry on compact spaces. The derivative along solutions $V_f$ is that of the entry on derivatives along solutions and first integrals. $p \in U$ is an equilibrium point of $x' = f(x)$, and $O$ is an open subset of $\mathbb{R}^n$ with $p \in O \subseteq U$.

**Lyapunov functions.** A continuously differentiable function $V : O \to \mathbb{R}$ is a **Lyapunov function** of $p$ on $O$ exactly when the following three hold.

- (a) $V(p) = 0$.
- (b) $0 < V(x)$ for all $x \in O$ with $x \ne p$.
- (c) $V_f(x) \le 0$ for all $x \in O$.

If in addition $V_f(x) < 0$ for all $x \in O$ with $x \ne p$, then $V$ is called a **strict Lyapunov function** of $p$ on $O$. Since $f(p) = 0$, $V_f(p) = 0$ always holds.

The following hold.

1. (Stability) If there is a Lyapunov function of $p$ on $O$, then $p$ is stable.
2. (Asymptotic stability) If there is a strict Lyapunov function of $p$ on $O$, then $p$ is asymptotically stable.
3. (Sets that confine and sets that are attracted) Let $V$ be a Lyapunov function of $p$ on $O$, and let $r$ be a positive number with $C(p, r) \subseteq O$.
   - (i) On the set of all $x \in \mathbb{R}^n$ with $\lVert x - p \rVert = r$, $V$ has a minimum value $m$, and $0 < m$.
   - (ii) If $\lVert x - p \rVert < r$ and $V(x) < m$, then every real $t$ with $0 \le t$ belongs to $I_x$, and for all such $t$ we have $\lVert \varphi_x(t) - p \rVert < r$ and $V(\varphi_x(t)) \le V(x)$.
   - (iii) If $0 < c < m$, then $\{x \in C(p, r) : V(x) \le c\}$ is compact and forward invariant, and there is a positive $\delta$ such that every $x$ with $\lVert x - p \rVert < \delta$ belongs to this set.
   - (iv) If $V$ is a strict Lyapunov function, then for every $x$ with $\lVert x - p \rVert < r$ and $V(x) < m$, $\varphi_x(t)$ converges to $p$ as $t$ tends to $\infty$.
:::

## 직관

$V(x)$를 점 $x$의 높이라고 하면 $p$는 그릇의 밑바닥입니다. 조건 (b)는 $p$ 둘레가 모두 $p$보다 높다는 말이고, (c)는 해가 올라가지 못한다는 말입니다. 밑바닥 가까이에서 출발한 해는 올라가지 못하므로 그릇의 테두리를 넘지 못합니다. 이것이 (1)입니다.

테두리의 높이가 (3)의 $m$입니다. $p$를 중심으로 반지름 $r$인 구를 그리면 구 위의 높이는 어디서나 $m$ 이상입니다. 구 안에서, 높이가 $m$보다 낮은 곳에서 출발한 해가 구에 닿으려면 $m$ 이상으로 올라가야 하는데 그럴 수 없습니다. 구 위에서 높이의 최솟값이 있다는 것은 구가 콤팩트이기 때문이고, 그 최솟값이 $0$보다 크다는 것은 (b) 때문입니다.

(2)에서는 해가 $p$ 말고는 어디서나 내려가고 있습니다. 내려가기만 하고 $0$보다 낮아질 수 없으므로 높이는 어떤 값 $\ell$로 다가갑니다. 이것만으로는 $\ell = 0$이라고 할 수 없습니다. 내려가는 빠르기가 점점 $0$에 가까워질 수도 있기 때문입니다. 그래서 해가 끝없이 되찾아오는 점, 곧 ω-극한집합의 점을 봅니다. 그 점에서 출발한 해는 높이가 늘 $\ell$이어서 조금도 내려가지 않습니다. 조금도 내려가지 않는 해는 $p$에 가만히 있는 해뿐입니다.

## 증명

:::idea
(3)이 중심이다. 해가 구에 처음 닿는 시각을 생각하면 그때까지 $V$는 커지지 않았는데 구 위의 값은 $m$ 이상이어서 모순이다. (1)은 주어진 $\varepsilon$보다 작은 $r$에 (3)을 쓴 것이고, (2)는 콤팩트 집합에 머무는 해의 ω-극한집합 위에서 $V$가 상수라는 것으로 얻는다.
:::

:::hint
(3)의 (ii)에서 $\lVert \varphi_x(t) - p \rVert \ge r$인 $t \ge 0$이 있다고 하고, 그런 시각 가운데 가장 이른 것을 보라.
:::

:::hint
$V(\varphi_x(t))$는 단조감소이고 아래로 유계이므로 수렴한다. ω-극한집합의 점 $y$에서 출발한 해 위에서 $V$의 값은 무엇인가?
:::

:::proof
**(3)의 (i)** $S = \{x \in \mathbb{R}^n : \lVert x - p \rVert = r\}$이라 하자. $p + re_1 \in S$이므로 $S$는 공집합이 아니다. $S \subseteq C(p, r)$이므로 $S$는 유계이고, $\lVert x - p \rVert$가 $x$의 연속함수이므로([[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (3)) $S$는 닫힌집합이다. [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 $S$는 콤팩트이고, $S \subseteq O$ 위에서 $V$는 연속이므로(연속미분가능한 사상의 (3)) 같은 항목의 (4)에 의해 $V$는 $S$의 어떤 점 $x_0$에서 최솟값 $m$을 갖는다. $x_0 \ne p$이므로 (b)에 의해 $0 < V(x_0) = m$이다.

**(3)의 (ii)** $\lVert x - p \rVert < r$이고 $V(x) < m$이라 하자. $t \in I_x$에서 $u(t) = \lVert \varphi_x(t) - p \rVert$로 쓴다. $\varphi_x$가 연속이므로([[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (2)) $u$는 연속이다.

*$0 \le t$인 모든 $t \in I_x$에서 $u(t) < r$이다.* 그렇지 않다고 하자. 그러면 $0 \le t_1$이고 $r \le u(t_1)$인 $t_1 \in I_x$가 있다. $u(0) < r$이므로 $0 < t_1$이다. 집합 $E = \{s \in [0, t_1] : r \le u(s)\}$는 공집합이 아니고 $0$이 하계이므로 하한 $s_0$을 갖는다. $u$가 연속이므로 $s_0 \in E$이다. 실제로 $u(s_0) < r$이면 $r \le u(t_1)$이므로 $s_0 < t_1$이고, $s_0$ 가까이의 $s$에서 모두 $u(s) < r$이고, $s_0$보다 작은 $s$는 $E$에 들지 않으므로 $s_0$보다 큰 하계가 있게 되어 모순이다. $u(0) < r \le u(s_0)$이므로 $0 < s_0$이고, $r < u(s_0)$이면 [[intermediate-value-theorem|사잇값 정리]]의 (3)에 의해 $u(s) = r$인 $s \in (0, s_0)$이 있어 $s_0$이 $E$의 하계라는 것과 어긋난다. 따라서 $u(s_0) = r$이고, $0 \le s \le s_0$인 모든 $s$에서 $u(s) \le r$, 곧 $\varphi_x(s) \in C(p, r) \subseteq O$이다. (c)와 해를 따른 도함수와 제일적분의 (3)에 의해 $s \in [0, s_0]$에서 $V(\varphi_x(s))$는 단조감소이므로 $V(\varphi_x(s_0)) \le V(\varphi_x(0)) = V(x) < m$이다. 그런데 $\varphi_x(s_0) \in S$이므로 $m \le V(\varphi_x(s_0))$이어서 모순이다.

따라서 $0 \le t$인 모든 $t \in I_x$에서 $\varphi_x(t) \in C(p, r)$이다. $C(p, r)$는 하이네–보렐 정리의 (3)에 의해 $U$의 콤팩트 부분집합이므로, [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (7)의 (i)에 의해 $0 \le t$인 모든 실수 $t$가 $I_x$에 든다. 다시 해를 따른 도함수와 제일적분의 (3)에 의해 $V(\varphi_x(t)) \le V(x)$이다.

**(3)의 (iii)** $K_c = \{x \in C(p, r) : V(x) \le c\}$라 하자. $V$를 $C(p, r)$로 제한한 함수는 연속이고 실수의 집합 $\{s : s \le c\}$는 닫힌집합이므로 $K_c$는 $C(p, r)$에서 닫힌집합이다. $C(p, r)$는 $\mathbb{R}^n$에서 닫힌집합이므로 $K_c$도 $\mathbb{R}^n$에서 닫힌집합이고, [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 콤팩트이다. $x \in K_c$이면 $V(x) \le c < m$이므로 $x \notin S$이고 $\lVert x - p \rVert < r$이다. (ii)에 의해 $0 \le t$인 모든 $t \in I_x$에서 $\varphi_x(t) \in C(p, r)$이고 $V(\varphi_x(t)) \le V(x) \le c$이다. 곧 $K_c$는 앞쪽 불변이다. $V$는 $p$에서 연속이고 $V(p) = 0 < c$이므로, $\delta \le r$이고 $\lVert x - p \rVert < \delta$인 모든 $x$에서 $V(x) < c$인 양수 $\delta$가 있다.

**(3)의 (iv)** $\lVert x - p \rVert < r$이고 $V(x) < m$이라 하자. (ii)에 의해 $0 \le t$인 모든 실수 $t$에서 $\varphi_x(t) \in C(p, r)$이므로 [[limit-set-in-a-compact-set|콤팩트 집합에 머무는 해의 ω-극한집합]]의 (2)에 의해 $\omega_f(x)$는 공집합이 아니고 $C(p, r)$에 포함된다. $0 \le t$에서의 값이 $V(\varphi_x(t))$인 함수는 단조감소이고 (a), (b)에 의해 $0$이 그 하계이므로, [[limits-of-monotone-functions|단조함수의 한쪽 극한과 무한대에서의 극한]]의 (3)의 (i)에 의해 $\infty$에서 어떤 실수 $\ell$로 수렴한다. [[omega-limit-set|ω-극한집합]]의 (7)에 의해 $\omega_f(x)$의 모든 점에서 $V$의 값은 $\ell$이다.

$y \in \omega_f(x)$라 하자. ω-극한집합의 (3)에 의해 $\omega_f(x)$는 불변이므로 모든 $t \in I_y$에서 $\varphi_y(t) \in \omega_f(x)$이고 $V(\varphi_y(t)) = \ell$이다. 상수함수의 도함수는 $0$이므로 해를 따른 도함수와 제일적분의 (1)에서 $t = 0$으로 두면 $V_f(y) = 0$이다. $V$가 강한 랴푸노프 함수이므로 $y = p$이다. 따라서 $\omega_f(x) = \{p\}$이고, 콤팩트 집합에 머무는 해의 ω-극한집합의 (5)에 의해 $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $p$로 수렴한다.

**(1)** $V$가 $O$에서 $p$의 랴푸노프 함수이고 $\varepsilon$이 양수라 하자. $O$가 열린집합이므로 $r < \varepsilon$이고 $C(p, r) \subseteq O$인 양수 $r$이 있다. (3)의 (i)의 $m$을 잡으면, $V$가 $p$에서 연속이고 $V(p) = 0 < m$이므로 $\delta \le r$이고 $\lVert x - p \rVert < \delta$인 모든 $x$에서 $V(x) < m$인 양수 $\delta$가 있다. 이런 $x$에서 (3)의 (ii)에 의해 $0 \le t$인 모든 실수 $t$가 $I_x$에 들고 $\lVert \varphi_x(t) - p \rVert < r < \varepsilon$이다.

**(2)** 강한 랴푸노프 함수는 랴푸노프 함수이므로 (1)에 의해 $p$는 안정이다. $C(p, r) \subseteq O$인 양수 $r$ 하나에 대하여 (1)의 증명처럼 $\delta$를 잡으면, $\lVert x - p \rVert < \delta$인 모든 $x$는 (3)의 (iv)의 조건을 만족하므로 $\varphi_x(t)$는 $p$로 수렴한다. 따라서 $p$는 점근 안정이다.
:::

## 예시와 반례

:::example[식을 풀지 않고 얻는 점근 안정]
$n = 2$, $U = O = \mathbb{R}^2$이고 $f(x) = (-x_1 + 2x_2^3,\ -x_1x_2^2 - x_2)$라 합시다. $V(x) = x_1^2 + 2x_2^2$으로 두면
$$
\begin{aligned}
V_f(x) &= 2x_1(-x_1 + 2x_2^3) \\
&\quad + 4x_2(-x_1x_2^2 - x_2) \\
&= -2x_1^2 - 4x_2^2
\end{aligned}
$$
이므로 $V$는 $0$의 강한 랴푸노프 함수이고, (2)에 의해 원점은 점근 안정입니다. $V$의 두 계수의 비는 $x_1x_2^3$이 든 두 항이 지워지게 고른 것입니다. 비를 바꾸면 이 항이 남아 부호를 바로 읽을 수 없습니다.
:::

:::example[두 평형점 사이에 놓인 끌려오는 집합]
$n = 1$이고 한 변수 방정식 $y' = y^3 - y$를 생각합시다. 평형점은 $-1$, $0$, $1$입니다. $O = \{x \in \mathbb{R}^1 : |x_1| < 1\}$에서 $V(x) = x_1^2$으로 두면
$$
\begin{aligned}
V_f(x) &= 2x_1(x_1^3 - x_1) \\
&= -2x_1^2(1 - x_1^2)
\end{aligned}
$$
이므로 $V$는 $O$에서 $0$의 강한 랴푸노프 함수입니다. $0 < r < 1$이면 (3)의 $m$은 $r^2$이고, (iv)에 의해 $|y_0| < r$인 모든 $y_0$에서 출발한 해가 $0$으로 수렴합니다. $r$은 $1$보다 작은 아무 양수이므로 $|y_0| < 1$이면 언제나 그렇습니다. $y_0 = 1$에서 출발한 해는 상수 $1$이므로 이 범위를 더 넓힐 수는 없습니다.
:::

:::counterexample[해를 따라 줄지 않는 랴푸노프 함수]
$n = 2$, $f(x) = (-x_2, x_1)$이고 $V(x) = x_1^2 + x_2^2$이면 $V_f = 0$이므로 $V$는 $0$의 랴푸노프 함수이고 (1)에 의해 원점은 안정입니다. 그러나 $V$는 원점 둘레에서 상수가 아닌 제일적분이므로 해를 따른 도함수와 제일적분의 (5)에 의해 원점은 점근 안정이 아닙니다. (2)에서 "강한"을 뺄 수 없습니다.
:::

:::counterexample[평형점 둘레에서 양수가 아닌 함수]
$n = 1$이고 $y' = y$라 합시다. $V(x) = -x_1^2$이면 $V(0) = 0$이고 $V_f(x) = -2x_1^2$이므로 (a)가 성립하고 $x \ne 0$에서 $V_f(x) < 0$입니다. 그러나 $y_0 \ne 0$에서 출발한 해 $y_0\exp(t)$는 $0$에서 끝없이 멀어지고 $0$은 불안정입니다. 성립하지 않는 것은 (b)입니다. 이 방정식의 해는 $V$가 작아지는 쪽, 곧 $0$에서 먼 쪽으로 갑니다.
:::

## 확인 질문

:::check[$V$에서 $V(p) = 0$ 대신 "$x \ne p$인 모든 $x \in O$에서 $V(p) < V(x)$"만 알면 이 정리를 어떻게 쓰는가?]
$W(x) = V(x) - V(p)$로 바꿉니다. 상수를 빼도 그래디언트는 같으므로 $W_f = V_f$이고, $W(p) = 0$이며 $x \ne p$이면 $0 < W(x)$입니다. 따라서 $V_f$의 부호만 보면 됩니다. 정의에서 $V(p) = 0$으로 정한 것은 식을 짧게 하려는 것입니다.
:::

:::check[(3)의 (ii)에서 $\lVert x - p \rVert < r$이라는 조건 없이 $x \in O$이고 $V(x) < m$이라고만 하면 왜 안 되는가?]
$V$의 값이 $m$보다 작은 점이 구 바깥에도 있을 수 있기 때문입니다. 예컨대 $n = 1$, $O = U = \mathbb{R}^1$이고 $V(x) = x_1^2/(1 + x_1^4)$이면 $V(p) = 0$($p = 0$)이고 다른 점에서 양수입니다. $r = 1$이면 $m = 1/2$인데, $V(3e_1) = 9/82$이므로 $3e_1$은 구 바깥에 있으면서 $V$의 값이 $m$보다 작습니다. $f$의 값이 언제나 $0$이면 이 $V$는 랴푸노프 함수이고, $3e_1$에서 출발한 해는 $C(0, 1)$에 들어오지 않습니다.
:::
