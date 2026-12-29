---
title: 분할의 개수와 생성함수
title_en: The Number of Partitions and Its Generating Function
aliases: ["pt(n)", "분할수", "분할 함수 p(n)", "분할의 생성함수", "오일러의 분할 생성함수", "partition number", "partition function", "generating function for partitions"]
kind: theorem
field: combinatorics
msc: ["05A17", "05A15", "11P81"]
level: undergrad
summary: "n 의 분할의 개수 pt(n)의 생성함수가 (q; q)∞ 의 역원임을 증명한다. 항을 정해진 집합에서만 고르는 분할, 항이 서로 다른 분할, 같은 항의 개수를 제한한 분할, 길이까지 함께 세는 꼴도 한 정리에서 얻는다."
requires: [set, subset, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, prime-number, natural-numbers-are-infinite, ring, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, sum-over-a-finite-set-in-an-abelian-group, product-over-a-finite-set-in-a-commutative-ring, integer-partition, formal-power-series, invertible-formal-power-series, summable-family-of-power-series, formal-infinite-product, rescaling-substitution-of-power-series, q-shifted-factorial]
proof: full
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "4.1 Partition basics, 4.1.1–4.1.3, Definition 4.1.1, Definition 4.1.3, p. 205, Example 4.1.4, p. 206, Theorem 4.1.8, Example 4.1.9, pp. 209–211, Theorem 4.1.10, pp. 211–212, Theorem 4.1.11, p. 213; 3.11.8 Another example, p. 163; Exercise A.3.1.6, p. 549; Exercise A.3.4.11, pp. 555–556"
    checked: original
    note: "(2)는 Theorem 4.1.8, (3)의 (i)은 Theorem 4.1.11, (ii)는 Theorem 4.1.10 과 같은 진술이다. 출처는 pt(n) 을 p(n) 으로 쓴다. 출처의 증명은 기하급수들의 무한곱을 전개한 뒤 분할과 유한한 받침을 갖는 열을 맞추는 것으로, 이 항목의 증명과 같은 길이다. 206쪽의 표에 n = 0 부터 14 까지의 값이 있고, n = 100 의 값은 표 아래의 문장에 있다. 항이 서로 다른 분할의 생성함수((3)의 (iii)에서 A 가 자연수 전체인 경우)는 163쪽의 식 (131)이다. (4)의 두 무한곱은 Exercise A.3.4.11 이 급수로 펴는 것이다. Exercise A.3.1.6 의 둘째 개수가 (5)의 것이다. 예시 '길이로 나누어 센 5의 분할'의 다섯 수는 Example 4.1.4 에 있다."
  - ref: mathlib4-integer-partitions
    loc: "Combinatorics/Enumerative/Partition/GenFun.lean, def genFun, 59행, theorem hasProd_genFun, 175행; Combinatorics/Enumerative/Partition/Glaisher.lean, theorem card_restricted_eq_card_countRestricted, 156행"
    checked: original
    note: "(1)은 이 정리와 같은 꼴이다. 라이브러리는 항 k 가 m 번 나온 것의 무게 f k m 을 항마다 곱한 값을 분할에 걸쳐 더한 것을 genFun f 로 정의하고, 그것이 무한곱임을 보인다. 무한곱을 위상으로 정의하는 점이 다르다. Glaisher.lean 의 156행은 (5)의 분할, 곧 같은 항이 정해진 개수보다 적게 나오는 분할을 세는 정리를 생성함수로 증명한다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "3.3 Partitions of Integers, pp. 59–61, Example 3.3.3, p. 60, Exercises 3.3, p. 62"
    checked: original
    note: "(2)의 등식을 인수마다 항을 하나씩 고르는 말로 설명한다. 항이 서로 다른 분할과 항이 모두 홀수인 분할의 생성함수가 60쪽에, 항이 서로 다른 홀수나 짝수인 분할의 생성함수를 구하는 문제가 연습 2, 3 에 있다. 예시 '항이 3 이하인 분할'은 이 책이 pt(8) 을 구할 때 곱을 펴는 계산과 같은 방법이다. 예시 '길이로 나누어 센 5의 분할'의 다섯 수는 61쪽 표의 다섯째 줄이다."
  - ref: keller-trotter-applied-combinatorics
    loc: "An Application of Generating Functions: Partitions of Integers, source/s_genfunction_partitions-integer.ptx:6–41; Exercises, source/s_genfunction_exercises.ptx:282"
    checked: original
    note: "6행이 분할의 개수를 정의하고 38–41행이 (2)의 무한곱을 1 의 개수, 2 의 개수, … 를 고르는 말로 얻는다. 직관과 같은 설명이다. 282행은 모든 항이 짝수인 분할의 생성함수를 묻는 문제로, (3)의 (i)에서 A 가 짝수 전체인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
