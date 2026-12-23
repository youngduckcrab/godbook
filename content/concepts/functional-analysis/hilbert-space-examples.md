---
title: 가장 가까운 점과 나타내는 벡터의 예
title_en: "Examples on Closest Points and Representing Vectors"
aliases: [힐베르트 공간의 예와 반례, 완비가 아닌 내적공간의 예, 거리를 주는 점이 없는 닫힌 볼록집합, examples of Hilbert spaces, failure of the projection theorem]
kind: proposition
field: functional-analysis
msc: ["46C05", "46B20", "41A50"]
level: undergrad
summary: 힐베르트 공간의 정리에서 가정을 하나씩 뺀 예를 다룬다. 완비가 아닌 내적공간에서 직교분해와 리스 표현이 깨지는 예, 바나흐 공간에서 가장 가까운 점이 없거나 여럿인 예, 볼록이 아니거나 닫혀 있지 않은 집합의 예를 계산으로 확인한다.
requires: [normed-space, hilbert-space, closest-point-in-a-hilbert-space, orthogonal-decomposition-of-a-hilbert-space, riesz-representation-in-hilbert-space, completion-of-an-inner-product-space, bounded-linear-operator, space-of-bounded-operators, space-of-bounded-functions-is-banach, norms-on-finite-dimensional-spaces, banach-space, lp-space-on-a-set, completeness-of-lp-spaces, finitely-supported-and-null-functions, absolutely-summable-scalar-function, distance-to-a-set, convex-set, closed-set, orthogonal-complement, complex-orthogonal-complement, orthogonal-projection, complex-orthogonal-projection, linearity-of-the-integral, additivity-of-the-integral, properties-of-integral-of-complex-valued-function, closure-in-a-metric-space, cantor-complete-metric-space, p-series]
proof: full
sources:
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "2절 Hilbert Spaces, 2.0.4 Theorem, 2.0.5 Corollary, 2.0.6 Theorem (pp.5–6); 6절, 6.0.6 Example (p.23); 7절 Bounded Operators, 7.0.4 (p.31)"
    checked: original
    note: "이 항목이 가정을 하나씩 빼어 보는 세 정리, 곧 가장 가까운 벡터의 정리, 직교분해, 리스 표현 정리의 진술이다. 6.0.6 은 코시 완비이지만 출처의 뜻의 힐베르트 공간이 아닌 내적공간 H₀ 를 만들고, 7.0.4 는 거기에서 이 세 정리의 결론이 모두 성립하지 않는다고 적는다. 이 항목의 예와 공간은 다르고, 가정이 빠지면 무엇이 깨지는지를 보는 것은 같다."
  - ref: arcozzi-functional-analysis
    loc: "2.1.1 Definition and basic properties, Exercise 2.4 (p.41); 2.1.3 Projections onto subspaces, Proposition 2.2 (iii) (p.42)"
    checked: original
    note: "Exercise 2.4 는 두 점 위의 ℓ^∞ 의 노름이 내적에서 오지 않는다는 문제로, (3)의 평면과 같은 노름공간을 다룬다. Proposition 2.2 (iii)은 부분공간 M 에서 (M^⊥)^⊥ 이 M 의 폐포라는 것이고, (5)는 그것을 ℓ² 의 조밀한 부분공간에서 본 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$와 노름공간은 [[normed-space|노름공간]], 힐베르트 공간은 [[hilbert-space|힐베르트 공간]], $\ell^2(\mathbb{N})$과 $e_n$은 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]], $\mathrm{c}_{00}(\mathbb{N})$은 [[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]]의 것이다. $\operatorname{dist}$는 [[distance-to-a-set|점과 집합 사이의 거리]]의 것이고, 직교 여공간과 직교사영은 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]에서처럼 쓴다. 집합 $K$에서 $x$에 **가장 가까운 점**은 $w \in K$이고 모든 $y \in K$에서 $\lVert x - w \rVert_X \le \lVert x - y \rVert_X$인 점을 뜻한다.

