---
title: 부분집합의 곱
title_en: Product of Subsets of a Group
aliases: [두 부분군의 곱, HK, 잉여류의 곱, product of subsets, product of subgroups, product set]
kind: theorem
field: group-theory
msc: ["20A05"]
level: undergrad
summary: 군의 두 부분집합 A, B의 곱 AB는 원소끼리의 곱 ab 전체이다. 이 곱은 결합법칙을 만족하고, 두 부분군 H, K의 곱 HK가 부분군인 것은 HK = KH일 때이며 그때 HK는 H ∪ K가 생성하는 부분군이다. 정규부분군 N과의 곱 HN은 늘 부분군이고, 정규부분군의 두 잉여류의 곱 (aN)(bN)은 집합으로 (ab)N, 곧 몫군의 곱과 같다.
requires: [set, subset, group, group-basic-properties, finite-product-in-a-group, subgroup, subgroup-criteria, left-coset, normal-subgroup, quotient-group, group-action-examples, subgroup-generated-by-a-subset, symmetric-group, cycle-permutation, alternating-group, subgroup-examples, cyclic-subgroup]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "3.5 Exercises, 연습문제 47 (p.43); 9.2절 Direct Products 의 Internal Direct Products, 내부 직곱의 정의(번호 없음) p.120 과 여러 부분군의 곱 p.121; 6.1절 Cosets, Example 6.2 p.75; 10.1절의 Factor Groups, Theorem 10.4 의 증명과 Example 10.5 p.126; 11.2절 The Isomorphism Theorems, 표준 준동형의 문단 p.135; 11.2절, Theorem 11.12 와 그 증명 p.136–137; 15.2절, Lemma 15.18 의 증명 p.186; 19.1절 Lattices, Example 19.11 p.240; 19.5 Exercises, 연습문제 13 (p.250); 13.4 Exercises, 연습문제 22 (p.167)"
    checked: original
    note: "출처는 두 부분군 H, K 의 곱 HK = {hk : h ∈ H, k ∈ K} 를 연습문제 3.5.47(p.43, 'HK 는 부분군인가? G 가 아벨군이면?'), 내부 직곱의 정의(p.120), Theorem 11.12 의 증명(p.136), Lemma 15.18 의 증명(p.186)에서 그때마다 적고, 9.2절(p.121)은 n 개의 부분군의 곱 H₁H₂⋯Hₙ = {h₁h₂⋯hₙ : hᵢ ∈ Hᵢ} 를 적는다. 임의의 두 부분집합의 곱의 정의는 검색어 'product of subsets', 'AB = {', '{ab :' 로 책 전체에서 0건이었다. 잉여류의 곱을 부분집합의 곱으로 계산하는 일은 Theorem 10.4 의 증명(p.126, acN = bn₁dn₂N = bn₁dN = bn₁Nd = bNd = bdN)과 표준 준동형의 문단(p.135, g₁g₂H = g₁Hg₂H)에서 정의 없이 한다. (7)은 그 계산을 정리로 적은 것이다. (4)와 (6)의 HK = ⟨H ∪ K⟩ 는 출처 Example 19.11(p.240)과 연습문제 19.5.13(p.250)이 연습문제로 두는 '두 부분군 H, K 의 최소상계는 H ∪ K 가 생성하는 부분군'과 같은 대상을 다룬다. 출처 연습문제 13.4.22(p.167, 차센하우스 보조정리)는 H* 가 H 의 정규부분군일 때의 곱 H*(H ∩ K*), H*(H ∩ K) 를 부분군으로 다루는데, 이것은 (6)의 앞부분이 다루는 꼴의 곱이다. (6)의 앞부분(N 이 정규이면 HN 은 부분군)은 출처 Theorem 11.12(p.136)의 첫 결론이다. 출처의 증명은 h₁n₁h₂n₂ = h₁h₂(h₂⁻¹n₁h₂)n₂ 로 곱에 닫혀 있음을 직접 보이고, 이 항목은 HN = NH 를 보인 뒤 (4)의 판정을 쓴다. 예시 '$S_3$에서 $A_3$의 잉여류 $(1\\ 2)A_3$을 두 번 곱하기'는 출처 Example 10.5(p.126, S₃/A₃ 의 곱셈표에서 (1 2)N 끼리의 곱이 N 이고, 홀치환 둘의 곱은 짝치환이라는 문단)와 같은 대상, 같은 결론이다. 반례 '$S_3$에서 $\\{i, (1\\ 2)\\}$와 $\\{i, (1\\ 3)\\}$의 곱'은 출처 연습문제 3.5.47 에 답하는 예이다. 반례 '정규가 아닌 부분군 $\\{i, (1\\ 2)\\}$의 잉여류의 곱'의 부분군 {i, (1 2)} 와 잉여류 (1 3)H = {(1 3), (1 2 3)} 은 출처 6.1절 Example 6.2 의 둘째 부분(p.75, K = {(1), (1 2)} 의 왼쪽 잉여류와 오른쪽 잉여류가 다르다)에 나오는 것이다. 확인 질문 '$(\\mathbb{Z}, +)$에서 $2\\mathbb{Z} + 3\\mathbb{Z}$는 무엇인가?'는 출처 연습문제 9.4.53(p.124, m 과 n 이 생성하는 부분군은 ⟨gcd(m, n)⟩)과 같은 발상이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(부분집합의 곱의 출처 주장 대조, HK 가 부분군이 아닐 때의 |HK| 식). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이라 하자. 곱 $ab$, 역원 $a^{-1}$, 세 원소의 곱 $abc$는 [[group|군]]의 표기이고, 네 개 이상의 원소의 곱은 [[finite-product-in-a-group|군의 유한 곱]]의 것이다. 부분군은 [[subgroup|부분군]], 왼쪽 잉여류 $aH$와 오른쪽 잉여류 $Ha$는 [[left-coset|잉여류]], 정규부분군은 [[normal-subgroup|정규부분군]], 몫군 $G/N$과 그 곱은 [[quotient-group|몫군]], $\langle S \rangle$는 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 것이다.

