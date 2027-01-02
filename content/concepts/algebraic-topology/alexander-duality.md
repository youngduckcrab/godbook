---
title: 알렉산더 쌍대성
title_en: Alexander Duality
aliases: [알렉산더 쌍대성, 여집합의 호몰로지, 다양체로 된 초곡면의 분리, 실사영공간의 매장 불가능, Alexander duality, Jordan–Brouwer separation for hypersurfaces]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55M05", "57N35", "55N05"]
level: grad
summary: 유클리드 공간의 콤팩트 집합의 여집합이 갖는 축약 호몰로지는 그 집합의 체흐 코호몰로지와 차수를 바꾸어 동형이다. 집합이 근방의 수축이면 체흐 코호몰로지를 특이 코호몰로지로 바꿀 수 있음을 증명한다. 차원이 하나 낮은 콤팩트 다양체는 여집합을 그 성분의 수보다 하나 많은 조각으로 나누고 반드시 방향 가능하며, 따라서 짝수 차원의 실사영공간은 차원이 하나 높은 유클리드 공간에 매장되지 않는다.
requires: [module, compact-space, cech-cohomology-of-a-compact-subset, singular-cohomology, singular-homology, topological-manifold, orientation-of-a-topological-manifold, connected-component, field, retraction, homotopy-equivalence, complements-of-balls-and-spheres, topological-jordan-brouwer-theorem, contractible-space, duality-for-compact-subsets, homotopy-invariance-of-singular-homology, relative-singular-homology, singular-homology-and-path-components, product-of-connected-spaces, continuous-image-of-connected, product-of-compact-spaces, compact-manifold-is-a-retract-of-a-finite-complex, poincare-duality-for-topological-manifolds, universal-coefficient-theorem-for-cohomology]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "38 Applications, p. 112, Theorem 38.4, Example 38.5"
    checked: original
    note: "(1)은 Theorem 38.4 이다. 출처는 ∅ ≠ K 로 가정하고 계수환을 쓰며, 여집합의 축약 호몰로지를 쌍의 호몰로지로, 그것을 체흐 코호몰로지로 바꾸는 증명도 같다. (1)은 K = ∅ 도 다룬다. Example 38.5 는 q = 1, R = ℤ 에서 여집합의 성분의 수를 세는 것이고 (2)의 근거이다. (3)의 근방의 수축과 (4)의 초곡면은 이 항목에서 앞의 결과로 증명한다."
  - ref: benedetti-differential-topology
    loc: "12.2. A separation theorem, Proposition 12.2, p.216"
    checked: original
    note: "구면이나 ℝⁿ 에 매끄럽게 놓인 연결인 여차원 1 의 콤팩트 다양체의 여집합이 성분 둘을 갖는다는 명제이다. (4)의 (i)에서 S 가 연결인 경우와 같다. 출처는 법 2 보르디즘에서 횡단하는 곡선과의 교차수로 증명하고, 이 항목은 매끄럽다는 가정 없이 쌍대성에서 얻는다."
  - ref: martelli-geometric-topology
    loc: "9.1.4 소절, Corollary 9.1.8, p.272"
    checked: original
    note: "단일연결인 3차원 다양체가 방향 가능하지 않은 닫힌 곡면을 품지 않는다는 따름정리이다. (4)의 (ii)에서 n = 3 인 경우와 겹친다. 출처는 곡면의 관 근방에서 곡면과 한 번 만나는 고리를 써서 곡면의 류가 0이 아님을 보인다."
  - ref: isabelle-hol-homology
    loc: "isomorphic_homology_groups_Euclidean_complements, Invariance_of_Domain.thy:1114–1117"
    checked: original
    note: "ℝⁿ 의 두 닫힌집합이 위상동형이면 여집합의 호몰로지가 모든 차수에서 동형이라는 보조정리이다. 콤팩트 집합에서는 (1)에서도 나오는 결론이다. 출처는 쌍대성을 쓰지 않고 차원을 올려 견준다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $n \ge 1$과 $p$는 정수이며 $K$는 $\mathbb{R}^n$의 [[compact-space|콤팩트 집합]]이다. $K = \emptyset$이어도 된다. $\check{H}^p(K; R)$와 그 원소 $[U, a]$는 $X = \mathbb{R}^n$에서의 [[cech-cohomology-of-a-compact-subset|콤팩트 부분집합의 체흐 코호몰로지]]의 것이고, $H^p(K; R)$는 [[singular-cohomology|특이 코호몰로지]], 축약 호몰로지 $\tilde{H}_p$는 [[singular-homology|특이 호몰로지]]의 것이다. $\mathbb{R}^n$은 콤팩트가 아니므로 $\mathbb{R}^n - K$는 공집합이 아니다. 부분집합에는 부분공간 위상을 준다. 다양체의 말은 [[topological-manifold|위상다양체]]와 [[orientation-of-a-topological-manifold|위상다양체의 방향과 기본류]]의 것이다.

