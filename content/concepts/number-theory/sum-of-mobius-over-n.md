---
title: 뫼비우스 함수를 n 으로 나눈 합의 어림
title_en: A Bound for the Sum of the Möbius Function over n
aliases: [Σμ(n)/n 의 어림, 뫼비우스 함수의 역수 가중 합, sum of mu(n)/n, partial sums of mu(n)/n]
kind: theorem
field: number-theory
msc: ["11N37"]
level: undergrad
summary: 1 ≤ x 인 실수 x 에서 n = 1 부터 ⌊x⌋ 까지의 μ(n)/n 의 합에 x 를 곱한 것은 1 과, μ(n) 에 x/n 의 바닥을 뺀 나머지를 곱한 것들의 합이다. 이것으로 그 합의 절댓값이 1 이하이고, 1 과 같은 것은 정확히 1 ≤ x < 2 일 때임을 보인다.
requires: [prime-number, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, floor-function, finite-sum-of-reals, splitting-and-shifting-finite-sums, linearity-and-order-of-finite-sums, triangle-inequality, mobius-function]
proof: full
sources:
  - ref: oi-wiki-arithmetic-functions
    loc: 莫比乌斯反演 (mobius.md), 拓展形式 소절의 拓展四와 그 증명 mobius.md:270–300, 推论과 그 증명 mobius.md:302–310; 狄利克雷卷积 (dirichlet.md), Dirichlet 生成函数 절의 Euler 乘积 소절 dirichlet.md:274–278
    checked: original
    note: "출처의 拓展四는 [1, ∞) 위의 함수 F, G 에 대해 F(x) = Σ_{n=1}^{⌊x⌋} G(x/n) 인 것과 G(x) = Σ_{n=1}^{⌊x⌋} μ(n)F(x/n) 인 것이 같다고 적고(mobius.md:272–278), 推论은 이것을 바닥 꼴 f(n) = Σ_{k=1}^{n} g(⌊n/k⌋) 로 옮긴다(mobius.md:302–310). G = 1 이면 F(x) = ⌊x⌋ 이므로 Σ_{n=1}^{⌊x⌋} μ(n)⌊x/n⌋ = 1 이고, 이 항목은 이 등식을 4단원 뫼비우스 함수의 (5)에서 인용한다. 출처는 Σ_{n=1}^{∞} μ(n)/n^s = 1/ζ(s) 를 뫼비우스 함수의 디리클레 생성함수로 적는다(dirichlet.md:274–278). 이 항목은 s = 1 의 앞부분 합만 다루고 무한 합이나 ζ 는 쓰지 않는다. (1)의 바닥을 뺀 꼴과 (2)(3)의 어림과 증명은 이 사이트가 쓴 것이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. Σd(n) 어림(N ≤ 3000), Σ_{n≤12} μ(n)/n, Lebl 의 Mascheroni 검색 재확인."
added: 2026-12-15
---

:::statement
뫼비우스 함수 $\mu$는 [[mobius-function|뫼비우스 함수]]의 것이고, 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이며, 실수의 유한 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것이고, 절댓값은 [[absolute-value|절댓값]]의 것이다. 아래에서 $x$는 $1 \le x$인 실수이고, 합 $\sum_{n=1}^{\lfloor x \rfloor}$의 항은 $1 \le n \le \lfloor x \rfloor$에서 정해진 것이다. $1 \le \lfloor x \rfloor$이다.

1. (바닥을 뺀 꼴) $1 \le n \le \lfloor x \rfloor$인 정수 $n$마다 $0 \le \dfrac{x}{n} - \left\lfloor \dfrac{x}{n} \right\rfloor < 1$이고
   $$
   \begin{aligned}
   &x \sum_{n=1}^{\lfloor x \rfloor} \frac{\mu(n)}{n} \\
   &\quad = 1 + \sum_{n=1}^{\lfloor x \rfloor} \mu(n) \left( \frac{x}{n} - \left\lfloor \frac{x}{n} \right\rfloor \right)
   \end{aligned}
   $$
   이다.
2. (어림)
   $$
   \left| \sum_{n=1}^{\lfloor x \rfloor} \frac{\mu(n)}{n} \right| \le 1
   $$
   이다. 특히 모든 자연수 $N$에서 $\left| \sum_{n=1}^{N} \mu(n)/n \right| \le 1$이다.
