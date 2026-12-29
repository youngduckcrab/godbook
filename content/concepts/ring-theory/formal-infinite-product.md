---
title: 형식적 무한곱
title_en: Infinite Products of Formal Power Series
aliases: [형식적 멱급수의 무한곱, 곱할 수 있는 족, 형식적 무한곱의 전개, formal infinite product, multipliable family, infinite product of formal power series]
kind: theorem
field: ring-theory
msc: ["13F25", "05A15", "05A17"]
level: undergrad
summary: "인수에서 1 을 뺀 족이 합산 가능하면 형식적 멱급수를 무한히 많이 곱할 수 있음을 보인다. 이 곱은 부분곱의 계수별 극한이고, 순서를 바꾸거나 묶어 곱해도 같으며, 유한 곱처럼 전개된다. 해석학의 무한곱과는 정의가 다르다."
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, disjoint-union-count, mathematical-induction, number-of-functions, ring, ring-examples, field, ring-homomorphism, finite-products-in-a-commutative-ring, sum-over-a-finite-set-in-an-abelian-group, product-over-a-finite-set-in-a-commutative-ring, product-of-finite-sums, formal-power-series, invertible-formal-power-series, coefficientwise-limit, summable-family-of-power-series, geometric-series, infinite-product]
proof: full
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "3.11 Infinite products, 3.11.1–3.11.3, pp. 136–145, Definition 3.11.1, p. 140, Definition 3.11.5, Proposition 3.11.7, pp. 143–144, Lemma 3.11.8, Lemma 3.11.9, Theorem 3.11.10, Remark 3.11.12, pp. 146–147, Proposition 3.11.17–Proposition 3.11.24, pp. 149–152, Proposition 3.11.29, Proposition 3.11.30, pp. 156–159, Proposition 3.11.33, pp. 161–163; 3.13 Limits of FPSs, Theorem 3.13.15, p. 188; Exercise A.2.11.4–Exercise A.2.11.6, pp. 536–537"
    checked: original
    note: "출처는 'multipliable' 한 족을 계수마다 그것을 정하는 유한 부분집합이 있다는 조건으로 정의하고(Definition 3.11.5), (f_i)가 합산 가능하면 (1 + f_i)가 multipliable 하다는 것을 Theorem 3.11.10 으로 보인다. 이 항목은 그 충분조건을 '곱할 수 있다'의 정의로 삼는다. 출처의 정의가 더 넓다. 예컨대 정수의 상수급수 0, 1, 2, 3, … 은 출처의 뜻으로는 multipliable 하고 곱이 0 이지만(150쪽 Remark 3.11.20), 이 항목의 뜻으로는 곱할 수 없다. 인수가 모두 가역이면 두 조건이 같다는 것은 출처의 Exercise A.2.11.4 이다. 이 항목의 정의에서는 부분족이 늘 곱할 수 있으므로 (3)의 (ii)에 가역 조건이 없다(출처 Proposition 3.11.21 에는 있다). 이 항목의 뜻으로 곱할 수 있으면 두 정의가 정하는 곱은 같다. n차까지 통하는 집합이 출처 Definition 3.11.1 의 조건을 만족하기 때문이다. 곱의 존재와 유일성의 증명은 Lemma 3.11.8, 3.11.9 의 길이고, (1)의 유한 곱과의 일치는 Proposition 3.11.7, 인수에 0 이 있으면 곱이 0 이라는 것은 Remark 3.11.12, (2)는 Theorem 3.13.15, (3)은 Proposition 3.11.22, (4)는 Proposition 3.11.17, 3.11.23, 3.11.24, (5)는 3.11.18, (6)은 3.11.19, (7)의 (i)은 3.11.30, (ii)는 식 (112)(진술은 138쪽, 증명은 157–158쪽)에 해당한다. 예시 '2의 거듭제곱을 지수로 하는 곱'은 출처 3.11.1 소절의 예와 같다. 반례 '해석학의 무한곱과 어긋나는 두 경우'와 같은 물음을 3.11.3 소절이 1 + ix 들의 곱으로 다룬다. 예시 '낮은 차수의 계수를 손으로 구하기'의 곱은 163쪽이 식 (131)로 전개하는 곱이고, 첫 확인 질문처럼 짝수 번호와 홀수 번호의 인수로 나누는 일은 Proposition 3.11.33 의 증명이 162쪽에서 한다. 둘째 확인 질문의 전개는 137쪽이 인수 셋으로 적은 것과 같은 종류이다."
  - ref: mathlib4-integer-partitions
    loc: "Combinatorics/Enumerative/Partition/GenFun.lean, theorem hasProd_genFun, 175행"
    checked: original
    note: "이 라이브러리의 무한곱 HasProd 는 멱급수환에 준 위상에서의 수렴으로 정의한다. 이 항목은 위상을 쓰지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원 $1$을 갖는 가환환([[ring|환]]의 뜻)이라 하자. 형식적 멱급수환 $R[[{q}]]$, 계수 $\operatorname{coef}_n$, "계수가 $N$차까지 같다", 계수별 극한, 옮긴 멱급수 $f^{\varphi}$는 [[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 것이고, 족, 합산 가능과 합 $\sum_{i \in I}$는 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 것이다. 유한집합 $E$ 위의 곱 $\prod_{i \in E}$는 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 것이고 공집합 위의 곱은 $1$이다. $I$는 아무 집합이다.

