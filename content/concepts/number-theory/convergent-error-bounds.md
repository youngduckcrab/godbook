---
title: 수렴분수의 오차 어림
title_en: Error Bounds for Convergents
aliases: [무리수의 수렴분수, 수렴분수의 오차와 부분몫, 수렴분수는 점점 가까워진다, error bounds for convergents, convergents of an irrational number]
kind: theorem
field: number-theory
msc: ["11A55", "11J70"]
level: undergrad
summary: 무리수 x 의 연분수 전개를 x 의 무한 단순 연분수로 보고 그 수렴분수 cₙ = pₙ/qₙ 을 x 의 수렴분수라 한다. 다음 항 aₙ₊₁ 로 오차를 1/((aₙ₊₁ + 2)qₙ²) < |x − cₙ| < 1/(aₙ₊₁qₙ²) 로 어림하고, |qₙx − pₙ| 과 |x − cₙ| 이 n 이 커질수록 엄격하게 줄어든다는 것, 수렴분수가 모두 서로 다르며 모든 N 에 분모가 N 이상이고 |x − p/q| < 1/q² 인 기약분수가 있다는 것을 보인다.
requires: [prime-number, well-ordering-principle, even-and-odd, mathematical-induction, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, square-root-exists, rational-and-irrational-numbers, rational-numbers-field, greatest-common-divisor, fibonacci-numbers, floor-function, finite-continued-fraction, continued-fraction-convergents, convergent-determinant-identity, infinite-continued-fraction, continued-fraction-tail, continued-fraction-algorithm, expansion-converges-to-number, rational-iff-terminating-expansion, uniqueness-of-continued-fraction-expansion, continued-fraction-examples]
proof: full
sources:
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 误差估计 소절, continued-fraction.md:517–557; 用渐近分数逼近实数 소절, 597–619, Hurwitz 定理, 621–693"
    checked: original
    note: "517–528행의 误差 명제는 1/(q_k(q_k + q_{k+1})) ≤ |x − p_k/q_k| ≤ 1/(q_k q_{k+1}) ≤ 1/q_k² 을 진술하고, 증명(530–557행)은 1 ≤ a_{k+1} ≤ r_{k+1} ≤ a_{k+1} + 1 과 q_{k+1} = a_{k+1}q_k + q_{k−1} 로 어림한다. 이 항목의 (1)은 같은 어림의 두 끝을 a_{k+1} 과 q_k 만으로 다시 적은 것이다. 601–608행의 Dirichlet 정리는 무리수 x 에 |x − p/q| < 1/q² 인 기약분수가 무한히 많다고 진술하고, 610–617행의 증명은 모든 수렴분수가 이 부등식을 만족한다는 것으로 끝낸다. 이 항목의 (3)이 같은 결론을 '모든 N 에 분모가 N 이상인 것이 있다' 꼴로 진술하며, 수렴분수가 서로 다르다는 것을 (2)로 보인다. 621–693행의 Hurwitz 정리는 그 증명의 뒷부분(679–693행)에서 황금비 φ = (√5 + 1)/2 에 대하여 C > √5 이면 |φ − p/q| < 1/(Cq²) 인 기약분수가 유한 개뿐임을 보인다. 확인 질문 '황금비 $\\alpha$에서 (1)은 무엇이 되는가?' 는 같은 대상을 다루며, 큰 항이 없어 1/q_n² 보다 훨씬 가까운 수렴분수가 없다는 같은 쪽의 결론을 (1)로 본다."
  - ref: stein-elementary-number-theory
    loc: 5.3절 Infinite Continued Fractions, Theorem 5.3.10 의 증명 (p.106), Corollary 5.3.11 (p.107); 5.6절 Recognizing Rational Numbers (p.115); 5.3절, Example 5.3.2 (p.102)
    checked: original
    note: "Corollary 5.3.11(p.107)은 |x − p_m/q_m| < 1/(q_m q_{m+1}) 을 진술하고, Theorem 5.3.10 의 증명(p.106)은 그 분모를 q_m(a_{m+1}q_m + q_{m−1}) 로 적는다. 이 항목의 (1)의 위 끝은 q_{m+1} ≥ a_{m+1}q_m 으로 이것을 줄인 것이다. 5.6절(p.115)은 유리수를 알아보려면 큰 항 a_n 앞에서 연분수를 자르라고 하며 그 까닭을 '연분수의 꼬리는 많아야 1/a_n' 이라고 적는다. 큰 다음 항이 작은 오차를 준다는 (1)의 위 끝과 같은 발상이다. Example 5.3.2(p.102)는 (1 + √5)/2 의 연분수 전개를 계산해 모든 항이 1 이라고 적으며, 확인 질문 '황금비 $\\alpha$에서 (1)은 무엇이 되는가?' 가 쓰는 사실과 같은 대상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 절댓값은 [[absolute-value|절댓값]]의 것, 유리수와 무리수는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것, 기약분수 꼴은 [[rational-numbers-field|유리수체]]의 (2)의 것이다. 무한 단순 연분수와 그 항, 값, $p_k$, $q_k$, 수렴분수 $c_k$는 [[infinite-continued-fraction|무한 단순 연분수]]의 것이고, 완전몫 $r_n$은 [[continued-fraction-tail|연분수의 꼬리와 완전몫]]의 것, 연분수 전개와 전개 과정의 값 $\xi_n$은 [[continued-fraction-algorithm|실수의 연분수 전개]]의 것이다.

