---
title: 연관 소 아이디얼
title_en: Associated Prime Ideals
aliases: [가군의 연관 소 아이디얼, 연관된 소 아이디얼, associated prime, assassin of a module]
kind: definition
field: ring-theory
msc: ["13C05", "13A15"]
level: undergrad
summary: "가군의 원소 하나의 소멸 아이디얼로 나타나는 소 아이디얼을 그 가군의 연관 소 아이디얼이라 한다. 극대 조건을 갖는 환 위에서는 영가군이 아닌 가군마다 연관 소 아이디얼이 있고, 가군의 영이 아닌 원소를 소멸시키는 스칼라 전체는 그 합집합이다."
requires: [set, ring, ideal, maximal-and-prime-ideals, product-of-finitely-many-ideals, finite-products-in-a-commutative-ring, module, submodule, sum-and-intersection-of-submodules, module-homomorphism, quotient-module, cyclic-module-and-annihilator, direct-sum-of-modules, ideal-generated-by-finitely-many-elements, modules-vector-spaces-and-abelian-groups, integers-modulo-n, maximal-condition-on-submodules, ring-of-fractions, module-of-fractions, exactness-of-fractions, ideals-of-a-ring-of-fractions]
sources:
  - ref: stacks-project-algebra
    loc: "Associated primes 절, definition-associated(태그 00LA), algebra.tex:15114–15122; lemma-ass(태그 02M3), 15137–15157; lemma-ass-zero(태그 0587), 15240–15264; lemma-ass-zero-divisors(태그 00LD), 15284–15301; lemma-associated-primes-localize(태그 0310), 15400–15427"
    checked: original
    note: "정의는 출처와 같다. (2)의 (i)과 (ii)는 lemma-ass 이다. (2)의 (iii)은 출처가 'We omit the proof of the final statement' 라고 하고 증명을 뺀 문장을 유한 개로 넓힌 것이다. (3)의 존재는 lemma-ass-zero 인데, 출처는 가군의 받침과 그 극소 원소를 거치고 이 항목은 소멸 아이디얼 가운데 극대인 것을 바로 잡는다. (4)는 lemma-ass-zero-divisors 이다. (5)는 lemma-associated-primes-localize 를 S = R − P 에서 아무 곱셈에 닫힌 집합으로 바꾼 것이고, 유한생성인 소 아이디얼의 생성원마다 분모를 하나씩 잡아 곱하는 요령은 같다."
  - ref: mathlib4-commutative-algebra
    loc: "Mathlib/RingTheory/Ideal/AssociatedPrime/Basic.lean:143 (exists_le_isAssociatedPrime_of_isNoetherianRing), 175 (subset_union_of_exact), 210 (prod), 233 (biUnion_associatedPrimes_eq_zero_divisors)"
    checked: original
    note: "차례로 (3)의 (ii), (2)의 (ii), (2)의 (iii)에서 두 가군인 경우, (4)에 해당한다. 143줄의 정리는 이 항목과 같이 소멸 아이디얼 가운데 극대인 것을 잡아 보인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 소 아이디얼을 피하는 논법과 준소 분해의 진술, 예와 반례의 계산을 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|가환환]]이고 $M$이 $R$-[[module|가군]]이라 하자. 소 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 것이고, 소멸 아이디얼 $\operatorname{Ann}_R(x) = \{r \in R : rx = 0_M\}$은 [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 것이다. [[submodule|부분가군]], [[quotient-module|몫가군]], [[direct-sum-of-modules|직합]]은 그 항목들의 것이고, 극대 조건은 [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 것이다.

**정의.** $R$의 소 아이디얼 $P$가 $M$의 **연관 소 아이디얼**(associated prime ideal)인 것은 정확히 $P = \operatorname{Ann}_R(x)$인 $x \in M$이 있을 때이다. $M$의 연관 소 아이디얼 전체의 집합을 $\operatorname{Ass}_R(M)$으로 쓴다. 소 아이디얼은 진아이디얼이므로 이런 $x$는 $0_M$이 아니다. 특히 영가군의 $\operatorname{Ass}_R$은 공집합이다.