다음이 성립한다.

1. (알렉산더 쌍대성) 모든 $p$에서
   $$
   \check{H}^p(K; R) \cong \tilde{H}_{n-p-1}(\mathbb{R}^n - K; R)
   $$
   이다. 특히 $p \ge n$이면 $\check{H}^p(K; R)$는 영가군이다.
2. (여집합의 성분) $\mathbb{R}^n - K$의 [[connected-component|연결 성분]]은 경로 성분과 같다.
   - (i) $F$가 [[field|체]]일 때, $\mathbb{R}^n - K$의 성분이 유한 개인 것은 정확히 $\check{H}^{n-1}(K; F)$의 차원이 유한할 때이고, 그때 성분의 수는 $1 + \dim_F \check{H}^{n-1}(K; F)$이다.
   - (ii) $n \ge 2$이면 $\mathbb{R}^n - K$의 성분 가운데 유계가 아닌 것은 정확히 하나이다.
3. (근방의 수축) $K \subseteq W$인 $\mathbb{R}^n$의 열린집합 $W$와 [[retraction|수축사상]] $r : W \to K$가 있다고 하자. 그러면 $[U, a]$를 $a|_K$로 보내는 $\check{H}^p(K; R) \to H^p(K; R)$는 모든 $p$에서 동형사상이고, 따라서
   $$
   H^p(K; R) \cong \tilde{H}_{n-p-1}(\mathbb{R}^n - K; R)
   $$
   이다. $K$가 어떤 $m \ge 1$에 대하여 $m$차원 위상다양체이면 이런 $W$와 $r$가 있다. $K$와 $K'$이 모두 이 가정을 만족하는 $\mathbb{R}^n$의 콤팩트 집합이고 서로 [[homotopy-equivalence|호모토피 동치]]이면, 모든 $q$에서
   $$
   \begin{aligned}
   &\tilde{H}_q(\mathbb{R}^n - K; R) \\
   &\quad \cong \tilde{H}_q(\mathbb{R}^n - K'; R)
   \end{aligned}
   $$
   이다.
4. (한 차원 낮은 다양체) $n \ge 2$이고 $S$가 $\mathbb{R}^n$의 콤팩트 집합이며 $(n-1)$차원 위상다양체라 하자. $S$의 연결 성분의 수를 $s$라 하자($S = \emptyset$이면 $s = 0$이다).
   - (i) $\mathbb{R}^n - S$의 연결 성분은 정확히 $s + 1$개이다. 특히 $S$가 연결이고 공집합이 아니면 둘이고, 하나는 유계이며 하나는 유계가 아니다.
   - (ii) $S$는 방향 가능하다.

   따라서 방향 가능하지 않은 $(n-1)$차원 닫힌 다양체는 $\mathbb{R}^n$의 어떤 부분집합과도 위상동형이 아니다. 예컨대 $k \ge 1$이면 $\mathbb{R}\mathrm{P}^{2k}$는 $\mathbb{R}^{2k+1}$의 어떤 부분집합과도 위상동형이 아니고, 특히 $\mathbb{R}\mathrm{P}^2$는 $\mathbb{R}^3$의 어떤 부분집합과도 위상동형이 아니다.
:::

:::english
$R$ is a commutative ring with identity in the sense of [[module|modules]], $n \ge 1$ and $p$ are integers, and $K$ is a [[compact-space|compact subset]] of $\mathbb{R}^n$. $K = \emptyset$ is allowed. $\check{H}^p(K; R)$ and its elements $[U, a]$ are those of [[cech-cohomology-of-a-compact-subset|Čech cohomology of a compact subset]] formed in $X = \mathbb{R}^n$, $H^p(K; R)$ is that of [[singular-cohomology|singular cohomology]], and the reduced homology $\tilde{H}_p$ is that of [[singular-homology|singular homology]]. Since $\mathbb{R}^n$ is not compact, $\mathbb{R}^n - K$ is nonempty. Subsets carry the subspace topology. The terms about manifolds are those of [[topological-manifold|topological manifolds]] and [[orientation-of-a-topological-manifold|orientations and the fundamental class of a topological manifold]].

The following hold.

1. (Alexander duality) For every $p$,
   $$
   \check{H}^p(K; R) \cong \tilde{H}_{n-p-1}(\mathbb{R}^n - K; R).
   $$
   In particular $\check{H}^p(K; R)$ is zero if $p \ge n$.
2. (Components of the complement) The [[connected-component|connected components]] of $\mathbb{R}^n - K$ are its path components.
   - (i) Let $F$ be a [[field|field]]. $\mathbb{R}^n - K$ has finitely many components exactly when $\check{H}^{n-1}(K; F)$ is finite-dimensional, and then the number of components is $1 + \dim_F \check{H}^{n-1}(K; F)$.
   - (ii) If $n \ge 2$, exactly one component of $\mathbb{R}^n - K$ is unbounded.
3. (Retracts of neighborhoods) Suppose there are an open set $W$ of $\mathbb{R}^n$ with $K \subseteq W$ and a [[retraction|retraction]] $r : W \to K$. Then the map $\check{H}^p(K; R) \to H^p(K; R)$ sending $[U, a]$ to $a|_K$ is an isomorphism for every $p$, and hence
   $$
   H^p(K; R) \cong \tilde{H}_{n-p-1}(\mathbb{R}^n - K; R).
   $$
   If $K$ is an $m$-dimensional topological manifold for some $m \ge 1$, such $W$ and $r$ exist. If $K$ and $K'$ are compact subsets of $\mathbb{R}^n$ both satisfying this hypothesis and are [[homotopy-equivalence|homotopy equivalent]] to each other, then for every $q$
   $$
   \begin{aligned}
   &\tilde{H}_q(\mathbb{R}^n - K; R) \\
   &\quad \cong \tilde{H}_q(\mathbb{R}^n - K'; R).
   \end{aligned}
   $$
4. (Manifolds of one dimension less) Let $n \ge 2$ and let $S$ be a compact subset of $\mathbb{R}^n$ that is an $(n-1)$-dimensional topological manifold. Let $s$ be the number of connected components of $S$ ($s = 0$ if $S = \emptyset$).
   - (i) $\mathbb{R}^n - S$ has exactly $s + 1$ connected components. In particular, if $S$ is connected and nonempty there are two, one bounded and one unbounded.
   - (ii) $S$ is orientable.

   Hence a non-orientable $(n-1)$-dimensional closed manifold is not homeomorphic to any subset of $\mathbb{R}^n$. For example, if $k \ge 1$ then $\mathbb{R}\mathrm{P}^{2k}$ is not homeomorphic to any subset of $\mathbb{R}^{2k+1}$; in particular $\mathbb{R}\mathrm{P}^2$ is not homeomorphic to any subset of $\mathbb{R}^3$.
:::

## 직관

$\mathbb{R}^n$에는 구멍이 없으므로, $K$를 빼고 남은 곳에 구멍이 있다면 그것은 $K$ 때문에 생긴 것입니다. 그래서 여집합의 호몰로지를 $K$의 정보로 적을 수 있으리라고 기대하게 됩니다. (1)이 그 대응입니다. 차수는 $p$에서 $n - p - 1$로 바뀝니다. $\mathbb{R}^3$의 닫힌 곡선 둘레를 한 바퀴 도는 고리가 여집합의 $1$차 호몰로지류를 주고, 이것이 곡선의 $1$차 코호몰로지와 짝을 이루는 것이 그 예입니다.

[[complements-of-balls-and-spheres|구면에서 공과 구면을 뺀 여집합]]은 $K$가 공이나 구면일 때의 계산이고 [[topological-jordan-brouwer-theorem|위상 조르당–브라우어 정리]]가 그 위에 서 있습니다. 여기서는 $K$의 모양을 가리지 않습니다. 대신 $K$의 코호몰로지를 둘레에서 재어야 합니다. 수열과 그 극한처럼 둘레의 모양이 집합 자신에는 드러나지 않는 콤팩트 집합이 있기 때문입니다. 둘레를 $K$로 되돌리는 수축사상이 있으면 그런 일이 없어서 보통의 코호몰로지로 충분하고, 이것이 (3)입니다.

(4)는 쌍대성을 두 번 씁니다. $S$ 안에서의 푸앵카레 쌍대성은 꼭대기 코호몰로지를 $S$의 성분으로 세고, $\mathbb{R}^n$ 안에서의 알렉산더 쌍대성은 같은 코호몰로지를 여집합의 성분으로 셉니다. $\mathbb{Z}_2$ 계수로 여집합이 둘로 나뉘는 것을 먼저 알고 나면, 정수 계수의 꼭대기 코호몰로지가 꼬임 없는 $\mathbb{Z}$가 되어 $S$에 방향이 생깁니다. 안과 밖이 구별되면 겉면에 방향이 정해진다는 그림과 같은 결론입니다.

## 증명

:::idea
(1)은 축약가능한 $\mathbb{R}^n$에서 쌍 $(\mathbb{R}^n, \mathbb{R}^n - K)$의 긴 완전열과 콤팩트 부분집합의 쌍대성을 잇는다. (2)는 $0$차 축약 호몰로지로 성분을 센다. (3)은 $K$ 가까이의 점 $x$와 $r(x)$를 잇는 선분을 쓴다. (4)는 (3)과 닫힌 다양체의 푸앵카레 쌍대성을 견준다.
:::

:::hint
(3)의 단사에서 $a|_K = 0$인 $a \in H^p(U; R)$가 주어졌다고 하자. $K$의 더 작은 근방에서 $a$가 $r^*(a|_K)$와 같아지는가?
:::

:::hint
(4)의 (ii)는 연결인 경우로 줄인다. 그때 $H^{n-1}(S; \mathbb{Z})$를 여집합의 성분의 수로 계산하고, 방향 가능하지 않으면 $H_{n-1}(S; \mathbb{Z})$가 영가군이라는 것과 맞대어 보라.
:::

:::proof
**(1)** $(x, t)$를 $(1 - t)x$로 보내는 함수는 $\mathbb{R}^n$의 항등함수에서 상수함수로의 호모토피이므로 $\mathbb{R}^n$은 [[contractible-space|축약가능]]하고, 그 항목의 (2)에 의해 단일연결이다. 따라서 위상다양체의 방향과 기본류의 (5)의 (iii)에 의해 방향 가능하다. 방향을 하나 잡고 계수 바꾸기로 $R$-방향을 얻는다((1)의 (ii)). [[duality-for-compact-subsets|콤팩트 부분집합의 쌍대성]]의 (3)에 의해
$$
\begin{aligned}
&D_K : \check{H}^p(K; R) \\
&\quad \to H_{n-p}(\mathbb{R}^n, \mathbb{R}^n - K; R)
\end{aligned}
$$
는 동형사상이다. $\mathbb{R}^n$은 축약가능하므로 [[homotopy-invariance-of-singular-homology|특이 호몰로지의 호모토피 불변성]]의 (3)의 (i)에 의해 모든 $\tilde{H}_q(\mathbb{R}^n; R)$는 영가군이고, $\mathbb{R}^n - K \ne \emptyset$이므로 [[relative-singular-homology|상대 특이 호몰로지]]의 (5)의 (ii)에 의해
$$
\begin{aligned}
&\delta_{n-p} : H_{n-p}(\mathbb{R}^n, \mathbb{R}^n - K; R) \\
&\quad \to \tilde{H}_{n-p-1}(\mathbb{R}^n - K; R)
\end{aligned}
$$
는 동형사상이다. 둘을 이은 것이 적은 동형사상이다. $p \ge n$이면 $n - p - 1 < 0$이므로 오른쪽은 영가군이다.

**(2)** $\mathbb{R}^n - K$는 $\mathbb{R}^n$의 열린집합이므로 위상다양체의 (3)에 의해 위상다양체이고, 그 (5)에 의해 연결 성분은 경로 성분과 같다.

(i) $E = \mathbb{R}^n - K$라 하자. [[singular-homology-and-path-components|경로 성분과 0차 특이 호몰로지]]의 (1)에 의해 $H_0(E; F)$는 $E$의 성분 전체의 집합을 기저로 하는 벡터공간과 동형이고, 특이 호몰로지의 (4)에 의해 $\tilde{H}_0(E; F)$와 $1$차원 부분공간의 내부 직합이다. 따라서 성분이 유한 개인 것은 정확히 $\tilde{H}_0(E; F)$의 차원이 유한할 때이고, 그때 성분의 수는 $1 + \dim_F \tilde{H}_0(E; F)$이다. (1)에서 $p = n - 1$로 두면 $\check{H}^{n-1}(K; F) \cong \tilde{H}_0(E; F)$이다.

(ii) $K$는 유계이므로 $K \subseteq C(0, \rho)$인 $\rho > 0$이 있다. $n \ge 2$이므로 $O = \mathbb{R}^n - C(0, \rho)$는 연결이다. 실제로 $(u, t)$를 $tu$로 보내는 $\mathbb{S}^{n-1} \times (\rho, \infty) \to O$는 연속인 전사이고, $\mathbb{S}^{n-1}$과 구간은 연결이므로 [[product-of-connected-spaces|두 연결공간의 곱]]의 (1)과 [[continuous-image-of-connected|연결집합의 연속 상]]을 쓸 수 있다. $O$는 $\mathbb{R}^n - K$의 연결 부분집합이므로 한 성분 $C$에 들고, $O$가 유계가 아니므로 $C$도 그렇다. 다른 성분은 $O$와 만나지 않으므로 $C(0, \rho)$에 들고 유계이다.

**(3)** 이 준동형을 $\rho_K$로 쓴다. 콤팩트 부분집합의 체흐 코호몰로지의 (2)의 (iii)에 의해 $\rho_K$는 준동형이다.

(전사) $b \in H^p(K; R)$이면 $[W, r^*b]$를 잡는다. 포함함수 $i : K \to W$에 대하여 $r \circ i$는 항등함수이므로 $(r^*b)|_K = i^*r^*b = b$이다.

(단사) $\rho_K[U, a] = 0$, 곧 $a|_K = 0$이라 하자. $U \cap W$로 제한하여 $U \subseteq W$라 해도 된다. 연속함수
$$
\begin{aligned}
&G : U \times [0, 1] \to \mathbb{R}^n, \\
&G(x, t) = (1 - t)x + t\,r(x)
\end{aligned}
$$
를 두고 $W' = \{x \in U : \{x\} \times [0, 1] \subseteq G^{-1}(U)\}$이라 하자. $x \in K$이면 $r(x) = x$이므로 $G(x, t) = x \in U$이고, 따라서 $K \subseteq W'$이다. $G^{-1}(U)$는 $U \times [0, 1]$의 열린집합이고 $[0, 1]$은 콤팩트이므로 [[product-of-compact-spaces|튜브 보조정리]]의 (1)의 (i)에 의해 $W'$의 모든 점은 $W'$에 드는 근방을 갖는다. 곧 $W'$은 열린집합이다.

$G$를 $W' \times [0, 1]$로 제한한 것은 포함함수 $W' \to U$에서, $x$를 $r(x)$로 보내는 함수 $W' \to U$로의 호모토피이고 값은 모두 $U$에 든다. 뒤의 함수는 $r|_{W'} : W' \to K$ 뒤에 포함함수 $K \to U$를 이은 것이다. 특이 코호몰로지의 (3)에 의해
$$
a|_{W'} = (r|_{W'})^*(a|_K) = 0
$$
이다. 콤팩트 부분집합의 체흐 코호몰로지의 (1)의 (i)에 의해 $[U, a] = 0$이다.

