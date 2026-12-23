---
title: 수의 분할과 합성열
title_en: Integer partition
aliases: [수의 분할, 정수의 분할, 분할의 항, 분할의 길이, 분할의 크기, 합성열, 빈 분할, 분할의 개수, integer partition, partition of an integer, weak composition, parts of a partition]
kind: definition
field: combinatorics
msc: ["05A17"]
level: undergrad
summary: 0 이상인 정수의 열로서 합이 n 인 것을 n 의 합성열이라 하고, 그 가운데 항이 모두 양수이고 커지지 않는 순서로 놓인 것을 n 의 분할이라 한다. 분할이 항의 값의 함수와 같은 항의 개수로 정해진다는 것, 합성열을 크기순으로 놓은 분할이 하나라는 것, n 이 7 이하일 때 분할의 개수를 증명한다.
requires: [function, partition, injective-surjective-bijective, inverse-function, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, disjoint-union-count, mathematical-induction, prime-number, well-ordering-principle, even-and-odd, natural-numbers-are-infinite, number-groups, finite-product-in-a-group, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, number-of-functions]
sources:
  - ref: grinberg-symmetric-group-algebra
    loc: "5.1.1. Definitions and examples, Definition 5.1.1 (pp.252–253), p.254 의 예, p.257 의 표; 5.1.3. Some notations regarding partitions, Definition 5.1.8 (p.261); 3.9.2. Symmetric groups (p.92); 6.7.1. Partitions, Example 6.7.4 (a) (p.716)"
    checked: original
    note: "출처는 양의 정수의 유한 열을 composition, 그 가운데 항이 커지지 않는 것을 partition 이라 하고, 크기 |a| 와 길이 ℓ(a), n 의 분할을 이 항목과 같이 정한다(pp.252–253). i 가 길이보다 크면 i번째 항을 0 으로 읽는 약속도 출처의 것이다(p.253). 빈 분할을 ∅ 로 쓰는 것도 출처의 것이다(p.253). 같은 항을 지수로 줄여 쓰는 표기는 Definition 5.1.8 의 것이다. 출처의 composition 은 0 을 항으로 허락하지 않는다. 이 항목의 합성열은 0 을 허락한다. 3.9.2 소절은 (5, 1, 2) 와 (5, 2, 0) 이 분할이 아니라고 적는다(p.92). 반례 '$(3, 0, 2)$와 $(3, 2, 0)$은 $5$의 합성열이지만 분할이 아니다'와 같은 발상이다. (6)의 작은 경우 가운데 4 의 분할은 p.257 의 표에, 5 의 분할 일곱 개는 Example 6.7.4 (a)에도 늘어놓여 있다."
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "2.1. Definition of Λ, Definition 2.1.3 과 그 다음 문단 (p.41); 2.2. Other Bases, Definition 2.2.1 (pp.43–44); 4.3. Bialgebra and double cosets, Definition 4.3.1 (pp.117–118)"
    checked: original
    note: "출처는 분할을 끝이 모두 0 인 무한한 열 (λ₁, λ₂, …) 로 정의한다(p.41). (2)는 유한 열로 정한 분할과 그런 무한한 열이 같은 자료라는 진술이다. 0 을 허락하는 유한 열은 출처 Definition 4.3.1(p.117)의 'almost-composition' 과 같다. (5)의 정렬은 출처 p.41 이 'Every weak composition α lies in the S(∞)-orbit of a unique partition' 이라고 증명 없이 적는 것의 유한 열 꼴이다. (4)의 개수 (m₁, …, mₙ) 로 분할을 적는 것은 출처 Definition 2.2.1(p.43)의 'multiplicative notation' 이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "3.3 Partitions of Integers, Definition 3.3.1, Example 3.3.2 (p.59), Example 3.3.3 (p.60), p.61 의 점화식과 표, p.62 의 켤레에 관한 문단; Exercises 3.3, 연습문제 5, 6 (p.62)"
    checked: original
    note: "출처는 분할을 합이 n 인 양의 정수의 'multiset' 으로 정의하고 그 개수를 p_n 으로 쓴다. 분할이 1 의 개수, 2 의 개수, …로 정해진다는 말(p.59)이 (4)이다. p₀ = 1 이고, n = 5 의 분할 7개의 목록(Example 3.3.2)과 p.61 의 표에 적힌 1, 2, 3, 5, 7, 11, 15 가 (6)의 값과 같다. 출처는 항의 개수가 k 인 분할의 개수 p_k(n) 의 점화식 p_k(n) = p_k(n − k) + p_{k−1}(n − 1) 로 표를 만들고, (6)은 첫 항이 k 이하인 분할을 센다. 가장 큰 항이 k 인 분할의 개수도 p_k(n) 이라는 말(p.62)과 표의 p₄(7) = 3 을 함께 읽으면 확인 질문 '$7$의 분할 가운데 첫 항이 $4$인 것은 몇 개인가?'의 답이 된다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.12 Representations of Sn, Definition 4.35 (p.58)"
    checked: original
    note: "출처는 n 의 분할을 n = λ₁ + λ₂ + … + λ_p, λ_i 는 양의 정수, λ_i ≥ λ_{i+1} 인 표현으로 정의한다. 이 항목의 정의와 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
