---
title: 구면 𝕊ⁿ (n ≥ 2) 은 단일연결이다
title_en: Spheres of Dimension at Least Two Are Simply Connected
aliases: [구면의 기본군, 구면의 단일연결성, fundamental group of the n-sphere, simply connected sphere]
kind: theorem
field: algebraic-topology
msc: ["55Q40", "55P15"]
level: undergrad
summary: n 이 2 이상이면 n차원 단위구면은 경로연결이고 그 위의 닫힌 연속 경로는 모두 한 점으로 줄어든다. 닫힌 연속 경로가 구면 전체를 덮을 수도 있으므로, 먼저 꺾은선을 구면에 옮긴 경로로 바꾸어 지나지 않는 점을 하나 만든다.
requires: [real-function-space, standard-basis, standard-inner-product, inner-product-space, norm-in-inner-product-space, triangle-inequality-for-norm, subspace, linear-combination-and-span, dimension, dimension-of-subspace, linear-independence, orthogonal-complement, power-of-a-real-number, polynomial-function, product-of-polynomial-functions, coefficients-of-polynomial-function, roots-of-polynomial-function, archimedean-property, interval, euclidean-metric-on-rn, continuity-of-maps-into-rn, metric-space-examples, metric-subspace-topology, subspace-topology, subspace-and-continuity, continuous-map, composition-of-continuous-maps, closed-set, product-topology, maps-into-a-product, pasting-lemma, compact-space, closed-interval-is-compact, uniformly-continuous-map, continuous-on-compact-is-uniformly-continuous, continuous-path, path-connected-space, homotopy-of-maps, path-homotopy, homotopy-is-an-equivalence-relation, fundamental-group, simply-connected-space, deformation-retraction, homeomorphism, unit-circle-parametrization, plane-and-complex-plane, circle-from-interval, cosine-and-sine, definition-of-pi, fundamental-group-of-circle, unit-sphere-in-rn]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "Theorem 3.2, pp.8–9"
    checked: original
    note: "출처는 n > 1 이면 Sⁿ 이 단일연결이라고 진술한다. 증명은 Sⁿ 의 모든 점을 지나는 연속 경로가 있는 것이 어려운 점이라고 적은 뒤, N 에서의 닫힌 연속 경로가 S 를 피하는 것과 호모토픽이라는 단계를 'Problem and Solution' 으로 넘기고, Sⁿ − {S} 가 ℝⁿ 과 위상동형이라는 것으로 맺는다. 이 항목은 넘긴 단계를 (3)과 꺾은선으로 증명하고, 위상동형 대신 (2)의 변형 수축을 쓴다."
  - ref: fuglede-basic-topology
    loc: "Covering spaces and fundamental groups of spheres, content/homotopy.tex:288–312; 연습문제, content/exercises.tex:86, 151"
    checked: original
    note: "출처는 n ≥ 2 이면 Sⁿ 이 단일연결이라고 진술하고, 닫힌 연속 경로의 상에 들지 않는 점이 있는 경우를 먼저 다룬다. 전체를 덮는 경우에는 점 p 의 근방 U 로 들어가는 시각들의 열린구간 가운데 유한 개를 콤팩트성으로 골라, 구간마다 p 를 지나지 않는 연속 경로로 바꾼다. 이 항목은 연속 경로 전체를 한꺼번에 꺾은선으로 바꾸고, 피할 점은 그 뒤에 (3)으로 찾는다. 정리 다음의 따름정리는 Sⁿ 과 m차원 원환면 Tᵐ 이 위상동형인 것이 정확히 n = m = 1 일 때라는 것이다. 확인 질문 '𝕊²는 𝕊¹과 위상동형인가?' 는 그 m = 1, n = 2 인 경우이다. 연습문제는 n > 0 이면 Sⁿ 이 경로연결임을 보이라고 한다. (1)이다. 또 다른 연습문제(151줄)는 n ≥ 2 에서 ℝⁿ − {0} 이 S^{n−1} × (0, ∞) 와 위상동형임을 보이고 ℝⁿ − {0} 이 단일연결인지 묻는다. 확인 질문 'n ≥ 2일 때 ℝⁿ⁺¹ − {0}은 단일연결인가?' 와 겹친다. 같은 정리의 앞부분은 원의 기본군이 ℤ 와 동형이라는 것이고, 반례 '원 𝕊¹' 이 쓰는 사실이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "Theorem 9.2.7, p.193"
    checked: original
    note: "출처는 Sⁿ 이 단일연결인 것이 정확히 n > 1 일 때라고 진술한다. 증명은 n > 1 이면 f(I) 가 Sⁿ 의 진부분공간이라고 적고 넘어간다. 이 항목은 그 단계를 쓰지 않는다. n = 1 인 경우는 반례 '원 𝕊¹' 에 있다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n \ge 0$은 정수이다. 단위구면 $\mathbb{S}^n \subseteq \mathbb{R}^{n+1}$과 $x \in \mathbb{R}^{n+1} - \{0\}$에서의 값이 $\rho(x) = \lVert x \rVert^{-1}x$인 함수 $\rho : \mathbb{R}^{n+1} - \{0\} \to \mathbb{S}^n$, 그리고 이 공간들의 위상은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 것이다. [[subspace|부분공간]]과 [[dimension-of-subspace|부분공간의 차원]]은 벡터공간의 것이다. 경로연결 공간은 [[path-connected-space|경로연결 공간]], 단일연결 공간은 [[simply-connected-space|단일연결 공간]], 변형 수축은 [[deformation-retraction|변형 수축]]의 것이다.

