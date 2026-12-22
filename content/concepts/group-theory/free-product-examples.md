---
title: 자유곱의 예
title_en: Examples of Free Products
aliases: [순환군의 자유곱, 위수가 2인 두 군의 자유곱, 위수가 2와 3인 두 군의 자유곱, 자유곱의 아벨화, free product of cyclic groups, abelianization of a free product]
kind: proposition
field: group-theory
msc: ["20E06", "20F05"]
level: undergrad
summary: 순환군 둘의 자유곱을 구한다. 원소가 둘인 군 두 개의 자유곱은 무한 이면체군이고, 정수의 덧셈군 두 개의 자유곱은 원소 두 개 위의 자유군이다. 원소가 둘인 군과 셋인 군의 자유곱의 원소를 모두 적고 대칭군 S₃ 으로 보낸다. 두 아벨군의 자유곱의 아벨화는 직곱이고, 이것과 원소의 위수로 유한 순환군들의 자유곱을 구별한다.
requires: [set, function, injective-surjective-bijective, congruence-modulo-n, divisibility, group, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, number-groups, power-in-a-group, laws-of-exponents, cyclic-subgroup, order-of-an-element, lagrange-theorem, order-divides-group-order, subgroup-generated-by-a-subset, quotient-group, first-isomorphism-theorem, external-direct-product, symmetric-group, cycle-permutation, order-of-symmetric-group, commutator, commutator-subgroup, normal-closure, string-of-symbols, free-group, universal-property-of-free-groups, free-basis-of-a-group, elements-of-a-free-group, group-presentation, presentations-of-abelian-group-examples, infinite-dihedral-group, abelianization-of-a-presentation, free-product-of-groups, normal-form-in-free-products]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "4절 The van Kampen theorem, Example 4.2, p. 10, Corollary 4.12 다음의 보기, p. 14; 7절의 Example 7.20, p. 26, Example 7.21, p. 27"
    checked: original
    note: "Example 4.2 는 위수가 2 인 두 순환군의 자유곱이 정수의 덧셈군과 위수가 2 인 군의 반직접곱과 같다는 것을 표시를 바꾸는 식 한 줄로 보이고((1)), 위수가 2 와 3 인 두 순환군의 자유곱이 PSL(2, Z) 라는 것은 더 어렵다고만 적는다. p. 14 의 보기는 위수가 m 과 n 인 두 순환군의 자유곱에서 위수가 유한한 원소의 위수 가운데 가장 큰 것과 아벨화의 위수로 {m, n} 을 되찾는다. (6)의 (ii)와 같은 논법이다. 같은 보기의 표시 ⟨a, b | aᵐ, bⁿ⟩ 이 (3)의 것이다. p. 14 는 또 ℤ ∗ ℤ 와 ℤ × ℤ 를 기본군으로 갖는 두 여집합이 위상동형이 아니라고 적는데, 두 군이 동형이 아니라는 (2)의 마지막 문장을 쓰는 것이다. Example 7.20 은 (1)의 군의 원소를 …, ba, b, e, a, ab, … 로 한 줄에 늘어놓은 그래프를 그린다. 예시 '$\\mathbb{Z}_2 \\amalg \\mathbb{Z}_2$의 원소를 두 가지로 적기'와 같은 대상이다. 이어서 이 군의 몫군으로 위수가 6 인 이면체군을 들고, Example 7.21 은 (4)의 군의 케일리 복합체의 첫 부분을 그린다. 이 항목은 PSL(2, Z) 를 다루지 않는다."
  - ref: mathlib4-free-groups
    loc: "CoprodI.lean:930–938 (freeGroupEquivCoprodI)"
    checked: original
    note: "출처는 아무 집합 위의 자유군이 원소 하나 위의 자유군들의 자유곱과 동형임을 보인다. 원소가 둘인 집합일 때가 (2)이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