$A$, $B$가 $G$의 [[subset|부분집합]]일 때
$$AB = \{ab : a \in A,\ b \in B\}$$
를 $A$와 $B$의 **곱**(product)이라 한다. 곧 $x \in G$에 대하여 $x \in AB$인 것은 정확히 $x = ab$인 $a \in A$와 $b \in B$가 있을 때이다. $g \in G$이면 $gB = \{g\}B$, $Bg = B\{g\}$로 쓴다. 덧셈 표기로 쓰는 아벨군에서는 $AB$를 $A + B = \{a + b : a \in A,\ b \in B\}$로 쓴다.

다음이 성립한다. 아래에서 $A$, $A'$, $B$, $B'$, $C$는 $G$의 부분집합이다.

1. (결합법칙과 포함) $(AB)C = A(BC)$이고, 이것을 $ABC$로 쓴다. $A \subseteq A'$이고 $B \subseteq B'$이면 $AB \subseteq A'B'$이다. $AB = \emptyset$인 것은 정확히 $A = \emptyset$이거나 $B = \emptyset$일 때이다.
2. (한 원소와의 곱) $g, h \in G$이면 $g(hA) = (gh)A$이고 $eA = A = Ae$이다. $H$가 $G$의 부분군이면 $gH$와 $Hg$는 [[left-coset|잉여류]]의 왼쪽 잉여류와 오른쪽 잉여류이다. $(gA)g^{-1} = g(Ag^{-1})$는 [[group-action-examples|군의 작용의 예]]의 (4)의 $gAg^{-1} = \{gag^{-1} : a \in A\}$와 같은 집합이다.
3. (부분군 자신) $H$가 $G$의 부분군이면 $HH = H$이다.
4. (곱이 부분군일 조건) $H$와 $K$가 $G$의 부분군이라 하자. $H \cup K \subseteq HK$이다. $HK$가 $G$의 부분군인 것은 정확히 $HK = KH$일 때이다. 이때 $HK = \langle H \cup K \rangle$이다.
5. (원소끼리 교환되는 부분군) $H$와 $K$가 $G$의 부분군이고 모든 $h \in H$와 $k \in K$에서 $hk = kh$이면 $HK = KH$이고, 따라서 $HK$는 $G$의 부분군이다. 특히 $G$가 아벨군이면 $G$의 모든 부분군 $H$, $K$에 대하여 $HK$는 $G$의 부분군이다.
6. (정규부분군과의 곱) $H$가 $G$의 부분군이고 $N$이 $G$의 정규부분군이면 $HN = NH$이고, $HN$은 $G$의 부분군이며 $HN = \langle H \cup N \rangle$이다. $H$와 $N$이 둘 다 $G$의 정규부분군이면 $HN$은 $G$의 정규부분군이다.
7. (잉여류의 곱) $N$이 $G$의 정규부분군이고 $a, b \in G$이면, 부분집합의 곱으로서
   $$(aN)(bN) = (ab)N$$
   이다. 곧 두 잉여류의 부분집합으로서의 곱은 [[quotient-group|몫군]]의 (2)에서 정한 몫군의 곱 $(aN)(bN)$의 값과 같은 집합이다. 따라서 $(aN)(bN)$을 어느 뜻으로 읽어도 같다.
