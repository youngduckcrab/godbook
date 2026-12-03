---
title: 서로 다른 특성근
title_en: Distinct Characteristic Roots
aliases: [특성근, 점화식의 특성다항식, 특성근 기법, 특성방정식, characteristic root technique, characteristic polynomial of a recurrence, distinct characteristic roots]
kind: theorem
field: combinatorics
msc: ["11B37"]
level: undergrad
summary: 체 F 위의 이계 선형 점화식 aₙ₊₂ = c₁aₙ₊₁ + c₀aₙ 의 특성다항식 X² − c₁X − c₀ 의 근 r 마다 수열 (rⁿ) 은 해이고, 특성다항식은 근이 없거나, 서로 다른 두 근을 갖거나, (X − r)² 꼴이다. 서로 다른 두 특성근 r, s 가 있으면 모든 해는 하나뿐인 λ, μ 로 aₙ = λrⁿ + μsⁿ 이다.
requires: [two-term-recurrence, field, ring, ring-basic-properties, integral-domain, polynomial-ring, evaluation-homomorphism, finite-products-in-a-commutative-ring, finite-sums-in-a-ring, span-and-independence-over-a-field, basis-over-a-field, real-number-arithmetic, ring-examples, integers-modulo-n, finite-integral-domain-is-a-field, prime-number, order-properties-of-reals]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "4.4 Exponential Sequences, 'The Characteristic Root Technique' 소절, source/sec_seq-exponential.ptx:373–622, 특히 406–424, 525–542, 602–615; 그 안의 'Characteristic Roots' 묶음 글, source/sec_seq-exponential.ptx:439–466; Example 4.4.5, source/sec_seq-exponential.ptx:468–510; 4.4 Additional Exercises 의 1번, source/exercises/seq-exponential.ptx:6–27, 3번, 69–82, 4번, 86–95; 4.1 Describing Sequences, Additional Exercises 의 6번, 7번, source/exercises/seq-basics.ptx:144–176"
    checked: original
    note: "출처의 'Characteristic Roots' 묶음 글은 a_n + αa_{n−1} + βa_{n−2} = 0 의 특성다항식을 x² + αx + β 로 두고, 서로 다른 두 근 r_1, r_2 가 있으면 해가 a_n = ar_1^n + br_2^n 이며 a, b 는 초기 조건으로 정해진다고 적는다. 증명은 없다. 그 앞 문단(406–424)은 r^n 을 a_n = a_{n−1} + 6a_{n−2} 에 넣어 r^{n−2}(r² − r − 6) = 0 을 얻고 r = −2, 3 을 구하며 r = 0 은 'does not help us' 라 적는다. 이 항목은 점화식을 a_{n+2} = c_1a_{n+1} + c_0a_n 꼴로 쓰므로 특성다항식은 X² − c_1X − c_0 이다(출처의 α, β 는 −c_1, −c_0 에 해당한다). 출처가 실수 x 의 식으로 쓰는 특성다항식을 이 사이트는 체 F 위의 다항식환 F[X] 의 원소로 두고, '모든 해가 이 꼴이고 λ, μ 가 하나뿐'이라는 것을 두 항으로 정하는 점화식의 (4)(iii)으로 증명한다. 출처 525–542 의 두 문단은 특성다항식이 서로 다른 두 근을 갖는 경우와 (x − r)² 으로 인수분해되어 근이 하나뿐인 경우를 나누고, 602–615 의 문단은 특성근이 복소수일 수도 있다고 적는다. (3)은 체 F 에서 이 세 경우(특성근이 F 에 없음, 서로 다른 둘, 하나)를 증명으로 나눈 것이다. (2)는 r = 0 도 포함한다(0^0 = 1 이므로 (0^n) 은 1, 0, 0, …). 출처 4.4 Additional Exercises 의 3번은 4^n 이 a_n = 3a_{n−1} + 4a_{n−2} 의 해임을 보이게 하고, 4번은 r^n, q^n 이 해이면 일차결합도 해임을 보이게 한다. 예시 '특성근이 4 와 −3 인 점화식'은 출처 Example 4.4.5(a_n = 7a_{n−1} − 10a_{n−2}, a_0 = 2, a_1 = 3 을 특성근 2, 5 로 푼다)와 같은 발상이고 점화식과 초기 조건이 다르다. 출처 4.4 Additional Exercises 의 1번도 3, 5, 11, 21, … 의 점화식을 특성근으로 풀게 한다. '특성근'(characteristic roots)과 '특성다항식'(characteristic polynomial)은 출처의 용어이다. 이 사이트에서는 행렬의 특성다항식과 구별해 늘 '점화식의 특성다항식'이라 부르고 기호를 두지 않는다. 4.1 Additional Exercises 의 6번과 7번은 3·2^n + 7·5^n 과 2^n − 5^n 이 a_n = 7a_{n−1} − 10a_{n−2}(특성근 2, 5)의 해임을 보이고 그것이 닫힌 공식이 되는 초기 조건을 묻는데, (4)의 λr^n + μs^n 꼴의 해에서 처음 두 항을 구하는 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(비네 공식 메모의 출처 대조, 공식과 어림을 n < 30 에서 재계산). 자기 검토에서 부정 주장 3건, 틀린 인용 번호 2건, 증명하지 않은 함의를 담은 일반 문장 4건을 고쳤다."