**무리수의 수렴분수.** $x$를 무리수라 하자. [[rational-iff-terminating-expansion|유리수와 멈추는 전개]]의 (4)에 의해 $x$의 연분수 전개 $a_0, a_1, a_2, \dots$는 값이 $x$인 무한 단순 연분수이고, [[uniqueness-of-continued-fraction-expansion|연분수 전개의 유일성]]의 (2)에 의해 값이 $x$인 무한 단순 연분수는 이것 하나뿐이다. 이 무한 단순 연분수의 $p_k$, $q_k$, $k$번째 수렴분수 $c_k = \dfrac{p_k}{q_k}$, $n$번째 완전몫 $r_n$을 각각 $x$의 $p_k$, $q_k$, **$x$의 $k$번째 수렴분수**, $x$의 $n$번째 완전몫이라 한다. [[expansion-converges-to-number|연분수 전개의 수렴]]의 (2)에 의해 $r_n = \xi_n$이다.

아래에서 $x$는 무리수이고 $a_k$, $p_k$, $q_k$, $c_k$는 위의 것이다.

1. (다음 항으로 하는 어림) $0$ 이상인 모든 $n$에서
   $$
   \begin{aligned}
   \frac{1}{(a_{n+1} + 2)\, q_n^2} &< |x - c_n| \\
   &< \frac{1}{a_{n+1}\, q_n^2}
   \end{aligned}
   $$
   이다.
2. (점점 가까워진다) $0$ 이상인 모든 $n$에서
   $$
   \begin{gathered}
   |q_{n+1} x - p_{n+1}| < |q_n x - p_n|, \\
   |x - c_{n+1}| < |x - c_n|
   \end{gathered}
   $$
   이다.
3. (서로 다른 수렴분수) $0 \le i < j$인 정수 $i$, $j$에 대하여 $|x - c_j| < |x - c_i|$이고, 따라서 $c_i \ne c_j$이다. $0$ 이상인 모든 $n$에서 $\dfrac{p_n}{q_n}$은 $c_n$의 기약분수 꼴이고, $q_n \ge n$이며
   $$
   0 < |x - c_n| < \frac{1}{q_n^2}
   $$
   이다. 따라서 모든 자연수 $N$에 대하여 $q \ge N$이고 $\gcd(p, q) = 1$이며 $\Bigl|x - \dfrac{p}{q}\Bigr| < \dfrac{1}{q^2}$인 정수 $p$, $q$가 있다.
:::

