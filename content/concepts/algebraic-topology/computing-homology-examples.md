---
title: 스미스 표준형으로 계산한 호몰로지의 예
title_en: Examples of Computing Homology by Smith Normal Forms
aliases: [정사각형의 둘레의 호몰로지, 대각선으로 나눈 정사각형의 호몰로지, 사면체의 겉면의 호몰로지, homology of the boundary of a tetrahedron, computing homology examples]
kind: proposition
proof: full
field: algebraic-topology
msc: ["55U10", "55N10"]
level: undergrad
summary: "정사각형의 둘레, 대각선으로 나눈 정사각형, 꼭짓점 넷인 단체의 둘레에서 정수 경계 행렬을 기본 행·열 연산으로 스미스 표준형으로 바꾸어 모든 정수 계수 호몰로지를 구한다. 셋 모두 0번째 호몰로지는 ℤ 이고, 1번째는 차례로 ℤ, 0, 0, 2번째는 0, 0, ℤ 이며 꼬임 계수는 없다. 오일러 지표는 0, 1, 2 이다."
requires: [abstract-simplicial-complex, field, simplicial-complex-examples, direct-sum-of-modules, structure-theorem-invariant-factor-form, elementary-matrix-over-a-ring, equivalent-matrices, smith-normal-form, boundary-map, boundary-matrix, homology-vanishes-above-dimension, homology-as-a-cokernel, betti-numbers-and-torsion-coefficients, homology-with-field-coefficients, euler-characteristic-of-a-complex, euler-poincare-formula]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.2 Homology Groups 소절, Example 4.1.4와 Example 4.1.5, p.57 (postol.txt:2847–2860); 4.1.7 소절, Theorem 4.1.36 뒤 문단, p.69 (postol.txt:3526–3527)"
    checked: original
    note: "출처 Example 4.1.4 는 정사각형의 둘레에서 1-순환을 변의 계수의 연립방정식으로 구해 H_1 = Z_1 ≅ ℤ 를 얻고, Example 4.1.5 는 대각선 변을 더한 꽉 찬 정사각형에서 Z_1 의 기저 둘이 두 삼각형의 경계임을 보여 H_1 = 0 과 H_2 = 0 을 얻는다. 이 항목의 (2), (3)이 같은 두 복합체이고, 같은 결과를 경계 행렬의 스미스 표준형으로 얻는다. Theorem 4.1.36 뒤 문단은 X = S² 이면 β_0 = β_2 = 1, β_1 = 0 이고 χ(X) = 2 라고 적는데, 이 항목의 (4)의 E 의 베티 수와 오일러 지표가 같은 값이다."
  - ref: mishra-simplicial-homology
    loc: "Example 'Homology Group of Boundary of Square', 5HomologyGroups.tex:1474–1580; Example 'Homology Group of Triangulated Boundary of Square', 5HomologyGroups.tex:1582–1743; Example '2-Cycle', 5HomologyGroups.tex:1147–1191; Example '2-Boundaries of a Tetrahedron', 5HomologyGroups.tex:1227–1249"
    checked: original
    note: "출처 'Homology Group of Boundary of Square' 는 정사각형의 둘레의 호몰로지를, 'Homology Group of Triangulated Boundary of Square' 는 대각선으로 나눈 정사각형의 호몰로지를 계산한다. 뒤의 것의 Step 3(1737–1742)은 ker ∂_1 과 im ∂_2 의 rank 가 둘 다 2 라는 것에서 H_1(K) ≅ 0 이라고 결론짓는다. rank 가 같은 것만으로는 몫에 꼬임이 남을 수 있으므로(ℤ 안의 2ℤ), 이 항목의 (3)은 [∂_2] 의 스미스 표준형의 대각성분이 1 이라는 것으로 이 결론을 얻는다. '2-Cycle' 은 사면체의 네 삼각형으로 만든 2-사슬 σ_1 − σ_2 + σ_3 − σ_4 의 경계가 0 임을 계산하고, 이 항목의 (4)의 증명에서 E 의 [∂_2] 의 넷째 열이 첫째 − 둘째 + 셋째 열이라는 것이 같은 계산이다. 확인 질문 '$E$에서 0이 아닌 2-순환 하나는?' 의 답도 같은 2-사슬이다. '2-Boundaries of a Tetrahedron' 은 사면체의 네 삼각형 각각의 경계를 적고, 이것이 E 의 [∂_2] 의 네 열이다. 반례 '자유 계수가 같다는 것만으로는 1번째 호몰로지가 영가군이라고 할 수 없다' 가 위 Step 3 의 결론에 대한 주의와 같은 점을 다룬다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 체 계수 차원 공식(보편 계수와 대조)과 예의 스미스 표준형을 확인"