따라서 $\rho_K$는 동형사상이고, (1)과 이으면 적은 동형을 얻는다. $K$가 $m$차원 위상다양체이면 [[compact-manifold-is-a-retract-of-a-finite-complex|콤팩트 다양체는 유한 복합체의 수축이다]]의 (2)에 의해 $W$와 $r$가 있다. $K$와 $K'$이 호모토피 동치이면 특이 코호몰로지의 (3)에 의해 모든 $p$에서 $H^p(K; R) \cong H^p(K'; R)$이고, $p = n - q - 1$로 두면 여집합에 대한 동형을 얻는다.

**(4)** $S$는 콤팩트인 $(n-1)$차원 위상다양체이고 $n - 1 \ge 1$이므로 (3)을 쓸 수 있고, 위상다양체의 (5)에 의해 성분의 수 $s$는 유한하다.

(i) [[poincare-duality-for-topological-manifolds|닫힌 다양체의 푸앵카레 쌍대성]]의 (1)에 의해
$$
H^{n-1}(S; \mathbb{Z}_2) \cong H_0(S; \mathbb{Z}_2)
$$
이고, 경로 성분과 0차 특이 호몰로지의 (1)에 의해 그 차원은 $s$이다. (3)에 의해 이것은 $\check{H}^{n-1}(S; \mathbb{Z}_2)$의 차원이므로, (2)의 (i)에 의해 $\mathbb{R}^n - S$의 성분은 $s + 1$개이다. $s = 1$이면 성분은 둘이고, (2)의 (ii)에 의해 정확히 하나가 유계가 아니다.