**곱할 수 있는 족.** $R[[{q}]]$의 원소의 족 $(a_i)_{i \in I}$는 족 $(a_i - 1)_{i \in I}$가 합산 가능할 때, 그리고 그때에만 **곱할 수 있다**(multipliable)고 한다. 이때 $0$ 이상인 정수 $N$과 $I$의 유한 부분집합 $E$에 대하여, $i \in I - E$인 모든 $i$에서 $a_i$와 $1$의 계수가 $N$차까지 같으면 $E$가 **$N$차까지 통한다**고 한다. [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (2)의 (i)에 의해 모든 $N$에 대하여 $N$차까지 통하는 $E$가 있다.

**형식적 무한곱.** $(a_i)_{i \in I}$가 $R[[{q}]]$의 원소의 곱할 수 있는 족이면, 다음을 만족하는 $P \in R[[{q}]]$가 정확히 하나 있다. $0$ 이상인 모든 정수 $N$과 $N$차까지 통하는 모든 $E$에 대하여 $P$와 $\prod_{i \in E} a_i$의 계수가 $N$차까지 같다. 이 $P$를 $(a_i)_{i \in I}$의 **형식적 무한곱**(formal infinite product)이라 하고 $\prod_{i \in I} a_i$로 쓴다. 정수 $m$에 대하여 $I = \{i \in \mathbb{Z} : i \ge m\}$이면 $\prod_{i \ge m} a_i$로도 쓴다.

[[infinite-product|절대수렴하는 무한곱]]의 $\prod_{n=1}^{\infty}$은 복소수열의 부분곱의 극한이고, 이 항목의 곱은 계수로 정한 형식적 멱급수이다. 같은 낱말과 기호 $\prod$를 쓰지만 다른 정의이다.

다음이 성립한다. $(a_i)_{i \in I}$와 $(b_i)_{i \in I}$는 $R[[{q}]]$의 원소의 곱할 수 있는 족이다.

1. (유한 곱과의 일치, 인수가 $0$인 경우) $I$가 유한집합이면 $R[[{q}]]$의 원소의 모든 족 $(a_i)_{i \in I}$는 곱할 수 있고, 형식적 무한곱은 유한집합 위의 곱과 같다. 특히 $I = \emptyset$이면 $1$이다. $a_i = 0$인 $i \in I$가 있으면 $\prod_{i \in I} a_i = 0$이다.
2. (부분곱의 극한) $0$ 이상인 정수 $k$마다 $I$의 유한 부분집합 $E_k$가 정해져 있고, 모든 $k$에서 $E_k \subseteq E_{k+1}$이며, $I$의 모든 원소가 어떤 $E_k$에 속하면
   $$
   \lim_{k \to \infty} \prod_{i \in E_k} a_i = \prod_{i \in I} a_i
   $$
   이다. 특히 $\prod_{i \ge 1} a_i$는 $a_1 a_2 \cdots a_k$의 계수별 극한이다.
3. (첨자 바꾸기와 부분족)
   - (i) $\theta : I' \to I$가 [[injective-surjective-bijective|전단사]]이면 $(a_{\theta(j)})_{j \in I'}$는 곱할 수 있고 곱은 $\prod_{i \in I} a_i$이다.
   - (ii) $A \subseteq I$이면 $(a_i)_{i \in A}$는 곱할 수 있다. $i \in I - A$인 모든 $i$에서 $a_i = 1$이면 두 곱은 같다.
4. (묶기) $J$가 집합이고 $p : I \to J$가 함수라 하자. $j \in J$마다 $A_j = \{i \in I : p(i) = j\}$로 두면, 곱들의 족 $\bigl(\prod_{i \in A_j} a_i\bigr)_{j \in J}$는 곱할 수 있고
   $$
   \prod_{j \in J} \prod_{i \in A_j} a_i = \prod_{i \in I} a_i
   $$
   이다. 특히 $A \subseteq I$이면
   $$
   \prod_{i \in I} a_i = \Bigl( \prod_{i \in A} a_i \Bigr) \Bigl( \prod_{i \in I - A} a_i \Bigr)
   $$
   이고, $m \ge 1$인 정수이면 $\prod_{i \ge 1} a_i = a_1 \cdots a_m \prod_{i \ge m + 1} a_i$이다. 또 $I = A \times B$이고 $a_{(s, t)}$를 $a_{s,t}$로 쓰면
   $$
   \begin{aligned}
   \prod_{(s, t) \in A \times B} a_{s,t} &= \prod_{s \in A} \prod_{t \in B} a_{s,t} \\
   &= \prod_{t \in B} \prod_{s \in A} a_{s,t}
   \end{aligned}
   $$
   이고, 여기에 나오는 족은 모두 곱할 수 있다.
