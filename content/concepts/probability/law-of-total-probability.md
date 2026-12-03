---
title: 전확률 공식과 곱셈 규칙
title_en: Law of Total Probability and Multiplication Rule
aliases: [전확률 공식, 곱셈 규칙, 확률의 곱셈 정리, 연쇄 규칙, law of total probability, multiplication rule, chain rule for probability]
kind: theorem
field: probability
msc: ["60A05"]
level: undergrad
summary: 두 사건의 교집합의 확률이 한 사건의 확률과 그 사건이 주어졌을 때의 조건부 확률의 곱이라는 곱셈 규칙과 그 여러 사건판, 그리고 표본공간을 서로소인 조각(유한 개, 가산 개, 함수의 값으로 나눈 조각)으로 나누었을 때 사건의 확률이 조각의 확률과 조각이 주어졌을 때의 조건부 확률의 곱의 합이라는 전확률 공식을 증명한다.
requires: [set, subset, set-operations, function, mathematical-induction, real-number-arithmetic, order-properties-of-reals, sequence, sum-of-a-series, finite-sum-of-reals, finite-product-of-reals, extended-nonnegative-reals, sequence-of-sets, sum-of-nonnegative-terms-over-a-set, discrete-probability-space, properties-of-probability, conditional-probability]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 1.2절 Discrete Probability Distributions, 소절 Properties 의 Theorem 1.3 (p.23); 4.1절 Discrete Conditional Probability, Example 4.5 (p.135), 소절 Bayes Probabilities (p.136), Theorem 4.1 의 증명 (p.140), 소절 Bayes' Formula 의 식 (4.2), (4.3) (p.146); 역사 (p.148–149); 4.1절 연습문제 13 (p.151), 14, 16, 21, 22 (p.152), 49, 51 (p.159); 7.1절 Sums of Discrete Random Variables (p.285)
    checked: original
    note: "(1)의 첫 등식은 출처 p.146 의 식 (4.2) P(H_i ∩ E) = P(H_i)P(E|H_i) 이고, 출처 Theorem 4.1 의 증명(p.140)도 P(E ∩ F) = P(E|F)P(F) 를 쓴다. (4)는 출처 p.146 이 서로소이고 합집합이 Ω 인 '가설' H_1, …, H_m 에 대해 Theorem 1.3(p.23)의 분할 공식 P(E) = Σ P(H_i ∩ E) 에 식 (4.2)를 넣어 얻는 식 (4.3)이다. 출처는 이 두 식에 이름을 붙이지 않는다('total probability', 'multiplication rule', 'product rule' 은 책 전체에서 0건이고, 'chain rule' 은 미분의 연쇄법칙 두 곳뿐이다). 출처는 식 (4.3)을 쓸 때 P(H_i) > 0 을 따로 적지 않고(P(E|H_i) 는 P(H_i) > 0 일 때만 정해진다), (4)–(6)은 확률이 0 인 조각에 0 을 붙인 수 c_n 으로 이 가정을 없앴다. (2)의 n = 3 인 경우는 출처 연습문제 16(p.152)이다(출처는 A, B, C 가 모두 양의 확률을 갖고 P(A ∩ B) > 0 이라 둔다). (5)의 가산 개의 조각과 (6)의 함수로 나눈 조각은 출처에서 진술로 찾지 못했다(검색어 'total probability', 'pairwise disjoint', 'disjoint events', 'Theorem 1.3', 'Equation 4.2', '(4.2)', 'P (E|H', 'hypothes' 로 책 전체를 찾았고, 4.1절의 연습문제 1–63 을 처음부터 읽었다). 가장 가까운 것은 출처 7.1절(p.285)이 사건 Z = z 를 정수 k 마다의 서로소인 사건 (X = k) 와 (Y = z − k) 의 교집합으로 나누어 무한 합을 쓰는 곳이다. 출처 연습문제 51(p.159)은 (3)의 두 조각으로 보이는 부등식이다. 출처의 두 단계 실험(Example 4.5, p.135, 소절 Bayes Probabilities, p.136)은 나무의 가지에 붙인 수를 조건부 확률로 읽고 검은 공의 확률을 (1/2)(2/5) + (1/2)(1/2) = 9/20 으로 계산하는데, 예시 '동전을 고른 뒤 던지는 두 단계 실험'은 같은 발상이고, 연습문제 49(p.159)도 항아리를 고른 뒤 그 안의 치우친 동전을 던진다. 확인 질문 '$P(A_1) = 1/2$, $P(A_2 \\mid A_1) = 1/3$, $P(A_3 \\mid A_1 \\cap A_2) = 3/4$이면 세 사건이 모두 일어날 확률은?'은 출처 연습문제 16 의 등식을 쓰는 것이고, 연습문제 14(p.152)는 P(B̃) 와 P(A|B) 에서 (1)로 P(A ∩ B) 를 구하게 한다. 연습문제 13(p.151)의 '둘째로 뽑은 카드가 빨강일 확률'은 (3)으로 푸는 문제이다. 연습문제 21(p.152)은 브리지에서 네 사람이 에이스를 하나씩 받을 확률을 (3/4)(1/2)(1/4) 의 곱으로 구한 논증이 맞는지 묻는데, 이것은 (2)의 꼴의 곱이다. 연습문제 22(p.152)는 65 개의 동전 가운데 하나를 골라 던지는 두 단계 실험으로, 예시 '동전을 고른 뒤 던지는 두 단계 실험'과 같은 발상이다. 역사 절은 출처 p.148–149 에 인용된 de Moivre 의 문장에 따른다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(확률 0 인 조각의 경계, 진술 번호로 올린 c_n). 자기 검토에서 쪽 1건, 빠진 겹침 5건, 증명 속 문장에 기대던 인용 1건, 단원 글의 거짓 문장 1건을 고쳤다."
