---
title: 중근인 특성근
title_en: Repeated Characteristic Root
aliases: [특성근이 중근일 때, 중근인 경우의 특성근 기법, repeated characteristic root, characteristic root technique for repeated roots]
kind: theorem
field: combinatorics
msc: ["11B37"]
level: undergrad
summary: 체 F 위의 이계 선형 점화식의 특성다항식이 (X − r)² 이고 r ≠ 0 이면, 수열 (rⁿ) 과 (n·rⁿ) 은 해 공간의 기저이고 모든 해는 aₙ = a₀rⁿ + (r⁻¹a₁ − a₀)(n·rⁿ) 이다. r = 0 이면 (n·0ⁿ) 은 영수열이어서 이 꼴은 모든 해를 내지 못한다.
requires: [two-term-recurrence, linear-recurrence-distinct-roots, field, ring, ring-basic-properties, power-in-a-group, laws-of-exponents, polynomial-ring, finite-products-in-a-commutative-ring, span-and-independence-over-a-field, basis-over-a-field, real-number-arithmetic, ring-examples, integers-modulo-n, finite-integral-domain-is-a-field, prime-number, fibonacci-numbers, characteristic-of-a-ring, finite-sums-in-a-ring]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "4.4 Exponential Sequences, 'The Characteristic Root Technique' 소절, source/sec_seq-exponential.ptx:525–542; 'Characteristic Root Technique for Repeated Roots' 묶음 글, source/sec_seq-exponential.ptx:544–557, 그 뒤 문단 559–562; Example 4.4.6, source/sec_seq-exponential.ptx:564–600; 4.4 Additional Exercises 의 8번, source/exercises/seq-exponential.ptx:209–260, 9번, 262–289; 4.1 Describing Sequences, Additional Exercises 의 8번, source/exercises/seq-basics.ptx:178–191"
    checked: original
    note: "출처의 'Characteristic Root Technique for Repeated Roots' 묶음 글은 a_n = αa_{n−1} + βa_{n−2} 의 특성다항식의 근이 r 하나뿐이면 해가 a_n = ar^n + bnr^n 이고 a, b 는 초기 조건으로 정해진다고 적는다. 증명은 없다. 이 묶음 글의 α, β 는 앞 묶음 글 'Characteristic Roots' 의 a_n + αa_{n−1} + βa_{n−2} = 0 과 부호가 반대이다. 출처의 진술은 r = 0 이면(α = β = 0, 점화식 a_n = 0) 성립하지 않는다. 이때 nr^n 은 모든 n 에서 0 이어서 ar^n + bnr^n 의 1 번째 항은 언제나 0 인데, a_0 = 0, a_1 = 1 인 해가 있다. 이 항목은 r ≠ 0 을 (2)의 가정에 두고 r = 0 인 경우를 (3)으로 따로 진술한다. 출처의 bnr^n 은 정수 n 과 실수의 곱이고, 이 사이트는 체 F 에서 정수배 n·r^n 으로 쓴다. 이렇게 쓰면 표수가 0 이 아닌 체에서도 (2)가 성립한다. 예시 '특성근이 −3 인 점화식'은 출처 Example 4.4.6(a_n = 6a_{n−1} − 9a_{n−2}, a_0 = 1, a_1 = 4, 특성근 3)과 같은 발상이고 특성근과 초기 조건이 다르다. 출처 4.4 Additional Exercises 의 8번(a_n = 2a_{n−1} − a_{n−2}, 특성근 1)과 9번(a_n = 4a_{n−1} − 4a_{n−2}, 특성근 2)도 중근인 점화식을 풀게 한다. 4.1 Additional Exercises 의 8번도 a_n = 2a_{n−1} − a_{n−2}, a_1 = 1, a_2 = 2 의 닫힌 공식을 구하게 한다(특성근 1 의 중근). 525–542 의 둘째 문단은 특성다항식이 (x − r)² 이면 r^n 은 여전히 해이지만 ar_1^n + br_2^n 꼴로는 모든 초기 조건의 해를 얻을 수 없다고 적는데, 반례 '중근에서 등비수열 하나로 쓴 해'와 같은 내용이다."
  - ref: levin-discrete-mathematics
    loc: "4.4 Exponential Sequences, 'The Characteristic Root Technique' 소절, source/sec_seq-exponential.ptx:512–523"
    checked: original
    note: "예시 '법 5 로 본 피보나치 수'에서 쓰는 피보나치 수열의 점화식은 출처가 이 문단에서 특성근 기법을 쓸 수 있는 점화식으로 드는 것이다. 출처는 이 점화식의 특성근을 실수에서 근의 공식으로 구한다고 적는다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(비네 공식 메모의 출처 대조, 공식과 어림을 n < 30 에서 재계산). 자기 검토에서 부정 주장 3건, 틀린 인용 번호 2건, 증명하지 않은 함의를 담은 일반 문장 4건을 고쳤다."