5. (항별 곱) $(a_i b_i)_{i \in I}$는 곱할 수 있고 곱은 $\bigl(\prod_{i \in I} a_i\bigr)\bigl(\prod_{i \in I} b_i\bigr)$이다. 따라서 $0$ 이상인 정수 $j$에 대하여 $\prod_{i \in I} a_i^{\,j} = \bigl(\prod_{i \in I} a_i\bigr)^j$이다.
6. (역원) 모든 $a_i$가 $R[[{q}]]$의 [[field|가역원]]이면 $\prod_{i \in I} a_i$도 가역원이고, $(a_i^{-1})_{i \in I}$는 곱할 수 있으며
   $$
   \prod_{i \in I} a_i^{-1} = \Bigl( \prod_{i \in I} a_i \Bigr)^{-1}
   $$
   이다. 특히 모든 $a_i$의 상수항이 $1$이면 그렇고, 이때 $\prod_{i \in I} a_i$의 상수항도 $1$이다.
7. (전개)
   - (i) $i \in I$와 자연수 $m$마다 $u_{i,m} \in R[[{q}]]$가 정해져 있고 족 $(u_{i,m})_{(i, m) \in I \times \mathbb{N}}$이 합산 가능하다고 하자. 함수 $\mu : I \to \mathbb{Z}_{\ge 0}$ 가운데 $\operatorname{supp}(\mu) = \{i \in I : \mu(i) \ne 0\}$이 유한집합인 것 전체의 집합을 $M$이라 하고, $\mu \in M$마다 $u_{\mu} = \prod_{i \in \operatorname{supp}(\mu)} u_{i, \mu(i)}$로 두자. 그러면 $\bigl(1 + \sum_{m \ge 1} u_{i,m}\bigr)_{i \in I}$는 곱할 수 있고, $(u_{\mu})_{\mu \in M}$은 합산 가능하며
     $$
     \prod_{i \in I} \Bigl( 1 + \sum_{m \ge 1} u_{i,m} \Bigr) = \sum_{\mu \in M} u_{\mu}
     $$
     이다.
   - (ii) $(u_i)_{i \in I}$가 $R[[{q}]]$의 원소의 합산 가능한 족이고 $\mathscr{F}$가 $I$의 유한 부분집합 전체의 집합이면, $\bigl(\prod_{i \in J} u_i\bigr)_{J \in \mathscr{F}}$는 합산 가능하고
     $$
     \prod_{i \in I} (1 + u_i) = \sum_{J \in \mathscr{F}} \prod_{i \in J} u_i
     $$
     이다. $J = \emptyset$인 항은 $1$이다.
8. (계수 옮기기) $S$가 단위원을 갖는 가환환이고 $\varphi : R \to S$가 $\varphi(1) = 1$인 [[ring-homomorphism|환 준동형]]이면 $(a_i^{\varphi})_{i \in I}$는 $S[[{q}]]$에서 곱할 수 있고 $\bigl(\prod_{i \in I} a_i\bigr)^{\varphi} = \prod_{i \in I} a_i^{\varphi}$이다.
:::

:::english
Let $R$ be a commutative ring with unity $1$ (in the sense of the entry on rings). The ring $R[[{q}]]$, the coefficients $\operatorname{coef}_n$, the phrase "the coefficients agree up to degree $N$", coefficientwise limits and transported series $f^{\varphi}$ are as in the entry on coefficientwise limits; families, summability and sums $\sum_{i \in I}$ are as in the entry on summable families of power series. The product $\prod_{i \in E}$ over a finite set $E$ is that of the entry on products over a finite set in a commutative ring, and the product over the empty set is $1$. $I$ is an arbitrary set.

**Multipliable families.** A family $(a_i)_{i \in I}$ of elements of $R[[{q}]]$ is called **multipliable** exactly when the family $(a_i - 1)_{i \in I}$ is summable. In that case, for an integer $N \ge 0$ and a finite subset $E$ of $I$, we say that $E$ **works up to degree $N$** if for all $i \in I - E$ the coefficients of $a_i$ and $1$ agree up to degree $N$. By (2)(i) of the entry on summable families, for every $N$ there is an $E$ that works up to degree $N$.

**Formal infinite products.** If $(a_i)_{i \in I}$ is a multipliable family of elements of $R[[{q}]]$, there is exactly one $P \in R[[{q}]]$ with the following property. For every integer $N \ge 0$ and every $E$ that works up to degree $N$, the coefficients of $P$ and $\prod_{i \in E} a_i$ agree up to degree $N$.
This $P$ is called the **formal infinite product** of $(a_i)_{i \in I}$ and written $\prod_{i \in I} a_i$. For an integer $m$ and $I = \{i \in \mathbb{Z} : i \ge m\}$ we also write $\prod_{i \ge m} a_i$.

The symbol $\prod_{n=1}^{\infty}$ of the entry on absolutely convergent infinite products is a limit of partial products of a sequence of complex numbers, whereas the product of this entry is a formal power series determined by its coefficients. The same word and the same symbol $\prod$ are used, but the definitions are different.

The following hold. $(a_i)_{i \in I}$ and $(b_i)_{i \in I}$ are multipliable families of elements of $R[[{q}]]$.

1. (Agreement with finite products, zero factors) If $I$ is finite, every family $(a_i)_{i \in I}$ of elements of $R[[{q}]]$ is multipliable and the formal infinite product equals the product over the finite set. In particular it is $1$ if $I = \emptyset$. If $a_i = 0$ for some $i \in I$, then $\prod_{i \in I} a_i = 0$.
2. (Limits of partial products) If for every integer $k \ge 0$ a finite subset $E_k$ of $I$ is given, $E_k \subseteq E_{k+1}$ for all $k$, and every element of $I$ lies in some $E_k$, then
   $$
   \lim_{k \to \infty} \prod_{i \in E_k} a_i = \prod_{i \in I} a_i.
   $$
   In particular $\prod_{i \ge 1} a_i$ is the coefficientwise limit of $a_1 a_2 \cdots a_k$.
