---
title: 바일의 등분포 판정법
title_en: Weyl's Criterion for Equidistribution
aliases: [바일의 판정법, 바일 판정법, Weyl's criterion, Weyl criterion]
kind: theorem
field: number-theory
msc: ["11K06"]
level: undergrad
summary: 실수열 (xₙ)이 법 1로 등분포인 것은 0 이 아닌 모든 정수 k 에서 exp(2πikxₙ)의 평균이 0 으로 가는 것과 같다. 양의 정수 k 만 보아도 된다. 연속함수의 평균에 의한 판정과 삼각다항식의 조밀성으로 증명하고, 등분포인 수열에 0 이 아닌 정수를 곱해도 등분포라는 것을 얻는다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, sequence, limit-of-sequence, limit-of-sum-and-product, finite-sum-of-reals, linearity-and-order-of-finite-sums, finite-double-sum-of-reals, finite-sums-of-functions, continuous-function, continuity-of-sum-and-product, composition-of-continuous-functions, chain-rule, riemann-integral, continuous-implies-integrable, linearity-of-the-integral, monotonicity-of-the-integral, fundamental-theorem-of-calculus-first-form, complex-number, complex-field, complex-exponential-function, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, derivatives-of-cosine-and-sine, complex-finite-sum, convergence-of-complex-sequences, periodic-function, density-of-trigonometric-polynomials, equidistributed-sequence]
proof: full
sources:
  - ref: planetmath-dynamical-systems
    loc: "Weyl's criterion, 11K06-WeylsCriterion.tex:37–48"
    checked: original
    note: "출처는 (1)을 e(x) = exp(2πix) 로 써서 진술하고(37–42행) 증명은 적지 않는다. 이어서 이 판정법이 등분포의 문제를 지수합을 어림하는 문제로 바꾼다고 적고, 지수함수의 곱셈 성질 때문에 문제가 쉬워지는 일이 많다고 적는다(44–48행). (2), (3)과 여기의 증명은 이 사이트가 썼다."
  - ref: garaev-uniform-distribution
    loc: "1절 Introduction, pp.1–2; 3절 Remarks, pp.8–10 (3절은 p.7 끝에서 시작한다)"
    checked: original
    note: "출처는 '0 이 아닌 모든 정수 h 에서 평균이 0 으로 가면 등분포'를 바일 판정법의 'most nontrivial part' 라 부르고(p.1), 거꾸로도 성립한다고 적는다(p.2). 출처의 등분포는 구간에 대하여 고른 꼴이다. 3절(pp.8–10)은 삼각다항식의 근사를 쓰지 않고, 항을 유리수로 바꾼 뒤 합동식의 해를 유한 지수합으로 세는 초등적인 증명을 준다. 여기의 증명은 그것과 달리 삼각다항식의 조밀성을 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
법 $1$로 등분포는 [[equidistributed-sequence|법 1로 등분포인 수열]]의 것이다. 복소수와 $i$는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], $\exp$는 [[complex-exponential-function|복소 지수함수]], $\pi$는 [[definition-of-pi|원주율]], 복소수의 유한 합은 [[complex-finite-sum]], 복소수열의 극한은 [[convergence-of-complex-sequences|복소수열의 수렴]]의 것이다. $(x_n)$을 실수열이라 하자.

1. (바일의 등분포 판정법) $(x_n)$이 법 $1$로 등분포인 것은 정확히, $0$이 아닌 모든 정수 $k$에 대하여
   $$
   \lim_{N \to \infty} \frac{1}{N} \sum_{n=1}^{N} \exp(2\pi i k x_n) = 0
   $$
   일 때이다.
2. (양의 정수만 보기) 모든 자연수 $k$에서 (1)의 극한이 $0$이면 $0$이 아닌 모든 정수 $k$에서 그렇다. 따라서 (1)의 조건은 자연수 $k$에서만 확인하면 된다.
3. (정수배) $(x_n)$이 법 $1$로 등분포이고 $m$이 $0$이 아닌 정수이면, $n$번째 항이 $m x_n$인 수열도 법 $1$로 등분포이다.
:::

