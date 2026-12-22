---
title: 표시의 아벨화
title_en: Abelianization of a Presentation
aliases: [표시로 정한 군의 아벨화, 관계의 지수 합, 관계 행렬, 표시의 관계 행렬, abelianization of a group presentation, exponent sum, relation matrix]
kind: proposition
field: group-theory
msc: ["20F05", "20K01"]
level: undergrad
summary: 표시로 정한 군의 아벨화는 집합 S 위의 자유 아벨군을 관계들의 지수 합이 생성하는 부분군으로 나눈 몫군과 동형이다. 생성원과 관계가 유한 개이면 이것은 지수 합을 성분으로 하는 정수 행렬의 여핵이므로, 스미스 표준형으로 계산할 수 있다. 생성원보다 관계가 적은 표시가 정하는 군은 무한군이라는 것이 따라 나온다.
requires: [set, subset, function, injective-surjective-bijective, inverse-function, function-composition, finite-set, congruence-modulo-n, group, number-groups, power-in-a-group, order-of-an-element, normal-subgroup, quotient-group, canonical-homomorphism, group-homomorphism, group-isomorphism, homomorphism-kernel-and-image, homomorphism-through-a-quotient, first-isomorphism-theorem, finite-product-in-a-group, subgroup-generated-by-a-subset, centralizer-and-normalizer, commutator-subgroup, abelianization-adjunction, external-direct-product, symmetric-group, cycle-permutation, dihedral-group, modules-vector-spaces-and-abelian-groups, module-homomorphism, free-module-on-a-set, matrix-over-a-ring, cokernel-of-a-matrix, smith-normal-form, finitely-generated-abelian-group, presentations-of-abelian-groups, free-group, universal-property-of-free-groups, rank-of-a-free-group, normal-closure, group-presentation, changing-a-presentation, presentations-of-abelian-group-examples, presentations-of-dihedral-and-quaternion-groups, infinite-dihedral-group]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Products and the Isomorphism Theorems 절의 소절 The First Isomorphism Theorem, Example 'Abelianization' (ex-abelianization), source/main.ptx:5940–5957"
    checked: original
    note: "출처는 군을 교환자 부분군으로 나눈 몫군을 아벨화라 부르고, 아벨군으로 가는 준동형이 그것을 하나뿐인 방법으로 거친다고 설명한다. 이 항목의 (2)–(5)는 군이 표시로 주어졌을 때 그 아벨화를 계산하는 진술이고, 출처의 이 예는 표시를 다루지 않는다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "7절의 Example 7.13, p. 23; 4절의 Corollary 4.10 과 그 뒤의 문장, p. 13"
    checked: original
    note: "출처는 관계 하나 aᵐ = bⁿ 으로 정한 군의 아벨화가 정수의 덧셈군과 위수가 d 인 순환군의 직곱이라고 적는다(d 는 m 과 n 의 최대공약수). 관계에 ab = ba 를 더한 표시로 아벨화를 적는 것이 (3)의 방법이고, 둘째 확인 질문은 m = 4, n = 6 인 경우이다. Corollary 4.10 은 콤팩트 곡면의 기본군을 관계가 하나인 표시로 적고, 그 뒤에서 아벨화를 증명 없이 적는다. 방향을 줄 수 있는 곡면에서 g = 1 인 경우가 (7)의 ⟨a, b | ab = ba⟩ 이다. 방향을 줄 수 없는 곡면에서는 표시 ⟨a₁, …, a_g | ∏aᵢ²⟩ 의 아벨화를 ℤ^g × ℤ/2 라고 인쇄했는데, (5)로 계산하면 ℤ 의 개수는 g − 1 이다. g = 1 이면 이 군은 위수가 2 이다."
  - ref: kapovich-myasnikov-stallings-foldings
    loc: "6절의 Remark 6.10, p. 16"
    checked: original
    note: "출처는 자유군의 두 자유 기저의 크기가 같다는 것을 'for example by looking at abelianizations' 로 보일 수 있다고만 적는다. 자유군의 아벨화는 (2)에서 R 이 공집합인 경우이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