added: 2026-12-02
---

:::statement
이산 확률공간, 사건, 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고 조건부 확률 $P(E \mid F)$는 [[conditional-probability|조건부 확률]]의 것이다. 집합열, 서로소, $\bigcup_{n=1}^{N} A_n$, $\bigcup_{n=1}^{\infty} A_n$, $\bigcap_{k=1}^{n} A_k$는 [[sequence-of-sets|집합열]]의 것이고, 급수의 수렴과 합 $\sum_{n=1}^{\infty}$는 [[sum-of-a-series]]의 것이며, 실수의 유한 합 $\sum_{n=1}^{N}$은 [[finite-sum-of-reals]]의 것이다. 길이 $n$인 실수의 열의 곱 $c_1 c_2 \cdots c_n$은 [[finite-product-of-reals|실수의 유한 곱]]의 것이고, 집합 위의 $0$ 이상인 항의 합 $\sum_{i \in I}$는 [[sum-of-nonnegative-terms-over-a-set]]의 것이다.

다음이 성립한다. 아래에서 $(\Omega, m)$은 이산 확률공간, $P$는 그 확률이고 $E$, $F$는 사건이다.

1. (곱셈 규칙) $P(F) > 0$이면 $P(E \cap F) = P(F)\,P(E \mid F)$이다. $P(E) > 0$이면 $P(E \cap F) = P(E)\,P(F \mid E)$이다. $P(F) = 0$이면 $P(E \cap F) = 0$이다.
2. (여러 사건의 곱셈 규칙) $(A_k)$를 $\Omega$의 집합열이라 하고 자연수 $k$마다 $B_k = \bigcap_{j=1}^{k} A_j$로 두자. $n$이 자연수이고, $n \ge 2$이면 $P(B_{n-1}) > 0$이라 하자. 그러면 $1 \le k \le n - 1$인 모든 정수 $k$에서 $P(B_k) > 0$이고, $c_1 = P(A_1)$, $2 \le k \le n$에서 $c_k = P(A_k \mid B_{k-1})$로 정한 길이 $n$인 실수의 열에 대하여
   $$
   P(B_n) = c_1 c_2 \cdots c_n
   $$
   이다. 특히 $P(A_1 \cap A_2) > 0$이면
   $$
   \begin{aligned}
   &P\bigl( (A_1 \cap A_2) \cap A_3 \bigr) \\
   &\quad = P(A_1)\,P(A_2 \mid A_1) \\
   &\qquad \cdot P(A_3 \mid A_1 \cap A_2)
   \end{aligned}
   $$
   이다.