1. (경로연결) $n \ge 1$이면 $\mathbb{S}^n$은 경로연결 공간이다.
2. (한 점을 뺀 구면) $y \in \mathbb{S}^n$이면
   $$
   \begin{aligned}
   &F(z, t) = \rho\bigl((1 - t)z - ty\bigr) \\
   &\quad (z \in \mathbb{S}^n - \{y\},\ t \in [0, 1])
   \end{aligned}
   $$
   로 정한 $F$는 $\mathbb{S}^n - \{y\}$에서 $\{-y\}$로의 변형 수축이다. 따라서 $\mathbb{S}^n - \{y\}$는 단일연결 공간이다.
3. (유한 개의 진부분공간) $N \ge 0$이 정수이고 $W_1, \dots, W_N$이 $\mathbb{R}^{n+1}$의 부분공간의 열이며, 모든 $i \in \{1, \dots, N\}$에서 $W_i \ne \mathbb{R}^{n+1}$이라 하자. 그러면 어느 $W_i$에도 들지 않는 $h \in \mathbb{R}^{n+1}$이 있다.
4. (단일연결) $n \ge 2$이면 $\mathbb{S}^n$은 단일연결 공간이다.
:::

:::english
Let $n \ge 0$ be an integer; the unit sphere $\mathbb{S}^n \subseteq \mathbb{R}^{n+1}$ and the map $\rho(x) = \lVert x \rVert^{-1}x$ on $\mathbb{R}^{n+1} - \{0\}$ are those of the entry on the unit sphere. (1) If $n \ge 1$, then $\mathbb{S}^n$ is path-connected. (2) If $y \in \mathbb{S}^n$, then $F(z, t) = \rho((1 - t)z - ty)$ for $z \in \mathbb{S}^n - \{y\}$ and $t \in [0, 1]$ defines a deformation retraction of $\mathbb{S}^n - \{y\}$ onto $\{-y\}$; hence $\mathbb{S}^n - \{y\}$ is simply connected. (3) Let $N \ge 0$ be an integer and let $W_1, \dots, W_N$ be a sequence of subspaces of $\mathbb{R}^{n+1}$ with $W_i \ne \mathbb{R}^{n+1}$ for every $i$. Then some $h \in \mathbb{R}^{n+1}$ lies in none of the $W_i$. (4) If $n \ge 2$, then $\mathbb{S}^n$ is simply connected.
:::

## 직관

공의 겉면에 고무줄을 한 바퀴 둘러 놓았다고 합시다. 고무줄이 지나지 않는 점이 하나 있으면, 그 점에 구멍을 내고 겉면을 반대쪽 점으로 오므리면서 고무줄도 함께 끌고 갈 수 있습니다. 이것이 (2)입니다.