:::english
Let $x$ be an irrational number. Its continued fraction expansion $a_0, a_1, a_2, \dots$ is an infinite simple continued fraction with value $x$, and it is the only one with value $x$. Its $p_k$, $q_k$, $k$th convergent $c_k = p_k/q_k$ and $n$th complete quotient $r_n$ are called the $p_k$, $q_k$, **$k$th convergent** and $n$th complete quotient **of $x$**; we have $r_n = \xi_n$.

Below, $x$ is irrational and $a_k$, $p_k$, $q_k$, $c_k$ are as above.

1. (Bounds by the next term) For every $n \ge 0$,
   $$
   \begin{aligned}
   \frac{1}{(a_{n+1} + 2)\, q_n^2} &< |x - c_n| \\
   &< \frac{1}{a_{n+1}\, q_n^2}.
   \end{aligned}
   $$
2. (Getting closer) For every $n \ge 0$, $|q_{n+1} x - p_{n+1}| < |q_n x - p_n|$ and $|x - c_{n+1}| < |x - c_n|$.
3. (Distinct convergents) For integers $0 \le i < j$ we have $|x - c_j| < |x - c_i|$, hence $c_i \ne c_j$. For every $n \ge 0$, $p_n/q_n$ is the reduced form of $c_n$, $q_n \ge n$, and $0 < |x - c_n| < 1/q_n^2$. Consequently, for every positive integer $N$ there are integers $p$, $q$ with $q \ge N$, $\gcd(p, q) = 1$ and $|x - p/q| < 1/q^2$.
:::

## 직관

[[continued-fraction-tail|연분수의 꼬리와 완전몫]]의 (5)는 $|x - c_n|$을 $\dfrac{1}{q_n q_{n+1}}$과 $\dfrac{1}{q_n(q_n + q_{n+1})}$ 사이에 가둡니다. 다음 분모는 $q_{n+1} = a_{n+1} q_n + q_{n-1}$이고 $q_{n-1}$은 $0$과 $q_n$ 사이이므로, $q_{n+1}$은 대략 $a_{n+1}$배의 $q_n$입니다. 그래서 다음 항 $a_{n+1}$이 크면 $c_n$은 분모 $q_n$에 비해 유난히 가깝습니다. 연분수를 큰 항 바로 앞에서 자르면 좋은 근사가 나오는 까닭입니다.

또 $|q_n x - p_n|$, 곧 "$q_n$걸음이 정수에서 벗어난 정도"는 $n$이 커질수록 엄격하게 줄어듭니다. 이것은 다음 단계의 위 끝 $\dfrac{1}{q_{n+2}}$이 이번 단계의 아래 끝 $\dfrac{1}{q_n + q_{n+1}}$ 이하라는 것, 곧 $q_{n+2} \ge q_{n+1} + q_n$에서 나옵니다. 거리가 줄어드니 수렴분수는 같은 것이 두 번 나오지 않고, 그래서 $\dfrac{1}{q^2}$보다 가까운 기약분수를 분모가 얼마든지 큰 것까지 찾을 수 있습니다.

## 증명

:::idea
꼬리 (5)의 두 끝에 $a_{n+1} q_n \le q_{n+1} \le (a_{n+1} + 1) q_n$을 넣으면 (1)이 된다. (2)는 꼬리 (5)를 $n$과 $n + 1$에 쓰고 $q_{n+2} \ge q_{n+1} + q_n$으로 두 끝을 잇는다. (3)은 (2)를 되풀이한 것이다.
:::

:::hint
$q_{n-1}$이 $0$ 이상이고 $q_n$ 이하라는 것은 [[convergent-determinant-identity|행렬식 항등식]]의 (5), (6)에서 나옵니다. $n = 0$이면 $q_{-1} = 0$입니다.
:::

:::proof
정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 것이고, 정수의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. 실수의 순서의 성질의 번호는 "순서 (4)의 (i)"처럼, 절댓값의 번호는 "절댓값 (1)"처럼 짚는다. 연분수의 꼬리와 완전몫의 번호는 "꼬리 (5)"처럼, 행렬식 항등식의 번호는 "행렬식 (5)의 (ii)"처럼 짚고, 행렬식 (6)에 의해 행렬식 (4), (5)를 $x$의 연분수에 모든 $k \ge 0$에서 쓴다. 순서 (10)에 의해 정수 사이의 부등식은 실수의 부등식으로 써도 된다.

