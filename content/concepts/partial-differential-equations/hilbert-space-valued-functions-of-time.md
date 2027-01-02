---
title: 시각의 힐베르트 공간 값 함수
title_en: Hilbert-Space-Valued Functions of Time
aliases: [힐베르트 공간 값 연속함수, 시각에 따라 움직이는 벡터, 벡터값 함수의 미분, continuous functions with values in a Hilbert space, vector-valued functions of time]
kind: definition
field: partial-differential-equations
msc: ["46E40", "35K90", "46C05"]
level: grad
summary: "시각마다 힐베르트 공간의 벡터를 하나 주는 연속함수의 공간과 그 미분을 정하고, 계수로 읽는 법을 정리한다. 연속함수이면 정규직교계로 펼친 부분합이 시각에 대하여 고르게 수렴하고, 꼬리의 제곱합이 고르게 작은 연속인 계수는 연속함수를 준다. 두 변수의 연속함수를 시각의 𝐋² 값 함수로 보는 법도 담는다."
requires: [hilbert-space, banach-space, space-of-bounded-functions-is-banach, inner-product-space, cauchy-schwarz-inequality, integral-of-a-banach-valued-function, orthonormal-family, orthogonal-decomposition-of-a-hilbert-space, dini-theorem, dense-subset, span-and-independence-over-a-field, derivative, continuously-differentiable, interior-and-closure, heine-borel-in-rn, continuous-on-compact-is-uniformly-continuous, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, mesh-of-a-partition, riemann-sum]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "11.1 Function spaces (pp.96–98)"
    checked: original
    note: "p.96 은 바나흐 공간 값 연속함수의 공간과 그 노름을, p.97 은 보흐너 적분으로 정하는 공간과 약한 도함수를, Theorem 11.1 은 그런 함수를 H 값 연속함수로 읽을 수 있다는 것을 적는다. p.98 의 Lemma 11.2 는 내적의 도함수와 부분적분의 식이고, (2)의 (i)은 그 식의 연속미분가능한 경우에 해당한다. 이 항목은 연속함수만 쓰므로 측도와 보흐너 적분이 들지 않는다. (2)–(5)의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라는 실수이다. $H$는 $\mathbb{R}$ 위의 [[hilbert-space|힐베르트 공간]]이고 $T > 0$이다. $J$는 점이 둘 이상인 구간이고, 구간에는 보통 거리를 준다. $\mathbf{L}^2(\Omega)$와 $J_\Omega f$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], 값이 $H$의 벡터인 연속함수의 적분은 [[integral-of-a-banach-valued-function|바나흐 공간값 함수의 적분]]의 것이다.

**연속함수의 공간.** 연속함수 $u : [0, T] \to H$ 전체의 집합을 $C([0, T]; H)$로 쓰고, 노름
$$
\lVert u \rVert_{C([0, T]; H)} = \sup_{0 \le t \le T}\lVert u(t) \rVert
$$
를 준다. 이것은 [[space-of-bounded-functions-is-banach|유계 함수의 공간]]의 $C([0, T], H)$와 고른 노름이다.

**미분.** 함수 $u : J \to H$가 $t \in J$에서 **미분가능**하다는 것은 어떤 $w \in H$가 있어, $s \in J$, $s \ne t$가 $t$로 갈 때 $(s - t)^{-1}(u(s) - u(t))$가 $w$로 수렴한다는 것이다. 이 $w$를 $u'(t)$로 쓴다. $t$가 $J$의 끝점이면 한쪽에서만 다가간다. 모든 점에서 미분가능하고 $u' : J \to H$가 연속인 $u$ 전체의 집합을 $C^1(J; H)$로 쓴다. $H = \mathbb{R}$이면 보통의 도함수이고, 실함수의 미분도 이 항목에서는 끝점을 이렇게 읽는다.

다음이 성립한다. (3)과 (5)에서 $I$는 $\mathbb{N}$이거나 자연수 $d$에 대한 $\{1, \dots, d\}$이고, $(e_k)_{k \in I}$는 $H$의 벡터의 족으로 $\langle e_k, e_l \rangle$은 $k = l$일 때 $1$, $k \ne l$일 때 $0$이다. $k > N$에서의 합은 $k > N$인 $k \in I$에서의 합이고, 그런 $k$가 없으면 $0$이다.

