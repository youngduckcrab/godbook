---
title: SL₂(ℝ) 의 이산 부분군
title_en: Discrete Subgroups of SL₂(ℝ)
aliases: [이산 부분군, 푹스 군, 실행렬의 이산군, "discrete subgroup of SL(2,R)", Fuchsian group, discreteness criterion]
kind: theorem
field: group-theory
msc: ["20H10", "22E40", "51M10"]
level: undergrad
summary: "행렬식이 1 인 2 × 2 실행렬의 군이 단위행렬 가까이에 다른 원소를 갖지 않는 것과, 그 군이 일차분수변환으로 상반평면에 이산적으로 작용하는 것이 같은 말임을 증명한다. 행렬의 노름의 제곱이 점 i 를 옮긴 거리의 쌍곡코사인의 두 배라는 등식이 두 말을 잇는다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, geometric-sequence-limit, maximum-of-finite-set, finite-set, subset-of-finite-set, image-of-finite-set, disjoint-union-count, compact-space, group, subgroup, group-homomorphism, homomorphism-kernel-and-image, matrix-space-metric, special-linear-group, closed-matrix-group, dimension-of-a-matrix-group, half-plane-automorphisms, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, hyperbolic-distance, hyperbolic-isometry, isometries-of-the-half-plane, classification-of-hyperbolic-isometries, elliptic-and-parabolic-isometries, discrete-group-of-hyperbolic-isometries]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "3.1.2 Complete hyperbolic manifolds, Remark 3.1.4 다음 문단, p.75; 1.5.3 Discrete groups, Proposition 1.5.8, p.34; 3.1.3 Discrete groups, Example 3.1.12, p.76; 3.1.5 Congruence subgroups, p.77; 11.4.5 Torus bundles, Exercise 11.4.13, p.363"
    checked: original
    note: "출처는 리만 다양체의 등거리사상의 군이 이산인 것과 properly discontinuously 작용하는 것이 같다는 Proposition 1.5.8 을 쌍곡공간에 쓴다. 그 증명은 Isom(M) 이 리 군이고 작용이 proper 라는 정리(Theorem 1.5.4, Myers–Steenrod)에 기댄다. (3)은 상반평면과 h_A 꼴의 등거리사상에서 같은 내용이고, 그 정리 대신 행렬의 노름과 거리 사이의 등식 (1)과 행렬 공간의 콤팩트성으로 증명한다. Example 3.1.12 는 성분이 정수인 행렬이 주는 군이 이산 부분군이라는 예이고 (4)의 (i)과 같다. 출처는 PSL₂(ℝ) 에서 말한다. 3.1.5 는 법 m 으로 읽어 단위행렬이 되는 행렬의 부분군이 이산인 까닭을 PSL₂(ℤ) 가 이산이라는 데서 찾는다. (4)의 (i)에서 부분군으로 넘어가는 것이 이것이다. Exercise 11.4.13 은 SL₂(ℤ) 의 원소의 위수가 유한한 것이 A = ±I 이거나 |tr A| < 2 인 것과 같다는 연습문제이다. (4)의 (iii)은 아무 이산 부분군에서 한 방향을 말한 것이다."
  - ref: mathlib4-upper-half-plane
    loc: "isProperMap_smul_I, Mathlib/Analysis/Complex/UpperHalfPlane/ProperAction.lean:97–117; instProperSMul, 같은 파일:119–120; instProperlyDiscontinuousSL2RSubgroup, 같은 파일:124–129"
    checked: original
    note: "g 에 g • I 를 대응시키는 함수 SL(2, ℝ) → ℍ 가 고유사상(콤팩트 집합의 원상이 콤팩트)이라는 보조정리와, 그것에서 얻는 작용의 고유성이다. 출처는 콤팩트 집합으로 가는 g 의 아랫줄과 윗줄의 제곱의 합을 따로 위에서 어림한다. (1)은 네 성분의 제곱의 합을 거리로 정확히 적은 것이고, (3)의 첫째와 둘째 조건을 잇는 데 같은 구실을 한다. 124–129줄은 SL(2, ℝ) 의 이산 부분군이 상반평면에 고유 불연속으로 작용한다는 것을 작용의 고유성에서 얻는다. (3)의 (iii)에서 (i)로 가는 방향이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$SL_2(\mathbb{R})$는 [[special-linear-group|특수선형군]], 실행렬 $A$의 노름 $\lVert A \rVert_F$는 [[matrix-space-metric|행렬 공간의 노름과 거리]], $h_A(z) = (az + b)/(cz + d)$는 [[half-plane-automorphisms|상반평면의 쌍정칙 자기동형]], 쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], $\operatorname{Isom}(\mathfrak{H})$는 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]], "이산적으로 작용한다"는 [[discrete-group-of-hyperbolic-isometries|이산적으로 작용하는 등거리사상의 군]]의 것이다. $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$이면 $\lVert A \rVert_F = \sqrt{a^2 + b^2 + c^2 + d^2}$이다.

