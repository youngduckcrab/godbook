---
title: 여러 군의 직곱
title_en: Direct Product of Finitely Many Groups
aliases: [유한 개의 군의 직곱, 빈 직곱, direct product of finitely many groups, finite direct product]
kind: theorem
field: group-theory
msc: ["20A05"]
level: undergrad
summary: 길이 n인 군의 열 G₁, …, Gₙ의 직곱은 i에서의 값이 Gᵢ의 원소인 함수 전체에 성분마다의 곱을 준 군이다. n = 0이면 원소가 하나인 군이고, n = 2이면 두 군의 직곱과 동형이며, 끝 인자를 떼거나 두 열을 이어 붙여도 동형인 군을 얻는다. 원소의 개수는 인자의 원소의 개수의 곱이고, 인자가 하나 이상일 때 위수가 유한한 원소의 위수는 성분의 위수의 최소공배수이다.
requires: [set, subset, function, injective-surjective-bijective, inverse-function, adding-or-removing-an-element, cartesian-product, finite-set, number-of-elements-is-unique, image-of-finite-set, mathematical-induction, prime-number, well-ordering-principle, divisibility, least-common-multiple, binary-operation, group, group-basic-properties, power-in-a-group, order-of-an-element, cyclic-subgroup, order-of-cyclic-subgroup, number-groups, integers-modulo-n, group-homomorphism, group-isomorphism, external-direct-product, ring-examples, finite-products-in-a-commutative-ring]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "9.2절 Direct Products, 여러 군의 직곱의 문단(번호 없음) (p.118), Example 9.16, Corollary 9.18 (p.119); 9.4 Exercises, 연습문제 16 (p.122), 47, 49 (p.124); 9.2절, Corollary 9.22 (p.119)"
    checked: original
    note: "출처는 두 군의 직곱 다음에 'there is nothing special about the fact that we have used only two groups' 라 하고 G₁ × G₂ × ⋯ × Gₙ = ∏ Gᵢ 가 'defined in exactly the same manner' 라고만 적으며(p.118), 원소를 (g₁, …, gₙ) 으로 쓴다(Corollary 9.18, p.119). 이 항목은 원소를 정의역이 {1, …, n} 인 함수로 정해 n = 0 의 빈 직곱까지 포함하고, n = 2 일 때 순서쌍의 직곱과 같은 집합이 아니라 동형이라는 것을 (2)로 둔다. 출처의 Gⁿ(모든 인자가 같을 때) 표기는 쓰지 않는다. (6)은 출처 Corollary 9.18(p.119, gᵢ 의 위수가 유한한 rᵢ 이면 (g₁, …, gₙ) 의 위수는 r₁, …, rₙ 의 최소공배수)이고 출처에는 증명이 없다. 출처는 셋 이상의 수의 최소공배수를 정의하지 않고 쓰며, 이 항목은 최소공배수 항목의 집합의 최소공배수를 쓴다. (3)(4)(5)와 n 개 인자에 대한 (7)은 출처에 명제로 없다(책 전체에서 'nothing special' 3건 가운데 이 주제는 9.2절의 그 문단뿐, 'exactly the same manner' 1건(같은 문단), 'G1 × G2 × · · · × Gn' 2건(같은 문단), 'Q G' 1건(연습문제 9.4.51, 여러 부분군의 내부 직곱)이다. 9.4 연습문제는 처음부터 읽었고 여러 인자의 직곱을 쓰는 것은 16, 49, 51 이며, 13.4 연습문제 5 는 무한 직곱이다). (7)의 n = 2 인 경우는 출처 연습문제 9.4.47(p.124, G ≅ Ḡ, H ≅ H̄ 이면 G × H ≅ Ḡ × H̄)이다. 예시 '$\\mathbb{Z}_2 \\times \\mathbb{Z}_3 \\times \\mathbb{Z}_4$의 원소의 위수'는 출처 연습문제 9.4.16 (b)–(d)(p.122, 세 인자의 직곱의 원소의 위수를 구하라)와 같은 종류의 계산이다. 확인 질문 '$\\mathbb{Z}_2 \\times \\mathbb{Z}_2 \\times \\mathbb{Z}_2$에서 항등원이 아닌 원소의 위수는?'의 군은 출처 Example 9.16(p.119, ℤ₂ⁿ 은 길이 n 인 이진 문자열 전체이고 연산은 배타적 논리합)의 n = 3 인 군과 같은 대상이다. 확인 질문 '$\\mathbb{Z}_2 \\times \\mathbb{Z}_3 \\times \\mathbb{Z}_5$는 순환군인가?'는 출처 Corollary 9.22(p.119)와 연습문제 9.4.49(p.124)의 판정(i ≠ j 이면 gcd(n_i, n_j) = 1)을 k = 3 에 쓰면 답이 나오는 물음이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(D₆ 의 내부 직곱 경로와 원소 위수 비교 확인). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$n$이 $0$ 이상인 정수라 하자. $\{1, \dots, n\}$은 [[finite-set|유한집합]]의 것이다. 정의역이 $\{1, \dots, n\}$이고 각 $i$에서의 값 $G_i$가 [[group|군]]인 함수를 길이 $n$인 **군의 열**이라 하고 $G_1, \dots, G_n$으로 쓰며, $G_i$의 항등원을 $e_i$로 쓴다. $U$를 $G_1, \dots, G_n$ 가운데 어느 하나의 원소인 대상 전체의 집합(합집합)이라 하고
