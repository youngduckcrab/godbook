---
title: 이산적으로 작용하는 등거리사상의 군
title_en: Groups of Hyperbolic Isometries Acting Discretely
aliases: [이산적으로 작용한다, 이산군, 진불연속 작용, properly discontinuous action on the hyperbolic plane, discrete group of isometries]
kind: theorem
field: geometry
msc: ["20H10", "51M10", "57S30"]
level: undergrad
summary: "상반평면의 점마다 그 점을 정해진 거리 안에 두는 원소가 유한 개뿐인 등거리사상의 군을 이산적으로 작용하는 군으로 정의한다. 한 점에서만 확인해도 되고, 콤팩트 집합과 다시 만나는 원소로도, 궤도의 점들이 떨어져 있는지로도 판정할 수 있음을 증명한다. 안정자가 자명한 점이 조밀하게 있음도 보인다."
requires: [real-number-arithmetic, order-properties-of-reals, mathematical-induction, maximum-of-finite-set, finite-set, subset-of-finite-set, image-of-finite-set, disjoint-union-count, metric-space, open-ball, dense-subset, closure-by-neighborhoods, compact-space, group, subgroup, left-coset, group-action, orbit-of-an-action, stabilizer-and-fixed-points, order-of-an-element, hyperbolic-distance, hyperbolic-isometry, hyperbolic-circles-and-topology, hyperbolic-line, hyperbolic-segments-and-rays, isometries-of-the-half-plane, finitely-many-moebius-returns, classification-of-hyperbolic-isometries, elliptic-and-parabolic-isometries, axis-and-translation-length, orientation-reversing-isometries]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "3.1.3 Discrete groups, Proposition 3.1.8, Proposition 3.1.9, Proposition 3.1.10, Example 3.1.12, p.75–76; 4.1.3 Cusps, p.111"
    checked: original
    note: "출처는 n차원 쌍곡공간의 등거리사상의 군이 이산이라고 가정하고, 안정자가 유한하고 궤도가 이산이라는 것(3.1.8), 안정자가 자명한 점이 조밀한 열린집합을 이룬다는 것(3.1.9), 고정점 없이 작용하는 것과 위수가 유한한 원소가 항등원뿐인 것이 같다는 것(3.1.10)을 증명한다. (4)의 (i), (7), (6)이 각각 2차원에서 이에 해당한다. 3.1.9 의 증명은 고정점 집합들이 국소적으로 유한한 부분공간이라는 것에 기대고, 이 항목은 원판 하나와 만나는 고정점 집합이 유한 개임을 센 뒤 그 원판의 중심을 지나는 쌍곡 직선 하나 위에서 점을 찾는다. Example 3.1.12 는 성분이 정수인 행렬이 주는 군이 이산이고 −1/z 가 i 를 고정하여 자유롭게 작용하지 않는다고 적는다. 예시 '성분이 정수인 행렬이 주는 군'과 겹친다. 4.1.3 은 무한원점 하나를 고정하는 포물형 등거리사상들의 이산군을 유클리드 등거리사상의 이산군에서 만들고, 예시 '가로로 밀기'의 군은 그 가장 간단한 경우이다."
  - ref: martelli-geometric-topology
    loc: "1.5.1 Definitions, Exercise 1.5.3, p.33; 1.5.3 Discrete groups, Proposition 1.5.8, p.34"
    checked: original
    note: "Exercise 1.5.3 은 국소 콤팩트 공간에 작용하는 이산군에서 'the action is properly discontinuous' 라는 조건이 콤팩트 집합과 다시 만나는 원소가 유한 개라는 조건과 같다는 연습문제이고, (2)와 같은 종류의 판정이다. Proposition 1.5.8 은 등거리사상의 군이 리 군 Isom(M) 의 이산 부분군인 것과 properly discontinuously 작용하는 것이 같다는 명제이다. 이 항목은 등거리사상의 군에 위상을 주지 않고, 점을 정해진 거리 안에 두는 원소의 개수로 정의한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], 쌍곡 등거리사상 전체의 군 $\operatorname{Isom}(\mathfrak{H})$는 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]], 열린 쌍곡 원판과 닫힌 쌍곡 원판은 [[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]]의 것이다. $\Gamma$가 $\operatorname{Isom}(\mathfrak{H})$의 [[subgroup|부분군]]이면 $\Gamma$는 $\gamma \cdot z = \gamma(z)$로 $\mathfrak{H}$에 작용한다([[group-action|군의 작용]]). 궤도 $\Gamma \cdot p$는 [[orbit-of-an-action|궤도]], 안정자 $\Gamma_p = \{\gamma \in \Gamma : \gamma(p) = p\}$는 [[stabilizer-and-fixed-points|안정자와 고정점]]의 것이다. $\Gamma$의 항등원인 항등함수를 $1$로, 합성 $\gamma \circ \gamma'$을 $\gamma\gamma'$으로 쓰고, $S \subseteq \mathfrak{H}$이면 $\gamma S$는 $\gamma$에 의한 $S$의 상이다. 유한집합은 [[finite-set]], 콤팩트 부분집합은 [[compact-space|열린 덮개와 콤팩트 공간]], 조밀은 [[dense-subset]], 위수는 [[order-of-an-element|원소의 위수]]의 것이다.