3. (Reindexing and subfamilies)
   - (i) If $\theta : I' \to I$ is a bijection, then $(a_{\theta(j)})_{j \in I'}$ is multipliable with product $\prod_{i \in I} a_i$.
   - (ii) If $A \subseteq I$, then $(a_i)_{i \in A}$ is multipliable. If $a_i = 1$ for all $i \in I - A$, the two products are equal.
4. (Grouping) Let $J$ be a set and $p : I \to J$ a function. For $j \in J$ put $A_j = \{i \in I : p(i) = j\}$. Then the family $\bigl(\prod_{i \in A_j} a_i\bigr)_{j \in J}$ of products is multipliable and
   $$
   \prod_{j \in J} \prod_{i \in A_j} a_i = \prod_{i \in I} a_i.
   $$
   In particular, if $A \subseteq I$, then
   $$
   \prod_{i \in I} a_i = \Bigl( \prod_{i \in A} a_i \Bigr) \Bigl( \prod_{i \in I - A} a_i \Bigr),
   $$
   and $\prod_{i \ge 1} a_i = a_1 \cdots a_m \prod_{i \ge m + 1} a_i$ for every integer $m \ge 1$. Also, if $I = A \times B$ and $a_{(s, t)}$ is written $a_{s,t}$, then
   $$
   \begin{aligned}
   \prod_{(s, t) \in A \times B} a_{s,t} &= \prod_{s \in A} \prod_{t \in B} a_{s,t} \\
   &= \prod_{t \in B} \prod_{s \in A} a_{s,t},
   \end{aligned}
   $$
   and all families occurring here are multipliable.
5. (Termwise products) $(a_i b_i)_{i \in I}$ is multipliable with product $\bigl(\prod_{i \in I} a_i\bigr)\bigl(\prod_{i \in I} b_i\bigr)$. Hence $\prod_{i \in I} a_i^{\,j} = \bigl(\prod_{i \in I} a_i\bigr)^j$ for every integer $j \ge 0$.
6. (Inverses) If every $a_i$ is a unit of $R[[{q}]]$, then $\prod_{i \in I} a_i$ is a unit, $(a_i^{-1})_{i \in I}$ is multipliable, and
   $$
   \prod_{i \in I} a_i^{-1} = \Bigl( \prod_{i \in I} a_i \Bigr)^{-1}.
   $$
   In particular this holds if every $a_i$ has constant term $1$, and then $\prod_{i \in I} a_i$ also has constant term $1$.
7. (Expansion)
   - (i) Let $u_{i,m} \in R[[{q}]]$ be given for each $i \in I$ and each positive integer $m$, and suppose that the family $(u_{i,m})_{(i, m) \in I \times \mathbb{N}}$ is summable. Let $M$ be the set of all functions $\mu : I \to \mathbb{Z}_{\ge 0}$ for which $\operatorname{supp}(\mu) = \{i \in I : \mu(i) \ne 0\}$ is finite, and for $\mu \in M$ put $u_{\mu} = \prod_{i \in \operatorname{supp}(\mu)} u_{i, \mu(i)}$. Then $\bigl(1 + \sum_{m \ge 1} u_{i,m}\bigr)_{i \in I}$ is multipliable, $(u_{\mu})_{\mu \in M}$ is summable, and
     $$
     \prod_{i \in I} \Bigl( 1 + \sum_{m \ge 1} u_{i,m} \Bigr) = \sum_{\mu \in M} u_{\mu}.
     $$
   - (ii) If $(u_i)_{i \in I}$ is a summable family of elements of $R[[{q}]]$ and $\mathscr{F}$ is the set of all finite subsets of $I$, then $\bigl(\prod_{i \in J} u_i\bigr)_{J \in \mathscr{F}}$ is summable and
     $$
     \prod_{i \in I} (1 + u_i) = \sum_{J \in \mathscr{F}} \prod_{i \in J} u_i.
     $$
     The term with $J = \emptyset$ is $1$.
8. (Transporting coefficients) If $S$ is a commutative ring with unity and $\varphi : R \to S$ is a ring homomorphism with $\varphi(1) = 1$, then $(a_i^{\varphi})_{i \in I}$ is multipliable in $S[[{q}]]$ and $\bigl(\prod_{i \in I} a_i\bigr)^{\varphi} = \prod_{i \in I} a_i^{\varphi}$.
:::

## 직관

$(1 - q)(1 - q^2)(1 - q^3)\cdots$을 끝까지 곱한다는 것은 무슨 뜻일까요? $q^{100}$ 부근의 인수는 낮은 차수의 계수를 건드리지 못합니다. $5$차까지의 계수를 알고 싶으면 $(1 - q)(1 - q^2)(1 - q^3)(1 - q^4)(1 - q^5)$만 곱하면 되고, 나머지 인수를 몇 개를 더 곱하든 그 계수는 그대로입니다. 그래서 차수마다 필요한 만큼만 곱해 계수를 읽으면 형식적 멱급수 하나가 정해집니다.

