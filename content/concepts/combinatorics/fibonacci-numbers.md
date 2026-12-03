---
title: 피보나치 수
title_en: Fibonacci Numbers
aliases: [피보나치 수열, 카시니 항등식, 피보나치 수의 덧셈 공식, Fibonacci sequence, Cassini's identity, addition formula for Fibonacci numbers]
kind: definition
field: combinatorics
msc: ["11B39"]
level: undergrad
summary: F₀ = 0, F₁ = 1, Fₙ₊₂ = Fₙ₊₁ + Fₙ 으로 정한 정수의 수열이다. 처음 값, 증가, 부분합 F₀ + ⋯ + Fₙ = Fₙ₊₂ − 1, 덧셈 공식, 카시니 항등식, 이웃한 두 항이 서로소라는 것, 실수의 수열로 본 꼴을 함께 진술한다.
requires: [two-term-recurrence, recursion-theorem, mathematical-induction, prime-number, well-ordering-principle, even-and-odd, ring, ring-examples, field, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, divisibility, greatest-common-divisor, real-number-arithmetic]
sources:
  - ref: levin-discrete-mathematics
    loc: "4.1 Describing Sequences, 'Common Sequences' 묶음 글, source/sec_seq-basics.ptx:597–649; 4.4 Exponential Sequences, 'Section Preview' 소절, source/sec_seq-exponential.ptx:56–66; 'The Characteristic Root Technique' 소절, source/sec_seq-exponential.ptx:512–523; 4.1 Additional Exercises 의 2번, source/exercises/seq-basics.ptx:43–82; 4.5 Proof by Induction, Additional Exercises 의 5번, source/exercises/seq-induction.ptx:203–237, 7번, source/exercises/seq-induction.ptx:278–289; 4.6 Strong Induction, Additional Exercises 의 7번, source/exercises/seq-strong-induction.ptx:135–192; 0.2 Discrete Structures, source/sec_intro-structures.ptx:259, 317–320; 4.5 Proof by Induction, Practice Problems 의 7번, source/practice/seq-induction.ptx:326–386"
    checked: original
    note: "출처 4.1 의 'Common Sequences' 묶음 글은 피보나치 수를 F_n = F_{n−1} + F_{n−2}, F_1 = F_2 = 1 로 정의하고(F_0 이 없다), 0.2 절도 (f_n)_{n≥1} 을 f_1 = f_2 = 1 로 쓴다. 같은 책의 4.4 'The Characteristic Root Technique' 소절, 4.1 Additional Exercises 의 2번, 4.5 Additional Exercises 의 7번은 F_0 = 0, F_1 = 1 로 시작한다. 두 정의는 n ≥ 1 에서 같은 값을 준다(F_1 = 1, F_2 = 1 이고 점화식이 같다). 이 항목은 F_0 = 0, F_1 = 1 을 쓴다. 출처는 피보나치 수가 수열 하나를 정한다는 것을 재귀적 정의로 받아들이고, 이 항목은 두 항으로 정하는 점화식의 (2)로 정당화한다. (3)의 부분합 공식은 출처 4.1 Additional Exercises 의 2번(추측)과 4.5 Additional Exercises 의 7번(귀납법으로 증명)의 내용이고, 4.5 Practice Problems 의 7번도 n ≥ 1 에서 1 + 1 + 2 + 3 + 5 + ⋯ + F_n = F_{n+2} − 1 의 귀납법 증명을 문장 조각을 늘어놓아 완성하게 하며, 4.5 Additional Exercises 의 5번은 짝수 번째 항의 합 F_0 + F_2 + ⋯ + F_{2n} = F_{2n+1} − 1 을 증명하게 한다. (4)의 덧셈 공식은 출처 4.6 Additional Exercises 의 7번이 F_mF_n + F_{m+1}F_{n+1} = F_{m+n+1} 로 적고 이중 귀납법으로 증명하게 하는 것과 같은 식이다. 확인 질문 '$F_5$와 $F_6$으로 $F_{11}$을 구하면?'은 그 연습문제가 m = n 으로 얻는 F_n² + F_{n+1}² = F_{2n+1} 의 n = 5 인 경우이다. 출처 4.4 의 'Section Preview' 소절은 피보나치 수열 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55 와 그 차의 수열을 늘어놓는다. 예시 '처음 열세 개의 피보나치 수'의 표는 그 나열과 같은 수를 F_12 까지 늘린 것이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(출처 요약이 든 주석 처리된 위치를 쓰지 않은 것 확인). 자기 검토에서 경계값에서 틀리거나 근거 없던 일반 문장 5건, 강의 소개의 거짓 문장 1건, 근거 없는 부정 주장 1건을 고쳤다."
added: 2026-12-02
---

:::statement
$0$ 이상인 정수의 집합 $\mathbb{Z}_{\ge 0}$과 함수 $x : \mathbb{Z}_{\ge 0} \to X$의 값 $x_n$은 [[two-term-recurrence|두 항으로 정하는 점화식]]의 것이다. 환 $\mathbb{Z}$는 [[ring-examples|환의 예]]의 (1)의 것이고, 합의 기호 $\sum_{k=m}^{n}$은 환 $\mathbb{Z}$에서의 [[finite-sums-in-a-ring|환의 유한 합]], 거듭제곱 $(-1)^n$($n \ge 0$)은 환 $\mathbb{Z}$에서의 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다. 정수 $x$의 $xx$를 $x^2$으로도 쓴다.

**정의.** 두 항으로 정하는 점화식의 (2)를 $X = \mathbb{Z}$, $a = 0$, $b = 1$과 $(n, (\sigma, \tau))$에서의 값이 $\sigma + \tau$인 함수 $g : \mathbb{Z}_{\ge 0} \times (\mathbb{Z} \times \mathbb{Z}) \to \mathbb{Z}$에 쓰면, 함수 $F : \mathbb{Z}_{\ge 0} \to \mathbb{Z}$로서
$$
\begin{gathered}
F_0 = 0, \quad F_1 = 1, \\
F_{n+2} = F_{n+1} + F_n
\end{gathered}
$$
($0$ 이상인 모든 정수 $n$)인 것이 정확히 하나 있다. $F_n$을 $n$번째 **피보나치 수**(Fibonacci number)라 하고, 수열 $(F_n)_{n \ge 0}$을 **피보나치 수열**(Fibonacci sequence)이라 한다.

다음이 성립한다. 아래에서 $m$, $n$은 $0$ 이상인 정수이다.

1. (처음 값) $F_0, F_1, \dots, F_{10}$은 차례로 $0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55$이다.
2. (부호와 증가) 모든 $n$에서 $F_n \ge 0$이고 $F_n \le F_{n+1}$이다. $n \ge 1$이면 $F_n \ge 1$이고 $F_{n+1} < F_{n+2}$이다.
3. (부분합) $\sum_{k=0}^{n} F_k = F_{n+2} - 1$이다.
4. (덧셈 공식) $F_{m+n+1} = F_{m+1} F_{n+1} + F_m F_n$이다.
5. (카시니 항등식) $n \ge 1$이면 $F_{n+1} F_{n-1} - F_n^2 = (-1)^n$이다.
6. (이웃한 두 항) $F_n$과 $F_{n+1}$은 [[greatest-common-divisor|최대공약수]]의 뜻에서 서로소이다. 곧 $\gcd(F_n, F_{n+1}) = 1$이다.
7. (실수의 수열로 본 피보나치 수) [[real-number-arithmetic|실수의 계산 법칙]]의 (K7)에 의해 정수는 실수이다. $n$에서의 값이 $F_n$인 $\mathbb{R}$의 수열(두 항으로 정하는 점화식의 (3)의 뜻, [[field|체]] $\mathbb{R}$)은 $\operatorname{Sol}_{\mathbb{R}}(1, 1)$에 속하는 해, 곧 $a_{n+2} = a_{n+1} + a_n$의 해 가운데 $a_0 = 0$이고 $a_1 = 1$인 하나뿐인 해이다.
:::

:::english
The set $\mathbb{Z}_{\ge 0}$ of integers at least $0$ and the values $x_n$ of a function $x : \mathbb{Z}_{\ge 0} \to X$ are as in the entry on recurrences determined by two initial terms. The ring $\mathbb{Z}$ is the one in (1) of the entry on examples of rings; the summation symbol $\sum_{k=m}^{n}$ is the finite sum in the ring $\mathbb{Z}$ as in the entry on finite sums in a ring, and the power $(-1)^n$ ($n \ge 0$) is the power in the ring $\mathbb{Z}$ as in the entry on finite products and powers in a commutative ring. For an integer $x$ we also write $x^2$ for $xx$.

**Definition.** Applying (2) of the entry on recurrences determined by two initial terms to $X = \mathbb{Z}$, $a = 0$, $b = 1$ and the function $g : \mathbb{Z}_{\ge 0} \times (\mathbb{Z} \times \mathbb{Z}) \to \mathbb{Z}$ whose value at $(n, (\sigma, \tau))$ is $\sigma + \tau$, there is exactly one function $F : \mathbb{Z}_{\ge 0} \to \mathbb{Z}$ with
$$
\begin{gathered}
F_0 = 0, \quad F_1 = 1, \\
F_{n+2} = F_{n+1} + F_n
\end{gathered}
$$
(for every integer $n \ge 0$). $F_n$ is called the $n$th **Fibonacci number**, and the sequence $(F_n)_{n \ge 0}$ is called the **Fibonacci sequence**.

The following hold. Below, $m$ and $n$ are integers at least $0$.

1. (First values) $F_0, F_1, \dots, F_{10}$ are $0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55$ in this order.
2. (Sign and growth) $F_n \ge 0$ and $F_n \le F_{n+1}$ for all $n$. If $n \ge 1$, then $F_n \ge 1$ and $F_{n+1} < F_{n+2}$.
3. (Partial sums) $\sum_{k=0}^{n} F_k = F_{n+2} - 1$.
4. (Addition formula) $F_{m+n+1} = F_{m+1} F_{n+1} + F_m F_n$.
5. (Cassini's identity) If $n \ge 1$, then $F_{n+1} F_{n-1} - F_n^2 = (-1)^n$.
6. (Neighbouring terms) $F_n$ and $F_{n+1}$ are relatively prime in the sense of greatest common divisors, that is, $\gcd(F_n, F_{n+1}) = 1$.
7. (Fibonacci numbers as a real sequence) By (K7) of the entry on arithmetic of real numbers, integers are real numbers. The sequence in $\mathbb{R}$ (in the sense of (3) of the entry on recurrences determined by two initial terms, for the field $\mathbb{R}$) whose value at $n$ is $F_n$ belongs to $\operatorname{Sol}_{\mathbb{R}}(1, 1)$; it is the unique solution of $a_{n+2} = a_{n+1} + a_n$ with $a_0 = 0$ and $a_1 = 1$.
:::

## 직관

계단을 한 번에 한 칸 또는 두 칸씩 오를 때, 꼭대기까지 오르는 방법의 수를 생각해 봅시다. 마지막 걸음이 한 칸이면 그 앞까지 오르는 방법, 두 칸이면 두 칸 앞까지 오르는 방법이 이어지므로, 방법의 수는 바로 앞의 두 수를 더한 것입니다. 피보나치 수열은 이렇게 "앞의 두 수를 더해 다음 수를 얻는" 가장 단순한 규칙에 $F_0 = 0$, $F_1 = 1$을 붙인 것이고, 비유의 "앞의 두 수를 더한다"가 정의의 $F_{n+2} = F_{n+1} + F_n$입니다.

(2)–(5)는 이 규칙에서 귀납법으로 나옵니다. 부분합 (3)은 $F_k = F_{k+2} - F_{k+1}$을 $k = 0$부터 $n$까지 더하면 가운데 항이 지워지고 $F_{n+2} - F_1$이 남는 망원 합으로도 볼 수 있습니다. 카시니 항등식 (5)는 이웃한 세 항의 "가운데 항의 제곱"과 "양 끝의 곱"이 늘 $1$만큼 차이 나고 그 부호가 번갈아 바뀐다는 것이며, 여기서 이웃한 두 항에 $1$보다 큰 공약수가 없다는 (6)이 바로 나옵니다.

## 증명

:::idea
(1)은 정의를 열 번 쓴 계산이고, (2)–(5)는 $n$에 대한 귀납법이다. (4)와 (5)의 귀납 단계는 $F_{n+2} = F_{n+1} + F_n$으로 쪼개 귀납 가정에 넣는다. (6)은 (5)의 오른쪽이 $1$ 또는 $-1$이라는 데서 나온다.
:::

:::hint
(4)는 $m$을 고정하고, 명제 "$n$과 $n + 1$에서 공식이 성립한다"를 $n$에 대한 귀납법으로 증명하라.
:::

:::hint
(6)에서 $d = \gcd(F_n, F_{n+1})$이면 $d$는 (5)의 왼쪽을 나눈다. 정수 $d$가 $1$이나 $-1$을 나누면 $d$는 환 $\mathbb{Z}$의 가역원이다.
:::

:::proof
증명에서 쓰는 정수의 성질: 정수의 계산 법칙과 (Z5)–(Z8)은 [[well-ordering-principle|정렬 원리]]의 진술에서, (Z1)은 [[prime-number|소수]]의 진술에서, 정수의 합·곱·차가 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. 귀납법은 시작점이 정수인 꼴의 [[mathematical-induction|수학적 귀납법]]이다.

**정의가 올바른 까닭** [[two-term-recurrence|두 항으로 정하는 점화식]]의 (2)를 쓰려면 $g$가 $\mathbb{Z}_{\ge 0} \times (\mathbb{Z} \times \mathbb{Z})$에서 $\mathbb{Z}$로의 함수여야 한다. 두 정수의 합은 정수이므로 $\sigma + \tau \in \mathbb{Z}$이고, [[recursion-theorem|재귀 정리]]의 (1)에 의해 이 값으로 정한 $g$는 함수이다. 따라서 (2)에 의해 $F$가 정확히 하나 있다.

**(1)** 정의에 의해 $F_0 = 0$, $F_1 = 1$이고, $F_2 = 1 + 0 = 1$, $F_3 = 1 + 1 = 2$, $F_4 = 2 + 1 = 3$, $F_5 = 3 + 2 = 5$, $F_6 = 5 + 3 = 8$, $F_7 = 8 + 5 = 13$, $F_8 = 13 + 8 = 21$, $F_9 = 21 + 13 = 34$, $F_{10} = 34 + 21 = 55$이다.

**(2)** $n \ge 0$에 관한 명제 "$F_n \ge 0$이고 $F_{n+1} \ge 0$"을 귀납법으로 보인다. $n = 0$이면 $F_0 = 0$, $F_1 = 1$이다. $F_n \ge 0$, $F_{n+1} \ge 0$이면 $F_{n+2} = F_{n+1} + F_n \ge 0 + 0 = 0$이다((Z7), (Z6)). 따라서 모든 $n$에서 $F_n \ge 0$이다. 그러면 $F_{n+2} = F_{n+1} + F_n \ge F_{n+1}$이고((Z7)) $F_0 = 0 \le 1 = F_1$이므로 모든 $n$에서 $F_n \le F_{n+1}$이다. $n \ge 1$에 관한 명제 "$F_n \ge 1$"은 시작점이 $1$인 귀납법으로 나온다. $F_1 = 1$이고, $F_n \ge 1$이면 $F_{n+1} \ge F_n \ge 1$이다((Z6)). 따라서 $n \ge 1$이면 $F_{n+2} = F_{n+1} + F_n \ge F_{n+1} + 1 > F_{n+1}$이다((Z7), (Z8)).

**(3)** $n = 0$이면 왼쪽은 $F_0 = 0$이고 오른쪽은 $F_2 - 1 = 0$이다([[finite-sums-in-a-ring|환의 유한 합]]의 (1)). $\sum_{k=0}^{n} F_k = F_{n+2} - 1$이면 환의 유한 합의 (2)에 의해
$$
\begin{aligned}
\sum_{k=0}^{n+1} F_k &= (F_{n+2} - 1) + F_{n+1} \\
&= F_{n+3} - 1
\end{aligned}
$$
이다.

**(4)** $m$을 고정하고, $n \ge 0$에 관한 명제 $S_n$을 "$F_{m+n+1} = F_{m+1}F_{n+1} + F_mF_n$이고 $F_{m+n+2} = F_{m+1}F_{n+2} + F_mF_{n+1}$"이라 하자. $n = 0$이면 $F_{m+1} = F_{m+1} \cdot 1 + F_m \cdot 0$이고 $F_{m+2} = F_{m+1} \cdot 1 + F_m \cdot 1$이므로($F_1 = F_2 = 1$, $F_0 = 0$) $S_0$이 참이다. $S_n$이 참이면 첫째 등식은 $S_n$의 둘째 등식이고, 둘째 등식은
$$
\begin{aligned}
F_{m+n+3} &= F_{m+n+2} + F_{m+n+1} \\
&= F_{m+1}(F_{n+2} + F_{n+1}) \\
&\quad + F_m(F_{n+1} + F_n) \\
&= F_{m+1}F_{n+3} + F_mF_{n+2}
\end{aligned}
$$
이다(분배법칙). 따라서 $S_{n+1}$이 참이고, 모든 $n$에서 $S_n$의 첫째 등식이 성립한다.

**(5)** $n = 1$이면 $F_2F_0 - F_1^2 = 0 - 1 = -1 = (-1)^1$이다. $n \ge 1$에서 $F_{n+1}F_{n-1} - F_n^2 = (-1)^n$이라 하자. $F_{n+2} = F_{n+1} + F_n$과 $F_{n+1} = F_n + F_{n-1}$을 쓰면
$$
\begin{aligned}
&F_{n+2}F_n - F_{n+1}^2 \\
&= F_{n+1}F_n + F_n^2 - F_{n+1}^2 \\
&= F_{n+1}F_n + F_n^2 - F_{n+1}(F_n + F_{n-1}) \\
&= F_n^2 - F_{n+1}F_{n-1} = -(-1)^n
\end{aligned}
$$
이다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (i)에 의해 $(-1)^{n+1} = (-1)^n(-1) = -(-1)^n$이므로 $n + 1$에서도 성립한다.

**(6)** $n = 0$이면 $\gcd(F_0, F_1) = \gcd(0, 1) = 1$이다([[greatest-common-divisor|최대공약수]]의 (iv)). $n \ge 1$이라 하자. (2)에 의해 $F_n \ge 1$이므로 $F_n$, $F_{n+1}$은 둘 다 $0$은 아니고, $d = \gcd(F_n, F_{n+1})$이 정해지며 $d \ge 1$이다(그 항목의 (i)). $d$는 공약수이므로 $F_n = d\sigma$, $F_{n+1} = d\tau$인 정수 $\sigma$, $\tau$가 있다([[divisibility|나누어떨어짐]]). (5)에 의해
$$
(-1)^n = d(\tau F_{n-1} - \sigma F_n)
$$
이다. $(-1)^n$은 환 $\mathbb{Z}$의 가역원이므로($(-1)^n(-1)^n = ((-1)(-1))^n = 1^n = 1$, 가환환의 유한 곱과 거듭제곱의 (6)의 (iv), (v)) $d\bigl((\tau F_{n-1} - \sigma F_n)(-1)^n\bigr) = 1$이고, $\mathbb{Z}$는 가환환이므로 $d$는 $\mathbb{Z}$의 가역원이다. [[field|체]]의 (2)의 (i)에 의해 $d \in \{1, -1\}$이고, $d \ge 1$이므로 $d = 1$이다.

**(7)** (K7)에 의해 두 정수의 합은 정수로서 계산하든 실수로서 계산하든 같으므로, 실수의 수열 $(F_n)$은 모든 $n \ge 0$에서 실수로서 $F_{n+2} = 1 \cdot F_{n+1} + 1 \cdot F_n$을 만족하고($1$은 실수의 곱셈의 항등원), $F_0 = 0$, $F_1 = 1$이다. 따라서 이 수열은 $\operatorname{Sol}_{\mathbb{R}}(1, 1)$에 속하고, 두 항으로 정하는 점화식의 (4)의 (i)에 의해 처음 두 항이 $0$, $1$인 하나뿐인 해이다.
:::

## 예시와 반례

:::example[처음 열세 개의 피보나치 수]
(1)에 이어 $F_{11} = 55 + 34 = 89$, $F_{12} = 89 + 55 = 144$입니다. 표로 쓰면 다음과 같습니다.

| $n$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $F_n$ | 0 | 1 | 1 | 2 | 3 | 5 | 8 |

| $n$ | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|
| $F_n$ | 13 | 21 | 34 | 55 | 89 | 144 |

(3)을 $n = 6$에 쓰면 $0 + 1 + 1 + 2 + 3 + 5 + 8 = 20 = F_8 - 1$이고, (5)를 $n = 7$에 쓰면 $F_8F_6 - F_7^2 = 21 \cdot 8 - 169 = -1 = (-1)^7$입니다.
:::

:::example[덧셈 공식으로 구한 F₈]
(4)를 $m = 3$, $n = 4$에 쓰면
$$
\begin{aligned}
F_8 &= F_4F_5 + F_3F_4 \\
&= 3 \cdot 5 + 2 \cdot 3 = 21
\end{aligned}
$$
이고, 표의 값과 같습니다. $m = 0$이면 (4)는 $F_{n+1} = F_1F_{n+1} + F_0F_n$이 되어 새로운 것을 말하지 않습니다.
:::

:::counterexample[F₃ 과 F₆ 의 공약수]
(6)은 이웃한 두 항에 대한 것입니다. 이웃하지 않은 $F_3 = 2$와 $F_6 = 8$은 $2$를 공약수로 가지므로 $\gcd(F_3, F_6) = 2$이고 서로소가 아닙니다. 반면 $F_3 = 2$와 $F_5 = 5$는 이웃하지 않지만 서로소입니다.
:::

## 확인 질문

:::check[$F_{n+3}$을 $F_{n+1}$과 $F_n$으로 나타내면?]
정의를 두 번 쓰면 $F_{n+3} = F_{n+2} + F_{n+1} = (F_{n+1} + F_n) + F_{n+1} = 2F_{n+1} + F_n$입니다. 예를 들어 $n = 4$이면 $F_7 = 2 \cdot 5 + 3 = 13$입니다.
:::

:::check[$F_5$와 $F_6$으로 $F_{11}$을 구하면?]
(4)를 $m = n = 5$에 쓰면 $F_{11} = F_6F_6 + F_5F_5 = 64 + 25 = 89$입니다.
:::