3. (등호) $1 \le x < 2$이면 $\sum_{n=1}^{\lfloor x \rfloor} \mu(n)/n = 1$이고, $2 \le x$이면
   $$
   \left| \sum_{n=1}^{\lfloor x \rfloor} \frac{\mu(n)}{n} \right| < 1
   $$
   이다. 따라서 자연수 $N$에서 $\left| \sum_{n=1}^{N} \mu(n)/n \right| = 1$인 것은 정확히 $N = 1$일 때이다.
:::

:::english
The Möbius function $\mu$ is as in the entry on the Möbius function, the floor $\lfloor x \rfloor$ is as in the entry on the floor function, finite sums of reals are as in the entry on finite sums of reals, and absolute values are as in the entry on absolute value. Below, $x$ is a real number with $1 \le x$, and the terms of a sum $\sum_{n=1}^{\lfloor x \rfloor}$ are those given for $1 \le n \le \lfloor x \rfloor$. We have $1 \le \lfloor x \rfloor$.

1. (Removing the floors) For every integer $n$ with $1 \le n \le \lfloor x \rfloor$ we have $0 \le \dfrac{x}{n} - \left\lfloor \dfrac{x}{n} \right\rfloor < 1$, and
   $$
   \begin{aligned}
   &x \sum_{n=1}^{\lfloor x \rfloor} \frac{\mu(n)}{n} \\
   &\quad = 1 + \sum_{n=1}^{\lfloor x \rfloor} \mu(n) \left( \frac{x}{n} - \left\lfloor \frac{x}{n} \right\rfloor \right).
   \end{aligned}
   $$
2. (The bound)
   $$
   \left| \sum_{n=1}^{\lfloor x \rfloor} \frac{\mu(n)}{n} \right| \le 1.
   $$
   In particular, $\left| \sum_{n=1}^{N} \mu(n)/n \right| \le 1$ for every natural number $N$.
3. (Equality) If $1 \le x < 2$, then $\sum_{n=1}^{\lfloor x \rfloor} \mu(n)/n = 1$; if $2 \le x$, then
   $$
   \left| \sum_{n=1}^{\lfloor x \rfloor} \frac{\mu(n)}{n} \right| < 1.
   $$
   Hence for a natural number $N$, $\left| \sum_{n=1}^{N} \mu(n)/n \right| = 1$ exactly when $N = 1$.
:::

## 직관

$|\mu(n)| \le 1$만 쓰면 $\sum_{n=1}^{N} \mu(n)/n$의 절댓값은 $N$번째 조화수 이하라는 것밖에 모르고, 조화수는 $\ln N$처럼 끝없이 커집니다. 그런데 실제로는 $+1$과 $-1$이 서로 지워져 합이 $-1$과 $1$ 사이에 머뭅니다. 이 항목은 그 지워짐을 [[mobius-function|뫼비우스 함수]]의 (5), 곧 $\sum \mu(n) \lfloor x/n \rfloor = 1$이라는 정확한 등식에서 끌어냅니다.

$\lfloor x/n \rfloor$를 $x/n$으로 바꾸면 항마다 $\mu(n)$에 $1$보다 작은 수를 곱한 만큼 달라집니다. 그 차이를 모두 더해도 크기는 대략 항의 개수 $\lfloor x \rfloor$를 넘지 못하고, 이것을 $x$로 나누면 $1$ 정도가 됩니다. 정확히는 $n = 1$의 차이가 $x - \lfloor x \rfloor$이고 나머지 $\lfloor x \rfloor - 1$개가 각각 $1$보다 작아서, $1$과 합치면 꼭 $x$ 이하가 됩니다.

이 항목은 $\sum_{n=1}^{N} \mu(n)/n$이 $N$이 커질 때 수렴하는지는 다루지 않습니다. $-1$과 $1$ 사이에 머문다는 것만 말합니다.

## 증명

:::idea
뫼비우스 함수의 (5)의 등식에서 $\lfloor x/n \rfloor = x/n - (x/n - \lfloor x/n \rfloor)$로 바꿔 쓰면 (1)이고, (1)의 오른쪽을 항마다 절댓값으로 누르면 $x$ 이하가 됩니다.
:::