:::english
Equidistribution modulo $1$ is as in the entry on sequences equidistributed modulo $1$. Complex numbers and $i$, the convention of writing real numbers in place of complex numbers, $\exp$, $\pi$, finite sums of complex numbers and limits of sequences of complex numbers are as in the corresponding entries. Let $(x_n)$ be a sequence of real numbers.

1. (Weyl's criterion) The sequence $(x_n)$ is equidistributed modulo $1$ exactly when, for every nonzero integer $k$,
   $$
   \lim_{N \to \infty} \frac{1}{N} \sum_{n=1}^{N} \exp(2\pi i k x_n) = 0.
   $$
2. (Positive integers suffice) If the limit in (1) is $0$ for every natural number $k$, then it is $0$ for every nonzero integer $k$. Hence the condition in (1) needs to be checked only for natural numbers $k$.
3. (Integer multiples) If $(x_n)$ is equidistributed modulo $1$ and $m$ is a nonzero integer, then the sequence whose $n$th term is $m x_n$ is equidistributed modulo $1$.
:::

## 직관

$\exp(2\pi i x_n)$은 $x_n$이 원 위에서 놓이는 자리입니다. $k = 1$인 조건은 점 $N$개의 무게중심이 원의 중심으로 간다는 뜻입니다. 점들이 원 위에 고르게 퍼지면 무게중심은 중심으로 가야 합니다.

$k = 1$만으로는 모자랍니다. 마주 보는 두 점에 절반씩 모여 있어도 무게중심은 중심입니다. $k = 2$는 원을 두 번 감는 것과 같아서 그 두 점을 한 점으로 겹쳐 놓고, 그러면 무게중심이 원 위로 올라가 치우침이 드러납니다. $0$이 아닌 모든 $k$에서 무게중심이 중심으로 가면 치우침이 숨을 곳이 없다는 것이 바일의 판정법입니다.

이 판정법이 쓸모 있는 까닭은 구간의 개수를 세는 일보다 지수함수의 합을 다루는 일이 쉬울 때가 많기 때문입니다. $x_n = n\alpha$이면 합은 등비합이 됩니다. (1)에서 어려운 쪽은 "$0$이 아닌 모든 $k$에서 평균이 $0$으로 가면 등분포"인데, 연속인 주기함수를 삼각다항식으로 얼마든지 가깝게 흉내 낼 수 있다는 정리가 그 일을 합니다.

## 증명

:::idea
$u$가 연속인 $1$-주기함수일 때 $u(x_n)$의 평균이 $\int_0^1 u$로 가는지가 등분포의 판정이다. $u$가 $\cos(2\pi kx)$, $\sin(2\pi kx)$이면 이것이 바로 지수합의 조건이고, 일반적인 $u$는 이 함수들의 유한 합으로 고르게 가까이 간다.
:::

:::hint
"$\Rightarrow$"는 $\exp(2\pi i k x_n)$의 실수부와 허수부에 연속함수의 평균에 의한 판정을 쓴다. $k \ne 0$이면 $\int_0^1 \cos(2\pi kx)\,dx = \int_0^1 \sin(2\pi kx)\,dx = 0$이다.
:::

:::hint
"$\Leftarrow$"에서는 $u$를 $y$에서의 값이 $u(y/(2\pi))$인 $2\pi$-주기함수로 바꾸어 삼각다항식의 조밀성을 쓴다. 근사하는 삼각다항식의 상수항이 $\int_0^1 u$에 가깝다.
:::

:::proof
$0$이 아닌 정수 $k$와 자연수 $N$에 대하여
$$
\begin{aligned}
A_k(N) &= \frac{1}{N} \sum_{n=1}^{N} \cos(2\pi k x_n), \\
B_k(N) &= \frac{1}{N} \sum_{n=1}^{N} \sin(2\pi k x_n)
\end{aligned}
$$
으로 둔다. [[cosine-and-sine|코사인과 사인]]의 (1)과 [[complex-finite-sum]]의 (1), (4)에 의해 (1)의 평균은 실수부가 $A_k(N)$이고 허수부가 $B_k(N)$인 복소수이다. [[convergence-of-complex-sequences|복소수열의 수렴]]의 (3)에 의해 이 평균이 $0$으로 가는 것은 정확히 $A_k(N)$과 $B_k(N)$이 모두 $0$으로 갈 때이다.

**적분.** $k$가 $0$이 아닌 정수이면
$$
\begin{gathered}
\int_0^1 \cos(2\pi kx)\,dx = 0, \\
\int_0^1 \sin(2\pi kx)\,dx = 0
\end{gathered}
$$
이다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)과 [[chain-rule|연쇄 법칙]]에 의해 두 피적분함수는 각각 $\frac{\sin(2\pi kx)}{2\pi k}$와 $-\frac{\cos(2\pi kx)}{2\pi k}$의 도함수이고 연속이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 이 두 함수의 $x = 0$과 $x = 1$에서의 값이 같으므로, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해 적분은 $0$이다.

