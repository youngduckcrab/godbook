---
title: 일계 선형 점화식
title_en: First-Order Linear Recurrences
aliases: [1계 선형 점화식, 등차수열의 일반항, 등비수열의 일반항, 망원 합으로 푸는 점화식, first-order linear recurrence, arithmetic sequence, geometric sequence]
kind: theorem
field: combinatorics
msc: ["11B37"]
level: undergrad
summary: 체 F 의 원소 c 와 F 의 수열 (dₙ) 에 대하여 aₙ₊₁ = c aₙ + dₙ 의 해는 첫 항 a₀ 으로 하나로 정해지고 aₙ = cⁿa₀ + (k = 0 부터 n − 1 까지 cⁿ⁻¹⁻ᵏ dₖ 의 합)이다. 등비수열, 차가 주어진 수열, 상수항이 일정한 경우의 꼴을 함께 진술한다.
requires: [two-term-recurrence, recursion-theorem, mathematical-induction, prime-number, well-ordering-principle, ring, ring-basic-properties, field, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, real-number-arithmetic]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "4.2 Rate of Growth, 'Arithmetic Sequences' 소절과 그 묶음 글, source/sec_seq-growth.ptx:325–481; 'Geometric Sequences' 소절과 그 묶음 글, source/sec_seq-growth.ptx:484–600; Example 4.2.2, source/sec_seq-growth.ptx:438–480; Remark 4.2.4, source/sec_seq-growth.ptx:592–599; 4.4 Exponential Sequences, 'Summing Geometric Sequences: Multiply, Shift, and Subtract' 소절, source/sec_seq-exponential.ptx:193–370; 'The Characteristic Root Technique' 소절의 마지막 문단, source/sec_seq-exponential.ptx:618–621; 4.1 Describing Sequences, Example 4.1.12, source/sec_seq-basics.ptx:919–946; 4.1 Additional Exercises 의 4번, source/exercises/seq-basics.ptx:110–125; 4.2 Additional Exercises 의 5번, source/exercises/seq-growth.ptx:130–141; 4.1 Describing Sequences, Example 4.1.7, source/sec_seq-basics.ptx:479–525; 4.5 Proof by Induction, Practice Problems 의 5번, source/practice/seq-induction.ptx:208–262"
    checked: original
    note: "출처 4.2 는 등차수열을 '재귀적 정의 a_n = a_{n−1} + d, a_0 = a 와 닫힌 공식 a_n = a + dn' 으로, 등비수열을 'a_n = ra_{n−1}, a_0 = a 와 a_n = a·r^n' 으로 묶음 글에 적고, 등차수열의 공식은 차의 등식 n 개를 더해 지우는 망원(telescoping)으로, 등비수열의 공식은 처음 몇 항을 늘어놓는 반복(iteration)으로 보인다. 이 항목의 (2)와 (3)이 그 두 공식이고, 이 사이트는 둘을 일반형 (1)의 특수한 경우로 귀납법으로 증명한다. 출처 Remark 4.2.4 는 첫 항을 a_1 로 두는 다른 책의 공식 a + (n − 1)d, a·r^{n−1} 과 비교한다. 이 항목은 출처처럼 첫 항을 a_0 으로 둔다. 4.4 의 'Characteristic Root Technique' 소절의 마지막 문단은 a_n = 2a_{n−1} + 1 같은 비동차 점화식을 위의 망원과 반복으로만 다룬다고 적는다. (1)의 일반 공식과 (4)의 고정점 e 를 쓰는 꼴은 이 사이트가 적은 것이다. 원본 source/sec_seq-growth.ptx 의 723–985행에는 'Solving recurrence relations' 소절(a_n = 3a_{n−1} + 2 를 반복으로 푸는 예 포함)이 있으나 주석 처리되어 웹 4판에 나오지 않는다. 예시 '상수항이 일정한 점화식'의 꼴 a_{n+1} = c a_n + d 는 출처 Example 4.1.12(1, 5, 17, 53, … 의 점화식 a_n = 3a_{n−1} + 2)와 4.1 Additional Exercises 의 4번(a_n = 2a_{n−1} + 4)과 같은 꼴이고 계수가 다르다. 예시 '거듭제곱이 더해지는 점화식'은 출처 4.4 Practice Problems 의 3번(source/practice/seq-exponential.ptx:14–49, a_n = a_{n−1} + 2^n)과 같은 발상이고 c 가 1 이 아니다. 출처 4.2 Additional Exercises 의 5번은 등비수열의 공식을 망원으로 증명하게 한다. 반례 'c = 1 이고 d = 5 인 점화식의 고정점'의 점화식은 공차가 5 인 등차수열의 것이고, 출처 Example 4.2.2 가 공차 3, −7 인 등차수열의 점화식과 닫힌 공식을 구하는 것과 같은 꼴이다. 출처 4.4 'Summing Geometric Sequences' 소절은 유한 등비합을 곱해서 빼는 방법으로 구한다. 이 사이트에서 그 합은 다항식환과 체의 가환환의 유한 곱과 거듭제곱 (11)에 있다. 출처 Example 4.1.7 은 쌀알 문제의 점화식 a_n = 2a_{n−1} + 1 에서 닫힌 공식 2^n − 1 을 추측하고, 4.5 Practice Problems 의 5번은 a_n = 5a_{n−1} + 4, a_0 = 0 의 닫힌 공식이 5^n − 1 이라는 귀납법 증명을 문장 조각을 늘어놓아 완성하게 한다. 둘 다 (4)의 꼴이다(e 는 둘 다 −1 이다)."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(출처 요약이 든 주석 처리된 위치를 쓰지 않은 것 확인). 자기 검토에서 경계값에서 틀리거나 근거 없던 일반 문장 5건, 강의 소개의 거짓 문장 1건, 근거 없는 부정 주장 1건을 고쳤다."