표시 $\langle S \mid R \rangle$과 류 $\overline{g}$는 [[group-presentation|생성원과 관계로 정한 군]]의 것이다. $F(S)$와 $\kappa_S$는 [[free-group|자유군]]의 것이고, $\mathbb{Z}^{(S)}$와 $e_s$는 [[free-module-on-a-set|집합 위의 자유 가군]]의 것이며, 준동형 $\alpha_S : F(S) \to \mathbb{Z}^{(S)}$는 [[rank-of-a-free-group|자유군의 랭크]]의 (6)의 것이다. 곧 $\alpha_S(\kappa_S(s)) = e_s$이다. $\langle X \rangle$는 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]이고, $\langle \operatorname{Comm}(G) \rangle$는 [[commutator-subgroup|교환자 부분군]]이다. 군 $G$의 **아벨화**(abelianization)는 몫군 $G/\langle \operatorname{Comm}(G) \rangle$이다. 행렬, 여핵 $\operatorname{Coker} A$, 가군의 제시는 [[matrix-over-a-ring|가환환 위의 행렬]]과 [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 것이고, 아벨군은 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)에 따라 $\mathbb{Z}$-가군으로 본다.

$S$가 집합이고 $R \subseteq F(S)$이며 $P = \langle S \mid R \rangle$이라 하자. 다음이 성립한다.

1. (지수 합) $n \ge 0$이고 $1 \le i \le n$인 $i$마다 $s_i \in S$, $\delta_i \in \{1, -1\}$이며 $g = s_1^{\delta_1} \cdots s_n^{\delta_n} \in F(S)$라 하자(줄인 꼴이 아니어도 된다). $s \in S$에 대하여 $\alpha_S(g)$의 $s$에서의 값은 $s_i = s$인 $i$에 대한 $\delta_i$의 합이다. 이 정수를 $g$의 $s$에 대한 **지수 합**(exponent sum)이라 한다.
2. (아벨화) 모든 $g \in F(S)$에서 $\overline{g}\,\langle \operatorname{Comm}(P) \rangle$를 $\alpha_S(g) + \langle \alpha_S(R) \rangle$로 보내는 동형사상
   $$
   P/\langle \operatorname{Comm}(P) \rangle \to \mathbb{Z}^{(S)}/\langle \alpha_S(R) \rangle
   $$
   이 정확히 하나 있다. $\langle \alpha_S(R) \rangle$은 덧셈군 $\mathbb{Z}^{(S)}$에서 관계들의 지수 합이 이루는 함수 $\alpha_S(r)$($r \in R$)가 생성하는 부분군이다.
3. (교환 관계 더하기) $K_S = \{\kappa_S(s)\kappa_S(t)\kappa_S(s)^{-1}\kappa_S(t)^{-1} : s, t \in S\}$라 하자. $P$의 아벨화는 $s$에서의 값이 $\overline{s}\,\langle \operatorname{Comm}(P) \rangle$인 함수로 표시 $\langle S \mid R \cup K_S \rangle$를 갖는다.
4. (관계의 행렬) $m$이 자연수이고 $S$가 서로 다른 원소 $s_1, \dots, s_m$으로 이루어졌다고 하자.
   - (i) $n$이 자연수이고 $R = \{r_1, \dots, r_n\}$이라 하자($r_k$ 가운데 같은 것이 있어도 된다). $r_k$의 $s_j$에 대한 지수 합을 $(j, k)$ 성분으로 하는 행렬을 $A \in M_{m \times n}(\mathbb{Z})$라 하면, $\overline{s_j}\,\langle \operatorname{Comm}(P) \rangle$를 $e_j + K_A$로 보내는 동형사상 $P/\langle \operatorname{Comm}(P) \rangle \to \operatorname{Coker} A$가 정확히 하나 있다. 여기서 $K_A$는 $A$의 열이 생성하는 $\mathbb{Z}^m$의 부분군이다. 따라서 $A$는 $P$의 아벨화의 제시이다.
   - (ii) $R = \emptyset$이면 $P$의 아벨화는 $\mathbb{Z}^m$과 동형이다.
