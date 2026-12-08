---
title: 디리클레 근사 정리
title_en: Dirichlet's Approximation Theorem
aliases: [디리클레의 근사 정리, 디오판토스 근사, Dirichlet approximation theorem, Dirichlet's theorem on Diophantine approximation]
kind: theorem
field: number-theory
msc: ["11J04"]
level: undergrad
summary: 실수 x 와 자연수 N 에 대하여 1 ≤ q ≤ N 인 정수 q 와 정수 p 로 |qx − p| ≤ 1/(N + 1) 인 것이 있고, 따라서 |x − p/q| ≤ 1/(q(N + 1)) < 1/q² 이다. p 와 q 는 서로소로 잡을 수 있고, x 가 무리수이면 0 < |qx − p| < 1/(N + 1) 이다. 증명은 kx 의 소수 부분 N + 1 개와 점 1 을 N + 1 개의 구간에 넣는 비둘기집 원리이다.
requires: [prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, function, recursion-theorem, finite-set, pigeonhole-principle, rational-and-irrational-numbers, rational-numbers-field, divisibility, greatest-common-divisor, coprime-divides-product, integer-cancellation, floor-function, square-root-exists]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 5.7절 Sums of Two Squares, Lemma 5.7.5 와 그 증명 (p.119)
    checked: original
    note: "Lemma 5.7.5(p.119)는 실수 x 와 자연수 n 에 대하여 0 < b ≤ n 이고 |x − a/b| ≤ 1/(b(n + 1)) 인 기약분수 a/b 가 있다고 진술하며, 이 항목의 (1), (2)와 같은 결론이다. 출처의 증명은 x 의 연분수와 Corollary 5.3.11 의 어림 |x − p_m/q_m| < 1/(q_m q_{m+1}) 에서 q_m ≤ n < q_{m+1} 인 m 을 잡는다. 이 항목은 연분수를 쓰지 않고 비둘기집 원리로 증명한다. 출처의 증명이 쓰는 'q_{m+1} ≥ q_m + 1' 은 m = 0 이고 a_1 = 1 이면 q_1 = q_0 = 1 이어서 성립하지 않는다. q_m 은 줄지 않고 m ≥ 1 에서 엄격하게 커지므로, 그런 m 이 있다는 결론은 그대로 성립한다."
  - ref: greicius-elementary-number-theory
    loc: "Pell's equations, th_dirichlet_approx, source/s_pells_eqn.ptx:28–86"
    checked: original
    note: "정리(28–37행)는 무리수 α 에 대하여 gcd(m, n) = 1, n > 0, |nα − m| < 1/n 인 정수 쌍 (m, n) 이 무한히 많다고 진술하고, 출처는 이것을 'Dirichlet's approximation theorem' 이라 부른다. 증명의 앞부분(40–66행)은 [0, 1) 을 길이 1/N 인 N 개의 구간으로 나누고 kα 의 소수 부분 N + 1 개에 비둘기집 원리를 써서 n ≤ N 이고 |nα − m| < 1/N 인 쌍을 얻은 뒤 d = gcd(m, n) 으로 나눠 서로소로 만든다. 이 항목의 (1), (2)의 증명은 같은 발상이고, 점 1 을 더해 N + 2 개의 점을 N + 1 개의 구간에 넣어 어림을 1/(N + 1) 로 줄였다. 46행은 β_k = kα − ⌊α⌋ 로 적는데 ⌊kα⌋ 여야 하고, 40행은 구간의 개수를 n 으로 적는데 N 이어야 한다. 무한히 많은 쌍을 얻는 뒷부분(66–85행)은 N_{k+1} 을 차례로 고르는 꼴이고, 이 항목은 자연수 N 마다의 진술만 싣는다."
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 用渐近分数逼近实数 소절, continued-fraction.md:597–619"
    checked: original
    note: "601–617행의 정리는 무리수 x 에 |x − p/q| < 1/q² 인 기약분수 p/q 가 무한히 많다는 것에 Dirichlet 의 이름을 붙이고 수렴분수의 오차로 증명하며, 619행은 이것을 Dirichlet 근사 정리의 따름으로도 볼 수 있다고 적는다. 이 항목의 (1)의 부등식 |x − p/q| < 1/q² 이 같은 꼴이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산, $-a$, $a^{-1}$, $a/b$는 [[real-number-arithmetic|실수의 계산 법칙]]의 것이고, 순서는 [[real-order-axioms|실수의 순서 공리]]와 [[order-properties-of-reals|실수의 순서의 성질]]의 것이며, 절댓값은 [[absolute-value|절댓값]]의 것, $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다. 유리수와 무리수는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이고, $\gcd$와 서로소는 [[greatest-common-divisor|최대공약수]]의 것이다. $\mathbb{N}$은 양의 정수의 집합이다.

$x$를 실수, $N$을 자연수라 하자.

1. (근사) $1 \le q \le N$인 정수 $q$와 정수 $p$로서
   $$
   |qx - p| \le \frac{1}{N + 1}
   $$
   인 것이 있다. 이때
   $$
   \Bigl|x - \frac{p}{q}\Bigr| \le \frac{1}{q(N + 1)} < \frac{1}{q^2}
   $$
   이다.
2. (서로소로 잡기) (1)의 $p$, $q$를 $\gcd(p, q) = 1$이 되게 잡을 수 있다. 곧 $1 \le q \le N$이고 $\gcd(p, q) = 1$이며 $|qx - p| \le \dfrac{1}{N + 1}$인 정수 $p$, $q$가 있다.
3. (무리수) $x$가 무리수이면, $1 \le q \le N$인 정수 $q$와 정수 $p$가 $|qx - p| \le \dfrac{1}{N + 1}$을 만족할 때 언제나
   $$
   0 < |qx - p| < \frac{1}{N + 1}
   $$
   이다.
:::

:::english
Let $x$ be a real number and $N$ a positive integer.

1. (Approximation) There exist an integer $q$ with $1 \le q \le N$ and an integer $p$ such that
   $$
   |qx - p| \le \frac{1}{N + 1}.
   $$
   For these,
   $$
   \Bigl|x - \frac{p}{q}\Bigr| \le \frac{1}{q(N + 1)} < \frac{1}{q^2}.
   $$
2. (Coprime choice) The integers $p$, $q$ in (1) can be chosen with $\gcd(p, q) = 1$; that is, there exist integers $p$, $q$ with $1 \le q \le N$, $\gcd(p, q) = 1$ and $|qx - p| \le \dfrac{1}{N + 1}$.
3. (Irrational numbers) If $x$ is irrational, then whenever an integer $q$ with $1 \le q \le N$ and an integer $p$ satisfy $|qx - p| \le \dfrac{1}{N + 1}$, we have
   $$
   0 < |qx - p| < \frac{1}{N + 1}.
   $$
:::

## 직관

둘레가 $1$인 원형 트랙을 보폭 $x$로 걷는다고 해 봅시다. $k$걸음을 걸은 뒤 출발점에서 트랙을 따라 잰 위치는 $kx$에서 바퀴 수 $\lfloor kx \rfloor$를 뺀 $kx - \lfloor kx \rfloor$입니다. $0$걸음부터 $N$걸음까지의 위치 $N + 1$개에 "출발점의 바로 앞", 곧 한 바퀴를 막 채운 자리 $1$을 더하면 점이 $N + 2$개이고, 트랙을 길이 $\dfrac{1}{N + 1}$인 칸 $N + 1$개로 나누면 어느 칸에는 점이 둘 들어갑니다.

두 점이 $k$걸음과 $l$걸음의 위치이면, $l - k$걸음은 바퀴 수가 정수 $p$인 거의 온전한 바퀴입니다. 한 점이 자리 $1$이면 그 걸음 수가 한 바퀴를 거의 채운 것입니다. 어느 쪽이든 $q$걸음($1 \le q \le N$)의 길이 $qx$가 정수 $p$와 $\dfrac{1}{N + 1}$ 이내로 가깝습니다. 이것을 $q$로 나누면 분모가 $q$인 분수 $\dfrac{p}{q}$가 $x$와 $\dfrac{1}{q^2}$보다 가깝다는 말이 됩니다.

비유에서 "어느 칸에 둘"이 비둘기집 원리이고, 자리 $1$을 더한 것은 점을 하나 늘려 칸을 $N$개가 아니라 $N + 1$개로 나눌 수 있게 하는 장치입니다. 칸이 하나 많으면 어림이 $\dfrac{1}{N}$에서 $\dfrac{1}{N + 1}$로 좋아집니다.

## 증명

:::idea
$0 \le k \le N$에서 $u_k = kx - \lfloor kx \rfloor \in [0, 1)$과 자리 $1$, 모두 $N + 2$개의 점에 칸 번호 $\lfloor (N+1)u_k \rfloor$(자리 $1$에는 마지막 칸 $N$)를 붙이면 [[pigeonhole-principle|비둘기집 원리]]에 의해 같은 칸에 든 두 점이 있다. 그 두 점의 차가 $qx - p$이다. 서로소는 기약분수 꼴로 줄여서, 무리수의 경우는 등호가 $x$를 유리수로 만든다는 것으로 얻는다.
:::

:::hint
칸 번호가 $b$인 두 수 $u$, $u'$은 $b \le (N + 1)u < b + 1$, $b \le (N + 1)u' < b + 1$을 만족합니다. 두 부등식을 빼 보세요.
:::

:::hint
$\dfrac{p}{q}$의 기약분수 꼴이 $\dfrac{a}{b}$이면 $pb = qa$이고 $b$는 $q$를 나눕니다. $q = bt$로 두면 $qx - p = t(bx - a)$입니다.
:::

:::proof
정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 것이고, 정수의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. 실수의 순서의 성질의 번호는 "순서 (4)의 (i)"처럼, 절댓값의 번호는 "절댓값 (1)"처럼, 바닥 함수의 번호는 "바닥 (1)"처럼 짚는다. 순서 (10)에 의해 정수 사이의 부등식은 정수의 순서로 읽으나 실수의 순서로 읽으나 같다.

**(1)** $0 \le k \le N$인 정수 $k$에 대하여 $u_k = kx - \lfloor kx \rfloor$로 두면 바닥 (3)에 의해 $0 \le u_k < 1$이다. $0$은 정수이므로 바닥 (3)에 의해 $\lfloor 0 \rfloor = 0$이고 $u_0 = 0$이다.

$1 \le i \le N + 1$인 정수 $i$에 대하여 $b_i = \lfloor (N + 1) u_{i-1} \rfloor$로 두자. $N + 1 > 0$이므로 순서 (4)의 (iii)과 (i)에 의해 $0 \le (N + 1) u_{i-1} < N + 1$이다. 바닥 (1)의 (i)을 $m = 0$에 쓰면 $0 \le b_i$이고, 바닥 (1)의 (ii)를 $m = N + 1$에 쓰면 $b_i < N + 1$이므로 (Z1)과 (Z7)에 의해 $b_i \le N$이다. 이제 $\{1, \dots, N + 2\}$의 원소 $i$에서의 값을 $i \le N + 1$이면 $b_i + 1$, $i = N + 2$이면 $N + 1$로 정하면, 값은 모두 $\{1, \dots, N + 1\}$에 속하므로 [[recursion-theorem|재귀 정리]]의 (1)에 의해 [[function|함수]] $f : \{1, \dots, N + 2\} \to \{1, \dots, N + 1\}$를 얻는다. [[finite-set|유한집합]]의 (F2)에 의해 정의역은 원소를 $N + 2$개, 공역은 원소를 $N + 1$개 갖고 $N + 2 > N + 1$이므로, 비둘기집 원리의 (2)에 의해 $i \ne i'$이고 $f(i) = f(i')$인 $i, i' \in \{1, \dots, N + 2\}$가 있다. (Z5)에 의해 $i < i'$이거나 $i' < i$이고, 두 이름을 바꾸어 $i < i'$이라 해도 된다.