수의 분할 $\lambda$, 크기 $|\lambda|$, 길이 $\ell(\lambda)$, 값이 $k$인 항의 개수 $m_k(\lambda)$, 빈 분할 $\emptyset$은 [[integer-partition|수의 분할과 합성열]]의 것이다. $\mathbb{N}$은 양의 정수의 집합이다. $R$은 단위원을 갖는 가환환([[ring|환]]의 뜻)이고, $R[[{q}]]$는 부정원을 $q$로 쓴 [[formal-power-series|형식적 멱급수환]]이다. 무한한 집합 위의 합은 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 합, 무한곱은 [[formal-infinite-product|형식적 무한곱]]이며, $(x; Q)_n$과 $(a; q)_{\infty}$는 [[q-shifted-factorial|q-포흐하머 기호]]의 것이다. $\sum_{\lambda}$는 수의 분할 전체의 집합 위의 합이다.

**분할의 개수.** $0$ 이상인 정수 $n$에 대하여 $n$의 분할의 개수를 $\operatorname{pt}(n)$으로 쓴다. 이 집합은 유한집합이다. $n < 0$인 정수에서는 $\operatorname{pt}(n) = 0$으로 정한다. $\operatorname{pt}(0) = 1$이다(빈 분할 하나). $p(n)$으로 쓰는 책이 많다.

다음이 성립한다.

1. (무게를 단 분할의 합) 자연수 $k, m$마다 $c_{k,m} \in R$가 정해져 있고, 모든 $k$에서 $c_{k,0} = 1$로 둔다. 수의 분할 $\lambda$에 대하여 $S_{\lambda} = \{k \in \mathbb{N} : m_k(\lambda) \ne 0\}$이라 하고(유한집합이다)
   $$
   c(\lambda) = \prod_{k \in S_{\lambda}} c_{k, m_k(\lambda)}
   $$
   으로 두면 $\bigl( c(\lambda) q^{|\lambda|} \bigr)_{\lambda}$는 합산 가능하고
   $$
   \begin{aligned}
   &\sum_{\lambda} c(\lambda) q^{|\lambda|} \\
   &\quad = \prod_{k \ge 1} \Bigl( 1 + \sum_{m \ge 1} c_{k,m} q^{km} \Bigr)
   \end{aligned}
   $$
   이다. $c(\emptyset) = 1$이다.
2. (분할의 생성함수) 다음이 성립한다.
   $$
   \begin{aligned}
   \sum_{n \ge 0} \operatorname{pt}(n) q^n &= \prod_{k \ge 1} (1 - q^k)^{-1} \\
   &= \frac{1}{(q; q)_{\infty}}
   \end{aligned}
   $$
   여기서 $\frac{1}{f}$는 가역인 $f$의 역원 $f^{-1}$이고, 정수는 $R$의 $1$의 정수배로 읽는다.
3. (항을 고르는 집합) $A \subseteq \mathbb{N}$이라 하자.
   - (i) 모든 항이 $A$에 속하는 $n$의 분할의 개수를 $n$차 계수로 갖는 형식적 멱급수는 $\prod_{k \in A} (1 - q^k)^{-1}$이다.
   - (ii) 특히 $N \ge 0$인 정수이면, 모든 항이 $N$ 이하인 $n$의 분할의 개수를 $n$차 계수로 갖는 것은 $\frac{1}{(q; q)_N}$이다.
   - (iii) 모든 항이 $A$에 속하고 서로 다른 $n$의 분할의 개수를 $n$차 계수로 갖는 형식적 멱급수는 $\prod_{k \in A} (1 + q^k)$이다. $A = \mathbb{N}$이면 $(-q; q)_{\infty}$이다.