3. (두 조각의 전확률 공식) $0 < P(F) < 1$이고 $G = \Omega - F$이면 $P(G) > 0$이고
   $$
   \begin{aligned}
   P(E) &= P(F)\,P(E \mid F) \\
   &\quad + P(G)\,P(E \mid G)
   \end{aligned}
   $$
   이다.
4. (유한 개의 조각의 전확률 공식) $N$을 자연수, $(A_n)$을 $\Omega$의 집합열이라 하고, $1 \le n \le N$, $1 \le k \le N$, $n \ne k$인 모든 정수 $n$, $k$에서 $A_n \cap A_k = \emptyset$이며 $\bigcup_{n=1}^{N} A_n = \Omega$라 하자. 자연수 $n$마다 $P(A_n) > 0$이면 $c_n = P(A_n)\,P(E \mid A_n)$, $P(A_n) = 0$이면 $c_n = 0$으로 두면, 모든 $n$에서 $c_n = P(E \cap A_n)$이고
   $$
   P(E) = \sum_{n=1}^{N} c_n
   $$
   이다. 특히 $1 \le n \le N$인 모든 $n$에서 $P(A_n) > 0$이면 $P(E) = \sum_{n=1}^{N} P(A_n)\,P(E \mid A_n)$이다.
5. (가산 개의 조각의 전확률 공식) $(A_n)$이 $\Omega$의 서로소인 집합열이고 $\bigcup_{n=1}^{\infty} A_n = \Omega$이면, (4)와 같이 정한 $c_n$에 대하여 모든 $n$에서 $c_n = P(E \cap A_n)$이고, $n$번째 항이 $c_n$인 수열의 급수는 수렴하며 $P(E) = \sum_{n=1}^{\infty} c_n$이다.
6. (함수의 값으로 나눈 조각의 전확률 공식) $I$를 집합, $p : \Omega \to I$를 함수라 하고 $i \in I$마다 $A_i = \{\omega \in \Omega : p(\omega) = i\}$로 두자. $P(A_i) > 0$이면 $c_i = P(A_i)\,P(E \mid A_i)$, $P(A_i) = 0$이면 $c_i = 0$으로 두면, 모든 $i \in I$에서 $c_i = P(E \cap A_i)$이고
   $$
   P(E) = \sum_{i \in I} c_i
   $$
   이다. 오른쪽은 $i$에서의 값이 $c_i$인 함수 $I \to [0, \infty)$의 합이고, $I$는 가산집합이 아니어도 된다.
:::

:::english
Discrete probability spaces, events, and the probability $P$ are as in the entry on discrete probability spaces, and the conditional probability $P(E \mid F)$ is as in the entry on conditional probability. Sequences of sets, pairwise disjointness, $\bigcup_{n=1}^{N} A_n$, $\bigcup_{n=1}^{\infty} A_n$, and $\bigcap_{k=1}^{n} A_k$ are as in the entry on sequences of sets; convergence and sums $\sum_{n=1}^{\infty}$ of series are as in the entry on sums of series; and finite sums $\sum_{n=1}^{N}$ of reals are as in the entry on finite sums of reals. The product $c_1 c_2 \cdots c_n$ of a sequence of reals of length $n$ is as in the entry on finite products of reals, and sums $\sum_{i \in I}$ of nonnegative terms over a set are as in the entry of that name.

The following hold. Below, $(\Omega, m)$ is a discrete probability space, $P$ its probability, and $E$, $F$ are events.