1. (완비가 아닌 내적공간) $V = \mathrm{c}_{00}(\mathbb{N})$에 $\ell^2(\mathbb{N})$의 내적을 제한해 주고, $\varphi(x) = \sum_{n=1}^{\infty} \frac{1}{n}\, x(n)$으로 $\varphi : V \to \mathbb{K}$를 정하며 $M = \operatorname{Ker} \varphi$라 하자.
   - (i) $\varphi \in \mathscr{L}(V, \mathbb{K})$이지만, 모든 $x \in V$에서 $\varphi(x) = \langle x, u \rangle$인 $u \in V$는 없다.
   - (ii) $M$은 $V$의 닫힌 부분공간이고 $M \ne V$이지만 $V$에서 잡은 직교 여공간 $M^\perp$는 $\{0_V\}$이다. 따라서 $M + M^\perp \ne V$이고 $(M^\perp)^\perp \ne M$이다.
   - (iii) $x \in V$이고 $x \notin M$이면 $M$에는 $x$에 가장 가까운 점이 없다.
2. (가장 가까운 점이 없는 바나흐 공간) $C([0, 1], \mathbb{K})$에 고른 노름을 주고
   $$
   \begin{aligned}
   K = \Bigl\{f : {}&\int_0^{1/2} f(t)\, dt \\
   &- \int_{1/2}^{1} f(t)\, dt = 1\Bigr\}
   \end{aligned}
   $$
   이라 하자. $K$는 공집합이 아닌 닫힌 볼록집합이고 영함수까지의 거리는 $1$이지만, $K$에는 영함수에 가장 가까운 점이 없다.
3. (가장 가까운 점이 여럿인 바나흐 공간) $\mathbb{R}^2$에 노름 $\lVert x \rVert_\infty = \max\{|x_1|, |x_2|\}$를 주고 $K = \{(s, 1) : s \in \mathbb{R}\}$라 하자. $K$는 닫힌 볼록집합이고, 원점에 가장 가까운 점은 정확히 $-1 \le s \le 1$인 $(s, 1)$ 전체이다.
4. (볼록이 아닌 닫힌집합) $\ell^2(\mathbb{N})$에서 $S = \left\{\left(1 + \frac{1}{n}\right) e_n : n \in \mathbb{N}\right\}$은 공집합이 아닌 닫힌집합이고 볼록이 아니다. 영벡터까지의 거리는 $1$이지만 영벡터에 가장 가까운 점은 없다.
5. (닫혀 있지 않은 부분공간) $\ell^2(\mathbb{N})$에서 잡은 $\mathrm{c}_{00}(\mathbb{N})$의 직교 여공간은 $\{0\}$이고, 두 번 취한 직교 여공간은 $\ell^2(\mathbb{N})$이다. $x \in \ell^2(\mathbb{N})$이 $\mathrm{c}_{00}(\mathbb{N})$에 들지 않으면 $\mathrm{c}_{00}(\mathbb{N})$에는 $x$에 가장 가까운 점이 없다.
:::

:::english
The convention on scalars $\mathbb{K}$ and normed spaces are as in the entry on normed spaces, Hilbert spaces are as in the entry on Hilbert spaces, $\ell^2(\mathbb{N})$ and $e_n$ are as in the entry on the space $\ell^p$ on a set, and $\mathrm{c}_{00}(\mathbb{N})$ is as in the entry on finitely supported functions and null functions. $\operatorname{dist}$ is as in the entry on the distance from a point to a set, and orthogonal complements and orthogonal projections are used as in the entry on the orthogonal decomposition of a Hilbert space. A **closest point** to $x$ in a set $K$ means a point $w \in K$ with $\lVert x - w \rVert_X \le \lVert x - y \rVert_X$ for all $y \in K$.

