---
title: 정수 로그와 실수 로그
title_en: The Integer Logarithm and the Real Logarithm
aliases: [밑이 b 인 로그, log_b, 로그의 바닥과 정수 로그, logarithm to the base b, binary logarithm]
kind: theorem
field: computer-science
msc: ["68W40", "26A09"]
level: undergrad
summary: 밑이 b 인 실수 로그를 자연로그의 비로 정하고, 정수 로그가 그 바닥이라는 것을 보인다. 자연수 n 의 log_b a 제곱이 a 의 정수 로그 제곱과 상수배 차이라는 것, 자연로그가 n 의 모든 양의 거듭제곱의 O 에 속한다는 것을 증명한다.
requires: [asymptotic-notation, integer-logarithm, growth-of-powers-and-exponentials, prime-number, real-number-arithmetic, order-properties-of-reals, archimedean-property, power-of-a-real-number, floor-function, natural-logarithm, laws-of-logarithm, real-power]
proof: full
sources:
  - ref: morin-open-data-structures
    loc: "Exponentials and Logarithms, latex/intro.tex:407–471"
    checked: original
    note: "출처는 log_b k 를 b^x = k 인 x 로 정하고 밑 바꾸기 log_b k = log_a k / log_a b 를 적는다(461–466줄). 이 항목은 자연로그의 비로 정하며, 실수 거듭제곱의 정의에 의해 두 정의는 같은 수를 준다. (1)–(3)은 이 절에서 다루지 않는다."
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "An Analysis of the Binary Search Algorithm, src/S84.xml:117, 173–188; Review of Logarithms, src/S84.xml:119–169"
    checked: original
    note: "출처는 2^{r−1} ≤ n < 2^r 인 r 을 ⌊log₂ n⌋ + 1 로도 적을 수 있다고 말하고, 세 변에 밑이 2 인 로그를 취해 이것을 보인다. (1)의 첫 문장이 이것을 밑 b 에서 적은 것이고 증명의 방법도 같다. 출처는 밑이 b 인 로그가 밑이 2 인 로그를 log₂ b 로 나눈 것이라는 정리를 증명하고 log₂ 10 의 어림값 3.32192 를 적는다. 예시 '밑을 바꾸면 상수배'의 비와 같은 수이다."
  - ref: erickson-algorithms
    loc: "1.7절 Recursion Trees, p.33"
    checked: original
    note: "재귀 나무의 잎의 수를 세며 r^{log_c n} = n^{log_c r} 을 적는다. (2)의 등식과 같다(출처의 r, c 가 이 항목의 a, b 이다)."
  - ref: barak-introduction-tcs
    loc: "Some rules of thumb for Big-O notation, lec_00_1_math_background.md:629"
    checked: original
    note: "양의 상수 a, ε 에 대해 (log n)^a = o(n^ε) 이라고 증명 없이 적는다. (3)은 a = 1 인 경우를 O 로 적은 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
자연로그 $\ln$은 [[natural-logarithm|자연로그]], 양수의 실수 거듭제곱 $x^y = \exp(y \ln x)$은 [[real-power|양수의 실수 거듭제곱]]의 것이고, $L_b(n)$은 [[integer-logarithm|정수 로그]], $O$와 $\Theta$는 [[asymptotic-notation|큰 O, Ω, Θ]]의 것이다. $b \ge 2$는 정해 둔 정수이다. $\ln b > 0$이므로, 양의 실수 $x$에 대하여
$$
\log_b x = \frac{\ln x}{\ln b}
$$
로 정하고 밑이 $b$인 $x$의 **로그**(logarithm to the base $b$)라 한다. $b^{\log_b x} = x$이다.

1. (정수 로그는 로그의 바닥) 모든 자연수 $n$에서 $L_b(n) = \lfloor \log_b n \rfloor$이다. 곧
   $$
   L_b(n) \le \log_b n < L_b(n) + 1
   $$
   이다. 따라서 $L_b(n)$, $\log_b n$, $\ln n$을 $n$의 함수로 보면 어느 둘이든 서로의 $\Theta$에 속한다.
2. (지수에 놓인 로그) $a \ge 1$이 실수이면 모든 자연수 $n$에서 $n^{\log_b a} = a^{\log_b n}$이고
   $$
   a^{L_b(n)} \le n^{\log_b a} \le a \cdot a^{L_b(n)}
   $$
   이다. 따라서 $a^{L_b(n)}$을 $n$의 함수로 보면 $\Theta(n^{\log_b a})$에 속한다.
3. (로그와 거듭제곱) 실수 $\alpha > 0$에 대하여 $\ln n \in O(n^\alpha)$이다.
:::

:::english
The natural logarithm $\ln$ is that of the entry on the natural logarithm, the real power $x^y = \exp(y \ln x)$ of a positive number is that of the entry on real powers, $L_b(n)$ is the integer logarithm, and $O$ and $\Theta$ are those of the entry on asymptotic notation. Let $b \ge 2$ be a fixed integer. Since $\ln b > 0$, for a positive real number $x$ we put
$$
\log_b x = \frac{\ln x}{\ln b}
$$
and call it the **logarithm to the base $b$** of $x$. We have $b^{\log_b x} = x$.