정수의 유한한 **열**과 그 항, 길이, 빈 열은 [[finite-product-in-a-group|군의 유한 곱]]의 것이다. 합 $\sum_{i=m}^{k}$와 빈 합은 덧셈군 $(\mathbb{Z}, +)$([[number-groups|수로 이루어진 군]]의 (1))에서의 [[finite-sums-in-a-ring|환의 유한 합]]이다. $\{1, \dots, n\}$과 유한집합은 [[finite-set]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. $\mathbb{N}$은 양의 정수의 집합이다([[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]). 아래에서 $n$은 $0$ 이상인 정수이다.

**합성열.** 항이 모두 $0$ 이상인 정수의 열 $\alpha = (\alpha_1, \dots, \alpha_r)$($r \ge 0$)이 **$n$의 합성열**(weak composition of $n$)인 것은 정확히 $\sum_{i=1}^{r} \alpha_i = n$일 때이다. 항으로 $0$을 허락하고, $r$를 $\alpha$의 **길이**라 한다. 끝에 있는 $0$도 길이에 센다. $i > r$인 자연수 $i$에서는 $\alpha_i = 0$으로 읽는다.

**수의 분할.** 항이 모두 양의 정수이고 $\lambda_1 \ge \lambda_2 \ge \cdots \ge \lambda_\ell$인 $n$의 합성열 $\lambda = (\lambda_1, \dots, \lambda_\ell)$을 **$n$의 분할**(partition of $n$)이라 한다. $\lambda_i$를 분할의 $i$번째 **항**(part), $\ell(\lambda) = \ell$을 분할의 **길이**(length), $|\lambda| = n$을 분할의 **크기**(size)라 한다. $|\lambda|$는 원소의 개수가 아니라 항의 합이다. 어떤 $n$의 분할인 열을 **수의 분할**이라 하고, 혼동이 없으면 분할이라고만 한다. 집합을 조각으로 나눈 [[partition|분할]]과는 다른 말이다. 합성열의 약속에 따라 $i > \ell(\lambda)$이면 $\lambda_i = 0$으로 읽는다. 길이가 $0$인 분할, 곧 빈 열을 **빈 분할**이라 하고 $\emptyset$으로 쓴다.

구체적인 분할은 괄호 안에 항을 적고, 이어지는 같은 항은 지수로 줄여 쓴다. 예를 들어 $(3, 2^2, 1) = (3, 2, 2, 1)$이고 $(1^n)$은 항 $n$개가 모두 $1$인 분할이다. 이 지수는 거듭제곱이 아니다.

다음이 성립한다. 아래에서 $\lambda$, $\mu$는 수의 분할이다.

1. (합의 비교) $a_1, \dots, a_r$와 $b_1, \dots, b_r$가 정수의 열이고 모든 $i$에서 $a_i \le b_i$이면 $\sum_{i=1}^{r} a_i \le \sum_{i=1}^{r} b_i$이다. 모든 $a_i$가 $0$ 이상이면 $0 \le k \le r$인 정수 $k$에서 $\sum_{i=1}^{k} a_i \le \sum_{i=1}^{r} a_i$이고, $1 \le j \le r$이면 $a_j \le \sum_{i=1}^{r} a_i$이다.
2. (항의 값의 함수) $i \le i'$인 모든 자연수에서 $\lambda_i \ge \lambda_{i'}$이고, $\lambda_i \ge 1$인 것은 정확히 $i \le \ell(\lambda)$일 때이다. $L \ge \ell(\lambda)$인 모든 정수 $L$에서 $\sum_{i=1}^{L} \lambda_i = |\lambda|$이다. 거꾸로 자연수 $i$마다 $0$ 이상인 정수 $a_i$가 정해져 있고, 모든 $i$에서 $a_i \ge a_{i+1}$이며, $0$ 이상인 어떤 정수 $L$이 있어 $i > L$이면 $a_i = 0$이라 하자. 그러면 모든 자연수 $i$에서 $\lambda_i = a_i$인 분할 $\lambda$가 정확히 하나 있고, $|\lambda| = \sum_{i=1}^{L} a_i$이다. 특히 모든 자연수 $i$에서 $\lambda_i = \mu_i$이면 $\lambda = \mu$이다.
3. (크기의 제한) $0$의 분할은 $\emptyset$ 하나이다. $\lambda$가 $n$의 분할이고 $n \ge 1$이면 $\ell(\lambda) \ge 1$이고 $\lambda_1 \ge 1$이다. $\lambda$가 $n$의 분할이면 모든 자연수 $i$에서 $i \lambda_i \le n$이다. 따라서 $\ell(\lambda) \le n$이고 $\lambda_i \le n$이다. $n$의 분할 전체의 집합은 공집합이 아닌 유한집합이다.
4. (같은 항의 개수) 자연수 $k$에 대하여 $m_k(\lambda) = |\{i \in \mathbb{N} : \lambda_i = k\}|$, 곧 값이 $k$인 항의 개수라 하자. $\lambda$가 $n$의 분할이면 다음이 성립한다.
   - (i) $k > n$이면 $m_k(\lambda) = 0$이고, $\sum_{k=1}^{n} m_k(\lambda) = \ell(\lambda)$, $\sum_{k=1}^{n} k\, m_k(\lambda) = n$이다.
   - (ii) $\lambda$에 열 $(m_1(\lambda), \dots, m_n(\lambda))$를 대응시키는 함수는, $n$의 분할 전체에서 $\sum_{k=1}^{n} k\, m_k = n$이고 항이 $0$ 이상인 정수의 열 $(m_1, \dots, m_n)$ 전체로 가는 [[injective-surjective-bijective|전단사]]이다.
5. (합성열의 정렬) $\alpha = (\alpha_1, \dots, \alpha_r)$가 $n$의 합성열이면, 모든 자연수 $k$에서 $m_k(\alpha^+) = |\{i \in \{1, \dots, r\} : \alpha_i = k\}|$인 $n$의 분할 $\alpha^+$가 정확히 하나 있다. $\ell(\alpha^+) = |\{i \in \{1, \dots, r\} : \alpha_i \ge 1\}| \le r$이고, $1 \le i \le r$인 모든 $i$에서 $\alpha_i = \alpha^+_{\theta(i)}$인 전단사 $\theta : \{1, \dots, r\} \to \{1, \dots, r\}$가 있다. $\alpha^+$를 $\alpha$를 **크기순으로 놓은 분할**이라 한다.
6. (분할의 개수) $n, k \ge 0$인 정수에 대하여 $\lambda_1 \le k$인 $n$의 분할 $\lambda$ 전체의 집합을 $P_{n,k}$라 하자(이 (6)에서 쓰는 이름이다). $1 \le k \le n$이면 $|P_{n,k}| = |P_{n,k-1}| + |P_{n-k,k}|$이다. $n = 0, 1, \dots, 7$일 때 $n$의 분할은 차례로 $1, 1, 2, 3, 5, 7, 11, 15$개이다. $1 \le n \le 5$일 때 $n$의 분할 전체는 다음과 같다.
   - $n = 1$: $(1)$
   - $n = 2$: $(2)$, $(1^2)$
   - $n = 3$: $(3)$, $(2, 1)$, $(1^3)$
   - $n = 4$: $(4)$, $(3, 1)$, $(2^2)$, $(2, 1^2)$, $(1^4)$
   - $n = 5$: $(5)$, $(4, 1)$, $(3, 2)$, $(3, 1^2)$, $(2^2, 1)$, $(2, 1^3)$, $(1^5)$

증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1), [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z8)을 쓰고, 정수끼리의 합과 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Finite sequences of integers, their terms, their length and the empty sequence are as in the entry on finite products in a group. The sums $\sum_{i=m}^{k}$ and the empty sum are finite sums in a ring taken in the additive group $(\mathbb{Z}, +)$. The set $\{1, \dots, n\}$ and finite sets are as in the entry on finite sets, and $|A|$ is the number of elements. $\mathbb{N}$ is the set of positive integers. Below, $n$ is an integer $\ge 0$.