자유곱 $A \amalg B$, 딸린 준동형 $j_A$, $j_B$($A = B$이면 $j_1$, $j_2$), 합친 준동형은 [[free-product-of-groups|자유곱]]의 것이다. 표시와 "$\varphi$로 표시를 갖는다"는 [[group-presentation|생성원과 관계로 정한 군]]의 것이고, $\operatorname{D}_\infty$와 $\tau$, $\sigma$는 [[infinite-dihedral-group|무한 이면체군]], $F(S)$는 [[free-group|자유군]]의 것이다. $\mathbb{Z}$와 $\mathbb{Z}_n$은 덧셈군 $(\mathbb{Z}, +)$와 $(\mathbb{Z}_n, +)$이고([[number-groups|수로 이루어진 군]]), $A \times B$는 [[external-direct-product|두 군의 직곱]]이다. $S_3$은 [[symmetric-group|대칭군]]이고 곱은 합성(오른쪽 것을 먼저 적용한다)이다. 군 $G$의 아벨화는 [[commutator-subgroup|교환자 부분군]]에 대한 몫군 $G/\langle \operatorname{Comm}(G) \rangle$이고, 위수는 [[order-of-an-element|원소의 위수]]의 것이다.

1. ($\mathbb{Z}_2 \amalg \mathbb{Z}_2$) $x = j_1([1])$, $y = j_2([1])$이라 하자. $x$를 $\tau\sigma$로, $y$를 $\sigma$로 보내는 동형사상 $\mathbb{Z}_2 \amalg \mathbb{Z}_2 \to \operatorname{D}_\infty$가 정확히 하나 있고, $xy$는 $\tau$로 간다. 따라서 $\mathbb{Z}_2 \amalg \mathbb{Z}_2$의 모든 원소는 정수 $k$에 대한 $(xy)^k$과 $(xy)^ky$ 가운데 정확히 한 꼴이고 그 $k$는 하나뿐이다. 이 군은 무한군이므로 원소가 $4$개인 군 $\mathbb{Z}_2 \times \mathbb{Z}_2$와 동형이 아니다.
2. ($\mathbb{Z} \amalg \mathbb{Z}$) $a \ne b$이면, $j_1(1)$을 $a$로, $j_2(1)$을 $b$로 보내는 동형사상 $\mathbb{Z} \amalg \mathbb{Z} \to F(\{a, b\})$가 정확히 하나 있다. 이 군은 아벨군이 아니므로 $\mathbb{Z} \times \mathbb{Z}$와 동형이 아니다.
3. (순환군 둘의 표시) $a \ne b$이고 $m$, $n$이 자연수이면 $\mathbb{Z}_m \amalg \mathbb{Z}_n$은 $a$에서 $j_A([1])$, $b$에서 $j_B([1])$을 값으로 하는 함수로 표시 $\langle a, b \mid a^m = 1,\ b^n = 1 \rangle$을 갖는다($A = \mathbb{Z}_m$, $B = \mathbb{Z}_n$). $\mathbb{Z} \amalg \mathbb{Z}_n$은 $a$에서 $j_A(1)$, $b$에서 $j_B([1])$을 값으로 하는 함수로 표시 $\langle a, b \mid b^n = 1 \rangle$을 갖는다($A = \mathbb{Z}$, $B = \mathbb{Z}_n$).
4. ($\mathbb{Z}_2 \amalg \mathbb{Z}_3$) $A = \mathbb{Z}_2$, $B = \mathbb{Z}_3$이고 $s = j_A([1])$, $t = j_B([1])$이라 하자.
   - (i) $\mathbb{Z}_2 \amalg \mathbb{Z}_3$의 모든 원소 $x$에 대하여, 정수 $n \ge 0$과 $k_0, k_n \in \{0, 1, 2\}$, $k_1, \dots, k_{n-1} \in \{1, 2\}$로서
     $$
     x = t^{k_0}\,s\,t^{k_1}\,s \cdots s\,t^{k_n}
     $$
     인 것이 정확히 하나 있다. $n$은 $s$가 나오는 횟수이고, $n = 0$이면 $x = t^{k_0}$이다.
   - (ii) $s$를 $(1\ 2)$로, $t$를 $(1\ 2\ 3)$으로 보내는 준동형 $\mathbb{Z}_2 \amalg \mathbb{Z}_3 \to S_3$이 정확히 하나 있다. 이 준동형은 전사이고 그 핵은 무한집합이다.