added: 2026-12-02
---

:::statement
$F$가 [[field|체]]이고 $c_1, c_0 \in F$라 하자. 이계 선형 점화식 $a_{n+2} = c_1 a_{n+1} + c_0 a_n$, 그 해 전체 $\operatorname{Sol}_F(c_1, c_0)$, 영수열은 [[two-term-recurrence|두 항으로 정하는 점화식]]의 것이고, 점화식의 특성다항식 $X^2 - c_1 X - c_0$, 특성근, 수열 $(r^n)_{n \ge 0}$은 [[linear-recurrence-distinct-roots|서로 다른 특성근]]의 것이다. 정수배 $m \cdot x$는 [[ring|환]]의 것이다. $r \in F$에 대하여 $n$에서의 값이 $n \cdot r^n$인 $F$의 수열을 $(n \cdot r^n)_{n \ge 0}$으로 쓴다.

1. (중근의 조건) $r \in F$에 대하여 특성다항식이 $(X - r)^2$인 것은 정확히 $c_1 = 2 \cdot r$이고 $c_0 = -r^2$일 때이다. 이때 특성근은 $r$ 하나뿐이다.
2. ($r \ne 0$인 중근) 특성다항식이 $(X - r)^2$이고 $r \ne 0$이면, 길이 $2$인 열 $(r^n)_{n \ge 0}, (n \cdot r^n)_{n \ge 0}$은 $\operatorname{Sol}_F(c_1, c_0)$의 기저이다. 곧 모든 해 $a$에 대하여 $0$ 이상인 모든 정수 $n$에서
   $$
   a_n = \lambda r^n + \mu \, (n \cdot r^n)
   $$
   인 $\lambda, \mu \in F$가 정확히 한 쌍 있고, 그것은 $\lambda = a_0$, $\mu = r^{-1} a_1 - a_0$이다.
3. ($r = 0$인 중근) 특성다항식이 $X^2$, 곧 $c_1 = c_0 = 0$이면, 해는 정확히 $n \ge 2$인 모든 $n$에서 $a_n = 0$인 $F$의 수열이다. 이때 $(n \cdot 0^n)_{n \ge 0}$은 영수열이므로 열 $(0^n)_{n \ge 0}, (n \cdot 0^n)_{n \ge 0}$은 일차종속이고 기저가 아니다. $a_0 = 0$, $a_1 = 1$인 해는 $\lambda 0^n + \mu(n \cdot 0^n)$ 꼴로 쓰이지 않는다.
:::

:::english
Let $F$ be a field and $c_1, c_0 \in F$. The second-order linear recurrence $a_{n+2} = c_1 a_{n+1} + c_0 a_n$, its set of solutions $\operatorname{Sol}_F(c_1, c_0)$ and the zero sequence are as in the entry on recurrences determined by two initial terms, and the characteristic polynomial $X^2 - c_1 X - c_0$ of the recurrence, characteristic roots and the sequence $(r^n)_{n \ge 0}$ are as in the entry on distinct characteristic roots. Integer multiples $m \cdot x$ are as in the entry on rings. For $r \in F$, write $(n \cdot r^n)_{n \ge 0}$ for the sequence in $F$ whose value at $n$ is $n \cdot r^n$.

1. (Condition for a double root) For $r \in F$, the characteristic polynomial equals $(X - r)^2$ exactly when $c_1 = 2 \cdot r$ and $c_0 = -r^2$. In that case $r$ is the only characteristic root.
2. (A double root $r \ne 0$) If the characteristic polynomial is $(X - r)^2$ and $r \ne 0$, then the list $(r^n)_{n \ge 0}, (n \cdot r^n)_{n \ge 0}$ of length $2$ is a basis of $\operatorname{Sol}_F(c_1, c_0)$. That is, for every solution $a$ there is exactly one pair $\lambda, \mu \in F$ with
   $$
   a_n = \lambda r^n + \mu \, (n \cdot r^n)
   $$
   for every integer $n \ge 0$, namely $\lambda = a_0$ and $\mu = r^{-1} a_1 - a_0$.