5. (행렬에서 읽기) (4)의 가정과 기호를 쓴다.
   - (i) $R = \emptyset$이거나 $n < m$이면 $P$의 아벨화는 무한군이고, 따라서 $P$도 무한군이다.
   - (ii) $m = n$이라 하자. $P$의 아벨화가 유한군인 것은 정확히 $\det A \ne 0$일 때이고, 그때 그 원소의 개수는 $|\det A|$이다.
   - (iii) $P$의 아벨화의 불변 인자의 열과 자유 계수는 $A$의 [[smith-normal-form|스미스 표준형]]에서 [[presentations-of-abelian-groups|정수 행렬이 제시하는 아벨군]]의 (1)로 읽는다.
6. (동형인 군) 군 $G$와 $H$가 동형이면 그 아벨화도 동형이다. 따라서 두 표시의 아벨화가 동형이 아니면 두 표시로 정한 군도 동형이 아니다. 거꾸로는 성립하지 않는다. 곧 동형이 아닌 두 군의 아벨화가 동형일 수 있다. 예컨대 $\langle x, y \mid xyx = yxy \rangle$의 아벨화와 $\langle a \mid \ \rangle$의 아벨화는 둘 다 $(\mathbb{Z}, +)$와 동형이지만 앞의 군은 아벨군이 아니다.
7. (계산의 예) $\langle a, b \mid aba^{-1}b = 1 \rangle$의 아벨화는 $\overline{a}$의 잉여류를 $(1, [0])$으로, $\overline{b}$의 잉여류를 $(0, [1])$로 보내는 동형사상으로 $\mathbb{Z} \times \mathbb{Z}_2$와 동형이다. $\langle a, b \mid ab = ba \rangle$의 아벨화는 $\mathbb{Z} \times \mathbb{Z}$와 동형이다. 이 두 아벨화는 동형이 아니므로 두 군도 동형이 아니다.
:::

:::english
The presentation $\langle S \mid R \rangle$ and the class $\overline{g}$ are as in the entry on groups given by generators and relations. $F(S)$ and $\kappa_S$ are as in the entry on free groups, $\mathbb{Z}^{(S)}$ and $e_s$ as in the entry on the free module on a set, and the homomorphism $\alpha_S : F(S) \to \mathbb{Z}^{(S)}$ is that of part (6) of the entry on the rank of a free group, that is, $\alpha_S(\kappa_S(s)) = e_s$. $\langle X \rangle$ is the subgroup generated by a subset and $\langle \operatorname{Comm}(G) \rangle$ the commutator subgroup. The **abelianization** of a group $G$ is the quotient group $G/\langle \operatorname{Comm}(G) \rangle$. Matrices, the cokernel $\operatorname{Coker} A$ and presentations of modules are as in the entries on matrices over a commutative ring and on the cokernel of a matrix, and abelian groups are regarded as $\mathbb{Z}$-modules as in part (2) of the entry on modules, vector spaces and abelian groups.

Let $S$ be a set, $R \subseteq F(S)$ and $P = \langle S \mid R \rangle$. The following hold.

(1) (Exponent sum) Let $n \ge 0$, let $s_i \in S$ and $\delta_i \in \{1, -1\}$ for each $i$ with $1 \le i \le n$, and let $g = s_1^{\delta_1} \cdots s_n^{\delta_n} \in F(S)$ (this need not be the reduced form). For $s \in S$, the value of $\alpha_S(g)$ at $s$ is the sum of the $\delta_i$ over the $i$ with $s_i = s$. This integer is called the **exponent sum** of $g$ with respect to $s$.