**준비.** $0$ 이상인 모든 $k$에서 행렬식 (4)의 (i)에 의해 $q_k \ge 1$이다. [[continued-fraction-convergents|수렴분수와 점화식]]의 (6)에 의해 $q_{-1} = 0$이고 $k \ge 1$에서 $q_k = a_k q_{k-1} + q_{k-2}$이다. 따라서 $0$ 이상인 모든 $k$에서 $0 \le q_{k-1}$이고, 행렬식 (5)의 (ii)에 의해 $q_{k-1} \le q_k$이다.

**(1)** $n \ge 0$이라 하자. 꼬리 (5)에 의해
$$
\frac{1}{q_n (q_n + q_{n+1})} < |x - c_n| < \frac{1}{q_n q_{n+1}}
$$
이다. $q_{n+1} = a_{n+1} q_n + q_{n-1}$이고 준비에 의해 $0 \le q_{n-1} \le q_n$이므로, 순서 (2)의 (i)에 의해
$$
a_{n+1} q_n \le q_{n+1} \le a_{n+1} q_n + q_n
$$
이다. $a_{n+1}$은 자연수이고 $q_n \ge 1$이므로 이 수들은 모두 양수이다. 왼쪽 부등식에 순서 (4)의 (iii)으로 $q_n > 0$을 곱하면 $0 < a_{n+1} q_n^2 \le q_n q_{n+1}$이고, 순서 (6)의 (ii)에 의해(등호이면 그대로) $\dfrac{1}{q_n q_{n+1}} \le \dfrac{1}{a_{n+1} q_n^2}$이다. 오른쪽 부등식의 양변에 $q_n$을 더하고 $q_n$을 곱하면 $q_n(q_n + q_{n+1}) \le (a_{n+1} + 2) q_n^2$이고(순서 (2)의 (i), (4)의 (iii)), 같은 방법으로 $\dfrac{1}{(a_{n+1} + 2) q_n^2} \le \dfrac{1}{q_n (q_n + q_{n+1})}$이다. 순서 (1)의 (v)로 이으면 (1)이 나온다.

**(2)** $n \ge 0$이라 하자. 꼬리 (5)를 $n$과 $n + 1$에 쓰면
$$
\begin{gathered}
\frac{1}{q_n + q_{n+1}} < |q_n x - p_n|, \\
|q_{n+1} x - p_{n+1}| < \frac{1}{q_{n+2}}
\end{gathered}
$$
이다. 행렬식 (5)의 (ii)를 $k = n + 2 \ge 1$에 쓰면 $q_{n+2} \ge q_{n+1} + q_n > 0$이므로, 순서 (6)의 (ii)에 의해(등호이면 그대로) $\dfrac{1}{q_{n+2}} \le \dfrac{1}{q_n + q_{n+1}}$이다. 순서 (1)의 (v)로 이으면 $|q_{n+1} x - p_{n+1}| < |q_n x - p_n|$이다.

$q_k \ge 1$이므로 $x - c_k = (q_k x - p_k) q_k^{-1}$이고, 절댓값 (4), (9), (1)에 의해 $|x - c_k| = |q_k x - p_k|\, q_k^{-1}$이다($k = n$, $n + 1$). 순서 (6)의 (iv)를 $c = q_{n+1}^{-1} > 0$에 쓰면
$$
|x - c_{n+1}| < |q_n x - p_n|\, q_{n+1}^{-1}
$$
이다. 준비에 의해 $0 < q_n \le q_{n+1}$이므로 순서 (6)의 (ii)에 의해(등호이면 그대로) $q_{n+1}^{-1} \le q_n^{-1}$이고, 절댓값 (2)의 $0 \le |q_n x - p_n|$과 순서 (4)의 (iii)에 의해 $|q_n x - p_n|\, q_{n+1}^{-1} \le |q_n x - p_n|\, q_n^{-1} = |x - c_n|$이다. 순서 (1)의 (v)로 이으면 $|x - c_{n+1}| < |x - c_n|$이다.