added: 2026-12-02
---

:::statement
$F$가 [[field|체]]라 하자. $0$ 이상인 정수의 집합 $\mathbb{Z}_{\ge 0}$, $F$의 수열과 그 $n$번째 항 $a_n$, 수열의 같음은 [[two-term-recurrence|두 항으로 정하는 점화식]]의 것이다. 합의 기호 $\sum_{k=m}^{n}$과 빈 합은 [[finite-sums-in-a-ring|환의 유한 합]]의 것, 거듭제곱 $c^k$($k \ge 0$, $c^0 = 1$, $0^0 = 1$)는 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것, 정수배 $n \cdot d$는 [[ring|환]]의 것이다.

$c \in F$이고 $(d_n)_{n \ge 0}$이 $F$의 수열이라 하자. $F$의 수열 $a$가 **일계 선형 점화식**(first-order linear recurrence)
$$
a_{n+1} = c\,a_n + d_n
$$
의 **해**(solution)인 것은 정확히 $0$ 이상인 모든 정수 $n$에서 이 등식이 성립할 때이다.

1. (해의 꼴) 모든 $\alpha \in F$에 대하여 $a_0 = \alpha$인 해 $a$가 정확히 하나 있고, $0$ 이상인 모든 정수 $n$에서
   $$
   a_n = c^n \alpha + \sum_{k=0}^{n-1} c^{\,n-1-k} d_k
   $$
   이다($n = 0$이면 합은 빈 합 $0$이다).
2. (동차인 경우) 모든 $n$에서 $d_n = 0$이면, 해 $a$는 $0$ 이상인 모든 정수 $n$에서 $a_n = c^n a_0$이다.
3. ($c = 1$인 경우) $c = 1$이면, 해 $a$는 $0$ 이상인 모든 정수 $n$에서
   $$
   a_n = a_0 + \sum_{k=0}^{n-1} d_k
   $$
   이다. 특히 모든 $n$에서 $d_n = d$인 $d \in F$가 있으면 $a_n = a_0 + n \cdot d$이다.
4. (상수항이 일정하고 $c \ne 1$인 경우) $c \ne 1$이고 모든 $n$에서 $d_n = d$인 $d \in F$가 있다고 하자. $e = (1 - c)^{-1} d$로 두면 $e$는 $e = c\,e + d$인 $F$의 원소로서 하나뿐이고, 해 $a$는 $0$ 이상인 모든 정수 $n$에서
   $$
   a_n = c^n (a_0 - e) + e
   $$
   이다.