**이산적으로 작용하는 군.** $\Gamma$가 $\operatorname{Isom}(\mathfrak{H})$의 부분군이라 하자. $\Gamma$가 $\mathfrak{H}$에 **이산적으로 작용한다**(acts discretely)는 것은 정확히 모든 $p \in \mathfrak{H}$와 모든 실수 $r \ge 0$에서
$$
\{\gamma \in \Gamma : d_{\mathfrak{H}}(p, \gamma(p)) \le r\}
$$
이 유한집합이라는 뜻이다. $\{1\}$과 유한 부분군은 이산적으로 작용한다.

다음이 성립한다. 아래에서 $\Gamma$는 $\operatorname{Isom}(\mathfrak{H})$의 부분군이다.

1. (**한 점으로 판정**) $q \in \mathfrak{H}$이고 모든 실수 $r \ge 0$에서 $\{\gamma \in \Gamma : d_{\mathfrak{H}}(q, \gamma(q)) \le r\}$이 유한집합이면 $\Gamma$는 이산적으로 작용한다.
2. (**콤팩트 집합으로 판정**) $\Gamma$가 이산적으로 작용하는 것은 정확히 $\mathfrak{H}$의 모든 콤팩트 부분집합 $K$에서
   $$
   \{\gamma \in \Gamma : \gamma K \cap K \ne \emptyset\}
   $$
   이 유한집합일 때이다. 이때 $\mathfrak{H}$의 콤팩트 부분집합 $K$, $K'$에 대하여 $\{\gamma \in \Gamma : \gamma K \cap K' \ne \emptyset\}$도 유한집합이다.
3. (**궤도의 간격으로 판정**) $q \in \mathfrak{H}$이고 $\Gamma_q$가 유한집합이며, 실수 $\delta > 0$이 있어 $\Gamma \cdot q$의 서로 다른 두 점 $u$, $v$마다 $d_{\mathfrak{H}}(u, v) \ge \delta$라 하자. 그러면 $\Gamma$는 이산적으로 작용한다.
4. (**한 점의 둘레**) $\Gamma$가 이산적으로 작용하고 $p \in \mathfrak{H}$라 하자.
   - (i) $\Gamma_p$는 유한집합이고, 실수 $\delta > 0$이 있어 $\Gamma \cdot p$의 서로 다른 두 점 $u$, $v$마다 $d_{\mathfrak{H}}(u, v) \ge \delta$이다.
   - (ii) (i)의 $\delta$에 대하여 $0 < s \le \delta/2$이고 $B$가 중심이 $p$이고 반지름이 $s$인 열린 쌍곡 원판이면, $\gamma \in \Gamma$에 대하여 $\gamma B \cap B \ne \emptyset$인 것은 정확히 $\gamma \in \Gamma_p$일 때이고 이때 $\gamma B = B$이다.