**Weak compositions.** A sequence $\alpha = (\alpha_1, \dots, \alpha_r)$ ($r \ge 0$) of integers $\ge 0$ is a **weak composition of $n$** exactly when $\sum_{i=1}^{r} \alpha_i = n$. The term $0$ is allowed, and $r$ is called the **length** of $\alpha$; zeros at the end count toward the length. For natural numbers $i > r$ we read $\alpha_i = 0$.

**Partitions.** A weak composition $\lambda = (\lambda_1, \dots, \lambda_\ell)$ of $n$ all of whose terms are positive and with $\lambda_1 \ge \lambda_2 \ge \cdots \ge \lambda_\ell$ is called a **partition of $n$**. We call $\lambda_i$ the $i$th **part**, $\ell(\lambda) = \ell$ the **length** and $|\lambda| = n$ the **size** of the partition. Here $|\lambda|$ is the sum of the parts, not a number of elements. A sequence that is a partition of some $n$ is called an **integer partition**, or just a partition when no confusion is possible. This is a different notion from a partition of a set into blocks. By the convention for weak compositions, $\lambda_i = 0$ for $i > \ell(\lambda)$. The partition of length $0$, that is, the empty sequence, is called the **empty partition** and is written $\emptyset$.

A concrete partition is written by listing its parts in parentheses, and a run of equal parts is abbreviated by an exponent. For example $(3, 2^2, 1) = (3, 2, 2, 1)$, and $(1^n)$ is the partition with $n$ parts all equal to $1$. This exponent is not a power.

