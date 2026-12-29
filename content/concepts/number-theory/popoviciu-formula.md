---
title: 포포비추의 공식
title_en: Popoviciu's Formula
aliases: [두 동전으로 내는 방법의 수, 제한된 분할 함수, Popoviciu's theorem, number of solutions of ax + by = n, restricted partition function for two parts]
kind: theorem
field: number-theory
msc: ["11D04", "11D07", "11P21"]
level: undergrad
summary: "서로소인 자연수 a, b 와 0 이상인 정수 n 에 대하여 ax + by = n 의 0 이상인 정수해의 수를 n/(ab) 에서 두 소수 부분을 빼고 1 을 더한 식으로 구한다. n 이 ab 만큼 커지면 해는 정확히 하나 늘어난다."
proof: full
requires: [function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, even-and-odd, prime-number, well-ordering-principle, divisibility, division-theorem, greatest-common-divisor, coprime-divisors-product-divides, congruence-modulo-n, congruence-arithmetic, congruence-cancellation, inverse-modulo-n, residues-modulo-n, floor-function, real-number-arithmetic, order-properties-of-reals, real-function-space, convex-set, lattice-points-on-a-segment, coin-problem-for-two-numbers]
sources:
  - ref: beck-robins-frobenius-extension
    loc: "2절 The restricted partition function, Theorem 6 과 뒤의 연습문제 (p.3), Theorem 2 의 증명 뒤의 Note 문단 (p.4), 식 (3) (p.5); 3절 Elementary proofs, Theorem 4 의 둘째 증명 (p.7)"
    checked: original
    note: "Theorem 6 이 (1)이다. 출처는 n 을 양의 정수로 두고, 증명을 적는 대신 유리함수 1/((1 − z^a)(1 − z^b)z^(n+1)) 의 유수로 공식을 얻는 다섯 단계의 연습문제를 준다. 이 항목은 가장 작은 x, y 를 나머지로 정해 직접 세는 다른 증명을 쓰고 n = 0 도 다룬다. 출처의 식 (3)이 (2)의 첫 식이고, 출처는 Theorem 6 에서 곧 나온다고 적는다. 4쪽 끝의 Note 문단은 ab 보다 작은 양의 정수의 표현이 많아야 하나라고 적고, 이것이 (2)의 둘째 주장이다. 3쪽의 연습문제 3 은 b = 1 인 경우이고, 확인 질문 '$a = 1$이면 공식은 어떻게 되나요?' 와 같은 계산이다. 확인 질문 '$4x + 7y = 84$의 $0$ 이상인 정수해는 몇 개인가요?' 는 p.7 의 식 p(kab) = k + 1 에서 k = 3 인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$a$, $b$는 $\gcd(a, b) = 1$인 자연수이고 $a'$, $b'$은
$$
a'a \equiv 1 \pmod b, \qquad b'b \equiv 1 \pmod a
$$
인 정수이다. 이런 $a'$, $b'$은 [[inverse-modulo-n|법 n 에 대한 역원]]의 (1)에 의해 있다. 실수 $t$에 대하여 $\{t\} = t - \lfloor t \rfloor$로 쓴다. $\lfloor t \rfloor$는 [[floor-function|바닥 함수]]의 것이고, $\{t\}$를 이 항목에서 $t$의 **소수 부분**(fractional part)이라 부른다. 이 항목에서 $\{t\}$는 원소가 $t$ 하나인 집합이 아니라 실수이다. $0$ 이상인 정수 $n$에 대하여
$$
\begin{aligned}
P_n = \{&(x, y) \in \mathbb{Z}^2 : x \ge 0,\ y \ge 0, \\
&ax + by = n\}
\end{aligned}
$$
으로 두고, $P_n$의 원소의 개수를 $p_{a,b}(n)$으로 쓴다. (1)에서 $P_n$이 유한집합임도 보인다. $n$이 $a$와 $b$로 [[coin-problem-for-two-numbers|표현되는]] 것은 정확히 $p_{a,b}(n) \ge 1$일 때이다.

다음이 성립한다. 아래에서 $n$은 $0$ 이상인 정수이다.

1. (포포비추의 공식) $P_n$은 유한집합이고
   $$
   \begin{aligned}
   &p_{a,b}(n) \\
   &\quad = \frac{n}{ab} - \left\{\frac{b'n}{a}\right\} - \left\{\frac{a'n}{b}\right\} + 1
   \end{aligned}
   $$
   이다.
2. ($ab$만큼 늘리기) $p_{a,b}(n + ab) = p_{a,b}(n) + 1$이다. 또 $n < ab$이면 $p_{a,b}(n)$은 $0$이거나 $1$이다.
3. (선분의 격자점) $\{(x, y) \in \mathbb{R}^2 : x \ge 0,\ y \ge 0,\ ax + by = n\}$은 $\left(\frac{n}{a}, 0\right)$과 $\left(0, \frac{n}{b}\right)$을 잇는 [[convex-set|선분]]이고, $p_{a,b}(n)$은 이 선분 위의 [[lattice-points-on-a-segment|격자점]]의 개수이다.
:::

:::english
Let $a$, $b$ be natural numbers with $\gcd(a, b) = 1$ and let $a'$, $b'$ be integers with
$$
a'a \equiv 1 \pmod b, \qquad b'b \equiv 1 \pmod a.
$$
Such $a'$, $b'$ exist by (1) of the entry on inverses modulo $n$. For a real number $t$ write $\{t\} = t - \lfloor t \rfloor$, where $\lfloor t \rfloor$ is as in the entry on the floor function; in this entry $\{t\}$ is called the **fractional part** of $t$. In this entry $\{t\}$ is a real number, not the set whose only element is $t$. For a nonnegative integer $n$ put
$$
\begin{aligned}
P_n = \{&(x, y) \in \mathbb{Z}^2 : x \ge 0,\ y \ge 0, \\
&ax + by = n\}
\end{aligned}
$$
and write $p_{a,b}(n)$ for the number of elements of $P_n$. That $P_n$ is finite is also shown in (1). The integer $n$ is representable by $a$ and $b$ exactly when $p_{a,b}(n) \ge 1$.

The following hold. Below, $n$ is a nonnegative integer.

1. (Popoviciu's formula) $P_n$ is a finite set and
   $$
   \begin{aligned}
   &p_{a,b}(n) \\
   &\quad = \frac{n}{ab} - \left\{\frac{b'n}{a}\right\} - \left\{\frac{a'n}{b}\right\} + 1.
   \end{aligned}
   $$
2. (Adding $ab$) $p_{a,b}(n + ab) = p_{a,b}(n) + 1$. Moreover, if $n < ab$, then $p_{a,b}(n)$ is $0$ or $1$.
3. (Lattice points on a segment) $\{(x, y) \in \mathbb{R}^2 : x \ge 0,\ y \ge 0,\ ax + by = n\}$ is the segment joining $\left(\frac{n}{a}, 0\right)$ and $\left(0, \frac{n}{b}\right)$, and $p_{a,b}(n)$ is the number of lattice points on this segment.
:::

## 직관

$a$원과 $b$원 동전으로 $n$원을 내는 방법이 몇 가지인지를 묻습니다. 한 방법에서 다른 방법으로 옮겨 가려면 $a$원 동전 $b$개와 $b$원 동전 $a$개를 바꾸면 됩니다. 한 번 바꿀 때 오가는 금액이 $ab$원이므로 방법의 수는 대략 $\frac{n}{ab}$입니다. 두 소수 부분과 $1$은 이 어림을 정확한 값으로 고치는 양입니다.

먼저 꼭 필요한 동전부터 떼어 놓습니다. $n$원에서 $a$원 동전을 몇 개 빼야 $b$의 배수가 되는데, 그 가장 작은 개수가 $b\left\{\frac{a'n}{b}\right\}$입니다. $b$원 동전 쪽에서 똑같이 꼭 필요한 개수는 $a\left\{\frac{b'n}{a}\right\}$입니다. 둘을 떼고 남은 금액은 $ab$의 배수이고, 그것을 $ab$원짜리 묶음으로 나누어 묶음마다 어느 동전으로 낼지 정하면 됩니다. 묶음이 $m$개이면 $a$원 동전으로 내는 묶음의 수가 $0$부터 $m$까지이므로 방법은 $m + 1$가지입니다. 남은 금액이 음수이면 $-ab$일 수밖에 없고($m = -1$), 이때는 방법이 없습니다.

## 증명

:::idea
$x$를 $b$로, $y$를 $a$로 나눈 나머지는 모든 해에서 같고, 각각 $a'n$과 $b'n$의 나머지 $x_0$, $y_0$이다. 해는 $(x_0 + ib, y_0 + ja)$이고 $i + j$가 일정한 값 $m$이다.
:::

:::hint
$ax + by = n$의 양변에 $a'$을 곱하고 법 $b$로 보십시오.
:::

:::hint
$n - ax_0 - by_0 = abm$으로 쓰면 $m \ge -1$입니다. $m = -1$일 때도 해의 수는 $m + 1$입니다.
:::

:::proof
정수의 합·차·곱이 정수라는 것([[even-and-odd]]에서 받아들임)과 (Z1)([[prime-number|소수]])을 쓴다. 합동의 계산은 [[congruence-arithmetic|합동은 덧셈, 곱셈과 양립한다]]의 것이다. $n$을 고정한다.

$a'n$을 $b$로 나눈 나머지를 $x_0$, $b'n$을 $a$로 나눈 나머지를 $y_0$이라 하자. $0 \le x_0 \le b - 1$, $0 \le y_0 \le a - 1$이고, 바닥 함수의 (4)에 의해
$$
x_0 = b\left\{\frac{a'n}{b}\right\}, \qquad y_0 = a\left\{\frac{b'n}{a}\right\}
$$
이다.

**남는 수 $m$.** [[residues-modulo-n|법 n 의 나머지]]의 (1)에 의해 $x_0 \equiv a'n \pmod b$이므로 $ax_0 \equiv aa'n \equiv n \pmod b$이고, $b \mid n - ax_0 - by_0$이다. 마찬가지로 $y_0 \equiv b'n \pmod a$에서 $by_0 \equiv bb'n \equiv n \pmod a$이고 $a \mid n - ax_0 - by_0$이다. $\gcd(a, b) = 1$이므로 [[coprime-divisors-product-divides|서로소인 두 약수의 곱]]에 의해 $n - ax_0 - by_0 = abm$인 정수 $m$이 있다. $n \ge 0$이고
$$
\begin{aligned}
ax_0 + by_0 &\le a(b - 1) + b(a - 1) \\
&= 2ab - a - b < 2ab
\end{aligned}
$$
이므로 $abm > -2ab$이고 $m > -2$, 곧 $m \ge -1$이다.

**해의 꼴.** $(x, y) \in P_n$이라 하자. $by \equiv 0 \pmod b$이므로 $ax \equiv n \equiv ax_0 \pmod b$이고, $\gcd(a, b) = 1$이므로 [[congruence-cancellation|합동식의 소거 법칙]]에 의해 $x \equiv x_0 \pmod b$이다. 곧 $x = x_0 + ib$인 정수 $i$가 있다. $i \le -1$이면 $x \le (b - 1) - b < 0$이므로 $i \ge 0$이다. $a$와 $b$를 바꾸어 같은 논법을 쓰면 $by \equiv n \equiv by_0 \pmod a$에서 $y = y_0 + ja$이고, $j \le -1$이면 $y \le (a - 1) - a < 0$이므로 $j$는 $0$ 이상인 정수이다. $n = ax + by = ax_0 + by_0 + ab(i + j)$이므로 $i + j = m$이다.

거꾸로 $i, j \ge 0$이고 $i + j = m$인 정수 $i$, $j$에 대하여 $(x_0 + ib, y_0 + ja)$는 $0$ 이상인 정수의 쌍이고 $ax + by = ax_0 + by_0 + abm = n$이므로 $P_n$의 원소이다.

**1의 증명.** $m + 1 \ge 0$이다. $k \in \{1, \dots, m + 1\}$을
$$
\begin{aligned}
\bigl(&x_0 + (k - 1)b, \\
&y_0 + (m + 1 - k)a\bigr)
\end{aligned}
$$
로 보내는 함수는 위의 두 문단에 의해 $\{1, \dots, m + 1\}$에서 $P_n$ 위로의 함수이고, $b \ne 0$이므로 첫째 값이 $k$를 정해 단사이다. 따라서 $P_n$은 원소를 $m + 1$개 갖는다([[finite-set]]. $m = -1$이면 $P_n = \emptyset$이다). $m$의 정의에서
$$
\begin{aligned}
p_{a,b}(n) &= m + 1 \\
&= \frac{n}{ab} - \frac{x_0}{b} - \frac{y_0}{a} + 1
\end{aligned}
$$
이고, $x_0$과 $y_0$의 식을 넣으면 공식이 된다.

**2의 증명.** $\frac{a'(n + ab)}{b} = \frac{a'n}{b} + a'a$이고 $a'a$는 정수이므로 바닥 함수의 (2)에 의해 소수 부분은 $\frac{a'n}{b}$의 것과 같다. $\frac{b'(n + ab)}{a} = \frac{b'n}{a} + b'b$도 그렇다. 따라서 (1)의 공식에서 첫 항만 $1$ 커진다. $n < ab$이면 $abm = n - ax_0 - by_0 \le n < ab$이므로 $m < 1$, 곧 $m \le 0$이고 $p_{a,b}(n) = m + 1 \le 1$이다.

**3의 증명.** $0 \le t \le 1$이면 $(1 - t)\left(\frac{n}{a}, 0\right) + t\left(0, \frac{n}{b}\right)$의 두 값은 $0$ 이상이고 $a \cdot \frac{(1 - t)n}{a} + b \cdot \frac{tn}{b} = n$이다. 거꾸로 $x, y \ge 0$이고 $ax + by = n$이라 하자. $n = 0$이면 $ax = by = 0$이므로 $(x, y) = (0, 0)$이고, 이 점은 두 끝점과 같다. $n > 0$이면 $t = \frac{by}{n}$으로 두자. $0 \le by \le n$이므로 $0 \le t \le 1$이고, $x = \frac{n - by}{a} = (1 - t)\frac{n}{a}$, $y = t\frac{n}{b}$이다. 이 선분의 점 가운데 두 값이 모두 정수인 것이 $P_n$의 원소이다.
:::

## 예시와 반례

:::example[3 과 5 로 22 를 내기]
$a = 3$, $b = 5$이면 $2 \cdot 3 \equiv 1 \pmod 5$, $2 \cdot 5 \equiv 1 \pmod 3$이므로 $a' = b' = 2$로 잡을 수 있습니다. $n = 22$이면
$$
\begin{aligned}
&\frac{22}{15} - \left\{\frac{44}{3}\right\} - \left\{\frac{44}{5}\right\} + 1 \\
&\quad = \frac{22}{15} - \frac{2}{3} - \frac{4}{5} + 1 = 1
\end{aligned}
$$
입니다. 하나뿐인 해는 $(4, 2)$입니다. $n = 37 = 22 + 15$이면 (2)에 의해 해가 둘이고, $(9, 2)$와 $(4, 5)$입니다. $n = 7 = 22 - 15$에서는 해가 없습니다.
:::

:::counterexample[서로소가 아닌 두 수에서 ab 만큼 늘리기]
$a = 4$, $b = 6$이면 법 $6$에서 $4$의 역원이 없으므로 공식의 $a'$부터 정해지지 않습니다. (2)의 첫 식도 성립하지 않습니다. $4x + 6y = 12$의 해는 $(3, 0)$, $(0, 2)$의 두 개이고, $4x + 6y = 12 + 24 = 36$의 해는 $(9, 0)$, $(6, 2)$, $(3, 4)$, $(0, 6)$의 네 개여서 둘이 늘어납니다.
:::

## 확인 질문

:::check[$a = 1$이면 공식은 어떻게 되나요?]
$b'n$은 정수이므로 $\left\{\frac{b'n}{1}\right\} = 0$이고 $a' = 1$로 잡을 수 있습니다. 공식은 $\frac{n}{b} - \left\{\frac{n}{b}\right\} + 1 = \left\lfloor \frac{n}{b} \right\rfloor + 1$이 됩니다. $b$원 동전을 $0$개부터 $\left\lfloor \frac{n}{b} \right\rfloor$개까지 쓰고 나머지를 $1$원 동전으로 채우는 방법의 수입니다.
:::

:::check[$4x + 7y = 84$의 $0$ 이상인 정수해는 몇 개인가요?]
$84$는 $4$의 배수이고 $7$의 배수이므로 두 소수 부분이 모두 $0$이고, 해는 $\frac{84}{28} + 1 = 4$개입니다. $(21, 0)$, $(14, 4)$, $(7, 8)$, $(0, 12)$입니다.
:::