5. (아벨군의 자유곱의 아벨화) $A$와 $B$가 아벨군이면 $j_A(a)$를 $(a, e_B)$로, $j_B(b)$를 $(e_A, b)$로 보내는 전사 준동형 $A \amalg B \to A \times B$의 핵은 $\langle \operatorname{Comm}(A \amalg B) \rangle$이다. 따라서 $A \amalg B$의 아벨화는 $A \times B$와 동형이다. 특히 $\mathbb{Z} \amalg \mathbb{Z}_2$의 아벨화는 $\mathbb{Z} \times \mathbb{Z}_2$와, $\mathbb{Z}_2 \amalg \mathbb{Z}_3$의 아벨화는 $\mathbb{Z}_2 \times \mathbb{Z}_3$과 동형이다.
6. (유한 순환군들의 자유곱을 구별하기) $m$, $n$이 자연수라 하자.
   - (i) 자연수 $d$에 대하여, $\mathbb{Z}_m \amalg \mathbb{Z}_n$에 위수가 $d$인 원소가 있는 것은 정확히 $d \mid m$이거나 $d \mid n$일 때이다.
   - (ii) $m'$, $n'$도 자연수라 하자. $\mathbb{Z}_m \amalg \mathbb{Z}_n \cong \mathbb{Z}_{m'} \amalg \mathbb{Z}_{n'}$인 것은 정확히 $m = m'$이고 $n = n'$이거나, $m = n'$이고 $n = m'$일 때이다.
:::

:::english
The free product $A \amalg B$, the attached homomorphisms $j_A$, $j_B$ ($j_1$, $j_2$ if $A = B$) and combined homomorphisms are those of the free product of two groups. Presentations and "has the presentation via $\varphi$" are those of a group defined by generators and relations; $\operatorname{D}_\infty$, $\tau$, $\sigma$ are those of the infinite dihedral group, and $F(S)$ is the free group. $\mathbb{Z}$ and $\mathbb{Z}_n$ are the additive groups, $A \times B$ is the direct product, and $S_3$ is the symmetric group with composition (right factor first). The abelianization of a group $G$ is the quotient $G/\langle \operatorname{Comm}(G) \rangle$ by the commutator subgroup, and orders are orders of elements.

(1) ($\mathbb{Z}_2 \amalg \mathbb{Z}_2$) Let $x = j_1([1])$ and $y = j_2([1])$. There is exactly one isomorphism $\mathbb{Z}_2 \amalg \mathbb{Z}_2 \to \operatorname{D}_\infty$ sending $x$ to $\tau\sigma$ and $y$ to $\sigma$, and it sends $xy$ to $\tau$. Hence every element of $\mathbb{Z}_2 \amalg \mathbb{Z}_2$ has exactly one of the forms $(xy)^k$ and $(xy)^ky$ with $k$ an integer, and $k$ is unique. This group is infinite, so it is not isomorphic to $\mathbb{Z}_2 \times \mathbb{Z}_2$, which has $4$ elements.

(2) ($\mathbb{Z} \amalg \mathbb{Z}$) If $a \ne b$, there is exactly one isomorphism $\mathbb{Z} \amalg \mathbb{Z} \to F(\{a, b\})$ sending $j_1(1)$ to $a$ and $j_2(1)$ to $b$. This group is not abelian, so it is not isomorphic to $\mathbb{Z} \times \mathbb{Z}$.

(3) (Presentations for two cyclic groups) If $a \ne b$ and $m$, $n$ are natural numbers, $\mathbb{Z}_m \amalg \mathbb{Z}_n$ has the presentation $\langle a, b \mid a^m = 1,\ b^n = 1 \rangle$ via the function with value $j_A([1])$ at $a$ and $j_B([1])$ at $b$ (with $A = \mathbb{Z}_m$, $B = \mathbb{Z}_n$). $\mathbb{Z} \amalg \mathbb{Z}_n$ has the presentation $\langle a, b \mid b^n = 1 \rangle$ via the function with value $j_A(1)$ at $a$ and $j_B([1])$ at $b$ (with $A = \mathbb{Z}$, $B = \mathbb{Z}_n$).

(4) ($\mathbb{Z}_2 \amalg \mathbb{Z}_3$) Let $A = \mathbb{Z}_2$, $B = \mathbb{Z}_3$, $s = j_A([1])$ and $t = j_B([1])$. (i) For every element $x$ of $\mathbb{Z}_2 \amalg \mathbb{Z}_3$ there is exactly one choice of an integer $n \ge 0$ and $k_0, k_n \in \{0, 1, 2\}$, $k_1, \dots, k_{n-1} \in \{1, 2\}$ with
$$
x = t^{k_0}\,s\,t^{k_1}\,s \cdots s\,t^{k_n}.
$$
Here $n$ is the number of occurrences of $s$, and $x = t^{k_0}$ if $n = 0$. (ii) There is exactly one homomorphism $\mathbb{Z}_2 \amalg \mathbb{Z}_3 \to S_3$ sending $s$ to $(1\ 2)$ and $t$ to $(1\ 2\ 3)$. It is surjective and its kernel is an infinite set.