---

:::statement
단체 복합체와 $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 대각선으로 나눈 정사각형 $Q$, 정사각형의 둘레 $P$, 단체의 둘레는 [[simplicial-complex-examples|단체 복합체의 예]]의 (5), (2)의 것이다. $\{0, 1, 2, 3\}$ 위의 단체의 둘레, 곧 $\{0, 1, 2, 3\}$의 공집합도 전체도 아닌 부분집합 전체의 집합을 이 항목에서 $E$로 쓴다. 나열과 정수 계수 경계 행렬 $[\partial_p]_{h'h}$는 [[boundary-matrix|경계 행렬]]의 것, 스미스 표준형은 [[smith-normal-form|스미스 표준형]]의 것, $H_p(K) = H_p(K; \mathbb{Z})$, 베티 수 $b_p(K)$와 꼬임 계수는 [[betti-numbers-and-torsion-coefficients|베티 수와 꼬임 계수]]의 것, 오일러 지표는 [[euler-characteristic-of-a-complex|오일러 지표]]의 것이다.

세 복합체의 $0$-단체는 모두 $\{0\}$, $\{1\}$, $\{2\}$, $\{3\}$이고, 이것을 이 차례로 늘어놓은 나열을 $h'$이라 하자. $1$-단체의 나열은 다음 차례로 둔다.

- $P$: $\{0, 1\}$, $\{1, 2\}$, $\{2, 3\}$, $\{0, 3\}$
- $Q$: $\{0, 1\}$, $\{1, 2\}$, $\{2, 3\}$, $\{0, 2\}$, $\{0, 3\}$
- $E$: $\{0, 1\}$, $\{1, 2\}$, $\{2, 3\}$, $\{0, 2\}$, $\{0, 3\}$, $\{1, 3\}$

$2$-단체의 나열은 $Q$에서 $\{0, 1, 2\}$, $\{0, 2, 3\}$, $E$에서 $\{0, 1, 2\}$, $\{0, 1, 3\}$, $\{0, 2, 3\}$, $\{1, 2, 3\}$의 차례로 둔다.

1. (공통인 $[\partial_1]$) 세 복합체 모두에서 $[\partial_1]$의 스미스 표준형으로서 영이 아닌 대각성분이 $1, 1, 1$인 것이 있다. 따라서 $B_0$의 자유 계수는 $3$이다.
2. (정사각형의 둘레) $H_0(P)$와 $H_1(P)$는 $\mathbb{Z}$와 동형이고, 다른 모든 정수 $p$에서 $H_p(P)$는 영가군이다. $b_0(P) = b_1(P) = 1$이고, $P$에는 어느 차원에서도 꼬임 계수가 없다. $P$의 오일러 지표는 $0$이다.
3. (대각선으로 나눈 정사각형) $[\partial_2]$의 스미스 표준형으로서 영이 아닌 대각성분이 $1, 1$인 것이 있다. $H_0(Q)$는 $\mathbb{Z}$와 동형이고, 다른 모든 정수 $p$에서 $H_p(Q)$는 영가군이다. $b_0(Q) = 1$이고, 꼬임 계수는 없다. $Q$의 오일러 지표는 $1$이다.
4. (꼭짓점 넷인 단체의 둘레) $[\partial_2]$의 스미스 표준형으로서 영이 아닌 대각성분이 $1, 1, 1$인 것이 있다. $H_0(E)$와 $H_2(E)$는 $\mathbb{Z}$와 동형이고, 다른 모든 정수 $p$에서 $H_p(E)$는 영가군이다. $b_0(E) = b_2(E) = 1$이고, 꼬임 계수는 없다. $E$의 오일러 지표는 $2$이다.
5. (체 계수) $F$가 [[field|체]]이면 $P$, $Q$, $E$의 모든 정수 $p$에서 $\dim_F H_p(\,\cdot\,; F)$는 위의 베티 수와 같다.
:::

:::english
Simplicial complexes and $K^{(p)}$ are as in the entry on simplicial complexes, and the diagonally divided square $Q$, the boundary of the square $P$ and the boundary of a simplex are as in (5) and (2) of the entry on examples of simplicial complexes. In this entry $E$ denotes the boundary of the simplex on $\{0, 1, 2, 3\}$, the set of all subsets of $\{0, 1, 2, 3\}$ that are neither empty nor the whole set. Listings and integer boundary matrices $[\partial_p]_{h'h}$ are as in the entry on boundary matrices, Smith normal forms as in their entry, $H_p(K) = H_p(K; \mathbb{Z})$, the Betti number $b_p(K)$ and torsion coefficients as in the entry on Betti numbers and torsion coefficients, and the Euler characteristic as in its entry.

The $0$-simplices of all three complexes are $\{0\}$, $\{1\}$, $\{2\}$, $\{3\}$; let $h'$ be the listing in this order. The $1$-simplices are listed in the following orders.

- $P$: $\{0, 1\}$, $\{1, 2\}$, $\{2, 3\}$, $\{0, 3\}$
- $Q$: $\{0, 1\}$, $\{1, 2\}$, $\{2, 3\}$, $\{0, 2\}$, $\{0, 3\}$
- $E$: $\{0, 1\}$, $\{1, 2\}$, $\{2, 3\}$, $\{0, 2\}$, $\{0, 3\}$, $\{1, 3\}$

The $2$-simplices are listed as $\{0, 1, 2\}$, $\{0, 2, 3\}$ for $Q$ and $\{0, 1, 2\}$, $\{0, 1, 3\}$, $\{0, 2, 3\}$, $\{1, 2, 3\}$ for $E$.

1. (The common $[\partial_1]$) For each of the three complexes, $[\partial_1]$ has a Smith normal form with nonzero diagonal entries $1, 1, 1$. Hence $B_0$ has free rank $3$.
2. (Boundary of the square) $H_0(P)$ and $H_1(P)$ are isomorphic to $\mathbb{Z}$, and $H_p(P)$ is the zero module for every other integer $p$. $b_0(P) = b_1(P) = 1$, and $P$ has no torsion coefficients in any dimension. The Euler characteristic of $P$ is $0$.
3. (Diagonally divided square) $[\partial_2]$ has a Smith normal form with nonzero diagonal entries $1, 1$. $H_0(Q)$ is isomorphic to $\mathbb{Z}$, and $H_p(Q)$ is the zero module for every other integer $p$. $b_0(Q) = 1$ and there are no torsion coefficients. The Euler characteristic of $Q$ is $1$.
4. (Boundary of the simplex on four vertices) $[\partial_2]$ has a Smith normal form with nonzero diagonal entries $1, 1, 1$. $H_0(E)$ and $H_2(E)$ are isomorphic to $\mathbb{Z}$, and $H_p(E)$ is the zero module for every other integer $p$. $b_0(E) = b_2(E) = 1$ and there are no torsion coefficients. The Euler characteristic of $E$ is $2$.
5. (Field coefficients) If $F$ is a field, then for $P$, $Q$, $E$ and every integer $p$, $\dim_F H_p(\,\cdot\,; F)$ equals the Betti number above.
:::

## 직관

세 복합체는 꼭짓점이 같고 위로 갈수록 단체가 늘어납니다. 정사각형의 둘레에는 메워지지 않은 고리가 하나 있어 $H_1$이 $\mathbb{Z}$입니다. 대각선과 두 삼각형을 넣으면 그 고리가 메워져 $H_1$이 사라집니다. 꼭짓점 넷의 모든 변과 모든 삼각형을 넣은 $E$는 사면체의 겉면이고, 고리는 모두 메워지지만 네 삼각형이 속이 빈 닫힌 겉면을 이루어 $H_2$가 $\mathbb{Z}$가 됩니다.

계산은 늘 같은 순서입니다. 경계 행렬을 기본 행·열 연산으로 스미스 표준형으로 바꾸어 영이 아닌 대각성분을 읽고, [[homology-as-a-cokernel|경계 행렬의 스미스 표준형으로 읽는 호몰로지]]의 (3)에 넣습니다. 여기서는 대각성분이 모두 $1$이라 꼬임이 생기지 않습니다.

## 증명

:::idea
경계 행렬을 적고, 한 열에 다른 열의 정수배를 더하는 연산으로 다른 열들의 일차결합인 열을 영으로 만든 뒤, 행 연산으로 남은 부분을 단위행렬로 만든다. 그다음은 경계 행렬의 스미스 표준형으로 읽는 호몰로지의 (3)에 $n$, $t$, $t'$을 넣는 셈이다.
:::

:::proof
**행렬.** [[boundary-map|경계 사상]]의 정의에 의해 $a < b$이면 $\partial_1(e_{\{a, b\}}) = e_{\{b\}} - e_{\{a\}}$이고, $a < b < c$이면
$$
\begin{aligned}
\partial_2(e_{\{a, b, c\}}) &= e_{\{b, c\}} - e_{\{a, c\}} \\
&\qquad + e_{\{a, b\}}
\end{aligned}
$$
이다. 경계 행렬의 정의에 의해 $[\partial_p]$의 $k$번째 열은 $k$번째 단체의 경계의 좌표이다. $E$의 $[\partial_1]$은
$$
\begin{pmatrix}
-1 & 0 & 0 & -1 & -1 & 0 \\
1 & -1 & 0 & 0 & 0 & -1 \\
0 & 1 & -1 & 1 & 0 & 0 \\
0 & 0 & 1 & 0 & 1 & 1
\end{pmatrix}
$$
이고, $P$의 $[\partial_1]$은 이것의 $1, 2, 3, 5$번째 열, $Q$의 $[\partial_1]$은 $1$–$5$번째 열로 된 행렬이다. $Q$의 $[\partial_2]$는
$$
\begin{pmatrix}
1 & 0 \\
1 & 0 \\
0 & 1 \\
-1 & 1 \\
0 & -1
\end{pmatrix}
$$
이고, $E$의 $[\partial_2]$는
$$
\begin{pmatrix}
1 & 1 & 0 & 0 \\
1 & 0 & 0 & 1 \\
0 & 0 & 1 & 1 \\
-1 & 0 & 1 & 0 \\
0 & -1 & -1 & 0 \\
0 & 1 & 0 & -1
\end{pmatrix}
$$
이다.

아래에서 쓰는 연산은 [[elementary-matrix-over-a-ring|환 위의 기본행렬과 기본 행·열 연산]]의 행 바꾸기, 한 행(열)에 다른 행(열)의 정수배를 더하기, 한 행에 가역원 $-1$을 곱하기이고, [[equivalent-matrices|동치인 행렬]]의 (3)에 의해 이런 연산의 결과는 처음 행렬과 동치이다. 결과가 스미스 표준형이면 그것은 처음 행렬의 스미스 표준형이다.

**(1)** $[\partial_1]$의 첫 세 열을 $c_1$, $c_2$, $c_3$이라 하자. $\{0, 2\}$, $\{0, 3\}$, $\{1, 3\}$의 열은 차례로 $c_1 + c_2$, $c_1 + c_2 + c_3$, $c_2 + c_3$이다(성분마다 더해 보면 된다). 그 열에서 $c_1$, $c_2$, $c_3$을 필요한 만큼 빼면 영벡터가 되므로, 세 복합체 모두 $[\partial_1]$은 첫 세 열이 $c_1$, $c_2$, $c_3$이고 나머지 열이 영인 행렬과 동치이다. 여기서 둘째 행에 첫째 행을 더하고, 셋째 행에 (새) 둘째 행을 더하고, 넷째 행에 (새) 셋째 행을 더하면 첫 세 행의 첫 세 열이 $-I_3$이고 넷째 행이 영인 행렬이 된다. 첫 세 행에 $-1$을 곱하면 $(i, i)$ 성분이 $1$($i = 1, 2, 3$)이고 다른 성분이 모두 $0$인 행렬이 되고, $1 \mid 1$이므로 이것은 스미스 표준형이다. [[homology-as-a-cokernel|경계 행렬의 스미스 표준형으로 읽는 호몰로지]]의 (2)의 (i)에 의해 $B_0$의 자유 계수는 $3$이다.

**(3)의 행렬.** $Q$의 $[\partial_2]$의 행을 위에서부터 $r_1, \dots, r_5$라 하자. $r_2$에서 $r_1$을 빼고, $r_4$에 $r_1 - r_3$을 더하고, $r_5$에 $r_3$을 더하면 $r_2$, $r_4$, $r_5$가 영이 된다. 둘째 행과 셋째 행을 바꾸면 $(1, 1)$, $(2, 2)$ 성분이 $1$이고 다른 성분이 $0$인 스미스 표준형이 된다.

**(4)의 행렬.** $E$의 $[\partial_2]$의 열을 $s_1, \dots, s_4$라 하면 $s_4 = s_1 - s_2 + s_3$이므로, 넷째 열에서 $s_1$과 $s_3$을 빼고 $s_2$를 더하면 넷째 열이 영이 된다. 이제 행을 $\{0, 1\}$, $\{1, 2\}$, $\{2, 3\}$, $\{0, 2\}$, $\{0, 3\}$, $\{1, 3\}$의 행이라 부르면, $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$의 행의 첫 세 성분은 차례로 $(1, 0, 0)$, $(0, 1, 0)$, $(0, 0, 1)$이다. $\{0, 1\}$의 행에서 $\{1, 2\}$와 $\{1, 3\}$의 행을 빼고, $\{0, 2\}$의 행에 $\{1, 2\}$의 행을 더하고 $\{2, 3\}$의 행을 빼고, $\{0, 3\}$의 행에 $\{1, 3\}$과 $\{2, 3\}$의 행을 더하면 이 세 행이 영이 된다. 행을 바꾸어 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$의 행을 차례로 위의 세 자리에 두면 $(i, i)$ 성분이 $1$($i = 1, 2, 3$)이고 다른 성분이 $0$인 스미스 표준형이 된다.

**호몰로지.** 아래에서 $n = |K^{(p)}|$, $t$, $t'$은 경계 행렬의 스미스 표준형으로 읽는 호몰로지의 (3)의 것이고, $t$, $t'$은 같은 항목의 (2)의 (i)에 의해 위의 스미스 표준형의 영이 아닌 대각성분의 개수이며, $p = 0$이면 같은 항목의 (2)의 마지막 문장에 의해 $t = 0$이다. 같은 항목의 (3)의 (ii)에서 대각성분이 모두 $1$이면 $d'$은 빈 열이고, [[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리(불변 인자 꼴)]]의 정의에 의해 $\mathcal{Z}(d'; r) = \mathbb{Z}^r$이다. [[direct-sum-of-modules|가군의 유한 직합]]의 (2), (3)에 의해 $\mathbb{Z}^0$은 영가군이고 $\mathbb{Z}^1$은 $\mathbb{Z}$와 동형이다.

- $p = 0$: 세 복합체 모두 $n = 4$, $t = 0$, $t' = 3$이고, (1)의 대각성분이 모두 $1$이므로 경계 행렬의 스미스 표준형으로 읽는 호몰로지의 (3)의 (ii)에 의해 $H_0 \cong \mathbb{Z}^1$이다.
- $P$, $p = 1$: $n = 4$, $t = 3$이고 [[simplicial-complex-examples|단체 복합체의 예]]의 (3)의 (i)에 의해 $P^{(2)} = \emptyset$이므로 경계 행렬의 스미스 표준형으로 읽는 호몰로지의 (3)의 (i)에 의해 $H_1(P) \cong \mathbb{Z}^1$이다.
- $Q$, $p = 1$: $n = 5$, $t = 3$, $t' = 2$이므로 경계 행렬의 스미스 표준형으로 읽는 호몰로지의 (3)의 (ii)에 의해 $H_1(Q) \cong \mathbb{Z}^0$이다. $Q$, $p = 2$: $n = 2$, $t = 2$이고 단체 복합체의 예의 (5)에 의해 $Q^{(3)} = \emptyset$이므로 경계 행렬의 스미스 표준형으로 읽는 호몰로지의 (3)의 (i)에 의해 $H_2(Q) \cong \mathbb{Z}^0$이다.
- $E$, $p = 1$: $n = 6$, $t = 3$, $t' = 3$이므로 경계 행렬의 스미스 표준형으로 읽는 호몰로지의 (3)의 (ii)에 의해 $H_1(E) \cong \mathbb{Z}^0$이다. $E$, $p = 2$: $n = 4$, $t = 3$이고 단체 복합체의 예의 (2)에 의해 $E^{(3)} = \emptyset$이므로 경계 행렬의 스미스 표준형으로 읽는 호몰로지의 (3)의 (i)에 의해 $H_2(E) \cong \mathbb{Z}^1$이다.

그 밖의 정수 $p$에서는 $K^{(p)} = \emptyset$이므로 [[homology-vanishes-above-dimension|차원보다 큰 곳의 호몰로지]]의 (1)에 의해 $H_p$는 영가군이다. 베티 수는 베티 수와 꼬임 계수의 (2)와 (1)에 의해 위의 $n - t - t'$이다. 꼬임 계수는 같은 항목의 (3)에 의해 양수인 스미스 표준형의 영이 아닌 대각성분 가운데 $2$ 이상인 것인데, 위의 스미스 표준형의 대각성분은 모두 $1$이므로 하나도 없다.

오일러 지표는 단체 복합체의 예의 (5), (2)에서 세어 $P$가 $4 - 4 = 0$, $Q$가 $4 - 5 + 2 = 1$, $E$가 $4 - 6 + 4 = 2$이다. [[euler-poincare-formula|오일러–푸앵카레 공식]]의 (1)에 의해 베티 수의 교대합 $1 - 1$, $1$, $1 - 0 + 1$과도 같아야 하고, 실제로 같다.

**(5)** 꼬임 계수가 없으므로 [[homology-with-field-coefficients|체 계수 호몰로지의 차원]]의 (3), (4)에서 $u_p = u_{p-1} = 0$이고 $\dim_F H_p(\,\cdot\,; F) = b_p$이다.
:::

## 예시와 반례

:::example[행 연산의 한 단계를 직접 따라가기]
(1)의 $[\partial_1]$에서 열을 줄인 뒤의 첫 세 열은
$$
\begin{pmatrix}
-1 & 0 & 0 \\
1 & -1 & 0 \\
0 & 1 & -1 \\
0 & 0 & 1
\end{pmatrix}
$$
입니다. 둘째 행에 첫째 행을 더하면 $(0, -1, 0)$, 셋째 행에 새 둘째 행을 더하면 $(0, 0, -1)$, 넷째 행에 새 셋째 행을 더하면 $(0, 0, 0)$이 되어 위의 세 행이 $-I_3$입니다. 행마다 위의 행을 더해 내려가는 이 연산은 꼭짓점 $0$에서 $3$까지 변을 따라가는 것과 같습니다.
:::

:::counterexample[자유 계수가 같다는 것만으로는 1번째 호몰로지가 영가군이라고 할 수 없다]
$Q$에서 $Z_1(Q)$와 $B_1(Q)$는 둘 다 자유 계수가 $2$입니다([[homology-as-a-cokernel|경계 행렬의 스미스 표준형으로 읽는 호몰로지]]의 (2)의 (ii)와 (i)에 의해 $5 - 3$과 $2$). 하지만 자유 계수가 같은 두 자유 가군의 몫은 영가군이 아닐 수 있습니다. $\mathbb{Z}$와 그 부분가군 $2\mathbb{Z}$는 둘 다 자유 계수가 $1$이지만 몫 $\mathbb{Z}/2\mathbb{Z}$는 원소가 둘입니다. $H_1(Q)$가 영가군이라는 것은 $[\partial_2]$의 스미스 표준형의 대각성분이 $2$ 이상이 아니라 $1$이라는 데서 나옵니다.
:::

## 확인 질문

:::check[$E$에서 0이 아닌 2-순환 하나는?]
증명의 열 관계 $s_4 = s_1 - s_2 + s_3$에 의해
$$
\begin{aligned}
&e_{\{0,1,2\}} - e_{\{0,1,3\}} \\
&\quad + e_{\{0,2,3\}} - e_{\{1,2,3\}}
\end{aligned}
$$
의 경계는 $s_1 - s_2 + s_3 - s_4 = 0$입니다. $E^{(3)} = \emptyset$이라 $B_2(E) = \{0\}$이므로 이 순환의 류는 $0$이 아닙니다. 또 $s_1$, $s_2$, $s_3$은 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$의 행만 보아도 일차독립이므로, $a s_1 + b s_2 + c s_3 + d s_4 = (a + d)s_1 + (b - d)s_2 + (c + d)s_3 = 0$이면 $a = -d$, $b = d$, $c = -d$입니다. 곧 $2$-순환은 모두 위 순환의 정수배이고, 이 순환의 류가 $H_2(E) \cong \mathbb{Z}$를 생성합니다.
:::

:::check[$Q$에서 삼각형 하나를 뺀 복합체의 1번째 베티 수는?]
$\{0, 2, 3\}$을 빼면 $1$-단체는 $5$개 그대로이고 $2$-단체는 $\{0, 1, 2\}$ 하나입니다. $[\partial_1]$은 $Q$의 것과 같아 $t = 3$이고, $[\partial_2]$는 $Q$의 것의 첫째 열 하나로 된 영이 아닌 $5 \times 1$ 행렬이므로, [[smith-normal-form|스미스 표준형]]의 (6)에 의해 그 스미스 표준형의 영이 아닌 대각성분은 $1$개이고 $t' = 1$입니다. 따라서 $b_1 = 5 - 3 - 1 = 1$입니다. 오일러 지표 $4 - 5 + 1 = 0$과 $b_0 - b_1 = 1 - 1$도 맞습니다.
:::
