---
title: 같은 군의 두 조각은 넓이가 같다
title_en: Tiles of the Same Group Have the Same Area
aliases: [Γ-조각, 조각의 넓이와 지표, area of a fundamental domain, area and index of a subgroup, tiles of a discrete group]
kind: theorem
field: geometry
msc: ["20H10", "51M25", "52C20"]
level: undergrad
summary: "군의 원소로 옮긴 것들이 상반평면을 덮고 겹치는 부분의 쌍곡 넓이가 0 인 닫힌집합을 그 군의 조각으로 정의한다. 같은 군의 두 조각은 쌍곡 넓이가 같고, 부분군의 조각의 넓이를 군의 조각의 넓이로 나눈 값은 부분군의 지표임을 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, finite-sum-of-reals, finite-set, subset-of-finite-set, disjoint-union-count, closed-set, interior-and-closure, compact-space, group, subgroup, left-coset, lagrange-theorem, inverse-cosine, fundamental-domain-of-sl2z, hyperbolic-distance, hyperbolic-circles-and-topology, isometries-of-the-half-plane, hyperbolic-area, invariance-of-hyperbolic-area, discrete-group-of-hyperbolic-isometries, dirichlet-domain, dirichlet-domain-examples]
proof: full
sources:
  - ref: girondo-munoz-triangle-groups
    loc: "2 Preliminaries, 식 (1) 앞의 문단, p.4"
    checked: original
    note: "출처는 삼각형군의 부분군의 fundamental domain 을 오른쪽 잉여류의 대표로 옮긴 것의 합집합으로 만들고, 두 영역의 넓이의 비로 지표를 구한다. (3)의 (i)의 증명이 같은 구성을 쓴다. 이 항목은 넓이가 영역을 고르는 것과 무관하다는 것을 (2)에서 먼저 증명하고, 지표가 유한하다는 것을 두 넓이가 있다는 가정에서 얻는다."
  - ref: martelli-geometric-topology
    loc: "3.1.4 Coverings, p.76; 3.2.3 Polygons, Proposition 3.2.9, p.80; 3.4.2 Fundamental domain of manifolds, Proposition 3.4.4, p.91"
    checked: original
    note: "3.1.4 는 고정점 없이 작용하는 이산군과 그 부분군에서 몫다양체의 부피의 비가 지표라고 적고, Proposition 3.4.4 는 fundamental domain 의 부피가 몫다양체의 부피와 같다는 것을 증명한다. 둘을 합치면 고정점이 없는 경우의 (2)와 (3)이 된다. 이 항목은 몫공간을 쓰지 않고 한 조각을 다른 조각으로 잘라 옮겨 비교하며, 고정점이 있는 군도 허락한다. Proposition 3.2.9 는 이상 꼭짓점의 각을 0 으로 세어 다각형의 넓이를 각으로 적고, 예시 '기본 영역의 넓이'의 π/3 이 각이 π/3, π/3, 0 인 경우이다."
  - ref: cohen-introduction-modular-forms
    loc: "6.1 Types of Subgroups, Exercise 6.1 과 그 앞뒤 문단, p.42; 6.2 Modular Forms on Subgroups, p.43–44"
    checked: original
    note: "Exercise 6.1 은 정수 행렬의 군의 covolume 이 π/3 임을 보이라는 연습문제이고, 예시 '기본 영역의 넓이'가 이 값이다. 출처는 가로로 미는 군의 너비 1 인 세로 띠는 부피가 무한하다고 적고, 반례 '쌍곡 넓이를 갖지 않는 조각'이 같은 띠이다. p.43–44 는 오른쪽 잉여류의 대표로 기본 영역을 옮겨 합친 것을 부분군의 기본 영역으로 삼는다. (3)의 (i)의 구성이다."
  - ref: stein-modular-forms
    loc: "3.3.1 Manin’s Trick, Proposition 3.10, p.41–42; 3.8 Exercises, Exercise 3.3, p.60"
    checked: original
    note: "왼쪽 아래 성분이 N 의 배수인 행렬의 군 Γ₀(N) 의 오른쪽 잉여류를 아랫줄 (c : d) 로 분류한다. Exercise 3.3 은 N 이 소수인 경우의 잉여류의 개수를 묻고, 예시 '지표가 3인 부분군'이 N = 2 인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
