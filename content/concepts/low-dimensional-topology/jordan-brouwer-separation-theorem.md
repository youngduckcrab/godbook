---
title: 매끄러운 초곡면의 조르당–브라우어 분리 정리
title_en: "Jordan–Brouwer Separation Theorem for Smooth Hypersurfaces"
aliases: ["조르당–브라우어 분리 정리", "초곡면의 안쪽 영역과 바깥쪽 영역", "Jordan-Brouwer separation theorem", "Jordan–Brouwer theorem"]
kind: theorem
field: low-dimensional-topology
msc: ["57R35", "57N35"]
level: undergrad
summary: "유클리드 공간 안의 콤팩트 연결 초곡면은 나머지 공간을 유계인 안쪽 영역과 유계가 아닌 바깥쪽 영역의 두 조각으로 나누고, 두 조각의 공통 경계가 된다. 한 점에서 쏜 반직선이 초곡면을 홀수 번 만나는지 짝수 번 만나는지로 그 점이 어느 쪽에 있는지 알 수 있다."
requires: [smooth-manifold-in-rn, tangent-space-of-a-manifold, manifold-with-boundary, smooth-map-on-a-subset, regular-value-of-a-smooth-map, mod-2-winding-number, unit-sphere-in-rn, connected-component, interior-and-closure, boundary, total-derivative, dense-subset, heine-borel-in-rn, components-of-a-manifold, convex-set, continuous-image-of-connected, connected-space, boundary-closure-and-cluster-points, injective-iff-surjective-equal-dimension, preimage-of-a-regular-value, mod-2-degree, orthogonal-complement, derivative-of-a-map-between-manifolds, sard-theorem-for-manifolds, locally-constant-function, sphere-is-simply-connected, continuous-image-of-path-connected, path-connected-space, cauchy-schwarz-inequality, smooth-homotopy]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "§12.2, Proposition 12.2, p. 216"
    checked: original
    note: "Proposition 12.2 의 (2)가 유클리드 공간의 경우이고, 여집합의 성분이 둘이라는 것과 그 가운데 하나의 폐포가 콤팩트이며 그 경계가 초곡면이라는 것을 말한다. 이 항목의 (1)과, D ∪ M 이 경계가 M 인 콤팩트 다양체라는 (3)의 마지막 문장에 해당한다. 출처는 이것을 구면 안의 초곡면에 대한 (1)에서 이끌어 내고, (1)은 초곡면을 한 번만 가로지르는 닫힌 곡선이 있을 수 없다는 것과 관 근방으로 증명한다. 이 항목은 보르디즘과 관 근방을 쓰지 않고, 펴는 미분동형으로 성분이 많아야 둘임을, 법 2 감음수로 적어도 둘임을 보인다."
  - ref: petrunin-curves-and-surfaces
    loc: "8 Definitions, D Proper, closed, and open surfaces, 8.1 Claim, p.78, surfaces-def.tex:82–87; Appendix A Preliminaries, Jordan's theorem, A.12 Theorem, p.177, prelim.tex:253–258"
    checked: original
    note: "8.1 은 공간 안의 경계 없는 고유 곡면(콤팩트인 것을 포함한다)의 여집합의 연결 성분이 정확히 둘이라는 것이고, 매끄러움을 가정하지 않으며 증명은 싣지 않고 알렉산더 쌍대성을 가리킨다. A.12 는 평면의 단순 닫힌 곡선에 대한 조르당 정리이다. (1)은 매끄러운 콤팩트 초곡면일 때 이것을 모든 차원에서 말한 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
다양체와 접공간 $T_yM$은 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]와 [[tangent-space-of-a-manifold|다양체의 접공간]]의 것이고, 경계가 있는 다양체와 $\operatorname{bdry}$, 바깥쪽 벡터는 [[manifold-with-boundary|경계가 있는 다양체]], 매끄러운 사상은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], 정칙값은 [[regular-value-of-a-smooth-map|정칙점과 정칙값]], 법 2 감음수 $W_2$는 [[mod-2-winding-number|법 2 감음수]]의 것이다. $\mathbb{S}^{n-1}$과 $\rho(v) = \lVert v \rVert^{-1}v$는 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]], 연결 성분은 [[connected-component|연결 성분]], 폐포 $\overline{A}$는 [[interior-and-closure|내부와 폐포]], 위상 경계 $\partial A$는 [[boundary|경계]]의 것이다.