1. (The integer logarithm is the floor of the logarithm) For all natural numbers $n$ we have $L_b(n) = \lfloor \log_b n \rfloor$, that is,
   $$
   L_b(n) \le \log_b n < L_b(n) + 1.
   $$
   Hence, regarded as functions of $n$, any two of $L_b(n)$, $\log_b n$, $\ln n$ belong to $\Theta$ of each other.
2. (A logarithm in the exponent) If $a \ge 1$ is a real number, then for all natural numbers $n$ we have $n^{\log_b a} = a^{\log_b n}$ and
   $$
   a^{L_b(n)} \le n^{\log_b a} \le a \cdot a^{L_b(n)}.
   $$
   Hence, regarded as a function of $n$, $a^{L_b(n)}$ belongs to $\Theta(n^{\log_b a})$.
3. (Logarithms and powers) For every real number $\alpha > 0$ we have $\ln n \in O(n^\alpha)$.
:::

## 직관

$\log_2 100$은 약 $6.64$이고 $L(100) = 6$입니다. 로그는 $2$를 몇 제곱해야 $100$이 되는지를 실수로 정확히 답하고, 정수 로그는 그 답의 소수 부분을 버립니다. 눈금이 $1$마다 있는 자로 재는 것과 눈금 사이까지 읽는 것의 차이입니다. 차이가 $1$보다 작으므로, 값이 커지는 함수로서는 같은 크기입니다.

많은 책이 병합 정렬의 비용을 $O(n \log n)$으로 적습니다. (1)에 의해 이것은 $O(nL(n))$과 같은 말입니다. 밑이 무엇이든 $\log_b n$은 $\ln n$의 상수배이므로, $O$ 안에서는 밑을 적지 않아도 됩니다.

지수에 놓인 로그는 사정이 다릅니다. $n^{\log_2 3}$과 $n^{\log_3 3} = n$은 크기가 다릅니다. (2)는 이런 꼴이 어디서 오는지 보여 줍니다. 크기를 $b$로 나눌 때마다 일이 $a$배가 되면, $n$에서 $1$까지 내려가는 $L_b(n)$번 동안 일은 $a^{L_b(n)}$배가 됩니다. 이것을 $n$의 거듭제곱으로 적은 것이 $n^{\log_b a}$입니다.

이 항목은 미적분에서 만든 로그와 실수 지수를 씁니다. 정수 로그만으로 적은 진술을 읽을 때는 필요하지 않고, 다른 책의 식과 맞추어 볼 때 필요합니다.

## 증명

:::idea
$b^r \le n < b^{r+1}$에 $\ln$을 취하고 $\ln b$로 나누면 (1)이다. (2)는 양쪽이 모두 $\exp$의 같은 값이라는 계산과 (1)이고, (3)은 정수 로그에서 이미 아는 비교를 옮긴다.
:::

:::hint
$n^{\log_b a}$과 $a^{\log_b n}$을 각각 $\exp$로 적어 지수를 견주어 보라.
:::

:::hint
(3)에서는 $1/m \le \alpha$인 자연수 $m$을 잡고, $L(n)^m \in O(n)$의 양변에 $1/m$제곱을 취한다.
:::

:::proof
$b \ge 2 > 1$이므로 자연로그의 (3)에 의해 $\ln b > 0$이다. 양수의 실수 거듭제곱의 정의에 의해 $b^{\log_b x} = \exp(\log_b x \cdot \ln b) = \exp(\ln x)$이고, 그 항목의 (1)에서 지수를 $1$로 두면 $\exp(\ln x) = x^1 = x$이다. 지수가 $0$ 이상인 정수일 때 실수 거듭제곱은 보통의 거듭제곱과 같다(그 (1)).

**(1)** $r = L_b(n)$이라 하자. $b^r \le n < b^{r+1}$이고 $\ln$이 순증가이므로 자연로그의 (3)과 [[laws-of-logarithm|로그의 법칙]]의 (3)에 의해
$$
r \ln b \le \ln n < (r + 1) \ln b
$$
이다. $\ln b > 0$으로 나누면 $r \le \log_b n < r + 1$이고, [[floor-function|바닥 함수]]의 (1)에 의해 $r = \lfloor \log_b n \rfloor$이다.

세 함수의 값은 모두 $0$ 이상이다. $n \ge b$이면 $L_b(n) \ge 1$이므로
$$
L_b(n) \le \log_b n \le 2 L_b(n)
$$
이고, 따라서 $\log_b n \in \Theta(L_b(n))$이다(큰 O, Ω, Θ의 (7)). $\ln n = (\ln b) \log_b n$이므로 그 (2)에 의해 $\ln n \in \Theta(\log_b n)$이다. $\Theta$가 동치관계이므로(그 (1)) 나머지도 나온다.