3. (The double root $r = 0$) If the characteristic polynomial is $X^2$, that is, $c_1 = c_0 = 0$, then the solutions are exactly the sequences in $F$ with $a_n = 0$ for all $n \ge 2$. In this case $(n \cdot 0^n)_{n \ge 0}$ is the zero sequence, so the list $(0^n)_{n \ge 0}, (n \cdot 0^n)_{n \ge 0}$ is linearly dependent and is not a basis. The solution with $a_0 = 0$, $a_1 = 1$ cannot be written in the form $\lambda 0^n + \mu(n \cdot 0^n)$.
:::

## 직관

특성근이 $r$ 하나뿐이면 등비수열 해는 $(r^n)$과 그 상수배뿐이어서, 처음 두 항 $(a_0, a_1)$을 마음대로 맞출 수 없습니다. 모자란 한 방향을 채우는 것이 $(n \cdot r^n)$입니다. 서로 다른 두 특성근 $r$, $s$가 있을 때의 해 $(r - s)^{-1}(r^n - s^n)$은 유한 등비합으로 $\sum_{k=0}^{n-1} r^k s^{n-1-k}$와 같고, 이 식에 $s = r$을 넣으면 같은 항 $r^{n-1}$이 $n$개 더해진 $n \cdot r^{n-1}$이 됩니다. 이것이 $(n \cdot r^n)$이라는 꼴을 짐작하게 해 주지만, 증명은 $(n \cdot r^n)$을 점화식에 직접 넣어 확인합니다.

$r \ne 0$이 필요한 까닭은 처음 두 항에 있습니다. 두 해의 처음 두 항은 $(1, r)$과 $(0, r)$이고, 이 둘이 같은 방향이 아니라는 판정식 $D = 1 \cdot r - r \cdot 0 = r$이 $0$이 아니어야 합니다. $r = 0$이면 $(n \cdot 0^n)$은 처음부터 끝까지 $0$이어서 아무것도 보태지 못합니다.

## 증명

:::idea
(1)은 $(X - r)^2$을 전개해 계수를 비교한다. (2)는 $(n \cdot r^n)$이 해임을 정수배의 계산으로 보이고, 두 항으로 정하는 점화식의 (4)의 (iii)을 $D = r$로 쓴다.
:::

:::hint
$c_1 v_{n+1} + c_0 v_n$에서 $r$의 지수를 모두 $n + 2$로 맞추면 정수배 $2 \cdot (n + 1)$과 $n$이 남는다.
:::

:::proof
$F$의 계산은 [[ring|환]]과 [[field|체]]의 정의와 [[ring-basic-properties|환의 기본 성질]]을 쓴다. 정수배의 계산은 덧셈군 $(F, +)$에서의 [[laws-of-exponents|지수법칙]]의 (6)(곧 $m \cdot x + n \cdot x = (m + n) \cdot x$, $n \cdot (m \cdot x) = (nm) \cdot x$, $-(n \cdot x) = (-n) \cdot x$)과 환의 기본 성질의 (5)($(m \cdot x)y = m \cdot (xy) = x(m \cdot y)$)이다. [[power-in-a-group|군의 거듭제곱]]의 (4)에 의해 $0 \cdot x = 0$, $1 \cdot x = x$이고 $2 \cdot x = x + x$이다.

**(1)** $F[X]$는 단위원을 갖는 가환환이므로([[polynomial-ring|다항식환]]의 (1)) 전개하면 $(X - r)^2 = X^2 - (r + r)X + r^2 = X^2 - (2 \cdot r)X + r^2$이다(읽는 약속과 다항식환의 (3)의 (i)). 다항식환의 (5)의 (iii)(계수의 유일성)에 의해 $X^2 - c_1 X - c_0 = X^2 - (2 \cdot r)X + r^2$인 것은 정확히 $-c_1 = -(2 \cdot r)$이고 $-c_0 = r^2$일 때, 곧 $c_1 = 2 \cdot r$이고 $c_0 = -r^2$일 때이다. 이때 [[linear-recurrence-distinct-roots|서로 다른 특성근]]의 (2)에 의해 $r^2 - c_1 r - c_0 = r^2 - (r + r)r + r^2 = 0$이므로 $r$은 특성근이고, 같은 항목의 (3)의 $s = c_1 - r = (r + r) - r = r$이므로 특성근은 $r$ 하나뿐이다.