4. (길이까지 세기) $z \in R$이면
   $$
   \sum_{\lambda} z^{\ell(\lambda)} q^{|\lambda|} = \frac{1}{(zq; q)_{\infty}}
   $$
   이고, 항이 서로 다른 분할 전체의 집합을 $\mathscr{D}$라 하면
   $$
   \sum_{\lambda \in \mathscr{D}} z^{\ell(\lambda)} q^{|\lambda|} = (-zq; q)_{\infty}
   $$
   이다. $A \subseteq \mathbb{N}$이고 모든 항이 $A$에 속하는 분할 위에서만 더하면 오른쪽은 각각 $\prod_{k \in A} (1 - zq^k)^{-1}$과 $\prod_{k \in A} (1 + zq^k)$이다.
5. (같은 항의 개수를 제한하기) $d \ge 1$인 정수이면, 모든 $k$에서 $m_k(\lambda) < d$인 $n$의 분할 $\lambda$의 개수를 $n$차 계수로 갖는 형식적 멱급수는
   $$
   \begin{aligned}
   &\prod_{k \ge 1} \Bigl( \sum_{j=0}^{d-1} q^{kj} \Bigr) \\
   &\quad = \frac{(q^d; q^d)_{\infty}}{(q; q)_{\infty}}
   \end{aligned}
   $$
   이다. 여기서 $\frac{g}{f}$는 $g f^{-1}$이다.
6. (작은 값) $n = 0, 1, \dots, 10$에서 $\operatorname{pt}(n)$은 차례로 $1$, $1$, $2$, $3$, $5$, $7$, $11$, $15$, $22$, $30$, $42$이다.
:::

:::english
Partitions $\lambda$ of numbers, the size $|\lambda|$, the length $\ell(\lambda)$, the number $m_k(\lambda)$ of parts equal to $k$, and the empty partition $\emptyset$ are as in the entry on integer partitions. $\mathbb{N}$ is the set of positive integers. $R$ is a commutative ring with unity (in the sense of the entry on rings), and $R[[{q}]]$ is the ring of formal power series with the indeterminate written $q$. Sums over infinite sets are sums of summable families of power series, infinite products are formal infinite products, and $(x; Q)_n$ and $(a; q)_{\infty}$ are as in the entry on the $q$-Pochhammer symbol. $\sum_{\lambda}$ is the sum over the set of all partitions.

**The number of partitions.** For an integer $n \ge 0$ the number of partitions of $n$ is written $\operatorname{pt}(n)$. The set of these partitions is finite. For integers $n < 0$ we put $\operatorname{pt}(n) = 0$. We have $\operatorname{pt}(0) = 1$ (the empty partition). Many books write $p(n)$.

The following hold.

1. (Weighted sums over partitions) Let $c_{k,m} \in R$ be given for all positive integers $k, m$, and put $c_{k,0} = 1$ for all $k$. For a partition $\lambda$ let $S_{\lambda} = \{k \in \mathbb{N} : m_k(\lambda) \ne 0\}$ (a finite set) and put
   $$
   c(\lambda) = \prod_{k \in S_{\lambda}} c_{k, m_k(\lambda)}.
   $$
   Then $\bigl( c(\lambda) q^{|\lambda|} \bigr)_{\lambda}$ is summable and
   $$
   \begin{aligned}
   &\sum_{\lambda} c(\lambda) q^{|\lambda|} \\
   &\quad = \prod_{k \ge 1} \Bigl( 1 + \sum_{m \ge 1} c_{k,m} q^{km} \Bigr).
   \end{aligned}
   $$
   We have $c(\emptyset) = 1$.
2. (The generating function of partitions) The following holds.
   $$
   \begin{aligned}
   \sum_{n \ge 0} \operatorname{pt}(n) q^n &= \prod_{k \ge 1} (1 - q^k)^{-1} \\
   &= \frac{1}{(q; q)_{\infty}}
   \end{aligned}
   $$
   Here $\frac{1}{f}$ is the inverse $f^{-1}$ of a unit $f$, and integers are read as integer multiples of $1 \in R$.