5. (부분군과 켤레) $\Gamma$가 이산적으로 작용하면 $\Gamma$의 부분군도 이산적으로 작용하고, $f \in \operatorname{Isom}(\mathfrak{H})$이면 $f\Gamma f^{-1} = \{f\gamma f^{-1} : \gamma \in \Gamma\}$도 이산적으로 작용한다.
6. (**위수가 유한한 원소**) $\Gamma$가 이산적으로 작용하고 $\gamma \in \Gamma$이면, $\gamma$의 위수가 유한한 것은 정확히 $\gamma(z) = z$인 $z \in \mathfrak{H}$가 있을 때이다. 특히 $\Gamma$의 타원형 등거리사상은 모두 위수가 유한하다. 또 모든 $z \in \mathfrak{H}$에서 $\Gamma_z = \{1\}$인 것은 정확히 위수가 유한한 $\Gamma$의 원소가 $1$뿐일 때이다.
7. (**안정자가 자명한 점**) $\Gamma$가 이산적으로 작용하면
   $$
   \{q \in \mathfrak{H} : \Gamma_q = \{1\}\}
   $$
   은 $\mathfrak{H}$의 조밀한 열린집합이다. 특히 모든 열린 쌍곡 원판에 $\Gamma_q = \{1\}$인 점 $q$가 있다.
:::

:::english
Hyperbolic distance $d_{\mathfrak{H}}$, the group $\operatorname{Isom}(\mathfrak{H})$ of all hyperbolic isometries, and open and closed hyperbolic discs are as in the cited entries. If $\Gamma$ is a subgroup of $\operatorname{Isom}(\mathfrak{H})$, then $\Gamma$ acts on $\mathfrak{H}$ by $\gamma \cdot z = \gamma(z)$; the orbit $\Gamma \cdot p$ and the stabilizer $\Gamma_p = \{\gamma \in \Gamma : \gamma(p) = p\}$ are as in the cited entries. We write $1$ for the identity map, the identity element of $\Gamma$, write $\gamma\gamma'$ for the composite $\gamma \circ \gamma'$, and write $\gamma S$ for the image of $S \subseteq \mathfrak{H}$ under $\gamma$.

**Groups acting discretely.** Let $\Gamma$ be a subgroup of $\operatorname{Isom}(\mathfrak{H})$. We say that $\Gamma$ **acts discretely** on $\mathfrak{H}$ if for every $p \in \mathfrak{H}$ and every real $r \ge 0$ the set
$$
\{\gamma \in \Gamma : d_{\mathfrak{H}}(p, \gamma(p)) \le r\}
$$
is finite. The group $\{1\}$ and all finite subgroups act discretely.

The following hold, where $\Gamma$ is a subgroup of $\operatorname{Isom}(\mathfrak{H})$.