1. (Multiplication rule) If $P(F) > 0$, then $P(E \cap F) = P(F)\,P(E \mid F)$. If $P(E) > 0$, then $P(E \cap F) = P(E)\,P(F \mid E)$. If $P(F) = 0$, then $P(E \cap F) = 0$.
2. (Multiplication rule for several events) Let $(A_k)$ be a sequence of subsets of $\Omega$, and for each natural number $k$ put $B_k = \bigcap_{j=1}^{k} A_j$. Let $n$ be a natural number, and if $n \ge 2$ assume $P(B_{n-1}) > 0$. Then $P(B_k) > 0$ for every integer $k$ with $1 \le k \le n - 1$, and for the sequence of reals of length $n$ given by $c_1 = P(A_1)$ and $c_k = P(A_k \mid B_{k-1})$ for $2 \le k \le n$,
   $$
   P(B_n) = c_1 c_2 \cdots c_n.
   $$
   In particular, if $P(A_1 \cap A_2) > 0$, then
   $$
   \begin{aligned}
   &P\bigl( (A_1 \cap A_2) \cap A_3 \bigr) \\
   &\quad = P(A_1)\,P(A_2 \mid A_1) \\
   &\qquad \cdot P(A_3 \mid A_1 \cap A_2).
   \end{aligned}
   $$
3. (Law of total probability with two pieces) If $0 < P(F) < 1$ and $G = \Omega - F$, then $P(G) > 0$ and
   $$
   \begin{aligned}
   P(E) &= P(F)\,P(E \mid F) \\
   &\quad + P(G)\,P(E \mid G).
   \end{aligned}
   $$
4. (Law of total probability with finitely many pieces) Let $N$ be a natural number and $(A_n)$ a sequence of subsets of $\Omega$ such that $A_n \cap A_k = \emptyset$ for all integers $n$, $k$ with $1 \le n \le N$, $1 \le k \le N$, $n \ne k$, and $\bigcup_{n=1}^{N} A_n = \Omega$. For each natural number $n$, put $c_n = P(A_n)\,P(E \mid A_n)$ if $P(A_n) > 0$ and $c_n = 0$ if $P(A_n) = 0$. Then $c_n = P(E \cap A_n)$ for every $n$, and
   $$
   P(E) = \sum_{n=1}^{N} c_n.
   $$
   In particular, if $P(A_n) > 0$ for all $n$ with $1 \le n \le N$, then $P(E) = \sum_{n=1}^{N} P(A_n)\,P(E \mid A_n)$.
5. (Law of total probability with countably many pieces) If $(A_n)$ is a pairwise disjoint sequence of subsets of $\Omega$ with $\bigcup_{n=1}^{\infty} A_n = \Omega$, then for $c_n$ defined as in (4), $c_n = P(E \cap A_n)$ for every $n$, the series of the sequence with $n$-th term $c_n$ converges, and $P(E) = \sum_{n=1}^{\infty} c_n$.
6. (Law of total probability with pieces given by the values of a function) Let $I$ be a set, $p : \Omega \to I$ a function, and $A_i = \{\omega \in \Omega : p(\omega) = i\}$ for $i \in I$. Put $c_i = P(A_i)\,P(E \mid A_i)$ if $P(A_i) > 0$ and $c_i = 0$ if $P(A_i) = 0$. Then $c_i = P(E \cap A_i)$ for every $i \in I$, and
   $$
   P(E) = \sum_{i \in I} c_i.
   $$
   The right side is the sum of the function $I \to [0, \infty)$ whose value at $i$ is $c_i$, and $I$ need not be countable.
:::

## 직관

곱셈 규칙 (1)은 조건부 확률의 정의를 거꾸로 읽은 것입니다. "$F$가 일어나고 $E$도 일어날 확률"은 "$F$가 일어날 확률"에 "$F$가 일어났을 때 $E$가 일어날 확률"을 곱한 것입니다. 두 단계로 이루어진 실험에서 첫 단계의 확률과, 첫 단계의 결과를 안 뒤의 둘째 단계의 확률을 곱해 결과의 확률을 얻는 일이 이것입니다. 단계가 여럿이면 곱을 이어 갑니다((2)).

전확률 공식은 표본공간을 서로 겹치지 않는 조각으로 나누어 놓고, 조각마다 "그 조각에 있을 확률"과 "그 조각에 있을 때 $E$일 확률"을 곱해 더하는 것입니다. 학교의 반마다 안경 쓴 학생의 비율을 알고 반마다 학생이 전체에서 차지하는 비율을 알면, 두 비율을 반마다 곱해 더한 것이 학교 전체에서 안경 쓴 학생의 비율인 것과 같습니다. 반은 조각에, 반의 비율은 $P(A_n)$에, 반 안의 안경 비율은 $P(E \mid A_n)$에 해당합니다.