added: 2026-12-02
---

:::statement
$F$가 [[field|체]]이고 $c_1, c_0 \in F$라 하자. $F$의 수열, 계수가 $c_1$, $c_0$인 이계 선형 점화식 $a_{n+2} = c_1 a_{n+1} + c_0 a_n$과 그 해 전체 $\operatorname{Sol}_F(c_1, c_0)$은 [[two-term-recurrence|두 항으로 정하는 점화식]]의 것이다. 다항식환 $F[X]$와 읽는 약속은 [[polynomial-ring|다항식환]]의 것, 다항식 $f$에 $t \in F$를 대입한 값 $f(t)$와 근은 [[evaluation-homomorphism|대입 준동형]]의 것, 거듭제곱 $r^n$($r^0 = 1$, $0^0 = 1$)은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다. 기저와 좌표는 [[basis-over-a-field|체 위의 기저와 좌표]]의 것이다.

**특성다항식과 특성근.** 다항식 $X^2 - c_1 X - c_0 \in F[X]$를 이 점화식의 **특성다항식**(characteristic polynomial of the recurrence)이라 하고, 그 근, 곧 $t^2 - c_1 t - c_0 = 0$인 $t \in F$를 이 점화식의 ($F$에서의) **특성근**(characteristic root)이라 한다. $r \in F$에 대하여 $n$에서의 값이 $r^n$인 $F$의 수열을 $(r^n)_{n \ge 0}$으로 쓴다.

1. (대입한 값) $t \in F$이면 특성다항식에 $t$를 대입한 값은 $t^2 - c_1 t - c_0$이다.
2. (거듭제곱 수열) $r \in F$에 대하여 수열 $(r^n)_{n \ge 0}$이 해인 것은 정확히 $r$이 특성근일 때이다.
3. (특성근의 짝) $r$이 특성근이고 $s = c_1 - r$이라 하자. 그러면 $F[X]$에서
   $$
   \begin{aligned}
   &X^2 - c_1 X - c_0 \\
   &\quad = (X - r)(X - s)
   \end{aligned}
   $$
   이고, $r + s = c_1$, $rs = -c_0$이며, 특성근은 정확히 $r$과 $s$이다. 따라서 다음 셋 가운데 정확히 하나가 성립한다.
   - (i) $F$에 특성근이 없다.
   - (ii) 서로 다른 특성근이 정확히 둘 있다.
   - (iii) 특성근이 정확히 하나 $r$ 있고, 특성다항식은 $(X - r)^2$이다.
4. (서로 다른 특성근) $r \ne s$인 두 특성근 $r$, $s$가 있으면, 길이 $2$인 열 $(r^n)_{n \ge 0}, (s^n)_{n \ge 0}$은 $\operatorname{Sol}_F(c_1, c_0)$의 기저이다. 곧 모든 해 $a$에 대하여 $0$ 이상인 모든 정수 $n$에서
   $$
   a_n = \lambda r^n + \mu s^n
   $$
   인 $\lambda, \mu \in F$가 정확히 한 쌍 있고, 그것은
   $$
   \begin{aligned}
   \lambda &= (r - s)^{-1}(a_1 - s a_0), \\
   \mu &= (r - s)^{-1}(r a_0 - a_1)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $F$ be a field and $c_1, c_0 \in F$. Sequences in $F$, the second-order linear recurrence $a_{n+2} = c_1 a_{n+1} + c_0 a_n$ with coefficients $c_1$, $c_0$, and its set of solutions $\operatorname{Sol}_F(c_1, c_0)$ are as in the entry on recurrences determined by two initial terms. The polynomial ring $F[X]$ and its reading convention are as in the entry on polynomial rings, the value $f(t)$ of a polynomial $f$ at $t \in F$ and roots as in the entry on the evaluation homomorphism, and powers $r^n$ ($r^0 = 1$, $0^0 = 1$) as in the entry on finite products and powers in a commutative ring. Bases and coordinates are as in the entry on bases over a field.