1. (An inner product space that is not complete) Give $V = \mathrm{c}_{00}(\mathbb{N})$ the restriction of the inner product of $\ell^2(\mathbb{N})$, define $\varphi : V \to \mathbb{K}$ by $\varphi(x) = \sum_{n=1}^{\infty} \frac{1}{n}\, x(n)$, and let $M = \operatorname{Ker} \varphi$.
   - (i) $\varphi \in \mathscr{L}(V, \mathbb{K})$, but there is no $u \in V$ with $\varphi(x) = \langle x, u \rangle$ for all $x \in V$.
   - (ii) $M$ is a closed subspace of $V$ and $M \ne V$, but the orthogonal complement $M^\perp$ taken in $V$ is $\{0_V\}$. Hence $M + M^\perp \ne V$ and $(M^\perp)^\perp \ne M$.
   - (iii) If $x \in V$ and $x \notin M$, then $M$ has no closest point to $x$.
2. (A Banach space without closest points) Give $C([0, 1], \mathbb{K})$ the uniform norm and let
   $$
   \begin{aligned}
   K = \Bigl\{f : {}&\int_0^{1/2} f(t)\, dt \\
   &- \int_{1/2}^{1} f(t)\, dt = 1\Bigr\}.
   \end{aligned}
   $$
   Then $K$ is a nonempty closed convex set whose distance from the zero function is $1$, but $K$ has no closest point to the zero function.
3. (A Banach space with many closest points) Give $\mathbb{R}^2$ the norm $\lVert x \rVert_\infty = \max\{|x_1|, |x_2|\}$ and let $K = \{(s, 1) : s \in \mathbb{R}\}$. Then $K$ is a closed convex set, and the closest points to the origin are exactly the points $(s, 1)$ with $-1 \le s \le 1$.
4. (A closed set that is not convex) In $\ell^2(\mathbb{N})$ the set $S = \left\{\left(1 + \frac{1}{n}\right) e_n : n \in \mathbb{N}\right\}$ is nonempty, closed, and not convex. Its distance from the zero vector is $1$, but it has no closest point to the zero vector.
5. (A subspace that is not closed) The orthogonal complement of $\mathrm{c}_{00}(\mathbb{N})$ taken in $\ell^2(\mathbb{N})$ is $\{0\}$, and its double orthogonal complement is $\ell^2(\mathbb{N})$. If $x \in \ell^2(\mathbb{N})$ is not in $\mathrm{c}_{00}(\mathbb{N})$, then $\mathrm{c}_{00}(\mathbb{N})$ has no closest point to $x$.
:::

## 직관

가장 가까운 점이 하나 있다는 정리는 힐베르트 공간, 닫힌집합, 볼록이라는 가정을 함께 썼고, 직교분해와 리스 표현은 그 정리에서 나왔습니다. 여기서는 가정을 하나씩 빼면 무엇이 무너지는지 봅니다.

(1)은 내적은 있지만 구멍이 있는 공간입니다. $\varphi$를 나타내야 할 벡터는 $\left(1, \frac{1}{2}, \frac{1}{3}, \dots\right)$인데, 이 벡터는 $0$이 아닌 좌표가 끝없이 이어져 $V$ 밖에 있습니다. 나타내는 벡터가 빠져 있으니 핵에 수직인 방향도 $V$ 안에는 없습니다.

(2)와 (3)은 구멍은 없지만 노름이 내적에서 오지 않은 공간입니다. (3)의 단위공은 정사각형이라, 원점에서 공을 부풀리면 직선 $K$에 변 전체가 한꺼번에 닿습니다. (2)에서는 최소의 값을 내려면 함수가 $\frac{1}{2}$에서 $1$에서 $-1$로 뛰어야 하는데, 연속함수는 뛸 수 없습니다.

## 증명

