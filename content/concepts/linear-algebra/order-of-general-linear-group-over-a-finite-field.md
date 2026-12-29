---
title: 유한체 위의 일반선형군의 원소의 개수
title_en: The Order of the General Linear Group over a Finite Field
aliases: [GL_n(F_q) 의 위수, order of GL_n(q)]
kind: proposition
field: linear-algebra
msc: ["20G40", "15B33", "05A05"]
level: undergrad
summary: 원소가 q 개인 체 위의 가역인 n × n 행렬의 개수는 qⁿ − 1, qⁿ − q, …, qⁿ − qⁿ⁻¹ 의 곱이다. 첫 열부터 차례로 앞의 열들이 생성하는 부분공간을 피해 고르는 방법의 수를 센 것이다. 행렬식이 1 인 것의 개수에 q − 1 을 곱하면 이 수가 되고, 원소가 pⁿ 개인 기본 아벨 p-군의 자기동형의 개수도 q = p 일 때의 이 수이다.
requires: [field, finite-set, invertible-matrix-over-a-domain, vector-space-over-a-field, finite-product, prime-power-divisors, span-and-independence-over-a-field, normal-subgroup, determinant-over-a-field, prime-number, elementary-abelian-group, number-of-elements-of-finite-vector-space, disjoint-union-count, basis-over-a-field, dimension-over-a-field, partition, order-of-symmetric-group, invertible-matrix-over-a-field, matrix-over-a-ring, integral-domain, elementary-matrix-over-a-ring, first-isomorphism-theorem, quotient-group, integer-cancellation, automorphism-group-of-a-group]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "4.24절 Representations of GL₂(F_q), 4.24.1 Conjugacy classes in GL₂(F_q) (p.68)"
    checked: original
    note: "출처(p.68)는 표수가 2 가 아닌 유한체에서 |GL₂(F_q)| = (q² − 1)(q² − q) 라 하고, 첫 열은 0 이 아니어야 하고 둘째 열은 첫 열의 배수가 아니어야 한다는 것을 까닭으로 든 뒤 q(q + 1)(q − 1)² 으로 인수분해한다. 이 항목의 (2)의 n = 2 인 경우이고, (1)의 증명은 같은 셈을 열이 n 개인 경우로 되풀이한 것이다. 이 항목은 표수를 제한하지 않는다."
  - ref: judson-abstract-algebra
    loc: "11.1절 Group Homomorphisms, Example 11.2 (p.133), Example 11.6 (p.135)"
    checked: original
    note: "출처의 두 예는 행렬식이 GL₂(ℝ)에서 ℝ* 로의 준동형이고 그 핵이 SL₂(ℝ)라는 것이다. 이 항목의 (3)은 같은 준동형을 유한체 위의 n × n 행렬에서 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F$가 [[field|체]]이고 [[finite-set|유한집합]]이며 $q = |F|$라 하자. $n$은 자연수이다. $GL_n(F)$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 군, 곧 $F$ 위의 $n \times n$ 가역행렬 전체의 군이고, $F^n$은 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 것이다. 정수의 열의 곱은 [[finite-product|유한 곱]], $0$ 이상인 정수 $k$에 대한 거듭제곱 $q^k$($q^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다.

$1 \le k \le n$인 정수 $k$에 대하여, $i$번째 항이 $q^n - q^{i-1}$인 길이 $k$인 정수의 열의 곱을
$$\begin{aligned} \ell_k = {}&(q^n - 1)(q^n - q) \\ &\cdots (q^n - q^{k-1}) \end{aligned}$$
로 쓴다. $\ell_1 = q^n - 1$이다. 다음이 성립한다.

1. (일차독립인 열의 개수) $1 \le k \le n$이면 $F^n$의 원소의 길이 $k$인 [[span-and-independence-over-a-field|일차독립]]인 열은 정확히 $\ell_k$개이다.
2. (가역행렬의 개수) $GL_n(F)$는 유한군이고
   $$\begin{aligned} |GL_n(F)| = {}&(q^n - 1)(q^n - q) \\ &\cdots (q^n - q^{n-1}) \end{aligned}$$
   이다. 특히 $|GL_1(F)| = q - 1$이고 $|GL_2(F)| = (q^2 - 1)(q^2 - q)$이다.
