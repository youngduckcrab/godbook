---
title: nα 의 등분포
title_en: Equidistribution of the Multiples of an Irrational Number
aliases: [무리수의 배수의 등분포, 무리수 회전의 등분포, equidistribution of n alpha, equidistribution of irrational rotations]
kind: theorem
field: number-theory
msc: ["11K06"]
level: undergrad
summary: α 가 무리수이면 α, 2α, 3α, … 는 법 1로 등분포이고, 상수 β 를 더한 nα + β 도 그렇다. 등비합의 어림으로 바일의 등분포 판정법의 조건을 확인한다. α 가 유리수이면 등분포가 아니므로 등분포인 것은 정확히 α 가 무리수일 때이다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, rational-and-irrational-numbers, floor-function, sequence, limit-of-sequence, comparison-with-null-sequence, basic-limits, complex-field, modulus-of-complex-number, complex-triangle-inequality, power-of-a-complex-number, complex-finite-sum, convergence-of-complex-sequences, complex-exponential-function, addition-law-of-complex-exponential, definition-of-pi, periodicity-of-trigonometric-functions, sqrt2-is-irrational, riemann-integral, composition-of-continuous-maps, continuity-agrees-with-analysis, circle-from-interval, circle-rotation, equidistributed-sequence, weyl-criterion]
proof: full
sources:
  - ref: planetmath-dynamical-systems
    loc: "Weyl's criterion, 11K06-WeylsCriterion.tex:50–57"
    checked: original
    note: "출처는 바일 판정법의 예로 x 가 무리수이면 {nx} 가 법 1로 등분포라는 것을 들고, |Σ_{n=1}^{N} e(knx)| ≤ 2/|e(kx) − 1| 로 증명한다(여기서 e(x) = exp(2πix)). (1)의 부등식과 (2)의 β = 0 인 경우의 증명이 이것이다. 분모가 0 이 아닌 까닭으로 출처도 x 가 무리수이면 e(kx) ≠ 1 이라는 것을 든다. 이 항목은 β 를 더한 수열과 α 가 유리수인 경우를 함께 적었다. (4)는 연속함수의 평균에 관한 '법 1로 등분포인 수열'의 (4)를 원의 회전의 말로 옮긴 것이고, 증명은 이 사이트가 썼다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "부록 C Ergodic theory, Proposition C.4 (p.227)와 그 증명 (p.229), Theorem C.19, Corollary C.21 (p.232)"
    checked: original
    note: "출처는 α/(2π) 가 무리수일 때 회전이 에르고딕임을 푸리에 급수로 보이고, 에르고딕이면 적분가능한 함수를 궤도를 따라 평균한 것이 거의 모든 점에서 공간의 평균과 같다고 적는다. (4)와 같은 꼴의 등식이다. (4)는 연속함수에 대하여 모든 점에서 성립한다는 것이고 바일 판정법으로 얻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
법 $1$로 등분포는 [[equidistributed-sequence|법 1로 등분포인 수열]], 유리수와 무리수는 [[rational-and-irrational-numbers|유리수와 무리수]], $\exp$는 [[complex-exponential-function|복소 지수함수]], $\pi$는 [[definition-of-pi|원주율]], 복소수의 유한 합은 [[complex-finite-sum]]의 것이다. 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이다. $\alpha$, $\beta$, $\theta$를 실수라 하자.

1. (등비합의 어림) $\theta$가 정수가 아니면 $\exp(2\pi i\theta) \ne 1$이고, $0$ 이상인 모든 정수 $N$에서
   $$
   \begin{aligned}
   &\Bigl| \sum_{n=1}^{N} \exp(2\pi i n\theta) \Bigr| \\
   &\qquad \le \frac{2}{|\exp(2\pi i\theta) - 1|}
   \end{aligned}
   $$
   이다. 오른쪽은 $N$에 기대지 않는다.