:::idea
(1)은 $n e_n - m e_m$이 핵에 든다는 것으로 직교 여공간을 구한다. (2)는 적분의 차를 고른 노름으로 어림하고, 등호가 성립하려면 앞쪽 절반에서 $1$, 뒤쪽 절반에서 $-1$이어야 한다는 것을 본다. (4)는 $S$의 서로 다른 두 점이 멀리 떨어져 있다는 것을 쓴다.
:::

:::hint
$z \in V$가 모든 $n e_n - m e_m$과 직교하면 $n\, z(n)$은 $n$과 무관하다.
:::

:::hint
(2)에서 $\frac{1}{2}$ 근처의 짧은 구간에서만 $1$에서 $-1$로 곧게 내려가는 연속함수를 알맞은 수로 나누어 보라.
:::

:::hint
(5)와 (1)의 (iii)에서 가장 가까운 점이 있다면 그것은 직교사영이다.
:::

:::proof
**(1).** (i) $a(n) = \frac{1}{n}$으로 두면 [[p-series|p-급수]]의 (1)에 의해 $\sum_{n=1}^{\infty} \frac{1}{n^2}$이 수렴하므로 $a \in \ell^2(\mathbb{N})$이다. $x \in V$이면 $\varphi(x) = \langle x, a \rangle$이고 코시–슈바르츠 부등식에 의해 $|\varphi(x)| \le \lVert a \rVert\, \lVert x \rVert$이다. 따라서 $\varphi$는 유계 범함수이다. $u \in V$가 $\varphi$를 나타내면 $\frac{1}{n} = \varphi(e_n) = \langle e_n, u \rangle = \overline{u(n)}$이므로 모든 $n$에서 $u(n) = \frac{1}{n} \ne 0$이다. 이것은 $u \in \mathrm{c}_{00}(\mathbb{N})$이라는 것과 어긋난다.

(ii) $M$은 유계 작용소의 핵이므로 닫힌 부분공간이고([[bounded-linear-operator|유계 작용소와 작용소 노름]]의 (5)), $\varphi(e_1) = 1$이므로 $M \ne V$이다. $z \in V$가 $M$과 직교한다고 하자. $m$, $n$이 자연수이면 $\varphi(n e_n - m e_m) = 1 - 1 = 0$이므로 $n e_n - m e_m \in M$이고
$$
\begin{aligned}
0 &= \langle z, n e_n - m e_m \rangle \\
&= n\, z(n) - m\, z(m)
\end{aligned}
$$
이다. 따라서 $n\, z(n)$은 $n$과 무관한 수이다. $z$는 유한 개의 점 밖에서 $0$이므로 이 수는 $0$이고 $z = 0_V$이다. 그러므로 $M^\perp = \{0_V\}$이고 $M + M^\perp = M \ne V$, $(M^\perp)^\perp = V \ne M$이다.

(iii) $w \in M$이 $x$에 가장 가까우면 $w$는 $x$의 $M$으로의 직교사영이다([[orthogonal-projection|직교사영]]의 (2), [[complex-orthogonal-projection|복소 내적공간의 직교사영]]의 (2)). 그러면 $x - w \in M^\perp = \{0_V\}$이므로 $x = w \in M$이 되어 가정과 어긋난다.

**(2).** $\psi(f) = \int_0^{1/2} f(t)\, dt - \int_{1/2}^{1} f(t)\, dt$라 하자. $\psi$는 선형이고
$$
\begin{aligned}
|\psi(f)| &\le \int_0^{1/2} |f(t)|\, dt \\
&\qquad + \int_{1/2}^{1} |f(t)|\, dt \\
&\le \lVert f \rVert_\infty
\end{aligned}
$$
이므로 유계 범함수이다. $K$는 $\psi$의 값이 $1$인 점 전체이므로 닫힌집합이고 볼록이다. $f \in K$이면 $1 = |\psi(f)| \le \lVert f \rVert_\infty$이다.

