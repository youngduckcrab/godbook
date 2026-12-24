---
title: 켤레에 닫힌 케일리 그래프의 스펙트럼
title_en: Spectra of Conjugation-Invariant Cayley Graphs
aliases: [정규 케일리 그래프의 고윳값, 기약 지표로 쓴 고윳값, 켤레에 닫힌 연결 집합, eigenvalues of normal Cayley graphs, quasiabelian Cayley graph, class function weight]
kind: theorem
field: combinatorics
msc: ["05C50", "05C25", "20C15"]
level: undergrad
summary: 유한군이 아벨군이 아니어도 연결 집합이 켤레에 닫혀 있으면 케일리 그래프의 고윳값을 기약 지표로 쓸 수 있다. 기약 지표마다 고윳값 하나가 정해지고 그 차원의 제곱만큼 나오며, 기약 표현의 행렬 성분이 고유함수이다. 연결 집합 위의 합으로 얻은 이 고윳값은 대수적 정수이고, 유리수이면 정수이다.
requires: [set, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, cartesian-product, real-number-arithmetic, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, group, group-homomorphism, finite-product-in-a-group, sums-over-a-finite-group, conjugacy-class, normal-subgroup, symmetric-group, cycle-permutation, order-of-symmetric-group, sign-of-a-permutation, subgroup-generated-by-a-subset, left-coset, complex-field, complex-conjugate, function-space-on-a-finite-set, span-and-independence-over-a-field, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, trace-of-linear-map-over-a-field, eigenvalue-over-a-field, orthogonality-in-complex-inner-product-space, representation-of-a-group, irreducible-representation, intertwining-map, schur-lemma, invariant-inner-product, character-of-a-representation, character-of-inverse, class-function, orthogonality-of-matrix-coefficients, irreducible-characters, regular-representation-decomposition, characters-of-finite-abelian-groups, dual-group-of-finite-abelian-group, character-table-of-s3, character-table-of-s4, algebraic-integer, rational-algebraic-integers, rational-and-irrational-numbers, graph, bipartite-graph, graph-isomorphism, components-of-a-graph, symmetric-weight-operators, ordered-eigenvalues, spectrum-closed-walks-and-diameter, spectra-of-complete-graphs-and-complements, cayley-graph, spectra-of-abelian-cayley-graphs, spectra-of-cycles-and-paths]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "9절 Eigenvalue computations 의 Cayley graphs of abelian groups, Notes, p.53; 3절 Regular graphs I 의 Vertex-transitive graphs, Exercise 3.11, p.17; 8절 Example 8.7, 8.8, p.50, Rule 8.11, p.51, Example 8.15, pp.51–52"
    checked: original
    note: "Notes 는 일반의 군에서도 고윳값이 지표의 합으로 주어진다고 적고, 거기에 필요한 일반의 지표 이론은 다루지 않으며 문헌 둘을 든다. 켤레에 닫힌 S 는 Exercise 3.11 에 나온다. 이 항목은 유한군의 표현론 강의의 슈어 보조정리와 행렬 성분의 직교 관계로 증명한다. 예시와 반례, 확인 질문에서 견주는 완전 이분 그래프, 사이클 그래프, 완전그래프 여섯 개의 고윳값은 8절의 네 자리에 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