1. (**Testing at one point**) If $q \in \mathfrak{H}$ and $\{\gamma \in \Gamma : d_{\mathfrak{H}}(q, \gamma(q)) \le r\}$ is finite for every real $r \ge 0$, then $\Gamma$ acts discretely.
2. (**Testing with compact sets**) $\Gamma$ acts discretely if and only if for every compact subset $K$ of $\mathfrak{H}$ the set
   $$
   \{\gamma \in \Gamma : \gamma K \cap K \ne \emptyset\}
   $$
   is finite. In that case $\{\gamma \in \Gamma : \gamma K \cap K' \ne \emptyset\}$ is also finite for compact subsets $K$, $K'$ of $\mathfrak{H}$.
3. (**Testing by the gaps in an orbit**) Let $q \in \mathfrak{H}$, let $\Gamma_q$ be finite, and suppose that there is a real $\delta > 0$ with $d_{\mathfrak{H}}(u, v) \ge \delta$ for any two distinct points $u$, $v$ of $\Gamma \cdot q$. Then $\Gamma$ acts discretely.
4. (**Around a point**) Let $\Gamma$ act discretely and let $p \in \mathfrak{H}$.
   - (i) $\Gamma_p$ is finite, and there is a real $\delta > 0$ with $d_{\mathfrak{H}}(u, v) \ge \delta$ for any two distinct points $u$, $v$ of $\Gamma \cdot p$.
   - (ii) For $\delta$ as in (i), let $0 < s \le \delta/2$ and let $B$ be the open hyperbolic disc with centre $p$ and radius $s$. For $\gamma \in \Gamma$ we have $\gamma B \cap B \ne \emptyset$ if and only if $\gamma \in \Gamma_p$, and then $\gamma B = B$.
5. (Subgroups and conjugates) If $\Gamma$ acts discretely, then so does every subgroup of $\Gamma$, and so does $f\Gamma f^{-1} = \{f\gamma f^{-1} : \gamma \in \Gamma\}$ for every $f \in \operatorname{Isom}(\mathfrak{H})$.
6. (**Elements of finite order**) If $\Gamma$ acts discretely and $\gamma \in \Gamma$, then $\gamma$ has finite order if and only if $\gamma(z) = z$ for some $z \in \mathfrak{H}$. In particular every elliptic isometry in $\Gamma$ has finite order. Moreover $\Gamma_z = \{1\}$ for all $z \in \mathfrak{H}$ if and only if $1$ is the only element of $\Gamma$ of finite order.
7. (**Points with trivial stabilizer**) If $\Gamma$ acts discretely, then
   $$
   \{q \in \mathfrak{H} : \Gamma_q = \{1\}\}
   $$
   is a dense open subset of $\mathfrak{H}$. In particular every open hyperbolic disc contains a point $q$ with $\Gamma_q = \{1\}$.
:::

## 직관

군의 원소를 하나씩 써서 한 점을 옮겨 보면 궤도가 생깁니다. 이산적으로 작용한다는 것은 이 옮김이 한곳에 몰리지 않는다는 뜻입니다. 점 둘레에 아무리 큰 원판을 그려도, 점을 그 원판 안에 남겨 두는 원소는 유한 개뿐입니다.

몰리는 방식은 두 가지입니다. 궤도의 점들이 서로 한없이 가까워지거나, 무한히 많은 원소가 점을 같은 자리로 보내는 것입니다. (3)은 이 둘만 막으면 충분하다고 말합니다. 그래서 가정도 둘입니다. 궤도에 일정한 간격이 있어야 하고, 안정자가 유한해야 합니다.

한 점에서 확인하면 다른 점에서는 저절로 됩니다. 등거리사상은 점 $p$를 움직이는 거리와 점 $q$를 움직이는 거리가 많아야 $2d_{\mathfrak{H}}(p, q)$만큼만 다르기 때문입니다.

(7)은 대부분의 점에서 안정자가 자명하다는 말입니다. 항등함수가 아닌 등거리사상이 고정하는 점은 한 점이거나 직선 하나이거나 아예 없습니다. 작은 원판과 만나는 그런 점과 직선은 유한 개이니, 원판을 다 덮지 못합니다.

## 증명

:::idea
삼각부등식으로 모든 조건을 "한 점을 거리 $r$ 안에 두는 원소가 유한 개"로 옮긴다. (3)에서는 닫힌 쌍곡 원판의 콤팩트성으로 그 안의 궤도의 점을 세고, 궤도의 점마다 그리로 보내는 원소를 안정자의 잉여류로 센다. (7)에서는 원판의 중심을 지나는 쌍곡 직선이 무한히 많다는 것을 쓴다.
:::

:::hint
$\gamma K \cap K' \ne \emptyset$이고 $K$, $K'$이 중심이 $p$이고 반지름이 $R$인 닫힌 쌍곡 원판에 포함되면 $d_{\mathfrak{H}}(p, \gamma(p))$는 얼마 이하인가?
:::

:::hint
(7)에서 고정점의 집합이 되는 유한 개의 쌍곡 직선과 다른 쌍곡 직선 $L$을 원판의 중심을 지나게 잡으면, $L$ 위에 고정점은 몇 개까지 있는가?
:::

:::proof
거리 $d_{\mathfrak{H}}$를 $d$로 줄여 쓴다. "유한 개의 유한집합의 합집합은 유한집합이다"는 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)을 되풀이한 것이고([[compact-space|열린 덮개와 콤팩트 공간]]의 (1)의 (i)), 유한집합의 부분집합은 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)).

유한군이면 정의의 집합이 유한집합의 부분집합이므로 유한 부분군은 이산적으로 작용한다.

**1의 증명.** $p \in \mathfrak{H}$, $r \ge 0$이라 하자. $\gamma \in \Gamma$이고 $d(p, \gamma(p)) \le r$이면
$$
\begin{aligned}
&d(q, \gamma(q)) \\
&\quad \le d(q, p) + d(p, \gamma(p)) \\
&\qquad + d(\gamma(p), \gamma(q)) \\
&\quad \le r + 2d(p, q)
\end{aligned}
$$
이다. 따라서 $\{\gamma : d(p, \gamma(p)) \le r\}$은 유한집합 $\{\gamma : d(q, \gamma(q)) \le r + 2d(p, q)\}$에 포함된다.