(ii) $S = \emptyset$이면 방향이 있다. $S \ne \emptyset$이라 하고 $N$을 $S$의 연결 성분이라 하자. $N$은 위상다양체의 (5)에 의해 연결인 $(n-1)$차원 닫힌 다양체이고 $\mathbb{R}^n$의 콤팩트 집합이다. (i)에 의해 $E = \mathbb{R}^n - N$의 성분은 둘이므로 $H_0(E; \mathbb{Z}) \cong \mathbb{Z}^2$이고, 축약 호몰로지 $\tilde{H}_0(E; \mathbb{Z})$는 첨가 사상이 주는 전사 $H_0(E; \mathbb{Z}) \to \mathbb{Z}$의 핵이다. 두 성분의 점 $x$, $y$의 류 $[x]$, $[y]$가 $H_0(E; \mathbb{Z})$의 기저이고 그 상이 모두 $1$이므로, 핵은 $[x] - [y]$를 기저로 하며 $\mathbb{Z}$와 동형이다. (3)에 의해
$$
\begin{aligned}
&H^{n-1}(N; \mathbb{Z}) \cong \tilde{H}_0(E; \mathbb{Z}) \\
&\quad \cong \mathbb{Z}
\end{aligned}
$$
이다. $N$은 유한 CW 복합체의 수축과 위상동형이므로(콤팩트 다양체는 유한 복합체의 수축이다의 (3)) [[universal-coefficient-theorem-for-cohomology|코호몰로지의 보편 계수 정리]]의 (5)에 의해 $H^{n-1}(N; \mathbb{Z}) \cong \mathbb{Z}^b \oplus T$이고, $b$는 $H_{n-1}(N; \mathbb{Z})$의 자유 계수, $T$는 유한군이다. 왼쪽이 $\mathbb{Z}$이므로 $b = 1$이고 $H_{n-1}(N; \mathbb{Z})$는 영가군이 아니다. 위상다양체의 방향과 기본류의 (6)의 (ii)에 의해 $N$은 방향 가능하다.