"이산적으로 작용한다"와 $1$, $\gamma\gamma'$, $\gamma S$는 [[discrete-group-of-hyperbolic-isometries|이산적으로 작용하는 등거리사상의 군]], 쌍곡 넓이 $\operatorname{area}_{\mathfrak{H}}$, $\operatorname{Box}_n$과 "유클리드 넓이가 있다"는 [[hyperbolic-area|쌍곡 넓이]], 디리클레 영역 $\operatorname{Vor}_\Gamma(p)$는 [[dirichlet-domain|디리클레 영역]], 지표 $[\Gamma : \Gamma']$은 [[lagrange-theorem|라그랑주 정리]]의 것이다. $\Gamma$는 $\mathfrak{H}$에 이산적으로 작용하는 $\operatorname{Isom}(\mathfrak{H})$의 부분군이다.

**조각.** $\mathfrak{H}$에서 닫힌집합 $X \subseteq \mathfrak{H}$가 다음 넷을 모두 만족하면 $X$를 **$\Gamma$-조각**($\Gamma$-tile)이라 한다.

- (가) 모든 자연수 $n$에서 $X \cap \operatorname{Box}_n$의 유클리드 넓이가 있다.
- (나) $\mathfrak{H}$의 모든 점이 어떤 $\gamma \in \Gamma$에 대한 $\gamma X$에 든다.
- (다) $\gamma \in \Gamma$, $\gamma \ne 1$이면 $X \cap \gamma X$의 쌍곡 넓이가 $0$이다.
- (라) $\mathfrak{H}$의 콤팩트 부분집합 $K$마다 $\{\gamma \in \Gamma : \gamma X \cap K \ne \emptyset\}$이 유한집합이다.

$\Gamma$-조각이 쌍곡 넓이를 갖는다는 것은 가정하지 않는다. "분할의 조각"과 같은 일상의 말과 구별하여 언제나 군을 붙여 쓴다.

다음이 성립한다.

1. (**예와 콤팩트 집합**)
   - (i) $\Gamma_p = \{1\}$이면 $\operatorname{Vor}_\Gamma(p)$는 $\Gamma$-조각이다.
   - (ii) $X$가 콤팩트이면 (라)는 저절로 성립하고, (가)는 $X$가 쌍곡 넓이를 갖는다는 것과 같다.
2. (**넓이가 같다**) $X$가 쌍곡 넓이를 갖는 $\Gamma$-조각이라 하자.
   - (i) $Y$가 $\mathfrak{H}$에서 닫힌집합이고 (가)와 (다)를 만족하면($Y$를 $X$ 자리에 놓고 읽는다), $Y$는 쌍곡 넓이를 갖고 $\operatorname{area}_{\mathfrak{H}}(Y) \le \operatorname{area}_{\mathfrak{H}}(X)$이다.
   - (ii) $Y$가 $\Gamma$-조각이면 $Y$는 쌍곡 넓이를 갖고
     $$
     \operatorname{area}_{\mathfrak{H}}(Y) = \operatorname{area}_{\mathfrak{H}}(X)
     $$
     이다.
   - (iii) $0 < \operatorname{area}_{\mathfrak{H}}(X)$이고 $\Gamma$는 무한군이다.