:::

:::english
Let $F$ be a field. The set $\mathbb{Z}_{\ge 0}$ of integers at least $0$, sequences in $F$ with their $n$th terms $a_n$, and equality of sequences are as in the entry on recurrences determined by two initial terms. The summation symbol $\sum_{k=m}^{n}$ and the empty sum are as in the entry on finite sums in a ring, powers $c^k$ ($k \ge 0$, $c^0 = 1$, $0^0 = 1$) as in the entry on finite products and powers in a commutative ring, and integer multiples $n \cdot d$ as in the entry on rings.

Let $c \in F$ and let $(d_n)_{n \ge 0}$ be a sequence in $F$. A sequence $a$ in $F$ is a **solution** of the **first-order linear recurrence**
$$
a_{n+1} = c\,a_n + d_n
$$
exactly when this equation holds for every integer $n \ge 0$.

1. (Form of the solutions) For every $\alpha \in F$ there is exactly one solution $a$ with $a_0 = \alpha$, and for every integer $n \ge 0$,
   $$
   a_n = c^n \alpha + \sum_{k=0}^{n-1} c^{\,n-1-k} d_k
   $$
   (for $n = 0$ the sum is the empty sum $0$).
2. (The homogeneous case) If $d_n = 0$ for all $n$, then every solution $a$ satisfies $a_n = c^n a_0$ for every integer $n \ge 0$.
3. (The case $c = 1$) If $c = 1$, then every solution $a$ satisfies, for every integer $n \ge 0$,
   $$
   a_n = a_0 + \sum_{k=0}^{n-1} d_k.
   $$
   In particular, if there is $d \in F$ with $d_n = d$ for all $n$, then $a_n = a_0 + n \cdot d$.
4. (Constant term with $c \ne 1$) Suppose $c \ne 1$ and there is $d \in F$ with $d_n = d$ for all $n$. Put $e = (1 - c)^{-1} d$. Then $e$ is the only element of $F$ with $e = c\,e + d$, and every solution $a$ satisfies, for every integer $n \ge 0$,
   $$
   a_n = c^n (a_0 - e) + e.
   $$
:::

## 직관

통장에 매달 이자가 붙고 정해진 돈이 들어오거나 나가는 경우를 생각해 봅시다. 다음 달 잔고는 이번 달 잔고에 일정한 배율 $c$를 곱하고 그달의 입출금 $d_n$을 더한 것입니다. 비유의 "배율"이 계수 $c$, "그달의 입출금"이 $d_n$이고, 첫 달의 잔고 $a_0$만 정하면 모든 달의 잔고가 정해집니다.

(1)의 공식은 이것을 펼쳐 쓴 것입니다. 처음 잔고 $a_0$은 $n$달 동안 $c$를 $n$번 곱해 $c^n a_0$이 되고, $k$번째 달의 입출금 $d_k$는 그 뒤로 $n - 1 - k$번 곱해져 $c^{n-1-k} d_k$가 됩니다. $c = 1$이면 곱해지는 것이 없으므로 입출금이 그대로 쌓이고, 이것이 (3)입니다.

(4)의 $e$는 "잔고가 $e$이면 다음 달에도 $e$"인 값, 곧 점화식의 고정점입니다. 해와 $e$의 차 $a_n - e$는 동차 점화식 $b_{n+1} = c\,b_n$을 만족하므로 한 단계마다 $c$가 곱해집니다. (4)는 $e$를 $(1 - c)^{-1}$로 정하므로 $c \ne 1$을 가정합니다. $c = 1$이면 $d \ne 0$일 때 고정점이 없고, $d = 0$일 때는 $F$의 모든 원소가 고정점입니다.

## 증명

:::idea
해가 하나뿐이라는 것은 두 항으로 정하는 점화식의 (1)이고, 공식은 $n$에 대한 귀납법으로 확인한다. (4)는 $a_n - e$가 동차 점화식의 해라는 것으로 (2)에 넘긴다.
:::

:::hint
(1)의 귀납 단계에서는 $\sum_{k=0}^{n} c^{\,n-k} d_k$의 마지막 항 $c^0 d_n = d_n$을 떼어 내고, 나머지에 $c$를 묶어 내 보라.
:::