1. (완비) $C([0, T]; H)$는 위의 노름으로 [[banach-space|바나흐 공간]]이다.
2. (미분과 내적)
   - (i) $u, w : J \to H$가 $t$에서 미분가능하면 $\langle u(\cdot), w(\cdot) \rangle$도 $t$에서 미분가능하고 그 도함수는 $\langle u'(t), w(t) \rangle + \langle u(t), w'(t) \rangle$이다. 특히 $v \in H$이면 $\langle v, u \rangle' = \langle v, u' \rangle$이고
     $$
     \frac{d}{dt}\lVert u(t) \rVert^2 = 2\langle u'(t), u(t) \rangle
     $$
     이다.
   - (ii) $u, w : J \to H$가 연속이고, 생성이 $H$에서 조밀한 $S \subseteq H$가 있어 모든 $v \in S$와 $t \in J$에서 실함수 $\langle v, u(\cdot) \rangle$의 $t$에서의 도함수가 $\langle v, w(t) \rangle$라 하자. 그러면 $u \in C^1(J; H)$이고 $u' = w$이다.
3. (부분합의 고른 수렴) $u \in C([0, T]; H)$이고 $M$이 $\{e_k : k \in I\}$의 생성의 폐포라 하자. 모든 양수 $\varepsilon$에 대하여 자연수 $N_0$이 있어, $N \ge N_0$과 모든 $t \in [0, T]$에서
   $$
   \sum_{k > N}\langle u(t), e_k \rangle^2 < \varepsilon
   $$
   이다. 곧 $\sum_{k \le N}\langle u(t), e_k \rangle e_k$는 $\operatorname{proj}_M u(t)$로 $[0, T]$에서 고르게 수렴한다.
4. (두 변수의 함수) $\Omega$가 $\mathbb{R}^n$의 유계 열린집합이고 $u : \overline{\Omega} \times [0, T] \to \mathbb{R}$가 연속이라 하자. $t$마다 $u(\cdot, t)$를 $\Omega$로 제한한 함수가 주는 $\mathbf{L}^2(\Omega)$의 원소를 $\mathbf{u}(t)$라 하자.
   - (i) $\mathbf{u} \in C([0, T]; \mathbf{L}^2(\Omega))$이다.
   - (ii) $0 \le s < t \le T$이고 $w(x) = \int_s^t u(x, r)\,dr$이면 $w : \overline{\Omega} \to \mathbb{R}$는 연속이고 $J_\Omega w = \int_s^t \mathbf{u}(r)\,dr$이다.
5. (계수로 연속함수 만들기) $k \in I$마다 $y_k : J \to \mathbb{R}$가 연속이고, 모든 $t \in J$에서 $\sum_{k \in I}y_k(t)^2 < \infty$이며, 모든 양수 $\varepsilon$에 대하여 자연수 $N$이 있어 모든 $t \in J$에서 $\sum_{k > N}y_k(t)^2 < \varepsilon$이라 하자. 그러면 $u(t) = \sum_{k \in I}y_k(t)e_k$로 정한 $u : J \to H$는 연속이다.
:::

:::english
The scalars are real, $H$ is a Hilbert space over $\mathbb{R}$ and $T > 0$. $J$ is an interval with more than one point, and intervals carry the usual distance. $\mathbf{L}^2(\Omega)$ and $J_\Omega f$ are as in the entry on the 𝐋² space of an open set, and integrals of continuous functions with values in $H$ are as in the entry on integrals of Banach-space-valued functions.

**The space of continuous functions.** Write $C([0, T]; H)$ for the set of all continuous functions $u : [0, T] \to H$, with the norm
$$
\lVert u \rVert_{C([0, T]; H)} = \sup_{0 \le t \le T}\lVert u(t) \rVert .
$$
This is the space $C([0, T], H)$ with the uniform norm.

**Derivatives.** A function $u : J \to H$ is **differentiable** at $t \in J$ if there is $w \in H$ such that $(s - t)^{-1}(u(s) - u(t))$ converges to $w$ as $s \in J$, $s \ne t$, tends to $t$. This $w$ is written $u'(t)$. At an end point of $J$ the approach is from one side only. $C^1(J; H)$ is the set of all $u$ that are differentiable at every point and for which $u' : J \to H$ is continuous. For $H = \mathbb{R}$ this is the usual derivative, and in this entry derivatives of real functions at end points are read in the same way.