:::

:::english
Let $G$ be a group with identity $e$. Products $ab$, inverses $a^{-1}$ and products $abc$ of three elements use the notation of the entry on groups, and products of four or more elements are as in the entry on finite products in a group. Subgroups, left cosets $aH$ and right cosets $Ha$, normal subgroups, the quotient group $G/N$ with its product, and $\langle S \rangle$ are as in the corresponding entries.

For subsets $A$ and $B$ of $G$,
$$AB = \{ab : a \in A,\ b \in B\}$$
is called the **product** of $A$ and $B$. That is, for $x \in G$, $x \in AB$ exactly when there are $a \in A$ and $b \in B$ with $x = ab$. For $g \in G$ write $gB = \{g\}B$ and $Bg = B\{g\}$. In an abelian group written additively, $AB$ is written $A + B = \{a + b : a \in A,\ b \in B\}$.

The following hold, where $A$, $A'$, $B$, $B'$, $C$ are subsets of $G$.

1. (Associativity and inclusion) $(AB)C = A(BC)$, and this set is written $ABC$. If $A \subseteq A'$ and $B \subseteq B'$, then $AB \subseteq A'B'$. $AB = \emptyset$ exactly when $A = \emptyset$ or $B = \emptyset$.
2. (Products with one element) If $g, h \in G$, then $g(hA) = (gh)A$, and $eA = A = Ae$. If $H$ is a subgroup of $G$, then $gH$ and $Hg$ are the left coset and the right coset of the entry on cosets. $(gA)g^{-1} = g(Ag^{-1})$ is the same set as $gAg^{-1} = \{gag^{-1} : a \in A\}$ of item (4) of the entry on examples of group actions.
3. (A subgroup with itself) If $H$ is a subgroup of $G$, then $HH = H$.
4. (When a product is a subgroup) Let $H$ and $K$ be subgroups of $G$. Then $H \cup K \subseteq HK$. $HK$ is a subgroup of $G$ exactly when $HK = KH$. In that case $HK = \langle H \cup K \rangle$.
5. (Subgroups whose elements commute) If $H$ and $K$ are subgroups of $G$ and $hk = kh$ for all $h \in H$ and $k \in K$, then $HK = KH$, and hence $HK$ is a subgroup of $G$. In particular, if $G$ is abelian, then $HK$ is a subgroup of $G$ for all subgroups $H$, $K$ of $G$.
6. (Product with a normal subgroup) If $H$ is a subgroup of $G$ and $N$ is a normal subgroup of $G$, then $HN = NH$, $HN$ is a subgroup of $G$, and $HN = \langle H \cup N \rangle$. If $H$ and $N$ are both normal subgroups of $G$, then $HN$ is a normal subgroup of $G$.
7. (Product of cosets) If $N$ is a normal subgroup of $G$ and $a, b \in G$, then, as a product of subsets,
   $$(aN)(bN) = (ab)N.$$
   That is, the product of two cosets as subsets is the same set as the value of the product $(aN)(bN)$ of the quotient group defined in item (2) of the entry on quotient groups. Hence $(aN)(bN)$ means the same under either reading.
:::

## 직관