$\widetilde{\Gamma}$가 $SL_2(\mathbb{R})$의 [[subgroup|부분군]]이라 하고
$$
\Gamma = \{h_A : A \in \widetilde{\Gamma}\}
$$
로 둔다. $\Gamma$는 $\operatorname{Isom}(\mathfrak{H})$의 부분군이다.

다음이 성립한다.

1. (**노름과 변위**) $A \in SL_2(\mathbb{R})$이면
   $$
   \lVert A \rVert_F^2 = 2\cosh d_{\mathfrak{H}}(i, h_A(i))
   $$
   이고 $\lVert A^{-1} \rVert_F = \lVert A \rVert_F$이다. 따라서 $\lVert A \rVert_F \ge \sqrt{2}$이고, 등호가 성립하는 것은 정확히 $h_A(i) = i$일 때이다.
2. (**두 행렬이 한 사상을 준다**) $A$, $B \in \widetilde{\Gamma}$에 대하여 $h_A = h_B$인 것은 정확히 $B = A$이거나 $B = -A$일 때이다. $-I_2 \in \widetilde{\Gamma}$이면 $\Gamma$의 원소마다 그것을 주는 $\widetilde{\Gamma}$의 행렬이 정확히 둘이고, $-I_2 \notin \widetilde{\Gamma}$이면 정확히 하나이다. $\widetilde{\Gamma}$가 유한군인 것은 정확히 $\Gamma$가 유한군일 때이고, 이때 $-I_2 \in \widetilde{\Gamma}$이면 $|\widetilde{\Gamma}| = 2|\Gamma|$, $-I_2 \notin \widetilde{\Gamma}$이면 $|\widetilde{\Gamma}| = |\Gamma|$이다.
3. (**이산과 이산적으로 작용**) 다음 셋은 서로 같은 말이다.
   - (i) $\Gamma$가 $\mathfrak{H}$에 이산적으로 작용한다.
   - (ii) 모든 실수 $r$에서 $\{A \in \widetilde{\Gamma} : \lVert A \rVert_F \le r\}$이 유한집합이다.
   - (iii) 실수 $\varepsilon > 0$이 있어, $\lVert A - I_2 \rVert_F < \varepsilon$인 $A \in \widetilde{\Gamma}$는 $I_2$뿐이다.

   이때 $\widetilde{\Gamma}$를 $SL_2(\mathbb{R})$의 **이산 부분군**(discrete subgroup)이라 한다. 이산 부분군은 $M_{2 \times 2}(\mathbb{R})$에서 닫힌집합이고, [[dimension-of-a-matrix-group|행렬군의 차원과 이산 부분군]]의 뜻으로 이산인 [[closed-matrix-group|닫힌 행렬군]]이다.
4. (예와 옮기기)
   - (i) $SL_2(\mathbb{Z})$와 그 부분군은 모두 이산 부분군이고, (3)의 (iii)에서 $\varepsilon = 1$로 둘 수 있다.
   - (ii) $\widetilde{\Gamma}$가 이산 부분군이고 $B \in SL_2(\mathbb{R})$이면 $\widetilde{\Gamma}$의 부분군과 $B\widetilde{\Gamma}B^{-1} = \{BAB^{-1} : A \in \widetilde{\Gamma}\}$도 이산 부분군이다.
   - (iii) $\widetilde{\Gamma}$가 이산 부분군이고 $A \in \widetilde{\Gamma}$, $|\operatorname{tr} A| < 2$이면 $A^n = I_2$인 자연수 $n$이 있다.