확률이 $0$인 조각에서는 조건부 확률이 정해지지 않지만, 그런 조각은 $E$와의 교집합의 확률도 $0$이므로 더할 것이 없습니다. (4)–(6)의 $c_n$은 그런 조각에 $0$을 붙여 이 경우를 따로 말하지 않아도 되게 한 것입니다.

## 증명

:::idea
(1)은 조건부 확률의 정의에 $P(F)$를 곱한 것이다. (2)는 $B_{k+1} = B_k \cap A_{k+1}$에 (1)을 쓰는 귀납이고, 전확률 공식은 [[properties-of-probability|확률의 기본 성질]]의 분할 공식의 각 항 $P(E \cap A_n)$을 (1)로 바꾼 것이다.
:::

:::hint
$P(A_n) = 0$이면 $E \cap A_n \subseteq A_n$이므로 $P(E \cap A_n)$도 $0$이다.
:::

:::hint
(6)에서는 $P(E)$를 질량의 합으로 쓰고, $E$의 결과 $\omega$를 $p(\omega)$의 값에 따라 조각으로 나누어 더한다.
:::

:::proof
[[properties-of-probability]]의 번호를 "기본 성질의 (1)"처럼, [[discrete-probability-space]]의 번호를 "확률공간의 (1)"처럼 쓴다. 확률은 확률공간의 (1)에 의해 $0$ 이상 $1$ 이하인 실수이다. 두 집합의 교집합에서 $X \cap Y = Y \cap X$이고 $X \cap Y \subseteq X$인 것은 [[set-operations|교집합]]의 정의에 의한다.

**1의 증명.** $P(F) > 0$이면 조건부 확률의 정의에 의해 $P(E \mid F) = P(E \cap F)\,P(F)^{-1}$이므로, [[real-number-arithmetic]]의 (K1), (K2), (K8)의 (iii), (K4)에 의해 $P(F)\,P(E \mid F) = P(E \cap F)$이다. $P(E) > 0$이면 같은 방법으로 $P(E)\,P(F \mid E) = P(F \cap E) = P(E \cap F)$이다. $P(F) = 0$이면 $E \cap F \subseteq F$이므로 기본 성질의 (1)에 의해 $0 \le P(E \cap F) \le P(F) = 0$이고, [[order-properties-of-reals]]의 (1)의 (ii)에 의해 $P(E \cap F) = 0$이다.

**2의 증명.** [[sequence-of-sets|집합열]]의 (3)에 의해 $B_1 = A_1$이고 모든 자연수 $k$에서 $B_{k+1} = B_k \cap A_{k+1}$이며, $k$번째 항이 $B_k$인 집합열은 감소한다. 그래서 그 항목의 (6)에 의해 $k \le l$인 자연수 $k$, $l$에서 $B_l \subseteq B_k$이다.

먼저 첫 문장을 보인다. $n \ge 2$이고 $1 \le k \le n - 1$이면 $B_{n-1} \subseteq B_k$이므로 기본 성질의 (1)에 의해 $P(B_k) \ge P(B_{n-1}) > 0$이다. 그래서 $2 \le k \le n$에서 $k - 1 \le n - 1$이므로 $P(B_{k-1}) > 0$이고 $c_k$가 정해진다.

$n = 1$이면 [[finite-product-of-reals|실수의 유한 곱]]의 (1)에 의해 길이 $1$인 열의 곱은 $c_1 = P(A_1) = P(B_1)$이다. $n \ge 2$에서는 다음 명제 $S(n)$을 $n$에 대한 귀납법([[mathematical-induction]]의 시작점이 $2$인 꼴)으로 보인다: "$P(B_{n-1}) > 0$이면 $P(B_n) = c_1 \cdots c_n$이다."