$AB$는 $A$에서 하나, $B$에서 하나를 골라 곱한 결과를 모두 모은 집합입니다. 원소 하나를 곱하는 $gB$는 $B$의 모든 원소에 왼쪽에서 $g$를 곱한 것이고, $B$가 부분군이면 잉여류입니다((2)). 이 곱은 결합법칙을 만족하지만, 군이 아벨군이 아니면 $AB$와 $BA$가 다를 수 있습니다.

두 부분군의 곱은 부분군일 때도 있고 아닐 때도 있습니다. 비유로, 두 가지 동작 묶음에서 하나씩 골라 "$H$의 동작 뒤에 $K$의 동작"의 순서로 이어 하는 결과를 모은 것이 $HK$입니다. 이 결과들이 다시 이어 하기에 닫혀 있으려면 "$K$의 동작 뒤에 $H$의 동작"으로 한 결과도 $H$-다음-$K$ 꼴로 다시 쓸 수 있어야 합니다. 이것이 (4)의 조건 $HK = KH$입니다. 다만 $HK = KH$는 집합으로 같다는 뜻이고, 원소마다 $hk = kh$라는 뜻이 아닙니다. 원소마다 교환되는 경우가 (5)이고, 정규부분군과의 곱이 (6)입니다.

(7)은 몫군의 곱을 대표 없이 읽는 방법입니다. 몫군 $G/N$에서 $aN$과 $bN$의 곱은 대표 $a$, $b$를 곱해 $(ab)N$으로 정했습니다. (7)은 이것이 두 잉여류에서 원소를 하나씩 골라 곱한 것 전체와 같은 집합이라고 말합니다. $N$이 정규가 아니면 이것이 깨질 수 있습니다(아래 반례).

## 증명

:::idea
모두 정의를 펼쳐 원소를 따라가면 된다. (4)는 $HK$의 원소의 역원이 $KH$에 든다는 것, 곧 $(hk)^{-1} = k^{-1}h^{-1}$이 열쇠이다. (6)과 (7)은 정규부분군의 원소를 다른 원소 앞뒤로 옮길 때 켤레 $b^{-1}nb$로 바꾸는 계산이다.
:::

:::hint
(4)의 "정확히 ~일 때": $HK$가 부분군이면 $x \in HK$의 역원 $x^{-1} = hk$에서 $x = k^{-1}h^{-1}$이다. 거꾸로 $HK = KH$이면 $(h_1k_1)(h_2k_2)$의 가운데 $k_1h_2$를 $KH = HK$의 원소 $h_3k_3$로 바꾼다.
:::

:::hint
(7): $(an)(bm) = (ab)(b^{-1}nb)m$이다.
:::

:::proof
아래에서 "기본 성질의 ($k$)"는 [[group-basic-properties|군의 기본 성질]]의 ($k$)이고, 셋 이상의 원소의 곱을 괄호 없이 쓰는 것과 그 괄호를 바꾸는 것은 [[finite-product-in-a-group|군의 유한 곱]]의 (1), (3)에 의한다. $AB$는 $G$의 원소 가운데 조건 "어떤 $a \in A$, $b \in B$에 대하여 $x = ab$"를 만족하는 것을 모은 집합이므로 $G$의 부분집합이다.

**(1)** $x \in (AB)C$이면 $x = yc$인 $y \in AB$, $c \in C$가 있고 $y = ab$인 $a \in A$, $b \in B$가 있다. 결합법칙에 의해 $x = (ab)c = a(bc)$이고 $bc \in BC$이므로 $x \in A(BC)$이다. 거꾸로 $x \in A(BC)$이면 $x = az$, $z = bc$($a \in A$, $b \in B$, $c \in C$)이고 $x = a(bc) = (ab)c \in (AB)C$이다. 따라서 $(AB)C = A(BC)$이다.

$A \subseteq A'$, $B \subseteq B'$이고 $x = ab \in AB$이면 $a \in A'$, $b \in B'$이므로 $x \in A'B'$이다.

$A = \emptyset$이면 $a \in A$인 $a$가 없으므로 $AB$에 원소가 없다. $B = \emptyset$일 때도 같다. 거꾸로 $A \ne \emptyset$이고 $B \ne \emptyset$이면 $a \in A$와 $b \in B$가 있고 $ab \in AB$이므로 $AB \ne \emptyset$이다.