$S$의 성분은 유한 개이고 각각 $S$의 열린집합이다. 성분마다 방향을 하나씩 잡아, $x \in N$에서의 국소 생성원을 절제 동형 $H_{n-1}(N, N - \{x\}; \mathbb{Z}) \to H_{n-1}(S, S - \{x\}; \mathbb{Z})$로 옮기면 $S$의 방향이 된다. 단면의 조건은 점마다 그 점을 품는 작은 열린집합에서 확인하는 것이고, $x \in U \subseteq N$인 열린집합 $U$에서 $\alpha \in H_{n-1}(N, N - U; \mathbb{Z})$의 상 $\alpha' \in H_{n-1}(S, S - U; \mathbb{Z})$가 그 조건을 만족하기 때문이다.

$(n-1)$차원 닫힌 다양체 $N'$과 위상동형사상 $N' \to S \subseteq \mathbb{R}^n$이 있으면 $S$는 콤팩트인 $(n-1)$차원 위상다양체이므로 방향 가능하고, 방향은 위상동형사상으로 옮겨지므로 $N'$도 방향 가능하다. 위상다양체의 방향과 기본류의 (7)에 의해 $\mathbb{R}\mathrm{P}^{2k}$($k \ge 1$)는 방향 가능하지 않으므로, $n = 2k + 1$로 두면 마지막 말을 얻는다.
:::