인수에서 $1$을 뺀 것들이 합산 가능하다는 조건은 "낮은 차수에 영향을 주는 인수는 유한 개"라는 말입니다. 이 조건이 있으면 $N$차까지는 언제나 유한 곱의 계산이므로, 순서를 바꾸고 짝수 번호와 홀수 번호로 나누고 전개하는 계산이 모두 유한 곱에서처럼 됩니다.

(7)은 괄호를 모두 푸는 규칙입니다. 괄호마다 항을 하나씩 고르는데, 유한 개의 괄호에서만 $1$이 아닌 항을 고릅니다. 무한히 많은 괄호에서 $1$이 아닌 항을 고르는 경우는 나타나지 않습니다. $\mu$는 괄호 $i$에서 몇 번째 항을 골랐는지를 적은 표이고, $\mu(i) = 0$은 $1$을 골랐다는 뜻입니다.

해석학의 무한곱은 인수가 수이고 부분곱의 값이 가까워지는지를 묻습니다. 여기서는 계수가 멈추는지를 묻습니다. 그래서 계수가 아무리 빨리 커져도 형식적 무한곱은 정해질 수 있고, 거꾸로 값이 $1$로 가까워지는 상수들은 곱할 수 없을 수 있습니다.

## 증명

:::idea
$1$과 $N$차까지 같은 인수는 곱해도 $N$차까지의 계수를 바꾸지 않는다. 그래서 $N$차까지 통하는 $E$를 어떻게 잡아도 $E$ 위의 곱의 $N$차까지의 계수가 같고, 이것으로 $P$가 정해진다. 나머지 진술은 $N$을 고정하고 두 족에 함께 통하는 $E$를 잡아 유한 곱의 진술로 바꾼다.
:::

:::hint
(7)의 (i)에서는 $N$차까지에서 $0$이 아닌 $u_{i,m}$의 첨자 $(i, m)$이 유한 개라는 것에서, $N$차까지에서 $0$이 아닌 $u_{\mu}$의 $\mu$가 유한 개라는 것을 먼저 끌어낸다.
:::

:::proof
"멱급수환의 (n)"은 [[formal-power-series|형식적 멱급수환]]의 (n), "극한의 (n)"은 [[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 (n), "합산의 (n)"은 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (n), "유한 곱의 (n)"은 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (n)이다. 유한집합의 부분집합과 두 유한집합의 합집합은 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 1, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)).

**(가) $N$차까지 같은 것끼리의 곱.** $N \ge 0$이라 하자. $f$와 $f'$, $g$와 $g'$의 계수가 각각 $N$차까지 같으면 멱급수환의 (5)의 (iii)을 두 번 써서 $fg$, $f'g$, $f'g'$의 계수가 $N$차까지 같다. 유한집합 $E$의 원소의 개수에 대한 귀납법([[mathematical-induction|수학적 귀납법]], 유한 곱의 (6)의 (iii))으로, 모든 $i \in E$에서 $f_i$와 $f'_i$의 계수가 $N$차까지 같으면 $\prod_{i \in E} f_i$와 $\prod_{i \in E} f'_i$의 계수도 $N$차까지 같다.

**(나) 통하는 집합을 키우기.** $E$가 $N$차까지 통하고 $F$가 $E \subseteq F \subseteq I$인 유한집합이라 하자. 유한 곱의 (6)의 (ii)에 의해 $\prod_{i \in F} a_i = \bigl(\prod_{i \in E} a_i\bigr)\bigl(\prod_{i \in F - E} a_i\bigr)$이다. $i \in F - E$이면 $a_i$와 $1$의 계수가 $N$차까지 같으므로, (가)에 의해 $\prod_{i \in F} a_i$와 $\prod_{i \in E} a_i$의 계수가 $N$차까지 같다. $F$도 $N$차까지 통한다.

**$P$의 존재와 유일성.** $E$와 $E'$이 둘 다 $N$차까지 통하면 (나)를 $F = E \cup E'$에 두 번 써서 $E$ 위의 곱과 $E'$ 위의 곱의 계수가 $N$차까지 같다. 따라서 $n \ge 0$마다 $n$차까지 통하는 $E$에 대한 $\operatorname{coef}_n\bigl(\prod_{i \in E} a_i\bigr)$는 $E$에 상관없이 하나로 정해진다. 이것을 $n$차 계수로 갖는 형식적 멱급수를 $P$라 하자(멱급수환의 (5)의 (i)). $E$가 $N$차까지 통하면 $n \le N$인 모든 $n$에서 $n$차까지도 통하므로 $\operatorname{coef}_n(P) = \operatorname{coef}_n\bigl(\prod_{i \in E} a_i\bigr)$이다. 조건을 만족하는 $P$의 $n$차 계수는 $n$차까지 통하는 $E$로 정해지므로 $P$는 하나뿐이다.

**1의 증명.** $I$가 유한집합이면 합산의 (1)에 의해 모든 족이 곱할 수 있고, $E = I$는 모든 $N$차까지 통하므로 $P = \prod_{i \in I} a_i$(유한 곱)이다. $a_s = 0$이라 하고 $N$차까지 통하는 $E$를 잡자. (나)에 의해 $E \cup \{s\}$도 통하고, 그 위의 곱은 유한 곱의 (6)의 (iii)에 의해 $0$이다. 따라서 $P$의 계수는 모두 $0$이다.

