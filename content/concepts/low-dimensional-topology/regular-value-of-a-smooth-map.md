---
title: 정칙점과 정칙값
title_en: "Regular Points and Regular Values"
aliases: ["정칙점", "정칙값", "임계점", "임계값", "regular point", "regular value", "critical point", "critical value"]
kind: definition
field: low-dimensional-topology
msc: ["57R35", "58K05"]
level: undergrad
summary: "다양체 사이의 매끄러운 사상은 미분이 전사인 점을 정칙점, 아닌 점을 임계점이라 하고, 역상의 점이 모두 정칙점인 과녁의 점을 정칙값이라 한다. 정칙점의 집합이 열려 있다는 것, 정칙점 근방에서 사상이 앞의 좌표를 읽는 꼴이 된다는 것, 콤팩트이면 정칙값의 집합이 열려 있다는 것을 진술한다."
requires: [smooth-map-on-a-subset, smooth-manifold-in-rn, local-parametrization-of-a-manifold, tangent-space-of-a-manifold, derivative-of-a-map-between-manifolds, subspace-topology, compact-space, rank-nullity-theorem, extension-to-a-basis, closed-subset-of-compact, continuous-image-of-compact, compact-subset-of-hausdorff-is-closed]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "p. 115; Corollary 1.4, p. 24–25"
    checked: original
    note: "출처 p. 115 는 미분의 계수가 과녁의 차원보다 작은 점을 임계점, 임계점의 상이 아닌 과녁의 점을 정칙값이라 하고, 정칙점의 집합이 열려 있고 콤팩트이면 임계값의 집합이 콤팩트라고 적는다. 이 항목의 정의와 (1), (4)는 이것을 따른다. (5)는 유클리드 공간에서의 Corollary 1.4 를 다양체 사이의 사상으로 옮긴 꼴이고, 핵으로의 사영을 이어 붙여 역함수 정리를 쓰는 출처의 증명과 같은 길로 증명한다. dim M < dim N 이면 모든 점이 임계점이라는 것((2))은 p. 115 의 'Easy special cases'에 있다."
  - ref: allcock-shivkumar-differential-topology
    loc: "Theorem 1.2.1, p. 5; Theorem 1.5.1 옆의 메모, p. 14"
    checked: original
    note: "미분이 전사인 점의 근방에서 사상이 좌표의 사영이 된다는 정리와, 핵의 여공간을 잡아 역함수 정리를 쓰는 증명이 있다. 이 항목의 (5)에 해당한다. p. 14 의 옆의 메모는 상수 사상의 임계값은 하나이고 모든 점이 임계점이라고 적으며, 예시 '상수 사상'과 같은 내용이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
매끄러운 사상과 매끄러운 미분동형은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이고, 다양체는 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]], 국소 매개화는 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]], 접공간 $T_pM$은 [[tangent-space-of-a-manifold|다양체의 접공간]], 미분 $d_pf$는 [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 것이다. $N$, $N'$은 자연수, $m$, $n$은 $0$ 이상인 정수이고, $M \subseteq \mathbb{R}^N$은 $m$차원 다양체, $P \subseteq \mathbb{R}^{N'}$은 $n$차원 다양체이며, $f : M \to P$는 매끄럽다. $M$과 $P$에는 [[subspace-topology|부분공간위상]]을 준다.

**정칙점과 임계점.** $p \in M$에서 $d_pf : T_pM \to T_{f(p)}P$가 전사이면 $p$를 $f$의 **정칙점**(regular point)이라 하고, 전사가 아니면 $f$의 **임계점**(critical point)이라 한다.

**정칙값과 임계값.** $y \in P$라 하자. $f^{-1}(\{y\}) = \{x \in M : f(x) = y\}$의 모든 원소가 $f$의 정칙점이면 $y$를 $f$의 **정칙값**(regular value)이라 하고, 그렇지 않으면 곧 $f(p) = y$인 임계점 $p$가 있으면 $y$를 $f$의 **임계값**(critical value)이라 한다. 따라서 $f$의 값이 아닌 $P$의 점은 모두 $f$의 정칙값이다. $f^{-1}(\{y\})$를 $f^{-1}(y)$로 줄여 쓴다.