문제는 고무줄이 지나지 않는 점이 있느냐입니다. 연속 경로는 가느다란 선처럼 보이지만, 연속이라는 조건만으로는 구면의 모든 점을 지나는 것을 막지 못합니다. 그래서 먼저 고무줄을 다듬습니다. 시각 $[0, 1]$을 잘게 등분하고, 나눈 시각의 점들을 $\mathbb{R}^{n+1}$ 안에서 선분으로 이은 다음 $\rho$로 구면에 옮깁니다. 잘게 나누면 다듬은 경로는 처음 경로와 늘 가까이 있으므로 하나를 다른 하나로 밀어 옮길 수 있습니다.

다듬은 경로는 조각마다 원점과 두 점이 정하는 평면 안에 있습니다. $n \ge 2$이면 $\mathbb{R}^{n+1}$의 차원이 $3$ 이상이라 평면 유한 장으로는 공간을 다 덮지 못합니다. 이것이 (3)이고, 덮이지 않은 방향에 있는 구면의 점이 바로 피한 점입니다. 원 $\mathbb{S}^1$에서는 평면 한 장이 이미 공간 전체라서 이 방법이 통하지 않습니다.

## 증명

:::idea
(1)과 (2)는 선분을 $\rho$로 옮기는 [[unit-sphere-in-rn|단위구면]]의 (3)에서 나온다. (3)은 $h(s) = (1, s, \dots, s^n)$이라는 벡터들을 시험한다. 부분공간 하나에 드는 $s$는 어떤 다항함수의 근이라 많지 않다. (4)는 닫힌 연속 경로를 꺾은선을 옮긴 것으로 바꾸고, (3)으로 그것이 지나지 않는 점을 찾아 (2)를 쓴다.
:::

:::hint
(3)에서 $W_i$에 직교하는 영벡터가 아닌 벡터 $a$가 있다. $\langle h(s), a \rangle$를 $s$의 식으로 적는다.
:::

:::hint
(4)에서 시각을 $N$등분해, 이웃한 두 시각 사이에서 $\gamma$가 $1$보다 적게 움직이게 한다.
:::

:::hint
꺾은선의 $j$번째 조각은 $\gamma(\tfrac{j-1}{N})$과 $\gamma(\tfrac{j}{N})$이 생성하는 부분공간 안에 있다.
:::

:::proof
**(1)** $x, z \in \mathbb{S}^n$이고 $z \ne -x$이면 $x$에서 $z$로 가는 $\mathbb{S}^n$의 연속 경로가 있음을 먼저 보인다. 정의역이 $[0, 1]$이고 모든 값이 각각 $x$, $z$인 두 상수함수에 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (3)을 쓰면, $(s, t)$에서의 값이 $\rho((1 - t)x + tz)$인 함수 $[0, 1] \times [0, 1] \to \mathbb{S}^n$은 연속이다. $s = 0$을 고정한 함수 $t$에서 $\rho((1 - t)x + tz)$로 가는 함수도 연속이고([[maps-into-a-product|사영과 곱으로 가는 함수]]의 (4)의 (iv)), 그 시작점은 $\rho(x) = x$, 끝점은 $\rho(z) = z$이다.

이제 $x, y \in \mathbb{S}^n$이라 하자. $y \ne -x$이면 위에서 보였다. $y = -x$라 하자. $n + 1 \ge 2$이므로 $e_1, e_2 \in \mathbb{S}^n$이고 $e_2$는 $e_1$도 $-e_1$도 아니다. 둘이 모두 $x$나 $-x$이면 $e_2$가 $e_1$이거나 $-e_1$이 되므로, $e_1$, $e_2$ 가운데 $x$도 $-x$도 아닌 것이 있다. 그것을 $z$라 하자. $z \ne -x$이므로 $x$에서 $z$로 가는 연속 경로가 있고, $y = -x \ne -z$이므로 $z$에서 $y$로 가는 연속 경로가 있다. 둘을 이으면 된다([[continuous-path|연속 경로]]의 (3)).