다음이 성립한다.

1. ($R/P$와의 관계) $P$가 $R$의 소 아이디얼이라 하자.
   - (i) $R$-가군 $R/P$의 $0$이 아닌 모든 원소의 소멸 아이디얼은 $P$이다. 따라서 $\operatorname{Ass}_R(R/P) = \{P\}$이다.
   - (ii) $P \in \operatorname{Ass}_R(M)$인 것은 정확히 $M$에 $R/P$와 동형인 부분가군이 있을 때이다.
2. (부분가군, 몫가군, 직합)
   - (i) $N$이 $M$의 부분가군이면 $\operatorname{Ass}_R(N) \subseteq \operatorname{Ass}_R(M)$이다. $M \cong M'$이면 $\operatorname{Ass}_R(M) = \operatorname{Ass}_R(M')$이다.
   - (ii) $N$이 $M$의 부분가군이면 $\operatorname{Ass}_R(M) \subseteq \operatorname{Ass}_R(N) \cup \operatorname{Ass}_R(M/N)$이다.
   - (iii) $n$이 $0$ 이상인 정수이고 $M_1, \dots, M_n$이 $R$-가군의 열이면, $\operatorname{Ass}_R\bigl(\bigoplus_{i=1}^{n} M_i\bigr)$은 $\operatorname{Ass}_R(M_1), \dots, \operatorname{Ass}_R(M_n)$의 합집합이다.
3. (있음) $M$의 $0_M$이 아닌 원소의 소멸 아이디얼 전체의 집합을 $\mathcal{S}$라 하자.
   - (i) $\mathcal{S}$의 포함관계에 관한 극대 원소는 소 아이디얼이고, 따라서 $M$의 연관 소 아이디얼이다. 여기서는 $R$이 극대 조건을 갖지 않아도 된다.
   - (ii) $R$이 극대 조건을 갖고 $x \in M$, $x \ne 0_M$이면 $\operatorname{Ann}_R(x) \subseteq P$인 $P \in \operatorname{Ass}_R(M)$이 있다. 특히 $M \ne \{0_M\}$이면 $\operatorname{Ass}_R(M) \ne \emptyset$이다.
4. ($0$이 아닌 원소를 소멸시키는 스칼라) $R$이 극대 조건을 가지면, $rx = 0_M$이고 $x \ne 0_M$인 $x \in M$이 있는 $r \in R$ 전체의 집합은 $M$의 연관 소 아이디얼 전체의 합집합이다.
5. (분수가군) $R$이 극대 조건을 갖고 $S$가 $0 \notin S$인 [[ring-of-fractions|곱셈에 닫힌 집합]]이면
   $$
   \begin{aligned}
   &\operatorname{Ass}_{S^{-1}R}(S^{-1}M) \\
   &\quad = \{S^{-1}P : P \in \operatorname{Ass}_R(M), \\
   &\qquad\quad P \cap S = \emptyset\}
   \end{aligned}
   $$
   이다. $S^{-1}M$은 [[module-of-fractions|분수가군]]의 것, $S^{-1}P$는 [[ideals-of-a-ring-of-fractions|분수환의 아이디얼과 소 아이디얼]]의 것이다.
:::

:::english
Let $R$ be a commutative ring with identity and $M$ an $R$-module, and let $\operatorname{Ann}_R(x) = \{r \in R : rx = 0_M\}$ be the annihilator of $x \in M$.

**Definition.** A prime ideal $P$ of $R$ is an **associated prime ideal** of $M$ if and only if $P = \operatorname{Ann}_R(x)$ for some $x \in M$. The set of all associated prime ideals of $M$ is written $\operatorname{Ass}_R(M)$. Since a prime ideal is proper, such an $x$ is not $0_M$. In particular $\operatorname{Ass}_R$ of the zero module is empty.