:::

:::english
The group $SL_2(\mathbb{R})$, the norm $\lVert A \rVert_F$ of a real matrix, the map $h_A(z) = (az + b)/(cz + d)$, the hyperbolic distance $d_{\mathfrak{H}}$, the group $\operatorname{Isom}(\mathfrak{H})$ and the phrase "acts discretely" are as in the cited entries. For $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ we have $\lVert A \rVert_F = \sqrt{a^2 + b^2 + c^2 + d^2}$.

Let $\widetilde{\Gamma}$ be a subgroup of $SL_2(\mathbb{R})$ and put
$$
\Gamma = \{h_A : A \in \widetilde{\Gamma}\}.
$$
Then $\Gamma$ is a subgroup of $\operatorname{Isom}(\mathfrak{H})$.

The following hold.

1. (**Norm and displacement**) If $A \in SL_2(\mathbb{R})$, then
   $$
   \lVert A \rVert_F^2 = 2\cosh d_{\mathfrak{H}}(i, h_A(i))
   $$
   and $\lVert A^{-1} \rVert_F = \lVert A \rVert_F$. Hence $\lVert A \rVert_F \ge \sqrt{2}$, with equality if and only if $h_A(i) = i$.
2. (**Two matrices give one map**) For $A$, $B \in \widetilde{\Gamma}$ we have $h_A = h_B$ if and only if $B = A$ or $B = -A$. If $-I_2 \in \widetilde{\Gamma}$, each element of $\Gamma$ is given by exactly two matrices in $\widetilde{\Gamma}$; if $-I_2 \notin \widetilde{\Gamma}$, by exactly one. The group $\widetilde{\Gamma}$ is finite if and only if $\Gamma$ is finite, and then $|\widetilde{\Gamma}| = 2|\Gamma|$ if $-I_2 \in \widetilde{\Gamma}$ and $|\widetilde{\Gamma}| = |\Gamma|$ if $-I_2 \notin \widetilde{\Gamma}$.
3. (**Discrete and acting discretely**) The following three statements are equivalent.
   - (i) $\Gamma$ acts discretely on $\mathfrak{H}$.
   - (ii) For every real $r$ the set $\{A \in \widetilde{\Gamma} : \lVert A \rVert_F \le r\}$ is finite.
   - (iii) There is a real $\varepsilon > 0$ such that $I_2$ is the only $A \in \widetilde{\Gamma}$ with $\lVert A - I_2 \rVert_F < \varepsilon$.

   In this case $\widetilde{\Gamma}$ is called a **discrete subgroup** of $SL_2(\mathbb{R})$. A discrete subgroup is closed in $M_{2 \times 2}(\mathbb{R})$, and it is a closed matrix group that is discrete in the sense of the entry on the dimension of a matrix group.
4. (Examples and conjugation)
   - (i) $SL_2(\mathbb{Z})$ and all its subgroups are discrete subgroups, and one may take $\varepsilon = 1$ in (3)(iii).
   - (ii) If $\widetilde{\Gamma}$ is a discrete subgroup and $B \in SL_2(\mathbb{R})$, then the subgroups of $\widetilde{\Gamma}$ and $B\widetilde{\Gamma}B^{-1} = \{BAB^{-1} : A \in \widetilde{\Gamma}\}$ are discrete subgroups.
   - (iii) If $\widetilde{\Gamma}$ is a discrete subgroup, $A \in \widetilde{\Gamma}$ and $|\operatorname{tr} A| < 2$, then $A^n = I_2$ for some natural number $n$.
:::

## 직관

행렬을 네 수의 모임으로 보면 행렬 사이의 거리가 있습니다. 군이 이산이라는 것은 이 거리로 볼 때 단위행렬 곁에 다른 원소가 없다는 뜻입니다. 이산적으로 작용한다는 것은 상반평면의 점이 옮겨진 거리로 하는 말입니다. 행렬 쪽의 말과 점 쪽의 말이 같다는 것이 (3)입니다.

둘을 잇는 다리가 (1)입니다. 행렬의 성분이 크면 점 $i$가 멀리 가고, 점 $i$가 가까운 데로 가면 성분이 작습니다. 부등식이 아니라 등식이라 따질 것이 거의 없습니다.