## 예시와 반례

:::example[매듭의 여집합]
$K \subseteq \mathbb{R}^3$이 $\mathbb{S}^1$과 위상동형이라 하자. 매끄럽다는 가정은 두지 않는다. $K$는 콤팩트인 $1$차원 위상다양체이므로 (3)에 의해
$$
\begin{aligned}
\tilde{H}_0(\mathbb{R}^3 - K; \mathbb{Z}) &\cong H^2(K; \mathbb{Z}) = 0, \\
H_1(\mathbb{R}^3 - K; \mathbb{Z}) &\cong H^1(K; \mathbb{Z}) \cong \mathbb{Z}, \\
H_2(\mathbb{R}^3 - K; \mathbb{Z}) &\cong H^0(K; \mathbb{Z}) \cong \mathbb{Z}
\end{aligned}
$$
이고 다른 차수의 축약 호몰로지는 영가군이다. 여기서 $0$은 영가군이다. 여집합은 경로연결이고 그 호몰로지는 곡선이 어떻게 놓였는지에 따라 달라지지 않는다. 서로 다르게 꼬인 두 곡선을 여집합의 호몰로지 가군으로 가를 수 없다는 뜻이다.
:::

:::example[3차원 공간의 원환면]
$S \subseteq \mathbb{R}^3$이 원환면 $\mathbb{S}^1 \times \mathbb{S}^1$과 위상동형이면 $\mathbb{R}^3 - S$는 유계인 성분 하나와 유계가 아닌 성분 하나로 되어 있다. (3)에 의해 $H_1(\mathbb{R}^3 - S; \mathbb{Z}) \cong H^1(S; \mathbb{Z}) \cong \mathbb{Z}^2$이고 $H_2(\mathbb{R}^3 - S; \mathbb{Z}) \cong H^0(S; \mathbb{Z}) \cong \mathbb{Z}$이다. 점
$$
\begin{aligned}
\bigl(&(2 + \cos u)\cos v,\\
&(2 + \cos u)\sin v,\ \sin u\bigr)
\end{aligned}
$$
전체가 이런 $S$의 예이다.
:::