3. (행렬식이 $1$인 행렬의 개수) $S = \{A \in GL_n(F) : \det A = 1\}$은 $GL_n(F)$의 [[normal-subgroup|정규부분군]]이고
   $$|GL_n(F)| = (q - 1) \cdot |S|$$
   이다. 여기서 $\det$는 [[determinant-over-a-field|체 위의 행렬식]]이다.
4. (기본 아벨군의 자기동형의 개수) $p$가 [[prime-number|소수]]이고 $G$가 원소가 $p^n$개인 [[elementary-abelian-group|기본 아벨 p-군]]이면
   $$\begin{aligned} |\operatorname{Aut}(G)| = {}&(p^n - 1)(p^n - p) \\ &\cdots (p^n - p^{n-1}) \end{aligned}$$
   이다. $|G| = 4$이면 $6$, $|G| = 9$이면 $48$, $|G| = 8$이면 $168$이다.
:::

:::english
Let $F$ be a field that is a finite set, and put $q = |F|$. Let $n$ be a positive integer. $GL_n(F)$ is the group of the entry on invertible matrices over an integral domain, that is, the group of all invertible $n \times n$ matrices over $F$, and $F^n$ is that of item (3) of the entry on vector spaces over a field. The product of a sequence of integers is that of finite products, and the power $q^k$ for an integer $k \ge 0$ (with $q^0 = 1$) is that of the entry on powers of a prime and their divisors.

For an integer $k$ with $1 \le k \le n$, write
$$\begin{aligned} \ell_k = {}&(q^n - 1)(q^n - q) \\ &\cdots (q^n - q^{k-1}) \end{aligned}$$
for the product of the sequence of integers of length $k$ whose $i$th term is $q^n - q^{i-1}$. Thus $\ell_1 = q^n - 1$. The following hold.

1. (Number of linearly independent sequences) If $1 \le k \le n$, there are exactly $\ell_k$ linearly independent sequences of length $k$ of elements of $F^n$.
2. (Number of invertible matrices) $GL_n(F)$ is a finite group and
   $$\begin{aligned} |GL_n(F)| = {}&(q^n - 1)(q^n - q) \\ &\cdots (q^n - q^{n-1}). \end{aligned}$$
   In particular $|GL_1(F)| = q - 1$ and $|GL_2(F)| = (q^2 - 1)(q^2 - q)$.
3. (Number of matrices of determinant $1$) $S = \{A \in GL_n(F) : \det A = 1\}$ is a normal subgroup of $GL_n(F)$ and
   $$|GL_n(F)| = (q - 1) \cdot |S|.$$
   Here $\det$ is the determinant over a field.
4. (Number of automorphisms of an elementary abelian group) If $p$ is a prime and $G$ is an elementary abelian $p$-group with $p^n$ elements, then
   $$\begin{aligned} |\operatorname{Aut}(G)| = {}&(p^n - 1)(p^n - p) \\ &\cdots (p^n - p^{n-1}). \end{aligned}$$
   This is $6$ if $|G| = 4$, $48$ if $|G| = 9$, and $168$ if $|G| = 8$.
:::

## 직관

가역행렬을 만드는 일은 일차독립인 열 $n$개를 차례로 적는 일입니다. 첫 열은 영벡터만 피하면 되므로 $q^n - 1$가지입니다. 둘째 열은 첫 열의 배수 $q$개를 피하면 되므로 $q^n - q$가지이고, 셋째 열은 앞의 두 열이 생성하는 부분공간의 원소 $q^2$개를 피하면 됩니다. 앞의 열을 어떻게 적었든 피해야 할 벡터의 개수가 같다는 것이 이 셈을 되게 합니다. 일차독립인 $k$개의 벡터가 생성하는 부분공간은 언제나 원소가 $q^k$개이기 때문입니다.

행렬식의 값은 $0$이 아닌 $q - 1$개의 원소에 고르게 퍼집니다. 그래서 행렬식이 $1$인 행렬은 가역행렬 전체의 "$q - 1$분의 $1$"이고, 나눗셈 기호 없이 쓰면 (3)입니다.

"정수 분할과 q-급수" 강의의 "유한체 위 벡터공간의 부분공간의 개수"의 (1)과 (3)도 (1), (2)와 같은 수를 세고, 거기서는 그 수를 부분공간의 개수를 세는 데 씁니다.

## 증명