군이라서 생기는 일도 하나 있습니다. 단위행렬 곁이 비어 있으면 다른 원소의 곁도 비어 있습니다. $A$ 곁에 $A'$이 있으면 $A^{-1}A'$이 단위행렬 곁에 오기 때문입니다. 다만 "곁"의 크기는 $A$의 노름이 클수록 줄어듭니다. 그래서 노름을 $r$ 이하로 묶어 두고 셉니다.

행렬 $A$와 $-A$는 같은 사상을 줍니다. 원소를 셀 때 두 배가 되는 일이 있지만, 유한한지 아닌지는 바뀌지 않습니다.

## 증명

:::idea
(1)은 $h_A(i)$의 허수부와 절댓값을 성분으로 적는 계산이다. (3)의 (iii)에서 (ii)로 갈 때는 노름이 $r$ 이하인 서로 다른 두 원소의 거리가 $\varepsilon/r$ 이상임을 보이고, 콤팩트한 닫힌 공을 작은 공 유한 개로 덮는다.
:::

:::hint
$A$, $A' \in \widetilde{\Gamma}$가 다르면 $A^{-1}A' \ne I_2$이다. $A^{-1}A' - I_2 = A^{-1}(A' - A)$의 노름을 위에서 어림하면?
:::

:::proof
노름의 성질은 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (1)과 (2)이다. [[half-plane-automorphisms|상반평면의 쌍정칙 자기동형]]의 (3)에 의해 $A$에 $h_A$를 대응시키는 함수는 군 준동형이므로 $\Gamma$는 그 상으로서 부분군이고([[homomorphism-kernel-and-image|준동형의 핵과 상]]), 원소는 쌍곡 등거리사상이다([[hyperbolic-isometry|쌍곡 등거리사상]]의 (1)).