**(2)** (1)에 의해 $c_1 = 2 \cdot r$, $c_0 = -r^2$이다. $u = (r^n)$은 서로 다른 특성근의 (2)에 의해 해이다. $v = (n \cdot r^n)$이 해임을 보이자. $0$ 이상인 정수 $n$에서 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (i), (ii)를 쓰면
$$
\begin{aligned}
c_1 v_{n+1} &= (2 \cdot r)\bigl((n + 1) \cdot r^{n+1}\bigr) \\
&= (2(n + 1)) \cdot r^{n+2}, \\
c_0 v_n &= (-r^2)(n \cdot r^n) \\
&= -(n \cdot r^{n+2}) = (-n) \cdot r^{n+2}
\end{aligned}
$$
이다(환의 기본 성질의 (5), (2)와 지수법칙의 (6)). 따라서
$$
\begin{aligned}
&c_1 v_{n+1} + c_0 v_n \\
&\quad = (2n + 2 - n) \cdot r^{n+2} \\
&\quad = (n + 2) \cdot r^{n+2} = v_{n+2}
\end{aligned}
$$
이고 $v$는 해이다. 처음 두 항은 $u_0 = 1$, $u_1 = r$, $v_0 = 0 \cdot r^0 = 0$, $v_1 = 1 \cdot r = r$이므로
$$
\begin{aligned}
D &= u_0 v_1 - u_1 v_0 \\
&= 1 \cdot r - r \cdot 0 = r \ne 0
\end{aligned}
$$
이다. [[two-term-recurrence|두 항으로 정하는 점화식]]의 (4)의 (iii)에 의해 열 $u, v$는 기저이고, 해 $a$의 좌표는
$$
\begin{aligned}
\lambda &= r^{-1}(a_0 r - a_1 \cdot 0) = a_0, \\
\mu &= r^{-1}(1 \cdot a_1 - r a_0) = r^{-1} a_1 - a_0
\end{aligned}
$$
이다. 좌표가 하나뿐이라는 것([[basis-over-a-field|체 위의 기저와 좌표]]의 (1))이 "정확히 한 쌍"이다.