**실숫값 함수.** 매끄러운 $g : M \to \mathbb{R}$에 대해서는 $x$에서의 값이 $g(x)e_1$인 사상 $M \to \mathbb{R}^1$의 정칙점과 임계점을 $g$의 정칙점과 임계점이라 하고, 실수 $c$가 $g$의 정칙값이나 임계값이라는 것은 $ce_1$이 이 사상의 것이라는 뜻이다. $p$가 $g$의 임계점인 것은 정확히 $d_pg = 0$일 때이다.

**다른 뜻과의 구별.** 이 이름들은 사상에 대한 것이다. $M$이 $\mathbb{R}^N$의 열린집합이고 $P = \mathbb{R}^n$이면 $f$의 임계점은 전미분이 전사가 아닌 점이고, $N = n = 1$이면 미분계수가 $0$인 점이다. 곡선이나 곡면의 매개화가 정칙이라는 것은 미분이 단사라는 뜻이고, 벡터장의 임계점은 벡터장이 영벡터인 점이며, 통계적 검정의 임계값은 기각할지 가르는 수이다. 이것들은 여기의 말과 다르다.

다음이 성립한다.

1. (정칙점은 열려 있다) $f$의 정칙점 전체의 집합은 $M$에서 열린집합이고, 임계점 전체의 집합은 $M$에서 닫힌집합이다.
2. (차원이 모자랄 때) $m < n$이면 $M$의 모든 점이 $f$의 임계점이고, $y \in P$가 $f$의 정칙값인 것은 정확히 $y \notin f(M)$일 때이다.
3. (과녁이 $0$차원일 때) $n = 0$이면 $M$의 모든 점은 $f$의 정칙점이고 $P$의 모든 점은 $f$의 정칙값이다.
4. (콤팩트일 때) $M$이 [[compact-space|콤팩트]]이면 $f$의 임계값 전체의 집합은 콤팩트이고, $f$의 정칙값 전체의 집합은 $P$에서 열린집합이다.
5. (정칙점 근방의 꼴) $n \ge 1$이고 $p$가 $f$의 정칙점이며 $\varphi : V \to \mathbb{R}^{N'}$이 $f(p)$ 근방의 $P$의 $n$차원 국소 매개화이고 $M_1$이 $p$를 품고 $M$에서 열린집합이라 하자. 그러면 $m \ge n$이고, $p \in \psi(U) \subseteq M_1$인 $M$의 $m$차원 국소 매개화 $\psi : U \to \mathbb{R}^N$이 있어 모든 $u \in U$에서 $(u_1, \dots, u_n) \in V$이고
   $$
   f(\psi(u)) = \varphi((u_1, \dots, u_n))
   $$
   이다.
6. (열린 사상) $M$의 모든 점이 $f$의 정칙점이면, $M$에서 열린집합인 모든 $M'$에 대하여 $f(M')$은 $P$에서 열린집합이다.
7. (미분동형과 합성) $M'$과 $P'$이 다양체이고 $h : M' \to M$과 $k : P \to P'$이 매끄러운 미분동형이라 하자. $x \in M'$이 $k \circ f \circ h$의 정칙점인 것은 정확히 $h(x)$가 $f$의 정칙점일 때이고, $y \in P$에서 $k(y)$가 $k \circ f \circ h$의 정칙값인 것은 정확히 $y$가 $f$의 정칙값일 때이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ and $P \subseteq \mathbb{R}^{N'}$ be manifolds of dimensions $m$ and $n$ and let $f : M \to P$ be smooth. A point $p \in M$ is a **regular point** of $f$ if $d_pf : T_pM \to T_{f(p)}P$ is surjective, and a **critical point** otherwise. A point $y \in P$ is a **regular value** if every point of $f^{-1}(y)$ is regular, and a **critical value** if $y = f(p)$ for some critical point $p$. So a point of $P$ that is not a value of $f$ is a regular value. For a smooth $g : M \to \mathbb{R}$ these words refer to the map with value $g(x)e_1$ at $x$; then $p$ is critical exactly when $d_pg = 0$. These words are about maps. If $M \subseteq \mathbb{R}^N$ is open and $P = \mathbb{R}^n$, the critical points of $f$ are the points where the total derivative is not surjective, and for $N = n = 1$ the points where the derivative is $0$. A regular curve or a regular parametrized surface is one whose derivative is injective, a critical point of a vector field is a point where the field vanishes, and a critical value of a statistical test is a threshold for rejection. These are different notions.