The following hold. In (3) and (5), $I$ is $\mathbb{N}$ or $\{1, \dots, d\}$ for a natural number $d$, and $(e_k)_{k \in I}$ is a family of vectors of $H$ such that $\langle e_k, e_l \rangle$ is $1$ for $k = l$ and $0$ for $k \ne l$. A sum over $k > N$ is a sum over the $k \in I$ with $k > N$; if there are none it is $0$.

1. (Completeness) $C([0, T]; H)$ is a Banach space with this norm.
2. (Derivatives and inner products)
   - (i) If $u, w : J \to H$ are differentiable at $t$, then so is $\langle u(\cdot), w(\cdot) \rangle$, with derivative $\langle u'(t), w(t) \rangle + \langle u(t), w'(t) \rangle$. In particular $\langle v, u \rangle' = \langle v, u' \rangle$ for $v \in H$, and
     $$
     \frac{d}{dt}\lVert u(t) \rVert^2 = 2\langle u'(t), u(t) \rangle .
     $$
   - (ii) Let $u, w : J \to H$ be continuous, and let $S \subseteq H$ be a set whose span is dense in $H$ such that for all $v \in S$ and $t \in J$ the derivative at $t$ of the real function $\langle v, u(\cdot) \rangle$ is $\langle v, w(t) \rangle$. Then $u \in C^1(J; H)$ and $u' = w$.
3. (Uniform convergence of partial sums) Let $u \in C([0, T]; H)$ and let $M$ be the closure of the span of $\{e_k : k \in I\}$. For every $\varepsilon > 0$ there is a natural number $N_0$ such that
   $$
   \sum_{k > N}\langle u(t), e_k \rangle^2 < \varepsilon
   $$
   for all $N \ge N_0$ and all $t \in [0, T]$. That is, $\sum_{k \le N}\langle u(t), e_k \rangle e_k$ converges to $\operatorname{proj}_M u(t)$ uniformly on $[0, T]$.
4. (Functions of two variables) Let $\Omega$ be a bounded open subset of $\mathbb{R}^n$ and let $u : \overline{\Omega} \times [0, T] \to \mathbb{R}$ be continuous. For each $t$ let $\mathbf{u}(t)$ be the element of $\mathbf{L}^2(\Omega)$ given by the restriction of $u(\cdot, t)$ to $\Omega$.
   - (i) $\mathbf{u} \in C([0, T]; \mathbf{L}^2(\Omega))$.
   - (ii) If $0 \le s < t \le T$ and $w(x) = \int_s^t u(x, r)\,dr$, then $w : \overline{\Omega} \to \mathbb{R}$ is continuous and $J_\Omega w = \int_s^t \mathbf{u}(r)\,dr$.
5. (Continuous functions from coefficients) For each $k \in I$ let $y_k : J \to \mathbb{R}$ be continuous. Suppose that $\sum_{k \in I}y_k(t)^2 < \infty$ for all $t \in J$, and that for every $\varepsilon > 0$ there is a natural number $N$ with $\sum_{k > N}y_k(t)^2 < \varepsilon$ for all $t \in J$. Then the function $u : J \to H$ with $u(t) = \sum_{k \in I}y_k(t)e_k$ is continuous.
:::

## 직관

온도 $u(x, t)$는 위치와 시각의 함수이지만, 시각을 하나 정하면 위치의 함수 하나가 남습니다. 그 함수를 벡터 하나로 보면 온도는 시각이 흐를 때 힐베르트 공간 안에서 움직이는 점이 됩니다. 편미분방정식은 이 점의 속도를 정하는 상미분방정식처럼 읽힙니다.

무한차원에서는 점의 움직임을 좌표마다 따로 보아서는 부족합니다. 좌표 하나하나는 연속으로 움직여도 점은 뛸 수 있습니다. 아래의 첫 반례가 그렇습니다. (3)과 (5)는 무엇이 모자란지를 말해 줍니다. 먼 좌표들의 제곱합이 모든 시각에서 한꺼번에 작아야 하고, 그것이면 충분합니다.

(2)의 (ii)는 속도를 실제로 재는 방법입니다. 벡터의 차분몫이 노름으로 수렴하는지를 바로 확인하는 대신, 시험벡터와의 내적만 미분합니다. 속도의 후보 $w$가 연속이라는 것을 미리 알고 있으면 그것으로 충분합니다.