The following hold.

1. (Relation to $R/P$) Let $P$ be a prime ideal of $R$.
   - (i) Every nonzero element of the $R$-module $R/P$ has annihilator $P$. Hence $\operatorname{Ass}_R(R/P) = \{P\}$.
   - (ii) $P \in \operatorname{Ass}_R(M)$ if and only if $M$ has a submodule isomorphic to $R/P$.
2. (Submodules, quotients, direct sums)
   - (i) If $N$ is a submodule of $M$, then $\operatorname{Ass}_R(N) \subseteq \operatorname{Ass}_R(M)$. If $M \cong M'$, then $\operatorname{Ass}_R(M) = \operatorname{Ass}_R(M')$.
   - (ii) If $N$ is a submodule of $M$, then $\operatorname{Ass}_R(M) \subseteq \operatorname{Ass}_R(N) \cup \operatorname{Ass}_R(M/N)$.
   - (iii) If $n \ge 0$ is an integer and $M_1, \dots, M_n$ are $R$-modules, then $\operatorname{Ass}_R\bigl(\bigoplus_{i=1}^{n} M_i\bigr)$ is the union of $\operatorname{Ass}_R(M_1), \dots, \operatorname{Ass}_R(M_n)$.
3. (Existence) Let $\mathcal{S}$ be the set of annihilators of the elements of $M$ other than $0_M$.
   - (i) A maximal element of $\mathcal{S}$ with respect to inclusion is a prime ideal, hence an associated prime ideal of $M$. Here $R$ need not have the maximal condition.
   - (ii) If $R$ has the maximal condition and $x \in M$, $x \ne 0_M$, then $\operatorname{Ann}_R(x) \subseteq P$ for some $P \in \operatorname{Ass}_R(M)$. In particular $\operatorname{Ass}_R(M) \ne \emptyset$ if $M \ne \{0_M\}$.
4. (Scalars annihilating a nonzero element) If $R$ has the maximal condition, the set of all $r \in R$ with $rx = 0_M$ for some $x \in M$, $x \ne 0_M$, is the union of all associated prime ideals of $M$.
5. (Modules of fractions) If $R$ has the maximal condition and $S$ is a multiplicative subset with $0 \notin S$, then $\operatorname{Ass}_{S^{-1}R}(S^{-1}M) = \{S^{-1}P : P \in \operatorname{Ass}_R(M),\ P \cap S = \emptyset\}$.
:::

## 직관

가군의 원소마다 "나를 $0$으로 만드는 스칼라"의 목록이 있습니다. 소멸 아이디얼입니다. 대부분의 목록은 복잡하지만, 그 가운데 소 아이디얼인 것은 특별합니다. 목록이 소 아이디얼 $P$인 원소 $x$가 만드는 부분가군 $Rx$는 $R/P$와 똑같이 생겼고, $R/P$는 정역이므로 $Rx$의 $0$이 아닌 원소는 모두 같은 목록 $P$를 가집니다. 연관 소 아이디얼은 $M$ 안에 들어 있는 이런 고른 조각의 이름표입니다.

아벨군으로 생각하면 익숙합니다. $\mathbb{Z}$-가군 $\mathbb{Z}_{12}$에서 $[4]$를 $0$으로 만드는 정수는 $3$의 배수이고 $[6]$을 $0$으로 만드는 정수는 $2$의 배수입니다. 그래서 $3\mathbb{Z}$와 $2\mathbb{Z}$가 연관 소 아이디얼입니다. $[1]$의 목록 $12\mathbb{Z}$는 소 아이디얼이 아니므로 이름표가 되지 못합니다. $\mathbb{Z}$ 자신의 $0$이 아닌 원소의 목록은 모두 $\{0\}$이고, 이때는 $\{0\}$이 이름표입니다.