**Characteristic polynomial and characteristic roots.** The polynomial $X^2 - c_1 X - c_0 \in F[X]$ is called the **characteristic polynomial of the recurrence**, and its roots, that is, the $t \in F$ with $t^2 - c_1 t - c_0 = 0$, are called the **characteristic roots** of the recurrence (in $F$). For $r \in F$, write $(r^n)_{n \ge 0}$ for the sequence in $F$ whose value at $n$ is $r^n$.

1. (Values) For $t \in F$, the value of the characteristic polynomial at $t$ is $t^2 - c_1 t - c_0$.
2. (Power sequences) For $r \in F$, the sequence $(r^n)_{n \ge 0}$ is a solution exactly when $r$ is a characteristic root.
3. (Pairs of characteristic roots) Let $r$ be a characteristic root and $s = c_1 - r$. Then in $F[X]$
   $$
   \begin{aligned}
   &X^2 - c_1 X - c_0 \\
   &\quad = (X - r)(X - s),
   \end{aligned}
   $$
   $r + s = c_1$, $rs = -c_0$, and the characteristic roots are exactly $r$ and $s$. Hence exactly one of the following holds.
   - (i) $F$ contains no characteristic root.
   - (ii) There are exactly two distinct characteristic roots.
   - (iii) There is exactly one characteristic root $r$, and the characteristic polynomial is $(X - r)^2$.
4. (Distinct characteristic roots) If there are two characteristic roots $r$, $s$ with $r \ne s$, then the list $(r^n)_{n \ge 0}, (s^n)_{n \ge 0}$ of length $2$ is a basis of $\operatorname{Sol}_F(c_1, c_0)$. That is, for every solution $a$ there is exactly one pair $\lambda, \mu \in F$ with
   $$
   a_n = \lambda r^n + \mu s^n
   $$
   for every integer $n \ge 0$, namely
   $$
   \begin{aligned}
   \lambda &= (r - s)^{-1}(a_1 - s a_0), \\
   \mu &= (r - s)^{-1}(r a_0 - a_1).
   \end{aligned}
   $$
:::

## 직관

등비수열 $r^n$은 한 칸 갈 때마다 $r$배가 됩니다. 이런 수열이 점화식 $a_{n+2} = c_1 a_{n+1} + c_0 a_n$을 만족하려면 $r^n$을 공통으로 묶은 $r^n(r^2 - c_1 r - c_0)$이 $0$이어야 하므로, 결국 $r$이 이차방정식 $r^2 = c_1 r + c_0$의 근이면 됩니다. 점화식이라는 무한히 많은 조건이 이차식 하나로 줄어드는 셈입니다.

해 전체는 $2$차원이므로([[two-term-recurrence|두 항으로 정하는 점화식]]의 (4)) 서로 다른 등비수열 해 두 개를 찾으면 모든 해를 그 둘의 일차결합으로 나타낼 수 있습니다. 두 등비수열의 처음 두 항은 $(1, r)$, $(1, s)$이고, 이 둘이 같은 방향이 아니라는 조건이 바로 $r \ne s$입니다. 처음 두 항 $a_0$, $a_1$을 맞추도록 $\lambda$, $\mu$를 고르면 끝입니다.

특성근이 하나뿐이면 등비수열 해가 하나뿐이어서 이 방법으로는 모자라고, 특성근이 $F$에 없으면 등비수열 해가 하나도 없습니다. 앞의 경우는 [[linear-recurrence-repeated-root|중근인 특성근]]이 다룹니다.

## 증명

:::idea
$r^{n+2} - c_1 r^{n+1} - c_0 r^n = r^n(r^2 - c_1 r - c_0)$이라는 한 줄이 (2)이고, (3)은 다항식을 전개해 계수를 비교한 것이다. (4)는 두 항으로 정하는 점화식의 (4)의 (iii)에 $D = s - r$을 넣는다.
:::

:::hint
(2)의 역방향은 $n = 0$의 등식 하나만 보면 된다.
:::

:::hint
(3)에서 $(X - r)(X - s)$의 상수항 $rs = r(c_1 - r)$을 $r^2 = c_1 r + c_0$으로 바꿔 보라.
:::

:::proof
$F$의 계산은 [[ring|환]]과 [[field|체]]의 정의(가환환의 결합·교환·분배법칙)와 [[ring-basic-properties|환의 기본 성질]]을 쓴다.