$n \ge 2$는 정수이고, $M \subseteq \mathbb{R}^n$은 공집합이 아닌 콤팩트 연결 $n - 1$차원 다양체이다. $i_M : M \to \mathbb{R}^n$은 포함사상이다. $x \in \mathbb{R}^n - M$이면 $h_x : M \to \mathbb{S}^{n-1}$을 $h_x(y) = \rho(y - x)$로 정한다. $W_2(i_M, x)$는 $h_x$의 법 2 차수이다. 다음이 성립한다.

1. (성분은 둘) $\mathbb{R}^n - M$의 연결 성분은 정확히 두 개이고 둘 다 $\mathbb{R}^n$의 열린집합이다. 하나는 유계이고 다른 하나는 유계가 아니다. 유계인 것을 $M$의 **안쪽 영역**이라 하고 $D$로, 유계가 아닌 것을 **바깥쪽 영역**이라 하고 $E$로 쓴다.
2. (공통 경계) $\partial D = \partial E = M$이고, $\overline{D} = D \cup M$, $\overline{E} = E \cup M$이다.
3. (양쪽을 가르는 함수) 모든 $q \in M$에 대하여 $q$를 품는 열린집합 $U \subseteq \mathbb{R}^n$과 매끄러운 함수 $g : U \to \mathbb{R}$가 있어, $U \cap M$에서는 $g = 0$, $U \cap D$에서는 $g > 0$, $U \cap E$에서는 $g < 0$이고, 모든 $x \in U$에서 [[total-derivative|전미분]] $Dg(x)$는 영사상이 아니다. 따라서 $D \cup M$은 경계가 있는 콤팩트 $n$차원 다양체이고 $E \cup M$은 경계가 있는 $n$차원 다양체이며, 둘 다 경계가 $M$이다.
4. (바깥쪽 단위 법벡터) $q \in M$마다 $T_qM$의 모든 벡터와 직교하고 길이가 $1$이며 $q$에서 $D \cup M$의 바깥쪽 벡터인 $\nu(q) \in \mathbb{R}^n$이 정확히 하나 있다. $q$에서의 값이 $\nu(q)$인 사상 $\nu : M \to \mathbb{S}^{n-1}$은 매끄럽다. $-\nu(q)$는 $E \cup M$의 바깥쪽 벡터이다. 또 양수 $\delta$가 있어 $0 < t < \delta$인 모든 $t$에서 $q + t\nu(q) \in E$이고 $q - t\nu(q) \in D$이다.
5. (감음수로 구별하기) $x \in D$이면 $W_2(i_M, x) = 1$이고, $x \in E$이면 $W_2(i_M, x) = 0$이다.
6. (반직선으로 구별하기) $x \in \mathbb{R}^n - M$이고 $v \in \mathbb{S}^{n-1}$이라 하자. $v$가 $h_x$의 정칙값인 것은 정확히, $t > 0$이고 $x + tv \in M$인 모든 $t$에서 $v \notin T_{x + tv}M$일 때이다. 이때 그런 $t$는 유한 개이고, 그 개수는 $x \in D$이면 홀수, $x \in E$이면 짝수이다. $x$를 고정하면 이런 $v$ 전체의 집합은 $\mathbb{S}^{n-1}$에서 [[dense-subset|조밀]]한 열린집합이다.
:::

:::english
Let $n \ge 2$ and let $M \subseteq \mathbb{R}^n$ be a nonempty compact connected $(n-1)$-manifold with inclusion $i_M$. For $x \notin M$ let $h_x(y) = \rho(y - x)$, $h_x : M \to \mathbb{S}^{n-1}$.