## 증명

:::idea
(1)은 값이 완비인 공간에 있는 연속함수의 공간이 완비라는 것이다. (2)의 (ii)는 $u(t) - u(s)$와 $w$의 적분이 충분히 많은 벡터와 같은 내적을 갖는다는 것으로 얻는다. (3)은 나머지의 제곱합이 시각의 연속함수이고 $N$이 커질 때 줄어든다는 것에 디니 정리를 쓴다. (4)는 콤팩트 집합 위의 연속함수가 고르게 연속이라는 것에서 나온다.
:::

:::hint
(3)에서 $\sum_{k > N}\langle u(t), e_k \rangle^2$을 유한 합과 $\lVert \operatorname{proj}_M u(t) \rVert^2$으로 쓰면 왜 $t$에 대하여 연속인가?
:::

:::hint
(4)의 (ii)에서는 오른쪽 적분을 리만 합으로 어림하고, 같은 리만 합을 $x$마다의 실수 적분과 견주어라.
:::

:::proof
**(1).** $H$는 바나흐 공간이고 $[0, T]$는 콤팩트이므로 [[space-of-bounded-functions-is-banach|유계 함수의 공간]]의 (4)이다.

**(2)의 (i).** $s \in J$, $s \ne t$이면
$$
\begin{aligned}
&\frac{\langle u(s), w(s) \rangle - \langle u(t), w(t) \rangle}{s - t} \\
&\quad = \Bigl\langle \frac{u(s) - u(t)}{s - t}, w(s) \Bigr\rangle \\
&\qquad + \Bigl\langle u(t), \frac{w(s) - w(t)}{s - t} \Bigr\rangle
\end{aligned}
$$
이다. $w$는 $t$에서 미분가능하므로 $\lVert w(s) - w(t) \rVert = |s - t|\,\lVert (s - t)^{-1}(w(s) - w(t)) \rVert$은 $0$으로 가고, [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 내적은 두 벡터가 수렴하면 수렴한다. 따라서 오른쪽은 $\langle u'(t), w(t) \rangle + \langle u(t), w'(t) \rangle$로 수렴한다. $w$가 값이 $v$인 상수함수일 때와 $w = u$일 때가 나머지 두 식이다.

**(2)의 (ii).** $s, t \in J$, $s < t$라 하자. $v \in S$이면 $\langle v, u(\cdot) \rangle$는 $[s, t]$에서 도함수가 연속함수 $\langle v, w(\cdot) \rangle$인 실함수이므로, [[integral-of-a-banach-valued-function|바나흐 공간값 함수의 적분]]의 (3)의 (ii)와 (2)의 (iii)에 의해
$$
\begin{aligned}
\langle v, u(t) - u(s) \rangle &= \int_s^t \langle v, w(r) \rangle\,dr \\
&= \Bigl\langle v, \int_s^t w(r)\,dr \Bigr\rangle
\end{aligned}
$$
이다. 곧 벡터 $z = u(t) - u(s) - \int_s^t w(r)\,dr$은 $S$의 모든 벡터와 직교하고, 따라서 $S$의 생성의 모든 벡터와 직교한다. 생성이 조밀하므로 $v_m \to z$인 생성의 벡터 $v_m$에서 $\lVert z \rVert^2 = \lim_m \langle v_m, z \rangle = 0$이다. 그러므로 $u(t) - u(s) = \int_s^t w(r)\,dr$이고, 같은 항목의 (3)의 (i)에 의해 $u$는 모든 점에서 미분가능하며 $u' = w$이다.

**(3).** $P = \operatorname{proj}_M$이라 하자. [[orthonormal-family|정규직교 집합과 순서 없는 합]]의 (5)에 의해 $Pu(t) = \sum_{k \in I}\langle u(t), e_k \rangle e_k$이고, 그 (4)의 (i)에 의해 $\lVert Pu(t) \rVert^2 = \sum_{k \in I}\langle u(t), e_k \rangle^2$이다. 자연수 $N$에 대하여
$$
\begin{aligned}
\rho_N(t) &= \sum_{k > N}\langle u(t), e_k \rangle^2 \\
&= \lVert Pu(t) \rVert^2 - \sum_{k \le N}\langle u(t), e_k \rangle^2
\end{aligned}
$$
로 두자. 직교사영은 노름을 늘리지 않으므로([[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]) $\lVert Pu(s) - Pu(t) \rVert \le \lVert u(s) - u(t) \rVert$이고, $\rho_N$은 $[0, T]$에서 연속이다. 모든 $t$에서 $0 \le \rho_{N+1}(t) \le \rho_N(t)$이고 수렴하는 합의 나머지이므로 $\rho_N(t) \to 0$이다. [[dini-theorem|디니 정리]]의 (3)에 의해 $\rho_N$은 $0$으로 고르게 수렴한다. 마지막 문장은 $\bigl\lVert Pu(t) - \sum_{k \le N}\langle u(t), e_k \rangle e_k \bigr\rVert^2 = \rho_N(t)$라는 것이다.

**(4).** $\Omega = \emptyset$이면 모든 것이 $0$이므로 $\Omega \ne \emptyset$이라 하자. $\overline{\Omega} \times [0, T]$는 $\mathbb{R}^{n+1}$의 닫힌 유계 집합이므로 [[heine-borel-in-rn|하이네–보렐 정리]]의 (3)에 의해 콤팩트이고, $u$는 유계이며 [[continuous-on-compact-is-uniformly-continuous|콤팩트 집합 위의 연속함수의 고른 연속]]의 (1)에 의해 고르게 연속이다. $\Omega$를 포함하는 닫힌 상자 $Q$를 하나 잡는다. $g : \Omega \to \mathbb{R}$가 연속이고 $|g| \le \beta$이면 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (4)의 (ii)와 (i)에 의해 $g \in \mathcal{R}^2(\Omega)$이고 $\lVert J_\Omega g \rVert \le \beta\operatorname{vol}(Q)^{1/2}$이다. 이것을 (가)라 하자. 특히 $\mathbf{u}(t)$가 정해진다.

$\varepsilon > 0$이라 하자. $\delta > 0$이 있어 $|s - t| < \delta$이면 모든 $x \in \overline{\Omega}$에서 $|u(x, s) - u(x, t)| \le \varepsilon$이다. (가)에 의해 $\lVert \mathbf{u}(s) - \mathbf{u}(t) \rVert \le \varepsilon\operatorname{vol}(Q)^{1/2}$이므로 (i)이 성립한다.

(ii). $|x - y| < \delta$이면 $|u(x, r) - u(y, r)| \le \varepsilon$이 모든 $r$에서 성립하도록 $\delta$를 잡으면 $|w(x) - w(y)| \le (t - s)\varepsilon$이므로 $w$는 연속이다. $P$가 점이 $r_0, \dots, r_m$이고 메시가 $\delta$보다 작은 $[s, t]$의 분할이고 $c_i \in [r_{i-1}, r_i]$이면, 앞 문단의 $\delta$에 대하여 모든 $x \in \overline{\Omega}$에서
$$
\begin{aligned}
&\Bigl|w(x) - \sum_{i=1}^{m}(r_i - r_{i-1})u(x, c_i)\Bigr| \\
&\quad \le \sum_{i=1}^{m}\int_{r_{i-1}}^{r_i}|u(x, r) - u(x, c_i)|\,dr \\
&\quad \le (t - s)\varepsilon
\end{aligned}
$$
이다. (가)에 의해 $J_\Omega w$와 $\sum_i (r_i - r_{i-1})\mathbf{u}(c_i)$의 거리는 $(t - s)\varepsilon\operatorname{vol}(Q)^{1/2}$ 이하이다. 메시가 $0$으로 갈 때 이 합은 $\int_s^t \mathbf{u}(r)\,dr$로 수렴하므로 $J_\Omega w = \int_s^t \mathbf{u}(r)\,dr$이다.

**(5).** 정규직교 집합과 순서 없는 합의 (4)의 (i)에 의해 $u(t)$가 정해진다. $\varepsilon > 0$이고 $N$이 가정의 수라 하자. $s, t \in J$이면
$$
\begin{aligned}
&\lVert u(s) - u(t) \rVert^2 \\
&\quad = \sum_{k \in I}(y_k(s) - y_k(t))^2 \\
&\quad \le \sum_{k \le N}(y_k(s) - y_k(t))^2 \\
&\qquad + 2\sum_{k > N}\bigl(y_k(s)^2 + y_k(t)^2\bigr) \\
&\quad \le \sum_{k \le N}(y_k(s) - y_k(t))^2 + 4\varepsilon
\end{aligned}
$$
이다. 앞의 유한 합은 $s \to t$일 때 $0$으로 가므로 $u$는 $t$에서 연속이다.
:::

## 예시와 반례

:::example[움직이는 지시함수]
$H = \mathbf{L}^2((0, 1))$이고 $u(t)$가 $(0, t)$의 지시함수를 $(0, 1)$로 제한한 함수가 주는 원소라 합시다($0 \le t \le 1$, $u(0) = 0$). $s < t$이면 $\lVert u(t) - u(s) \rVert^2 = t - s$이므로 $u \in C([0, 1]; H)$입니다. 그러나
$$
\Bigl\lVert \frac{u(t) - u(s)}{t - s} \Bigr\rVert = (t - s)^{-1/2}
$$
은 $s$가 $t$로 갈 때 한없이 커지므로 $u$는 어느 시각에서도 미분가능하지 않습니다. 한편 $g : [0, 1] \to \mathbb{R}$가 연속이고 $v$가 $g$가 주는 원소이면 $\langle v, u(t) \rangle = \int_0^t g$는 미분가능하고 도함수는 $g(t)$입니다. 이런 $v$만으로는 (2)의 (ii)를 쓸 수 없습니다. 도함수 $g(t)$를 $\langle v, w(t) \rangle$로 쓰는 $w(t) \in H$가 없기 때문입니다.
:::

:::example[유한차원]
$H = \mathbb{R}^d$이면 $C([0, T]; H)$의 원소는 연속인 곡선이고, 미분은 성분마다의 미분입니다. $I = \{1, \dots, d\}$인 정규직교 기저에서 (3)과 (5)의 꼬리는 $N \ge d$이면 $0$이므로 두 진술은 성분마다 연속인 것과 곡선이 연속인 것이 같다는 말로 줄어듭니다.
:::

:::counterexample[좌표마다 연속이지만 연속이 아닌 함수]
$H$에 수열 $(e_k)_{k \in \mathbb{N}}$이 정규직교라 합시다. $u(0) = 0$으로 두고, $k \in \mathbb{N}$마다 $u(1/k) = e_k$로 두고, $[\frac{1}{k+1}, \frac{1}{k}]$에서는 $e_{k+1}$과 $e_k$를 잇는 선분을 일정한 빠르기로 지나게 합니다. $v \in H$이면 $\langle v, e_k \rangle \to 0$이므로 $\langle v, u(\cdot) \rangle$는 $0$에서도 연속입니다. 그러나 선분 위의 벡터 $(1 - r)e_{k+1} + re_k$의 노름의 제곱은 $(1 - r)^2 + r^2 \ge \frac{1}{2}$이므로 $u$는 $0$에서 연속이 아닙니다. 모든 시험벡터와의 내적이 연속이라는 것만으로는 (5)의 결론이 나오지 않습니다. 실제로 $\sup_t \sum_{k > N}\langle u(t), e_k \rangle^2 = 1$이 모든 $N$에서 성립해, (5)의 꼬리 조건이 깨집니다.
:::

## 확인 질문

:::check[노름이 변하지 않는 움직임]
$u \in C^1([0, T]; H)$이고 $\lVert u(t) \rVert$가 $t$에 상관없이 같으면 속도 $u'(t)$와 위치 $u(t)$는 어떤 관계입니까?

---

직교합니다. (2)의 (i)에서 $0 = \frac{d}{dt}\lVert u(t) \rVert^2 = 2\langle u'(t), u(t) \rangle$입니다.
:::

:::check[공간이 유계가 아닐 때]
(4)에서 $\Omega$가 유계라는 가정은 증명의 어디에 쓰였습니까?

---

두 군데입니다. $\overline{\Omega} \times [0, T]$가 콤팩트라는 것과, $|g| \le \beta$에서 $\lVert J_\Omega g \rVert \le \beta\operatorname{vol}(Q)^{1/2}$을 얻는 것입니다. $\Omega = \mathbb{R}$이고 $u = 1$이면 $u(\cdot, t)$는 제곱적분가능하지도 않습니다.
:::