*경우 1: $i' \le N + 1$.* $k = i - 1$, $l = i' - 1$로 두면 $0 \le k < l \le N$이고, $f$의 정의에 의해 $b = \lfloor (N + 1) u_k \rfloor = \lfloor (N + 1) u_l \rfloor$이다. 바닥 (1)에 의해
$$
\begin{aligned}
b &\le (N + 1) u_k < b + 1, \\
b &\le (N + 1) u_l < b + 1
\end{aligned}
$$
이다. 순서 (2)의 (iv)와 (3)의 (iii)으로 둘째 줄에서 첫째 줄을 빼면 $-1 < (N + 1)(u_l - u_k) < 1$이고, 절댓값 (7), (4), (1)에 의해 $(N + 1)|u_l - u_k| < 1$이다. 순서 (6)의 (iv)를 $c = (N + 1)^{-1} > 0$(순서 (6)의 (i))에 쓰면 $|u_l - u_k| < \dfrac{1}{N + 1}$이다. $q = l - k$, $p = \lfloor lx \rfloor - \lfloor kx \rfloor$로 두면 $q$와 $p$는 정수이고 $k < l$, $0 \le k$, $l \le N$이므로 (Z7)과 (Z1)에 의해 $1 \le q \le N$이며,
$$
\begin{aligned}
qx - p &= (lx - \lfloor lx \rfloor) - (kx - \lfloor kx \rfloor) \\
&= u_l - u_k
\end{aligned}
$$
이므로 $|qx - p| < \dfrac{1}{N + 1}$이다.