:::hint
$n = 1$의 항 $\mu(1)(x - \lfloor x \rfloor)$와 나머지 항을 따로 누르십시오.
:::

:::proof
(합)은 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 번호이고, (뫼)는 [[mobius-function|뫼비우스 함수]]의 번호이며, 실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 번호를 "순서의"로 인용한다. 정수의 순서는 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z7)로 다룬다. 이 증명에서 $N = \lfloor x \rfloor$, $S = \sum_{n=1}^{N} \mu(n)/n$으로 쓰고, $1 \le n \le N$인 정수 $n$마다 $r_n = x/n - \lfloor x/n \rfloor$로 쓴다.

진술의 "$1 \le \lfloor x \rfloor$"는 [[floor-function|바닥 함수]]의 (1)의 (i)을 정수 $1$에 쓴 것이다.

**(1)** 바닥 함수의 (3)을 실수 $x/n$에 쓰면 $0 \le r_n < 1$이다. $\lfloor x/n \rfloor = x/n - r_n$이고 $\mu(n) \cdot \dfrac{x}{n} = x \cdot \dfrac{\mu(n)}{n}$이므로((K1)–(K3)), (합)의 (1)에 의해
$$
\begin{aligned}
\sum_{n=1}^{N} \mu(n) \left\lfloor \frac{x}{n} \right\rfloor &= x S - \sum_{n=1}^{N} \mu(n) r_n
\end{aligned}
$$
이다. (뫼)의 (5)에 의해 왼쪽은 $1$이므로, 양변에 $\sum_{n=1}^{N} \mu(n) r_n$을 더하면 $xS = 1 + \sum_{n=1}^{N} \mu(n) r_n$이다.

**(2)** $T = \sum_{n=1}^{N} \mu(n) r_n$이라 하자. (뫼)의 (4)의 (iii)에 의해 $|\mu(n)| \le 1$이고, $0 \le r_n$이므로 [[absolute-value|절댓값]]의 (4), (1)과 순서의 (4)의 (iii)에 의해 $|\mu(n) r_n| = |\mu(n)|\,r_n \le r_n$이다. 또 (뫼)의 (3)에 의해 $\mu(1) = 1$이고 $r_1 = x - \lfloor x \rfloor$이다($\lfloor x/1 \rfloor = \lfloor x \rfloor$).

- [[splitting-and-shifting-finite-sums|유한 합의 쪼개기와 첨자 옮기기]]의 (1)을 $m = 1$, $k = 1$에 쓰고 [[finite-sum-of-reals|실수의 유한 합]]의 (2)를 쓰면 $T = r_1 + \sum_{n=2}^{N} \mu(n) r_n$이다.
- (합)의 (5)와 (3)에 의해 $\left| \sum_{n=2}^{N} \mu(n) r_n \right| \le \sum_{n=2}^{N} |\mu(n) r_n| \le \sum_{n=2}^{N} r_n$이다.
- $2 \le n \le N$에서 $r_n < 1$이므로 (합)의 (4)에 의해 $\sum_{n=2}^{N} r_n \le (N - 1) \cdot 1 = N - 1$이다. $N = 1$이면 이 합은 빈 합 $0 = N - 1$이다.

[[triangle-inequality|삼각부등식]]의 (1)을 $1 + T$와 $T = r_1 + \sum_{n=2}^{N} \mu(n) r_n$에 한 번씩 쓰고 위의 두 어림을 넣으면
$$
\begin{aligned}
|xS| &= |1 + T| \le 1 + r_1 + (N - 1) \\
&= 1 + (x - N) + (N - 1) = x
\end{aligned}
$$
이다($|1| = 1$, $|r_1| = r_1$은 절댓값의 (1)). $0 < x$이므로 절댓값의 (1), (4)에 의해 $|xS| = x|S|$이고, 순서의 (6)의 (iv)에 의해 $x|S| \le x \cdot 1$에서 $|S| \le 1$이다.

"특히"는 자연수 $N$에 $x = N$을 쓴 것이다. 바닥 함수의 (3)에 의해 $\lfloor N \rfloor = N$이다.