- $n = 2$: $P(A_1) = P(B_1) > 0$이므로 (1)($E = A_2$, $F = A_1$)에 의해 $P(B_2) = P(A_2 \cap A_1) = P(A_1)\,P(A_2 \mid A_1) = c_1 c_2$이다. 마지막 등호는 유한 곱의 (1)이다.
- $S(n)$이 참이라 하고 $P(B_n) > 0$이라 하자. 그러면 $P(B_{n-1}) \ge P(B_n) > 0$이므로 $S(n)$에 의해 $P(B_n) = c_1 \cdots c_n$이다. (1)($E = A_{n+1}$, $F = B_n$)과 유한 곱의 (1)에 의해
  $$
  \begin{aligned}
  &P(B_{n+1}) \\
  &\qquad = P(A_{n+1} \cap B_n) \\
  &\qquad = P(B_n)\,P(A_{n+1} \mid B_n) \\
  &\qquad = (c_1 \cdots c_n)\,c_{n+1} \\
  &\qquad = c_1 \cdots c_{n+1}
  \end{aligned}
  $$
  이다. 그래서 $S(n + 1)$이 참이다.

마지막 문장은 $n = 3$인 경우이다. 이때 $B_2 = A_1 \cap A_2$, $B_3 = (A_1 \cap A_2) \cap A_3$이고 $c_1 c_2 c_3 = (c_1 c_2) c_3$이다(유한 곱의 (1)).

**3의 증명.** 기본 성질의 (2)에 의해 $P(G) = 1 - P(F)$이고, $P(F) < 1$이므로 [[order-properties-of-reals]]의 (3)의 (i)에 의해 이것은 양수이다. $E \subseteq \Omega$이므로 $E - F = E \cap G$이다(원소마다 [[set-operations|차집합]]의 정의로 확인된다). 기본 성질의 (4)의 첫 등식과 (1)에 의해
$$
\begin{aligned}
P(E) &= P(E \cap F) + P(E \cap G) \\
&= P(F)\,P(E \mid F) \\
&\quad + P(G)\,P(E \mid G)
\end{aligned}
$$
이다.

**4의 증명.** 자연수 $n$마다 $c_n = P(E \cap A_n)$이다: $P(A_n) > 0$이면 (1)의 첫 문장, $P(A_n) = 0$이면 (1)의 마지막 문장에 의한다. 기본 성질의 (6)의 (i)에 의해 $P(E) = \sum_{n=1}^{N} P(E \cap A_n)$이고, 두 합은 항이 모두 같으므로 같은 수이다. 마지막 문장은 그 경우 $c_n = P(A_n)\,P(E \mid A_n)$이기 때문이다.

**5의 증명.** (4)의 증명처럼 모든 $n$에서 $c_n = P(E \cap A_n)$이다. 기본 성질의 (6)의 (ii)에 의해 $n$번째 항이 $P(E \cap A_n)$인 수열, 곧 $n$번째 항이 $c_n$인 수열의 급수는 수렴하고 그 합이 $P(E)$이다.

**6의 증명.** (4)의 증명처럼 모든 $i \in I$에서 $c_i = P(E \cap A_i)$이고, 이것은 $0$ 이상인 실수이다. $P(E) = \sum_{\omega \in E} m(\omega)$에 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (8)을 $p$의 $E$로의 제한 $E \to I$에 쓰면, $i \in I$에서의 조각은 $\{\omega \in E : p(\omega) = i\} = E \cap A_i$이므로
$$
\begin{aligned}
P(E) &= \sum_{i \in I} \sum_{\omega \in E \cap A_i} m(\omega) \\
&= \sum_{i \in I} P(E \cap A_i) = \sum_{i \in I} c_i
\end{aligned}
$$
이다. 둘째와 셋째 등호는 $i$에서의 값이 같은 두 함수 $I \to [0, \infty]$의 합이 같다는 것이다. 그 항목의 (8)은 $I$가 가산일 것을 요구하지 않는다.
:::

## 예시와 반례