(5) (Abelianization of a free product of abelian groups) If $A$ and $B$ are abelian, the kernel of the surjective homomorphism $A \amalg B \to A \times B$ sending $j_A(a)$ to $(a, e_B)$ and $j_B(b)$ to $(e_A, b)$ is $\langle \operatorname{Comm}(A \amalg B) \rangle$. Hence the abelianization of $A \amalg B$ is isomorphic to $A \times B$. In particular, the abelianization of $\mathbb{Z} \amalg \mathbb{Z}_2$ is isomorphic to $\mathbb{Z} \times \mathbb{Z}_2$, and that of $\mathbb{Z}_2 \amalg \mathbb{Z}_3$ to $\mathbb{Z}_2 \times \mathbb{Z}_3$.

(6) (Telling free products of finite cyclic groups apart) Let $m$, $n$ be natural numbers. (i) For a natural number $d$, $\mathbb{Z}_m \amalg \mathbb{Z}_n$ has an element of order $d$ exactly when $d \mid m$ or $d \mid n$. (ii) Let $m'$, $n'$ also be natural numbers. Then $\mathbb{Z}_m \amalg \mathbb{Z}_n \cong \mathbb{Z}_{m'} \amalg \mathbb{Z}_{n'}$ exactly when $m = m'$ and $n = n'$, or $m = n'$ and $n = m'$.
:::

## 직관

순환군은 가장 단순한 군이지만, 둘을 자유곱으로 묶으면 여러 모습이 나타납니다. 원소가 둘인 군 두 개를 묶으면 정수를 뒤집는 두 방법이 생성하는 군이 됩니다. $x$는 $1 - n$으로, $y$는 $-n$으로 뒤집고, 두 번 잇달아 뒤집으면 한 칸 옮기는 것이 됩니다. 원소가 네 개뿐인 직곱과 달리 무한히 멀리 갈 수 있습니다.

$\mathbb{Z}$ 두 개를 묶으면 자유군이 됩니다. $\mathbb{Z}$ 하나는 원소 하나 위의 자유군이고, 자유곱은 관계를 더하지 않으므로 글자 두 개 위의 자유군이 되는 것입니다. $\mathbb{Z}_2 \amalg \mathbb{Z}_3$에서는 $s$가 나올 때마다 다음에 갈 길이 $t$와 $t^2$ 둘로 갈라집니다. 정규형을 적은 (4)의 (i)이 그 모습입니다.

자유곱을 서로 구별할 때에는 군 전체를 들여다보기 어렵습니다. (5)와 (6)은 두 가지 흔적만 봅니다. 하나는 교환되게 뭉갠 아벨화이고, 다른 하나는 위수가 유한한 원소들의 위수입니다. 유한 순환군 둘을 묶은 경우에는 두 흔적으로 처음의 두 군을 되찾을 수 있습니다.

## 증명

:::idea
(1)–(3)은 두 표시를 합친 것이 자유곱의 표시라는 사실을 이미 아는 표시에 쓴다. (4)와 (6)은 정규형을, (5)는 자유곱에서 직곱으로 가는 준동형의 핵을 쓴다.
:::

:::hint
$\mathbb{Z}_2$의 표시를 두 벌 합치면 어떤 표시가 되는가? 그 표시를 갖는 군을 이미 보았는가?
:::

:::hint
(6)의 (ii)에서는 $m$과 $n$의 큰 쪽과 곱 $mn$을 각각 군의 성질로 읽어 낼 수 있는지 살펴보자.
:::

:::proof
"자유곱의 ($n$)"은 [[free-product-of-groups|자유곱]], "정규형의 ($n$)"은 [[normal-form-in-free-products|자유곱의 정규형]], "순환군의 표시"는 [[presentations-of-abelian-group-examples|순환군과 ℤ × ℤ 의 표시]]의 번호이다. 자유곱의 (1)에 의해 $\{[1]\}$이나 $\{1\}$이 두 순환군을 생성하므로 그 두 상은 자유곱을 생성하고, 따라서 (1)–(4)의 준동형은 많아야 하나이다.