:::idea
일차독립인 길이 $k + 1$인 열을 처음 $k$개가 무엇인지에 따라 조각으로 나눈다. 모든 조각의 원소의 개수가 $q^n - q^k$로 같다.
:::

:::hint
길이 $k$인 일차독립인 열 $u$에 $x$를 덧붙인 열이 일차독립인 것은 정확히 $x \notin \operatorname{span}_F(u_1, \dots, u_k)$일 때이다. 이 생성의 원소는 몇 개인가?
:::

:::hint
(3)은 준동형 $\det : GL_n(F) \to F^{\times}$에 제1 동형 정리를 쓴다. 이 준동형은 전사인가?
:::

:::proof
**(1)** $F^n$의 원소의 길이 $k$인 일차독립인 열 전체의 집합을 $\mathcal{L}_k$라 하고, $k$에 대한 귀납으로 $|\mathcal{L}_k| = \ell_k$를 보인다. [[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (2)에 의해 $|F^n| = q^n$이다.

$k = 1$: 길이 $1$인 열 $v_1$이 일차독립인 것은 정확히 $v_1 \ne 0$일 때이므로([[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (3)의 (iii)) [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $|\mathcal{L}_1| = q^n - 1 = \ell_1$이다.

$1 \le k < n$이고 $|\mathcal{L}_k| = \ell_k$라 하자. $u \in \mathcal{L}_k$마다, $\mathcal{L}_{k+1}$의 원소 가운데 처음 $k$개가 $u$인 것 전체의 집합을 $B_u$라 하자. 체 위의 생성과 일차독립의 (4)의 (i)에 의해 $B_u$의 원소는 정확히 $x \notin W_u = \operatorname{span}_F(u_1, \dots, u_k)$인 $x \in F^n$을 $u$에 덧붙인 열이다. $u$는 $W_u$의 [[basis-over-a-field|기저]]이므로(같은 항목의 (5)) $\dim_F W_u = k$이고, 유한체 위 벡터공간의 원소 개수의 (3)에 의해 $|W_u| = q^k$이다. 따라서 $B_u$의 원소는 $|F^n - W_u| = q^n - q^k$개이다. 또 [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $\dim_F F^n = n \ne k$이므로 $W_u \ne F^n$이고 $B_u \ne \emptyset$이다.

일차독립인 열의 처음 $k$개는 일차독립이므로(체 위의 생성과 일차독립의 (3)의 (v)) $\mathcal{L}_{k+1}$의 모든 원소는 정확히 하나의 $B_u$에 속한다. 따라서 $\mathcal{B} = \{B_u : u \in \mathcal{L}_k\}$는 $\mathcal{L}_{k+1}$의 [[partition|분할]]이고, $u \ne u'$이면 $B_u \ne B_{u'}$이므로 $|\mathcal{B}| = |\mathcal{L}_k| = \ell_k$이다. [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (7)에 의해 $\mathcal{L}_{k+1}$은 유한집합이고
$$|\mathcal{L}_{k+1}| = \ell_k \cdot (q^n - q^k) = \ell_{k+1}$$
이다. 둘째 등호는 [[finite-product|유한 곱]]의 정의이다.

**(2)** $A \in GL_n(F)$에 $A$의 열 $\mathbf{a}_1, \dots, \mathbf{a}_n$을 대응시킨다. [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 (7)과 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)의 (가), (바)에 의해 $n \times n$ 행렬이 가역인 것은 정확히 그 열이 일차독립일 때이고, [[matrix-over-a-ring|환 위의 행렬]]의 (3)에 의해 $F^n$의 원소의 길이 $n$인 열마다 그것을 열로 갖는 행렬이 정확히 하나 있다. 따라서 이 대응은 $GL_n(F)$에서 $\mathcal{L}_n$으로의 전단사이고 (1)에 의해 $|GL_n(F)| = \ell_n$이다.

**(3)** 체는 [[integral-domain|정역]]이므로([[field|가역원과 체]]의 (3)) 정역 위의 가역행렬과 GLₙ의 (4), (6)에 의해, $A$에서의 값이 $\det A$인 함수 $\det : GL_n(F) \to F^{\times}$는 군 준동형이고 그 핵은 $S$이다. 따라서 $S$는 정규부분군이다([[normal-subgroup|정규부분군]]의 (4)). $u \in F^{\times}$이면 [[elementary-matrix-over-a-ring|환 위의 기본행렬]] $U_1(u)$는 가역이고(정역 위의 가역행렬과 GLₙ의 (2)) $\det U_1(u) = u$이므로(환 위의 기본행렬의 (7)) 이 준동형은 전사이다. [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 $GL_n(F)/S \cong F^{\times}$이다. $F$는 체이므로 $F^{\times} = F - \{0\}$은 원소가 $q - 1$개이고, [[quotient-group|몫군]]의 (5)에 의해 $|GL_n(F)| = (q - 1) \cdot |S|$이다.

**(4)** [[elementary-abelian-group|기본 아벨군]]의 (4)에 의해 $\operatorname{Aut}(G) \cong GL_n(\mathbb{Z}_p)$이고 $|\mathbb{Z}_p| = p$이므로 (2)에서 나온다. 끝의 세 수는
$$\begin{aligned} (4 - 1)(4 - 2) &= 6, \\ (9 - 1)(9 - 3) &= 48, \\ (8 - 1)(8 - 2)(8 - 4) &= 168 \end{aligned}$$
이다.
:::

## 예시와 반례

:::example[$GL_2(\mathbb{Z}_2)$의 여섯 원소]
$\mathbb{Z}_2^2$의 영벡터가 아닌 벡터는 $(1, 0)$, $(0, 1)$, $(1, 1)$의 셋이고($0$, $1$은 $[0]$, $[1]$을 줄인 것입니다), 그 가운데 서로 다른 둘은 언제나 일차독립입니다. 첫 열을 고르는 방법이 $3$가지, 둘째 열을 고르는 방법이 $2$가지라서 $6$개입니다. $q - 1 = 1$이므로 (3)에 의해 이 여섯 행렬의 행렬식은 모두 $1$입니다.
:::

:::example[행렬식이 $1$인 $2 \times 2$ 행렬의 개수]
$q = 3$이면 $|GL_2(F)| = 8 \cdot 6 = 48 = 2 \cdot 24$이므로 행렬식이 $1$인 것은 $24$개입니다. 일반적으로
$$\begin{aligned} &(q^2 - 1)(q^2 - q) \\ &\quad = (q - 1) \cdot q(q^2 - 1) \end{aligned}$$
이므로 (3)과 [[integer-cancellation|소거 법칙]]에 의해 $n = 2$일 때 $|S| = q(q^2 - 1)$입니다. $q = 2, 3, 4, 5, 7$에서 차례로 $6$, $24$, $60$, $120$, $336$입니다.
:::

:::counterexample[$\mathbb{Z}_2$ 위에서 열이 $0$이 아니라는 것만으로 세기]
$q = 2$, $n = 2$에서 $2 \times 2$ 행렬은 모두 $2^4 = 16$개인데 가역인 것은 $6$개입니다. "$0$이 아닌 열 $n$개"를 고르는 것으로 세면 $3 \cdot 3 = 9$가 되어 틀립니다. 두 열이 같은 행렬 셋이 더 들어갔기 때문입니다.
:::

## 확인 질문

:::check[$|GL_n(F)|$를 나누는 $q$의 거듭제곱을 (2)에서 읽어 낼 수 있는가? $n = 3$에서 해 보라.]
$(q^3 - 1)(q^3 - q)(q^3 - q^2) = (q^3 - 1) \cdot q(q^2 - 1) \cdot q^2(q - 1)$이므로 $q^3$이 나눕니다. 나머지 인수 $q^3 - 1$, $q^2 - 1$, $q - 1$은 $q$를 나누는 소수로 나누어떨어지지 않으므로, $q$가 소수 $p$이면 $p^3$이 $|GL_3(F)|$를 나누는 가장 큰 $p$의 거듭제곱입니다. $q = 2$이면 $168 = 8 \cdot 21$입니다.
:::

:::check[원소가 $8$개인 기본 아벨군의 자기동형의 개수는 $7!$을 나누는가?]
나눕니다. $7! = 5040 = 168 \cdot 30$입니다. [[automorphism-group-of-a-group|군의 자기동형군]]의 (7)에 의해 원소가 둘 이상인 유한군 $G$에서는 언제나 $|\operatorname{Aut}(G)|$가 $(|G| - 1)!$을 나눕니다.
:::