3. (Parts from a given set) Let $A \subseteq \mathbb{N}$.
   - (i) The formal power series whose coefficient of degree $n$ is the number of partitions of $n$ with all parts in $A$ is $\prod_{k \in A} (1 - q^k)^{-1}$.
   - (ii) In particular, for an integer $N \ge 0$, the one whose coefficient of degree $n$ is the number of partitions of $n$ with all parts at most $N$ is $\frac{1}{(q; q)_N}$.
   - (iii) The formal power series whose coefficient of degree $n$ is the number of partitions of $n$ with all parts in $A$ and pairwise distinct is $\prod_{k \in A} (1 + q^k)$. For $A = \mathbb{N}$ it is $(-q; q)_{\infty}$.
4. (Counting with the length) If $z \in R$, then
   $$
   \sum_{\lambda} z^{\ell(\lambda)} q^{|\lambda|} = \frac{1}{(zq; q)_{\infty}},
   $$
   and if $\mathscr{D}$ is the set of all partitions with distinct parts, then
   $$
   \sum_{\lambda \in \mathscr{D}} z^{\ell(\lambda)} q^{|\lambda|} = (-zq; q)_{\infty}.
   $$
   If $A \subseteq \mathbb{N}$ and the sums are taken only over partitions with all parts in $A$, the right-hand sides are $\prod_{k \in A} (1 - zq^k)^{-1}$ and $\prod_{k \in A} (1 + zq^k)$ respectively.
5. (Bounding the number of equal parts) If $d \ge 1$ is an integer, the formal power series whose coefficient of degree $n$ is the number of partitions $\lambda$ of $n$ with $m_k(\lambda) < d$ for all $k$ is
   $$
   \begin{aligned}
   &\prod_{k \ge 1} \Bigl( \sum_{j=0}^{d-1} q^{kj} \Bigr) \\
   &\quad = \frac{(q^d; q^d)_{\infty}}{(q; q)_{\infty}}.
   \end{aligned}
   $$
   Here $\frac{g}{f}$ means $g f^{-1}$.
6. (Small values) For $n = 0, 1, \dots, 10$ the values of $\operatorname{pt}(n)$ are $1$, $1$, $2$, $3$, $5$, $7$, $11$, $15$, $22$, $30$, $42$ in this order.
:::

## 직관

분할 하나를 정한다는 것은 $1$을 몇 개, $2$를 몇 개, $3$을 몇 개 쓸지를 정하는 것입니다. 이 선택들은 서로 상관없고, $k$를 $m$개 쓰면 크기가 $km$만큼 늘어납니다. 그래서 $k$에 대한 선택지를 $1 + q^k + q^{2k} + q^{3k} + \cdots$로 적고 모든 $k$에 걸쳐 곱하면, 괄호마다 항을 하나씩 고르는 방법 하나가 분할 하나에 대응하고 그 항들의 곱이 $q^{|\lambda|}$가 됩니다. 유한 개의 괄호에서만 $1$이 아닌 항을 고르는 것은 분할의 항이 유한 개라는 것과 맞습니다.

괄호 안을 바꾸면 다른 분할을 셉니다. $k$를 쓰지 않기로 하면 그 괄호를 $1$로, 많아야 한 번 쓰기로 하면 $1 + q^k$로 바꿉니다. 하나 쓸 때마다 $z$를 곱하면 항의 개수, 곧 길이가 $z$의 지수로 기록됩니다. (1)은 이 말들을 한꺼번에 적은 것이고 (2)–(5)는 괄호를 골라 넣은 것입니다.

(2)의 오른쪽이 곱이라는 것이 중요합니다. 개수 $\operatorname{pt}(n)$에는 간단한 식이 보이지 않지만, 생성함수는 $1 - q^k$들의 곱의 역원이라는 단순한 꼴입니다. 곱을 다른 방법으로 묶거나 펴면 분할의 개수에 관한 등식이 나옵니다.

## 증명

:::idea
분할 $\lambda$는 자연수 $k$에 $m_k(\lambda)$를 대응시키는 함수로 정해지고, 유한 개의 $k$에서만 $0$이 아닌 값을 갖는 함수는 모두 이렇게 나온다. 이 대응으로 형식적 무한곱의 전개 공식을 옮긴다.
:::

:::hint
(1)의 오른쪽에 [[formal-infinite-product|형식적 무한곱]]의 (7)의 (i)을 $u_{k,m} = c_{k,m} q^{km}$으로 쓴다.
:::

:::hint
(5)의 등식은 인수마다 $(1 - q^k) \sum_{j=0}^{d-1} q^{kj} = 1 - q^{kd}$를 쓴다.
:::