케일리 그래프 $\operatorname{Cay}(H, S)$, 군 위의 무게 $a^c$, $\mathrm{M}_a^{\mathbb{C}}$는 [[cayley-graph|케일리 그래프]], $\mathrm{M}_a$와 지시함수 $e_S$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], 늘어놓은 것이라는 말은 [[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 것이다. 표현 $(V, \rho)$는 [[representation-of-a-group|군의 표현]], 지표 $\chi_V$는 [[character-of-a-representation|표현의 지표]], 기약 지표 전체 $\operatorname{Irr}(H)$는 [[irreducible-characters|기약 지표 전체]], $\chi(e) = \iota(d_\chi)$인 자연수 $d_\chi$는 [[regular-representation-decomposition|정칙 표현의 분해]], 행렬 성분 $a_{i,j}$는 [[orthogonality-of-matrix-coefficients|행렬 성분의 직교 관계]], 대수적 정수는 [[algebraic-integer|대수적 정수]], $\iota : \mathbb{R} \to \mathbb{C}$와 $\operatorname{Re}$는 [[complex-field|복소수체]]의 것이다.

$H$가 유한군이고 $e$가 그 항등원이며, 함수 $c : H \to \mathbb{R}$가 모든 $g, h \in H$에서 $c(h^{-1}) = c(h)$이고 $c(ghg^{-1}) = c(h)$라 하자. $\chi \in \operatorname{Irr}(H)$마다 실수
$$
\theta_\chi = \frac{1}{d_\chi} \sum_{h \in H} c(h) \operatorname{Re} \chi(h)
$$
를 둔다. 다음이 성립한다.

1. (행렬 성분은 고유함수이다) $(V, \rho)$가 $H$의 기약 표현이고 $\chi = \chi_V$이면
   $$
   \sum_{h \in H} \iota(c(h))\, \rho(h) = \iota(\theta_\chi)\, i_V
   $$
   이다. $V$의 아무 기저에 관한 $\rho$의 행렬 성분 $a_{i,j} \in \mathbb{C}^H$($1 \le i, j \le d_\chi$)는 모두 $\mathrm{M}_{a^c}^{\mathbb{C}} a_{i,j} = \iota(\theta_\chi)\, a_{i,j}$를 만족한다.
2. (모든 고윳값) $I$를 $\chi \in \operatorname{Irr}(H)$이고 $i, j \in \{1, \dots, d_\chi\}$인 $(\chi, i, j)$ 전체의 집합이라 하면 $|I| = |H|$이고, $\mathrm{M}_{a^c}$의 크기순 고윳값은 $(\chi, i, j) \in I$에 대한 $\theta_\chi$를 늘어놓은 것이다. 곧 실수 $\nu$는 $\theta_\chi = \nu$인 $\chi$에 대한 $d_\chi^2$의 합만큼 나온다.
3. (케일리 그래프) $S \subseteq H$가 $e \notin S$이고 모든 $s \in S$, $g \in H$에서 $s^{-1} \in S$이고 $gsg^{-1} \in S$라 하자. $c = e_S$로 두면 $\operatorname{Cay}(H, S)$의 크기순 고윳값은 (2)와 같이
   $$
   \theta_\chi = \frac{1}{d_\chi} \sum_{s \in S} \operatorname{Re} \chi(s)
   $$
   를 $\chi$마다 $d_\chi^2$번씩 늘어놓은 것이다. $\chi$가 상수함수 $u_H$이면 $\theta_\chi = |S|$이다. $S$가 켤레류 하나이고 $s \in S$이면 $\theta_\chi = |S| \operatorname{Re} \chi(s) / d_\chi$이다.
4. (아벨군) $H$가 아벨군이면 $c(ghg^{-1}) = c(h)$는 저절로 성립하고, $\operatorname{Irr}(H) = \widehat{H}$이며 모든 $d_\chi$가 $1$이고, $\theta_\chi$는 [[spectra-of-abelian-cayley-graphs|아벨군의 케일리 그래프의 스펙트럼]]의 $\theta_\psi$에서 $\psi = \chi$로 둔 것이다.
5. (정수일 조건) $c$의 값이 모두 정수이면 모든 $\iota(\theta_\chi)$는 대수적 정수이다. 이때 $\theta_\chi$가 유리수이면 정수이다.
:::

:::english
The Cayley graph $\operatorname{Cay}(H, S)$, the weight $a^c$ on a group and $\mathrm{M}_a^{\mathbb{C}}$ are those of the entry on Cayley graphs; $\mathrm{M}_a$ and the indicator function $e_S$ are those of the entry on the two operators defined by a symmetric weight; the word listing is that of the entry on the spectra of complete graphs and complements. Representations $(V, \rho)$, characters $\chi_V$, the set $\operatorname{Irr}(H)$ of irreducible characters, the natural number $d_\chi$ with $\chi(e) = \iota(d_\chi)$, matrix coefficients $a_{i,j}$, algebraic integers, $\iota : \mathbb{R} \to \mathbb{C}$ and $\operatorname{Re}$ are as in the entries on those notions.

Let $H$ be a finite group with identity $e$, and let $c : H \to \mathbb{R}$ be a function with $c(h^{-1}) = c(h)$ and $c(ghg^{-1}) = c(h)$ for all $g, h \in H$. For each $\chi \in \operatorname{Irr}(H)$ put
$$
\theta_\chi = \frac{1}{d_\chi} \sum_{h \in H} c(h) \operatorname{Re} \chi(h),
$$
a real number. The following hold.

1. (Matrix coefficients are eigenfunctions) If $(V, \rho)$ is an irreducible representation of $H$ and $\chi = \chi_V$, then
   $$
   \sum_{h \in H} \iota(c(h))\, \rho(h) = \iota(\theta_\chi)\, i_V.
   $$
   The matrix coefficients $a_{i,j} \in \mathbb{C}^H$ ($1 \le i, j \le d_\chi$) of $\rho$ with respect to any basis of $V$ all satisfy $\mathrm{M}_{a^c}^{\mathbb{C}} a_{i,j} = \iota(\theta_\chi)\, a_{i,j}$.
2. (All eigenvalues) Let $I$ be the set of all $(\chi, i, j)$ with $\chi \in \operatorname{Irr}(H)$ and $i, j \in \{1, \dots, d_\chi\}$. Then $|I| = |H|$, and the ordered eigenvalues of $\mathrm{M}_{a^c}$ are a listing of the $\theta_\chi$ for $(\chi, i, j) \in I$. That is, a real number $\nu$ occurs as many times as the sum of $d_\chi^2$ over the $\chi$ with $\theta_\chi = \nu$.
3. (Cayley graphs) Let $S \subseteq H$ satisfy $e \notin S$, and $s^{-1} \in S$ and $gsg^{-1} \in S$ for all $s \in S$, $g \in H$. With $c = e_S$, the ordered eigenvalues of $\operatorname{Cay}(H, S)$ are, as in (2), a listing of
   $$
   \theta_\chi = \frac{1}{d_\chi} \sum_{s \in S} \operatorname{Re} \chi(s),
   $$
   each taken $d_\chi^2$ times for each $\chi$. If $\chi$ is the constant function $u_H$, then $\theta_\chi = |S|$. If $S$ is a single conjugacy class and $s \in S$, then $\theta_\chi = |S| \operatorname{Re} \chi(s) / d_\chi$.
4. (Abelian groups) If $H$ is abelian, then $c(ghg^{-1}) = c(h)$ holds automatically, $\operatorname{Irr}(H) = \widehat{H}$, every $d_\chi$ is $1$, and $\theta_\chi$ is the $\theta_\psi$ of the entry on the spectra of Cayley graphs of abelian groups with $\psi = \chi$.
5. (When the eigenvalues are integers) If all values of $c$ are integers, then every $\iota(\theta_\chi)$ is an algebraic integer. If in this case $\theta_\chi$ is rational, it is an integer.
:::

## 직관

아벨군에서는 지표 $\psi$가 곱을 곱으로 보내서 고유함수가 되었습니다. 아벨군이 아니면 그런 함수가 모자라고, 그 자리를 행렬값 함수 $\rho$가 맡습니다. $\rho(xs) = \rho(x)\rho(s)$이므로 이웃에서의 값을 더하면 $\rho(x)$에 행렬 $\sum_s \rho(s)$를 곱한 것이 됩니다. 이 행렬이 스칼라이면 $\rho$의 모든 성분이 한꺼번에 고유함수입니다.

$S$가 켤레에 닫혀 있다는 조건이 바로 이것을 보장합니다. $S$를 켤레로 옮겨도 그대로이므로 $\sum_s \rho(s)$는 모든 $\rho(g)$와 교환되고, 기약 표현에서 그런 행렬은 슈어 보조정리에 의해 스칼라입니다. 스칼라의 값은 대각합을 재면 나오고, 대각합이 지표입니다.

$d_\chi \times d_\chi$ 행렬의 성분이 $d_\chi^2$개이므로 고윳값이 그만큼씩 나오고, 모두 더하면 $\sum d_\chi^2 = |H|$로 꼭 맞습니다.

## 증명

:::idea
$P = \sum_h \iota(c(h))\rho(h)$가 표현의 얽힘 사상임을 보이고 슈어 보조정리를 쓴다. 행렬 성분들은 직교 관계에 의해 일차독립이고 그 개수가 $|H|$이다.
:::

:::hint
$\rho(g) P \rho(g)^{-1}$를 계산하고 더하는 변수를 바꾸십시오.
:::

:::hint
(5)에서 $\mathrm{M}_{a^c}$를 $H$의 원소를 늘어놓아 행렬로 쓰면 성분이 어떤 수입니까?
:::

:::proof
**(1).** $P = \sum_{h \in H} \iota(c(h)) \rho(h)$라 하자. $g \in H$이면
$$
\begin{aligned}
&\rho(g) \circ P \circ \rho(g)^{-1} \\
&= \sum_{h \in H} \iota(c(h))\, \rho(ghg^{-1}) \\
&= \sum_{h \in H} \iota(c(ghg^{-1}))\, \rho(ghg^{-1})
\end{aligned}
$$
이고, [[sums-over-a-finite-group|유한군 위의 합의 바꿔 쓰기]]의 (3)에 의해 이것은 $P$이다. 곧 $P$는 $(V, \rho)$에서 자신으로의 얽힘 사상이므로 [[schur-lemma|슈어 보조정리]]의 (3)에 의해 $P = \lambda\, i_V$이고 $\iota(d_\chi) \lambda = \operatorname{tr} P = \sum_h \iota(c(h)) \chi(h)$이다. $\chi(h^{-1}) = \overline{\chi(h)}$([[character-of-inverse|역원에서의 지표]]의 (1))이고 $c(h^{-1}) = c(h)$이므로, $h$를 $h^{-1}$로 바꾸어 더하면 이 합은 자신의 켤레와 같다. 그러므로 실수인 복소수이고 그 실수부는 $\sum_h c(h) \operatorname{Re} \chi(h) = d_\chi \theta_\chi$이다. 곧 $\lambda = \iota(\theta_\chi)$이다.

$V$의 기저에 관한 $\rho(x)$의 행렬을 $R(x)$라 하면 $R(xh) = R(x) R(h)$이고 $\sum_h \iota(c(h)) R(h)$는 단위행렬의 $\iota(\theta_\chi)$배이다. 케일리 그래프의 (4)에 의해 $\mathrm{M}_{a^c}^{\mathbb{C}} a_{i,j}(x) = \sum_h \iota(c(h))\, a_{i,j}(xh)$이고, 이것은 $R(x) \sum_h \iota(c(h)) R(h) = \iota(\theta_\chi) R(x)$의 $(i, j)$ 성분, 곧 $\iota(\theta_\chi)\, a_{i,j}(x)$이다.

**(2).** $\operatorname{Irr}(H)$는 유한집합이다. $\chi \in \operatorname{Irr}(H)$마다 $\chi_V = \chi$인 기약 표현과 그 위의 $H$-불변 내적, 그 내적에 대한 정규직교 기저를 하나씩 차례로 잡고([[invariant-inner-product|불변 내적]]의 (2)와 (3)의 (ii)), 그 기저에 관한 행렬 성분을 $a^\chi_{i,j}$라 하자. $\chi \ne \chi'$이면 두 표현은 동형이 아니므로(기약 지표 전체의 (2)), 행렬 성분의 직교 관계의 (3)의 (ii)와 (iii)에 의해 $(\chi, i, j) \in I$에 대한 $a^\chi_{i,j}$들은 $\langle \cdot, \cdot \rangle_H$에 대하여 서로 직교하고 어느 것도 $0$이 아니다. 따라서 이들을 늘어놓은 열은 $\mathbb{C}$ 위에서 일차독립이다. $|I| = \sum_\chi d_\chi^2 = |H|$이므로(정칙 표현의 분해의 (2)), (1)과 케일리 그래프의 (5)의 (ii)에서 주장이 나온다.

**(3).** $S$가 역원과 켤레에 닫혀 있으므로 $c = e_S$는 두 조건을 만족하고, $a^c = a^{\operatorname{Cay}(H, S)}$이다. $u_H$는 $1$차원 표현의 지표이고 값이 $1$이므로 $\theta_{u_H} = |S|$이다. $S$가 켤레류 하나이면 $\chi$는 $S$ 위에서 상수이다.

**(4).** $ghg^{-1} = h$이다. $\operatorname{Irr}(H) = \widehat{H}$는 [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 (2)이고, $d_\chi = 1$은 [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (1)이다. 두 식을 견주면 된다.

**(5).** $n = |H|$라 하고 전단사 $q : \{1, \dots, n\} \to H$를 하나 잡아 $(k, l)$ 성분이 $c(q(k)^{-1} q(l))$인 $n \times n$ 행렬 $M$을 만든다. $M$의 성분은 정수이다. $\chi \in \operatorname{Irr}(H)$이면 (2)의 $a = a^\chi_{1,1}$은 $0$이 아니고, $k$번째 값이 $a(q(k))$인 벡터 $z \in \mathbb{C}^n$은 (1)에 의해 $\iota(M) z = \iota(\theta_\chi) z$를 만족한다. 대수적 정수의 (3)에 의해 $\iota(\theta_\chi)$는 대수적 정수이다. 유리수이면 [[rational-algebraic-integers|유리수인 대수적 정수]]의 (1)에 의해 정수이다.
:::

## 예시와 반례

:::example[$S_3$의 호환 전체]
$H = S_3$이고 $S$가 호환 세 개의 집합이면 [[character-table-of-s3|S₃ 의 지표표]]에서 $u$, $\operatorname{sgn}$, $2$차원 지표 $\chi$의 $S$에서의 값은 $1$, $-1$, $0$입니다. (3)에 의해 고윳값은 $3$ 한 번, $-3$ 한 번, $0$ 네 번입니다. $S_3$에서 호환은 홀치환 전부이므로 이 그래프는 짝치환 셋과 홀치환 셋을 모두 이은 완전 이분 그래프이고, $\pm\sqrt{3 \cdot 3}$과 네 개의 $0$이라는 답과 맞습니다.
:::

:::example[$S_4$의 호환 전체]
$S$가 $S_4$의 호환 여섯 개의 집합이면 [[character-table-of-s4|S₄ 의 지표표]]의 (3)에서 $u$, $\operatorname{sgn}$, $\chi$, $\operatorname{sgn}\chi$, $\xi$의 $S$에서의 값은 $1, -1, 1, -1, 0$이고 $d$는 $1, 1, 3, 3, 2$입니다. 따라서 고윳값은 $6$이 한 번, $-6$이 한 번, $6 \cdot 1/3 = 2$가 아홉 번, $-2$가 아홉 번, $0$이 네 번입니다. 개수의 합은 $24$이고, 제곱의 합 $36 + 36 + 36 + 36 = 144$는 변의 개수 $72$의 $2$배입니다.
:::

:::counterexample[켤레에 닫혀 있지 않은 연결 집합]
$H = S_3$, $S = \{(1\ 2), (2\ 3)\}$이면 $(1\ 3)$이 빠져 있어 켤레에 닫혀 있지 않습니다. (3)의 식을 그대로 쓰면 $2$, $-2$, $0$ 네 번이 나옵니다. 이 그래프는 꼭짓점 여섯 개인 사이클 그래프와 동형이라 실제 고윳값은 $2, 1, 1, -1, -1, -2$입니다. $2$차원 기약 표현에서 $\rho(1\ 2) + \rho(2\ 3)$은 대각합이 $0$이지만 영사상이 아니고, 스칼라가 아니라서 (1)이 깨집니다.
:::

## 확인 질문

:::check[$S$가 $S_4$의 서로소인 두 호환의 곱 세 개의 집합이면 고윳값은?]
지표표에서 $S$에서의 값은 $u, \operatorname{sgn}, \chi, \operatorname{sgn}\chi, \xi$ 차례로 $1, 1, -1, -1, 2$입니다. 따라서 $\theta$는 $3, 3, -1, -1, 3$이고, $3$이 $1 + 1 + 4 = 6$번, $-1$이 $9 + 9 = 18$번 나옵니다. $S$는 항등치환과 함께 원소 넷인 부분군을 이루므로 연결 성분은 여섯 개이고 저마다 꼭짓점 넷인 완전그래프입니다. 완전그래프의 고윳값 $3, -1, -1, -1$을 여섯 번 모은 것과 같습니다.
:::

:::check[$H = S_n$이고 $S$의 원소가 모두 홀치환이면 $\theta_{\operatorname{sgn}\chi}$와 $\theta_\chi$는 어떤 관계인가?]
$s \in S$에서 $(\operatorname{sgn}\chi)(s) = -\chi(s)$이고 두 지표의 차원이 같으므로 $\theta_{\operatorname{sgn}\chi} = -\theta_\chi$입니다. 그래서 고윳값을 늘어놓은 것은 $0$에 대하여 대칭이고, 짝치환과 홀치환이 이 그래프의 이분할이라는 것과 맞습니다.
:::