**(3)** $i \ge 0$을 고정하고, $j \ge i + 1$인 정수 $j$에 대한 명제 "$|x - c_j| < |x - c_i|$"를 [[mathematical-induction|수학적 귀납법]]의 시작점이 $i + 1$인 꼴로 보인다. $j = i + 1$이면 (2)를 $n = i$에 쓴 것이다. $j$에서 성립하면 (2)를 $n = j$에 써서 $|x - c_{j+1}| < |x - c_j| < |x - c_i|$이고 순서 (1)의 (v)로 $j + 1$에서 성립한다. 따라서 $0 \le i < j$이면 $|x - c_j| < |x - c_i|$이다. $c_i = c_j$이면 $|x - c_j| = |x - c_i|$여서 순서 (1)의 (i)에 어긋나므로 $c_i \ne c_j$이다.

$n \ge 0$이라 하자. 행렬식 (4)의 (i)에 의해 $\gcd(p_n, q_n) = 1$이고 $q_n \ge 1$이므로 $\dfrac{p_n}{q_n}$은 $c_n$의 기약분수 꼴이고, 행렬식 (5)의 (iii)에 의해 $q_n \ge n$이다. [[infinite-continued-fraction|무한 단순 연분수]]의 (3)에 의해 $|x - c_n| < \dfrac{1}{q_n^2}$이다. $x = c_n$이면 $x = \dfrac{p_n}{q_n}$이 유리수가 되어 가정에 어긋나므로 $x - c_n \ne 0$이고, 절댓값 (2)에 의해 $0 < |x - c_n|$이다.

끝으로 자연수 $N$이 주어지면 $p = p_N$, $q = q_N$으로 두면 된다. 위에서 보였듯 $q_N \ge N$, $\gcd(p_N, q_N) = 1$, $|x - c_N| < \dfrac{1}{q_N^2}$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\sqrt{7}$의 전개와 $c_2$, $c_3$의 오차]
$x = \sqrt{7}$([[square-root-exists|제곱근의 존재]])의 전개를 계산합니다. 경계는 제곱한 정수의 비교로 정합니다(제곱근의 존재의 (2)). $4 < 7 < 9$이므로 $2 < \sqrt{7} < 3$입니다.

| $n$ | $\xi_n$ | 범위 | $a_n$ |
|---|---|---|---|
| $0$ | $\sqrt{7}$ | $2 < \xi_0 < 3$ | $2$ |
| $1$ | $\dfrac{1}{\sqrt{7} - 2} = \dfrac{\sqrt{7} + 2}{3}$ | $\tfrac{4}{3} < \xi_1 < \tfrac{5}{3}$ | $1$ |
| $2$ | $\dfrac{3}{\sqrt{7} - 1} = \dfrac{\sqrt{7} + 1}{2}$ | $\tfrac{3}{2} < \xi_2 < 2$ | $1$ |
| $3$ | $\dfrac{2}{\sqrt{7} - 1} = \dfrac{\sqrt{7} + 1}{3}$ | $1 < \xi_3 < \tfrac{4}{3}$ | $1$ |
| $4$ | $\dfrac{3}{\sqrt{7} - 2} = \sqrt{7} + 2$ | $4 < \xi_4 < 5$ | $4$ |

분모를 유리화할 때 $(\sqrt{7} - 2)(\sqrt{7} + 2) = 3$, $(\sqrt{7} - 1)(\sqrt{7} + 1) = 6$을 씁니다. $\xi_5 = \dfrac{1}{\sqrt{7} - 2} = \xi_1$이므로 그 뒤로는 $\xi_1, \dots, \xi_4$가 되풀이되고, 어느 $\xi_n$도 정수가 아닙니다. 그래서 전개는 멈추지 않고 $\sqrt{7}$은 무리수입니다([[rational-iff-terminating-expansion|유리수와 멈추는 전개]]의 (2)). 수렴분수는 점화식으로