:::proof
**1의 증명.** $I = \mathbb{N}$, $u_{k,m} = c_{k,m} q^{km}$으로 둔다. $n \ge 0$이면 $km = n$인 자연수의 쌍 $(k, m)$은 $n = 0$이면 없고 $n \ge 1$이면 $k \le n$, $m \le n$이므로 유한 개이다. [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (2)의 (ii)에 의해 $(u_{k,m})_{(k,m) \in \mathbb{N} \times \mathbb{N}}$은 합산 가능하다. [[formal-infinite-product|형식적 무한곱]]의 (7)의 (i)에 의해, 유한 개의 $k$에서만 $0$이 아닌 값을 갖는 함수 $\mu : \mathbb{N} \to \mathbb{Z}_{\ge 0}$ 전체의 집합 $M$에 대하여
$$
\begin{aligned}
&\prod_{k \ge 1} \Bigl( 1 + \sum_{m \ge 1} c_{k,m} q^{km} \Bigr) \\
&\quad = \sum_{\mu \in M} \prod_{k \in \operatorname{supp}(\mu)} c_{k, \mu(k)} q^{k\mu(k)}
\end{aligned}
$$
이다.

수의 분할 $\lambda$에 $\mu_{\lambda}(k) = m_k(\lambda)$인 함수 $\mu_{\lambda}$를 대응시키자. [[integer-partition|수의 분할과 합성열]]의 (4)의 (i)에 의해 $k > |\lambda|$이면 $m_k(\lambda) = 0$이므로 $\mu_{\lambda} \in M$이고 $S_{\lambda} = \operatorname{supp}(\mu_{\lambda})$는 유한집합이다. 이 대응이 분할 전체에서 $M$으로의 전단사임을 보인다. 같은 항목의 (4)의 (i)에 의해 $|\lambda| = \sum_{k \in S_{\lambda}} k\, m_k(\lambda)$이므로, $\mu_{\lambda} = \mu_{\lambda'}$이면 $|\lambda| = |\lambda'|$이고 (4)의 (ii)에 의해 $\lambda = \lambda'$이다. 거꾸로 $\mu \in M$이면 $n = \sum_{k \in \operatorname{supp}(\mu)} k \mu(k)$로 두자. $k \in \operatorname{supp}(\mu)$이면 $k \le k\mu(k) \le n$이므로 $\operatorname{supp}(\mu) \subseteq \{1, \dots, n\}$이고 $\sum_{k=1}^{n} k \mu(k) = n$이다. (4)의 (ii)에 의해 $1 \le k \le n$에서 $m_k(\lambda) = \mu(k)$인 $n$의 분할 $\lambda$가 있고, $k > n$이면 양쪽이 $0$이므로 $\mu_{\lambda} = \mu$이다.

$\mu = \mu_{\lambda}$이면 $\prod_{k \in S_{\lambda}} c_{k, m_k(\lambda)} q^{k m_k(\lambda)} = c(\lambda) q^{|\lambda|}$이다([[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (4)의 (i)과 지수법칙). [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (3)의 (i)로 첨자를 바꾸면 주장을 얻는다. 빈 분할에서는 $S_{\emptyset} = \emptyset$이므로 $c(\emptyset)$은 빈 곱 $1$이다.

**2–4의 증명.** $A \subseteq \mathbb{N}$, $z \in R$이라 하자. 먼저 $k \in A$이면 모든 $m \ge 1$에서 $c_{k,m} = z^m$, $k \notin A$이면 $c_{k,m} = 0$으로 둔다. 항이 모두 $A$에 속하는 $\lambda$에서는 $c(\lambda) = \prod_{k \in S_{\lambda}} z^{m_k(\lambda)} = z^{\ell(\lambda)}$이고([[integer-partition|수의 분할과 합성열]]의 (4)의 (i)), 그렇지 않은 $\lambda$에서는 $0$인 인수가 있으므로 $c(\lambda) = 0$이다. (1)의 오른쪽의 인수는 $k \in A$이면 [[rescaling-substitution-of-power-series|q 에 cqᵏ 를 넣는 대입]]의 (2)의 (iv)에 의해 $1 + \sum_{m \ge 1} z^m q^{km} = (1 - zq^k)^{-1}$이고, $k \notin A$이면 $1$이다. $0$인 항과 $1$인 인수를 버리면([[summable-family-of-power-series|합산 가능한 멱급수의 족]]과 [[formal-infinite-product|형식적 무한곱]]의 (3)의 (ii)) 모든 항이 $A$에 속하는 분할 위의 합에 대하여
$$
\sum_{\lambda} z^{\ell(\lambda)} q^{|\lambda|} = \prod_{k \in A} (1 - zq^k)^{-1}
$$
이다. $A = \mathbb{N}$이면 $\prod_{k \ge 1} (1 - zq^k) = \prod_{i \ge 0} (1 - (zq)q^i) = (zq; q)_{\infty}$이므로 [[formal-infinite-product|형식적 무한곱]]의 (6)에 의해 (4)의 첫 등식을 얻는다.

다음으로 $k \in A$이면 $c_{k,1} = z$이고 나머지 $c_{k,m}$($m \ge 1$)은 모두 $0$으로 둔다. $c(\lambda)$는 항이 모두 $A$에 속하고 서로 다르면 $z^{\ell(\lambda)}$, 아니면 $0$이다. (1)의 오른쪽의 인수는 $k \in A$이면 $1 + zq^k$이다. 이것으로 (4)의 나머지를 얻는다.

$z = 1$로 두면 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (2)의 (ii)에 의해 왼쪽의 $n$차 계수는 해당하는 $n$의 분할의 개수이다. 이것이 (3)의 (i)과 (iii)이고, $A = \mathbb{N}$이면 (2)이다. $A = \{k \in \mathbb{N} : k \le N\}$이면 $\prod_{k \in A} (1 - q^k) = (q; q)_N$이므로 (3)의 (ii)이다.

**5의 증명.** $1 \le m < d$이면 $c_{k,m} = 1$, $m \ge d$이면 $c_{k,m} = 0$으로 둔다. $c(\lambda)$는 모든 $k$에서 $m_k(\lambda) < d$이면 $1$, 아니면 $0$이다. (1)의 오른쪽의 인수는 $\sum_{j=0}^{d-1} q^{kj}$이다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (11)의 (i)에 의해 $(1 - q^k) \sum_{j=0}^{d-1} q^{kj} = 1 - q^{kd}$이다. 이 인수들과 $1 - q^k$는 $1$과의 차가 합산 가능한 족을 이루므로 [[formal-infinite-product|형식적 무한곱]]의 (5)에 의해
$$
(q; q)_{\infty} \prod_{k \ge 1} \Bigl( \sum_{j=0}^{d-1} q^{kj} \Bigr) = (q^d; q^d)_{\infty}
$$
이다. $(q; q)_{\infty}$는 가역이다([[q-shifted-factorial|q-포흐하머 기호]]의 (3)).

**6의 증명.** $n \le 7$이면 [[integer-partition|수의 분할과 합성열]]의 (6)이다. 같은 (6)의 $P_{n,k}$(가장 큰 항이 $k$ 이하인 $n$의 분할 전체)에 대하여 $1 \le k \le n$이면 $|P_{n,k}| = |P_{n,k-1}| + |P_{n-k,k}|$이고, $k \ge n$이면 $|P_{n,k}| = \operatorname{pt}(n)$이다. $n \ge 1$이면 $|P_{n,0}| = 0$이고 $|P_{0,k}| = 1$이다. 이것으로 차례로 셈하면 다음 표를 얻는다. 오른쪽 칸은 $|P_{n,1}|, |P_{n,2}|, \dots, |P_{n,n}|$을 차례로 적은 것이다.

| $n$ | $k = 1, \dots, n$에서 $\lvert P_{n,k} \rvert$ |
|---|---|
| $1$ | $1$ |
| $2$ | $1$, $2$ |
| $3$ | $1$, $2$, $3$ |
| $4$ | $1$, $3$, $4$, $5$ |
| $5$ | $1$, $3$, $5$, $6$, $7$ |
| $6$ | $1$, $4$, $7$, $9$, $10$, $11$ |
| $7$ | $1$, $4$, $8$, $11$, $13$, $14$, $15$ |
| $8$ | $1$, $5$, $10$, $15$, $18$, $20$, $21$, $22$ |
| $9$ | $1$, $5$, $12$, $18$, $23$, $26$, $28$, $29$, $30$ |
| $10$ | $1$, $6$, $14$, $23$, $30$, $35$, $38$, $40$, $41$, $42$ |

줄마다 마지막 수가 $\operatorname{pt}(n)$이다.
:::

## 예시와 반례

:::example[항이 3 이하인 분할]
(3)의 (ii)에서 $N = 3$이면 생성함수는 $\frac{1}{(1 - q)(1 - q^2)(1 - q^3)}$입니다. 전개하면 $1 + q + 2q^2 + 3q^3 + 4q^4 + 5q^5 + 7q^6 + 8q^7 + \cdots$입니다. 증명의 표에서 $n = 3, 4, 5, 6, 7$인 줄의 셋째 수 $3, 4, 5, 7, 8$과 맞습니다.
:::

:::example[길이로 나누어 센 5의 분할]
(4)의 첫 등식에서 $R = \mathbb{Z}[z]$로 두고 $5$차 계수를 보면 $z + 2z^2 + 2z^3 + z^4 + z^5$입니다. 길이가 $1$인 분할은 $(5)$, 길이가 $2$인 것은 $(4, 1)$, $(3, 2)$, 길이가 $3$인 것은 $(3, 1^2)$, $(2^2, 1)$, 길이가 $4$와 $5$인 것은 $(2, 1^3)$과 $(1^5)$입니다. $R = \mathbb{Z}$에서 $z = 1$로 두면 합이 $7 = \operatorname{pt}(5)$이고, $z = -1$로 두면 $-1 + 2 - 2 + 1 - 1 = -1$입니다.
:::

:::example[큰 n 에서의 값]
(6)의 점화식을 프로그램으로 계산하면 $\operatorname{pt}(50) = 204226$이고 $\operatorname{pt}(100) = 190569292$입니다. 생성함수로는 $\frac{1}{(q; q)_{100}}$의 $100$차 계수를 구하면 됩니다. $100$의 분할의 항은 모두 $100$ 이하이기 때문입니다.
:::

:::counterexample[합산 가능하지 않은 무게 $q^{\ell(\lambda)}$]
분할마다 $q^{|\lambda|}$ 대신 $q^{\ell(\lambda)}$을 더하려고 하면 길이가 $1$인 분할이 $(1), (2), (3), \dots$으로 무한히 많으므로 이 족은 합산 가능하지 않습니다. 길이는 크기와 함께 $z^{\ell(\lambda)} q^{|\lambda|}$로만 셀 수 있습니다. 같은 까닭으로 (4)의 등식에서 $q$ 자리에 $1$을 넣을 수 없습니다.
:::

:::counterexample[순서를 구별하는 합]
$3 = 2 + 1 = 1 + 2$를 다르게 세면 (2)가 맞지 않습니다. $3$을 양의 정수의 열의 합으로 쓰는 방법은 $(3)$, $(2, 1)$, $(1, 2)$, $(1, 1, 1)$의 $4$가지이지만 $\operatorname{pt}(3) = 3$입니다. (1)의 곱은 항마다 몇 번 쓰는지만 고르므로 순서를 기록하지 않습니다.
:::

## 확인 질문

:::check[(5)에서 $d = 1$과 $d = 2$는 각각 무엇을 말하는가?]
$d = 1$이면 어떤 항도 쓸 수 없으므로 빈 분할만 세고, 식도 $\frac{(q; q)_{\infty}}{(q; q)_{\infty}} = 1$입니다. $d = 2$이면 항이 서로 다른 분할을 세고, 곱은 $\prod_{k \ge 1} (1 + q^k) = (-q; q)_{\infty}$로 (3)의 (iii)과 같습니다.
:::

:::check[항이 $2$와 $5$뿐인 $10$의 분할은 몇 개인가?]
$2$개입니다. $\frac{1}{(1 - q^2)(1 - q^5)} = (1 + q^2 + q^4 + \cdots)(1 + q^5 + q^{10} + \cdots)$에서 $q^{10}$은 $q^{10} \cdot 1$과 $1 \cdot q^{10}$에서 나옵니다. 앞의 것은 $(2^5)$, 뒤의 것은 $(5^2)$입니다. $q^5$을 고르면 남은 $5$는 홀수여서 $2$로 채울 수 없습니다.
:::