1. (Regular points form an open set) The set of regular points is open in $M$ and the set of critical points is closed in $M$.
2. (Too small a domain) If $m < n$, every point of $M$ is critical, and $y \in P$ is a regular value exactly when $y \notin f(M)$.
3. (Zero-dimensional target) If $n = 0$, every point of $M$ is regular and every point of $P$ is a regular value.
4. (Compact domain) If $M$ is compact, the set of critical values is compact and the set of regular values is open in $P$.
5. (Form near a regular point) Let $n \ge 1$, let $p$ be a regular point, let $\varphi : V \to \mathbb{R}^{N'}$ be a local parametrization of $P$ near $f(p)$ and let $M_1$ be relatively open in $M$ with $p \in M_1$. Then $m \ge n$ and there is a local parametrization $\psi : U \to \mathbb{R}^N$ of $M$ with $p \in \psi(U) \subseteq M_1$ such that $(u_1, \dots, u_n) \in V$ and $f(\psi(u)) = \varphi((u_1, \dots, u_n))$ for all $u \in U$.
6. (Open maps) If every point of $M$ is regular, $f$ maps relatively open subsets of $M$ to relatively open subsets of $P$.
7. (Composition with diffeomorphisms) Let $h : M' \to M$ and $k : P \to P'$ be smooth diffeomorphisms of manifolds. Then $x \in M'$ is a regular point of $k \circ f \circ h$ exactly when $h(x)$ is one of $f$, and $k(y)$ is a regular value of $k \circ f \circ h$ exactly when $y$ is one of $f$.
:::

## 직관

정칙점에서는 $f$가 $P$의 모든 방향으로 움직일 수 있습니다. 점 $p$를 $M$ 안에서 조금 움직여 $f(p)$를 원하는 어느 방향으로든 보낼 수 있다는 뜻입니다. 임계점에서는 일차 근사로 볼 때 갈 수 없는 방향이 있습니다. 산의 높이를 재는 함수라면 비탈에 있는 점은 정칙점이고, 꼭대기, 골짜기의 바닥, 고개는 임계점입니다.

정칙값과 임계값은 정의역이 아니라 과녁의 점에 붙이는 이름입니다. $y$가 정칙값이려면 $y$로 가는 점이 **모두** 정칙점이어야 합니다. 하나라도 임계점이면 임계값입니다. $y$로 가는 점이 없으면 어길 점이 없으므로 정칙값입니다. 이 약속은 이상해 보이지만 편리합니다. "$y$가 정칙값이면 역상은 …"으로 시작하는 정리를 공집합까지 한 번에 말할 수 있습니다.

## 증명

:::idea
(5)를 먼저 증명한다. 매개화로 옮긴 사상의 전미분이 전사이면, 그 핵 위에서 단사인 선형사상을 뒤에 이어 붙여 역함수 정리를 쓴다. 그 역함수로 매개변수를 바꾸면 $f$는 앞 좌표를 읽는 사상이 된다. (1)과 (6)은 이 꼴에서 바로 읽힌다.
:::

:::hint
$\hat{f} : U \to \mathbb{R}^n$의 전미분이 $u_0$에서 전사일 때, $\hat{f}$의 $n$개 성분을 $\mathbb{R}^m$의 새 좌표 $m$개 가운데 앞의 $n$개로 쓰려면 나머지 $m - n$개는 무엇으로 고르면 되는가?
:::

:::proof
실숫값 함수의 경우에 $d_pg$를 $\mathbb{R}^1$로 옮긴 것은 $1$차원 공간으로 가는 선형사상이므로 전사인 것은 정확히 $0$이 아닐 때이다.

**(5).** $T_pM$에서 $n$차원 공간 $T_{f(p)}P$로 가는 전사인 선형사상이 있으므로 $m \ge n \ge 1$이다. $\{x \in M_1 : f(x) \in \varphi(V)\}$는 $p$를 품고 $M$에서 열린집합이다. $p$ 근방의 $M$의 국소 매개화의 정의역을 줄여, 상이 이 집합에 드는 국소 매개화 $\psi_0 : U_0 \to \mathbb{R}^N$과 $\psi_0(u_0) = p$인 $u_0$을 잡는다. [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (7)에 의해 $\hat{f} = \varphi^{-1} \circ f \circ \psi_0 : U_0 \to V$는 매끄럽고 $D\hat{f}(u_0)$의 계수는 $d_pf$의 계수 $n$과 같다. 곧 $D\hat{f}(u_0) : \mathbb{R}^m \to \mathbb{R}^n$은 전사이고, 그 핵 $K$의 차원은 [[rank-nullity-theorem|차원 정리]]에 의해 $m - n$이다.

$m > n$이면 $K$의 기저를 $\mathbb{R}^m$의 기저로 늘리고([[extension-to-a-basis|일차독립인 열을 기저로 늘리기]]의 (2)), 벡터를 이 기저로 나타낼 때 앞의 $m - n$개 계수를 읽는 선형사상을 $\Lambda : \mathbb{R}^m \to \mathbb{R}^{m-n}$이라 하자. $\Lambda$는 $K$에서 단사이다. $h(u) = \hat{f}(u) \frown \Lambda u$로 정하고, $m = n$이면 $h = \hat{f}$로 둔다. $h : U_0 \to \mathbb{R}^m$은 매끄럽다. $Dh(u_0)\xi$가 영벡터이면 $\xi \in K$이고 $\Lambda\xi$도 영벡터이므로($m = n$이면 $K$의 원소가 영벡터뿐이므로) $\xi = 0_{\mathbb{R}^m}$이다. 따라서 $Dh(u_0)$은 가역이고, [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (1)의 (iii)에 의해 $u_0$을 품는 열린집합 $U_1 \subseteq U_0$이 있어 $U = h(U_1)$은 열린집합이고 $h : U_1 \to U$는 매끄러운 미분동형이다.

$\psi = \psi_0 \circ h^{-1} : U \to \mathbb{R}^N$으로 둔다. $\psi_0$은 상 위로의 매끄러운 미분동형이므로 $\psi$도 $M$에서 열린집합 $\psi_0(U_1)$ 위로의 매끄러운 미분동형이고, [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (3)에 의해 국소 매개화이다. $u \in U$이고 $w = h^{-1}(u)$이면 $u$의 앞의 $n$개 성분은 $\hat{f}(w) \in V$이므로 $f(\psi(u)) = \varphi(\hat{f}(w)) = \varphi((u_1, \dots, u_n))$이다.

**(3), (2).** $n = 0$이면 모든 $T_{f(p)}P$가 $\{0_{\mathbb{R}^{N'}}\}$이므로 $d_pf$는 전사이다. $m < n$이면 $m$차원 공간에서 $n$차원 공간으로 가는 전사인 선형사상은 없으므로 모든 점이 임계점이고, $y$가 정칙값인 것은 정확히 $f^{-1}(y) = \emptyset$일 때이다.

**(1).** $n = 0$이면 (3)이다. $n \ge 1$이고 $p$가 정칙점이면 (5)의 $\psi$를 잡는다. $\pi : \mathbb{R}^m \to \mathbb{R}^n$이 앞의 $n$개 성분을 취하는 선형사상이면 $f \circ \psi = \varphi \circ \pi$이므로, $u \in U$이고 $x = \psi(u)$일 때 다양체 사이의 사상의 미분의 (7)과 연쇄법칙에 의해
$$
\begin{aligned}
&d_xf \circ D\psi(u) = D(f \circ \psi)(u) \\
&\quad = D\varphi(\pi(u)) \circ \pi
\end{aligned}
$$
이다. $\pi$는 전사이고 $D\varphi(\pi(u))$의 상은 $T_{f(x)}P$이므로 $d_xf$는 전사이다. 따라서 $p$를 품고 $M$에서 열린집합 $\psi(U)$의 모든 점이 정칙점이다. 임계점의 집합은 그 여집합이다.

**(4).** 임계점 전체의 집합 $C$는 (1)에 의해 $M$에서 닫힌집합이므로 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (1)에 의해 콤팩트이고, $f(C)$는 [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)에 의해 콤팩트이다. 정칙값 전체의 집합은 $P - f(C)$이고, $f(C)$는 $P$에서 닫혀 있으므로([[compact-subset-of-hausdorff-is-closed|하우스도르프 공간의 콤팩트 부분집합]]의 (2)) 이 집합은 $P$에서 열려 있다.

**(6).** $n = 0$이면 $P$의 한 점 집합이 모두 $P$에서 열려 있으므로 $P$의 모든 부분집합이 $P$에서 열려 있다. $n \ge 1$이고 $p \in M'$이라 하자. (5)를 $M_1 = M'$으로 쓰면 $f(\psi(U)) = \varphi(\pi(U))$이다. $w \in U$이고 $B(w, r) \subseteq U$이면, $\pi(w)$에서 거리가 $r$보다 작은 $z \in \mathbb{R}^n$은 $w$의 앞의 $n$개 성분을 $z$로 바꾼 점의 $\pi$에 의한 값이고 그 점은 $B(w, r)$에 든다. 따라서 $\pi(U)$는 열린집합이고, $\varphi$가 $P$에서 열린집합 위로의 위상동형사상이므로 $\varphi(\pi(U))$는 $P$에서 열려 있다. 이 집합은 $f(p)$를 품고 $f(M')$에 포함된다.

**(7).** 다양체 사이의 사상의 미분의 (3)에 의해 $d_x(k \circ f \circ h) = d_{f(h(x))}k \circ d_{h(x)}f \circ d_xh$이고, (4)에 의해 양 끝의 두 사상은 동형사상이다. 따라서 이 합성이 전사인 것은 정확히 $d_{h(x)}f$가 전사일 때이다. $(k \circ f \circ h)^{-1}(k(y)) = \{x \in M' : h(x) \in f^{-1}(y)\}$이고 $h$가 전단사이므로 둘째 주장이 나온다.
:::

## 예시와 반례

:::example[한 변수 삼차함수]
$g(te_1) = 2t^3 - 3t^2$으로 정한 $g : \mathbb{R}^1 \to \mathbb{R}$에서 $d_{te_1}g(e_1) = 6t(t - 1)$이므로 임계점은 $t = 0$과 $t = 1$에서의 두 점이고, 임계값은 $0$과 $-1$입니다. $c = 0$의 역상은 $2t^3 = 3t^2$의 해인 $t = 0$과 $t = 3/2$입니다. $t = 3/2$은 정칙점이지만 $t = 0$이 임계점이므로 $0$은 임계값입니다. 임계값의 역상에도 정칙점이 있을 수 있습니다.
:::

:::example[상수 사상]
$M$이 공집합이 아니고 $n \ge 1$이며 $f : M \to P$가 값이 $y_0$인 상수 사상이면 모든 $d_pf$가 영사상이므로 모든 점이 임계점이고, 임계값은 $y_0$ 하나입니다. $y_0$이 아닌 $P$의 점은 $f$의 값이 아니므로 모두 정칙값입니다. 임계점이 아무리 많아도 임계값은 적을 수 있습니다.
:::

:::counterexample[콤팩트가 아니면 정칙값의 집합이 열려 있지 않을 수 있다]
$g(te_1) = (1 + t^2)^{-1}\cos t$로 정한 $g : \mathbb{R}^1 \to \mathbb{R}$에서 $0$은 정칙값입니다. $g = 0$이면 $\cos t = 0$이고, 그런 $t$에서 미분계수는 $-(1 + t^2)^{-1}\sin t \ne 0$이기 때문입니다. 자연수 $k$에 대하여 $2k\pi - \pi/2$와 $2k\pi + \pi/2$에서 $g = 0$이고 그 사이에서 $g > 0$이므로, 그 사이의 최댓값은 임계값입니다. 이 최댓값은 $0$보다 크고 $(1 + (2k\pi - \pi/2)^2)^{-1}$ 이하이므로 $k$가 커지면 $0$으로 수렴합니다. 따라서 $0$에 얼마든지 가까운 임계값이 있고, 정칙값 전체의 집합은 $\mathbb{R}$에서 열린집합이 아닙니다.
:::

## 확인 질문

:::check[$f$가 전사가 아니면 정칙값이 반드시 있는가?]
있습니다. $P - f(M)$의 점은 $f$의 값이 아니므로 정의에 의해 정칙값입니다.
:::

:::check[$m = n$이고 $p$가 $f$의 정칙점이면 $f$는 $p$의 근방에서 어떤 사상인가?]
$d_pf$는 차원이 같은 두 공간 사이의 전사인 선형사상이므로 동형사상입니다. 따라서 $p$를 품고 $M$에서 열린집합을 $P$에서 열린집합으로 옮기는 매끄러운 미분동형으로 제한됩니다. (5)에서 $f(\psi(u)) = \varphi(u)$라는 것도 같은 말입니다.
:::