**(2)** $Z = \mathbb{S}^n - \{y\}$라 하자. $-y \ne y$이므로 $-y \in Z$이다. $Z$에서 $\mathbb{S}^n$으로 가는 두 연속함수, 곧 포함함수와 모든 값이 $-y$인 상수함수를 생각한다. $z \in Z$에서 $-y = -z$이면 $z = y$가 되므로 $-y \ne -z$이다. 따라서 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (3)에 의해 $(1 - t)z - ty$는 영벡터가 아니고 $F$는 $Z \times [0, 1]$에서 $\mathbb{S}^n$으로의 연속함수이다.

$F$의 값은 $y$가 아니다. $p = (1 - t)z - ty$라 하고 $\rho(p) = y$라 하면 $p = \lVert p \rVert y$이므로 $(1 - t)z = (t + \lVert p \rVert)y$이다. 양변의 노름을 비교하면 $1 - t = t + \lVert p \rVert > 0$이고, 양변을 이 수로 나누면 $z = y$가 되어 $z \in Z$와 어긋난다. 따라서 $F$는 $Z \times [0, 1]$에서 $Z$로의 함수이고, 그렇게 보아도 연속이다([[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)).

$F(z, 0) = \rho(z) = z$이고 $F(z, 1) = \rho(-y) = -y$이며, $F(-y, t) = \rho(-y) = -y$이다. 곧 $F$는 $Z$에서 $\{-y\}$로의 변형 수축이다. 한 점 공간은 단일연결이므로([[simply-connected-space|단일연결 공간]]의 (4)의 (i)) [[deformation-retraction|변형 수축]]의 (3)의 (iii)에 의해 $Z$는 단일연결이다.

**(3)** 실수 $s$에 대하여 $h(s) = (1, s, s^2, \dots, s^n) \in \mathbb{R}^{n+1}$로 두자. $k$에서의 값은 $s^{k-1}$이다. 다음을 $j$에 대한 귀납으로 보인다. $0 \le j \le N$이면 영함수가 아닌 다항함수 $f \in \mathcal{P}_{nj}$가 있어서, $1 \le i \le j$인 어떤 $i$에서 $h(s) \in W_i$인 모든 실수 $s$에서 $f(s) = 0$이다. 여기서 $\mathcal{P}_{nj}$는 [[polynomial-function|다항함수]]의 것이다.

$j = 0$이면 값이 $1$인 상수함수를 $f$로 잡는다. 그런 $i$가 없으므로 조건은 따질 것이 없다.

$j < N$이고 $j$에서 성립한다고 하여 그 다항함수를 $f$라 하자. $W = W_{j+1}$이라 하면 $W \ne \mathbb{R}^{n+1}$이므로 $\dim W < n + 1$이고([[dimension-of-subspace|부분공간의 차원]]의 (2), (3)), [[orthogonal-complement|직교 여공간]]의 (4)에 의해 $\dim W^\perp \ge 1$이다. 따라서 $W^\perp$에 영벡터가 아닌 원소 $a$가 있다([[dimension|유한차원과 차원]]의 (3)). 다항함수
$$
g = a_1t^0 + a_2t^1 + \cdots + a_{n+1}t^n
$$
을 생각하면 $g \in \mathcal{P}_n$이고, 계수 가운데 $0$이 아닌 것이 있으므로 $g$는 영함수가 아니다([[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 (2)). 모든 실수 $s$에서 $g(s) = \langle h(s), a \rangle$이므로, $h(s) \in W$이면 $g(s) = 0$이다. 같은 항목의 (5)에 의해 곱 $fg$는 영함수가 아니고, [[product-of-polynomial-functions|다항함수의 곱]]의 (4)에 의해 $fg \in \mathcal{P}_{nj + n}$이며 $nj + n = n(j + 1)$이다. $1 \le i \le j + 1$인 어떤 $i$에서 $h(s) \in W_i$이면 $f(s) = 0$이거나 $g(s) = 0$이므로 $(fg)(s) = 0$이다. 귀납이 끝났다.

$j = N$일 때의 다항함수를 $f \in \mathcal{P}_{nN}$이라 하자. $f$는 영함수가 아니므로 [[roots-of-polynomial-function|다항함수의 근의 개수]]의 (2)에 의해 서로 다른 $nN + 1$개의 실수 $0, 1, \dots, nN$이 모두 $f$의 근일 수는 없다. $f(s) \ne 0$인 $s$를 그 가운데서 잡으면 $h(s)$는 어느 $W_i$에도 들지 않는다.

**(4)** $n \ge 2$라 하자. (1)에 의해 $\mathbb{S}^n$은 경로연결이다. $x_0 \in \mathbb{S}^n$이라 하고, $x_0$에서의 닫힌 연속 경로 $\gamma : [0, 1] \to \mathbb{S}^n$이 $x_0$의 상수 연속 경로와 경로 호모토픽임을 보인다. $\gamma$를 $\mathbb{R}^{n+1}$로 가는 함수로 보아도 연속이다.

*첫째, 등분.* $[0, 1]$은 콤팩트하므로([[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1)) [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]의 (1)에 의해, $|s - s'| < \delta$이면 $\lVert \gamma(s) - \gamma(s') \rVert < 1$인 $\delta > 0$이 있다. $\tfrac{1}{N} < \delta$인 자연수 $N$을 잡는다([[archimedean-property|아르키메데스 성질]]의 (3)). $j \in \{1, \dots, N\}$에 대하여 $I_j = [\tfrac{j-1}{N}, \tfrac{j}{N}]$으로 두면 $[0, 1]$은 $I_1, \dots, I_N$의 합집합이고, $j < k$인 $I_j$와 $I_k$는 $k = j + 1$일 때 $\tfrac{j}{N}$만을 함께 갖고 $k > j + 1$이면 함께 갖는 점이 없다.

*둘째, 꺾은선.* 이 증명에서 꺾은선은 다음 함수 $p$ 하나를 가리키는 말이다. $s \in I_j$에서
$$
\begin{aligned}
p(s) &= (j - Ns)\,\gamma\bigl(\tfrac{j-1}{N}\bigr) \\
&\quad + (Ns - j + 1)\,\gamma\bigl(\tfrac{j}{N}\bigr)
\end{aligned}
$$
로 둔다. $s = \tfrac{j}{N}$에서 $I_j$의 식과 $I_{j+1}$의 식의 값은 모두 $\gamma(\tfrac{j}{N})$이므로 함수 $p : [0, 1] \to \mathbb{R}^{n+1}$이 정해지고, 모든 $j \in \{0, \dots, N\}$에서 $p(\tfrac{j}{N}) = \gamma(\tfrac{j}{N})$이다. $p$를 각 $I_j$로 제한한 것은 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2), (3)에 의해 연속이고, $[0, \tfrac{j+1}{N}]$은 두 닫힌집합 $[0, \tfrac{j}{N}]$과 $I_{j+1}$의 합집합이므로, [[pasting-lemma|붙이기 보조정리]]의 (3)을 $j$에 대한 귀납으로 쓰면 $p$는 연속이다.

$s \in I_j$이면 두 계수 $\lambda = j - Ns$와 $\mu = Ns - j + 1$은 $0$ 이상이고 합이 $1$이며, $s$와 $I_j$의 두 끝점의 거리는 $\tfrac{1}{N}$ 이하라 $\delta$보다 작다. 따라서
$$
\begin{aligned}
&\lVert p(s) - \gamma(s) \rVert \\
&\le \lambda\bigl\lVert \gamma\bigl(\tfrac{j-1}{N}\bigr) - \gamma(s) \bigr\rVert \\
&\quad + \mu\bigl\lVert \gamma\bigl(\tfrac{j}{N}\bigr) - \gamma(s) \bigr\rVert \\
&< 1
\end{aligned}
$$
이다.

*셋째, 꺾은선을 구면으로 옮기기.* $\lVert \gamma(s) \rVert = 1$이므로 $\lVert p(s) \rVert \ge 1 - \lVert p(s) - \gamma(s) \rVert > 0$이고, $\beta(s) = \rho(p(s))$로 연속함수 $\beta : [0, 1] \to \mathbb{S}^n$이 정해진다. $\beta(0) = \rho(\gamma(0)) = x_0$이고 $\beta(1) = \rho(\gamma(1)) = x_0$이다. 모든 $s$에서 $\beta(s) \ne -\gamma(s)$이다. 만약 $\beta(s) = -\gamma(s)$이면 $p(s) = -\lVert p(s) \rVert \gamma(s)$이고
$$
\begin{aligned}
\lVert p(s) - \gamma(s) \rVert &= \lVert p(s) \rVert + 1 \\
&> 1
\end{aligned}
$$
이 되어 어긋난다. 그러므로 단위구면의 (3)에 의해 $H(s, t) = \rho((1 - t)\gamma(s) + t\beta(s))$는 $\gamma$에서 $\beta$로의 호모토피이다. $s = 0$과 $s = 1$에서 $\gamma(s) = \beta(s) = x_0$이므로 모든 $t$에서 $H(0, t) = H(1, t) = \rho(x_0) = x_0$이다. 곧 $H$는 $\gamma$에서 $\beta$로의 경로 호모토피이다.

*넷째, $\beta$가 지나지 않는 점.* $j \in \{1, \dots, N\}$에 대하여 $W_j$를 두 벡터 $\gamma(\tfrac{j-1}{N})$, $\gamma(\tfrac{j}{N})$이 생성하는 $\mathbb{R}^{n+1}$의 부분공간이라 하자. $s \in I_j$이면 $p(s) \in W_j$이다. 부분공간의 차원의 (4)에 의해 $\dim W_j \le 2$이고, $n \ge 2$이므로 $2 < n + 1$이라 $W_j \ne \mathbb{R}^{n+1}$이다. (3)에 의해 어느 $W_j$에도 들지 않는 $h \in \mathbb{R}^{n+1}$이 있다. $N \ge 1$이고 $0 \in W_1$이므로 $h \ne 0$이다. $y = \rho(h)$로 두자. $s \in I_j$이고 $\beta(s) = y$이면 $\lVert p(s) \rVert^{-1}p(s) = \lVert h \rVert^{-1}h$이므로 $h$는 $p(s)$의 실수배이고, $h \in W_j$가 되어 어긋난다. 따라서 $y$는 $\beta$의 값이 아니다. 특히 $x_0 = \beta(0) \ne y$이다.

*다섯째, 맺음.* $\beta$는 $\mathbb{S}^n - \{y\}$의 $x_0$에서의 닫힌 연속 경로이다([[continuous-path|연속 경로]]의 (5)). (2)에 의해 $\mathbb{S}^n - \{y\}$는 단일연결이므로 [[simply-connected-space|단일연결 공간]]의 (2)의 (b)에 의해 $\beta$는 $\mathbb{S}^n - \{y\}$에서 $x_0$의 상수 연속 경로와 경로 호모토픽이고, [[path-homotopy|경로 호모토피와 경로류]]의 (4)에 의해 $\mathbb{S}^n$에서도 그렇다. 경로 호모토픽은 동치관계이므로([[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의 (4)) $\gamma$는 $x_0$의 상수 연속 경로와 경로 호모토픽이다.

$\gamma$는 $x_0$에서의 아무 닫힌 연속 경로였으므로 [[fundamental-group|기본군]]의 (4)에 의해 $\pi_1(\mathbb{S}^n, x_0)$의 원소는 하나뿐이고, 단일연결 공간의 (1)에 의해 $\mathbb{S}^n$은 단일연결이다.
:::

## 예시와 반례

:::example[평면의 세 직선이 지나지 않는 벡터]
$n = 1$이고 $W_1$, $W_2$, $W_3$이 차례로 $(1, 0)$, $(1, 1)$, $(0, 1)$이 생성하는 $\mathbb{R}^2$의 부분공간이라 하자. (3)의 증명의 $h(s)$는 $(1, s)$이고, $nN + 1 = 4$개의 수 $0, 1, 2, 3$을 시험한다. $h(0) = (1, 0) \in W_1$이고 $h(1) = (1, 1) \in W_2$이지만 $h(2) = (1, 2)$는 셋 가운데 어디에도 들지 않는다. $W_3$의 원소는 첫째 좌표가 $0$이므로 $h(s)$ 꼴의 벡터를 품지 않는다.
:::

:::counterexample[원 $\mathbb{S}^1$]
$\mathbb{S}^1$은 (1)에 의해 경로연결이지만 단일연결이 아니다. [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (5)에 의해 $\mathbb{S}^1$은 $\mathbb{T}$와 위상동형이고, $\mathbb{T}$는 [[fundamental-group-of-circle|원의 기본군]]의 (6)에 의해 단일연결이 아니며, 단일연결은 위상동형으로 옮겨진다([[simply-connected-space|단일연결 공간]]의 (3)). (4)의 증명은 넷째 걸음에서 막힌다. 이웃한 두 점 $\gamma(\tfrac{j-1}{N})$, $\gamma(\tfrac{j}{N})$이 일차독립이면 $W_j$가 $2$차원이라 $\mathbb{R}^2$ 전체가 되고, (3)을 쓸 수 없다. 첫째에서 셋째까지의 걸음은 $n = 1$에서도 그대로 성립한다.
:::

:::counterexample[두 점을 뺀 $\mathbb{S}^2$]
$X = \mathbb{S}^2 - \{e_3, -e_3\}$은 단일연결이 아니다. (2)에서 뺀 점이 하나라는 것이 필요하다. $z \in X$이면 $(z_1, z_2)$는 $\mathbb{R}^2$의 영벡터가 아니다. $z_1 = z_2 = 0$이면 $z_3$이 $1$이거나 $-1$이기 때문이다. 그래서 $z$를 $(z_1, z_2)$로 보내고 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 $n = 1$인 $\rho$와 (5)의 위상동형사상을 차례로 합성한 연속함수 $q : X \to \mathbb{T}$가 있다. $\xi(s) = (\cos(2\pi s), \sin(2\pi s), 0)$은 $e_1$에서의 $X$의 닫힌 연속 경로이고, $q(\xi(s)) = \exp(2\pi i s)$이므로 $q \circ \xi$은 [[fundamental-group-of-circle|원의 기본군]]의 $\eta_1$이다. $\xi$이 $X$에서 상수 연속 경로와 경로 호모토픽이면 [[path-homotopy|경로 호모토피와 경로류]]의 (3)에 의해 $\eta_1$도 $\eta_0$과 경로 호모토픽인데, 원의 기본군의 (1), (2)에 의해 그렇지 않다. 한편 (4)에 의해 $\xi$은 $\mathbb{S}^2$에서는 상수 연속 경로와 경로 호모토픽이다.
:::

## 확인 질문

:::check[$n = 0$이면 (1), (2), (3), (4)는 어떻게 되는가?]
$\mathbb{S}^0 = \{e_1, -e_1\}$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (1)에 의해 연결이 아니므로 경로연결이 아니고([[path-connected-space|경로연결 공간]]의 (3)), 따라서 단일연결도 아니다. (1)의 증명은 $e_2$가 없어 막힌다. (2)는 성립한다. $\mathbb{S}^0 - \{y\} = \{-y\}$는 한 점 공간이다. (3)도 성립한다. $\mathbb{R}^1$의 진부분공간은 $\{0\}$뿐이고 $h = (1)$은 거기에 들지 않는다.
:::

:::check[$n \ge 2$일 때 $\mathbb{R}^{n+1} - \{0\}$은 단일연결인가?]
단일연결이다. [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (2)에 의해 $\mathbb{R}^{n+1} - \{0\}$은 $\mathbb{S}^n$으로 변형 수축되고, 변형 수축되는 두 공간은 함께 단일연결이거나 함께 아니다([[deformation-retraction|변형 수축]]의 (3)의 (iii)). 평면에서는 원점 하나를 빼면 원점을 도는 경로를 줄일 수 없지만, 차원이 $3$ 이상인 공간에서는 원점을 비켜 가며 줄일 수 있다.
:::

:::check[$\mathbb{S}^2$는 $\mathbb{S}^1$과 위상동형인가?]
아니다. 단일연결은 위상동형으로 옮겨지는 성질인데([[simply-connected-space|단일연결 공간]]의 (3)), $\mathbb{S}^2$는 (4)에 의해 단일연결이고 $\mathbb{S}^1$은 그렇지 않다(위 반례).
:::
