---
title: 경계가 있을 때 정칙값의 역상
title_en: "Preimages in a Manifold with Boundary"
aliases: ["경계가 있는 다양체의 정칙값 정리", "preimage theorem for manifolds with boundary"]
kind: theorem
field: low-dimensional-topology
msc: ["57R35", "58C25"]
level: undergrad
summary: "경계가 있는 m차원 다양체 M 에서 n차원 다양체로 가는 매끄러운 사상과 그 경계로의 제한이 모두 y 를 정칙값으로 가지면, y 의 역상은 경계가 있는 m − n차원 다양체이고 그 경계는 역상과 M 의 경계의 교집합이다. 역상의 바깥쪽 벡터는 M 의 바깥쪽 벡터와 같다."
requires: [manifold-with-boundary, smooth-manifold-in-rn, regular-value-of-a-smooth-map, compact-space, invertible-linear-maps, continuous-image-of-compact, compact-subset-of-hausdorff-is-closed, preimage-of-a-regular-value, rank-nullity-theorem]
proof: full
sources:
  - ref: allcock-shivkumar-differential-topology
    loc: "Theorem 2.3.4, p. 22"
    checked: original
    note: "출처의 정리는 과녁의 부분다양체 Z 에 f 와 경계로의 제한이 모두 횡단하면 f⁻¹(Z) 가 경계가 있는 다양체라는 것이다. 이 항목의 (2)는 Z 가 한 점인 경우이고, 역상의 경계와 접공간까지 적는다. 출처의 증명은 과녁의 좌표를 당긴 함수들과 경계에서의 높이를 묶어 국소 좌표로 삼는 것이고, 이 항목은 경계 너머로 늘린 사상의 역상을 쓴다."
  - ref: benedetti-differential-topology
    loc: "Proposition 2.25, p. 63–64"
    checked: original
    note: "출처의 (1)은 경계가 있는 다양체에서 경계가 없는 다양체로 가는 전사인 사상과 그 경계로의 제한이 모두 점마다 미분이 전사이면 역상 Y 가 닫혀 있고 ∂Y = Y ∩ ∂M 이며 차원이 dim M − dim N 인 부분다양체라는 것이다. 이 항목의 (2)는 역상의 점에서만 전사를 요구한다. 경계 너머로 늘린 사상의 역상에서 경계 쪽 좌표가 0 이상인 부분을 잡는 증명의 길도 출처와 같다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
경계가 있는 다양체, 경계 $\operatorname{bdry} M$, 접공간 $T_pM$, 미분 $d_pf$, 안쪽 벡터와 바깥쪽 벡터는 [[manifold-with-boundary|경계가 있는 다양체]]의 것이고, 다양체는 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 것이다. $N$, $N'$은 자연수, $m$, $n$은 $0$ 이상인 정수이고, $M \subseteq \mathbb{R}^N$은 경계가 있는 $m$차원 다양체, $P \subseteq \mathbb{R}^{N'}$은 $n$차원 다양체이며, $f : M \to P$는 매끄럽다. $B = \operatorname{bdry} M$으로 쓴다.

**경계가 있을 때의 정칙점과 정칙값.** $p \in M$에서 $d_pf : T_pM \to T_{f(p)}P$가 전사이면 $p$를 $f$의 **정칙점**, 아니면 **임계점**이라 한다. $y \in P$는 $f^{-1}(y)$의 모든 원소가 정칙점이면 $f$의 **정칙값**, 아니면 $f$의 **임계값**이다. $B = \emptyset$이면 이것은 [[regular-value-of-a-smooth-map|정칙점과 정칙값]]의 것과 같다. $m \ge 1$이면 $B$는 $m - 1$차원 다양체이므로 $f|_B : B \to P$의 정칙점과 정칙값도 정해진다. $m = 0$이면 $B = \emptyset$이고 $P$의 모든 점을 $f|_B$의 정칙값으로 본다.

다음이 성립한다.

1. (정칙점과 임계값)
   - (i) $f$의 정칙점 전체의 집합은 $M$에서 열린집합이다. $M$이 [[compact-space|콤팩트]]이면 $f$의 임계값 전체의 집합은 콤팩트이고 정칙값 전체의 집합은 $P$에서 열린집합이다.
   - (ii) $p \in B$가 $f|_B$의 정칙점이면 $p$는 $f$의 정칙점이고 $m - 1 \ge n$이다.