(2) (Abelianization) There is exactly one isomorphism $P/\langle \operatorname{Comm}(P) \rangle \to \mathbb{Z}^{(S)}/\langle \alpha_S(R) \rangle$ sending $\overline{g}\,\langle \operatorname{Comm}(P) \rangle$ to $\alpha_S(g) + \langle \alpha_S(R) \rangle$ for every $g \in F(S)$. Here $\langle \alpha_S(R) \rangle$ is the subgroup of the additive group $\mathbb{Z}^{(S)}$ generated by the functions $\alpha_S(r)$ ($r \in R$) formed by the exponent sums of the relations.

(3) (Adding the commuting relations) Let $K_S = \{\kappa_S(s)\kappa_S(t)\kappa_S(s)^{-1}\kappa_S(t)^{-1} : s, t \in S\}$. The abelianization of $P$ has the presentation $\langle S \mid R \cup K_S \rangle$ via the function with value $\overline{s}\,\langle \operatorname{Comm}(P) \rangle$ at $s$.

(4) (The matrix of the relations) Let $m$ be a natural number and let $S$ consist of the distinct elements $s_1, \dots, s_m$. (i) Let $n$ be a natural number and $R = \{r_1, \dots, r_n\}$ (some of the $r_k$ may be equal). Let $A \in M_{m \times n}(\mathbb{Z})$ be the matrix whose $(j, k)$ entry is the exponent sum of $r_k$ with respect to $s_j$. Then there is exactly one isomorphism $P/\langle \operatorname{Comm}(P) \rangle \to \operatorname{Coker} A$ sending $\overline{s_j}\,\langle \operatorname{Comm}(P) \rangle$ to $e_j + K_A$, where $K_A$ is the subgroup of $\mathbb{Z}^m$ generated by the columns of $A$. Hence $A$ is a presentation of the abelianization of $P$. (ii) If $R = \emptyset$, then the abelianization of $P$ is isomorphic to $\mathbb{Z}^m$.

(5) (Reading off the matrix) Keep the assumptions and notation of (4). (i) If $R = \emptyset$ or $n < m$, then the abelianization of $P$ is infinite, and hence $P$ is infinite as well. (ii) Let $m = n$. The abelianization of $P$ is finite if and only if $\det A \ne 0$, and in that case it has $|\det A|$ elements. (iii) The sequence of invariant factors and the free rank of the abelianization of $P$ are read off the Smith normal form of $A$ by part (1) of the entry on abelian groups presented by integer matrices.

(6) (Isomorphic groups) If the groups $G$ and $H$ are isomorphic, then so are their abelianizations. Hence, if the abelianizations of two presentations are not isomorphic, then the groups given by the two presentations are not isomorphic. There are two groups that are not isomorphic although their abelianizations are. For example, the abelianizations of $\langle x, y \mid xyx = yxy \rangle$ and of $\langle a \mid \ \rangle$ are both isomorphic to $(\mathbb{Z}, +)$, but the first group is not abelian.

(7) (Sample computations) The abelianization of $\langle a, b \mid aba^{-1}b = 1 \rangle$ is isomorphic to $\mathbb{Z} \times \mathbb{Z}_2$ by an isomorphism sending the coset of $\overline{a}$ to $(1, [0])$ and the coset of $\overline{b}$ to $(0, [1])$. The abelianization of $\langle a, b \mid ab = ba \rangle$ is isomorphic to $\mathbb{Z} \times \mathbb{Z}$. These two abelianizations are not isomorphic, so neither are the two groups.
:::

## 직관

표시만 보고 두 군이 다른지 알아내기는 쉽지 않습니다. 그래서 군을 조금 뭉개서 계산하기 쉬운 것으로 바꿉니다. 모든 원소가 서로 교환된다고 치면 곱의 순서는 뜻이 없어지고, 관계에서 남는 정보는 글자마다 몇 번 나왔는지뿐입니다. $aba^{-1}b$에서는 $a$가 한 번 나오고 $a^{-1}$이 한 번 나와 서로 지워지고 $b$는 두 번 나옵니다. 그래서 이 관계는 "$b$의 두 배는 $0$"이 됩니다.