The following hold, where $\lambda$, $\mu$ are integer partitions.

1. (Comparing sums) If $a_1, \dots, a_r$ and $b_1, \dots, b_r$ are sequences of integers with $a_i \le b_i$ for all $i$, then $\sum_{i=1}^{r} a_i \le \sum_{i=1}^{r} b_i$. If all $a_i$ are $\ge 0$, then $\sum_{i=1}^{k} a_i \le \sum_{i=1}^{r} a_i$ for every integer $k$ with $0 \le k \le r$, and $a_j \le \sum_{i=1}^{r} a_i$ for $1 \le j \le r$.
2. (The function of parts) We have $\lambda_i \ge \lambda_{i'}$ for all natural numbers $i \le i'$, and $\lambda_i \ge 1$ exactly when $i \le \ell(\lambda)$. For every integer $L \ge \ell(\lambda)$, $\sum_{i=1}^{L} \lambda_i = |\lambda|$. Conversely, suppose an integer $a_i \ge 0$ is given for each natural number $i$, that $a_i \ge a_{i+1}$ for all $i$, and that there is an integer $L \ge 0$ with $a_i = 0$ for $i > L$. Then there is exactly one partition $\lambda$ with $\lambda_i = a_i$ for all natural numbers $i$, and $|\lambda| = \sum_{i=1}^{L} a_i$. In particular, if $\lambda_i = \mu_i$ for all natural numbers $i$, then $\lambda = \mu$.
3. (Bounds) The only partition of $0$ is $\emptyset$. If $\lambda$ is a partition of $n$ and $n \ge 1$, then $\ell(\lambda) \ge 1$ and $\lambda_1 \ge 1$. If $\lambda$ is a partition of $n$, then $i \lambda_i \le n$ for every natural number $i$; hence $\ell(\lambda) \le n$ and $\lambda_i \le n$. The set of all partitions of $n$ is a nonempty finite set.
4. (Numbers of equal parts) For a natural number $k$ let $m_k(\lambda) = |\{i \in \mathbb{N} : \lambda_i = k\}|$ be the number of parts equal to $k$. If $\lambda$ is a partition of $n$, the following hold.
   - (i) If $k > n$ then $m_k(\lambda) = 0$; and $\sum_{k=1}^{n} m_k(\lambda) = \ell(\lambda)$, $\sum_{k=1}^{n} k\, m_k(\lambda) = n$.
   - (ii) The function sending $\lambda$ to the sequence $(m_1(\lambda), \dots, m_n(\lambda))$ is a bijection from the set of partitions of $n$ to the set of sequences $(m_1, \dots, m_n)$ of integers $\ge 0$ with $\sum_{k=1}^{n} k\, m_k = n$.
5. (Sorting a weak composition) If $\alpha = (\alpha_1, \dots, \alpha_r)$ is a weak composition of $n$, there is exactly one partition $\alpha^+$ of $n$ such that $m_k(\alpha^+) = |\{i \in \{1, \dots, r\} : \alpha_i = k\}|$ for every natural number $k$. We have $\ell(\alpha^+) = |\{i \in \{1, \dots, r\} : \alpha_i \ge 1\}| \le r$, and there is a bijection $\theta : \{1, \dots, r\} \to \{1, \dots, r\}$ with $\alpha_i = \alpha^+_{\theta(i)}$ for all $1 \le i \le r$. We call $\alpha^+$ the partition obtained by **sorting** $\alpha$.
6. (Number of partitions) For integers $n, k \ge 0$ let $P_{n,k}$ be the set of partitions $\lambda$ of $n$ with $\lambda_1 \le k$ (a name used in this (6)). If $1 \le k \le n$, then $|P_{n,k}| = |P_{n,k-1}| + |P_{n-k,k}|$. For $n = 0, 1, \dots, 7$ the numbers of partitions of $n$ are $1, 1, 2, 3, 5, 7, 11, 15$ in this order. For $1 \le n \le 5$ all partitions of $n$ are as follows.
   - $n = 1$: $(1)$
   - $n = 2$: $(2)$, $(1^2)$
   - $n = 3$: $(3)$, $(2, 1)$, $(1^3)$
   - $n = 4$: $(4)$, $(3, 1)$, $(2^2)$, $(2, 1^2)$, $(1^4)$
   - $n = 5$: $(5)$, $(4, 1)$, $(3, 2)$, $(3, 1^2)$, $(2^2, 1)$, $(2, 1^3)$, $(1^5)$

In the proof we use, about computations and inequalities for integers, (Z1) of the entry on prime numbers and the rules of computation and (Z5)–(Z8) accepted in the statement of the well-ordering principle; that sums and products of integers are integers is a fact accepted in the entry on even and odd numbers.
:::

## 직관

사과 $4$개를 접시에 나누어 담는데 접시는 서로 구별하지 않는다고 합시다. $3$개와 $1$개로 담는 것과 $1$개와 $3$개로 담는 것은 같은 방법입니다. 그래서 큰 것부터 적기로 약속하면 방법마다 적는 꼴이 하나가 되고, 그것이 $4$의 분할 $(3, 1)$입니다. 접시에 번호가 붙어 있고 빈 접시도 있다면 $(1, 0, 3)$처럼 순서와 $0$이 뜻을 갖습니다. 이것이 합성열입니다. (5)는 접시의 번호를 잊고 빈 접시를 치우는 일입니다. 이 비유에 맞지 않는 것은 $n = 0$입니다. 사과가 없으면 나눌 것도 없지만, 접시를 하나도 쓰지 않은 상태를 방법 하나로 세어 $0$의 분할을 $\emptyset$ 하나로 둡니다.

분할은 유한한 열이지만 $\ell(\lambda)$보다 큰 자리의 항을 $0$으로 읽기로 했습니다. 그러면 길이가 다른 두 분할의 항을 자리마다 견줄 수 있습니다. (2)는 이렇게 읽은 값들이 분할을 완전히 정한다는 것이고, 분할을 새로 만들 때 "커지지 않고 언젠가부터 $0$인 값들"만 주면 된다는 것입니다.

(4)는 분할을 적는 다른 방법입니다. $(3, 2, 2, 1)$을 "$1$이 한 개, $2$가 두 개, $3$이 한 개"로 적어도 잃는 것이 없습니다. 치환의 순환형이 바로 이 꼴의 자료, 곧 "원소가 $k$개인 궤도가 몇 개인가"이므로, (4)가 치환과 분할을 잇는 다리가 됩니다.

## 증명

:::idea
항이 커지지 않으므로 "값이 $k$ 이상인 항"은 앞에서부터 이어진 자리들에 있다. 그 개수 $c_k$를 알면 $\lambda_i$는 $i \le c_k$인 $k$의 개수로 되찾을 수 있다. (4)와 (5)는 이 되찾기이다. (6)은 첫 항이 $k$인 것과 $k$보다 작은 것으로 나누어 센다.
:::

:::hint
$\lambda = (4, 2, 2, 1)$에서 값이 $1$ 이상, $2$ 이상, $3$ 이상, $4$ 이상인 항의 개수를 차례로 적고, 그 네 수만 보고 $\lambda_2$를 되찾아 보라.
:::

:::hint
(3)의 $i \lambda_i \le n$은 처음 $i$개의 항이 모두 $\lambda_i$ 이상이라는 데서 나온다.
:::

:::proof
**쓰는 사실.** 유한집합 위의 합 $\sum_{x \in X}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]을 $A = \mathbb{Z}$에서 쓴 것이다. 그 항목의 (2)의 (i)에 의해 $\{1, \dots, r\}$ 위의 합은 $\sum_{i=1}^{r}$과 같고, (4)의 (iii)에 의해 $\sum_{x \in X} 1 = |X|$이며, (8)에 의해 합을 서로소인 조각으로 나누어 할 수 있다.