**(3)** (1)을 $r = 0$에 쓰면 특성다항식이 $X^2$인 것은 정확히 $c_1 = 2 \cdot 0 = 0$, $c_0 = -0 = 0$일 때이다. 이때 점화식은 $a_{n+2} = 0 a_{n+1} + 0 a_n = 0$이므로(환의 기본 성질의 (1)), $F$의 수열 $a$가 해인 것은 정확히 모든 $n \ge 0$에서 $a_{n+2} = 0$, 곧 $n \ge 2$인 모든 $n$에서 $a_n = 0$일 때이다. $n = 0$이면 $0 \cdot 0^0 = 0$이고, $n \ge 1$이면 가환환의 유한 곱과 거듭제곱의 (6)의 (v)에 의해 $0^n = 0$이므로 $n \cdot 0 = 0$이다(군의 거듭제곱의 (3), 덧셈 표기로 항등원의 $n$배는 항등원). 따라서 $(n \cdot 0^n)$은 영수열이고, [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (3)의 (i)에 의해 열은 일차종속이며 기저가 아니다. $\lambda 0^n + \mu(n \cdot 0^n)$의 $1$에서의 값은 $\lambda \cdot 0 + \mu \cdot 0 = 0$이므로 $a_1 = 1$인 해는 이 꼴이 아니다. 그런 해는 두 항으로 정하는 점화식의 (4)의 (i)에 의해 있다.
:::

## 예시와 반례

:::example[특성근이 −3 인 점화식]
$F = \mathbb{R}$([[field|체]]의 (4))에서 $r = -3$이면 $c_1 = 2 \cdot (-3) = -6$, $c_0 = -9$이고 점화식은 $a_{n+2} = -6 a_{n+1} - 9 a_n$입니다. $a_0 = 2$, $a_1 = 3$인 해는 (2)에 의해 $\lambda = 2$, $\mu = (-3)^{-1} \cdot 3 - 2 = -3$이므로
$$
a_n = 2(-3)^n - 3\,(n \cdot (-3)^n)
$$
입니다. $n = 2$이면 $2 \cdot 9 = 9 + 9 = 18$이므로 오른쪽은 $18 - 54 = -36$이고, $n = 3$이면 $3 \cdot (-27) = -81$이므로 $-54 + 243 = 189$입니다. 점화식으로 구한 $a_2 = -18 - 18 = -36$, $a_3 = 216 - 27 = 189$와 같습니다. 정수끼리의 계산은 실수로서의 계산과 같습니다([[real-number-arithmetic|실수의 계산 법칙]]의 (K7)).
:::

:::example[법 5 로 본 피보나치 수]
$\mathbb{Z}_5$는 체입니다([[finite-integral-domain-is-a-field|유한 정역은 체]]의 (3), $5$는 소수). [[fibonacci-numbers|피보나치 수]] $F_n$의 법 $5$의 동치류 $[F_n]$은, [[integers-modulo-n|법 n의 정수]]의 (2)에 의해 $[F_{n+2}] = [F_{n+1} + F_n] = [F_{n+1}] + [F_n]$이므로 $\mathbb{Z}_5$에서 $a_{n+2} = a_{n+1} + a_n$의 해이고, $a_0 = [0]$, $a_1 = [1]$입니다. $r = [3]$이면 $2 \cdot [3] = [6] = [1] = c_1$이고 $-[3]^2 = [-9] = [1] = c_0$이므로, (1)에 의해 특성다항식 $X^2 - X - [1]$은 $\mathbb{Z}_5[X]$에서 $(X - [3])^2$입니다. $[3]^{-1} = [2]$이므로 (2)에 의해 $\lambda = [0]$, $\mu = [2]$이고
$$
[F_n] = [2]\,(n \cdot [3]^n)
$$
입니다. 예를 들어 $n = 4$이면 $[3]^4 = [81] = [1]$([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (10)의 (ii)), $4 \cdot [1] = [1] + [1] + [1] + [1] = [4]$이므로 오른쪽은 $[2][4] = [8] = [3]$이고, $F_4 = 3$입니다. $n = 5$이면 [[characteristic-of-a-ring|환의 표수]]의 (4)와 (1)에 의해 $\operatorname{char} \mathbb{Z}_5 = 5$이므로 $5 \cdot [3]^5 = [0]$이고, $F_5 = 5$입니다.
:::

:::counterexample[중근에서 등비수열 하나로 쓴 해]
위의 $a_{n+2} = -6 a_{n+1} - 9 a_n$에서 등비수열 해는 $(\lambda(-3)^n)$뿐입니다. $a_0 = 0$, $a_1 = 1$인 해를 이 꼴로 쓰려면 $n = 0$에서 $\lambda = 0$이어야 하는데 그러면 $a_1 = 0$이 되므로 쓸 수 없습니다. 이 해는 (2)에 의해 $\lambda = 0$, $\mu = (-3)^{-1}$로 $a_n = (-3)^{-1}(n \cdot (-3)^n)$, 곧 $0, 1, -6, 27, \dots$입니다.
:::

## 확인 질문

:::check[실수 위의 $a_{n+2} = a_{n+1} - \frac{1}{4} a_n$에서 $a_0 = a_1 = 1$인 해의 일반항은?]
$r = \frac{1}{2}$이면 $2 \cdot \frac{1}{2} = 1 = c_1$, $-\left(\frac{1}{2}\right)^2 = -\frac{1}{4} = c_0$이므로 특성다항식은 $\left(X - \frac{1}{2}\right)^2$입니다. (2)에 의해 $\lambda = 1$, $\mu = 2 \cdot 1 - 1 = 1$이고 $a_n = (1 + n)\left(\frac{1}{2}\right)^n$입니다. 예를 들어 $a_2 = 1 - \frac{1}{4} = \frac{3}{4} = 3 \cdot \frac{1}{4}$입니다.
:::

:::check[$\mathbb{Z}_2$에서 $a_{n+2} = a_n$의 특성근은 몇 개인가?]
$\mathbb{Z}_2$는 체이고 $c_1 = [0]$, $c_0 = [1]$입니다. $r = [1]$이면 $2 \cdot [1] = [2] = [0] = c_1$이고 $-[1]^2 = [-1] = [1] = c_0$이므로 (1)에 의해 특성다항식은 $(X - [1])^2$이고 특성근은 $[1]$ 하나입니다. 실수에서는 같은 꼴의 점화식이 서로 다른 특성근 $1$, $-1$을 갖지만, $\mathbb{Z}_2$에서는 $[1] = [-1]$이어서 중근이 됩니다. 기저는 $([1]^n)$, 곧 $[1], [1], [1], \dots$와 $(n \cdot [1])$, 곧 $[0], [1], [0], [1], \dots$입니다.
:::