**(3)** $1 \le x < 2$이면 바닥 함수의 (1)에 의해 $\lfloor x \rfloor = 1$이고($1 \le x < 1 + 1$), 실수의 유한 합의 (2)와 (뫼)의 (3)에 의해 $S = \mu(1)/1 = 1$이다.

$2 \le x$라 하자. 바닥 함수의 (1)의 (i)을 정수 $2$에 쓰면 $2 \le N$이다. $n = 2$에서 $r_2 < 1$이므로, (2)의 셋째 줄에서 (합)의 (4) 대신 (7)을 쓰면 $\sum_{n=2}^{N} r_n < N - 1$이다. 그러면 위의 계산에서 $|xS| < x$이고(순서의 (2)의 (iv)), 순서의 (6)의 (iv)에 의해 $|S| < 1$이다.

마지막 문장: 자연수 $N$에 $x = N$을 쓰면, $N = 1$이면 $1 \le N < 2$이므로 합은 $1$이고, $N \ge 2$이면 절댓값이 $1$보다 작다.
:::

## 예시와 반례

:::example[x = 15/2 에서 (1)의 양변]
$\lfloor 15/2 \rfloor = 7$이고 $\mu(1), \dots, \mu(7)$은 $1, -1, -1, 0, -1, 1, -1$이므로
$$
\begin{aligned}
S &= 1 - \tfrac12 - \tfrac13 - \tfrac15 + \tfrac16 - \tfrac17 \\
&= -\tfrac{1}{105}
\end{aligned}
$$
이고 $xS = -\tfrac{1}{14}$입니다. 오른쪽의 $r_n$은 $n = 1, \dots, 7$에서 $\tfrac12, \tfrac34, \tfrac12, \tfrac78, \tfrac12, \tfrac14, \tfrac{1}{14}$이고, $\mu(n) r_n$의 합은 $\tfrac12 - \tfrac34 - \tfrac12 + 0 - \tfrac12 + \tfrac14 - \tfrac{1}{14} = -1 - \tfrac{1}{14}$이므로 오른쪽도 $1 - 1 - \tfrac{1}{14} = -\tfrac{1}{14}$입니다.
:::

:::example[항마다 누른 어림과의 비교]
삼각부등식만 쓰면 $\left| \sum_{n=1}^{N} \mu(n)/n \right| \le \sum_{n=1}^{N} |\mu(n)|/n$이고, $N = 2$에서도 오른쪽은 $1 + \tfrac12 = \tfrac32$로 $1$보다 큽니다. 실제 합은 $1 - \tfrac12 = \tfrac12$입니다. $N = 6$이면 오른쪽은 $1 + \tfrac12 + \tfrac13 + \tfrac15 + \tfrac16 = \tfrac{11}{5}$이지만 실제 합은 $1 - \tfrac12 - \tfrac13 - \tfrac15 + \tfrac16 = \tfrac{2}{15}$입니다. (2)의 어림은 부호가 서로 지워지는 것을 뫼비우스 함수의 (5)를 거쳐 씁니다.
:::

## 확인 질문

:::check[$x = 3$에서 $S$와 (1)의 오른쪽은?]
$\lfloor 3 \rfloor = 3$이고 $S = 1 - \tfrac12 - \tfrac13 = \tfrac16$이므로 $xS = \tfrac12$입니다. $r_1 = 0$, $r_2 = \tfrac32 - 1 = \tfrac12$, $r_3 = 0$이므로 오른쪽은 $1 + \mu(2) \cdot \tfrac12 = 1 - \tfrac12 = \tfrac12$입니다.
:::

:::check[$\sum_{n=1}^{N} \mu(n)/n$가 처음으로 음수가 되는 자연수 $N$과 그때의 값은?]
$N = 1, 2, 3, 4$에서 합은 $1$, $\tfrac12$, $\tfrac16$, $\tfrac16$이고($\mu(4) = 0$), $N = 5$에서 $\tfrac16 - \tfrac15 = -\tfrac{1}{30}$입니다. 따라서 $N = 5$이고 값은 $-\tfrac{1}{30}$입니다. (2)대로 절댓값은 $1$ 이하입니다.
:::