**(3)** 순환군의 표시의 (1)의 (i)에 의해 $\mathbb{Z}_m$은 $a$에서의 값이 $[1]$인 함수로 표시 $\langle a \mid a^m = 1 \rangle$을, $\mathbb{Z}_n$은 $b$에서의 값이 $[1]$인 함수로 표시 $\langle b \mid b^n = 1 \rangle$을 갖고, (ii)에 의해 $\mathbb{Z}$는 $a$에서의 값이 $1$인 함수로 표시 $\langle a \mid \ \rangle$을 갖는다. $a \ne b$이므로 자유곱의 (7)을 쓰면 된다.

**(1)** (3)에서 $m = n = 2$로 두면 $\mathbb{Z}_2 \amalg \mathbb{Z}_2$는 $c$에서 $x$, $d$에서 $y$를 값으로 하는 함수로 표시 $\langle c, d \mid c^2 = 1,\ d^2 = 1 \rangle$을 갖는다. 무한 이면체군의 (4)의 (ii)에 의해 $\operatorname{D}_\infty$는 $c$에서 $\tau\sigma$, $d$에서 $\sigma$를 값으로 하는 함수로 같은 표시를 갖는다. 두 동형사상을 이으면 $x$를 $\tau\sigma$로, $y$를 $\sigma$로 보내는 동형사상이다. $\sigma^2$이 항등원이므로 $xy$는 $\tau\sigma\sigma = \tau$로 간다. 원소의 꼴은 무한 이면체군의 (2)에서, 무한군이라는 것은 그 (3)에서 나온다. $\mathbb{Z}_2 \times \mathbb{Z}_2$의 원소는 $4$개이다.

**(2)** $\mathbb{Z}$에서 $1$의 위수는 무한하고 $1$은 $\mathbb{Z}$를 생성하므로, [[free-basis-of-a-group|자유 기저]]의 (2)의 (iii)과 (1)의 (ii)에 의해 $\{1\}$은 $\mathbb{Z}$의 자유 기저이다. 자유곱의 (8)의 (i)에 의해 $j_1(1) \ne j_2(1)$이고 $\{j_1(1), j_2(1)\}$은 $\mathbb{Z} \amalg \mathbb{Z}$의 자유 기저이다. 자유 기저의 (3)에 의해 $a$를 $j_1(1)$로, $b$를 $j_2(1)$로 보내는 함수가 정하는 준동형 $F(\{a, b\}) \to \mathbb{Z} \amalg \mathbb{Z}$는 동형사상이고, 그 역이 진술의 동형사상이다. 정규형의 (4)의 (ii)에 의해 이 군은 아벨군이 아니고, 두 군의 직곱의 (7)에 의해 $\mathbb{Z} \times \mathbb{Z}$는 아벨군이다.

**(4)** (i) $A$쪽의 기호는 $([1], 1)$ 하나이고 $B$쪽의 기호는 $([1], 2)$와 $([2], 2)$ 둘이며, 교대 곱에서 이들은 각각 $s$, $t$, $t^2$이 된다. 교대 열 $w$에 $A$쪽의 기호가 $n$번 나온다고 하자. 이웃한 두 기호의 쪽이 다르므로, 잇달아 나오는 두 $A$쪽 기호 사이에는 $B$쪽 기호가 정확히 하나 있고, 첫 $A$쪽 기호의 앞과 끝 $A$쪽 기호의 뒤에는 $B$쪽 기호가 많아야 하나 있다. $n = 0$이면 $w$는 $\varepsilon$이거나 $B$쪽 기호 하나이다. 있는 $B$쪽 기호 $([k], 2)$의 자리에 $k \in \{1, 2\}$를, 없는 자리에 $0$을 적으면 $w$에서 진술의 $n$과 $k_0, \dots, k_n$이 정해지고, 거꾸로 이 수들은 $w$를 정한다. $\operatorname{val}(w)$는 진술의 곱이므로 정규형의 (1)이 결론을 준다.

