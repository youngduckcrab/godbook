---
title: 리우빌의 근사 정리
title_en: Liouville's Approximation Theorem
aliases: [리우빌의 근사 부등식, 대수적 수의 유리수 근사, Liouville's theorem on Diophantine approximation, Liouville's inequality]
kind: theorem
field: number-theory
msc: ["11J68", "11J81"]
level: undergrad
summary: "실수인 대수적 수의 차수가 d 이면 양의 상수 C 가 있어, 그 수와 다른 모든 분수 p/q 와의 거리가 C 를 q 의 d 제곱으로 나눈 것 이상이다. 상수는 정수 계수 다항식에서 식으로 구한다. 따라서 그 수는 d 보다 큰 지수로 근사되지 않고, 모든 자연수 지수로 근사되는 실수는 초월수이다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, real-power, square-root-exists, finite-sum-of-reals, linearity-and-order-of-finite-sums, finite-sums-in-a-ring, mathematical-induction, even-and-odd, prime-number, rational-and-irrational-numbers, rational-numbers-field, floor-function, degree-of-a-polynomial, evaluation-homomorphism, polynomials-and-polynomial-functions, algebraic-number, exponent-of-rational-approximation]
proof: full
sources:
  - ref: afp-transcendental-numbers
    loc: "Liouville_Numbers.thy:96–208, liouville_irrational_algebraic, :211–240, transcendental"
    checked: original
    note: "출처는 무리수인 대수적 수 x 에 대하여 양수 c 와 자연수 n 이 있어 모든 정수 p 와 양의 정수 q 에서 거리가 c/qⁿ 보다 크다는 것을 증명한다. 증명은 근을 갖는 다항식의 차수를 n 으로 두고, 도함수의 절댓값의 상한 M 과 다른 근까지의 거리로 상수를 정한 뒤 평균값 정리를 쓴다. 이 항목은 거듭제곱의 차 yᵏ − xᵏ 의 어림으로 M 을 식으로 정하고, 다항식을 기약으로 잡아 유리수 근을 없앴다. 유리수인 경우(차수 1)도 함께 진술했다."
  - ref: metamath-set-mm
    loc: "set.mm:384652–384660, aalioulem1, :384877–384884, aaliou, :384932–384936, aaliou2"
    checked: original
    note: "aaliou 는 정수 계수 다항식의 근 A 에 대하여 양수 x 가 있어 모든 정수 p 와 자연수 q 에서 A = p/q 이거나 x/q^N < |A − p/q| 라는 꼴이고(N 은 다항식의 차수), 설명 글은 이 꼴이 유리수에도 적용된다고 적는다. (2)와 같은 꼴이다. 등호가 있는지만 다르고, 상수를 줄이면 서로 옮겨진다. aalioulem1 은 다항식의 값에 분모의 거듭제곱을 곱하면 정수라는 보조정리로 (1)의 증명의 첫 단계와 같다. aaliou2 는 실수인 대수적 수마다 자연수 k 와 양수 x 가 있다는 꼴이고 k 가 차수라고 적지 않는다."
  - ref: mathlib4-transcendental-numbers
    loc: "NumberTheory_Transcendental_Liouville_Basic.lean:78–124, exists_one_le_pow_mul_dist, :126–176, exists_pos_real_of_irrational_root"
    checked: original
    note: "출처는 정수 계수 다항식의 근인 무리수에 대하여 같은 어림을 보인다. 분모를 자연수 b 에 대한 b + 1 로 쓴다. 파일의 설명 글(:22–26)이 밝힌 생각, 곧 정수 계수 다항식에 유리수를 대입하고 분모를 없애면 정수가 된다는 것이 (1)의 증명의 생각이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대수적 수와 그 차수, 초월수는 [[algebraic-number|대수적 수와 초월수]]의 것이고, $\mathbb{Z}[X]$는 [[rational-numbers-field|유리수체]]의 (4)의 것, 다항식의 차수는 [[degree-of-a-polynomial|다항식의 차수]]의 것이다. $f \in \mathbb{Z}[X]$에 실수를 대입한 값은 [[evaluation-homomorphism|대입 준동형]]의 뜻이고, "지수 $\mu$로 근사된다"는 [[exponent-of-rational-approximation|지수 μ 로 근사되는 수]]의 것이다. 유한 합 $\sum_{k=1}^{d}$은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다. $x$를 실수라 하자.