:::example[동전을 고른 뒤 던지는 두 단계 실험]
고르게 만든 동전과 앞면이 나올 확률이 $3/4$인 동전 가운데 하나를 같은 확률로 고른 뒤 한 번 던지는 실험을 $\Omega = \{1, 2\} \times \{0, 1\}$(첫 성분은 고른 동전, 둘째 성분은 앞면이면 $1$) 위의
$$
\begin{gathered}
m(1, 1) = m(1, 0) = \tfrac{1}{4}, \\
m(2, 1) = \tfrac{3}{8}, \quad m(2, 0) = \tfrac{1}{8}
\end{gathered}
$$
로 나타냅시다. 값이 $0$ 이상이고 합이 $1$이므로 [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 이산 확률공간입니다. $A_1 = \{1\} \times \{0, 1\}$, $A_2 = \{2\} \times \{0, 1\}$, $E = \{(1, 1), (2, 1)\}$이라 하면 $P(A_1) = P(A_2) = 1/2$, $P(E \mid A_1) = (1/4)/(1/2) = 1/2$, $P(E \mid A_2) = (3/8)/(1/2) = 3/4$입니다. 질량을 "첫 단계의 확률 × 둘째 단계의 확률"로 주었더니 둘째 단계의 확률이 조건부 확률로 돌아옵니다. $\Omega - A_1 = A_2$이므로 (3)($F = A_1$, $G = A_2$)에 의해
$$
P(E) = \tfrac{1}{2} \cdot \tfrac{1}{2} + \tfrac{1}{2} \cdot \tfrac{3}{4} = \tfrac{5}{8}
$$
이고, 이것은 $m(1, 1) + m(2, 1) = 1/4 + 3/8$과 같습니다.
:::

:::counterexample[조각들이 표본공간을 덮지 않는 예]
$\Omega = \{1, 2, 3\}$ 위의 균등 확률공간에서 $A_1 = \{1\}$, $A_2 = \{2\}$는 서로소이지만 $A_1 \cup A_2 \ne \Omega$입니다. $E = \Omega$이면 $P(A_1)\,P(E \mid A_1) + P(A_2)\,P(E \mid A_2) = 1/3 + 1/3 = 2/3$이지만 $P(E) = 1$입니다. 합집합이 $\Omega$라는 (4)의 가정을 빼면 등식이 성립하지 않을 수 있습니다. 결과 $3$에 있는 확률이 어느 조각에도 세어지지 않았습니다.
:::

## 역사와 맥락

Grinstead 와 Snell 은 de Moivre 의 *The Doctrine of Chances*에서 다음 내용을 인용합니다. 종속인 두 사건이 함께 일어날 확률은 한 사건이 일어날 확률과, 그 사건이 일어났다고 볼 때 다른 사건이 일어날 확률의 곱이고, 같은 규칙이 몇 개의 사건으로든 이어진다는 것입니다. 이것이 (1)과 (2)의 내용입니다. 그들은 de Moivre 가 되돌려 넣는 뽑기와 되돌려 넣지 않는 뽑기로, 서로 관계없는 두 사건이 함께 일어날 확률이 두 확률의 곱이라는 것과 종속인 사건에 대한 이 규칙을 보였다고 적고 있습니다.

## 확인 질문

:::check[$P(A_1) = 1/2$, $P(A_2 \mid A_1) = 1/3$, $P(A_3 \mid A_1 \cap A_2) = 3/4$이면 세 사건이 모두 일어날 확률은?]
(1)에 의해 $P(A_1 \cap A_2) = (1/2)(1/3) = 1/6$이고, 이것은 양수이므로 (1)을 한 번 더 쓰면 $P\bigl((A_1 \cap A_2) \cap A_3\bigr) = (1/6)(3/4) = 1/8$입니다. (2)의 마지막 등식의 오른쪽 $(1/2)(1/3)(3/4)$와 같습니다.
:::

:::check[$P(F) = 3/10$, $P(E \mid F) = 1/2$, $P(E \mid \Omega - F) = 1/5$이면 $P(E)$는?]
$P(\Omega - F) = 7/10$이므로 (3)($G = \Omega - F$)에 의해 $P(E) = (3/10)(1/2) + (7/10)(1/5) = 3/20 + 7/50 = 29/100$입니다.
:::