2. ($n\alpha + \beta$의 등분포) $\alpha$가 무리수이면 $n$번째 항이 $n\alpha + \beta$인 수열은 법 $1$로 등분포이다. 특히 $n$번째 항이 $n\alpha$인 수열이 그렇다.
3. (정확히 무리수일 때) $n$번째 항이 $n\alpha + \beta$인 수열이 법 $1$로 등분포인 것은 정확히 $\alpha$가 무리수일 때이다.
4. (원의 회전을 따라 잡은 평균) $\alpha$가 무리수라 하자. $\mathbb{T}$, $e(x) = \exp(2\pi i x)$, $\operatorname{rot}_\alpha$와 그 반복은 [[circle-rotation|원의 회전]]의 것이고, 실함수의 적분은 [[riemann-integral]]의 것이다. 연속인 모든 함수 $g : \mathbb{T} \to \mathbb{R}$와 모든 $z \in \mathbb{T}$에 대하여
   $$
   \begin{aligned}
   &\lim_{N \to \infty} \frac{1}{N} \sum_{n=1}^{N} g\bigl(\operatorname{rot}_\alpha^{n-1}(z)\bigr) \\
   &\qquad = \int_0^1 g(e(x))\,dx
   \end{aligned}
   $$
   이다. 왼쪽은 $z$와 거기에서 $1$걸음, …, $N - 1$걸음 간 점에서의 $g$의 값의 평균이고, 오른쪽은 $z$에 기대지 않는다.
:::

:::english
Equidistribution modulo $1$, rational and irrational numbers, $\exp$, $\pi$ and finite sums of complex numbers are as in the corresponding entries, and so is the convention of writing real numbers in place of complex numbers. Let $\alpha$, $\beta$, $\theta$ be real numbers.

1. (Bound for a geometric sum) If $\theta$ is not an integer, then $\exp(2\pi i\theta) \ne 1$, and for every integer $N \ge 0$,
   $$
   \begin{aligned}
   &\Bigl| \sum_{n=1}^{N} \exp(2\pi i n\theta) \Bigr| \\
   &\qquad \le \frac{2}{|\exp(2\pi i\theta) - 1|}.
   \end{aligned}
   $$
   The right-hand side does not depend on $N$.
2. (Equidistribution of $n\alpha + \beta$) If $\alpha$ is irrational, the sequence whose $n$th term is $n\alpha + \beta$ is equidistributed modulo $1$. In particular, so is the sequence whose $n$th term is $n\alpha$.
3. (Exactly the irrational case) The sequence whose $n$th term is $n\alpha + \beta$ is equidistributed modulo $1$ exactly when $\alpha$ is irrational.
4. (Averages along a rotation of the circle) Let $\alpha$ be irrational. The circle $\mathbb{T}$, the function $e(x) = \exp(2\pi i x)$, the rotation $\operatorname{rot}_\alpha$ and its iterates are as in the entry on rotations of the circle, and integrals of real functions are as in the entry on the Riemann integral. For every continuous function $g : \mathbb{T} \to \mathbb{R}$ and every $z \in \mathbb{T}$,
   $$
   \begin{aligned}
   &\lim_{N \to \infty} \frac{1}{N} \sum_{n=1}^{N} g\bigl(\operatorname{rot}_\alpha^{n-1}(z)\bigr) \\
   &\qquad = \int_0^1 g(e(x))\,dx.
   \end{aligned}
   $$
   The left-hand side averages the values of $g$ at $z$ and at the points reached from it after $1$, …, $N - 1$ steps, and the right-hand side does not depend on $z$.
:::

## 직관

둘레가 $1$인 원 위에서 한 번에 $\alpha$만큼 걷습니다. $\alpha$가 유리수 $p/q$이면 $q$걸음 뒤에 제자리로 돌아와 같은 발자국만 밟습니다. $\alpha$가 무리수이면 제자리로 돌아오는 일이 없고, 이 정리는 발자국이 원을 고르게 덮는다는 것까지 말합니다. 길이가 원 둘레의 $\frac{1}{5}$인 호에는 길게 보아 발자국의 $\frac{1}{5}$이 놓입니다.