(ii) [[cycle-permutation|순환치환]]의 (4)에 의해 $(1\ 2)$의 위수는 $2$이고 $(1\ 2\ 3)$의 위수는 $3$이므로, (3)의 표시의 관계가 지켜지고 준동형 $h$가 있다. 상 $H$는 항등치환, $(1\ 2)$, $(1\ 2\ 3)$, $(1\ 2\ 3)^2$을 포함하고, 이 넷은 위수가 $1$, $2$, $3$, $3$이고 뒤의 둘은 서로 다르므로 $|H| \ge 4$이다. $|S_3| = 6$이고([[order-of-symmetric-group|대칭군의 원소의 개수]]의 (6)) [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $|H|$는 $6$을 나누므로 $|H| = 6$이고 $h$는 전사이다. $h(st) = (1\ 2)(1\ 2\ 3) = (2\ 3)$이고 이것의 제곱은 항등치환이므로 $(st)^2 \in \operatorname{Ker} h$이다. 정규형의 (4)의 (i)에 의해 $st$의 위수는 무한하므로 $(st)^{2k}$($k \in \mathbb{Z}$)들은 서로 다르고([[order-of-an-element|원소의 위수]]의 (4)) 모두 $\operatorname{Ker} h$에 속한다.

**(5)** $p : A \amalg B \to A \times B$를 진술의 준동형이라 하고
$$
\begin{aligned}
C = \{&j_A(a)j_B(b)j_A(a)^{-1}j_B(b)^{-1} : \\
&a \in A,\ b \in B\}
\end{aligned}
$$
라 하자. 자유곱의 (10)에 의해 $p$는 전사이고 $\operatorname{Ker} p = \operatorname{Ncl}_{A \amalg B}(C)$이다. $C \subseteq \operatorname{Comm}(A \amalg B)$이고 교환자 부분군은 정규부분군이므로(교환자 부분군의 (2)), [[normal-closure|정규닫힘]]의 (1)에 의해 $\operatorname{Ker} p \subseteq \langle \operatorname{Comm}(A \amalg B) \rangle$이다. $A \times B$는 아벨군이므로(두 군의 직곱의 (7)) 교환자 부분군의 (5)에 의해 $\langle \operatorname{Comm}(A \amalg B) \rangle \subseteq \operatorname{Ker} p$이다. 따라서 둘은 같고, [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 아벨화는 $A \times B$와 동형이다.

**(6)** $A = \mathbb{Z}_m$, $B = \mathbb{Z}_n$, $\Gamma = \mathbb{Z}_m \amalg \mathbb{Z}_n$이라 하자. (i) 먼저 $\mathbb{Z}_m$에 위수가 $d$인 원소가 있는 것은 정확히 $d \mid m$일 때이다. 있으면 [[order-divides-group-order|원소의 위수는 군의 위수를 나눈다]]의 (1)에 의해 $d \mid m$이다. $m = dk$이면, 자연수 $l$에 대하여 $l \cdot [k] = [lk] = [0]$인 것은 $dk \mid lk$, 곧 $d \mid l$인 것과 같으므로 $[k]$의 위수는 $d$이다.

$d \mid m$이면 위수가 $d$인 $z \in \mathbb{Z}_m$이 있고, $j_A$가 단사 준동형이므로 $j_A(z)$의 위수도 $d$이다. $d \mid n$이면 $j_B$로 같다. 거꾸로 $x \in \Gamma$의 위수가 $d$라 하자. 정규형의 (5)에 의해 $x = gcg^{-1}$이고 $c = j_A(z)$이거나 $c = j_B(z)$이다. 모든 자연수 $k$에서 $x^k = gc^kg^{-1}$이므로 $x^k$이 항등원인 것은 $c^k$이 항등원인 것과 같고, 따라서 $c$의 위수도, $z$의 위수도 $d$이다. 그러므로 $d \mid m$이거나 $d \mid n$이다.

(ii) $m = m'$이고 $n = n'$이면 두 군은 같고, $m = n'$이고 $n = m'$이면 자유곱의 (5)에 의해 동형이다. 거꾸로 $\Gamma \cong \Gamma' = \mathbb{Z}_{m'} \amalg \mathbb{Z}_{n'}$이라 하자. 동형사상은 원소의 위수를 보존하므로([[group-isomorphism|군의 동형]]의 (3)의 (v)), 위수가 유한한 원소의 위수 가운데 가장 큰 수가 두 군에서 같다. (i)에 의해 그 수는 $\Gamma$에서 $m$과 $n$ 가운데 작지 않은 것 $M$이고 $\Gamma'$에서는 $m'$과 $n'$ 가운데 작지 않은 것이다. 또 동형인 두 군의 아벨화는 동형이므로([[abelianization-of-a-presentation|표시의 아벨화]]의 (6)) (5)와 두 군의 직곱의 (3)에 의해 $mn = m'n'$이다. $M$과 곱이 같으므로 나머지 한 수도 같다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_2 \amalg \mathbb{Z}_2$의 원소를 두 가지로 적기]
$y\,x\,y\,x\,y$는 길이가 $5$인 정규형입니다. 이것을 (1)의 꼴로 고칩시다. $x$와 $y$의 역원은 자기 자신이므로 $yx = (xy)^{-1}$이고, $y\,x\,y\,x\,y = (yx)^2y = (xy)^{-2}y$입니다. $\operatorname{D}_\infty$에서는 $\tau^{-2}\sigma$, 곧 $n$을 $-n - 2$로 보내는 함수입니다. 직접 따라가도 $\sigma$, $\tau\sigma$, $\sigma$, $\tau\sigma$, $\sigma$를 차례로 적용한 값은 $-n$, $1 + n$, $-1 - n$, $2 + n$, $-2 - n$으로 같습니다.
:::

:::example[$\mathbb{Z}_2 \amalg \mathbb{Z}_3$에서 $s$가 두 번 나오는 원소의 개수]
(4)의 (i)에서 $n = 2$이면 $k_0$과 $k_2$는 각각 세 가지, $k_1$은 두 가지이므로 원소는 $3 \cdot 2 \cdot 3 = 18$개입니다. $n = 1$이면 $3 \cdot 3 = 9$개, $n = 0$이면 $3$개입니다. $n \ge 1$이면 $s$가 한 번 늘 때 개수가 두 배가 됩니다. 가운데에 두 가지 가운데 하나를 고르는 자리가 하나 더 생기기 때문입니다. 같은 방법으로 세면 $\mathbb{Z}_2 \amalg \mathbb{Z}_2$에서는 첫 군의 $x$가 $n \ge 1$번 나오는 원소가 언제나 $2 \cdot 2 = 4$개입니다.
:::

:::counterexample[아벨화만으로 구별되지 않는 두 자유곱]
$\mathbb{Z}_2 \amalg \mathbb{Z}_3$과 $\mathbb{Z}_1 \amalg \mathbb{Z}_6$의 아벨화는 $\mathbb{Z}_2 \times \mathbb{Z}_3$과 $\mathbb{Z}_1 \times \mathbb{Z}_6$이고, 둘 다 원소가 $6$개인 순환군입니다. 그러나 앞의 군은 무한군이고 뒤의 군은 $\mathbb{Z}_6$과 동형인 유한군입니다. (6)의 증명에서 곱 $mn$만으로는 모자라고 위수의 최댓값도 보아야 하는 까닭입니다. 최댓값은 앞에서 $3$, 뒤에서 $6$입니다.
:::

:::counterexample[위수의 최댓값만으로 구별되지 않는 두 자유곱]
$\mathbb{Z}_2 \amalg \mathbb{Z}_3$과 $\mathbb{Z}_3 \amalg \mathbb{Z}_3$에서 위수가 유한한 원소의 위수 가운데 가장 큰 것은 둘 다 $3$입니다. 아벨화의 원소는 $6$개와 $9$개이므로 두 군은 동형이 아닙니다. (6)의 (i)로도 구별됩니다. 앞의 군에는 위수가 $2$인 원소가 있지만 $2$는 $3$을 나누지 않으므로 뒤의 군에는 없습니다.
:::

## 확인 질문

:::check[$\mathbb{Z} \amalg \mathbb{Z}_2$는 자유군인가?]
아닙니다. $j_B([1])$의 위수가 $2$인데, [[elements-of-a-free-group|자유군의 원소]]의 (5)의 (i)에 의해 자유군에서는 항등원이 아닌 원소의 위수가 모두 무한합니다. 자유군인 $\mathbb{Z}$를 $\mathbb{Z}_2$와 묶었을 때는 (6)의 (i)에서처럼 $\mathbb{Z}_2$의 원소가 위수를 그대로 가지고 들어옵니다.
:::

:::check[(4)의 (ii)의 준동형은 $\mathbb{Z}_2 \amalg \mathbb{Z}_3$의 아벨화를 거쳐 나뉘는가?]
아닙니다. 아벨화를 거쳐 나뉘면 상이 아벨군이어야 하는데 $S_3$은 아벨군이 아닙니다. 값으로 보면 교환자 $sts^{-1}t^{-1}$은 아벨화에서 항등원이지만, 이 준동형의 값은 $(1\ 2)(1\ 2\ 3)(1\ 2)(1\ 3\ 2) = (1\ 2\ 3)$이라서 항등치환이 아닙니다.
:::