$0 < \delta < \frac{1}{2}$라 하고 $g_\delta$를 $\left[0, \frac{1}{2} - \delta\right]$에서 $1$, $\left[\frac{1}{2} + \delta, 1\right]$에서 $-1$, 그 사이에서 일차함수인 연속함수라 하자. 곧 사이에서 $g_\delta(t) = \delta^{-1}\left(\frac{1}{2} - t\right)$이다. $\lVert g_\delta \rVert_\infty = 1$이고 $\int_{1/2 - \delta}^{1/2} g_\delta(t)\, dt = \frac{\delta}{2}$이며 오른쪽 절반의 적분은 왼쪽 절반의 적분의 부호를 바꾼 것이므로
$$
\begin{aligned}
\psi(g_\delta) &= 2\Bigl(\bigl(\tfrac{1}{2} - \delta\bigr) + \tfrac{\delta}{2}\Bigr) \\
&= 1 - \delta
\end{aligned}
$$
이다. 따라서 $(1 - \delta)^{-1} g_\delta \in K$이고 그 노름은 $(1 - \delta)^{-1}$이다. $\delta$를 작게 잡으면 이 값은 $1$에 얼마든지 가까우므로 $K$는 공집합이 아니고 영함수까지의 거리는 $1$이다.

$f \in K$이고 $\lVert f \rVert_\infty = 1$이라 하자. $h(t) = \operatorname{Re} f(t)$로 두면 $-1 \le h \le 1$이고 $1 = \operatorname{Re} \psi(f) = \psi(h)$이므로
$$
\begin{aligned}
&\int_0^{1/2} \bigl(1 - h(t)\bigr)\, dt \\
&\qquad + \int_{1/2}^{1} \bigl(1 + h(t)\bigr)\, dt \\
&\quad = 1 - \psi(h) = 0
\end{aligned}
$$
이다. 두 적분은 $0$ 이상인 연속함수의 적분이므로 모두 $0$이고, $\left[0, \frac{1}{2}\right]$에서 $h = 1$, $\left[\frac{1}{2}, 1\right]$에서 $h = -1$이다. $\frac{1}{2}$에서 두 값이 어긋난다. 그러므로 $K$에 노름이 $1$인 원소는 없고, 거리 $1$을 주는 점이 없다.