증명이 짧은 까닭은 원 위의 자리를 $\exp(2\pi i n\theta)$로 쓰면 합이 등비합이 되기 때문입니다. $\theta$가 정수가 아니면 걸음마다 방향이 일정하게 돌아가서, 단위 길이의 화살을 이어 붙인 길이 원을 따라 맴돌 뿐 멀리 가지 못합니다. 그래서 $N$개를 더해도 합은 $N$과 상관없는 수로 눌리고, $N$으로 나누면 $0$으로 갑니다.

(1)의 오른쪽은 $\theta$가 정수에 가까울수록 커집니다. 걸음마다 방향이 조금씩만 돌아가면 길이 그리는 원이 크기 때문입니다.

## 증명

:::idea
바일의 등분포 판정법의 지수합이 공비 $\exp(2\pi i k\alpha)$인 등비합이다. $\alpha$가 무리수이면 $k \ne 0$에서 $k\alpha$는 정수가 아니므로 공비가 $1$이 아니다.
:::

:::hint
$w = \exp(2\pi i\theta)$로 두면 $\exp(2\pi i n\theta) = w^n$이다.
:::

:::hint
$\beta$를 더하는 것은 등분포를 바꾸지 않는다. $\alpha$가 유리수인 경우는 이미 [[equidistributed-sequence|법 1로 등분포인 수열]]의 (6)에 있다.
:::

:::proof
**(1)** $w = \exp(2\pi i\theta)$로 두자. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해 $w = 1$인 것은 정확히 $2\pi\theta \in 2\pi\mathbb{Z}$, 곧 $\theta \in \mathbb{Z}$일 때이므로 $w \ne 1$이다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (3)에 의해 $\exp(2\pi i n\theta) = w^n$이고, (5)에 의해 $|w| = 1$이다.

$N = 0$이면 왼쪽이 $0$이다. $N \ge 1$이면 [[complex-finite-sum]]의 (3), (4), (9)에 의해
$$
\begin{aligned}
\sum_{n=1}^{N} w^n &= w \sum_{n=0}^{N-1} w^n \\
&= \frac{w(1 - w^N)}{1 - w}
\end{aligned}
$$
이다. [[modulus-of-complex-number|복소수의 절댓값]]의 (3), (4)와 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (4)에 의해 $|w| = |w^N| = 1$이고, [[complex-triangle-inequality|삼각부등식]]의 (2)에 의해 $|1 - w^N| \le 2$이므로 절댓값은 $2/|1 - w| = 2/|w - 1|$ 이하이다.

**(2)** $\alpha$가 무리수이고 $k$가 $0$이 아닌 정수라 하자. $k\alpha$가 정수 $m$이면 $\alpha = m/k$가 유리수가 되어 어긋나므로 $k\alpha$는 정수가 아니다. (1)을 $\theta = k\alpha$에 쓰면
$$
\begin{aligned}
&\Bigl| \frac{1}{N} \sum_{n=1}^{N} \exp(2\pi i k (n\alpha)) \Bigr| \\
&\qquad \le \frac{1}{N} \cdot \frac{2}{|\exp(2\pi i k\alpha) - 1|}
\end{aligned}
$$
이다. 오른쪽은 $k$가 고정되어 있을 때 $N \to \infty$이면 $0$으로 간다. $k$는 $0$이 아닌 정수 가운데 아무것이나 잡았으므로 [[weyl-criterion|바일의 등분포 판정법]]의 (1)에 의해 $n$번째 항이 $n\alpha$인 수열은 등분포이다. 법 1로 등분포인 수열의 (5)의 (ii)에 의해 $\beta$를 더한 수열도 등분포이다.

**(3)** $\alpha$가 무리수이면 (2)에 의해 등분포이다. $\alpha$가 유리수이면 [[equidistributed-sequence|법 1로 등분포인 수열]]의 (6)에 의해 등분포가 아니다.