| $k$ | $-1$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|---|
| $a_k$ | | $2$ | $1$ | $1$ | $1$ | $4$ |
| $p_k$ | $1$ | $2$ | $3$ | $5$ | $8$ | $37$ |
| $q_k$ | $0$ | $1$ | $1$ | $2$ | $3$ | $14$ |

입니다. (1)을 $n = 2$와 $n = 3$에 쓰면

- $c_2 = \tfrac{5}{2}$, 다음 항 $a_3 = 1$: $\dfrac{1}{12} < \bigl|\sqrt{7} - \tfrac{5}{2}\bigr| < \dfrac{1}{4}$
- $c_3 = \tfrac{8}{3}$, 다음 항 $a_4 = 4$: $\dfrac{1}{54} < \bigl|\sqrt{7} - \tfrac{8}{3}\bigr| < \dfrac{1}{36}$

입니다. 실제 값은 $0.1457\cdots$와 $0.0209\cdots$입니다. 분모는 $2$에서 $3$으로 조금 커졌을 뿐인데, 다음 항이 $4$인 $c_3$의 오차는 $\dfrac{1}{q_3^2} = \dfrac{1}{9}$의 $\dfrac{1}{4}$보다도 작습니다.
:::

:::counterexample[$\sqrt{7}$의 $c_0$, $c_1$과 (1)의 상수]
(1)의 위 끝의 $a_{n+1}$을 $a_{n+1} + 1$로 바꾼 부등식 $|x - c_n| < \dfrac{1}{(a_{n+1} + 1) q_n^2}$은 $x = \sqrt{7}$, $n = 0$에서 거짓입니다. $c_0 = 2$, $q_0 = 1$, $a_1 = 1$이므로 오른쪽은 $\tfrac{1}{2}$인데, $\tfrac{25}{4} < 7$에서 $\sqrt{7} > \tfrac{5}{2}$이므로 $|\sqrt{7} - 2| > \tfrac{1}{2}$입니다.

(1)의 아래 끝의 $a_{n+1} + 2$를 $a_{n+1} + 1$로 바꾼 부등식 $\dfrac{1}{(a_{n+1} + 1) q_n^2} < |x - c_n|$도 $x = \sqrt{7}$, $n = 1$에서 거짓입니다. $c_1 = 3$, $q_1 = 1$, $a_2 = 1$이므로 왼쪽은 $\tfrac{1}{2}$인데, 같은 $\sqrt{7} > \tfrac{5}{2}$에서 $|\sqrt{7} - 3| = 3 - \sqrt{7} < \tfrac{1}{2}$입니다.
:::

## 확인 질문

:::check[황금비 $\alpha$에서 (1)은 무엇이 되는가?]
[[continued-fraction-examples|연분수의 예]]의 (2)와 [[uniqueness-of-continued-fraction-expansion|연분수 전개의 유일성]]의 (2)에 의해 황금비 $\alpha$의 모든 항은 $1$이고 $q_n = F_{n+1}$입니다. 따라서 (1)은 $0$ 이상인 모든 $n$에서
$$
\frac{1}{3F_{n+1}^2} < \Bigl|\alpha - \frac{F_{n+2}}{F_{n+1}}\Bigr| < \frac{1}{F_{n+1}^2}
$$
이 됩니다. 모든 항이 $1$이므로 오차를 $\dfrac{1}{q_n^2}$의 몇 분의 일까지 줄여 주는 큰 항이 하나도 없습니다.
:::

:::check[$a_{n+1} \ge 2$이면 $|x - c_n|$은 얼마보다 작은가?]
(1)의 위 끝에서 $a_{n+1} q_n^2 \ge 2q_n^2$이므로 $|x - c_n| < \dfrac{1}{2q_n^2}$입니다. 다음 항이 $2$ 이상인 수렴분수는 $\dfrac{1}{q_n^2}$의 절반보다 가깝습니다.
:::