:::counterexample[근방의 수축이 아니면]
$n = 1$이고 $K = \{0\} \cup \{1/k : k \ge 1\} \subseteq \mathbb{R}$라 하자. $K$는 유계인 닫힌집합이므로 콤팩트이다. $K$의 경로 성분은 모두 한 점이므로 $H^0(K; R)$는 $K$에서 $R$로 가는 함수 전체이다. $R$가 영환이 아니면 $0$에서 $1$이고 나머지 점에서 $0$인 함수 $b \in H^0(K; R)$는 $\check{H}^0(K; R) \to H^0(K; R)$의 값이 아니다. $b = a|_K$인 $a \in H^0(U; R)$가 있다고 하자. $U$는 $0$을 품는 열린구간을 품고 $a$는 경로연결인 그 구간에서 상수이므로, 큰 $k$에서 $a$의 $1/k$에서의 값과 $0$에서의 값이 같다. 그러나 $b$의 두 값은 $0$과 $1$이다.

따라서 (3)에 의해 $K$의 어떤 열린 근방에서도 $K$로의 수축사상이 없다. (1)은 그대로 성립한다. $\mathbb{R} - K$의 성분은 무한히 많고 $\check{H}^0(K; F)$의 차원도 무한하다.
:::

:::counterexample[콤팩트가 아닌 초곡면]
$K = \mathbb{R} \times \{0\} \subseteq \mathbb{R}^2$는 닫힌집합이고 $1$차원 위상다양체이지만 콤팩트가 아니다. $(x, y)$를 $(x, 0)$으로 보내는 함수는 $\mathbb{R}^2$에서 $K$로의 수축사상이다. 여집합의 성분은 둘이므로 $\tilde{H}_0(\mathbb{R}^2 - K; R) \cong R$인데, $K$는 축약가능하므로 $H^1(K; R)$는 영가군이다. (3)의 동형에서 $K$가 콤팩트라는 가정은 뺄 수 없다.
:::

## 확인 질문

:::check[성분이 여럿일 때]
$S \subseteq \mathbb{R}^3$이 중심이 원점이고 반지름이 $1$, $2$, $3$인 구면의 합집합이면 $\mathbb{R}^3 - S$의 성분은 몇 개인가?

---

$s = 3$이므로 (4)의 (i)에 의해 넷입니다. 반지름이 $1$보다 작은 공, 두 겹의 껍질, 그리고 반지름이 $3$보다 큰 바깥입니다. 앞의 셋이 유계입니다.
:::

:::check[1차원에서는]
(2)의 (ii)에서 $n \ge 2$라는 조건을 빼면 어떻게 되는가?

---

거짓이 됩니다. $K \subseteq \mathbb{R}$가 콤팩트이고 공집합이 아니면 $K$의 최솟값보다 작은 수 전체와 최댓값보다 큰 수 전체가 서로 다른 성분이고 둘 다 유계가 아닙니다. 반지름이 큰 공의 바깥이 $n = 1$에서는 두 반직선으로 나뉘기 때문입니다.
:::