**2의 증명.** $\Gamma$가 이산적으로 작용하고 $K$, $K'$이 콤팩트라 하자. 하나가 공집합이면 $\gamma K \cap K' = \emptyset$이다. 둘 다 공집합이 아니라 하고 $p \in \mathfrak{H}$를 하나 잡는다. $K \cup K'$은 콤팩트이므로 유계이고([[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]]의 (4)), $K \cup K'$의 모든 점 $u$에서 $d(p, u) \le R$인 실수 $R$이 있다. $\gamma(u) = v$이고 $u \in K$, $v \in K'$이면
$$
\begin{aligned}
d(p, \gamma(p)) &\le d(p, v) + d(\gamma(u), \gamma(p)) \\
&\le 2R
\end{aligned}
$$
이다. 이런 $\gamma$는 유한 개이다. $K' = K$로 두면 앞의 조건이 나온다.

거꾸로 모든 콤팩트 부분집합 $K$에서 $\{\gamma : \gamma K \cap K \ne \emptyset\}$이 유한집합이라 하자. $p \in \mathfrak{H}$, $r \ge 0$이고 $K$가 중심이 $p$이고 반지름이 $r + 1$인 닫힌 쌍곡 원판이면 $K$는 콤팩트이고, $d(p, \gamma(p)) \le r$인 $\gamma$에서 $\gamma(p) \in \gamma K \cap K$이다. 따라서 이런 $\gamma$는 유한 개이다.

**3의 증명.** (1)에 의해 $r \ge 0$마다 $\{\gamma : d(q, \gamma(q)) \le r\}$이 유한집합임을 보이면 된다. $K$를 중심이 $q$이고 반지름이 $r + 1$인 닫힌 쌍곡 원판이라 하자. $K$의 점을 중심으로 하고 반지름이 $\delta/2$인 열린 쌍곡 원판 전체는 $K$를 덮고 $K$는 콤팩트이므로, 그 가운데 유한 개로 이루어진 $\mathcal{F}$가 $K$를 덮는다. $U \in \mathcal{F}$이면 $U$의 두 점 사이의 거리는 $\delta$보다 작으므로 $U \cap (\Gamma \cdot q)$의 원소는 많아야 하나이다. 따라서 $K \cap (\Gamma \cdot q)$는 유한 개의 유한집합의 합집합에 포함되어 유한집합이다.

$u \in K \cap (\Gamma \cdot q)$라 하고 $\gamma_0(q) = u$인 $\gamma_0 \in \Gamma$를 생각하자. [[stabilizer-and-fixed-points|안정자와 고정점]]의 (2)에 의해 $\gamma(q) = u$인 $\gamma$ 전체는 잉여류 $\gamma_0\Gamma_q$이고, $\Gamma_q$가 유한집합이므로 이것도 유한집합이다([[left-coset|잉여류]]의 (6)). 이 집합은 $\gamma_0$과 무관하게 $u$로 정해진다. $d(q, \gamma(q)) \le r$이면 $\gamma(q) \in K \cap (\Gamma \cdot q)$이므로, 구하는 집합은 $u$마다 둔 이 유한집합들의 합집합에 포함된다.