*경우 2: $i' = N + 2$.* 그러면 $i < N + 2$이므로 (Z1)과 (Z7)에 의해 $i \le N + 1$이고 $f(i) = f(N + 2) = N + 1$이므로 $k = i - 1$로 두면 $\lfloor (N + 1) u_k \rfloor = N$이다. $u_0 = 0$이고 $\lfloor 0 \rfloor = 0 \ne N$($N \ge 1$)이므로 $k \ne 0$이고, (Z5)와 (Z1)에 의해 $1 \le k \le N$이다. 바닥 (1)에 의해 $N \le (N + 1) u_k$이고, 순서 (6)의 (iv)에 의해 $\dfrac{N}{N + 1} \le u_k$, 곧 $1 - u_k \le 1 - \dfrac{N}{N + 1} = \dfrac{1}{N + 1}$이다(순서 (3)의 (iii), (2)의 (i)). 또 $u_k < 1$이므로 $0 < 1 - u_k$이다(순서 (3)의 (i)). $q = k$, $p = \lfloor kx \rfloor + 1$로 두면 $1 \le q \le N$이고 $qx - p = u_k - 1$이므로, 절댓값 (1), (3)에 의해 $|qx - p| = 1 - u_k \le \dfrac{1}{N + 1}$이다.

두 경우 모두 $1 \le q \le N$이고 $|qx - p| \le \dfrac{1}{N + 1}$이다. 이제 $q \ge 1 > 0$이므로 $x - \dfrac{p}{q} = (qx - p)q^{-1}$이고, 절댓값 (4), (9), (1)에 의해 $\Bigl|x - \dfrac{p}{q}\Bigr| = |qx - p|\,q^{-1}$이다. 순서 (4)의 (iii)을 $c = q^{-1} > 0$에 쓰면 $\Bigl|x - \dfrac{p}{q}\Bigr| \le \dfrac{1}{q(N + 1)}$이다. $q \le N < N + 1$이므로 순서 (5)의 (i)과 (4)의 (i)에 의해 $0 < qq < q(N + 1)$이고, 순서 (6)의 (ii)에 의해 $\dfrac{1}{q(N + 1)} < \dfrac{1}{q^2}$이다.