**(1)의 "$\Rightarrow$".** $(x_n)$이 등분포이고 $k$가 $0$이 아닌 정수라 하자. $x$에서의 값이 $\cos(2\pi kx)$, $\sin(2\pi kx)$인 함수는 연속이고 삼각함수의 주기성의 (2)에 의해 $1$-주기이다. [[equidistributed-sequence|법 1로 등분포인 수열]]의 (4)에 의해 $A_k(N)$과 $B_k(N)$은 위의 적분, 곧 $0$으로 간다.

**(1)의 "$\Leftarrow$".** $0$이 아닌 모든 정수 $k$에서 평균이 $0$으로 간다고 하자. $u : \mathbb{R} \to \mathbb{R}$를 연속인 $1$-주기함수라 하고 $\varepsilon > 0$이라 하자. $w(y) = u(y/(2\pi))$로 정한 함수 $w$는 연속이고 $w(y + 2\pi) = u(y/(2\pi) + 1) = w(y)$이므로 $2\pi$-주기이다. [[density-of-trigonometric-polynomials|삼각다항식의 조밀성]]의 (3)에 의해 $0$ 이상인 정수 $M$과 실수 $a_0, \dots, a_M$, $b_1, \dots, b_M$이 있어
$$
\begin{aligned}
p(x) = \frac{a_0}{2} + \sum_{k=1}^{M} \bigl(&a_k \cos(2\pi kx) \\
&+ b_k \sin(2\pi kx)\bigr)
\end{aligned}
$$
로 두면 모든 실수 $x$에서 $|u(x) - p(x)| < \varepsilon$이다($y = 2\pi x$를 넣었다). $M = 0$이면 합은 빈 합이다.

$p$는 연속이고 [[finite-sums-of-functions|함수의 유한 합]]의 (5)와 [[linearity-of-the-integral|적분의 선형성]]의 (4), 위의 적분에 의해 $\int_0^1 p = a_0/2$이다. 또 [[finite-double-sum-of-reals|이중 합의 순서 바꾸기]]에 의해
$$
\begin{aligned}
&\frac{1}{N} \sum_{n=1}^{N} p(x_n) \\
&\quad = \frac{a_0}{2} + \sum_{k=1}^{M} a_k A_k(N) \\
&\qquad + \sum_{k=1}^{M} b_k B_k(N)
\end{aligned}
$$
이다. $M$은 고정되어 있고 $1 \le k \le M$에서 $A_k(N)$과 $B_k(N)$은 $0$으로 가므로, [[limit-of-sum-and-product|극한의 사칙연산]]의 (1), (5)를 유한 번 쓰면 이 평균은 $a_0/2$로 간다.