**(1)의 증명.** $r$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $r = 0$이면 두 합이 모두 $0$이다. 길이 $r$에서 성립하면, 환의 유한 합의 (2)와 (Z6), (Z7)에 의해 $\sum_{i=1}^{r+1} a_i = \sum_{i=1}^{r} a_i + a_{r+1} \le \sum_{i=1}^{r} b_i + b_{r+1} = \sum_{i=1}^{r+1} b_i$이다. 이제 모든 $a_i \ge 0$이라 하자. $i \le k$이면 $a'_i = a_i$, $i > k$이면 $a'_i = 0$으로 두면 $a'_i \le a_i$이고, 환의 유한 합의 (4), (6)의 (iv)에 의해 $\sum_{i=1}^{r} a'_i = \sum_{i=1}^{k} a_i$이므로 앞의 부등식에서 나온다. $a''_j = a_j$이고 나머지가 $0$인 열을 쓰면 환의 유한 합의 (6)의 (v)에 의해 $a_j = \sum_{i=1}^{r} a''_i \le \sum_{i=1}^{r} a_i$이다.

**(2)의 증명.** $i \le i' \le \ell(\lambda)$이면 정의에 의해 $\lambda_i \ge \lambda_{i'} \ge 1$이고, $i' > \ell(\lambda)$이면 $\lambda_{i'} = 0 \le \lambda_i$이다. $i > \ell(\lambda)$이면 $\lambda_i = 0$이므로 앞의 두 문장이 성립한다. $L \ge \ell(\lambda)$이면 $\ell(\lambda)$보다 뒤의 항은 모두 $0$이므로 $\sum_{i=1}^{L} \lambda_i = \sum_{i=1}^{\ell(\lambda)} \lambda_i = |\lambda|$이다.