1. $\mathbb{R}^n - M$ has exactly two components, both open: a bounded one $D$ (the inside) and an unbounded one $E$ (the outside).
2. $\partial D = \partial E = M$, $\overline{D} = D \cup M$, $\overline{E} = E \cup M$.
3. Every $q \in M$ has an open neighbourhood $U$ with a smooth $g : U \to \mathbb{R}$ that is $0$ on $M$, positive on $D$, negative on $E$, and has nowhere vanishing derivative. Hence $D \cup M$ is a compact $n$-manifold with boundary and $E \cup M$ is an $n$-manifold with boundary, both with boundary $M$.
4. For each $q \in M$ there is exactly one unit vector $\nu(q)$ orthogonal to $T_qM$ and pointing out of $D \cup M$. The map $\nu : M \to \mathbb{S}^{n-1}$ is smooth, $-\nu(q)$ points out of $E \cup M$, and for small $t > 0$ we have $q + t\nu(q) \in E$ and $q - t\nu(q) \in D$.
5. $W_2(i_M, x)$ is $1$ for $x \in D$ and $0$ for $x \in E$.
6. A vector $v \in \mathbb{S}^{n-1}$ is a regular value of $h_x$ exactly when $v \notin T_{x+tv}M$ for all $t > 0$ with $x + tv \in M$. Then the number of such $t$ is finite, odd if $x \in D$ and even if $x \in E$. For fixed $x$ such $v$ form a dense open subset of $\mathbb{S}^{n-1}$.
:::

## 직관

종이에 복잡하게 구불거리는 닫힌 곡선을 그리고 점을 하나 찍습니다. 점이 곡선 안에 있는지 밖에 있는지 알아내는 방법이 있습니다. 점에서 아무 쪽으로나 곧게 선을 그어 나가면서 곡선을 몇 번 건너는지 셉니다. 한 번 건널 때마다 안과 밖이 바뀌고, 충분히 멀리 가면 밖입니다. 그러므로 건넌 횟수가 홀수이면 안, 짝수이면 밖입니다. (6)이 이 방법입니다. 다만 선이 곡선에 스치기만 하는 방향은 빼야 하고, 정칙값이라는 조건이 그런 방향을 뺍니다.

이 방법이 정리의 증명이기도 합니다. 문제는 처음부터 안과 밖이 있다고 믿으면 안 된다는 것입니다. 횟수의 짝홀이 방향을 고르는 데 따르지 않는다는 것을 먼저 알아야 하는데, 그것을 말해 주는 것이 법 2 차수입니다. 점에서 초곡면을 바라보는 방향의 법 2 차수는 점이 초곡면을 건너지 않는 한 바뀌지 않고, 한 번 건너면 바뀝니다. 그래서 여집합은 적어도 두 조각입니다.

많아야 두 조각이라는 것은 다른 이유에서 나옵니다. 초곡면의 한 점 바로 옆에는 두 쪽밖에 없습니다. 어느 조각이든 초곡면에 닿아 있고, 한 점에서 닿으면 이웃한 점에서도 닿습니다. 초곡면이 연결이므로 모든 조각이 초곡면의 모든 점에 닿고, 한 점 옆의 두 쪽을 나누어 가질 수 있는 조각은 둘뿐입니다.

$n = 2$이면 $M$은 콤팩트 연결 $1$차원 다양체이므로 원과 미분동형인 닫힌 곡선이고([[closed-one-manifold-is-a-circle|경계가 없는 콤팩트 연결 1차원 다양체]]), (1)과 (2)는 [[jordan-curve-theorem|조르당 곡선 정리]]에 들어 있습니다. 그 정리는 연속이기만 한 곡선도 다루지만 평면에서만 말합니다. 여기서는 매끄럽다고 가정하는 대신 모든 차원을 한꺼번에 다룹니다. 안쪽 영역은 그 정리의 "안쪽"과 같은 뜻이고, 다양체의 경계점에서 말하는 안쪽 벡터와는 다른 말입니다.

## 증명

:::idea
펴는 미분동형으로 $M$의 점 근방이 두 쪽으로 나뉜 것을 보고, $M$의 연결성으로 성분이 많아야 둘임을 얻는다. $h_x$의 정칙값 $v$ 가운데 $M$을 만나는 방향을 하나 잡아, 반직선 위에서 첫 교점을 막 지난 점으로 옮기면 교점이 하나 줄어 법 2 감음수가 바뀐다. 따라서 성분은 적어도 둘이다.
:::

:::hint
$q \in M$의 작은 근방에서 $M$을 뺀 집합은 연결집합 두 개로 나뉜다. $\mathbb{R}^n - M$의 성분이 그 가운데 하나와 만나면 어떻게 되는가?
:::