$|u - p| < \varepsilon$이므로 $u(x_n)$의 평균과 $p(x_n)$의 평균의 차는 $\varepsilon$ 이하이고([[linearity-and-order-of-finite-sums]]의 (4)), $\int_0^1 u$와 $a_0/2$의 차도 $\varepsilon$ 이하이다([[monotonicity-of-the-integral|적분의 단조성]]의 (3)). 따라서 $N$이 크면
$$
\Bigl| \frac{1}{N} \sum_{n=1}^{N} u(x_n) - \int_0^1 u \Bigr| < 3\varepsilon
$$
이다. $\varepsilon$은 아무 양수여도 되므로 $u(x_n)$의 평균은 $\int_0^1 u$로 간다. $u$는 연속인 $1$-주기 실함수 가운데 아무것이나 잡았으므로 법 1로 등분포인 수열의 (4)에 의해 $(x_n)$은 등분포이다.

**(2)** 코사인과 사인의 (3)에 의해 $A_{-k}(N) = A_k(N)$이고 $B_{-k}(N) = -B_k(N)$이다. 그래서 $A_k(N)$과 $B_k(N)$이 $0$으로 가면 $A_{-k}(N)$과 $B_{-k}(N)$도 $0$으로 간다.

**(3)** $k$가 $0$이 아닌 정수이면 $km$도 $0$이 아닌 정수이고 $\exp(2\pi i k (m x_n)) = \exp(2\pi i (km) x_n)$이다. (1)의 "$\Rightarrow$"를 $(x_n)$과 정수 $km$에 쓰면 이 값의 평균은 $0$으로 가고, (1)의 "$\Leftarrow$"에 의해 $n$번째 항이 $m x_n$인 수열은 등분포이다.
:::

## 예시와 반례

:::example[$k = 1, 2$에서만 0 으로 가는 수열]
$x_n = n/3$이라 합시다. $w = \exp(2\pi i/3)$이면 $\exp(2\pi i k n/3) = w^{kn}$입니다. $k$가 $3$의 배수가 아니면 $w^k \ne 1$이고 $w^{3k} = 1$이므로 이어진 세 항의 합 $w^{kn}(1 + w^k + w^{2k})$는 $0$입니다. 그래서 $N$개의 합의 절댓값은 $2$ 이하이고 평균은 $0$으로 갑니다. $k = 3$이면 항이 모두 $1$이라 평균은 언제나 $1$입니다. (1)의 조건은 $k = 1$과 $k = 2$에서 성립하지만 $k = 3$에서 깨지고, 이 수열은 등분포가 아닙니다. 실제로 $x_n - \lfloor x_n \rfloor$은 $0, \frac{1}{3}, \frac{2}{3}$ 셋 가운데 하나입니다.
:::

:::counterexample[0 을 곱한 수열]
(3)에서 $m \ne 0$은 뺄 수 없습니다. $m = 0$이면 $m x_n = 0$이 상수 수열이 되고, (1)의 평균은 모든 $k$에서 $1$입니다. 이 수열은 [[equidistributed-sequence|법 1로 등분포인 수열]]의 (6)에 의해서도 등분포가 아닙니다. $m$이 정수라는 것도 필요합니다. $x_n$이 모두 $0$ 이상 $1$ 미만인 등분포 수열이면 $\frac{1}{2} x_n$은 모두 $\frac{1}{2}$보다 작아서 등분포가 아닙니다.
:::

## 확인 질문

:::check[(1)에서 $k = 0$을 빼는 까닭은?]
$k = 0$이면 모든 항이 $\exp(0) = 1$이므로 평균은 어느 수열에서나 $1$입니다. $k = 0$까지 요구하면 조건을 만족하는 수열이 없습니다. 이 값은 상수함수 $1$의 적분이 $1$이라는 것과 맞습니다.
:::

:::check["$\Leftarrow$"의 증명에서 $1$-주기함수가 연속이라는 가정은 어디에 쓰일까?]
삼각다항식의 조밀성에 쓰입니다. 그 정리는 연속인 주기함수를 모든 점에서 한꺼번에 $\varepsilon$보다 가깝게 근사합니다. 구간 안에서 $1$, 밖에서 $0$인 함수처럼 값이 뛰는 함수에는 이 정리를 바로 쓸 수 없고, 그래서 구간의 개수를 연속함수로 끼우는 일을 [[equidistributed-sequence|법 1로 등분포인 수열]]의 (4)가 맡습니다.
:::