**(2)** (1)의 $p$, $q$를 잡는다. $q \ne 0$이므로 $\dfrac{p}{q}$는 유리수이고, [[rational-numbers-field|유리수체]]의 (2)의 (ii)에 의해 $\dfrac{p}{q} = \dfrac{a}{b}$, $b \ge 1$, $\gcd(a, b) = 1$인 정수 $a$, $b$가 있다. 유리수체의 (2)의 (i)에 의해 $pb = qa$이므로 $b \mid qa$이다([[divisibility|나누어떨어짐]]). 최대공약수의 (ii)에 의해 $\gcd(b, a) = 1$이고 $b \ne 0$이므로, [[coprime-divides-product|서로소인 수와 곱의 약수]]에 의해 $b \mid q$이다. $q = bt$인 정수 $t$를 잡는다. $t \le 0$이면 (Z2)에 의해 $q = bt \le 0$이 되어 $q \ge 1$에 어긋나므로, (Z5)와 (Z1)에 의해 $t \ge 1$이다. (Z3)에 의해 $b = b \cdot 1 \le bt = q \le N$이다. 또 $pb = qa = b(ta)$이고 $b \ne 0$이므로 [[integer-cancellation|정수의 소거법칙]]의 (2)에 의해 $p = ta$이다. 따라서
$$
qx - p = t(bx - a)
$$
이고, 절댓값 (4), (1)에 의해 $|qx - p| = t\,|bx - a|$이다. 절댓값 (2)에 의해 $|bx - a| \ge 0$이고 $t \ge 1$이므로 순서 (4)의 (iii)에 의해 $|bx - a| \le t\,|bx - a| = |qx - p| \le \dfrac{1}{N + 1}$이다. 곧 $a$, $b$는 $1 \le b \le N$, $\gcd(a, b) = 1$, $|bx - a| \le \dfrac{1}{N + 1}$을 만족한다.