:::hint
$y = x + tv$이고 $t > 0$이면 $d_yh_x$의 핵은 $T_yM$과 직선 $\mathbb{R}v$의 교집합이다. $x$를 $x + sv$로 바꾸면 이 조건은 어떻게 달라지는가?
:::

:::proof
$M$은 콤팩트이므로 $\mathbb{R}^n$에서 닫혀 있고 유계이다([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)). 따라서 $\mathbb{R}^n - M$은 열린집합, 곧 $n$차원 다양체이고(매끄러운 다양체의 (1)의 (i)), 그 연결 성분은 열린집합이다([[components-of-a-manifold|다양체의 연결 성분]]의 (2)). "매끄러운 다양체"는 ℝᴺ 안의 매끄러운 다양체 항목을, 아래에서 "경계 다양체"는 경계가 있는 다양체 항목을 가리킨다.

**가. 두 쪽.** $q \in M$이라 하자. $q$에서 $M$을 $n - 1$차원으로 펴는 미분동형 $\Phi : W \to W'$을 잡으면 $x \in W$가 $M$에 드는 것은 정확히 $\Phi(x)_n = 0$일 때이다. $B(\Phi(q), r) \subseteq W'$인 $r > 0$을 잡고
$$
\begin{aligned}
U &= \Phi^{-1}(B(\Phi(q), r)), \\
g(x) &= \Phi(x)_n \quad (x \in U), \\
V_+ &= \{x \in U : g(x) > 0\}, \\
V_- &= \{x \in U : g(x) < 0\}
\end{aligned}
$$
로 둔다. $U$는 $q$를 품는 열린집합이고 $g$는 매끄러우며, $D\Phi(x)$가 동형사상이므로 $Dg(x)$는 영사상이 아니다. $U \cap M = \{x \in U : g(x) = 0\}$이다. $V_+$는 공과 반공간의 교집합인 볼록집합의 $\Phi^{-1}$에 의한 상이므로 연결이다([[convex-set|볼록집합]]의 (5), [[continuous-image-of-connected|연결공간의 연속 상]]의 (2)). $V_-$도 같다. $p \in U \cap M$이면 충분히 작은 모든 $s > 0$에서 $\Phi(p) + se_n$과 $\Phi(p) - se_n$이 공에 들므로, $p$의 모든 근방은 $V_+$와도 $V_-$와도 만난다. 곧
$$
U \cap M \subseteq \overline{V_+} \cap \overline{V_-}
$$
이고, 특히 $V_+$와 $V_-$는 공집합이 아니다.

**나. 성분은 많아야 둘이고, 경계는 $M$이다.** $A$를 $\mathbb{R}^n - M$의 성분이라 하자. $A \cup M$의 여집합은 다른 성분들의 합집합이므로 열려 있고, 따라서 $\overline{A} \subseteq A \cup M$이다. $A$는 공집합이 아닌 열린집합이고 $M \ne \emptyset$이므로 $A \ne \mathbb{R}^n$이다. $\mathbb{R}^n$은 연결이므로(볼록집합의 (5)) $A$는 닫힌집합이 아니다([[connected-space|연결공간]]의 (1)). 따라서 $\overline{A} \cap M \ne \emptyset$이다.

$p \in \overline{A} \cap M$이라 하고 $q = p$로 가의 $U$, $V_+$, $V_-$를 잡자. $A$는 $U$와 만나고 $A \cap M = \emptyset$이므로 $V_+$나 $V_-$와 만난다. 만나는 쪽을 $V$라 하면 $V$는 $\mathbb{R}^n - M$의 연결 부분집합이므로 $V \subseteq A$이다(연결 성분의 (2)). 가에 의해 $U \cap M \subseteq \overline{V} \subseteq \overline{A}$이다. 따라서 $\overline{A} \cap M$은 $M$에서 열려 있고, 닫혀 있기도 하다. $M$은 연결이므로 $\overline{A} \cap M = M$이다. 이제 $\overline{A} = A \cup M$이고, $A$가 열려 있으므로 $\partial A = \overline{A} - A = M$이다([[boundary-closure-and-cluster-points|경계·폐포·집적점의 관계]]의 (3)).