1. (다항식의 근과 분수) $f \in \mathbb{Z}[X]$의 차수가 $d \ge 1$이고 $k$차 계수가 $c_k$이며 $f(x) = 0$이라 하자.
   $$
   M = \sum_{k=1}^{d} k\,|c_k|\,(|x| + 1)^{k-1}
   $$
   로 두면 $M \ge 1$이고, 자연수 $q$와 정수 $p$가 $f(p/q) \ne 0$을 만족할 때마다
   $$
   \Bigl| x - \frac{p}{q} \Bigr| \ge \frac{1}{M q^d}
   $$
   이다.
2. (**리우빌의 근사 정리**) $x$가 대수적 수이고 그 차수가 $d$이면, 양의 실수 $C$가 있어 $p/q \ne x$인 모든 자연수 $q$와 모든 정수 $p$에 대하여
   $$
   \Bigl| x - \frac{p}{q} \Bigr| \ge \frac{C}{q^d}
   $$
   이다. $C$는 $p$, $q$보다 먼저 정하고, $p$, $q$에 따라 달라지지 않는다.
3. (지수로 말하기) $x$가 차수 $d$인 대수적 수이면, $x$는 $d$보다 큰 어떤 지수로도 근사되지 않는다. 따라서 모든 자연수 $n$에 대하여 지수 $n$으로 근사되는 실수는 초월수이다.
:::

:::english
Let $x$ be a real number.

1. (Roots and fractions) Let $f \in \mathbb{Z}[X]$ have degree $d \ge 1$ and coefficients $c_k$, and suppose $f(x) = 0$. Put
   $$
   M = \sum_{k=1}^{d} k\,|c_k|\,(|x| + 1)^{k-1}.
   $$
   Then $M \ge 1$, and whenever a natural number $q$ and an integer $p$ satisfy $f(p/q) \ne 0$,
   $$
   \Bigl| x - \frac{p}{q} \Bigr| \ge \frac{1}{M q^d}.
   $$