**(3)** $x$가 무리수이고 $1 \le q \le N$, $|qx - p| \le \dfrac{1}{N + 1}$이라 하자. $qx - p = 0$이면 $x = \dfrac{p}{q}$이고 $q \ne 0$이므로 $x$는 유리수가 되어 가정에 어긋난다. 따라서 절댓값 (2)에 의해 $0 < |qx - p|$이다. $|qx - p| = \dfrac{1}{N + 1}$이라 하자. 절댓값 (1)에 의해 $qx - p$는 $\dfrac{1}{N + 1}$이거나 $-\dfrac{1}{N + 1}$이고, 어느 쪽이든 $s = 1$ 또는 $s = -1$로
$$
x = \frac{p(N + 1) + s}{q(N + 1)}
$$
이다. 분자와 분모는 정수이고 분모는 $0$이 아니므로 $x$는 유리수가 되어 가정에 어긋난다. 따라서 $|qx - p| \ne \dfrac{1}{N + 1}$이고, 순서 (1)의 (iii)과 (ii)에 의해 $|qx - p| < \dfrac{1}{N + 1}$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\sqrt{3}$과 $N = 4$의 다섯 칸]
$x = \sqrt{3}$([[square-root-exists|제곱근의 존재]]), $N = 4$로 두면 칸은 길이 $\tfrac{1}{5}$인 다섯 개입니다. $kx = \sqrt{3k^2}$이므로 위치 $u_k$의 칸은 양변을 제곱한 정수의 비교로 정해집니다(제곱근의 존재의 (2)).

| $k$ | 제곱한 비교 | $\lfloor kx \rfloor$ | $u_k$의 범위 | 칸 |
|---|---|---|---|---|
| $0$ | | $0$ | $u_0 = 0$ | $0$ |
| $1$ | $1.6^2 < 3 < 1.8^2$ | $1$ | $0.6 < u_1 < 0.8$ | $3$ |
| $2$ | $3.4^2 < 12 < 3.6^2$ | $3$ | $0.4 < u_2 < 0.6$ | $2$ |
| $3$ | $5^2 < 27 < 5.2^2$ | $5$ | $0 < u_3 < 0.2$ | $0$ |
| $4$ | $6.8^2 < 48 < 7^2$ | $6$ | $0.8 < u_4 < 1$ | $4$ |