**2의 증명.** $N \ge 0$이라 하고 $N$차까지 통하는 $E$를 잡자. 합산의 (6)의 증명에서와 같이 $E \subseteq E_K$인 $K$가 있고, $k \ge K$이면 $E \subseteq E_k$이다. (나)에 의해 $E_k$도 $N$차까지 통하므로 $\prod_{i \in E_k} a_i$와 $P$의 계수가 $N$차까지 같다. 극한의 (2)에 의해 주장이 성립한다. 둘째 문장은 $E_k = \{1, \dots, k\}$($E_0 = \emptyset$)로 두고 유한 곱의 (2)의 (i)을 쓴 것이다.

**3의 증명.** (i) 합산의 (3)의 (i)에 의해 $(a_{\theta(j)} - 1)_{j \in I'}$은 합산 가능하다. $E$가 $N$차까지 통하면 $E' = \{j \in I' : \theta(j) \in E\}$은 유한집합이고 $(a_{\theta(j)})$에 대하여 $N$차까지 통하며, 유한 곱의 (3)에 의해 두 집합 위의 곱이 같다. (ii) 합산의 (3)의 (ii)에 의해 $(a_i)_{i \in A}$는 곱할 수 있다. $E$가 $I$에서 $N$차까지 통하면 $E \cap A$는 $A$에서 $N$차까지 통한다. $I - A$에서 $a_i = 1$이면 유한 곱의 (6)의 (ii)와 (4)의 (ii)에 의해 $\prod_{i \in E} a_i = \prod_{i \in E \cap A} a_i$이므로 두 곱의 계수가 $N$차까지 같다.

**4의 증명.** $b_j = \prod_{i \in A_j} a_i$로 쓴다((3)의 (ii)에 의해 정해진다). $N \ge 0$이라 하고 $I$에서 $N$차까지 통하는 $E$를 잡자. $E \cap A_j$는 $A_j$에서 $N$차까지 통하므로 $b_j$와 $\prod_{i \in E \cap A_j} a_i$의 계수가 $N$차까지 같다. $p(E)$는 유한집합이고([[image-of-finite-set|유한집합의 상]]의 1), $j \notin p(E)$이면 $E \cap A_j = \emptyset$이므로 $b_j$와 $1$의 계수가 $N$차까지 같다. $N$은 임의이므로 합산의 (2)의 (i)에 의해 $(b_j)_{j \in J}$는 곱할 수 있고, $p(E)$는 이 족에 대하여 $N$차까지 통한다. 그래서 $\prod_{j \in J} b_j$와 $\prod_{j \in p(E)} b_j$의 계수가 $N$차까지 같고, (가)에 의해 이것은 $\prod_{j \in p(E)} \prod_{i \in E \cap A_j} a_i$의 계수와도 $N$차까지 같다. 유한 곱의 (7)에 의해
$$
\prod_{j \in p(E)} \prod_{i \in E \cap A_j} a_i = \prod_{i \in E} a_i
$$
이고, 오른쪽과 $\prod_{i \in I} a_i$의 계수가 $N$차까지 같다. $N$은 임의이므로 등식이 성립한다. $A \subseteq I$인 경우는 $J = \{0, 1\}$로 두고 $A$에서 $p = 0$, $I - A$에서 $p = 1$로 둔 것이다. $\prod_{i \ge 1}$의 앞을 떼는 것은 $A = \{1, \dots, m\}$인 경우이다. $I = A \times B$인 경우는 $p(s, t) = s$와 $p(s, t) = t$로 두고 (3)의 (i)로 조각의 첨자를 $B$나 $A$로 바꾼 것이다.

**5의 증명.** $a_i$에 대하여 $N$차까지 통하는 집합과 $b_i$에 대하여 $N$차까지 통하는 집합의 합집합을 $E$라 하자. (나)에 의해 $E$는 두 족 모두에 통한다. $i \notin E$이면 (가)에 의해 $a_i b_i$와 $1$의 계수가 $N$차까지 같다. 따라서 $(a_i b_i)$는 곱할 수 있고 $E$는 이 족에도 $N$차까지 통한다. 유한 곱의 (4)의 (i)과 (가)에 의해 등식의 양쪽의 계수가 $N$차까지 같다. 거듭제곱은 $j$에 대한 귀납법으로 보인다. $j = 0$이면 (3)의 (ii)를 $A = \emptyset$에 써서 양쪽이 $1$이다.

**6의 증명.** $a_i$와 $1$의 계수가 $N$차까지 같으면, [[invertible-formal-power-series|형식적 멱급수의 역원]]의 (2)에 의해 $a_i^{-1}$과 $1^{-1} = 1$의 계수도 $N$차까지 같다. 따라서 $(a_i^{-1})$은 곱할 수 있고, (5)에 의해 두 곱을 곱하면 모든 인수가 $1$인 곱, 곧 $1$이다. 상수항이 $1$이면 같은 항목의 (1)에 의해 $a_i$는 가역이다. 이때 $\emptyset$이 $0$차까지 통하므로 $\prod_{i \in I} a_i$의 상수항은 빈 곱의 상수항 $1$이다.

**7의 증명.** (i) $v_i = \sum_{m \ge 1} u_{i,m}$으로 쓴다. 합산의 (4)에 의해 이 합은 정해지고 $(v_i)_{i \in I}$는 합산 가능하므로 $(1 + v_i)_{i \in I}$는 곱할 수 있다. $N \ge 0$이라 하자. 합산의 (2)의 (i)에 의해 $I \times \mathbb{N}$의 유한 부분집합 $D$가 있어, $(i, m) \notin D$이면 $u_{i,m}$과 $0$의 계수가 $N$차까지 같다. $D$의 원소의 첫째 성분 전체의 집합을 $E$, 둘째 성분 전체의 집합에 $0$을 더한 것을 $T$라 하자. $E$와 $T$는 유한집합이다([[image-of-finite-set|유한집합의 상]]의 1).

$M_N = \{\mu \in M : \operatorname{supp}(\mu) \subseteq E, \ \mu(I) \subseteq T\}$로 두자. $\mu \in M_N$에 제한 $\mu|_E$를 대응시키는 함수 $M_N \to T^E$는 전단사이다. 거꾸로 $s \in T^E$를 $E$ 밖에서 $0$으로 넓힌 함수가 $M_N$의 하나뿐인 원상이기 때문이다. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $T^E$가 유한집합이므로 $M_N$도 유한집합이다. $\mu \in M - M_N$이면 $(i, \mu(i)) \notin D$인 $i \in \operatorname{supp}(\mu)$가 있다. 그렇지 않으면 $\operatorname{supp}(\mu) \subseteq E$이고 $\mu$의 값이 모두 $T$에 속하기 때문이다. 이 $i$에서 $u_{i, \mu(i)}$와 $0$의 계수가 $N$차까지 같으므로 (가)에 의해 $u_{\mu}$와 $0$의 계수도 $N$차까지 같다. $N$은 임의이므로 합산의 (2)의 (i)에 의해 $(u_{\mu})_{\mu \in M}$은 합산 가능하고, $\sum_{\mu \in M} u_{\mu}$와 $\sum_{\mu \in M_N} u_{\mu}$의 계수가 $N$차까지 같다.

모든 $i$에서 $u_{i,0} = 1$로 두자. $\mu \in M_N$이면 유한 곱의 (6)의 (ii)와 (4)의 (ii)에 의해 $u_{\mu} = \prod_{i \in E} u_{i, \mu(i)}$이다. 위의 전단사와 [[product-of-finite-sums|유한 합들의 곱의 전개]]의 (2)에 의해
$$
\begin{aligned}
\sum_{\mu \in M_N} u_{\mu} &= \sum_{s \in T^E} \prod_{i \in E} u_{i, s(i)} \\
&= \prod_{i \in E} \sum_{m \in T} u_{i,m}
\end{aligned}
$$
이다. $m \in \mathbb{N} - T$이면 모든 $i$에서 $(i, m) \notin D$이므로 합산의 (2)의 (i)에 의해 $\sum_{m \in T} u_{i,m} = 1 + \sum_{m \in T - \{0\}} u_{i,m}$과 $1 + v_i$의 계수가 $N$차까지 같다. $i \notin E$이면 모든 $m \ge 1$에서 $(i, m) \notin D$이므로 $1 + v_i$와 $1$의 계수가 $N$차까지 같고, 따라서 $E$는 $(1 + v_i)_{i \in I}$에 대하여 $N$차까지 통한다. (가)에 의해 $\prod_{i \in E} \sum_{m \in T} u_{i,m}$, $\prod_{i \in E} (1 + v_i)$, $\prod_{i \in I} (1 + v_i)$의 계수가 $N$차까지 같다. 그러므로 등식의 양쪽의 계수가 $N$차까지 같고, $N$은 임의이므로 등식이 성립한다.

(ii) $u_{i,1} = u_i$, $m \ge 2$이면 $u_{i,m} = 0$으로 두자. $\{(i, m) : \operatorname{coef}_n(u_{i,m}) \ne 0\}$은 $\{i \in I : \operatorname{coef}_n(u_i) \ne 0\} \times \{1\}$이므로 유한집합이고, (i)을 쓸 수 있다. $\mu \in M$이 $2$ 이상인 값을 가지면 $u_{\mu} = 0$이므로 합산의 (3)의 (ii)에 의해 값이 $0$과 $1$뿐인 $\mu$ 위에서 더해도 된다. 이런 $\mu$에 $\operatorname{supp}(\mu)$를 대응시키는 함수는 $\mathscr{F}$로의 전단사이고($J$의 원상은 $J$에서 $1$, 밖에서 $0$인 함수이다) $u_{\mu} = \prod_{i \in \operatorname{supp}(\mu)} u_i$이므로, 합산의 (3)의 (i)에 의해 등식을 얻는다.

**8의 증명.** $a_i$와 $1$의 계수가 $N$차까지 같으면 $a_i^{\varphi}$와 $1^{\varphi} = 1$의 계수도 $N$차까지 같다. 따라서 $(a_i)$에 대하여 $N$차까지 통하는 $E$는 $(a_i^{\varphi})$에 대해서도 통하고, $(a_i^{\varphi})$는 곱할 수 있다. 극한의 (8)의 (ii)와 유한 곱의 (5)의 (i)에 의해 $\bigl(\prod_{i \in E} a_i\bigr)^{\varphi} = \prod_{i \in E} a_i^{\varphi}$이므로 등식의 양쪽의 계수가 $N$차까지 같다.
:::

## 예시와 반례

:::example[낮은 차수의 계수를 손으로 구하기]
$P = \prod_{n \ge 1} (1 + q^n)$이라 합시다. $n \ge 5$이면 $1 + q^n$과 $1$의 계수가 $4$차까지 같으므로 $\{1, 2, 3, 4\}$가 $4$차까지 통합니다. $(1 + q)(1 + q^2) = 1 + q + q^2 + q^3$에 $1 + q^3$과 $1 + q^4$을 곱해 $4$차까지 적으면 $1 + q + q^2 + 2q^3 + 2q^4$이므로 $P$의 $0$차부터 $4$차까지의 계수는 $1, 1, 1, 2, 2$입니다. (7)의 (ii)로 보면 $P = \sum_{J} q^{s(J)}$입니다. 여기서 $J$는 $\mathbb{N}$의 유한 부분집합이고 $s(J)$는 그 원소의 합입니다. $4$차 계수 $2$는 $\{4\}$와 $\{1, 3\}$을 센 것입니다.
:::

:::example[2의 거듭제곱을 지수로 하는 곱]
$k \ge 0$에 대한 귀납법으로 $(1 - q)(1 + q)(1 + q^2)(1 + q^4) \cdots (1 + q^{2^k}) = 1 - q^{2^{k+1}}$입니다. $\{i \ge 0 : 2^i = n\}$은 원소가 많아야 하나이므로 $(1 + q^{2^i})_{i \ge 0}$은 곱할 수 있고, (2)와 [[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 (4), (6)에 의해 $(1 - q)\prod_{i \ge 0} (1 + q^{2^i}) = 1$입니다. 곧 이 곱은 모든 계수가 $1$인 급수입니다. (7)의 (ii)에 의해 이것은 $0$ 이상인 정수가 서로 다른 $2$의 거듭제곱의 합으로 꼭 한 가지로 쓰인다는 뜻입니다.
:::

:::example[인수 하나가 0 인 무한곱]
$i \ge 0$에서 $a_i = 1 - q^i$이라 합시다. $a_i - 1 = -q^i$은 합산 가능하므로 이 족은 곱할 수 있습니다. $a_0 = 0$이므로 (1)에 의해 $\prod_{i \ge 0} (1 - q^i) = 0$입니다. $\prod_{i \ge 1} (1 - q^i)$는 (6)에 의해 가역원이고 $0$이 아닙니다.
:::

:::counterexample[해석학의 무한곱과 어긋나는 두 경우]
$R = \mathbb{C}$라 합시다. 첫째, 상수 $1 + \frac{1}{2^i}$($i \ge 1$)의 족은 상수항에서 $\frac{1}{2^i} \ne 0$인 $i$가 무한히 많으므로 이 항목의 뜻으로 곱할 수 없습니다. 그러나 복소수열로 보면 $\frac{1}{2^i}$의 급수가 [[geometric-series|등비급수]]로 수렴하므로 [[infinite-product|절대수렴하는 무한곱]]입니다. 둘째, $\prod_{i \ge 1} (1 + i!\, q^i)$은 형식적 무한곱으로 정해집니다. 그러나 $q$ 자리에 $0$이 아닌 복소수 $z$를 넣은 수열 $(i!\, z^i)$은 $0$으로 수렴하지 않으므로, 인수가 $1 + i!\, z^i$인 무한곱은 절대수렴하지 않습니다.
:::

:::counterexample[둘씩 묶으면 1 이 되는 인수들]
$R = \mathbb{Z}$이고 모든 $i \ge 1$에서 $a_i = -1$이라 합시다. 둘씩 묶은 곱은 모두 $1$이므로 묶은 곱들의 족은 곱할 수 있습니다. 그러나 $a_i - 1 = -2$는 합산 가능하지 않으므로 $(a_i)$는 곱할 수 없습니다. 부분곱도 $-1, 1, -1, \dots$이어서 계수별로 수렴하지 않습니다. (4)는 전체 족이 곱할 수 있을 때의 진술입니다.
:::

## 확인 질문

:::check[$\prod_{n \ge 1} (1 - q^{2n})$과 $\prod_{n \ge 1} (1 - q^{2n-1})$을 곱하면 무엇인가?]
$\prod_{n \ge 1} (1 - q^n)$입니다. (4)를 $I = \mathbb{N}$, $A$는 짝수 전체로 쓰고, (3)의 (i)로 짝수 $2n$과 홀수 $2n - 1$의 첨자를 $n$으로 바꾸면 됩니다.
:::

:::check[(7)의 (ii)를 $I = \{1, 2\}$에 쓰면 무엇이 되는가?]
$(1 + u_1)(1 + u_2) = 1 + u_1 + u_2 + u_1 u_2$입니다. 오른쪽의 네 항은 차례로 $J = \emptyset, \{1\}, \{2\}, \{1, 2\}$에 대응합니다.
:::