관계 하나가 정수를 성분으로 하는 벡터 하나가 되므로, 관계들을 열로 늘어놓으면 정수 행렬이 됩니다. 그 뒤로는 행렬의 계산입니다. 생성원보다 관계가 적으면 미지수보다 식이 적은 것과 같아서 묶이지 않는 방향이 남고, 군은 무한군일 수밖에 없습니다.

뭉개면서 잃는 것도 있습니다. 아벨화가 다르면 군도 다르지만, 아벨화가 같다고 해서 군이 같은 것은 아닙니다. 아벨화가 원소 하나뿐인데 군은 그렇지 않은 경우도 있습니다.

## 증명

:::idea
(2)가 중심입니다. $\alpha_S$로 $P$에서 $\mathbb{Z}^{(S)}/\langle \alpha_S(R) \rangle$로 가는 준동형을 만들고 핵이 정확히 교환자 부분군임을 보입니다. 핵의 원소 $\overline{g}$는 $\alpha_S(g) = \alpha_S(h)$인 $h \in \langle R \rangle$을 갖고, $gh^{-1}$은 $\alpha_S$의 핵, 곧 자유군의 교환자 부분군에 속합니다. $h$의 류는 항등원이므로 $\overline{g}$는 $P$의 교환자 부분군에 속합니다. (4)와 (5)는 (2)를 좌표로 적고 정수 행렬의 정리를 쓰는 것입니다.
:::

:::hint
(3)에서 생성원끼리만 교환된다는 관계로 군 전체가 아벨군이 되는 까닭을 생각해 보세요. 생성원 하나와 교환되는 원소 전체는 부분군입니다.
:::

:::proof
$C = \langle \operatorname{Comm}(P) \rangle$, $L = \langle \alpha_S(R) \rangle$이라 하자. $\mathbb{Z}^{(S)}$는 아벨군이므로 $L$은 정규부분군이다.

**(1)** $\alpha_S$는 $s$에서의 값이 $e_s$인 함수가 정하는 준동형이므로 $\alpha_S(g) = \delta_1 e_{s_1} + \cdots + \delta_n e_{s_n}$이다([[universal-property-of-free-groups|자유군의 보편 성질]]의 (1), 덧셈 표기). $e_{s_i}$의 $s$에서의 값은 $s_i = s$이면 $1$이고 아니면 $0$이다.

**(2)** 함수 $S \to \mathbb{Z}^{(S)}/L$을 $s$에서의 값이 $e_s + L$이 되도록 정하자. 이것이 정하는 준동형 $F(S) \to \mathbb{Z}^{(S)}/L$은 $\alpha_S$와 표준 준동형의 합성이므로 $r \in R$에서 값이 $\alpha_S(r) + L = L$이다. 곧 이 함수는 $R$의 관계를 지키고, 생성원과 관계로 정한 군의 (3)에 의해 모든 $g \in F(S)$에서 $f(\overline{g}) = \alpha_S(g) + L$인 준동형 $f : P \to \mathbb{Z}^{(S)}/L$이 있다. $\alpha_S$는 전사이므로(자유군의 랭크의 (6)의 (ii)) $f$도 전사이다.

$\operatorname{Ker} f = C$임을 보이자. $\mathbb{Z}^{(S)}/L$은 아벨군이므로 교환자 부분군의 (5)에 의해 $C \subseteq \operatorname{Ker} f$이다. 거꾸로 $f(\overline{g})$가 항등원이라 하자. 그러면 $\alpha_S(g) \in L$이다. $\alpha_S(\langle R \rangle) = \langle \alpha_S(R) \rangle = L$이므로(생성한 부분군의 (6)) $\alpha_S(g) = \alpha_S(h)$인 $h \in \langle R \rangle$이 있다. $gh^{-1} \in \operatorname{Ker} \alpha_S = \langle \operatorname{Comm}(F(S)) \rangle$이고, 교환자 부분군의 (5)를 $F(S) \to P$에 쓰면 $\overline{g}\,\overline{h}^{\,-1} \in C$이다. $h \in \langle R \rangle \subseteq \operatorname{Ncl}_{F(S)}(R)$이므로 $\overline{h}$는 항등원이고 $\overline{g} \in C$이다.