**(4)** [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)에 의해 $e : \mathbb{R} \to \mathbb{T}$는 연속인 전사이고 모든 실수 $x$에서 $e(x + 1) = e(x)$이다. $u(x) = g(e(x))$로 두면 $u : \mathbb{R} \to \mathbb{R}$는 [[composition-of-continuous-maps|연속함수의 합성]]이므로 연속이고([[continuity-agrees-with-analysis|두 뜻의 연속은 같다]]), $1$-주기이다. $z = e(s)$인 실수 $s$를 잡고 $\beta = s - \alpha$로 두자. [[circle-rotation|원의 회전]]의 (1)에 의해 모든 자연수 $n$에서
$$
\begin{aligned}
g\bigl(\operatorname{rot}_\alpha^{n-1}(z)\bigr) &= g\bigl(e(s + (n - 1)\alpha)\bigr) \\
&= u(n\alpha + \beta)
\end{aligned}
$$
이다. (2)에 의해 $n$번째 항이 $n\alpha + \beta$인 수열은 등분포이므로, 법 1로 등분포인 수열의 (4)에 의해 평균은 $\int_0^1 u$로 간다.
:::

## 예시와 반례

:::example[√2 의 배수]
$\alpha = \sqrt{2}$라 하고 $t_n = n\sqrt{2} - \lfloor n\sqrt{2} \rfloor$으로 둡니다. $n = 1, \dots, 10$에서 $t_n$을 소수 셋째 자리까지 반올림하면
$$
\begin{gathered}
0.414,\ 0.828,\ 0.243,\ 0.657,\ 0.071, \\
0.485,\ 0.899,\ 0.314,\ 0.728,\ 0.142
\end{gathered}
$$
입니다. $0 \le t_n < \frac{1}{2}$인 것은 $n = 1, 3, 5, 6, 8, 10$의 여섯 개라 비율이 $0.6$입니다. $n \le 100$에서는 $51$개, $n \le 1000$에서는 $501$개로 $\frac{1}{2}$에 가까워집니다. (2)가 이 비율의 극한이 $\frac{1}{2}$임을 보장합니다. $\sqrt{2}$가 무리수라는 것은 [[sqrt2-is-irrational|√2 에 관한 정리]]입니다.
:::

:::counterexample[α = 3/5]
$t_n = \frac{3n}{5} - \lfloor \frac{3n}{5} \rfloor$은 $\frac{3}{5}, \frac{1}{5}, \frac{4}{5}, \frac{2}{5}, 0$을 되풀이합니다. $0 < t_n < \frac{1}{5}$인 $n$은 하나도 없고, $0 \le t_n < \frac{1}{10}$인 $n$의 비율은 길이 $\frac{1}{10}$이 아니라 $\frac{1}{5}$로 갑니다. (1)의 어림은 $\theta = 3k/5$가 정수가 아닐 때만 쓸 수 있고, $k = 5$이면 모든 항이 $1$이라 합이 $N$입니다.
:::

## 확인 질문

:::check[$n\sqrt{2}$의 소수점 아래 첫 숫자가 $7$인 자연수 $n$의 비율은 얼마로 갈까?]
$t_n = n\sqrt{2} - \lfloor n\sqrt{2} \rfloor$이 $\frac{7}{10} \le t_n < \frac{8}{10}$인 $n$의 비율이므로 (2)에 의해 $\frac{1}{10}$로 갑니다. 다른 숫자를 물어도 답은 같습니다.
:::

:::check[(1)의 오른쪽이 $\theta$에 따라 얼마든지 커질 수 있는데도 (2)의 증명이 되는 까닭은?]
바일의 등분포 판정법은 정수 $k$를 하나 고정하고 $N$을 키울 때의 극한을 묻습니다. $k$를 고정하면 $\theta = k\alpha$도 고정되고, 오른쪽은 하나의 수입니다. $k$마다 그 수가 다르고 클 수도 있지만, 모든 $k$에 함께 통하는 어림은 필요하지 않습니다.
:::