**(2)** (1)에 의해 $g(hA) = \{g\}(\{h\}A) = (\{g\}\{h\})A$이고, $\{g\}\{h\} = \{gh\}$이므로 이것은 $(gh)A$이다. $eA = \{ea : a \in A\} = \{a : a \in A\} = A$이고, 같은 방법으로 $Ae = A$이다. $H$가 부분군이면 $gH = \{gh : h \in H\}$와 $Hg = \{hg : h \in H\}$는 [[left-coset|잉여류]]의 진술의 왼쪽 잉여류 $gH = L_g(H)$, 같은 항목 (7)의 오른쪽 잉여류 $Hg = R_g(H)$와 같은 조건으로 정한 집합이다. 끝으로 (1)에 의해 $(gA)g^{-1} = g(Ag^{-1})$이고, $x$가 이 집합에 드는 것은 정확히 어떤 $a \in A$에 대하여 $x = (ga)g^{-1}$일 때이다. [[group|군]]의 세 원소의 곱의 약속에 의해 $(ga)g^{-1} = gag^{-1}$이므로 이 집합은 [[group-action-examples|군의 작용의 예]]의 (4)의 $gAg^{-1}$이다.

**(3)** [[subgroup|부분군]]의 정의에 의해 $H$는 곱에 닫혀 있으므로 $HH \subseteq H$이다. 부분군의 (1)에 의해 $e \in H$이고, $h \in H$이면 $h = he \in HH$이다. 따라서 $HH = H$이다.

**(4)** $h \in H$이면 부분군의 (1)에 의해 $e \in K$이므로 $h = he \in HK$이다. $k \in K$이면 $e \in H$이므로 $k = ek \in HK$이다. 따라서 $H \cup K \subseteq HK$이다.

$HK$가 부분군이라 하자. $x \in HK$이면 부분군의 (2)에 의해 $x^{-1} \in HK$이므로 $x^{-1} = hk$인 $h \in H$, $k \in K$가 있다. 기본 성질의 (5)와 (6)에 의해 $x = (x^{-1})^{-1} = (hk)^{-1} = k^{-1}h^{-1}$이고, 부분군의 (2)에 의해 $k^{-1} \in K$, $h^{-1} \in H$이므로 $x \in KH$이다. 따라서 $HK \subseteq KH$이다. 거꾸로 $x \in KH$이면 $x = kh$($k \in K$, $h \in H$)이고, 앞 문단에 의해 $k, h \in HK$이며 $HK$는 곱에 닫혀 있으므로 $x \in HK$이다. 따라서 $HK = KH$이다.

$HK = KH$라 하자. [[subgroup-criteria|부분군 판정법]]의 (1)을 쓴다. (i) $e = ee \in HK$이다. (ii) $x = h_1k_1$, $y = h_2k_2$($h_1, h_2 \in H$, $k_1, k_2 \in K$)이면 $k_1h_2 \in KH = HK$이므로 $k_1h_2 = h_3k_3$인 $h_3 \in H$, $k_3 \in K$가 있다. 그러면
$$\begin{aligned} xy &= h_1(k_1h_2)k_2 = h_1(h_3k_3)k_2 \\ &= (h_1h_3)(k_3k_2) \end{aligned}$$
이고 $h_1h_3 \in H$, $k_3k_2 \in K$이므로 $xy \in HK$이다. (iii) $x = hk$이면 기본 성질의 (6)에 의해 $x^{-1} = k^{-1}h^{-1} \in KH = HK$이다. 따라서 $HK$는 $G$의 부분군이다.

끝으로 $HK$가 부분군이면 앞에서 보인 $H \cup K \subseteq HK$와 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (2)에 의해 $\langle H \cup K \rangle \subseteq HK$이다. 거꾸로 $h \in H$, $k \in K$이면 같은 항목의 (1)에 의해 $h, k \in H \cup K \subseteq \langle H \cup K \rangle$이고, $\langle H \cup K \rangle$는 곱에 닫혀 있으므로 $hk \in \langle H \cup K \rangle$이다. 따라서 $HK = \langle H \cup K \rangle$이다.