2. (정칙값의 역상) $m \ge n$이고 $y \in P$가 $f$의 정칙값이면서 $f|_B$의 정칙값이라 하자. 그러면 $S = f^{-1}(y)$는 경계가 있는 $m - n$차원 다양체이고
   $$
   \operatorname{bdry} S = S \cap B
   $$
   이며, 모든 $x \in S$에서 $T_xS = \operatorname{Ker} d_xf$이다. $S$는 $M$에서 닫힌집합이고, $M$이 콤팩트이면 $S$는 콤팩트이다.
3. (바깥쪽) (2)의 가정에서 $x \in \operatorname{bdry} S$이고 $v \in T_xS$이면, $v$가 $S$의 바깥쪽 벡터인 것은 정확히 $v$가 $M$의 바깥쪽 벡터일 때이다. 안쪽 벡터도 같다.
4. (끝의 경우) $y$가 $f$와 $f|_B$의 정칙값이라 하자. $m = n$이면 $S \cap B = \emptyset$이고 $S$는 $0$차원 다양체이며, 여기에 더해 $M$이 콤팩트이면 $S$는 유한집합이다. $m < n$이면 $S = \emptyset$이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be an $m$-dimensional manifold with boundary $B = \operatorname{bdry} M$, let $P \subseteq \mathbb{R}^{N'}$ be an $n$-dimensional manifold and let $f : M \to P$ be smooth. A point $p \in M$ is a **regular point** of $f$ if $d_pf : T_pM \to T_{f(p)}P$ is surjective and a **critical point** otherwise, and $y \in P$ is a **regular value** if all points of $f^{-1}(y)$ are regular and a **critical value** otherwise. For $B = \emptyset$ these are the earlier notions. If $m \ge 1$ they also apply to $f|_B$, since $B$ is an $(m - 1)$-dimensional manifold. If $m = 0$ we count every point of $P$ as a regular value of $f|_B$.

1. (Regular points and critical values) (i) The set of regular points of $f$ is open in $M$. If $M$ is compact, the set of critical values is compact and the set of regular values is open in $P$. (ii) If $p \in B$ is a regular point of $f|_B$, then $p$ is a regular point of $f$ and $m - 1 \ge n$.
2. (Preimage of a regular value) Let $m \ge n$ and let $y \in P$ be a regular value of both $f$ and $f|_B$. Then $S = f^{-1}(y)$ is an $(m - n)$-dimensional manifold with boundary, $\operatorname{bdry} S = S \cap B$, and $T_xS = \operatorname{Ker} d_xf$ for all $x \in S$. The set $S$ is closed in $M$, and compact if $M$ is compact.
3. (Outward vectors) In (2), for $x \in \operatorname{bdry} S$ and $v \in T_xS$, $v$ is outward for $S$ exactly when it is outward for $M$. The same holds for inward vectors.
4. (Extreme cases) Let $y$ be a regular value of $f$ and $f|_B$. If $m = n$, then $S \cap B = \emptyset$ and $S$ is a $0$-dimensional manifold, which is finite if moreover $M$ is compact. If $m < n$, then $S = \emptyset$.
:::

## 직관

경계가 있는 곡면을 방정식 하나로 자르면 보통 양 끝이 있는 곡선이나 닫힌 곡선이 나오고, 끝점은 곡면의 경계 위에 놓입니다. 이 정리는 언제 그렇게 되는지 말합니다. $f$가 $M$에서 정칙인 것만으로는 부족합니다. 자르는 곡선이 경계를 스치듯 닿고 돌아가면, 닿은 점은 곡선의 끝점이 아닌데도 경계 위에 있습니다. $f$를 경계로 제한해도 $y$가 정칙값이라는 조건이 이런 접촉을 막습니다.

차원을 세어 보면 까닭이 보입니다. $\operatorname{Ker} d_xf$는 $m - n$차원이고, 경계 방향의 핵은 $m - 1 - n$차원입니다. 하나가 모자라므로 $S$에는 경계를 가로질러 안쪽으로 떠나는 방향이 있습니다.

## 증명

:::idea
경계점 $x$ 근방에서 늘린 매개화를 쓰고 $f$를 $\{u_1 < 0\}$ 쪽까지 매끄럽게 늘린다. 늘린 사상의 역상 $K$는 경계가 없는 다양체이고, $S$에 해당하는 것은 $K$에서 $u_1 \ge 0$인 부분이다. 경계에서도 정칙값이라는 조건은 $u_1$을 $K$로 제한했을 때 $0$이 정칙값이라는 것을 준다.
:::

:::hint
$A : \mathbb{R}^m \to \mathbb{R}^n$이 선형이고 $\{h : h_1 = 0\}$으로 제한해도 전사라 하자. $\operatorname{Ker} A$에 $h_1 \ne 0$인 벡터가 있는가?
:::

:::proof
**(1)의 (ii).** $T_pB \subseteq T_pM$이고 $d_p(f|_B)$는 $d_pf$를 제한한 것이므로 앞의 것이 전사이면 뒤의 것도 전사이다. $\dim T_pB = m - 1$이므로 $m - 1 \ge n$이다.

**(1)의 (i).** $n = 0$이면 모든 점이 정칙점이다. $n \ge 1$이라 하자. $M - B$의 점에서는 [[regular-value-of-a-smooth-map|정칙점과 정칙값]]의 (1)을 $f|_{M - B}$에 쓴다. $p \in B$가 정칙점이라 하자. $f$의 $p$ 근방에서의 매끄러운 연장 $F$와 $p$ 근방의 늘린 매개화 $\psi$를 잡는다. $u_1 \ge 0$이고 $x = \psi(u) \in M$이면 $T_xM$은 $\psi$의 상 $L$의 접공간에 포함되고 차원이 같으므로 $T_xM = \operatorname{Ran} D\psi(u)$이다. $\theta = F \circ \psi$는 $0_{\mathbb{R}^m}$의 근방에서 매끄럽고, $u_1 \ge 0$이면 $d_xf \circ D\psi(u) = D\theta(u)$이다. $D\theta(0_{\mathbb{R}^m})h_1, \dots, D\theta(0_{\mathbb{R}^m})h_n$이 $T_{f(p)}P$의 기저인 $h_1, \dots, h_n \in \mathbb{R}^m$을 잡고, 여기에 $b_{n+1}, \dots, b_{N'}$을 붙여 $\mathbb{R}^{N'}$의 기저를 만든다. $i \le n$이면 $A(u)e_i = D\theta(u)h_i$, $i > n$이면 $A(u)e_i = b_i$로 정한 선형사상 $A(u)$는 $u$에 대하여 연속이고 $A(0_{\mathbb{R}^m})$은 가역이다. [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (5)에 의해 $0_{\mathbb{R}^m}$에 가까운 $u$에서 $A(u)$는 가역이고, 그러면 $D\theta(u)h_1, \dots, D\theta(u)h_n$은 일차독립이다. 따라서 $u_1 \ge 0$이면 $d_xf$의 상은 $n$차원 이상이고, $T_{f(x)}P$가 $n$차원이므로 $d_xf$는 전사이다. 이런 $x$ 전체는 $p$를 품고 $M$에서 열린집합을 포함한다.

$M$이 콤팩트이면 임계점 전체의 집합은 $M$에서 닫혀 있어 콤팩트이고, 그 $f$에 의한 상인 임계값 전체의 집합은 콤팩트이므로([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)) $P$에서 닫혀 있다([[compact-subset-of-hausdorff-is-closed|하우스도르프 공간의 콤팩트 부분집합]]의 (2)).

**(2).** $f$가 연속이므로 $S$는 $M$에서 닫힌집합이고, $M$이 콤팩트이면 콤팩트이다. $M - B$에서는 [[preimage-of-a-regular-value|정칙값의 역상]]의 (1)에 의해 $S - B$가 $m - n$차원 다양체이고 $S - B$는 $S$에서 열려 있다. $n = 0$이면 $\{y\}$가 $P$에서 열려 있으므로 $S$는 $M$에서 열려 있고, 경계가 있는 다양체의 (2)의 (ii)에 의해 주장이 나온다. $n \ge 1$이고 $x \in S \cap B$라 하자. (1)의 (ii)에 의해 $m - 1 \ge n$이고, 특히 $m \ge 2$이다.

$x$ 근방의 늘린 매개화 $\psi$와 $y$ 근방의 $P$의 국소 매개화 $\varphi : V \to \mathbb{R}^{N'}$을 잡고 $\varphi(c) = y$라 하자. $\hat{f}(u) = \varphi^{-1}(f(\psi(u)))$는 $u_1 \ge 0$이고 $f(\psi(u)) \in \varphi(V)$인 $u$ 전체의 집합 위의 매끄러운 사상이다. 따라서 중심이 $0_{\mathbb{R}^m}$인 열린 공 $B'$과 매끄러운 $\tilde{f} : B' \to \mathbb{R}^n$이 있어, $u \in B'$이고 $u_1 \ge 0$이면 $f(\psi(u)) = \varphi(\tilde{f}(u))$이다. $h_1 \ge 0$인 $h$에 대하여 $u = th$로 두고 $t = 0$에서 미분하면, 그리고 양쪽이 선형이라는 것을 쓰면
$$
\begin{aligned}
&d_xf \circ D\psi(0_{\mathbb{R}^m}) \\
&\quad = D\varphi(c) \circ D\tilde{f}(0_{\mathbb{R}^m})
\end{aligned}
$$
이다. $D\psi(0_{\mathbb{R}^m})$은 $\mathbb{R}^m$을 $T_xM$ 위로, $\{h : h_1 = 0\}$을 $T_xB$ 위로 보낸다. $x$는 $f$와 $f|_B$의 정칙점이고 $D\varphi(c)$는 $\mathbb{R}^n$에서 $T_yP$로의 동형사상이므로, $D\tilde{f}(0_{\mathbb{R}^m})$은 전사이고 $\{h : h_1 = 0\}$으로 제한해도 전사이다. 정칙점과 정칙값의 (1)을 $\tilde{f}$에, 그리고 $w \in \mathbb{R}^{m-1}$에서의 값이 $\tilde{f}(0_{\mathbb{R}^1} \frown w)$인 사상에 쓰면, $B'$을 줄여 모든 $u \in B'$에서 $D\tilde{f}(u)$가 전사이고 $u_1 = 0$인 $u \in B'$에서는 $\{h : h_1 = 0\}$으로 제한해도 전사라고 해도 된다.

$K = \{u \in B' : \tilde{f}(u) = c\}$는 정칙값의 역상의 (1)에 의해 $m - n$차원 다양체이고 $T_uK = \operatorname{Ker} D\tilde{f}(u)$이다. $u \in K$이고 $u_1 = 0$이면 $\{h \in T_uK : h_1 = 0\}$의 차원은 [[rank-nullity-theorem|차원 정리]]에 의해 $m - 1 - n$이고 $\dim T_uK = m - n$이므로, $T_uK$에 $h_1 \ne 0$인 $h$가 있다. 따라서 $u$에서의 값이 $u_1$인 함수 $K \to \mathbb{R}$에서 $0$은 정칙값이고, 경계가 있는 다양체의 (8)에 의해 $K_+ = \{u \in K : u_1 \ge 0\}$은 경계가 있는 $m - n$차원 다양체이며 그 경계는 $\{u \in K : u_1 = 0\}$이다.

$u \in B'$이고 $u_1 \ge 0$이면 $\psi(u) \in S$인 것은 정확히 $\tilde{f}(u) = c$일 때이므로 $\psi(K_+) = S \cap \psi(B')$이고, 이것은 $S$에서 열려 있다. 경계가 있는 다양체의 (7)을 $\psi : K_+ \to \psi(K_+)$에 쓰면 $\psi(K_+)$는 경계가 있는 $m - n$차원 다양체이고 그 경계는 $\psi(K_+) \cap B$이다. $S - B$와 이런 집합들은 $S$에서 열려 있고 $S$를 덮으므로, 경계가 있는 다양체의 (2)의 (ii)에 의해 $S$는 경계가 있는 $m - n$차원 다양체이고 $\operatorname{bdry} S = S \cap B$이다.

$x \in S$이면 $T_xS \subseteq T_xM$이고, $S$ 안의 곡선 위에서 $f$가 상수이므로 $T_xS \subseteq \operatorname{Ker} d_xf$이다. $\dim \operatorname{Ker} d_xf = m - n = \dim T_xS$이므로 둘은 같다.

**(3).** $\operatorname{bdry} S = (f|_B)^{-1}(y)$이므로 정칙값의 역상의 (1)에 의해
$$
\begin{aligned}
&T_x(\operatorname{bdry} S) = \operatorname{Ker} d_x(f|_B) \\
&\quad = T_xB \cap \operatorname{Ker} d_xf \\
&\quad = T_xB \cap T_xS
\end{aligned}
$$
이다. $v$가 $S$의 안쪽 벡터이면 $v$는 $S$의 출발 속도이므로 $M$의 출발 속도이고, $v \in T_xS$이고 $v \notin T_x(\operatorname{bdry} S)$이므로 $v \notin T_xB$이다. 따라서 $v$는 $M$의 안쪽 벡터이다. $-v$에 이것을 쓰면 $S$의 바깥쪽 벡터는 $M$의 바깥쪽 벡터이다. $v \in T_x(\operatorname{bdry} S)$이면 $v \in T_xB$이다. $S$와 $M$에서 각각 세 경우 가운데 정확히 하나만 성립하므로(경계가 있는 다양체의 (6)) 거꾸로도 성립한다.

**(4).** $m = n$이고 $x \in S \cap B$이면 (1)의 (ii)에 의해 $m - 1 \ge m$이 되어 어긋난다. 따라서 $S \cap B = \emptyset$이고, (2)에 의해 $S$는 경계가 공집합인 $0$차원 다양체이다. $M$이 콤팩트이면 $S$는 콤팩트인 $0$차원 다양체이므로 유한하다(ℝᴺ 안의 매끄러운 다양체의 (1)의 (ii)). $m < n$이면 $m$차원 공간에서 $n$차원 공간으로의 전사인 선형사상이 없으므로 $S = \emptyset$이다.
:::

## 예시와 반례

:::example[원판을 자르는 직선]
$M = \{x \in \mathbb{R}^2 : \lVert x \rVert \le 1\}$과 $f(x) = x_1$을 생각합니다. $f$의 모든 점은 정칙점입니다. $B = \mathbb{S}^1$에서 $f|_B$의 임계점은 $T_x\mathbb{S}^1$의 벡터의 첫째 성분이 모두 $0$인 $x = \pm e_1$이고 임계값은 $\pm 1$입니다. $-1 < c < 1$이면 $c$는 둘 모두의 정칙값이고, 역상은 양 끝점이 원 위에 있는 닫힌 선분입니다. 끝점에서 선분을 따라 나가는 벡터는 원판에서도 바깥쪽입니다.
:::

:::counterexample[경계에서 정칙값이라는 조건을 빼면]
$M = \{x \in \mathbb{R}^2 : x_2 \ge 0\}$에서 $f(x) = x_2 - x_1^2$이라 합시다. $M$의 모든 점은 $f$의 정칙점이고 $0$의 역상은 포물선 $x_2 = x_1^2$ 전체입니다. 이 포물선은 경계가 없는 $1$차원 다양체인데 $M$의 경계와 원점에서 만납니다. 그래서 $\operatorname{bdry} S = S \cap B$가 성립하지 않습니다. $f|_B(x) = -x_1^2$에서 원점이 임계점이므로 $0$은 $f|_B$의 정칙값이 아닙니다.
:::

:::counterexample[경계에서 정칙값이 아니면 차원도 다를 수 있다]
같은 $M$에서 $g(x) = x_2 + x_1^2$이라 하면 $M$의 모든 점은 $g$의 정칙점이지만 $0$의 역상은 원점 하나입니다. $2 - 1$차원이 아니라 $0$차원 다양체입니다. 여기서도 원점은 $g|_B$의 임계점입니다.
:::

## 확인 질문

:::check[$f$가 $B$에서 상수이고 그 값이 $y$이며 $B \ne \emptyset$, $n \ge 1$이면 (2)를 $y$에 쓸 수 있는가?]
쓸 수 없습니다. $f|_B$의 미분은 모두 영사상이고 $T_yP$의 차원은 $1$ 이상이므로 $B$의 모든 점이 $f|_B$의 임계점입니다. 이때 $y$는 $f|_B$의 임계값입니다. $P = \mathbb{R}^1$로 볼 때 원판 위의 $1 - \lVert x \rVert^2$과 값 $0$이 그런 예입니다.
:::

:::check[$M$이 콤팩트이고 $m = n + 1$이면 (2)의 $S$는 어떤 집합인가?]
콤팩트인 경계가 있는 $1$차원 다양체이고, 그 경계는 $S \cap B$입니다. $S \cap B$는 $0$차원 다양체이면서 콤팩트이므로 유한집합입니다.
:::
