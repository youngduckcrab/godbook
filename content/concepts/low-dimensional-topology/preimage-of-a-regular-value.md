---
title: 정칙값의 역상
title_en: "The Preimage of a Regular Value"
aliases: ["정칙값 정리", "regular value theorem", "preimage theorem"]
kind: theorem
field: low-dimensional-topology
msc: ["57R35", "58C25"]
level: undergrad
summary: "m차원 다양체에서 n차원 다양체로 가는 매끄러운 사상의 정칙값의 역상은 m − n차원 다양체이고, 그 접공간은 미분의 핵이다. 차원이 같고 콤팩트이면 역상은 유한집합이다. 정칙값이 아니어도 역상의 정칙점만 모으면 다양체이다."
requires: [smooth-manifold-in-rn, tangent-space-of-a-manifold, derivative-of-a-map-between-manifolds, regular-value-of-a-smooth-map, compact-space, local-parametrization-of-a-manifold, rank-nullity-theorem, dimension-of-subspace, closed-subset-of-compact]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "Lemma 2.7, p. 44; Lemma 2.10, p. 46; Proposition 2.12 (1), p. 49"
    checked: original
    note: "출처의 Lemma 2.7 은 미분이 점마다 전사인 사상의 역상이 m − n차원 다양체라는 것이고, 유클리드 공간의 열린집합 위의 사상에 대한 꼴이다. 접공간이 핵이라는 것은 Lemma 2.10 에 있다. 다양체 사이의 전사이고 미분이 점마다 전사인 사상에 대한 꼴은 Proposition 2.12 (1)이다. 이 항목은 미분이 전사라는 것을 역상의 점에서만 요구하는 정칙값으로 쓰고, m = n 과 m < n, n = 0 의 경우를 따로 적는다."
  - ref: allcock-shivkumar-differential-topology
    loc: "Theorem 1.2.1, p. 5"
    checked: original
    note: "미분이 전사인 점 x 의 근방에서 f⁻¹(f(x)) 가 다양체라는 정리이다. 이 항목의 (4)는 이 점마다의 꼴을 모은 것이다."
  - ref: petrunin-curves-and-surfaces
    loc: "1 Definitions, E Implicitly defined curves, p.14, curves.tex:225–240"
    checked: original
    note: "평면의 함수의 정칙값 0 의 영점 집합이 연결이면 매끄러운 곡선이라는 것을 음함수 정리로 말하고, 조건이 필요조건은 아니라는 예로 f(x, y) = y² 을 든다. 반례 '임계값의 역상은 다양체일 수도 아닐 수도 있다'의 둘째 함수와 두 좌표를 바꾸면 같다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
다양체는 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]], 접공간 $T_pM$은 [[tangent-space-of-a-manifold|다양체의 접공간]], 미분 $d_pf$는 [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 것이고, 정칙점과 정칙값, $f^{-1}(y)$는 [[regular-value-of-a-smooth-map|정칙점과 정칙값]]의 것이다. $N$, $N'$은 자연수, $m$, $n$은 $0$ 이상인 정수이고, $M \subseteq \mathbb{R}^N$은 $m$차원 다양체, $P \subseteq \mathbb{R}^{N'}$은 $n$차원 다양체이다. $f : M \to P$는 매끄러우며 $y \in P$이고 $S = f^{-1}(y)$이다.

다음이 성립한다.

1. (정칙값의 역상) $m \ge n$이고 $y$가 $f$의 정칙값이면 $S$는 $m - n$차원 다양체이고, 모든 $x \in S$에서
   $$
   T_xS = \operatorname{Ker} d_xf
   $$
   이다.