$$\begin{aligned} \prod_{i=1}^{n} G_i = \{g : \ &g \text{는 } \{1, \dots, n\} \text{에서} \\ &U \text{로의 함수이고} \\ &\text{모든 } i \text{에서 } g(i) \in G_i\} \end{aligned}$$
로 둔다. 원소 $g$의 $g(i)$를 $g$의 $i$**번째 성분**이라 한다. [[function|함수]]의 같음에 의해 두 원소 $g$, $h$가 같은 것은 정확히 모든 $i$에서 $g(i) = h(i)$일 때이다. 연산은 성분마다 정한다. 곧 $gh$는 모든 $i$에서 $(gh)(i) = g(i)h(i)$($G_i$의 곱)인 원소이다. 기호 $\prod$는 정수의 곱 $\prod_{s \in S} s$와 같은 글자이지만 여기서는 군을 가리킨다. $n \ge 3$이면 이 군을 $G_1 \times \cdots \times G_n$으로, 그 원소를 $(g(1), \dots, g(n))$으로도 쓴다. $n = 2$이면 이 쓰기를 하지 않는다(순서쌍의 직곱과 구별한다). 두 군의 직곱 $G \times H$는 [[external-direct-product|두 군의 직곱]]의 것이다.

1. (군) 이 연산으로 $\prod_{i=1}^{n} G_i$는 군이다. 항등원 $e$는 모든 $i$에서 $e(i) = e_i$인 원소이고, $g$의 역원은 모든 $i$에서 $g^{-1}(i) = g(i)^{-1}$인 원소이며, 모든 정수 $k$와 모든 $i$에서 $g^k(i) = g(i)^k$이다. 이 군을 $G_1, \dots, G_n$의 **직곱**이라 한다. $n = 0$이면 원소가 하나뿐인 군이고, 이것을 **빈 직곱**이라 한다. 모든 $G_i$가 아벨군이면 $\prod_{i=1}^{n} G_i$도 아벨군이고, 모든 $G_i$가 덧셈 표기로 쓰는 아벨군이면 이 직곱도 덧셈 표기로 쓴다.
2. ($n = 1$, $n = 2$) $n = 1$이면 각 $g$에서의 값이 $g(1)$인 함수 $\prod_{i=1}^{1} G_i \to G_1$은 동형사상이다. $n = 2$이면 각 $g$에서의 값이 $(g(1), g(2))$인 함수 $\prod_{i=1}^{2} G_i \to G_1 \times G_2$는 동형사상이다.
3. (끝 인자 떼기) $G_1, \dots, G_{n+1}$이 길이 $n + 1$인 군의 열이면, 각 $g$에서의 값이 $(g', g(n+1))$인 함수 $\prod_{i=1}^{n+1} G_i \to \left(\prod_{i=1}^{n} G_i\right) \times G_{n+1}$은 동형사상이다. 여기서 $g'$은 $g$를 $\{1, \dots, n\}$으로 [[adding-or-removing-an-element|제한]]한 것이고, $\prod_{i=1}^{n} G_i$는 처음 $n$개의 군의 열의 직곱이다.
4. (이어 붙이기) $G_1, \dots, G_m$과 $H_1, \dots, H_n$이 군의 열이고, $K_i = G_i$($1 \le i \le m$), $K_{m+j} = H_j$($1 \le j \le n$)인 길이 $m + n$인 군의 열을 $K_1, \dots, K_{m+n}$이라 하자(두 열을 **이어 붙인 열**). 각 $(g, h)$에서의 값이, $i \le m$에서 $g(i)$이고 $i = m + j$에서 $h(j)$인 원소인 함수
   $$\begin{aligned} &\left(\prod_{i=1}^{m} G_i\right) \times \left(\prod_{j=1}^{n} H_j\right) \\ &\quad \to \prod_{i=1}^{m+n} K_i \end{aligned}$$
   는 동형사상이다.
5. (원소의 개수) 모든 $G_i$가 유한군이면 $\prod_{i=1}^{n} G_i$는 유한군이고, 그 원소의 개수는 환 $\mathbb{Z}$에서 $i$번째 항이 $|G_i|$인 열의 곱 $|G_1| \cdots |G_n|$이다([[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 것, $n = 0$이면 빈 곱 $1$).
6. (원소의 위수) $n \ge 1$이고 $g \in \prod_{i=1}^{n} G_i$라 하자. $g$의 위수가 유한한 것은 정확히 모든 $i$에서 $g(i)$의 위수가 유한할 때이고([[order-of-an-element|원소의 위수]]), 그때 $\{\operatorname{ord}(g(i)) : 1 \le i \le n\}$은 자연수의 공집합이 아닌 유한집합이며
   $$\begin{aligned} &\operatorname{ord}(g) \\ &\quad = \operatorname{lcm}\{\operatorname{ord}(g(i)) : 1 \le i \le n\} \end{aligned}$$
   이다. 최소공배수는 [[least-common-multiple|최소공배수]]의 것이다.
7. (성분마다의 동형사상) $G_1, \dots, G_n$과 $G'_1, \dots, G'_n$이 길이 $n$인 군의 열이고, 정의역이 $\{1, \dots, n\}$이며 각 $i$에서의 값 $\varphi_i$가 $G_i$에서 $G'_i$로의 동형사상인 함수가 주어져 있다고 하자. 그러면 각 $g$에서의 값이, 모든 $i$에서 $i$번째 성분이 $\varphi_i(g(i))$인 원소인 함수 $\prod_{i=1}^{n} G_i \to \prod_{i=1}^{n} G'_i$는 동형사상이다.
:::

:::english
Let $n$ be an integer with $n \ge 0$, and let $\{1, \dots, n\}$ be as in the entry on finite sets. A function whose domain is $\{1, \dots, n\}$ and whose value $G_i$ at each $i$ is a group is called a **sequence of groups** of length $n$ and is written $G_1, \dots, G_n$; the identity of $G_i$ is written $e_i$. Let $U$ be the set of all objects that are elements of one of $G_1, \dots, G_n$ (their union), and put
$$\begin{aligned} \prod_{i=1}^{n} G_i = \{g : \ &g \text{ is a function} \\ &\text{from } \{1, \dots, n\} \text{ to } U \\ &\text{and } g(i) \in G_i \text{ for all } i\}. \end{aligned}$$
For an element $g$, $g(i)$ is called the $i$**th component** of $g$. By equality of functions, two elements $g$, $h$ are equal if and only if $g(i) = h(i)$ for all $i$. The operation is defined componentwise: $gh$ is the element with $(gh)(i) = g(i)h(i)$ (product in $G_i$) for all $i$. The symbol $\prod$ is the same letter as in the product of integers $\prod_{s \in S} s$, but here it denotes a group. If $n \ge 3$, this group is also written $G_1 \times \cdots \times G_n$ and its elements $(g(1), \dots, g(n))$. If $n = 2$ we do not use this notation (to distinguish it from the direct product of ordered pairs). The direct product $G \times H$ of two groups is as in the entry on the direct product of two groups.

1. (Group) With this operation $\prod_{i=1}^{n} G_i$ is a group. Its identity $e$ is the element with $e(i) = e_i$ for all $i$, the inverse of $g$ is the element with $g^{-1}(i) = g(i)^{-1}$ for all $i$, and $g^k(i) = g(i)^k$ for every integer $k$ and every $i$. This group is called the **direct product** of $G_1, \dots, G_n$. If $n = 0$, it is a group with exactly one element, called the **empty direct product**. If every $G_i$ is abelian, so is $\prod_{i=1}^{n} G_i$, and if every $G_i$ is an abelian group written additively, the direct product is also written additively.
2. ($n = 1$, $n = 2$) If $n = 1$, the function $\prod_{i=1}^{1} G_i \to G_1$ whose value at each $g$ is $g(1)$ is an isomorphism. If $n = 2$, the function $\prod_{i=1}^{2} G_i \to G_1 \times G_2$ whose value at each $g$ is $(g(1), g(2))$ is an isomorphism.
3. (Splitting off the last factor) If $G_1, \dots, G_{n+1}$ is a sequence of groups of length $n + 1$, then the function $\prod_{i=1}^{n+1} G_i \to \left(\prod_{i=1}^{n} G_i\right) \times G_{n+1}$ whose value at each $g$ is $(g', g(n+1))$ is an isomorphism. Here $g'$ is the restriction of $g$ to $\{1, \dots, n\}$, and $\prod_{i=1}^{n} G_i$ is the direct product of the sequence of the first $n$ groups.
4. (Concatenation) Let $G_1, \dots, G_m$ and $H_1, \dots, H_n$ be sequences of groups, and let $K_1, \dots, K_{m+n}$ be the sequence of length $m + n$ with $K_i = G_i$ ($1 \le i \le m$) and $K_{m+j} = H_j$ ($1 \le j \le n$) (the **concatenation** of the two sequences). The function
   $$\begin{aligned} &\left(\prod_{i=1}^{m} G_i\right) \times \left(\prod_{j=1}^{n} H_j\right) \\ &\quad \to \prod_{i=1}^{m+n} K_i \end{aligned}$$
   whose value at each $(g, h)$ is the element equal to $g(i)$ at $i \le m$ and to $h(j)$ at $i = m + j$ is an isomorphism.
5. (Number of elements) If every $G_i$ is finite, then $\prod_{i=1}^{n} G_i$ is a finite group, and its number of elements is the product $|G_1| \cdots |G_n|$ in the ring $\mathbb{Z}$ of the sequence whose $i$th term is $|G_i|$ (as in the entry on finite products in a commutative ring; the empty product $1$ if $n = 0$).
6. (Orders of elements) Let $n \ge 1$ and $g \in \prod_{i=1}^{n} G_i$. Then $g$ has finite order if and only if $g(i)$ has finite order for every $i$, and in that case $\{\operatorname{ord}(g(i)) : 1 \le i \le n\}$ is a nonempty finite set of natural numbers and
   $$\begin{aligned} &\operatorname{ord}(g) \\ &\quad = \operatorname{lcm}\{\operatorname{ord}(g(i)) : 1 \le i \le n\} \end{aligned}$$
   with the least common multiple as in the entry on least common multiples.
7. (Componentwise isomorphisms) Let $G_1, \dots, G_n$ and $G'_1, \dots, G'_n$ be sequences of groups of length $n$, and suppose we are given a function with domain $\{1, \dots, n\}$ whose value $\varphi_i$ at each $i$ is an isomorphism from $G_i$ to $G'_i$. Then the function $\prod_{i=1}^{n} G_i \to \prod_{i=1}^{n} G'_i$ whose value at each $g$ is the element whose $i$th component is $\varphi_i(g(i))$ for all $i$ is an isomorphism.
:::

## 직관

[[external-direct-product|두 군의 직곱]]은 다이얼이 둘인 자물쇠였습니다. 다이얼이 $n$개이면 자물쇠의 상태는 "$i$번째 다이얼이 가리키는 눈금"을 $i = 1, \dots, n$마다 적은 목록이고, 그 목록이 정의역 $\{1, \dots, n\}$의 함수 $g$입니다. 다이얼마다 눈금의 종류가 달라도 되므로, $g(i)$가 $G_i$에 든다는 조건만 둡니다. 다이얼이 하나도 없는 자물쇠도 생각할 수 있고, 그 상태는 "아무것도 적지 않은 목록" 하나뿐입니다. 그것이 빈 직곱입니다.

순서쌍 $(g_1, g_2)$와 정의역이 $\{1, 2\}$인 함수는 같은 것이 아니므로, $n = 2$인 직곱은 두 군의 직곱과 같은 집합이 아니라 동형인 군입니다((2)). 실제로 쓸 때 중요한 것은 이런 동형들이 서로 잘 맞물린다는 것입니다. 끝 인자를 떼어 두 군의 직곱으로 보는 (3)은 $n$에 대한 귀납의 한 걸음이 되고, 두 목록을 이어 붙이는 (4)는 두 직곱을 하나로 합치는 데 씁니다.

인자가 하나 이상이고 원소의 위수가 유한하면, 그 위수는 두 군일 때처럼 성분의 위수의 최소공배수입니다. 모든 다이얼이 동시에 처음 눈금으로 돌아와야 자물쇠가 처음 상태가 되기 때문입니다.

## 증명

:::idea
모든 것이 성분마다의 계산이다. 두 원소가 같다는 것은 모든 성분이 같다는 것이므로, 등식은 성분 $i$마다 확인한다. 전단사는 역함수를 식으로 적어 보인다.
:::

:::hint
(1)의 $g^k(i) = g(i)^k$는 각 $j$에서 $g$를 $g(j)$로 보내는 함수가 준동형이라는 것과 [[group-homomorphism|군 준동형]]의 (3)으로 얻을 수 있습니다.
:::

:::hint
(5)는 $n$에 대한 귀납입니다. (3)과 두 군의 직곱의 (3)을 쓰세요.
:::

:::proof
아래에서 "직곱의 ($k$)"는 [[external-direct-product|두 군의 직곱]]의 ($k$)이고, $\prod_{i=1}^{n} G_i$를 $P$로 줄여 쓴다. 정의역이 $\{1, \dots, n\}$인 함수가 $P$에 드는지는 모든 $i$에서 값이 $G_i$에 드는지만 보면 된다. 그 값들은 모두 $U$에 들기 때문이다. 같은 까닭으로 아래에서 성분을 식으로 정한 함수들은 모두 해당하는 직곱의 원소이다.

**(1)** *연산.* $g, h \in P$이면 각 $i$에서 $g(i)h(i) \in G_i$가 하나로 정해지므로 $gh$는 $P$의 원소 하나로 정해지고, 이 규칙은 $P$ 위의 [[binary-operation|이항연산]]이다. *결합법칙.* 각 $i$에서 $((gh)k)(i) = (g(i)h(i))k(i) = g(i)(h(i)k(i)) = (g(hk))(i)$이므로([[group|군]]의 (1)) $(gh)k = g(hk)$이다. *항등원과 역원.* 각 $i$에서 $(eg)(i) = e_ig(i) = g(i)$, $(ge)(i) = g(i)$이므로 $eg = g = ge$이고, $g^{-1}$을 위와 같이 두면 각 $i$에서 $(gg^{-1})(i) = g(i)g(i)^{-1} = e_i$, $(g^{-1}g)(i) = e_i$이다. 따라서 $P$는 군이고, [[binary-operation|이항연산]]의 (1), (2)에 의해 항등원과 역원은 적은 대로이다.

*거듭제곱.* $j \in \{1, \dots, n\}$이면 각 $g$에서의 값이 $g(j)$인 함수 $q_j : P \to G_j$는 $q_j(gh) = g(j)h(j) = q_j(g)q_j(h)$이므로 준동형이다. 군 준동형의 (3)에 의해 $g^k(j) = q_j(g^k) = q_j(g)^k = g(j)^k$이다.

*$n = 0$.* [[finite-set|유한집합]]의 (F1)에 의해 $\{1, \dots, 0\} = \emptyset$이고, 정의역이 공집합인 함수는 공집합 하나뿐이며 그 함수에 대해 "모든 $i$에서"는 조건이 없으므로 $P = \{\emptyset\}$이다. 따라서 $P$는 원소가 하나인 군이다.

*아벨군.* 모든 $G_i$가 아벨군이면 각 $i$에서 $(gh)(i) = g(i)h(i) = h(i)g(i) = (hg)(i)$이므로 $gh = hg$이다.

**(2)** $n = 1$일 때 $f(g) = g(1)$로 두면 $f(gh) = g(1)h(1) = f(g)f(h)$이므로 $f$는 준동형이다. $x \in G_1$이면 $\{(1, x)\}$는 정의역이 $\{1\}$이고 $1$에서의 값이 $x$인 $P$의 원소이므로 $f$는 전사이고, $f(g) = f(h)$이면 $g(1) = h(1)$이라 정의역 $\{1\}$의 모든 점에서 값이 같으므로 $g = h$이다. 따라서 $f$는 [[injective-surjective-bijective|전단사]]인 준동형, 곧 동형사상이다.

$n = 2$일 때 $f(g) = (g(1), g(2))$로 두면 직곱의 (1)에 의해 $f(gh) = (g(1)h(1), g(2)h(2)) = (g(1), g(2))(h(1), h(2)) = f(g)f(h)$이다. $(x, y) \in G_1 \times G_2$이면 $\{(1, x), (2, y)\}$는 $1$에서 $x$, $2$에서 $y$인 $P$의 원소이고 $f$에 의해 $(x, y)$로 가므로 $f$는 전사이다. $f(g) = f(h)$이면 순서쌍의 같음([[cartesian-product|곱집합]])에 의해 $g(1) = h(1)$, $g(2) = h(2)$이므로 $g = h$이다. 따라서 $f$는 동형사상이다.

**(3)** $P_{n+1} = \prod_{i=1}^{n+1} G_i$, $P_n = \prod_{i=1}^{n} G_i$로 쓰고 $F(g) = (g', g(n+1))$이라 하자. $g'$은 정의역이 $\{1, \dots, n\}$이고 $i \le n$에서 값 $g(i) \in G_i$를 가지므로 $P_n$의 원소이다. *준동형.* $(gh)' $의 $i$번째 성분은 $g(i)h(i)$로 $g'h'$의 것과 같으므로 $(gh)' = g'h'$이고, 직곱의 (1)에 의해 $F(gh) = (g'h', g(n+1)h(n+1)) = F(g)F(h)$이다. *단사.* $F(g) = F(h)$이면 $g' = h'$이고 $g(n+1) = h(n+1)$이므로 [[finite-set|유한집합]]의 (F1)의 $\{1, \dots, n+1\} = \{1, \dots, n\} \cup \{n+1\}$의 모든 점에서 $g$와 $h$의 값이 같고 $g = h$이다. *전사.* $(u, x) \in P_n \times G_{n+1}$이면, $i \le n$에서 $u(i)$이고 $n + 1$에서 $x$인 함수 $u \cup \{(n+1, x)\}$([[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)와 같은 꼴)는 $P_{n+1}$의 원소이고 $F$에 의해 $(u, x)$로 간다. 따라서 $F$는 동형사상이다.

**(4)** $\Phi(g, h)$를 진술의 원소라 하면, 각 자리의 값이 $K_i$에 드므로 $\Phi(g, h) \in \prod_{i=1}^{m+n} K_i$이다. *준동형.* 직곱의 (1)에 의해 $(g_1, h_1)(g_2, h_2) = (g_1g_2, h_1h_2)$이고, $i \le m$에서 $\Phi(g_1g_2, h_1h_2)(i) = g_1(i)g_2(i)$, $i = m + j$에서 $h_1(j)h_2(j)$이며, 이것은 $\Phi(g_1, h_1)\Phi(g_2, h_2)$의 그 자리의 값과 같다. *전단사.* $k \in \prod_{i=1}^{m+n} K_i$에 대하여 $\Psi(k) = (k_G, k_H)$를, $k_G(i) = k(i)$($i \le m$), $k_H(j) = k(m + j)$($j \le n$)로 정하면 $\Psi(k)$는 $\left(\prod G_i\right) \times \left(\prod H_j\right)$의 원소이다. 자리마다 값을 비교하면 $\Psi(\Phi(g, h)) = (g, h)$이고 $\Phi(\Psi(k)) = k$이다($1 \le i \le m + n$인 정수 $i$는 $i \le m$이거나 $i = m + j$, $1 \le j \le n$이다 — [[well-ordering-principle|정렬 원리]]의 (Z5)). 따라서 $\Phi$는 [[inverse-function|역함수]] $\Psi$를 가지는 전단사이고 동형사상이다.

**(5)** [[ring-examples|환의 예]]의 단위원을 갖는 가환환 $\mathbb{Z}$에서의 곱을 쓴다. $n \ge 0$에 대한 명제 "길이 $n$인 모든 유한군의 열에서 $P$는 유한군이고 $|P| = |G_1| \cdots |G_n|$"을 $n = 0$에서 시작하는 [[mathematical-induction|수학적 귀납법]]으로 보인다. $n = 0$이면 (1)에 의해 $|P| = 1$이고, [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (1)에 의해 빈 곱은 $1$이다. 길이 $n$에서 성립한다고 하고 길이 $n + 1$인 열을 잡자. 귀납 가정에 의해 $P_n$은 유한군이고 $|P_n| = |G_1| \cdots |G_n|$이다. 직곱의 (3)에 의해 $P_n \times G_{n+1}$은 유한군이고 원소가 $|P_n| \cdot |G_{n+1}|$개이다. (3)의 동형사상과 [[group-isomorphism|군의 동형]]의 (1), (3)의 (iii)에 의해 $P_{n+1}$도 유한군이고, 가환환의 유한 곱의 (2)에 의해
$$\begin{aligned} |P_{n+1}| &= (|G_1| \cdots |G_n|) \cdot |G_{n+1}| \\ &= |G_1| \cdots |G_{n+1}| \end{aligned}$$
이다.

**(6)** (1)과 원소의 같음에 의해, 정수 $k$에서 $g^k = e$인 것은 정확히 모든 $i$에서 $g(i)^k = e_i$일 때이다. 이것을 (가)라 부른다. $g$의 위수가 유한하면 $g^N = e$인 자연수 $N$이 있고, (가)에 의해 모든 $g(i)$의 위수가 유한하다. 거꾸로 모든 $g(i)$의 위수가 유한하다고 하자. $S = \{\operatorname{ord}(g(i)) : 1 \le i \le n\}$은 $\{1, \dots, n\}$의 각 $i$에 $\operatorname{ord}(g(i))$를 대응시키는 함수의 상이므로 [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 유한집합이고, $n \ge 1$이므로 공집합이 아니며, $\mathbb{N}$의 부분집합이다. $L = \operatorname{lcm} S$라 하자. 정수 $k$에서 (가)와 [[order-of-an-element|원소의 위수]]의 (2)에 의해 $g^k = e$인 것은 정확히 모든 $i$에서 $\operatorname{ord}(g(i)) \mid k$, 곧 $S$의 모든 원소가 $k$를 나눌 때이고, [[least-common-multiple|최소공배수]]의 (2)에 의해 그것은 정확히 $L \mid k$일 때이다. $L \mid L$이므로 $g^L = e$이고, $g^m = e$인 자연수 $m$에서는 $L \mid m$이므로 [[prime-number|소수]]의 진술에 의해 $L \le m$이다. 원소의 위수의 정의의 마지막 문장에 의해 $\operatorname{ord}(g) = L$이다.

**(7)** $\Phi(g)$를 진술의 원소라 하면, $\varphi_i(g(i)) \in G'_i$이므로 $\Phi(g) \in \prod_{i=1}^{n} G'_i$이다. 각 $i$에서 $\Phi(gh)(i) = \varphi_i(g(i)h(i)) = \varphi_i(g(i))\varphi_i(h(i))$이므로 $\Phi$는 준동형이다. 군의 동형의 (1)에 의해 각 $\varphi_i$의 역함수 $\varphi_i^{-1}$이 동형사상이므로, 같은 식으로 성분 $i$가 $\varphi_i^{-1}(k(i))$인 원소를 값으로 하는 함수 $\Psi$를 정하면 자리마다 $\Psi(\Phi(g)) = g$, $\Phi(\Psi(k)) = k$이다. 따라서 $\Phi$는 전단사이고 동형사상이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\mathbb{Z}_2 \times \mathbb{Z}_3 \times \mathbb{Z}_4$의 원소의 위수]
$G_1 = \mathbb{Z}_2$, $G_2 = \mathbb{Z}_3$, $G_3 = \mathbb{Z}_4$(모두 덧셈)인 길이 $3$인 열의 직곱을 $\mathbb{Z}_2 \times \mathbb{Z}_3 \times \mathbb{Z}_4$로 씁니다. (5)에 의해 원소는 $2 \cdot 3 \cdot 4 = 24$개입니다. 원소 $([1], [1], [2])$의 성분의 위수는 [[order-of-an-element|원소의 위수]]의 (7)과 계산 $2 \cdot [2] = [4] = [0]$에 의해 $2$, $3$, $2$이므로, (6)에 의해 위수는 $\operatorname{lcm}\{2, 3, 2\} = \operatorname{lcm}\{2, 3\} = 6$입니다([[least-common-multiple|최소공배수]]의 (5), $\gcd(2, 3) = 1$). 집합 $\{2, 3, 2\}$는 $\{2, 3\}$과 같은 집합이라 같은 위수가 두 번 나와도 상관없습니다. $([1], [1], [1])$의 위수는 $\operatorname{lcm}\{2, 3, 4\} = \operatorname{lcm}(\operatorname{lcm}(2, 3), 4) = \operatorname{lcm}(6, 4) = 12$입니다(최소공배수의 (4)의 (iv)와 (5), $\gcd(6, 4) = 2$).
:::

:::example[빈 직곱]
$n = 0$이면 군의 열은 빈 함수이고, (1)에 의해 직곱은 원소가 하나인 군입니다. (3)을 $n = 0$에 쓰면 $\prod_{i=1}^{1} G_i \cong \{e\} \times G_1$이고, [[external-direct-product|두 군의 직곱]]의 (6)의 맞바꾸기와 (4)의 (iii)에 의해 $\{e\} \times G_1 \cong G_1$이어서, (2)의 $\prod_{i=1}^{1} G_i \cong G_1$과 맞습니다. (5)의 공식도 빈 곱 $1$과 맞습니다. 빈 직곱을 두면 "자명군은 길이 $0$인 순환군의 열의 직곱"처럼 경우를 나누지 않고 말할 수 있습니다.
:::

:::counterexample[$n = 0$에서 (6)을 쓰면]
(6)은 $n \ge 1$을 가정합니다. $n = 0$이면 직곱의 유일한 원소 $e$의 위수는 [[order-of-an-element|원소의 위수]]의 (1)에 의해 $1$이지만, 성분의 위수의 집합은 공집합이고 [[least-common-multiple|최소공배수]]는 공집합에 정의하지 않았습니다. 그래서 이 경우를 진술에서 뺐습니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$에서 항등원이 아닌 원소의 위수는?]
모두 $2$입니다. 각 성분의 위수는 $1$이거나 $2$이고, 항등원이 아니면 어느 성분은 $[1]$이라 위수가 $2$입니다. (6)에 의해 위수는 $\{1, 2\}$ 또는 $\{2\}$의 최소공배수, 곧 [[least-common-multiple|최소공배수]]의 (4)의 (i), (ii)에 의해 $2$입니다. (5)에 의해 원소는 $8$개입니다.
:::

:::check[$\mathbb{Z}_2 \times \mathbb{Z}_3 \times \mathbb{Z}_5$는 순환군인가?]
그렇습니다. 원소 $([1], [1], [1])$의 위수는 (6)과 [[least-common-multiple|최소공배수]]의 (4)의 (iv), (5)에 의해 $\operatorname{lcm}(\operatorname{lcm}(2, 3), 5) = \operatorname{lcm}(6, 5) = 30$이고, (5)에 의해 원소가 $30$개이므로 [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (4)에 의해 이 원소가 생성원입니다.
:::