$1.6^2 = 2.56$, $1.8^2 = 3.24$, $3.4^2 = 11.56$, $3.6^2 = 12.96$, $5.2^2 = 27.04$, $6.8^2 = 46.24$입니다. 자리 $1$은 칸 $4$에 들어가므로 같은 칸에 든 짝이 둘 있습니다.

- 칸 $0$의 $u_0$, $u_3$: 경우 1로 $q = 3$, $p = 5 - 0 = 5$이고 $|3\sqrt{3} - 5| = u_3 < 0.2 = \tfrac{1}{5}$입니다.
- 칸 $4$의 $u_4$와 자리 $1$: 경우 2로 $q = 4$, $p = 6 + 1 = 7$이고 $|4\sqrt{3} - 7| = 1 - u_4 < 0.2$입니다.

따라서 $\bigl|\sqrt{3} - \tfrac{5}{3}\bigr| < \tfrac{1}{15}$이고 $\bigl|\sqrt{3} - \tfrac{7}{4}\bigr| < \tfrac{1}{20}$입니다. 실제 값은 $\sqrt{3} = 1.7320\cdots$에서 $0.0654\cdots$와 $0.0179\cdots$입니다.
:::

:::counterexample[$x = \tfrac{1}{5}$, $N = 4$에서 등호]
(1)의 $\le$를 $<$로 바꿀 수는 없습니다. $x = \tfrac{1}{5}$, $N = 4$이면 $1 \le q \le 4$인 정수 $q$와 정수 $p$에서 $qx - p = \dfrac{q - 5p}{5}$이고, $q - 5p$는 $0$이 아닌 정수입니다($q - 5p = 0$이면 $q = 5p$인데, $1 \le q \le 4$인 $q$는 $5$의 배수가 아닙니다). $0$이 아닌 정수의 절댓값은 $1$ 이상이므로 $|qx - p| \ge \tfrac{1}{5} = \tfrac{1}{N + 1}$이고, $q = 1$, $p = 0$에서 등호입니다. 따라서 이 $x$와 $N$에서는 $|qx - p| < \tfrac{1}{N + 1}$인 $p$, $q$가 없습니다. (3)이 말하듯 등호를 없앨 수 있는 것은 $x$가 무리수일 때입니다.
:::

## 확인 질문

:::check[$N = 1$이면 (1)은 무엇을 말하는가?]
$q$는 $1$뿐이므로 $|x - p| \le \tfrac{1}{2}$인 정수 $p$가 있다는 말입니다. 곧 모든 실수에서 거리가 $\tfrac{1}{2}$ 이하인 정수가 있습니다. 바닥 (1)로 직접 보면 $x - \lfloor x \rfloor \le \tfrac{1}{2}$이면 $p = \lfloor x \rfloor$, 아니면 $p = \lfloor x \rfloor + 1$이 그런 정수입니다.
:::

:::check[$x = \tfrac{2}{7}$, $N = 3$에서 (1)을 만족하는 $p$, $q$를 모두 찾아라.]
$|qx - p| \le \tfrac{1}{4}$, $1 \le q \le 3$을 따집니다. $q = 1$이면 $\tfrac{2}{7}$에서 가장 가까운 정수는 $0$이고 거리 $\tfrac{2}{7} > \tfrac{1}{4}$입니다. $q = 2$이면 $\tfrac{4}{7}$에서 가장 가까운 정수는 $1$이고 거리 $\tfrac{3}{7} > \tfrac{1}{4}$입니다. $q = 3$이면 $\tfrac{6}{7}$과 $1$의 거리가 $\tfrac{1}{7} \le \tfrac{1}{4}$입니다. 다른 정수 $p$는 거리가 더 멉니다. 따라서 $(p, q) = (1, 3)$ 하나뿐이고, $\bigl|\tfrac{2}{7} - \tfrac{1}{3}\bigr| = \tfrac{1}{21} \le \tfrac{1}{3 \cdot 4}$입니다.
:::