**(1)** 다항식 $X^2 - c_1 X - c_0$은 [[polynomial-ring|다항식환]]의 (5)의 (i)의 꼴로 계수가 $-c_0$, $-c_1$, $1$인 $\sum_{k=0}^{2} a_k X^k$이다(읽는 약속에 의해 $c_1 X$는 $\kappa(c_1)X$, $X^1 = X$, $X^0 = 1$). [[evaluation-homomorphism|대입 준동형]]의 (1)에 의해 $t$를 대입한 값은 $-c_0 + (-c_1)t + 1 \cdot t^2 = t^2 - c_1 t - c_0$이다([[finite-sums-in-a-ring|환의 유한 합]]의 (2)와 환의 기본 성질의 (2)).

**(2)** 모든 $n \ge 0$에서 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (ii)에 의해 $r^{n+2} = r^n r^2$, $r^{n+1} = r^n r$이므로
$$
\begin{aligned}
&r^{n+2} - (c_1 r^{n+1} + c_0 r^n) \\
&\quad = r^n (r^2 - c_1 r - c_0)
\end{aligned}
$$
이다(분배법칙과 환의 기본 성질의 (4)). $r$이 특성근이면 (1)에 의해 괄호 안이 $0$이므로 왼쪽이 $0$이고, 모든 $n$에서 $r^{n+2} = c_1 r^{n+1} + c_0 r^n$이다. 곧 $(r^n)$은 해이다. 거꾸로 $(r^n)$이 해이면 $n = 0$에서 $r^0 = 1$이므로 $r^2 = c_1 r + c_0$, 곧 $r^2 - c_1 r - c_0 = 0$이고 $r$은 특성근이다.

**(3)** $r$이 특성근이므로 $r^2 = c_1 r + c_0$이다. $s = c_1 - r$이면 $r + s = c_1$이고
$$
\begin{aligned}
rs &= c_1 r - r^2 \\
&= c_1 r - (c_1 r + c_0) = -c_0
\end{aligned}
$$
이다. $F[X]$는 단위원을 갖는 가환환이므로(다항식환의 (1)) 분배법칙으로 전개하면
$$
\begin{aligned}
&(X - r)(X - s) \\
&\quad = X^2 - (r + s)X + rs \\
&\quad = X^2 - c_1 X - c_0
\end{aligned}
$$
이다. 여기서 $r$, $s$, $r + s$, $rs$는 읽는 약속에 의해 상수 다항식이고, 다항식환의 (3)의 (i)에 의해 $\kappa$는 환 준동형이므로 $\kappa(r) + \kappa(s) = \kappa(r + s)$, $\kappa(r)\kappa(s) = \kappa(rs)$이다. 대입 준동형의 (2)와 (1)에 의해 $t \in F$를 대입한 값은 $(t - r)(t - s)$이다. 체는 정역이므로([[field|체]]의 (3)) [[integral-domain|정역]]의 정의에 의해 이 값이 $0$인 것은 정확히 $t - r = 0$이거나 $t - s = 0$, 곧 $t = r$이거나 $t = s$일 때이다. 따라서 특성근은 정확히 $r$과 $s$이다.

셋 가운데 하나라는 것: 특성근이 없으면 (i)이다. 특성근 $r$이 있으면 특성근 전체는 $\{r, s\}$이고, $r \ne s$이면 (ii), $r = s$이면 특성근은 $r$ 하나이고 특성다항식은 $(X - r)(X - r) = (X - r)^2$이므로 (iii)이다. 특성근의 개수가 $0$, $2$, $1$로 서로 다르므로 둘이 함께 성립하지 않는다.

**(4)** (2)에 의해 $u = (r^n)$과 $v = (s^n)$은 해이고, $u_0 = 1$, $u_1 = r$, $v_0 = 1$, $v_1 = s$이다(가환환의 유한 곱과 거듭제곱의 (6)의 (i)). 따라서
$$
D = u_0 v_1 - u_1 v_0 = s - r
$$
이고 $r \ne s$이므로 $D \ne 0$이다. 두 항으로 정하는 점화식의 (4)의 (iii)에 의해 열 $u, v$는 기저이고, 해 $a$의 좌표는
$$
\begin{aligned}
\lambda &= (s - r)^{-1}(a_0 s - a_1), \\
\mu &= (s - r)^{-1}(a_1 - r a_0)
\end{aligned}
$$
이다. $(s - r)^{-1} = -(r - s)^{-1}$이므로($s - r = -(r - s)$이고, 환의 기본 성질의 (3)에 의해 $(-(r - s))(-(r - s)^{-1}) = (r - s)(r - s)^{-1} = 1$이며 역원은 하나뿐이다) $\lambda = (r - s)^{-1}(a_1 - s a_0)$, $\mu = (r - s)^{-1}(r a_0 - a_1)$이다. 기저의 좌표가 하나뿐이라는 것([[basis-over-a-field|체 위의 기저와 좌표]]의 (1))이 "정확히 한 쌍"이고, $a = \lambda u + \mu v$의 $n$에서의 값이 $\lambda r^n + \mu s^n$이다.
:::