거꾸로 $a_i$와 $L$이 진술과 같다고 하자. $a_i \ge a_{i+1}$이 모든 $i$에서 성립하므로 귀납법으로 $i \le i'$이면 $a_i \ge a_{i'}$이다. $B = \{i \in \mathbb{N} : a_i \ge 1\}$이라 하자. $B = \emptyset$이면 $\ell = 0$으로 두고, 아니면 $B$의 원소는 $L$ 이하이므로 정렬 원리의 4에 의해 있는 최대 원소를 $\ell$이라 한다. $1 \le i \le \ell$이면 $a_i \ge a_\ell \ge 1$이므로 $B = \{1, \dots, \ell\}$이고 $\ell \le L$이다. 따라서 $\lambda = (a_1, \dots, a_\ell)$은 분할이고, $i > \ell$이면 $a_i = 0 = \lambda_i$이다. 크기의 등식은 앞에서 보인 것이다. 모든 $i$에서 $\mu_i = a_i$인 분할 $\mu$는 $\{i : \mu_i \ge 1\} = B$이므로 길이가 $\ell$이고, 항이 모두 같으므로 $\mu = \lambda$이다.

**(3)의 증명.** $\lambda$가 $n$의 분할이고 $\ell = \ell(\lambda) \ge 1$이면 (1)에 의해 $n \ge \lambda_1 \ge 1$이다. 따라서 $n = 0$이면 $\ell = 0$이고 $\lambda = \emptyset$이다. 빈 합이 $0$이므로 $\emptyset$은 $0$의 분할이다. $n \ge 1$이면 빈 열의 합은 $n$이 아니므로 $\ell \ge 1$이다. $i$가 자연수이면 $1 \le j \le i$에서 $\lambda_i \le \lambda_j$이므로 환의 유한 합의 (6)의 (iv)와 (1)에 의해 $i \lambda_i \le \sum_{j=1}^{i} \lambda_j$이고, (1)과 (2)에 의해 오른쪽은 $n$ 이하이다. $1 \le i$이고 $\lambda_i \ge 0$이므로 $\lambda_i \le i\lambda_i \le n$이다. $\ell \ge 1$이면 $\ell \le \ell \lambda_\ell \le n$이고, $\ell = 0$이면 분명하다.

$n$의 분할 $\lambda$에 열 $(\lambda_1, \dots, \lambda_n)$을 대응시키는 함수는 $\{0, 1, \dots, n\}$의 원소의 길이 $n$인 열 전체의 집합 $W$로 간다. $i > n \ge \ell(\lambda)$이면 $\lambda_i = 0$이므로 (2)에 의해 이 함수는 단사이다. $W$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 유한집합이고, 그 부분집합인 상도 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 유한집합이다. 분할 전체의 집합은 이 상과 전단사로 대응하므로 유한집합의 (F3), (F4)에 의해 유한집합이다. $(1^n)$이 $n$의 분할이므로($n = 0$이면 $\emptyset$이다) 공집합이 아니다.

**(4)의 증명.** (i) (3)에 의해 $\lambda_i \le n$이므로 $k > n$이면 $m_k(\lambda) = 0$이다. $1 \le i \le \ell(\lambda)$이면 $1 \le \lambda_i \le n$이다. $\{1, \dots, \ell(\lambda)\}$를 $\lambda_i$의 값으로 나누면 값이 $k$인 조각은 원소를 $m_k(\lambda)$개 갖는다. 그 위에서 $1$을 더하고 또 $\lambda_i$를 더하면 $\ell(\lambda) = \sum_{k=1}^{n} m_k(\lambda)$이고 $n = \sum_{i=1}^{\ell(\lambda)} \lambda_i = \sum_{k=1}^{n} k\, m_k(\lambda)$이다.

(ii) (i)에 의해 함수의 값은 진술의 집합에 속한다.

*단사.* $1 \le k \le n$이면 $c_k = \sum_{j=k}^{n} m_j(\lambda)$는 $\lambda_i \ge k$인 자연수 $i$의 개수이다. $\lambda_i$는 커지지 않으므로 그런 $i$의 집합은 어떤 원소와 함께 그보다 작은 자연수를 모두 포함하고, (2)에서와 같이 $\{1, \dots, c_k\}$이다. 곧 $\lambda_i \ge k$인 것은 정확히 $i \le c_k$일 때이다. 따라서 $\lambda_i = |\{k \in \{1, \dots, n\} : k \le \lambda_i\}| = |\{k \in \{1, \dots, n\} : i \le c_k\}|$이다. 오른쪽은 $m_1(\lambda), \dots, m_n(\lambda)$로 정해지므로 (2)에 의해 $\lambda$도 이 수들로 정해진다.