:::hint
(4)에서 $e = c\,e + d$를 해의 점화식에서 빼면 무엇이 남는가?
:::

:::proof
증명에서 쓰는 정수의 성질 (Z1), (Z7)은 [[prime-number|소수]]와 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 것이고, $F$의 계산은 [[ring|환]]과 [[field|체]]의 정의(가환환의 결합·교환·분배법칙)와 [[ring-basic-properties|환의 기본 성질]]을 쓴다.

**(1)** 재귀 정리의 (1)에 의해 $(n, \tau) \in \mathbb{Z}_{\ge 0} \times F$에서의 값이 $c\tau + d_n$인 함수 $g$가 있다. $F$의 수열 $a$가 해인 것은 정확히 모든 $n \ge 0$에서 $a_{n+1} = g(n, a_n)$일 때이므로, [[two-term-recurrence|두 항으로 정하는 점화식]]의 (1)에 의해 $a_0 = \alpha$인 해가 정확히 하나 있다.

그 해 $a$에 대하여, $0$ 이상인 정수 $n$에 관한 명제 $S_n$ "$a_n = c^n \alpha + \sum_{k=0}^{n-1} c^{\,n-1-k} d_k$"를 시작점이 $0$인 [[mathematical-induction|수학적 귀납법]]으로 증명한다. 합의 항 $c^{\,n-1-k} d_k$는 $0 \le k \le n - 1$에서 지수 $n - 1 - k$가 $0$ 이상인 정수이므로((Z7)) 정해진다.

기초 단계: $c^0 = 1$이고 $\sum_{k=0}^{-1}$은 빈 합 $0$이므로([[finite-sums-in-a-ring|환의 유한 합]]의 (1)) 오른쪽은 $1\alpha + 0 = \alpha = a_0$이다.

귀납 단계: $S_n$이 참이라 하자. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (i)에 의해 $c\,c^n = c^{n+1}$이고 $0 \le k \le n - 1$에서 $c\,c^{\,n-1-k} = c^{\,n-k}$이다. 환의 유한 합의 (9)(분배)와 (3)에 의해
$$
\begin{aligned}
a_{n+1} &= c\,a_n + d_n \\
&= c^{n+1} \alpha + \sum_{k=0}^{n-1} c^{\,n-k} d_k + d_n
\end{aligned}
$$
이다. 한편 $c^{\,n-n} d_n = c^0 d_n = d_n$이므로 환의 유한 합의 (2)(끝항 떼기)에 의해 $\sum_{k=0}^{n} c^{\,n-k} d_k = \sum_{k=0}^{n-1} c^{\,n-k} d_k + d_n$이다. 두 식에서 $a_{n+1} = c^{n+1}\alpha + \sum_{k=0}^{(n+1)-1} c^{\,(n+1)-1-k} d_k$, 곧 $S_{n+1}$이 나온다.

**(2)** 모든 $d_k$가 $0$이면 (1)의 합의 모든 항이 $c^{\,n-1-k} 0 = 0$이므로(환의 기본 성질의 (1)) 환의 유한 합의 (6)의 (iv)에 의해 합은 $0$이고, $a_n = c^n a_0$이다.

**(3)** $c = 1$이면 가환환의 유한 곱과 거듭제곱의 (6)의 (v)에 의해 모든 $j \ge 0$에서 $1^j = 1$이므로 (1)의 공식은 $a_n = a_0 + \sum_{k=0}^{n-1} d_k$가 된다. 모든 $d_k$가 $d$이면 환의 유한 합의 (6)의 (iv)에 의해 $\sum_{k=0}^{n-1} d = ((n - 1) - 0 + 1) \cdot d = n \cdot d$이다.