[[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 $\overline{g}C$를 $f(\overline{g})$로 보내는 동형사상이 있다. $P/C$의 모든 원소가 $\overline{g}C$ 꼴이므로 이런 함수는 하나뿐이다.

**(3)** $P' = \langle S \mid R \cup K_S \rangle$이라 하자. [[changing-a-presentation|표시를 바꾸는 방법]]의 (2)에 의해 $\overline{g}$를 $\overline{g}$로 보내는 전사 준동형 $q : P \to P'$이 있고, 그 핵은 $P$에서 $K_S$의 원소들의 류 전체의 집합의 정규닫힘 $N$이다. $K_S$의 원소의 류는 $P$의 교환자이고 $C$는 정규부분군이므로 $N \subseteq C$이다.

$P'$이 아벨군임을 보이자. $t \in S$이면 $P'$에서 $\overline{t}$와 교환되는 원소 전체는 부분군이고([[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 (1)) $K_S$의 관계에 의해 모든 $\overline{s}$를 포함하므로 $P'$ 전체이다. 따라서 $x \in P'$이면 $x$와 교환되는 원소 전체의 부분군도 모든 $\overline{t}$를 포함하고 $P'$ 전체이다. 교환자 부분군의 (5)에 의해 $C \subseteq \operatorname{Ker} q = N$이다.

그러므로 $N = C$이고, 제1 동형 정리에 의해 $\overline{g}C$를 $P'$의 $\overline{g}$로 보내는 동형사상 $P/C \to P'$이 있다. 그 역은 $\overline{s}$를 $\overline{s}C$로 보내므로 진술의 함수가 표시에서 정하는 준동형이다.

**(4)** $S$가 유한집합이므로 $e_{s_j}$를 $e_j$로 보내는 $\mathbb{Z}$-가군의 동형사상 $\lambda : \mathbb{Z}^{(S)} \to \mathbb{Z}^m$이 있다. 이것은 $f$를 $(f(s_1), \dots, f(s_m))$으로 보내는 함수이다(집합 위의 자유 가군의 (1), (4)). (i) $\lambda(\alpha_S(r_k))$는 $A$의 $k$번째 열이므로 $\lambda(L)$은 $A$의 열이 생성하는 부분군 $K_A$이다. 따라서 $\lambda$는 $x + L$을 $\lambda(x) + K_A$로 보내는 동형사상 $\mathbb{Z}^{(S)}/L \to \mathbb{Z}^m/K_A$를 정하고(여핵의 군 구조는 정수 행렬이 제시하는 아벨군의 첫머리에 있다), 이것을 (2)의 동형사상과 합성하면 된다. $\overline{s_j}C$ 전체가 $P/C$를 생성하므로 하나뿐이다. 아벨군 사이의 군 동형사상은 $\mathbb{Z}$-가군의 동형사상이므로([[module-homomorphism|가군 준동형]]의 (7)의 (i)) $A$는 $P/C$의 제시이다. (ii) $R = \emptyset$이면 $L = \{0\}$이므로 (2)와 $\lambda$에서 나온다.

**(5)** (i) $n < m$이면 정수 행렬이 제시하는 아벨군의 (2)에 의해 $\operatorname{Coker} A$는 유한군이 아니다. $R = \emptyset$이면 $m \ge 1$이므로 $\mathbb{Z}^m$은 무한군이다. $P$가 유한군이면 그 몫군도 유한군이므로 $P$는 무한군이다. (ii)는 같은 항목의 (3), (iii)은 (1)을 $\operatorname{Coker} A$에 쓴 것이다.

**(6)** $\theta : G \to H$가 동형사상이면, [[abelianization-adjunction|아벨화: 아벨군의 범주는 군의 범주의 반사 부분범주]]의 (2)에 의해 $\theta$와 $\theta^{-1}$은 아벨화 사이의 준동형 $\theta_\natural$, $(\theta^{-1})_\natural$을 정하고 두 합성은 항등함수이므로 $\theta_\natural$은 동형사상이다.

관계 "$xyx = yxy$"는 $xyx(yxy)^{-1}$이고 $x$에 대한 지수 합은 $2 - 1 = 1$, $y$에 대한 지수 합은 $1 - 2 = -1$이다. (2)에 의해 아벨화는 $\mathbb{Z}^{(\{x, y\})}$를 $\langle e_x - e_y \rangle$로 나눈 몫군과 동형이다. $f$를 $f(x) + f(y)$로 보내는 준동형 $\mathbb{Z}^{(\{x, y\})} \to \mathbb{Z}$는 전사이고 핵은 $\langle e_x - e_y \rangle$이므로 이 몫군은 $\mathbb{Z}$와 동형이다. $\langle a \mid \ \rangle$은 $\mathbb{Z}$와 동형인 아벨군이므로([[presentations-of-abelian-group-examples|순환군과 ℤ × ℤ 의 표시]]의 (1)) 그 아벨화도 $\mathbb{Z}$와 동형이다. 한편 $S_3$에서 $u = (1\ 2)$, $v = (2\ 3)$이라 하면 $uvu = (1\ 3) = vuv$이므로 $\overline{x}$를 $u$로, $\overline{y}$를 $v$로 보내는 준동형 $\langle x, y \mid xyx = yxy \rangle \to S_3$이 있다. $uv \ne vu$이므로 $\overline{x}\,\overline{y} \ne \overline{y}\,\overline{x}$이다.

**(7)** $aba^{-1}b$의 $a$에 대한 지수 합은 $0$, $b$에 대한 지수 합은 $2$이다. (2)에 의해 아벨화는 $\mathbb{Z}^{(\{a, b\})}/\langle 2e_b \rangle$와 동형이다. $f$를 $(f(a), [f(b)])$로 보내는 준동형 $\mathbb{Z}^{(\{a, b\})} \to \mathbb{Z} \times \mathbb{Z}_2$는 전사이고 핵은 $\langle 2e_b \rangle$이므로 제1 동형 정리에서 첫 문장이 나온다. $aba^{-1}b^{-1}$의 지수 합은 모두 $0$이므로 둘째 군의 아벨화는 $\mathbb{Z}^{(\{a, b\})}$, 곧 $\mathbb{Z} \times \mathbb{Z}$와 동형이다. $\mathbb{Z} \times \mathbb{Z}_2$의 $(0, [1])$은 위수가 $2$이지만, $\mathbb{Z} \times \mathbb{Z}$에서 $2 \cdot z = 0$인 $z$는 $0$뿐이다. 동형사상은 $2 \cdot z = 0$인지를 보존하므로([[group-isomorphism|군의 동형]]의 (3)의 (v)) 둘은 동형이 아니고, (6)에 의해 두 군도 동형이 아니다.
:::

## 예시와 반례

:::example[이면체군의 아벨화]
$n \ge 3$일 때 $D_n$은 표시 $\langle a, b \mid a^n = 1,\ b^2 = 1,\ bab^{-1} = a^{-1} \rangle$을 갖습니다([[presentations-of-dihedral-and-quaternion-groups|이면체군과 사원수군의 표시]]의 (2)). 관계들의 지수 합을 열로 적으면
$$
A = \begin{pmatrix} n & 0 & 2 \\ 0 & 2 & 0 \end{pmatrix}
$$
입니다. $n$이 홀수이면 $n$과 $2$의 정수 계수 결합으로 $1$을 만들 수 있으므로 첫 성분은 없어지고 아벨화는 $\mathbb{Z}_2$와 동형입니다. $n$이 짝수이면 첫 열이 셋째 열의 배수이므로 아벨화는 $\mathbb{Z}_2 \times \mathbb{Z}_2$와 동형입니다. $D_n$의 원소를 하나하나 곱해 보지 않고 관계만으로 얻은 결과입니다.
:::

:::example[사원수군의 아벨화]
$Q_8$의 표시 $\langle x, y \mid y^2 = x^2,\ yxy^{-1} = x^{-1} \rangle$에서 관계 $y^2x^{-2}$의 지수 합은 $x$에서 $-2$, $y$에서 $2$이고, 관계 $yxy^{-1}x$의 지수 합은 $x$에서 $2$, $y$에서 $0$입니다. 행렬
$$
A = \begin{pmatrix} -2 & 2 \\ 2 & 0 \end{pmatrix}
$$
의 행렬식은 $-4$이므로 (5)의 (ii)에 의해 아벨화는 원소가 $4$개입니다. 성분이 모두 짝수이므로 아벨화에서 모든 원소의 두 배는 $0$이고, 따라서 $\mathbb{Z}_2 \times \mathbb{Z}_2$와 동형입니다. $D_4$의 아벨화와 같지만 $Q_8$과 $D_4$는 동형이 아닙니다.
:::

:::counterexample[아벨화가 자명한 비자명 군]
$P = \langle x, y \mid x^2 = 1,\ y^3 = 1,\ (xy)^5 = 1 \rangle$의 아벨화에서 $x$, $y$의 잉여류를 덧셈으로 $u$, $v$라 하면 $2u = 0$, $3v = 0$, $5u + 5v = 0$입니다. $5u = u$이고 $5v = -v$이므로 $u = v$이고, 그러면 $2u = 3u = 0$이므로 $u = v = 0$입니다. 아벨화는 원소가 하나입니다. 그러나 $\{1, 2, 3, 4, 5\}$의 치환 $(1\ 2)(3\ 4)$의 제곱, $(1\ 3\ 5)$의 세제곱, 그리고 둘의 곱
$$
(1\ 2)(3\ 4)(1\ 3\ 5) = (1\ 4\ 3\ 5\ 2)
$$
의 다섯제곱은 모두 항등치환이므로, $x$와 $y$를 이 두 치환으로 보내는 준동형 $P \to S_5$가 있습니다. $x$의 상이 항등치환이 아니므로 $P$는 자명한 군이 아닙니다.
:::

:::counterexample[아벨화는 유한하지만 무한한 군]
$\langle c, d \mid c^2 = 1,\ d^2 = 1 \rangle$에서는 생성원과 관계의 개수가 같고 행렬은 대각성분이 $2$, $2$인 대각행렬입니다. 행렬식이 $4$이므로 아벨화는 원소가 $4$개인 유한군입니다. 그러나 이 군은 [[infinite-dihedral-group|무한 이면체군]]의 (4)에 의해 $\operatorname{D}_\infty$와 동형이고 무한군입니다. (5)의 (i)에서 아벨화가 무한하면 군도 무한하지만, 거꾸로 아벨화가 유한하다고 해서 군이 유한한 것은 아닙니다.
:::

## 확인 질문

:::check[생성원이 두 개이고 관계가 하나인 표시로 유한군을 정할 수 있는가?]
없습니다. $m = 2$, $n = 1$이므로 (5)의 (i)에 의해 그 군은 무한군입니다. 생성원이 두 개인 표시로 유한군을 정하려면 관계가 적어도 두 개 필요합니다. 위의 $Q_8$의 표시는 관계가 꼭 두 개입니다.
:::

:::check[$\langle a, b \mid a^4 = b^6 \rangle$의 아벨화는?]
관계 $a^4b^{-6}$의 지수 합은 $a$에서 $4$, $b$에서 $-6$입니다. $4e_a - 6e_b = 2(2e_a - 3e_b)$이고, $w = 2e_a - 3e_b$와 $z = -e_a + 2e_b$를 쓰면 $e_a = 2w + 3z$, $e_b = w + 2z$이므로 $w$와 $z$는 $\mathbb{Z}^{(\{a, b\})}$의 기저입니다. 따라서 아벨화는 $\langle 2w \rangle$로 나눈 몫이고 $\mathbb{Z}_2 \times \mathbb{Z}$와 동형입니다.
:::