*전사.* $(m_1, \dots, m_n)$이 $\sum_{k=1}^{n} k\, m_k = n$이고 항이 $0$ 이상인 열이라 하자. $1 \le k \le n + 1$에서 $c_k = \sum_{j=k}^{n} m_j$로 두면 $c_{n+1} = 0$이고 $c_k = m_k + c_{k+1} \ge c_{k+1}$이다. 자연수 $i$마다 $a_i = |\{k \in \{1, \dots, n\} : i \le c_k\}|$로 둔다. $i \le c_{k'}$이고 $k \le k'$이면 $i \le c_k$이므로, 이 집합은 $\{1, \dots, a_i\}$이다. 곧 $1 \le k \le n$에서 $a_i \ge k$인 것은 정확히 $i \le c_k$일 때이다. $i$가 커지면 집합이 줄어들므로 $a_i \ge a_{i+1}$이고, $i > c_1$이면 $a_i = 0$이다($n = 0$이면 모든 $a_i = 0$이고 $L = 0$으로 둔다). (2)에 의해 $\lambda_i = a_i$인 분할 $\lambda$가 있다. $1 \le k \le n$이면 $\lambda_i = k$인 것은 정확히 $c_{k+1} < i \le c_k$일 때이다($k = n$이면 $a_i \le n$이고 $c_{n+1} = 0$이다). 그런 $i$는 $c_k - c_{k+1} = m_k$개이므로 $m_k(\lambda) = m_k$이다. 모든 항이 $n$ 이하이므로 (i)의 셈을 그대로 하면 $|\lambda| = \sum_{k=1}^{n} k\, m_k = n$이다.

**(5)의 증명.** $k \ge 0$인 정수 $k$에 대하여 $I_k = \{i \in \{1, \dots, r\} : \alpha_i = k\}$, $m_k = |I_k|$라 하자. (1)에 의해 $\alpha_i \le n$이므로 $k > n$이면 $m_k = 0$이고, (4)의 (i)과 같은 셈으로 $\sum_{k=1}^{n} k\, m_k = \sum_{i=1}^{r} \alpha_i = n$이다. (4)의 (ii)에 의해 $1 \le k \le n$에서 $m_k(\alpha^+) = m_k$인 $n$의 분할 $\alpha^+$가 정확히 하나 있고, $k > n$이면 양쪽이 모두 $0$이다. (4)의 (i)에 의해 $\ell(\alpha^+) = \sum_{k=1}^{n} m_k = |\{i : \alpha_i \ge 1\}| \le r$이다.

$0 \le k \le n + 1$에서 $c_k = |\{i \in \{1, \dots, r\} : \alpha_i \ge k\}|$로 두면 $c_0 = r$, $c_{n+1} = 0$이고 $c_k = m_k + c_{k+1}$이다. $k \ge 1$이면 (4)의 증명에서와 같이 $1 \le j \le r$인 $j$에 대하여 $\alpha^+_j \ge k$인 것은 정확히 $j \le c_k$일 때이고, $k = 0$이면 두 조건이 모두 늘 성립한다. 따라서 $0 \le k \le n$에서 $\{j \in \{1, \dots, r\} : \alpha^+_j = k\} = \{j : c_{k+1} < j \le c_k\}$이다. $i \in I_k$에 대하여
$$
\theta(i) = c_{k+1} + |\{i' \in I_k : i' \le i\}|
$$
로 정한다. $i, i' \in I_k$이고 $i < i'$이면 $\theta(i) < \theta(i')$이므로 $\theta$는 $I_k$ 위에서 단사이고, 그 값은 $c_{k+1} + 1$ 이상 $c_{k+1} + m_k = c_k$ 이하이다. 이 범위의 정수는 $m_k$개이므로 [[image-of-finite-set|유한집합의 상]]의 (2)와 유한집합의 부분집합의 2에 의해 $\theta$는 $I_k$에서 $\{j : c_{k+1} < j \le c_k\}$로의 전단사이다. $k = 0, \dots, n$에 대한 이 범위들은 $\{1, \dots, r\}$를 서로소인 조각으로 나누고 $I_k$들도 그러하므로 $\theta : \{1, \dots, r\} \to \{1, \dots, r\}$는 전단사이다. $i \in I_k$이면 $\alpha^+_{\theta(i)} = k = \alpha_i$이다.

**(6)의 증명.** $1 \le k \le n$이라 하자. $P_{n,k}$는 $\lambda_1 \le k - 1$인 것의 집합 $P_{n,k-1}$과 $\lambda_1 = k$인 것의 집합 $Q$로 나뉜다. $\lambda \in Q$에 $(\lambda_2, \dots, \lambda_{\ell(\lambda)})$를 대응시키면 이것은 $n - k$의 분할이고 첫 항이 $k$ 이하이다. 거꾸로 $\mu \in P_{n-k,k}$의 맨 앞에 $k$를 붙인 열은 $Q$의 원소이고, 두 대응은 서로 역이다. 따라서 $|Q| = |P_{n-k,k}|$이고 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 등식이 성립한다.

$k \ge 0$이면 $|P_{0,k}| = 1$이고, $n \ge 1$이면 (3)에 의해 $|P_{n,0}| = 0$이다. (3)에 의해 $k \ge n$이면 $P_{n,k} = P_{n,n}$이고 이것은 $n$의 분할 전체이다. 앞의 등식으로 $|P_{n,k}|$를 $n$이 작은 것부터 차례로 채우면 $1 \le k \le 7$에서 다음과 같다.
$$
\begin{array}{c|ccccccc}
n \backslash k & 1 & 2 & 3 & 4 & 5 & 6 & 7 \\ \hline
0 & 1 & 1 & 1 & 1 & 1 & 1 & 1 \\
1 & 1 & 1 & 1 & 1 & 1 & 1 & 1 \\
2 & 1 & 2 & 2 & 2 & 2 & 2 & 2 \\
3 & 1 & 2 & 3 & 3 & 3 & 3 & 3 \\
4 & 1 & 3 & 4 & 5 & 5 & 5 & 5 \\
5 & 1 & 3 & 5 & 6 & 7 & 7 & 7 \\
6 & 1 & 4 & 7 & 9 & 10 & 11 & 11 \\
7 & 1 & 4 & 8 & 11 & 13 & 14 & 15
\end{array}
$$
예를 들어 $|P_{7,3}| = |P_{7,2}| + |P_{4,3}| = 4 + 4 = 8$이다. $n \ge 1$인 줄의 $k = n$인 자리와 $n = 0$인 줄의 값이 $n$의 분할의 개수 $1, 1, 2, 3, 5, 7, 11, 15$이다. $1 \le n \le 5$의 목록에 적은 것은 서로 다른 $n$의 분할이고 그 개수가 차례로 $1, 2, 3, 5, 7$이므로 그것이 전부이다. $\square$
:::

## 예시와 반례

:::example[합성열 $(2, 0, 3, 2, 0)$을 크기순으로 놓기]
$\alpha = (2, 0, 3, 2, 0)$은 길이가 $5$인 $7$의 합성열입니다. 값이 $2$인 항이 두 개, $3$인 항이 한 개이므로 $m_2 = 2$, $m_3 = 1$이고 나머지 $m_k$는 $0$입니다. 따라서 $\alpha^+ = (3, 2, 2)$이고 길이는 $3$입니다. (5)의 증명에서 정한 $\theta$는 $c_4 = 0$, $c_3 = 1$, $c_2 = c_1 = 3$, $c_0 = 5$를 써서
$$
\begin{gathered}
\theta(3) = 1, \quad \theta(1) = 2, \quad \theta(4) = 3, \\
\theta(2) = 4, \quad \theta(5) = 5
\end{gathered}
$$
입니다. $\alpha^+_4 = \alpha^+_5 = 0$으로 읽으므로 $\alpha_2 = \alpha^+_4$와 $\alpha_5 = \alpha^+_5$도 맞습니다.
:::

:::example[$6$의 분할을 같은 항의 개수로 적기]
$6$의 분할 $(3, 1^3)$은 $(m_1, \dots, m_6) = (3, 0, 1, 0, 0, 0)$이고, $1 \cdot 3 + 3 \cdot 1 = 6$입니다. 거꾸로 $(2, 2, 0, 0, 0, 0)$은 $1 \cdot 2 + 2 \cdot 2 = 6$이므로 $6$의 분할 하나를 정하고, 그것은 $(2^2, 1^2)$입니다.
:::

:::counterexample[$(3, 0, 2)$와 $(3, 2, 0)$은 $5$의 합성열이지만 분할이 아니다]
$(3, 0, 2)$는 항이 다시 커지므로 분할이 아닙니다. $(3, 2, 0)$은 커지지 않지만 $0$이 항으로 들어 있어 역시 분할이 아닙니다. 두 합성열을 크기순으로 놓은 분할은 모두 $(3, 2)$입니다. $0$을 허락하면 $(3, 2)$, $(3, 2, 0)$, $(3, 2, 0, 0)$이 서로 다른 열이 되어 분할의 개수를 셀 수 없게 됩니다. 그래서 분할의 항은 양의 정수로 한정합니다.
:::

## 확인 질문

:::check[$\lambda = (5, 5, 2)$일 때 $\ell(\lambda)$, $|\lambda|$, $\lambda_4$, $m_5(\lambda)$는 무엇인가?]
$\ell(\lambda) = 3$, $|\lambda| = 5 + 5 + 2 = 12$입니다. $4 > \ell(\lambda)$이므로 $\lambda_4 = 0$으로 읽습니다. 값이 $5$인 항이 두 개이므로 $m_5(\lambda) = 2$입니다. (3)의 부등식 $i\lambda_i \le n$은 $i = 2$에서 $10 \le 12$입니다.
:::

:::check[$7$의 분할 가운데 첫 항이 $4$인 것은 몇 개인가?]
첫 항 $4$를 떼면 첫 항이 $4$ 이하인 $3$의 분할이 됩니다. $3$의 분할은 모두 첫 항이 $3$ 이하이므로 $3$개입니다. 실제로 $(4, 3)$, $(4, 2, 1)$, $(4, 1^3)$입니다. 표에서는 $|P_{7,4}| - |P_{7,3}| = 11 - 8 = 3$입니다.
:::