(3)은 $0$이 아닌 원소가 있으면 이름표도 있다고 말합니다. 목록이 더 커질 수 없는 원소를 고르면 그 목록이 소 아이디얼이 됩니다. 원소에 스칼라를 곱하면 목록은 커지기만 하므로, $x$에서 시작해 곱하다 보면 고른 조각에 이른다고 생각할 수 있습니다. (4)는 그 결과로, 어떤 $0$이 아닌 원소라도 $0$으로 만드는 스칼라는 어느 이름표엔가 적혀 있다고 말합니다.

:::remark[(1)–(5)의 증명]
**(1)** (i) $a + P \ne 0$, 곧 $a \notin P$라 하자. [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 (5)에 의해 $\operatorname{Ann}_R(a + P) = \{r \in R : ra \in P\}$이고, $P$가 소 아이디얼이고 $a \notin P$이므로 이것은 $P$이다. $1 \notin P$이므로 $1 + P$는 $0$이 아닌 원소이고 $P \in \operatorname{Ass}_R(R/P)$이다.

(ii) $P = \operatorname{Ann}_R(x)$이면 순환 가군과 소멸 아이디얼의 (3)에 의해 부분가군 $Rx$는 $R/P$와 동형이다. 거꾸로 $M$의 부분가군 $N$과 동형사상 $\theta : R/P \to N$이 있으면, 순환 가군과 소멸 아이디얼의 (6)의 (i)과 앞의 (i)에 의해 $\operatorname{Ann}_R(\theta(1 + P)) = \operatorname{Ann}_R(1 + P) = P$이다.

**(2)** (i) $x \in N$의 소멸 아이디얼은 $N$에서 정하나 $M$에서 정하나 같으므로 첫 문장이 나온다. $\theta : M \to M'$이 동형사상이면 순환 가군과 소멸 아이디얼의 (6)의 (i)에 의해 $\operatorname{Ann}_R(\theta(x)) = \operatorname{Ann}_R(x)$이고 $\theta$는 전단사이므로 둘째 문장이 나온다.

(ii) $P \in \operatorname{Ass}_R(M)$이고 $P = \operatorname{Ann}_R(x)$라 하자. 순환 가군과 소멸 아이디얼의 (3)에 의해 $Rx \cong R/P$이므로, (1)의 (i)과 순환 가군과 소멸 아이디얼의 (6)의 (i)에 의해 $Rx$의 $0_M$이 아닌 모든 원소의 소멸 아이디얼은 $P$이다. $Rx \cap N \ne \{0_M\}$이면 $0_M$이 아닌 $y \in Rx \cap N$에서 $\operatorname{Ann}_R(y) = P$이므로 $P \in \operatorname{Ass}_R(N)$이다. $Rx \cap N = \{0_M\}$이면 $rx \in N$인 것은 정확히 $rx = 0_M$일 때이므로, [[quotient-module|몫가군]]의 (2)에 의해 $\operatorname{Ann}_R(x + N) = \{r \in R : rx \in N\} = P$이고 $P \in \operatorname{Ass}_R(M/N)$이다.

(iii) $n = 0$이면 양쪽이 공집합이다. $n \ge 1$이라 하자. [[direct-sum-of-modules|가군의 유한 직합]]의 (4)에 의해 포함 $\iota_k : M_k \to \bigoplus_{i=1}^{n} M_i$는 단사인 $R$-준동형이므로, 순환 가군과 소멸 아이디얼의 (6)의 (i)에 의해 $\operatorname{Ass}_R(M_k)$는 왼쪽에 포함된다. 거꾸로 $P = \operatorname{Ann}_R(x)$가 왼쪽에 속하고 $x$의 $k$번째 성분이 $x_k$라 하자. 가군의 유한 직합의 (11)에 의해 $P$는 $\operatorname{Ann}_R(x_1), \dots, \operatorname{Ann}_R(x_n)$의 교집합이다. [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (6)의 (ii)에 의해 이 아이디얼들의 곱은 $P$에 포함되고, 그 (9)에 의해 $\operatorname{Ann}_R(x_k) \subseteq P$인 $k$가 있다. $P \subseteq \operatorname{Ann}_R(x_k)$이므로 $P = \operatorname{Ann}_R(x_k) \in \operatorname{Ass}_R(M_k)$이다.

**(3)** (i) $x \ne 0_M$이고 $Q = \operatorname{Ann}_R(x)$가 $\mathcal{S}$의 극대 원소라 하자. $1x \ne 0_M$이므로 $Q$는 진아이디얼이다. $ab \in Q$이고 $b \notin Q$라 하자. $bx \ne 0_M$이므로 $\operatorname{Ann}_R(bx) \in \mathcal{S}$이고, $rx = 0_M$이면 $r(bx) = b(rx) = 0_M$이므로 $Q \subseteq \operatorname{Ann}_R(bx)$이다. $Q$가 극대이므로 $\operatorname{Ann}_R(bx) = Q$이다. $a(bx) = (ab)x = 0_M$이므로 $a \in Q$이다. 따라서 $Q$는 소 아이디얼이다.

(ii) [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 (6)에 의해 $\operatorname{Ann}_R(x)$를 포함하는 $\mathcal{S}$의 극대 원소가 있고, (i)에 의해 그것은 $M$의 연관 소 아이디얼이다.

**(4)** $r$이 어떤 $P \in \operatorname{Ass}_R(M)$에 속하면 $P = \operatorname{Ann}_R(x)$인 $x \ne 0_M$에서 $rx = 0_M$이다. 거꾸로 $x \ne 0_M$이고 $rx = 0_M$이면 $r \in \operatorname{Ann}_R(x)$이고, (3)의 (ii)에 의해 $\operatorname{Ann}_R(x)$를 포함하는 $P \in \operatorname{Ass}_R(M)$이 있다.

**(5)** $P = \operatorname{Ann}_R(x) \in \operatorname{Ass}_R(M)$이고 $P \cap S = \emptyset$이라 하자. [[exactness-of-fractions|분수가군과 부분가군·몫가군]]의 (4)의 (ii)에 의해 $\operatorname{Ann}_{S^{-1}R}(\frac{x}{1}) = S^{-1}P$이고, [[ideals-of-a-ring-of-fractions|분수환의 아이디얼과 소 아이디얼]]의 (3)의 (i)에 의해 $S^{-1}P$는 소 아이디얼이므로 $S^{-1}P$는 왼쪽에 속한다.

거꾸로 왼쪽에 속하는 소 아이디얼은 분수환의 아이디얼과 소 아이디얼의 (3)의 (ii)에 의해 $P \cap S = \emptyset$인 $R$의 소 아이디얼 $P$에 대한 $S^{-1}P$이다. $S^{-1}P = \operatorname{Ann}_{S^{-1}R}(\frac{x}{s})$라 하자($x \in M$, $s \in S$). $\frac{x}{1} = \frac{s}{1} \cdot \frac{x}{s}$이고 $\frac{s}{1}$은 [[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 (4)의 (ii)에 의해 가역원이므로 $S^{-1}P = \operatorname{Ann}_{S^{-1}R}(\frac{x}{1})$이다. 극대 조건을 갖는 가군과 환의 (1)에 의해 $P = p_1R + \cdots + p_nR$인 $p_1, \dots, p_n$이 있다. $k$마다 $\frac{p_kx}{1} = \frac{p_k}{1} \cdot \frac{x}{1} = 0$이므로 [[module-of-fractions|분수가군]]의 (1)의 (ii)에 의해 $s_kp_kx = 0_M$인 $s_k \in S$가 있다. $t = s_1 \cdots s_n$으로 두면 $t \in S$이고 모든 $k$에서 $p_k(tx) = 0_M$이므로 $P \subseteq \operatorname{Ann}_R(tx)$이다. $r(tx) = 0_M$이면 $\frac{rt}{1} \cdot \frac{x}{1} = 0$이므로 $\frac{rt}{1} \in S^{-1}P$이고, 분수환의 아이디얼과 소 아이디얼의 (3)의 (i)에 의해 $rt \in P$이다. $t \in S$이므로 $t \notin P$이고 $r \in P$이다. 따라서 $P = \operatorname{Ann}_R(tx) \in \operatorname{Ass}_R(M)$이다.
:::

## 예시와 반례

:::example[ℤ-가군 ℤ₁₂ 의 연관 소 아이디얼]
$M = \mathbb{Z}_{12}$를 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)로 $\mathbb{Z}$-가군으로 봅시다. $[a]$의 소멸 아이디얼은 $\frac{12}{\gcd(a, 12)}\mathbb{Z}$이고, $\gcd(a, 12)$는 $12$의 양의 약수를 모두 값으로 가지므로 소멸 아이디얼은 $\mathbb{Z}$, $2\mathbb{Z}$, $3\mathbb{Z}$, $4\mathbb{Z}$, $6\mathbb{Z}$, $12\mathbb{Z}$입니다. 이 가운데 소 아이디얼은 $2\mathbb{Z} = \operatorname{Ann}([6])$과 $3\mathbb{Z} = \operatorname{Ann}([4])$입니다. $0$이 아닌 원소를 $0$으로 만드는 정수는 $2$의 배수이거나 $3$의 배수인 것이고, (4)와 맞습니다. 예를 들어 $10[6] = [60] = [0]$입니다.
:::

:::example[분모를 넣으면 이름표가 줄어든다]
같은 $M = \mathbb{Z}_{12}$에 $S = \{2^n : n \ge 0\}$을 써 봅시다. $2\mathbb{Z}$는 $S$와 만나고 $3\mathbb{Z}$는 만나지 않으므로 (5)에 의해 $S^{-1}M$의 연관 소 아이디얼은 $S^{-1}(3\mathbb{Z})$ 하나입니다. $S^{-1}M$에서는 $4 \cdot [3] = [0]$이므로 $\frac{[3]}{1} = 0$이고, $2$의 거듭제곱으로만 소멸되던 원소가 사라진 것입니다.
:::

:::counterexample[몫가군에는 새로운 연관 소 아이디얼이 생긴다]
$M = \mathbb{Z}$, $N = 2\mathbb{Z}$이면 $\operatorname{Ass}(M) = \operatorname{Ass}(N) = \{\{0\}\}$이고 $\operatorname{Ass}(M/N) = \{2\mathbb{Z}\}$입니다. (2)의 (ii)의 포함은 등호가 아닐 수 있고, 몫가군의 연관 소 아이디얼은 원래 가군의 것이 아닐 수 있습니다.
:::

## 확인 질문

:::check[소멸 아이디얼을 포함하는 소 아이디얼은 모두 연관 소 아이디얼인가?]
아닙니다. $\mathbb{Z}$-가군 $\mathbb{Z}$에서 $1$의 소멸 아이디얼 $\{0\}$은 모든 소 아이디얼에 포함되지만 연관 소 아이디얼은 $\{0\}$뿐입니다. (3)의 (ii)는 포함하는 것 가운데 연관인 것이 적어도 하나 있다고만 말합니다.
:::

:::check[M 이 R 자신이면 (4)는 무엇을 말하는가?]
$R$의 영인자와 $0$을 모은 집합이 $R$-가군 $R$의 연관 소 아이디얼 전체의 합집합이라는 말입니다. $R = \mathbb{Z}_{12}$를 자신 위의 가군으로 보면 영인자와 $0$은 $12$와 서로소가 아닌 $a$의 $[a]$이고, 이것은 $[2]\mathbb{Z}_{12} \cup [3]\mathbb{Z}_{12}$입니다. $R$이 정역이면 $0$만 남고 연관 소 아이디얼은 $\{0\}$뿐입니다.
:::