**(3).** 유한차원 공간의 모든 노름은 동치이므로 $K$는 $\lVert \cdot \rVert_\infty$로도 닫힌집합이고([[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (2)), 볼록인 것은 분명하다. $\lVert (s, 1) \rVert_\infty = \max\{|s|, 1\} \ge 1$이고 등호는 정확히 $|s| \le 1$일 때 성립한다.

**(4).** $s_n = \left(1 + \frac{1}{n}\right) e_n$이라 하자. $m \ne n$이면 피타고라스 정리에 의해
$$
\begin{aligned}
&\lVert s_m - s_n \rVert^2 \\
&\quad = \bigl(1 + \tfrac{1}{m}\bigr)^2 + \bigl(1 + \tfrac{1}{n}\bigr)^2 > 2
\end{aligned}
$$
이다. $p$가 $S$의 폐포에 든다고 하자. $\lVert p - s \rVert < \frac{1}{2}$인 $s \in S$가 있고, $S$의 다른 점은 $s$와의 거리가 $1$보다 크므로 $p$와의 거리가 $\frac{1}{2}$보다 크다. $p \ne s$이면 $p$와의 거리가 $\lVert p - s \rVert$보다 작은 $S$의 점이 없어 $p$가 폐포에 든다는 것과 어긋난다. 따라서 $p = s \in S$이고 $S$는 닫힌집합이다. $s_1$과 $s_2$의 중점은 $0$이 아닌 좌표가 둘이므로 $S$에 들지 않는다. 그래서 $S$는 볼록이 아니다. $\lVert s_n \rVert = 1 + \frac{1}{n}$이므로 영벡터까지의 거리는 $1$이고, 이 값을 주는 점은 없다.

**(5).** $\mathrm{c}_{00}(\mathbb{N})$은 유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수의 (4)에 의해 $\ell^2(\mathbb{N})$에서 조밀한 부분공간이다. 힐베르트 공간의 직교분해의 (5)에 의해 그 직교 여공간은 $\{0\}$이고, $\{0\}$의 직교 여공간은 $\ell^2(\mathbb{N})$이다. $w \in \mathrm{c}_{00}(\mathbb{N})$이 $x$에 가장 가까우면 (1)의 (iii)에서처럼 $x - w$는 직교 여공간에 들어 $x = w$이고, $x \notin \mathrm{c}_{00}(\mathbb{N})$이라는 것과 어긋난다.
:::

## 예시와 반례

:::example[빠진 벡터를 메운 뒤의 직교분해]
(1)의 $V$를 완비화하면 $\ell^2(\mathbb{N})$이 됩니다([[completion-of-an-inner-product-space|내적공간의 완비화]]의 (5)). $\varphi$는 $\ell^2(\mathbb{N})$ 위의 유계 범함수로 연장되고, 그 값은 $\langle x, a \rangle$입니다. 이제 나타내는 벡터 $a$가 공간 안에 있습니다. $e_1$에서 $\{a\}^\perp$로의 직교사영은
$$
e_1 - \frac{1}{\lVert a \rVert^2}\, a
$$
이고, 거리는 $1 / \lVert a \rVert$입니다. 이 직교사영은 $0$이 아닌 좌표가 무한히 많아 $V$에 들지 않습니다. $V$ 안에서 가장 가까운 점을 찾지 못한 까닭이 여기서 보입니다.
:::

:::counterexample[(3)의 노름을 표준내적의 노름으로 바꾸면]
$\mathbb{R}^2$에 표준내적의 노름을 주면 같은 $K = \{(s, 1) : s \in \mathbb{R}\}$에서 원점에 가장 가까운 점은 $(0, 1)$ 하나입니다. $\sqrt{s^2 + 1}$은 $s = 0$에서만 $1$이기 때문입니다. 벡터공간과 집합이 같아도 노름에 따라 답이 달라집니다. 가장 가까운 점이 하나라는 정리를 노름공간 전체로 넓힐 수는 없습니다.
:::

## 확인 질문

:::check[(1)의 $V$에서 $e_1$과 $M$ 사이의 거리는 얼마인가?]
$1 / \lVert a \rVert$입니다. $\ell^2(\mathbb{N})$에서 $e_1$과 $\{a\}^\perp$ 사이의 거리가 $1 / \lVert a \rVert$이고 $M \subseteq \{a\}^\perp$이므로 거리는 이 값 이상입니다. 거꾸로 $a$를 처음 $N$개의 좌표에서 자른 벡터를 $a_N$이라 하면 $\varphi(a_N) = \lVert a_N \rVert^2$이므로 $e_1 - \lVert a_N \rVert^{-2} a_N$은 $M$에 들고, $e_1$과의 거리는 $1 / \lVert a_N \rVert$입니다. $N$을 키우면 이 값은 $1 / \lVert a \rVert$에 얼마든지 가까워집니다.
:::

:::check[(2)의 유계 범함수 $\psi$의 작용소 노름은 얼마이고, $\lVert f \rVert_\infty \le 1$인 $f$ 가운데 $|\psi(f)|$가 그 값인 것이 있는가?]
노름은 $1$입니다. $\psi(g_\delta) = 1 - \delta$이고 $|\psi(f)| \le \lVert f \rVert_\infty$이기 때문입니다. 그 값을 주는 $f$는 없습니다. 있다면 절댓값이 $1$인 스칼라를 곱하여 $\psi(f) = 1$, $\lVert f \rVert_\infty = 1$로 만들 수 있고, 이것은 $K$의 노름이 $1$인 원소입니다. 힐베르트 공간에서는 나타내는 벡터를 정규화한 것이 늘 그 값을 줍니다.
:::