3. (**부분군의 지표**) $\Gamma'$이 $\Gamma$의 부분군이고 $X$가 쌍곡 넓이를 갖는 $\Gamma$-조각이라 하자.
   - (i) $\Gamma'$의 지표가 유한하면 $\Gamma'$-조각이 있고, 모든 $\Gamma'$-조각 $X'$은 쌍곡 넓이를 가지며
     $$
     \begin{aligned}
     &\operatorname{area}_{\mathfrak{H}}(X') \\
     &\quad = [\Gamma : \Gamma']\operatorname{area}_{\mathfrak{H}}(X)
     \end{aligned}
     $$
     이다.
   - (ii) 쌍곡 넓이를 갖는 $\Gamma'$-조각이 있으면 $\Gamma'$의 지표는 유한하다. 따라서 이때 (i)의 등식이 성립한다.
   - (iii) 쌍곡 넓이가 $\operatorname{area}_{\mathfrak{H}}(X)$와 같은 $\Gamma'$-조각이 있으면 $\Gamma' = \Gamma$이다.
:::

:::english
The phrase "acts discretely" and the notations $1$, $\gamma\gamma'$, $\gamma S$, the hyperbolic area $\operatorname{area}_{\mathfrak{H}}$, the sets $\operatorname{Box}_n$ and the phrase "has Euclidean area", the Dirichlet domain $\operatorname{Vor}_\Gamma(p)$ and the index $[\Gamma : \Gamma']$ are as in the cited entries. Here $\Gamma$ is a subgroup of $\operatorname{Isom}(\mathfrak{H})$ acting discretely on $\mathfrak{H}$.

**Tiles.** A closed subset $X$ of $\mathfrak{H}$ is called a **$\Gamma$-tile** if it satisfies all of the following.

- (a) $X \cap \operatorname{Box}_n$ has Euclidean area for every natural number $n$.
- (b) Every point of $\mathfrak{H}$ lies in $\gamma X$ for some $\gamma \in \Gamma$.
- (c) If $\gamma \in \Gamma$ and $\gamma \ne 1$, then $X \cap \gamma X$ has hyperbolic area $0$.
- (d) For every compact subset $K$ of $\mathfrak{H}$ the set $\{\gamma \in \Gamma : \gamma X \cap K \ne \emptyset\}$ is finite.

We do not assume that a $\Gamma$-tile has hyperbolic area. The group is always named, to distinguish the term from everyday uses of the word "piece".

The following hold.

1. (**Examples and compact sets**)
   - (i) If $\Gamma_p = \{1\}$, then $\operatorname{Vor}_\Gamma(p)$ is a $\Gamma$-tile.
   - (ii) If $X$ is compact, then (d) holds automatically, and (a) is equivalent to $X$ having hyperbolic area.
2. (**Equal areas**) Let $X$ be a $\Gamma$-tile that has hyperbolic area.
   - (i) If $Y$ is closed in $\mathfrak{H}$ and satisfies (a) and (c) (read with $Y$ in place of $X$), then $Y$ has hyperbolic area and $\operatorname{area}_{\mathfrak{H}}(Y) \le \operatorname{area}_{\mathfrak{H}}(X)$.
   - (ii) If $Y$ is a $\Gamma$-tile, then $Y$ has hyperbolic area and
     $$
     \operatorname{area}_{\mathfrak{H}}(Y) = \operatorname{area}_{\mathfrak{H}}(X).
     $$
   - (iii) $0 < \operatorname{area}_{\mathfrak{H}}(X)$, and $\Gamma$ is infinite.
3. (**The index of a subgroup**) Let $\Gamma'$ be a subgroup of $\Gamma$ and let $X$ be a $\Gamma$-tile that has hyperbolic area.
   - (i) If $\Gamma'$ has finite index, then $\Gamma'$-tiles exist, and every $\Gamma'$-tile $X'$ has hyperbolic area with
     $$
     \begin{aligned}
     &\operatorname{area}_{\mathfrak{H}}(X') \\
     &\quad = [\Gamma : \Gamma']\operatorname{area}_{\mathfrak{H}}(X).
     \end{aligned}
     $$
   - (ii) If some $\Gamma'$-tile has hyperbolic area, then $\Gamma'$ has finite index. Hence the equality in (i) holds in this case.
   - (iii) If some $\Gamma'$-tile has hyperbolic area equal to $\operatorname{area}_{\mathfrak{H}}(X)$, then $\Gamma' = \Gamma$.
:::

## 직관

같은 바닥을 같은 규칙으로 옮겨 까는 두 타일 $X$와 $Y$가 있습니다. $Y$ 한 장을 바닥에 놓으면 그 아래에 깔린 $X$ 타일들의 금이 비쳐 보입니다. 그 금을 따라 $Y$를 자르고, 조각마다 원래의 $X$ 자리로 되돌려 옮깁니다. $Y$끼리 겹치지 않으니 되돌린 조각들도 $X$ 안에서 겹치지 않습니다. 그래서 $Y$의 넓이는 $X$의 넓이를 넘지 못합니다. 두 타일의 구실을 바꾸면 반대쪽 부등식이 나옵니다.

이 논법은 $X$가 덮는다는 것과 $Y$가 겹치지 않는다는 것만 씁니다. (2)의 (i)이 그 반쪽입니다.

군을 부분군으로 줄이면 옮길 수 있는 방법이 줄어드니 타일이 커져야 합니다. 얼마나 커지는지가 지표입니다. 부분군의 오른쪽 잉여류마다 $X$를 한 장씩 옮겨 모으면 부분군의 타일이 되고, 어느 타일을 써도 넓이는 같습니다.

## 증명

:::idea
(2)의 (i)은 $Y \cap \operatorname{Box}_n$을 유한 개의 $\gamma X$로 자르고 $\gamma^{-1}$로 옮겨 $X$ 안에 모은다. (3)은 서로 다른 오른쪽 잉여류의 원소 $g_1, \dots, g_k$로 옮긴 $g_1X, \dots, g_kX$의 합집합에 (2)를 $\Gamma'$에서 쓴다.
:::

:::hint
$\gamma \ne \gamma'$일 때 $\gamma^{-1}Y \cap \gamma'^{-1}Y$의 쌍곡 넓이는 얼마인가?
:::

:::hint
$g$, $g' \in \Gamma$, $\gamma' \in \Gamma'$이고 $\gamma'g' = g$이면 $g$와 $g'$의 오른쪽 잉여류 $\Gamma'g$, $\Gamma'g'$은 어떤 관계인가?
:::

:::proof
$\operatorname{area}_{\mathfrak{H}}$를 $\operatorname{area}$로 줄여 쓴다. "넓이 (1)"은 [[hyperbolic-area|쌍곡 넓이]], "가법 (1)"은 [[invariance-of-hyperbolic-area|쌍곡 넓이의 가법성과 불변]]의 번호이다. 쌍곡 등거리사상은 모두 $h_A$이거나 $\operatorname{ref}_0 \circ h_A$이므로([[isometries-of-the-half-plane|쌍곡 등거리사상 전체]]의 (1), (2)) 가법 (4)를 모든 $f \in \operatorname{Isom}(\mathfrak{H})$에 쓸 수 있다.

먼저 세 가지를 확인해 둔다.

(A) $S$가 (가)를 만족하는 닫힌집합이고 $K$가 쌍곡 넓이를 갖는 콤팩트 부분집합이며 $f \in \operatorname{Isom}(\mathfrak{H})$이면 $f(S) \cap K$는 쌍곡 넓이를 갖는다. $f^{-1}(K)$는 콤팩트이고 가법 (4)에 의해 쌍곡 넓이를 가지며 어떤 $\operatorname{Box}_m$에 포함된다. $S \cap f^{-1}(K)$는 쌍곡 넓이를 갖는 두 집합 $S \cap \operatorname{Box}_m$과 $f^{-1}(K)$의 교집합이므로 쌍곡 넓이를 갖고(넓이 (2), 가법 (1)), 이것을 $f$로 옮긴 것이 $f(S) \cap K$이다.

(B) $S$, $T$가 쌍곡 넓이를 갖는 닫힌집합이고 $S \cap T$가 쌍곡 넓이가 $0$인 닫힌집합에 포함되면 $\operatorname{area}(S \cap T) = 0$이다. $S \cap T$는 가법 (1)에 의해 쌍곡 넓이를 갖고, 가법 (3)의 (i)에 의해 그 값은 $0$ 이하이다.

(C) $S$가 (다)를 만족하고 $g$, $g'$이 $\Gamma$의 서로 다른 원소이면 $gS \cap g'S = g(S \cap g^{-1}g'S)$의 쌍곡 넓이는 $0$이다(가법 (4)).

**1의 증명.** (i) [[dirichlet-domain|디리클레 영역]]의 (1)에 의해 닫힌집합이고, (8), (5), (6), (7)이 차례로 (가), (나), (다), (라)이다.

(ii) (라)는 [[discrete-group-of-hyperbolic-isometries|이산적으로 작용하는 등거리사상의 군]]의 (2)이다. 콤팩트인 $X$는 어떤 $\operatorname{Box}_m$에 포함되므로 (가)이면 $X$의 유클리드 넓이가 있고 넓이 (2)에 의해 쌍곡 넓이를 갖는다. 거꾸로는 쌍곡 넓이의 정의에 들어 있다.

**2의 증명.** (i) 자연수 $n$을 잡고 $K = \operatorname{Box}_n$, $\Phi = \{\gamma \in \Gamma : \gamma X \cap K \ne \emptyset\}$이라 하자. (라)에 의해 $\Phi$는 유한집합이고, $K \ne \emptyset$이므로 (나)에 의해 $\Phi \ne \emptyset$이며 $Y \cap K$는 $\gamma \in \Phi$마다 둔 $Y \cap K \cap \gamma X$의 합집합이다. $Y \cap K$는 (가)와 넓이 (2)에 의해, $\gamma X \cap K$는 (A)에 의해 쌍곡 넓이를 가지므로 그 교집합 $Y \cap K \cap \gamma X$도 쌍곡 넓이를 갖는다.
$$
T_\gamma = \gamma^{-1}(Y \cap K \cap \gamma X)
$$
로 두면 $T_\gamma \subseteq X \cap \gamma^{-1}Y$이고 가법 (4)에 의해 $\operatorname{area}(T_\gamma) = \operatorname{area}(Y \cap K \cap \gamma X)$이다. $\gamma \ne \gamma'$이 $\Phi$의 원소이면 $T_\gamma \cap T_{\gamma'} \subseteq \gamma^{-1}Y \cap \gamma'^{-1}Y$이고, $Y$에 쓴 (C)와 (B)에 의해 $\operatorname{area}(T_\gamma \cap T_{\gamma'}) = 0$이다. 따라서 가법 (2)와 (3)의 (i)에 의해
$$
\begin{aligned}
\operatorname{area}(Y \cap K) &\le \sum_{\gamma \in \Phi} \operatorname{area}(T_\gamma) \\
&= \operatorname{area}\Bigl(\bigcup_{\gamma \in \Phi} T_\gamma\Bigr) \\
&\le \operatorname{area}(X)
\end{aligned}
$$
이다. 여기서 합은 $\Phi$의 원소를 한 번씩 늘어놓아 더한 것이다. $n$은 아무 자연수이므로 넓이 (3)의 (ii)를 $\operatorname{Box}_n$에 쓰면 $Y$는 쌍곡 넓이를 갖고 $\operatorname{area}(Y) \le \operatorname{area}(X)$이다.

(ii) (i)에 의해 $Y$는 쌍곡 넓이를 갖고 $\operatorname{area}(Y) \le \operatorname{area}(X)$이다. $Y$가 쌍곡 넓이를 갖는 $\Gamma$-조각이므로 $X$와 $Y$를 바꾸어 (i)을 쓰면 $\operatorname{area}(X) \le \operatorname{area}(Y)$이다.

(iii) $\operatorname{area}(X) = 0$이라 하자. (i)의 증명에서처럼 $\operatorname{Box}_2$는 유한 개의 $\gamma X \cap \operatorname{Box}_2$의 합집합이고 이들의 넓이는 $0$이므로 가법 (2)에 의해 $\operatorname{area}(\operatorname{Box}_2) \le 0$이다. $\operatorname{Box}_2$의 내부는 공집합이 아니므로 이것은 가법 (5)에 어긋난다. $\Gamma$가 유한군이면 $\mathfrak{H}$는 유한 개의 $\gamma X$의 합집합이고 가법 (2)와 (4)에 의해 쌍곡 넓이를 갖게 되어 넓이 (6)에 어긋난다.

**3의 증명.** $\Gamma'$은 이산적으로 작용한다(이산적으로 작용하는 등거리사상의 군의 (5)). $k$가 자연수이고 $g_1, \dots, g_k \in \Gamma$의 오른쪽 잉여류 $\Gamma'g_1, \dots, \Gamma'g_k$가 서로 다르다고 하자([[left-coset|잉여류]]의 (7)).
$$
Z = g_1X \cup \dots \cup g_kX
$$
로 두면 다음이 성립한다.

- (ㄱ) $Z$는 닫힌집합이고, (C)와 가법 (2), (4)에 의해 쌍곡 넓이를 가지며 $\operatorname{area}(Z) = k\operatorname{area}(X)$이다. 쌍곡 넓이를 가지므로 (가)를 만족한다.
- (ㄴ) $Z$는 $\Gamma'$에 대하여 (다)를 만족한다. $\gamma' \in \Gamma'$, $\gamma' \ne 1$이라 하자. $Z \cap \gamma'Z$는 $g_iX \cap \gamma'g_jX$들의 합집합이다. $g_i = \gamma'g_j$이면 $\Gamma'g_i = \Gamma'g_j$이므로 $i = j$이고 $\gamma' = 1$이 되어 어긋난다. 따라서 $g_i \ne \gamma'g_j$이고 (C)에 의해 이 교집합들의 넓이는 모두 $0$이다. 가법 (2)에 의해 $\operatorname{area}(Z \cap \gamma'Z) = 0$이다.