**(2)** 정의에 의해
$$
\begin{aligned}
n^{\log_b a} &= \exp\left(\frac{\ln a}{\ln b} \ln n\right) \\
&= \exp\left(\frac{\ln n}{\ln b} \ln a\right) \\
&= a^{\log_b n}
\end{aligned}
$$
이다. $a \ge 1$이므로 양수의 실수 거듭제곱의 (6)(i)에 의해 $x \le y$이면 $a^x \le a^y$이다($a = 1$이면 두 값이 모두 $1$이다). (1)의 두 부등식에 이것을 쓰면
$$
\begin{aligned}
a^{L_b(n)} &\le a^{\log_b n} \\
&\le a^{L_b(n)+1} = a \cdot a^{L_b(n)}
\end{aligned}
$$
이다. 마지막 문장은 큰 O, Ω, Θ의 (7)에서 나온다($c_1 = a^{-1}$, $c_2 = 1$).

**(3)** [[archimedean-property|아르키메데스 성질]]에 의해 $1/m \le \alpha$인 자연수 $m$이 있다. [[growth-of-powers-and-exponentials|거듭제곱, 지수, 계승의 크기]]의 (3)에 의해 실수 $C > 0$과 자연수 $n_0 \ge 2$가 있어 $n \ge n_0$이면 $L(n)^m \le Cn$이다. 이때 $L(n) \ge 1$이므로 양변은 양수이고, 양수의 실수 거듭제곱의 (6)(ii)에 의해 $1/m$제곱을 취해도 순서가 유지된다. 그 (4)(iii), (iv)에 의해
$$
\begin{aligned}
L(n) &= \bigl(L(n)^m\bigr)^{1/m} \\
&\le C^{1/m}\,n^{1/m} \le C^{1/m}\,n^\alpha
\end{aligned}
$$
이다. 마지막 부등식은 $n > 1$이고 $1/m \le \alpha$인 데서 나온다(그 (6)(i)). 따라서 $L(n) \in O(n^\alpha)$이다. (1)에 의해 $\ln n \in O(L(n))$이므로 큰 O, Ω, Θ의 (1)(추이)에 의해 $\ln n \in O(n^\alpha)$이다.
:::

## 예시와 반례

:::example[$a = 4$, $b = 2$와 $n = 100$]
$\log_2 4 = 2$이므로 $n^{\log_2 4} = n^2$이고 $100^2 = 10000$입니다. $L(100) = 6$이므로 $a^{L(n)} = 4^6 = 4096$이고 $a \cdot a^{L(n)} = 16384$입니다. 실제로 $4096 \le 10000 \le 16384$입니다. $n = 64$이면 $4^6 = 4096 = 64^2$으로 왼쪽이 등호입니다.
:::

:::example[밑을 바꾸면 상수배]
$\log_2 1000$은 약 $9.97$이고 $\log_{10} 1000 = 3$입니다. 비는 약 $3.32$이고, 이것은 $\dfrac{\ln 10}{\ln 2}$의 어림값입니다. $n$을 무엇으로 바꾸든($n \ge 2$) $\log_2 n$과 $\log_{10} n$의 비는 이 수로 같습니다.
:::

:::counterexample[지수에 놓인 로그의 밑]
$n^{\log_2 4} = n^2$이고 $n^{\log_4 4} = n$입니다. [[growth-of-powers-and-exponentials|거듭제곱, 지수, 계승의 크기]]의 (1)에 의해 $n^2 \notin O(n)$입니다. 로그가 지수에 있으면 밑을 바꾸는 상수배가 지수에 곱해지므로 함수의 크기가 달라질 수 있습니다.
:::

## 확인 질문

:::check[$3^{L(n)}$과 $n^2$ 가운데 어느 것이 $O$ 의 뜻으로 더 작습니까?]
$3^{L(n)}$입니다. $3^{L(n)} \le 4^{L(n)} = (2^{L(n)})^2 \le n^2$이므로 $3^{L(n)} \in O(n^2)$입니다. 거꾸로 $n^2 \le C \cdot 3^{L(n)}$이면 $4^{L(n)} \le n^2 \le C \cdot 3^{L(n)}$, 곧 $\left(\tfrac{4}{3}\right)^{L(n)} \le C$입니다. $L(n)$은 얼마든지 커지므로 큰 $n$에서 모두 성립할 수는 없습니다.
:::

:::check[$a$가 $0 < a < 1$이면 (2)의 부등식은 어떻게 됩니까?]
방향이 바뀝니다. 이때 $x \le y$이면 $a^x \ge a^y$이므로 $a \cdot a^{L_b(n)} \le n^{\log_b a} \le a^{L_b(n)}$입니다. 예를 들어 $a = \tfrac{1}{2}$, $b = 2$, $n = 3$이면 $n^{\log_2 (1/2)} = 3^{-1} = \tfrac{1}{3}$이고 $\tfrac{1}{4} \le \tfrac{1}{3} \le \tfrac{1}{2}$입니다.
:::