또 이 논법은 모든 $q \in M$에서 $A$가 $q$의 두 쪽 $V_+$, $V_-$ 가운데 적어도 하나를 포함한다는 것을 보인다. 서로 다른 성분은 만나지 않으므로 성분은 많아야 두 개이다.

**다. 정칙값의 뜻.** $x \notin M$이라 하자. 노름의 제곱이 $\langle z, z \rangle$이므로, $z \ne 0$에서 $\rho$의 전미분은
$$
\begin{aligned}
&D\rho(z)w = \lVert z \rVert^{-1} \\
&\quad \cdot \bigl(w - \langle \rho(z), w \rangle\rho(z)\bigr)
\end{aligned}
$$
이다. 이것이 영벡터인 것은 정확히 $w$가 $\rho(z)$의 실수배일 때이다. $y \in M$이고 $u = h_x(y)$라 하면 $d_yh_x$는 $D\rho(y - x)$를 $T_yM$으로 제한한 것이므로 그 핵은 $T_yM \cap \mathbb{R}u$이다. $T_yM$과 $T_u\mathbb{S}^{n-1}$은 모두 $n - 1$차원이므로 $d_yh_x$가 전사인 것은 단사인 것과 같고([[injective-iff-surjective-equal-dimension|차원이 같은 공간 사이의 선형사상]]), 이것은 $u \notin T_yM$이라는 것이다. $v \in \mathbb{S}^{n-1}$에 대하여 $h_x(y) = v$인 것은 정확히 $y = x + tv$인 $t > 0$이 있을 때이다. 이로부터 (6)의 첫 주장이 나온다. $v$가 $h_x$의 정칙값이면 $M$이 콤팩트이고 두 차원이 같으므로 $h_x^{-1}(v)$는 유한집합이고([[preimage-of-a-regular-value|정칙값의 역상]]의 (2)), 그 원소의 개수는 $x + tv \in M$인 $t > 0$의 개수이며 $W_2(i_M, x)$와의 차가 짝수이다([[mod-2-degree|법 2 차수]]의 정의).

**라. 성분은 적어도 둘이다.** $q \in M$을 잡고 가의 $U$, $g$를 쓰자. $T_qM = \operatorname{Ker} Dg(q)$이다(다양체의 접공간의 (3)). $T_qM$은 $n - 1$차원이므로 $T_qM$과 직교하는 단위벡터 $u$가 있고([[orthogonal-complement|직교 여공간]]의 (4)), $u \notin T_qM$이므로 $Dg(q)u \ne 0$이다. $s$에서의 값이 $g(q - su)$인 함수는 $s = 0$에서 값이 $0$이고 미분계수가 $-Dg(q)u \ne 0$이므로, 충분히 작은 $s > 0$에서 $0$이 아니다. 그런 $s$를 하나 잡아 $x = q - su$로 두면 $x \notin M$이고 $h_x(q) = u$이다.