**(5)** $x = hk \in HK$이면 가정에 의해 $x = kh \in KH$이고, $x = kh \in KH$이면 $x = hk \in HK$이다. 따라서 $HK = KH$이고, (4)에 의해 $HK$는 부분군이다. $G$가 아벨군이면 모든 $h \in H$, $k \in K$에서 $hk = kh$이므로 앞 문장이 성립한다.

**(6)** $h \in H$, $n \in N$이라 하자. [[normal-subgroup|정규부분군]]의 정의에 의해 $hnh^{-1} \in N$이고, 같은 항목의 (1)의 (iv)에 의해 $h^{-1}nh \in N$이다. 그러면
$$\begin{aligned} hn &= (hnh^{-1})h \in NH, \\ nh &= h(h^{-1}nh) \in HN \end{aligned}$$
이다(각각 $hnh^{-1}h = hne = hn$, $hh^{-1}nh = enh = nh$). 따라서 $HN \subseteq NH$이고 $NH \subseteq HN$이므로 $HN = NH$이다. (4)에 의해 $HN$은 $G$의 부분군이고 $HN = \langle H \cup N \rangle$이다.

$H$와 $N$이 둘 다 정규부분군이라 하자. $g \in G$이고 $x = hn \in HN$이면
$$\begin{aligned} gxg^{-1} &= ghng^{-1} \\ &= (ghg^{-1})(gng^{-1}) \end{aligned}$$
이고(가운데의 $g^{-1}g = e$), 정규부분군의 정의에 의해 $ghg^{-1} \in H$, $gng^{-1} \in N$이므로 $gxg^{-1} \in HN$이다. 앞 문단에 의해 $HN$은 부분군이므로 정규부분군의 정의에 의해 $HN$은 $G$의 정규부분군이다.

**(7)** $x \in (aN)(bN)$이면 $x = (an)(bm)$인 $n, m \in N$이 있다. 정규부분군의 (1)의 (iv)에 의해 $b^{-1}nb \in N$이고
$$x = anbm = (ab)(b^{-1}nb)m$$
이다(가운데의 $bb^{-1} = e$). $(b^{-1}nb)m \in N$이므로 $x \in (ab)N$이다. 거꾸로 $x \in (ab)N$이면 $x = (ab)n$인 $n \in N$이 있고, 부분군의 (1)에 의해 $e \in N$이므로 $x = (ae)(bn) \in (aN)(bN)$이다. 따라서 부분집합의 곱으로서 $(aN)(bN) = (ab)N$이고, 오른쪽은 [[quotient-group|몫군]]의 (2)에 의해 몫군의 곱의 값이다. $\blacksquare$
:::

## 예시와 반례

:::example[$S_3$에서 $A_3$의 잉여류 $(1\ 2)A_3$을 두 번 곱하기]
[[alternating-group|교대군]]의 (1)에 의해 $A_3$은 $S_3$의 정규부분군이고, (7)에 의해 $(1\ 2)A_3 = \{(1\ 2), (1\ 3), (2\ 3)\}$입니다. 이 잉여류를 부분집합으로서 자기 자신과 곱하면 (7)에 의해
$$\begin{aligned} &\bigl((1\ 2)A_3\bigr)\bigl((1\ 2)A_3\bigr) \\ &\quad = \bigl((1\ 2)(1\ 2)\bigr)A_3 = iA_3 = A_3 \end{aligned}$$
입니다([[cycle-permutation|순환치환]]의 (5)에 의해 $(1\ 2)(1\ 2) = i$이고, [[left-coset|잉여류]]의 (5)에 의해 $iA_3 = A_3$). 곧 호환 둘의 곱은 모두 $A_3 = \{i, (1\ 2\ 3), (1\ 3\ 2)\}$에 들고, $A_3$의 원소는 모두 호환 둘의 곱으로 쓰입니다. 하나만 직접 확인하면, $(1\ 2)(2\ 3)$은 $2 \to 3 \to 3$, $3 \to 2 \to 1$, $1 \to 1 \to 2$이므로 $(1\ 2\ 3)$입니다.
:::