**4의 증명.** (i) $\Gamma_p = \{\gamma : d(p, \gamma(p)) \le 0\}$은 유한집합이다. $\{\gamma : d(p, \gamma(p)) \le 1\}$도 유한집합이므로 집합
$$
\begin{aligned}
&\{1\} \cup \{d(p, \gamma(p)) : \gamma \in \Gamma, \\
&\qquad 0 < d(p, \gamma(p)) \le 1\}
\end{aligned}
$$
은 양의 실수의 유한집합이고, 그 최솟값을 $\delta$라 하면 $\delta > 0$이다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1), (5)). $\gamma(p) \ne \gamma'(p)$이면 $d(\gamma(p), \gamma'(p)) = d(p, \gamma^{-1}\gamma'(p))$는 양수이므로 $\delta$ 이상이다.

(ii) $\gamma(p) = p$이면 $\gamma$는 거리를 보존하는 전단사이므로 $\gamma B = B \ne \emptyset$이다. 거꾸로 $u$, $v \in B$이고 $\gamma(u) = v$이면
$$
\begin{aligned}
d(p, \gamma(p)) &\le d(p, v) + d(\gamma(u), \gamma(p)) \\
&< 2s \le \delta
\end{aligned}
$$
이므로 $\gamma(p) = p$이다.

**5의 증명.** 부분군이면 정의의 집합이 부분집합이 된다. $f\Gamma f^{-1}$이 $\operatorname{Isom}(\mathfrak{H})$의 부분군인 것은 [[subgroup|부분군]]의 정의로 확인된다. $p \in \mathfrak{H}$이면 $f\gamma f^{-1}$은 $f(p)$를 $f(\gamma(p))$로 보내고 $d(f(p), f(\gamma(p))) = d(p, \gamma(p))$이다. $\gamma$에 $f\gamma f^{-1}$을 대응시키는 함수는 전단사이므로 (1)을 점 $f(p)$에서 쓴다.

**6의 증명.** $\gamma(z) = z$이면 $\gamma \in \Gamma_z$이고, $\Gamma_z$는 (4)의 (i)에 의해 유한군이다. 유한군의 원소의 위수는 유한하고, 위수는 부분군에서 따져도 같다([[order-of-an-element|원소의 위수]]의 (6), (9)). 거꾸로 $\mathfrak{H}$ 안에 $\gamma$의 고정점이 없으면 $\gamma \ne 1$이고, [[orientation-reversing-isometries|켤레가 드는 등거리사상]]의 (4)에 의해 $\gamma$는 포물형이거나 쌍곡형이거나 미끄럼 반사이다. 이 셋의 위수는 무한하다([[elliptic-and-parabolic-isometries|타원형과 포물형 등거리사상]]의 (7), [[axis-and-translation-length|쌍곡형 등거리사상의 축과 이동 길이]]의 (5), 켤레가 드는 등거리사상의 (5)). 타원형은 고정점을 가지므로 둘째 문장이 나온다. 모든 $\Gamma_z$가 $\{1\}$인 것은 $1$이 아닌 원소에 고정점이 없는 것과 같으므로 셋째 문장도 나온다.

**7의 증명.** $Q = \{q : \Gamma_q = \{1\}\}$로 두자. $q \in Q$이면 (4)의 (ii)의 원판 $B$를 $q$에서 잡는다. $u \in B$이고 $\gamma(u) = u$이면 $\gamma B \cap B \ne \emptyset$이므로 $\gamma \in \Gamma_q = \{1\}$이다. 따라서 $B \subseteq Q$이고 $Q$는 열린집합이다.

$D$가 중심이 $p$이고 반지름이 $r > 0$인 열린 쌍곡 원판이라 하자. 공집합이 아닌 열린집합은 이런 원판을 포함하므로, $Q \cap D \ne \emptyset$을 보이면 $Q$는 조밀하다([[closure-by-neighborhoods]]). $D$ 안에 고정점을 갖는 $\Gamma$의 $1$이 아닌 원소 전체를 $E$라 하자. $\gamma(u) = u$이고 $u \in D$이면 $d(p, \gamma(p)) \le d(p, u) + d(\gamma(u), \gamma(p)) < 2r$이므로 $E$는 유한집합이다. 켤레가 드는 등거리사상의 (4)에 의해 $\gamma \in E$의 고정점 전체의 집합 $F_\gamma$는 한 점이거나 쌍곡 직선이다.

$p$를 지나는 쌍곡 직선 가운데 어느 $F_\gamma$($\gamma \in E$)와도 다른 것이 있다. [[hyperbolic-line|쌍곡 직선]]의 (5)에 의해 실수 $t$마다 $p$를 지나고 $\jmath(t) = [t : 1]$을 이상점으로 갖는 쌍곡 직선이 정확히 하나 있고, 쌍곡 직선 하나의 이상점은 둘뿐이다. 만일 이 직선들이 모두 유한 개의 $F_\gamma$ 가운데 있다면, 서로 다른 이상점 $\jmath(t)$도 유한 개뿐이어서 실수가 무한히 많다는 것에 어긋난다.

이런 직선 하나를 $L$이라 하고 $\sigma(0) = p$인 $L$의 거리 매개 $\sigma$를 잡자([[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]]의 (1)의 (i)). $|t| < r$인 $\sigma(t)$는 $D$에 들고 서로 다르므로 $L \cap D$는 무한집합이다. 쌍곡 직선의 (4)에 의해 $F_\gamma \cap L$은 $\gamma \in E$마다 원소가 많아야 하나이므로, $\gamma \in E$에 대한 $F_\gamma \cap L$의 합집합은 유한집합이다. 따라서 어느 $F_\gamma$에도 들지 않는 점 $q \in L \cap D$가 있다. $\gamma \in \Gamma$가 $q$를 고정하고 $1$이 아니면 $\gamma \in E$이고 $q \in F_\gamma$가 되므로, $\Gamma_q = \{1\}$이다.
:::

## 예시와 반례

:::example[가로로 밀기]
정수 $n$마다 $\tau_n(z) = z + n$으로 두면 $\Gamma = \{\tau_n : n \in \mathbb{Z}\}$는 $\operatorname{Isom}(\mathfrak{H})$의 부분군입니다. $d_{\mathfrak{H}}(i, i + n) = 2\operatorname{arsinh}(|n|/2)$이므로 이 거리가 $r$ 이하인 $n$은 $|n| \le 2\sinh(r/2)$인 것뿐입니다. (1)에 의해 $\Gamma$는 이산적으로 작용합니다. 위수가 유한한 원소가 $1$뿐이니 (6)에 의해 모든 점의 안정자가 자명합니다.
:::

:::example[성분이 정수인 행렬이 주는 군]
$\Gamma = \{h_A : A \in SL_2(\mathbb{Z})\}$는 이산적으로 작용합니다. $\mathfrak{H}$의 콤팩트 부분집합 $K$마다 $h_A(K) \cap K \ne \emptyset$인 $A \in SL_2(\mathbb{Z})$는 유한 개이고([[finitely-many-moebius-returns|콤팩트 집합과 다시 만나는 변환은 유한 개]]의 (1)), 따라서 그런 $h_A$도 유한 개입니다. 이제 (2)를 씁니다. $z$에서의 값이 $-1/z$인 원소는 $i$를 고정하므로 이 군에는 안정자가 자명하지 않은 점이 있습니다.
:::

:::counterexample[안정자는 모두 자명한데 이산적으로 작용하지 않는 군]
$\Gamma = \{\tau_b : b \in \mathbb{Q}\}$(여기서 $\tau_b(z) = z + b$)에서는 $1$이 아닌 원소가 고정하는 점이 없습니다. 그런데 $d_{\mathfrak{H}}(i, i + 1/n) = 2\operatorname{arsinh}(1/(2n))$은 모든 자연수 $n$에서 $2$보다 작으므로, $i$를 거리 $2$ 안에 두는 원소가 무한히 많습니다. 궤도 $\Gamma \cdot i$의 점들 사이에 (3)의 $\delta$가 없습니다.
:::

:::counterexample[궤도의 점은 떨어져 있는데 안정자가 무한한 군]
$f$를 $i$를 고정하고 위수가 무한한 타원형 등거리사상이라 하고([[elliptic-and-parabolic-isometries|타원형과 포물형 등거리사상]]의 (4)) $\Gamma = \{f^n : n \in \mathbb{Z}\}$로 둡시다. $i$의 궤도는 $\{i\}$이므로 서로 다른 두 점이 없고, (3)의 간격 조건은 아무 $\delta$로나 성립합니다. 그러나 $\Gamma_i = \Gamma$는 무한집합이고 $\Gamma$는 이산적으로 작용하지 않습니다. (3)에서 안정자가 유한하다는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$\Gamma$가 이산적으로 작용하고 어떤 점의 궤도가 쌍곡 거리로 유계이면 $\Gamma$는 어떤 군인가?]
유한군입니다. $\Gamma \cdot p$의 모든 점이 $p$에서 거리 $r$ 안에 있으면 $\Gamma = \{\gamma \in \Gamma : d_{\mathfrak{H}}(p, \gamma(p)) \le r\}$이고, 이 집합은 유한집합입니다.
:::

:::check[$L$이 쌍곡 직선일 때 $\{1, \operatorname{Ref}_L\}$에서 안정자가 자명한 점은 어떤 점인가?]
$L$에 들지 않는 점입니다. $L$의 점의 안정자는 군 전체이고, 나머지 점은 [[hyperbolic-reflection|쌍곡 반사]] $\operatorname{Ref}_L$이 다른 점으로 보냅니다. $\mathfrak{H} - L$은 (7)이 말하는 대로 조밀한 열린집합입니다.
:::