$u \notin T_qM$이므로 다에 의해 $d_qh_x$는 동형사상이고, $q$를 품고 $M$에서 열린 어떤 $M_0$에 대하여 $h_x(M_0)$는 $\mathbb{S}^{n-1}$에서 열려 있다([[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (5)). 정칙값은 조밀하므로([[sard-theorem-for-manifolds|정칙값은 조밀하다]]의 (3)) $h_x$의 정칙값 $v \in h_x(M_0)$가 있다. $x + tv \in M$인 $t > 0$을 작은 것부터 $t_1 < \cdots < t_r$라 하면 $r \ge 1$이다. $r \ge 2$이면 $t_1 < t < t_2$인 $t$를, $r = 1$이면 $t > t_1$인 $t$를 잡고 $x'' = x + tv$로 두자. $x'' \notin M$이다. $s > 0$이고 $x'' + sv \in M$인 것은 정확히 $t + s$가 $t_2, \dots, t_r$ 가운데 하나일 때이고, 그런 점 $y$에서 $v \notin T_yM$이다. 다에 의해 $v$는 $h_{x''}$의 정칙값이고 교점은 $r - 1$개이다. $r$와 $r - 1$의 짝홀이 다르므로
$$
W_2(i_M, x) \ne W_2(i_M, x'')
$$
이다. $W_2(i_M, \cdot)$는 $\mathbb{R}^n - M$에서 국소 상수이고(법 2 감음수의 (1)) 국소 상수 함수는 성분 위에서 상수이므로([[locally-constant-function|국소 상수 함수]]의 (2)), $x$와 $x''$은 서로 다른 성분에 든다. 나와 합치면 성분은 정확히 두 개이고, $W_2(i_M, \cdot)$는 한 성분에서 $1$, 다른 성분에서 $0$이다.

**마. 유계인 성분.** $M \subseteq C(0, R)$인 $R > 0$을 잡고 $O = \{x \in \mathbb{R}^n : \lVert x \rVert > R\}$라 하자. 반지름이 $2R$인 구면 $S$는 $\mathbb{S}^{n-1}$의 연속 상이고 $n - 1 \ge 1$이므로 경로연결이다([[sphere-is-simply-connected|구면의 단일연결]]의 (1), [[continuous-image-of-path-connected|경로연결 집합의 연속 상]]의 (1)). $x \in O$에서 $2R\rho(x) \in S$로 가는 선분 위의 점의 노름은 $\lVert x \rVert$와 $2R$ 사이에 있으므로 이 선분은 $O$에 든다. 따라서 $O$는 경로연결이고 연결이다([[path-connected-space|경로연결 공간]]의 (3)). $O$는 $\mathbb{R}^n - M$의 한 성분에 포함되고, 그 성분은 유계가 아니다. 이것을 $E$라 하면 다른 성분 $D$는 $C(0, R)$에 포함되므로 유계이다. (1)이 증명되었고, (2)는 나이다.

$x \in O$라 하자. $y \in M$이면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해
$$
\begin{aligned}
\langle y - x, x \rangle &\le \lVert y \rVert\,\lVert x \rVert - \lVert x \rVert^2 \\
&< 0
\end{aligned}
$$
이고 $\langle \rho(x), x \rangle = \lVert x \rVert > 0$이므로 $h_x(y) \ne \rho(x)$이다. $h_x$는 전사가 아니므로 $W_2(i_M, x) = 0$이다(법 2 차수의 (5)). $O \subseteq E$이므로 $E$에서 $W_2 = 0$이고, 라에 의해 $D$에서 $W_2 = 1$이다. 이것이 (5)이다. (6)의 개수에 관한 주장은 (5)와 다에서 나온다. $M$이 콤팩트이므로 $h_x$의 정칙값 전체의 집합은 조밀한 열린집합이다(정칙값은 조밀하다의 (3)).

**(3).** $q \in M$이라 하고 가의 $U$, $g$를 잡자. 나에 의해 $D$와 $E$는 각각 $V_+$, $V_-$ 가운데 적어도 하나를 포함하고, $D \cap E = \emptyset$이므로 하나씩 포함한다. 필요하면 $g$를 $-g$로 바꾸어 $V_+ \subseteq D$, $V_- \subseteq E$라 하자. 그러면 $U \cap D = V_+$이고 $U \cap E = V_-$이다. 이것이 앞의 주장이다.

$0$은 $n$차원 다양체 $U$ 위의 $g$의 정칙값이고 $U \cap (D \cup M) = \{x \in U : g(x) \ge 0\}$이므로, 경계 다양체의 (8)에 의해 이것은 경계가 있는 $n$차원 다양체이고 그 경계는 $U \cap M$이다. $D$의 점은 열린집합 $D$를 근방으로 갖는다. 경계 다양체의 (2)의 (ii)에 의해 $D \cup M$은 경계가 있는 $n$차원 다양체이고 경계는 $M$이다. $-g$를 쓰면 $E \cup M$도 같다. $D \cup M = \overline{D}$는 닫혀 있고 유계이므로 콤팩트이다.

**(4).** $q \in M$이고 $U$, $g$가 (3)의 것이라 하자. $x \in U$에서
$$
a(x) = (D_1g(x), \dots, D_ng(x))
$$
로 두면 $a : U \to \mathbb{R}^n$은 매끄럽고 영벡터를 값으로 갖지 않으며 $Dg(x)w = \langle a(x), w \rangle$이다. $x \in U \cap M$이면 $T_xM = \operatorname{Ker} Dg(x)$는 $a(x)$와 직교하는 벡터 전체이므로, $T_xM$과 직교하는 단위벡터는 $\rho(a(x))$와 $-\rho(a(x))$ 둘뿐이다. 경계 다양체의 (8)에 의해 $w$가 $D \cup M$의 바깥쪽 벡터인 것은 정확히 $\langle a(x), w \rangle < 0$일 때이므로, 둘 가운데 바깥쪽인 것은 $\nu(x) = -\rho(a(x))$ 하나이다. $\nu$는 $U \cap M$에서 $-\rho \circ a$와 같으므로 매끄럽고([[smooth-homotopy|매끄러운 호모토피]]의 (4)의 (i)), $q$는 아무 점이었으므로 $\nu : M \to \mathbb{S}^{n-1}$은 매끄럽다. $-\nu(x)$가 $E \cup M$의 바깥쪽 벡터라는 것은 같은 판정을 $-g$에 쓴 것이다. 끝으로 $t$에서의 값이 $g(q + t\nu(q))$인 함수는 $t = 0$에서 값이 $0$이고 미분계수가 $\langle a(q), \nu(q) \rangle = -\lVert a(q) \rVert < 0$이다. 따라서 $0 < t < \delta$이면 $g(q + t\nu(q)) < 0$이고 $g(q - t\nu(q)) > 0$인 $\delta > 0$이 있다. (3)에 의해 이때 $q + t\nu(q) \in E$, $q - t\nu(q) \in D$이다.
:::

## 예시와 반례

:::example[구면]
$M = \mathbb{S}^{n-1}$이면 $D = \{x : \lVert x \rVert < 1\}$, $E = \{x : \lVert x \rVert > 1\}$이고 $\nu(q) = q$입니다. $D$의 점에서 출발하는 반직선은 $M$을 꼭 한 번 만납니다. $E$의 점에서 출발하는 반직선은 만나지 않거나, 스치거나, 두 번 만납니다.
:::

:::counterexample[스치는 반직선은 셀 수 없다]
$M = \mathbb{S}^1$, $x = (-2, 1)$, $v = (1, 0)$이라 합시다. $x$는 원 밖에 있지만 반직선은 $(0, 1)$에서 원을 딱 한 번 만납니다. $T_{(0, 1)}\mathbb{S}^1$은 $v$의 실수배 전체이므로 $v$는 $h_x$의 정칙값이 아니고, (6)은 이 방향에 대해 아무 말도 하지 않습니다. $v$를 조금만 기울이면 교점은 $0$개나 $2$개가 됩니다.
:::

:::counterexample[연결이 아니면 성분이 더 많을 수 있다]
$M$이 원점을 중심으로 하고 반지름이 $1$과 $2$인 두 구면의 합집합이면 $\mathbb{R}^n - M$의 성분은 세 개입니다. 가운데 껍질 $\{x : 1 < \lVert x \rVert < 2\}$는 $M$ 전체에 닿지만 안쪽 공은 작은 구면에만 닿습니다. 성분의 폐포가 $M$ 전체를 포함한다는 것이 $M$의 연결성에서 나왔다는 것을 보여 줍니다.
:::

:::counterexample[콤팩트가 아니면 유계인 쪽이 없을 수 있다]
$M = \{x \in \mathbb{R}^n : x_n = 0\}$은 연결 $n - 1$차원 다양체이고 $\mathbb{R}^n - M$의 성분은 두 개이지만, 둘 다 유계가 아닙니다.
:::

## 확인 질문

:::check[$n = 1$은 왜 빼는가?]
연결 $0$차원 다양체 $M$은 한 점입니다. $\mathbb{R}^1$에서 한 점을 빼면 성분은 둘이지만 둘 다 유계가 아니므로 (1)이 거짓입니다. 증명에서는 큰 공의 바깥이 연결이라는 단계가 깨집니다. $n = 1$이면 공의 바깥은 두 조각입니다. 법 2 감음수도 $n \ge 2$에서만 정의했습니다.
:::

:::check[증명에서 성분이 적어도 둘이라는 것을 보일 때 $M$이 연결이라는 것을 썼는가?]
쓰지 않았습니다. 반직선이 첫 교점을 지나면서 법 2 감음수가 바뀐다는 논법은 $M$이 공집합이 아닌 콤팩트 $n - 1$차원 다양체이기만 하면 됩니다. 연결성은 많아야 둘이라는 쪽에만 쓰였습니다.
:::