2. (**Liouville's approximation theorem**) If $x$ is an algebraic number of degree $d$, then there is a positive real number $C$ such that
   $$
   \Bigl| x - \frac{p}{q} \Bigr| \ge \frac{C}{q^d}
   $$
   for all natural numbers $q$ and all integers $p$ with $p/q \ne x$. The constant $C$ is chosen before $p$ and $q$ and does not depend on them.
3. (In terms of exponents) If $x$ is an algebraic number of degree $d$, then $x$ is not approximable with any exponent greater than $d$. Hence a real number that is approximable with exponent $n$ for every natural number $n$ is transcendental.
:::

## 직관

정수 계수 다항식 $f$에 분수 $p/q$를 넣으면 값은 분모가 $q^d$인 분수가 됩니다. 이 값이 $0$이 아니라면 분자가 $0$이 아닌 정수이므로 크기가 $1/q^d$ 이상입니다. 다항식의 값은 "아주 작지만 $0$은 아닌" 상태가 될 수 없는 셈입니다.

이제 $x$가 $f$의 근이라고 합시다. $p/q$가 $x$에 바짝 다가가면 $f(p/q)$도 $f(x) = 0$에 바짝 다가가야 합니다. 그런데 $f(p/q)$는 $1/q^d$보다 작아질 수 없습니다. 그러니 $p/q$는 $x$에 어느 정도 이상 다가갈 수 없습니다. 정리는 이 "어느 정도"를 숫자로 적은 것입니다. $M$은 $f$의 값이 $x$ 근처에서 얼마나 빨리 변할 수 있는지를 누르는 상수입니다.

두 조건이 쓰이는 자리를 눈여겨보세요. $f(p/q) \ne 0$은 분자가 $0$이 아닌 정수라고 말하는 데 쓰입니다. (2)에서 다항식을 최소다항식에서 만든 것으로 잡는 까닭은 이 조건을 저절로 얻기 위해서입니다. 차수가 $2$ 이상인 기약 다항식에는 유리수인 근이 없고, 차수가 $1$이면 근은 $x$ 하나뿐입니다. 계수가 정수라는 것은 분모가 $q^d$라고 말하는 데 쓰입니다.

(3)을 거꾸로 읽으면 초월수를 만드는 방법이 됩니다. 분수로 지나치게 잘 근사되는 수를 만들면 그 수는 어떤 차수의 대수적 수도 될 수 없습니다.

## 증명

:::idea
$q^d f(p/q)$는 $0$이 아닌 정수이므로 $|f(p/q)| \ge 1/q^d$이다. 한편 $|f(p/q)| = |f(p/q) - f(x)| \le M\,|p/q - x|$이다. 두 부등식을 합친다. 뒤의 것은 $p/q$가 $x$에서 거리 $1$ 안에 있을 때만 쓰고, 멀리 있으면 결론이 당연하다.
:::

:::hint[거듭제곱의 차]
$|x| \le B$, $|y| \le B$일 때 $|y^k - x^k|$을 $|y - x|$로 어림해 본다. $y^{k+1} - x^{k+1} = y(y^k - x^k) + (y - x)x^k$이다.
:::

:::hint[(2)에서 다항식 고르기]
$x$를 근으로 갖는 다항식을 아무것이나 고르면 $f(p/q) = 0$인 다른 분수가 있을 수 있다. 어떤 다항식을 고르면 그런 분수가 없는가?
:::

:::proof
**쓰는 사실.** 정수의 합과 곱은 정수이고([[even-and-odd|짝수와 홀수]]의 진술), $0$이 아닌 정수의 절댓값은 $1$ 이상이다([[prime-number|소수]]의 (Z1)). "거듭제곱"은 [[power-of-a-real-number|실수의 거듭제곱]], "유한 합"은 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]], "순서"는 [[order-properties-of-reals|실수의 순서의 성질]]을 가리킨다. $\mathbb{R}$에서 [[finite-sums-in-a-ring|환의 유한 합]]과 거듭제곱은 실수의 유한 합과 거듭제곱으로 읽어도 값이 같다([[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (5)).

**거듭제곱의 차.** $B$가 $0$ 이상인 실수이고 $|x| \le B$, $|y| \le B$이면, 모든 자연수 $k$에서
$$
|y^k - x^k| \le k B^{k-1}\,|y - x|
$$
이다. $k$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $k = 1$이면 $B^0 = 1$이므로 양변이 같다. $k$에서 성립하면
$$
\begin{aligned}
y^{k+1} - x^{k+1} &= y(y^k - x^k) \\
&\quad + (y - x)x^k
\end{aligned}
$$
이고 $|x^k| = |x|^k \le B^k$이므로(거듭제곱의 (4), (6)의 (ii))
$$
\begin{aligned}
|y^{k+1} - x^{k+1}| &\le B \cdot k B^{k-1}\,|y - x| \\
&\quad + B^k\,|y - x| \\
&= (k+1) B^k\,|y - x|
\end{aligned}
$$
이다.

**(1)의 증명.** $B = |x| + 1$로 두면 $B \ge 1$이다. $M$의 항은 모두 $0$ 이상이고, $c_d$는 $0$이 아닌 정수이므로 $k = d$인 항은 $d\,|c_d|\,B^{d-1} \ge 1$이다. 따라서 $M \ge 1$이다.

자연수 $q$와 정수 $p$가 $f(p/q) \ne 0$을 만족한다고 하고 $y = p/q$, $\delta = |x - y|$로 두자. $\delta > 1$이면 $M q^d \ge 1$이므로 $\delta > 1 \ge 1/(Mq^d)$이다.

$\delta \le 1$이라 하자. 그러면 $|y| \le |x| + 1 = B$이고 $|x| \le B$이다. 대입 준동형의 (1)에 의해 $f(y) = \sum_{k=0}^{d} c_k y^k$이고 $f(x)$도 같은 꼴이다. $f(x) = 0$이고 $k = 0$인 항은 서로 같으므로, 거듭제곱의 차의 어림과 유한 합의 (3), (5)에 의해
$$
\begin{aligned}
|f(y)| &= |f(y) - f(x)| \\
&= \Bigl| \sum_{k=1}^{d} c_k (y^k - x^k) \Bigr| \\
&\le \sum_{k=1}^{d} |c_k|\, k B^{k-1} \delta = M\delta
\end{aligned}
$$
이다. 한편
$$
q^d f(y) = \sum_{k=0}^{d} c_k\, p^k q^{d-k}
$$
는 정수의 유한 합이므로 정수이고, $q^d \ne 0$이고 $f(y) \ne 0$이므로 $0$이 아니다. 따라서 $q^d |f(y)| \ge 1$이다. 두 부등식에서 $1 \le q^d |f(y)| \le q^d M \delta$이고, $\delta \ge 1/(Mq^d)$이다.

**(2)의 증명.** 대수적 수와 초월수의 (4)의 (i)에 의해 $d \ge 1$이다. 그 (4)의 (ii)의 다항식 $f \in \mathbb{Z}[X]$를 하나 잡는다. $f$의 차수는 $d$이고 $\mathbb{Q}$ 위에서 기약이며, (4)의 (iv)에 의해 $f(x) = 0$이다. 이 $f$로 (1)의 $M$을 정하고 $C = 1/M$로 두자. $M$은 $f$와 $x$로 정해지고 $p$, $q$는 아직 나오지 않았다.

자연수 $q$와 정수 $p$가 $p/q \ne x$라 하자. $f(p/q) \ne 0$임을 보이면 (1)에서 결론이 나온다. $d \ge 2$이면 (4)의 (iv)에 의해 $f$는 유리수인 근을 갖지 않으므로 $f(p/q) \ne 0$이다. $d = 1$이면 (4)의 (iv)에 의해 $f$의 근인 실수는 $x$ 하나뿐이고 $p/q \ne x$이므로 $f(p/q) \ne 0$이다.

**(3)의 증명.** (2)의 $C$를 잡는다. [[real-power|양수의 실수 거듭제곱]]의 (1)에 의해 지수 $d$의 실수 거듭제곱은 $q^d$과 같다. 지수 μ 로 근사되는 수의 (3)을 $c = C$, $N_0 = 1$, $\nu = d$에 쓰면 $\mu > d$일 때 $x$는 지수 $\mu$로 근사되지 않는다.

실수 $x$가 모든 자연수 $n$에 대하여 지수 $n$으로 근사된다고 하자. $x$가 대수적 수라면 그 차수를 $d$라 할 때 지수 $d + 1$로 근사되지 않아야 하므로 모순이다. 따라서 $x$는 초월수이다.
:::

## 예시와 반례

:::example[2 의 세제곱근]
$x$를 $x^3 = 2$인 양의 실수라 하고 $f = X^3 - 2$로 둡시다. $f$에는 유리수인 근이 없습니다. 근이 유리수라면 양수이므로 그 기약분수 꼴 $p/q$에서 $p^3 = 2q^3$인데, 그러면 $p$가 짝수여야 하고 이어서 $q$도 짝수여야 하기 때문입니다. $M = 3(x + 1)^2$이고 $x < 1.26$이므로 $M < 15.4$입니다. (1)에 의해 모든 분수에 대하여
$$
\Bigl| x - \frac{p}{q} \Bigr| \ge \frac{1}{15.4\, q^3}
$$
입니다. 예를 들어 $5/4$와 $x = 1.25992\dots$의 차이는 약 $0.0099$이고, 오른쪽은 $q = 4$에서 약 $0.0010$입니다.
:::

:::example[유리수에 쓰면]
$x = a/b$가 기약분수 꼴이고 $f = bX - a$이면 $M = b$이고, (1)은 $p/q \ne a/b$일 때 $|a/b - p/q| \ge 1/(bq)$라는 익숙한 부등식입니다. 이 부등식은 더 좋게 고칠 수 없습니다. $a/b = 1/2$, $p/q = 1/3$이면 양변이 모두 $1/6$입니다.
:::

:::counterexample[유리수인 근을 가진 다항식 X³ − X² − 2X + 2]
$\sqrt{2}$는 $f = (X - 1)(X^2 - 2) = X^3 - X^2 - 2X + 2$의 근이기도 합니다. 그런데 $p/q = 1$이면 $f(1) = 0$이어서 $|f(p/q)| \ge 1/q^3$이라는 첫 단계가 무너집니다. (1)에 $f(p/q) \ne 0$이라는 가정을 둔 까닭입니다. (2)는 기약인 $X^2 - 2$를 골라 이런 일을 피합니다.
:::

:::counterexample[√2 에서 차수를 1 로 바꾼 부등식]
차수가 $2$인 $\sqrt{2}$에 대하여 $|\sqrt{2} - p/q| \ge C/q$가 모든 $p/q$에서 성립하는 양수 $C$는 없습니다. 있다면 지수 μ 로 근사되는 수의 (3)에 의해 $\sqrt{2}$가 지수 $2$로 근사되지 않아야 하는데, $\sqrt{2}$는 무리수이므로([[square-root-exists|제곱근의 존재]]의 (3)) 그 항목의 (5)의 (ii)에 어긋납니다. 지수 $1$ 대신 $2$보다 작은 어떤 양의 지수를 써도 같은 까닭으로 그런 $C$가 없습니다. 차수가 $2$일 때 (2)의 지수 $d$는 더 줄일 수 없습니다.
:::

## 확인 질문

:::check[지수 5/2 로 근사되는 실수가 대수적 수라면 그 차수에 대하여 무엇을 말할 수 있는가?]
차수는 $3$ 이상입니다. 차수가 $1$이나 $2$라면 (3)에 의해 $5/2$로 근사되지 않습니다. 이 항목의 정리가 알려 주는 것은 여기까지이고, 그런 대수적 수가 있는지는 말해 주지 않습니다.
:::

:::check[(2)의 상수 C 를 1 보다 크게 잡을 수 있는가?]
없습니다. $q = 1$로 두고 $p = \lfloor x \rfloor + 1$을 잡으면([[floor-function|바닥 함수]]) $0 < p - x \le 1$입니다. $p \ne x$이므로 (2)의 부등식에서 $C \le p - x \le 1$입니다.
:::