**(4)** $c \ne 1$이므로 $1 - c \ne 0$이고 $(1 - c)^{-1}$이 있다([[field|체]]). $x \in F$에 대하여 $x = c\,x + d$인 것은 정확히 $x - c\,x = d$, 곧 $(1 - c)x = d$일 때이고(환의 기본 성질의 (4)), [[field|체]]의 (5)에 의해 그런 $x$는 정확히 하나 $(1 - c)^{-1} d = e$이다. 해 $a$에 대하여 $n$에서의 값이 $a_n - e$인 $F$의 수열 $b$를 두면, $0$ 이상인 모든 정수 $n$에서
$$
\begin{aligned}
b_{n+1} &= (c\,a_n + d) - (c\,e + d) \\
&= c(a_n - e) = c\,b_n
\end{aligned}
$$
이다. 따라서 $b$는 모든 $d_n$이 $0$인 일계 선형 점화식의 해이고, (2)에 의해 $b_n = c^n b_0 = c^n(a_0 - e)$이다. 곧 $a_n = c^n(a_0 - e) + e$이다.
:::

## 예시와 반례

:::example[상수항이 일정한 점화식]
$F = \mathbb{R}$([[field|체]]의 (4))에서 $a_{n+1} = 4a_n - 6$, $a_0 = 1$인 해를 구해 봅시다. $c = 4 \ne 1$, $d = -6$이므로 (4)의 $e$는 $(1 - 4)^{-1}(-6) = 2$이고, 실제로 $4 \cdot 2 - 6 = 2$입니다. 따라서
$$
a_n = 4^n(1 - 2) + 2 = 2 - 4^n
$$
입니다. 점화식으로 계산한 처음 항 $1, -2, -14, -62$($a_1 = 4 - 6$, $a_2 = -8 - 6$, $a_3 = -56 - 6$)는 $2 - 1$, $2 - 4$, $2 - 16$, $2 - 64$와 같습니다. 정수끼리의 계산은 실수로서의 계산과 같습니다([[real-number-arithmetic|실수의 계산 법칙]]의 (K7)).
:::

:::example[거듭제곱이 더해지는 점화식]
$F = \mathbb{R}$에서 $a_{n+1} = 2a_n + 2^n$, $a_0 = 1$이면 $c = 2$, $d_k = 2^k$이고, (1)의 합의 항은 지수법칙(가환환의 유한 곱과 거듭제곱의 (6)의 (ii))에 의해 $2^{\,n-1-k} \cdot 2^k = 2^{n-1}$로 모두 같습니다($n \ge 1$). 환의 유한 합의 (6)의 (iv)에 의해 $n \ge 1$에서
$$
a_n = 2^n + n \cdot 2^{n-1}
$$
입니다. $a_1 = 3$, $a_2 = 8$, $a_3 = 20$, $a_4 = 48$이고, 점화식으로도 $a_2 = 2 \cdot 3 + 2$, $a_3 = 2 \cdot 8 + 4$, $a_4 = 2 \cdot 20 + 8$로 같습니다.
:::

:::counterexample[c = 1 이고 d = 5 인 점화식의 고정점]
$F = \mathbb{R}$에서 $a_{n+1} = a_n + 5$이면 $c = 1$이므로 (4)를 쓸 수 없습니다. 실제로 $x = x + 5$인 실수 $x$가 있다면 양변에서 $x$를 빼 $0 = 5$가 되므로 그런 $x$는 없습니다. 이 점화식의 해는 (3)에 의해 $a_n = a_0 + n \cdot 5$로, 고정점 없이 한결같이 $5$씩 커집니다.
:::

## 확인 질문

:::check[$a_{n+1} = -a_n + 2$, $a_0 = 0$인 실수의 수열의 일반항은?]
$c = -1 \ne 1$, $d = 2$이므로 $e = (1 - (-1))^{-1} \cdot 2 = 1$이고, (4)에 의해 $a_n = (-1)^n(0 - 1) + 1 = 1 - (-1)^n$입니다. 항은 $0, 2, 0, 2, \dots$로 번갈아 나옵니다.
:::

:::check[$c = 0$이면 (1)의 공식은 어떻게 되는가?]
$n \ge 1$이면 $0^n = 0$이고, 합의 항 $0^{\,n-1-k} d_k$는 $k = n - 1$일 때만 $0^0 d_{n-1} = d_{n-1}$이고 나머지는 $0$입니다. 따라서 $n \ge 1$에서 $a_n = d_{n-1}$로, 점화식 $a_{n+1} = d_n$을 그대로 읽은 것과 같습니다. $0^0 = 1$이라는 약속이 여기서 쓰입니다.
:::