:::counterexample[$S_3$에서 $\{i, (1\ 2)\}$와 $\{i, (1\ 3)\}$의 곱]
$H = \{i, (1\ 2)\}$, $K = \{i, (1\ 3)\}$이라 합시다. 순환치환의 (5)에 의해 둘 다 $\langle (1\ 2) \rangle$, $\langle (1\ 3) \rangle$이고 [[cyclic-subgroup|순환 부분군]]의 (1)에 의해 $S_3$의 부분군입니다. 오른쪽 치환을 먼저 적용하면 $(1\ 2)(1\ 3)$은 $1 \to 3 \to 3$, $3 \to 1 \to 2$, $2 \to 2 \to 1$이므로 $(1\ 3\ 2)$이고, $(1\ 3)(1\ 2)$는 $1 \to 2 \to 2$, $2 \to 1 \to 3$, $3 \to 3 \to 1$이므로 $(1\ 2\ 3)$입니다. 따라서
$$\begin{aligned} HK &= \{i, (1\ 3), (1\ 2), (1\ 3\ 2)\}, \\ KH &= \{i, (1\ 2), (1\ 3), (1\ 2\ 3)\} \end{aligned}$$
입니다. [[alternating-group|교대군]]의 (7)에 의해 $(1\ 3\ 2) \ne (1\ 2\ 3)$이고 $(1\ 3\ 2)$는 $KH$의 네 원소 어느 것과도 다르므로 $HK \ne KH$입니다. 따라서 (4)에 의해 $HK$는 $S_3$의 부분군이 아닙니다. 두 부분군의 곱이 부분군이 아닐 수 있습니다.
:::

:::counterexample[정규가 아닌 부분군 $\{i, (1\ 2)\}$의 잉여류의 곱]
위 반례의 $H = \{i, (1\ 2)\}$와 $a = (1\ 3)$에 대하여 $aH = \{(1\ 3), (1\ 3)(1\ 2)\} = \{(1\ 3), (1\ 2\ 3)\}$입니다. 부분집합의 곱 $(aH)(aH)$에는 $(1\ 2\ 3)(1\ 2\ 3)$이 듭니다. 이 치환은 $1 \to 2 \to 3$, $2 \to 3 \to 1$, $3 \to 1 \to 2$이므로 $(1\ 3\ 2)$입니다. 한편 순환치환의 (5)에 의해 $(aa)H = iH = H = \{i, (1\ 2)\}$이고 $(1\ 3\ 2)$는 여기에 들지 않습니다. 따라서 $(aH)(aH) \ne (aa)H$입니다. (7)에서 $N$이 정규부분군이라는 가정은 빼면 결론이 깨질 수 있고, $H$는 $S_3$의 정규부분군이 아닙니다(정규부분군이었다면 (7)에 의해 두 집합이 같았을 것입니다).
:::

## 확인 질문

:::check[$H$와 $K$가 $G$의 부분군이고 $H \subseteq K$이면 $HK$는 무엇인가?]
$K$입니다. (1)과 (3)에 의해 $HK \subseteq KK = K$이고, (4)에 의해 $K \subseteq H \cup K \subseteq HK$입니다. 특히 $H = \{e\}$이면 $\{e\}K = K$이고, 이것은 (2)의 $eK = K$와 맞습니다.
:::

:::check[$(\mathbb{Z}, +)$에서 $2\mathbb{Z} + 3\mathbb{Z}$는 무엇인가?]
$\mathbb{Z}$ 전체입니다. $(\mathbb{Z}, +)$는 아벨군이므로 (5)에 의해 $2\mathbb{Z} + 3\mathbb{Z}$는 부분군이고([[subgroup-examples|부분군의 예]]의 (1)에 의해 $2\mathbb{Z}$, $3\mathbb{Z}$는 부분군), $1 = 3 + (-2)$이고 $3 \in 3\mathbb{Z}$, $-2 \in 2\mathbb{Z}$이므로 $1 \in 2\mathbb{Z} + 3\mathbb{Z}$입니다. [[cyclic-subgroup|순환 부분군]]의 (2)와 (5)에 의해 $\mathbb{Z} = \langle 1 \rangle \subseteq 2\mathbb{Z} + 3\mathbb{Z}$이므로 둘은 같습니다.
:::