**1의 증명.** $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$이고 $w = h_A(i)$라 하자. $|ci + d|^2 = c^2 + d^2$이므로 같은 항목의 (1)에 의해
$$
\begin{aligned}
\operatorname{Im} w &= \frac{1}{c^2 + d^2}, \\
|w|^2 &= \frac{|ai + b|^2}{|ci + d|^2} = \frac{a^2 + b^2}{c^2 + d^2}
\end{aligned}
$$
이다. [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (1)에 의해
$$
\begin{aligned}
2\cosh d_{\mathfrak{H}}(w, i) &= \frac{|w|^2 + 1}{\operatorname{Im} w} \\
&= a^2 + b^2 + c^2 + d^2
\end{aligned}
$$
이다. $A^{-1} = \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$이므로 노름이 같다. $\cosh t \ge 1$이고 등호는 $t = 0$일 때뿐이므로([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]) 나머지가 나온다.

**2의 증명.** 첫 문장은 상반평면의 쌍정칙 자기동형의 (3)이다. $A \in \widetilde{\Gamma}$일 때 $-A \in \widetilde{\Gamma}$인 것은 $-I_2 = (-A)A^{-1} \in \widetilde{\Gamma}$인 것과 같고, $A \ne -A$이다. 따라서 $\Gamma$의 원소마다 그것을 주는 행렬이 둘이거나 하나이다. $\widetilde{\Gamma}$가 유한집합이면 그 상 $\Gamma$도 유한집합이고, $\Gamma$가 유한집합이면 $\widetilde{\Gamma}$는 원소가 둘 이하인 서로소인 집합 유한 개의 합집합이다. 개수는 이 합집합에서 읽는다([[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)).

**3의 증명.** (i)이면 (ii)이다. $\lVert A \rVert_F \le r$이면 (1)에 의해 $r \ge \sqrt{2}$이고 $\cosh d_{\mathfrak{H}}(i, h_A(i)) \le r^2/2$이다. $R = \operatorname{arcosh}(r^2/2)$로 두면([[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]) $d_{\mathfrak{H}}(i, h_A(i)) \le R$이고, (i)에 의해 이런 $h_A \in \Gamma$는 유한 개이다. (2)에 의해 $h_A$마다 $A$는 많아야 둘이므로 이런 $A$도 유한 개이다.

(ii)이면 (i)이다. $r \ge 0$이고 $d_{\mathfrak{H}}(i, h_A(i)) \le r$이면 $\lVert A \rVert_F \le \sqrt{2\cosh r}$이므로 이런 $A$는 유한 개이고, 이런 $h_A$도 유한 개이다. [[discrete-group-of-hyperbolic-isometries|이산적으로 작용하는 등거리사상의 군]]의 (1)을 점 $i$에서 쓴다.

(ii)이면 (iii)이다. $\lVert A - I_2 \rVert_F < 1$이면 $\lVert A \rVert_F < 1 + \sqrt{2}$이므로 이런 $A \in \widetilde{\Gamma}$는 유한 개이다. $1$과, 이 가운데 $I_2$가 아닌 $A$의 $\lVert A - I_2 \rVert_F$로 이루어진 양의 실수의 유한집합의 최솟값을 $\varepsilon$으로 둔다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1), (5)).

(iii)이면 (ii)이다. (1)에 의해 $r \ge \sqrt{2}$인 경우를 보이면 된다. $A$, $A' \in \widetilde{\Gamma}$이고 $A \ne A'$이며 $\lVert A \rVert_F \le r$이라 하자. $A^{-1}A'$은 $I_2$가 아닌 $\widetilde{\Gamma}$의 원소이므로
$$
\begin{aligned}
\varepsilon &\le \lVert A^{-1}A' - I_2 \rVert_F \\
&= \lVert A^{-1}(A' - A) \rVert_F \\
&\le \lVert A^{-1} \rVert_F \lVert A' - A \rVert_F \\
&\le r\lVert A' - A \rVert_F
\end{aligned}
$$
이고, 따라서 $\lVert A' - A \rVert_F \ge \varepsilon/r$이다. 닫힌 공 $K = \{B \in M_{2 \times 2}(\mathbb{R}) : \lVert B \rVert_F \le r\}$는 콤팩트이다(행렬 공간의 노름과 거리의 (5)의 (ii)). $K$의 점을 중심으로 하고 반지름이 $\varepsilon/(2r)$인 열린 공 전체가 $K$를 덮으므로 그 가운데 유한 개가 $K$를 덮는다. 이 공 하나의 두 점 사이의 거리는 $\varepsilon/r$보다 작으므로, 공마다 드는 $K \cap \widetilde{\Gamma}$의 원소는 많아야 하나이다. 따라서 $K \cap \widetilde{\Gamma}$는 유한집합이다.

끝으로 $\widetilde{\Gamma}$가 이 조건들을 만족한다고 하자. $B \in M_{2 \times 2}(\mathbb{R})$이고 $B \notin \widetilde{\Gamma}$이면, (ii)에 의해 $\lVert A - B \rVert_F < 1$인 $A \in \widetilde{\Gamma}$는 유한 개이고 이 거리들은 양수이다. $1$과 이 거리들의 최솟값을 $s$라 하면 중심이 $B$이고 반지름이 $s$인 열린 공은 $\widetilde{\Gamma}$와 만나지 않는다. 따라서 $\widetilde{\Gamma}$는 닫힌집합이고, $GL_2(\mathbb{R})$의 부분군이므로 닫힌 행렬군이다. 행렬군의 차원과 이산 부분군의 이산의 정의는 (iii)과 같은 조건이다.

**4의 증명.** (i) $A \in SL_2(\mathbb{Z})$이고 $\lVert A - I_2 \rVert_F < 1$이면 $A - I_2$의 네 성분은 절댓값이 $1$보다 작은 정수이므로 모두 $0$이다. 부분군에서도 그렇다.

(ii) $\widetilde{\Gamma}$의 부분군이 (iii)을 만족하는 것은 분명하다. $B\widetilde{\Gamma}B^{-1}$이 주는 등거리사상의 군은 $h_B \Gamma h_B^{-1}$이고, 이산적으로 작용하는 등거리사상의 군의 (5)에 의해 이산적으로 작용한다.

(iii) $f = h_A$로 두자. $|\operatorname{tr} A| < 2$이므로 $A$는 $I_2$도 $-I_2$도 아니고 $f$는 타원형 등거리사상이다([[classification-of-hyperbolic-isometries|대각합과 고정점에 의한 분류]]). 이산적으로 작용하는 등거리사상의 군의 (6)에 의해 $f^m = 1$인 자연수 $m$이 있다. $h_{A^m} = f^m$이 항등함수이므로 $A^m$은 $I_2$이거나 $-I_2$이고, $A^{2m} = I_2$이다.
:::

## 예시와 반례

:::example[성분이 정수인 행렬 하나에서 (1)을 확인하기]
$A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$이면 $\lVert A \rVert_F^2 = 7$입니다. 한편 $h_A(i) = \dfrac{1 + 2i}{1 + i} = \dfrac{3 + i}{2}$이므로 $|h_A(i)|^2 = \dfrac{5}{2}$, $\operatorname{Im} h_A(i) = \dfrac{1}{2}$이고
$$
2\cosh d_{\mathfrak{H}}(i, h_A(i)) = \frac{5/2 + 1}{1/2} = 7
$$
입니다.
:::

:::example[$-I_2$가 들어 있지 않은 이산 부분군]
$\widetilde{\Gamma} = \Bigl\{\begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix} : n \in \mathbb{Z}\Bigr\}$은 $SL_2(\mathbb{Z})$의 부분군이므로 이산 부분군입니다. 이 군은 정수만큼 가로로 미는 사상을 하나씩 줍니다. 여기에 $-1$배를 한 행렬까지 모두 모으면 역시 이산 부분군이 되지만, 이번에는 같은 사상을 두 행렬이 줍니다. 사상의 군 $\Gamma$는 같습니다.
:::

:::counterexample[성분이 $a + b\sqrt{2}$ 꼴인 행렬의 군]
$a$, $b$가 정수일 때 $a + b\sqrt{2}$ 꼴인 수의 합과 곱은 다시 이 꼴입니다. 이런 수를 성분으로 하고 행렬식이 $1$인 $2 \times 2$ 행렬 전체는 $SL_2(\mathbb{R})$의 부분군입니다. $0 < \sqrt{2} - 1 < 1$이므로 $(\sqrt{2} - 1)^n$은 $0$으로 수렴하고, 이 군의 원소
$$
\begin{pmatrix} 1 & (\sqrt{2} - 1)^n \\ 0 & 1 \end{pmatrix}
$$
은 $I_2$가 아니면서 $I_2$에 얼마든지 가깝습니다. 따라서 이 군은 이산 부분군이 아닙니다.
:::

:::counterexample[위수가 무한한 회전 행렬이 생성하는 군]
$i$를 고정하고 위수가 무한한 타원형 등거리사상을 $h_A$로 적고([[elliptic-and-parabolic-isometries|타원형과 포물형 등거리사상]]의 (4)) $\widetilde{\Gamma} = \{A^n : n \in \mathbb{Z}\}$로 둡시다. 모든 원소가 $i$를 고정하므로 (1)에 의해 노름이 모두 $\sqrt{2}$입니다. 원소가 무한히 많으므로 (3)의 (ii)가 $r = \sqrt{2}$에서 이미 깨집니다.
:::

:::remark[켤레가 드는 등거리사상이 있는 군]
$\overline{h}_M$ 꼴의 원소가 있는 군은 $SL_2(\mathbb{R})$의 부분군에서 이렇게 얻을 수 없습니다. 그런 군이 이산적으로 작용하는지는 [[discrete-group-of-hyperbolic-isometries|이산적으로 작용하는 등거리사상의 군]]의 정의와 판정으로 따집니다.
:::

## 확인 질문

:::check[$\widetilde{\Gamma}$가 이산 부분군이고 모든 원소의 노름이 어떤 수 $r$ 이하이면 $\widetilde{\Gamma}$는 어떤 군인가?]
유한군입니다. (3)의 (ii)의 집합이 $\widetilde{\Gamma}$ 전체가 되기 때문입니다.
:::

:::check[$\Gamma = \{1\}$인 $\widetilde{\Gamma}$는 무엇인가?]
$\{I_2\}$와 $\{I_2, -I_2\}$ 둘입니다. 항등함수를 주는 행렬이 $I_2$와 $-I_2$뿐이기 때문입니다. 둘 다 이산 부분군입니다.
:::