## 예시와 반례

:::example[특성근이 4 와 −3 인 점화식]
$F = \mathbb{R}$([[field|체]]의 (4))에서 $a_{n+2} = a_{n+1} + 12 a_n$을 생각합시다. 특성다항식은 $X^2 - X - 12$이고 $4^2 - 4 - 12 = 0$이므로 $r = 4$는 특성근입니다. (3)에 의해 다른 특성근은 $s = 1 - 4 = -3$이고, 실제로 $X^2 - X - 12 = (X - 4)(X + 3)$입니다. $a_0 = 1$, $a_1 = 11$인 해는 (4)에 의해
$$
\begin{aligned}
\lambda &= 7^{-1}(11 + 3) = 2, \\
\mu &= 7^{-1}(4 - 11) = -1
\end{aligned}
$$
이므로 $a_n = 2 \cdot 4^n - (-3)^n$입니다. 점화식으로 구한 $a_2 = 11 + 12 = 23$, $a_3 = 23 + 132 = 155$는 $32 - 9$, $128 + 27$과 같습니다. 정수끼리의 계산은 실수로서의 계산과 같습니다([[real-number-arithmetic|실수의 계산 법칙]]의 (K7)).
:::

:::example[특성근이 0 인 점화식]
$F = \mathbb{R}$, $c_1 = 5$, $c_0 = 0$이면 점화식은 $a_{n+2} = 5 a_{n+1}$이고 특성다항식 $X^2 - 5X = (X - 0)(X - 5)$의 특성근은 $0$과 $5$입니다. $0^0 = 1$이므로 $(0^n)$은 $1, 0, 0, \dots$이고, 이것은 $a_2 = 5 \cdot 0 + 0 \cdot 1 = 0$, $a_{n+2} = 0$($n \ge 1$)이므로 실제로 해입니다. (4)에 의해 모든 해는 $a_n = \lambda 0^n + \mu 5^n$, $\lambda = 5^{-1}(5 a_0 - a_1)$, $\mu = 5^{-1} a_1$로 쓰입니다. 예를 들어 $a_0 = 3$, $a_1 = 10$이면 $\lambda = 1$, $\mu = 2$이고 해는 $3, 10, 50, 250, \dots$입니다.
:::

:::counterexample[특성근이 없는 실수 점화식]
$F = \mathbb{R}$에서 $a_{n+2} = -a_n$($c_1 = 0$, $c_0 = -1$)의 특성다항식은 $X^2 + 1$입니다. 모든 실수 $t$에서 $0 \le t^2$이고 $0 < 1$이므로 $0 < t^2 + 1$이어서([[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (ii), (iii)과 (2)의 (iv)) 특성근이 없고, (2)에 의해 $(r^n)$ 꼴의 해도 없습니다. 그래도 두 항으로 정하는 점화식의 (4)에 의해 해 공간은 $2$차원이고, 해는 $a_0, a_1, -a_0, -a_1, a_0, \dots$처럼 네 칸마다 되풀이됩니다. 특성근이 없으면 이 항목의 (4)를 쓸 수 없을 뿐, 해가 없는 것은 아닙니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_5$에서 $a_{n+2} = -a_n$의 특성근은?]
$\mathbb{Z}_5$는 체입니다([[finite-integral-domain-is-a-field|유한 정역은 체]]의 (3), $5$는 소수). 특성다항식 $X^2 + [1]$에 $[2]$를 넣으면 $[4] + [1] = [5] = [0]$이므로 $[2]$가 특성근이고, (3)에 의해 다른 특성근은 $[0] - [2] = [3]$입니다($[9] + [1] = [10] = [0]$). $[2] \ne [3]$이므로 모든 해는 $\lambda[2]^n + \mu[3]^n$으로 쓰입니다. 실수에서는 특성근이 없던 점화식이 $\mathbb{Z}_5$에서는 서로 다른 두 특성근을 갖습니다.
:::

:::check[특성근이 $r$, $s$이고 $a_0 = 0$, $a_1 = 1$인 해의 일반항은?]
(4)에서 $\lambda = (r - s)^{-1}(1 - 0) = (r - s)^{-1}$, $\mu = (r - s)^{-1}(0 - 1) = -(r - s)^{-1}$이므로 $a_n = (r - s)^{-1}(r^n - s^n)$입니다.
:::