2. (끝의 경우) $y$가 $f$의 정칙값이라 하자. $m < n$이면 $S = \emptyset$이다. $m = n$이면 $S$는 $0$차원 다양체이고, 여기에 더해 $M$이 콤팩트이면 $S$는 유한집합이다.
3. (닫혀 있다) $y$가 정칙값이 아니어도 $S$는 $M$에서 닫힌집합이다. $M$이 [[compact-space|콤팩트]]이면 $S$는 콤팩트이다.
4. (정칙점만 모으면) $y$가 정칙값이 아니어도 $m \ge n$이면, $f$의 정칙점인 $S$의 원소 전체의 집합 $S_0$은 $S$에서 열린집합이고 $m - n$차원 다양체이며, 모든 $x \in S_0$에서 $T_xS_0 = \operatorname{Ker} d_xf$이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ and $P \subseteq \mathbb{R}^{N'}$ be manifolds of dimensions $m$ and $n$, let $f : M \to P$ be smooth, $y \in P$ and $S = f^{-1}(y)$.

1. (Preimage of a regular value) If $m \ge n$ and $y$ is a regular value of $f$, then $S$ is an $(m - n)$-dimensional manifold and $T_xS = \operatorname{Ker} d_xf$ for every $x \in S$.
2. (Extreme cases) Let $y$ be a regular value. If $m < n$, then $S = \emptyset$. If $m = n$, then $S$ is a $0$-dimensional manifold, and it is finite if moreover $M$ is compact.
3. (Closedness) Even if $y$ is not a regular value, $S$ is closed in $M$, and compact if $M$ is compact.
4. (Regular points only) Even if $y$ is not a regular value, if $m \ge n$ then the set $S_0$ of those points of $S$ that are regular points of $f$ is open in $S$ and is an $(m - n)$-dimensional manifold, with $T_xS_0 = \operatorname{Ker} d_xf$ for every $x \in S_0$.
:::

## 직관

$P$가 $n$차원이면 $y$ 근방의 좌표로 쓴 $f(x) = y$는 $n$개의 방정식입니다. 방정식 하나마다 차원이 하나씩 줄어 $m - n$차원이 남는다는 것이 기대이고, $y$가 정칙값이라는 것은 이 $n$개의 방정식이 역상의 모든 점에서 서로 다른 방향을 자른다는 조건입니다. $M$이 $\mathbb{R}^N$의 열린집합이면 이것은 방정식으로 다양체를 정하는 앞의 정리입니다. 여기서는 $M$ 자신이 굽은 다양체여도 됩니다.

접공간의 식도 자연스럽습니다. $S$ 안에 머무는 곡선은 $f$의 값이 변하지 않으므로 그 속도는 $d_xf$로 $0$이 됩니다. 거꾸로 $d_xf$로 $0$이 되는 접벡터는 모두 $S$ 안의 곡선의 속도입니다.

## 증명

:::idea
정칙점 근방에서 $f$를 앞의 $n$개 좌표를 읽는 사상으로 바꾸는 국소 매개화를 잡는다. 그러면 $S$는 앞의 $n$개 좌표를 고정한 조각이고, 나머지 $m - n$개 좌표가 $S$의 매개변수가 된다.
:::

:::hint
$f(\psi(u)) = \varphi((u_1, \dots, u_n))$이고 $\varphi$가 단사이면, $f(\psi(u)) = y$는 $u$에 대한 어떤 조건인가?
:::

:::proof
**(1).** $n = 0$이면 $\{y\}$는 $P$에서 열려 있으므로 $S$는 $M$에서 열린집합이고 $m$차원 다양체이다. $x \in S$이면 $T_xS = T_xM$이고 $d_xf$는 영사상이므로 등식이 성립한다. $n \ge 1$이라 하고 $x \in S$라 하자. $y$ 근방의 $P$의 국소 매개화 $\varphi : V \to \mathbb{R}^{N'}$을 잡고 $\varphi(v) = y$라 하자. [[regular-value-of-a-smooth-map|정칙점과 정칙값]]의 (5)에 의해 $x$ 근방의 $M$의 국소 매개화 $\psi : U \to \mathbb{R}^N$이 있어 $u \in U$이면 $f(\psi(u)) = \varphi((u_1, \dots, u_n))$이다. $\varphi$가 단사이므로 $\psi(u) \in S$인 것은 정확히 $(u_1, \dots, u_n) = v$일 때이다.

$m = n$이면 $\psi(U) \cap S = \{x\}$이고 $\psi(U)$는 $M$에서 열려 있으므로 $x$에서 $S$는 $0$차원 다양체의 조건을 만족한다([[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 (1)의 (ii)). $m > n$이면 $U_S = \{w \in \mathbb{R}^{m-n} : v \frown w \in U\}$는 열린집합이고, $\chi(w) = \psi(v \frown w)$로 정한 $\chi : U_S \to \mathbb{R}^N$은 매끄러우며 $D\chi(w)\eta = D\psi(v \frown w)(0_{\mathbb{R}^n} \frown \eta)$는 $\eta$에 대하여 단사이다. $\chi(U_S) = \psi(U) \cap S$는 $S$에서 열려 있고 $x$를 품으며, $\chi$는 위상동형사상 $\psi : U \to \psi(U)$의 제한과 $w$를 $v \frown w$로 보내는 상 위로의 위상동형사상의 합성이므로 상 위로의 위상동형사상이다. 따라서 $\chi$는 $x$ 근방의 $S$의 $m - n$차원 국소 매개화이다. [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (1)에 의해 $S$는 $m - n$차원 다양체이다.

$x \in S$라 하자. $S \subseteq M$이므로 $T_xS \subseteq T_xM$이다. $\gamma$가 $x$를 지나는 $S$ 안의 매끄러운 곡선이면 $f \circ \gamma$는 상수이므로 $d_xf(\gamma'(0)) = (f \circ \gamma)'(0) = 0_{\mathbb{R}^{N'}}$이다. 따라서 $T_xS \subseteq \operatorname{Ker} d_xf$이다. $d_xf$는 $m$차원 공간에서 $n$차원 공간으로의 전사이므로 [[rank-nullity-theorem|차원 정리]]에 의해 핵의 차원은 $m - n = \dim T_xS$이고, [[dimension-of-subspace|부분공간의 차원]]의 (5)에 의해 둘은 같다.

**(2).** $m < n$이면 정칙점과 정칙값의 (2)에 의해 $y \notin f(M)$이다. $m = n$이면 (1)에 의해 $S$는 $0$차원 다양체이고, $M$이 콤팩트이면 (3)에 의해 $S$도 콤팩트이므로 ℝᴺ 안의 매끄러운 다양체의 (1)의 (ii)에 의해 유한하다.

**(3).** $f$는 연속이고 $\{y\}$는 $P$에서 닫힌집합이므로 $S$는 $M$에서 닫힌집합이다. $M$이 콤팩트이면 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (1)을 쓴다.

**(4).** $f$의 정칙점 전체의 집합 $M_0$는 정칙점과 정칙값의 (1)에 의해 $M$에서 열린집합이고, 따라서 $m$차원 다양체이다. $x \in M_0$이면 $T_xM_0 = T_xM$이고 $d_x(f|_{M_0}) = d_xf$이므로 $f|_{M_0}$의 모든 점은 정칙점이고, $S_0 = (f|_{M_0})^{-1}(y)$이다. (1)을 $f|_{M_0}$에 쓴다.
:::

## 예시와 반례

:::example[구면 위의 높이]
$M = \{x \in \mathbb{R}^3 : \lVert x \rVert = 1\}$은 $x$에서의 값이 $\lVert x \rVert^2 - 1$인 함수의 정칙값 $0$의 역상이므로 $2$차원 다양체이고 $T_xM = \{v : \langle x, v \rangle = 0\}$입니다. $M$ 위의 높이 $g(x) = x_3$에서 $d_xg(v) = v_3$이고, 이것이 $T_xM$에서 $0$인 것은 정확히 $e_3$이 $T_xM$에 수직일 때, 곧 $x = \pm e_3$일 때입니다. 따라서 $-1 < c < 1$이면 $c$는 정칙값이고 역상은 $1$차원 다양체인 위도의 원입니다. $c = \pm 1$은 임계값이고 역상은 한 점입니다. $|c| > 1$이면 역상이 공집합이고 $c$는 정칙값입니다.
:::

:::counterexample[임계값의 역상은 다양체일 수도 아닐 수도 있다]
$\mathbb{R}^2$ 위의 $g(x) = x_1x_2$의 임계점은 원점뿐이고 임계값 $0$의 역상은 두 직선의 합집합입니다. 이것은 원점을 지나는 두 방향의 속도를 모두 가지면서 열린집합이 아니므로 다양체가 아닙니다. 한편 $h(x) = x_1^2$의 임계값 $0$의 역상은 직선이므로 $1$차원 다양체입니다. 차원도 정칙값일 때의 $2 - 1$과 같습니다. (1)은 정칙값에 대해서만 말하고, 임계값의 역상에 대해서는 어느 쪽도 말하지 않습니다.
:::

:::counterexample[임계값의 역상은 차원이 다른 다양체일 수도 있다]
$\mathbb{R}^2$ 위의 $g(x) = x_1^2 + x_2^2$에서 $0$은 임계값이고 역상은 한 점, 곧 $0$차원 다양체입니다. 방정식은 하나인데 차원은 둘이 줄었습니다. $c > 0$이면 $c$는 정칙값이고 역상은 $1$차원 다양체인 원입니다.
:::

## 확인 질문

:::check[$f$가 매끄러운 미분동형이면 (1)은 무엇을 말하는가?]
모든 $y \in P$가 정칙값이고 $m = n$이므로 역상 $S$는 $0$차원 다양체입니다. 실제로 $S$는 한 점 집합입니다. $T_xS = \{0_{\mathbb{R}^N}\}$이고 $d_xf$는 동형사상이므로 $\operatorname{Ker} d_xf$도 $\{0_{\mathbb{R}^N}\}$입니다.
:::

:::check[$g : \mathbb{R}^3 \to \mathbb{R}$의 정칙값 $c$의 역상이 공집합이 아니면 그 차원은 얼마인가? 역상이 콤팩트여야 하는가?]
차원은 $3 - 1 = 2$입니다. 콤팩트일 필요는 없습니다. $g(x) = x_3$이면 모든 실수가 정칙값이고 역상은 평면입니다. (3)에 의해 역상은 $\mathbb{R}^3$에서 닫혀 있지만 유계가 아닐 수 있습니다.
:::