(i) $m = [\Gamma : \Gamma']$이라 하자. 서로 다른 오른쪽 잉여류도 $m$개이므로([[lagrange-theorem|라그랑주 정리]]의 (4)) $k = m$이고 $\Gamma$가 $\Gamma'g_1, \dots, \Gamma'g_m$의 합집합이 되게 $g_1, \dots, g_m$을 잡는다. $z \in \mathfrak{H}$이면 $z \in \gamma X$인 $\gamma \in \Gamma$가 있고 $\gamma = \gamma'g_i$로 쓰면 $z \in \gamma'g_iX \subseteq \gamma'Z$이다. 곧 (나)가 성립한다. $K$가 콤팩트이고 $\gamma'Z \cap K \ne \emptyset$이면 어떤 $i$에서 $\gamma'g_i \in \{\gamma \in \Gamma : \gamma X \cap K \ne \emptyset\}$이고, $i$마다 이런 $\gamma'$은 유한 개이다. 곧 (라)가 성립한다. (ㄱ), (ㄴ)과 함께 $Z$는 쌍곡 넓이가 $m\operatorname{area}(X)$인 $\Gamma'$-조각이다. (2)의 (ii)를 $\Gamma'$과 $Z$에 쓰면 나머지가 나온다.

(ii) $X'$이 쌍곡 넓이를 갖는 $\Gamma'$-조각이라 하자. 위의 $g_1, \dots, g_k$를 아무렇게나 잡으면, (ㄱ), (ㄴ)과 $\Gamma'$, $X'$, $Z$에 쓴 (2)의 (i)에 의해 $k\operatorname{area}(X) \le \operatorname{area}(X')$이다. (2)의 (iii)에 의해 $\operatorname{area}(X) > 0$이므로 $k$는 $\operatorname{area}(X')/\operatorname{area}(X)$를 넘지 못한다. 따라서 서로 다른 오른쪽 잉여류는 유한 개이고 지표가 유한하다.

(iii) (ii)와 (i)에 의해 $[\Gamma : \Gamma'] = 1$이다. 곧 $\Gamma'$의 왼쪽 잉여류는 $\Gamma'$ 하나뿐이고 $\Gamma' = \Gamma$이다.
:::

## 예시와 반례

:::example[기본 영역의 넓이]
$\Gamma = \{h_A : A \in SL_2(\mathbb{Z})\}$라 합시다. [[dirichlet-domain-examples|디리클레 영역의 예]]의 (1)에 의해 $\mathbf{F} = \operatorname{Vor}_\Gamma(2i)$이므로 (1)의 (i)에 의해 $\mathbf{F}$는 $\Gamma$-조각입니다. $\mathbf{F}$는 $|x| \le \tfrac{1}{2}$에서 $\sqrt{1 - x^2} \le y$인 점의 집합이므로 [[hyperbolic-area|쌍곡 넓이]]의 (5)의 (ii)와 [[inverse-cosine|아크코사인]]의 (6)에 의해
$$
\begin{aligned}
&\operatorname{area}_{\mathfrak{H}}(\mathbf{F}) \\
&\quad = \int_{-1/2}^{1/2} \frac{1}{\sqrt{1 - x^2}}\,dx \\
&\quad = \arccos\Bigl(-\frac{1}{2}\Bigr) - \arccos\frac{1}{2} \\
&\quad = \frac{2\pi}{3} - \frac{\pi}{3} = \frac{\pi}{3}
\end{aligned}
$$
입니다. (2)의 (ii)에 의해 중심을 어디에 잡은 디리클레 영역도, 예컨대 $\operatorname{Vor}_\Gamma(\tfrac{1}{4} + 2i)$도 쌍곡 넓이가 $\pi/3$입니다.
:::

:::example[지표가 3인 부분군]
$\Gamma'$을 왼쪽 아래 성분이 짝수인 $A \in SL_2(\mathbb{Z})$가 주는 $h_A$ 전체의 군이라 합시다. $A$, $B \in SL_2(\mathbb{Z})$의 아랫줄이 $(c, d)$, $(c', d')$이면 $AB^{-1}$의 왼쪽 아래 성분은 $cd' - dc'$입니다. 아랫줄의 두 성분이 모두 짝수일 수는 없으므로, 이것이 짝수인 것은 두 아랫줄의 홀짝이 자리마다 같을 때뿐입니다. 홀짝은 (짝, 홀), (홀, 짝), (홀, 홀)의 세 가지이고 모두 나오므로 지표는 $3$입니다. (3)에 의해 $\Gamma'$-조각의 쌍곡 넓이는 모두 $\pi$입니다.
:::

:::counterexample[덮기만 하고 겹치는 집합]
$\Gamma = \{h_A : A \in SL_2(\mathbb{Z})\}$이고 $Y = \{z \in \mathfrak{H} : |\operatorname{Re} z| \le 1,\ \operatorname{Im} z \ge \tfrac{1}{2}\}$라 합시다. $Y$는 $\mathbf{F}$를 포함하므로 (나)를 만족하지만, $Y$와 $Y$를 $1$만큼 민 것이 $0 \le \operatorname{Re} z \le 1$인 넓은 띠에서 겹치므로 (다)가 깨집니다. $Y$의 쌍곡 넓이는 $4$이고, 이것은 $\pi/3$보다 큽니다.
:::

:::counterexample[쌍곡 넓이를 갖지 않는 조각]
정수만큼 가로로 미는 군에서 띠 $\{z \in \mathfrak{H} : |\operatorname{Re} z| \le \tfrac{1}{2}\}$는 디리클레 영역이므로 조각이지만 쌍곡 넓이를 갖지 않습니다. (2)의 (ii)에 의해 이 군의 조각은 하나도 쌍곡 넓이를 갖지 않습니다.
:::

## 확인 질문

:::check[(2)의 (i)에서 $Y$가 $\mathfrak{H}$를 덮는다는 것을 쓰는가?]
쓰지 않습니다. 덮는다는 것은 $X$에서만 쓰고, $Y$에서는 겹치지 않는다는 것만 씁니다. 그래서 등호는 나오지 않습니다. $Y = \emptyset$도 가정을 만족하고 넓이는 $0$입니다.
:::

:::check[$\Gamma' = \{1\}$이고 $X$가 쌍곡 넓이를 갖는 $\Gamma$-조각이면 $\Gamma'$-조각은 무엇이고, (3)의 (ii)와 어긋나지 않는가?]
$\Gamma'$-조각은 (나)에 의해 $\mathfrak{H}$ 하나뿐입니다. $\mathfrak{H}$는 쌍곡 넓이를 갖지 않으므로 (3)의 (ii)의 가정이 성립하지 않습니다. (2)의 (iii)에 의해 $\Gamma$는 무한군이니 $\{1\}$의 지표가 무한한 것과 맞습니다.
:::
