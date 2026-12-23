---
title: 립시츠 공식
title_en: Lipschitz Formula
aliases: [리프시츠 공식, 립시츠 합 공식, Lipschitz summation formula, Lipschitz's formula]
kind: theorem
field: complex-analysis
msc: ["11F11", "40A05"]
level: undergrad
proof: full
summary: "2 이상인 정수 k 와 상반평면의 점 z 에 대하여, 모든 정수 n 에 걸친 1/(z + n)ᵏ 의 합이 (−2πi)ᵏ/(k − 1)! 에 dᵏ⁻¹qᵈ 의 급수를 곱한 것과 같다는 공식이다. 여기서 q = exp(2πiz) 이다. 코탄젠트의 부분분수 등식의 양변을 k − 1 번 항별로 미분해 얻는다."
requires: [mathematical-induction, factorial, order-properties-of-reals, archimedean-property, sum-of-a-series, geometric-series, definition-of-pi, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, power-of-a-complex-number, complex-finite-sum, complex-series, absolute-convergence-of-complex-series, complex-exponential-function, addition-law-of-complex-exponential, complex-derivative, complex-derivative-rules, higher-complex-derivatives, derivative-of-complex-exponential, series-of-holomorphic-functions, upper-half-plane, absolutely-summable-complex-function, cotangent-partial-fractions-on-upper-half-plane]
sources:
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/ModularForms/EisensteinSeries/QExpansion.lean:170–188 (EisensteinSeries.qExpansion_identity), 199–208 (qExpansion_identity_pnat)"
    checked: original
    note: "출처는 k ≥ 1 에서 1/(z + n)^{k+1} 의 정수 전체 위의 합을 (−2πi)^{k+1}/k! 과 nᵏqⁿ 의 합의 곱으로 적는다. 출처의 k 가 이 항목의 k − 1 이다. 증명도 코탄젠트의 두 표현을 k 번 미분해 견주는 같은 길이다."
  - ref: rose-introduction-modular-forms
    loc: "Proposition 1 의 증명, p.4–5"
    checked: original
    note: "출처는 짝수 지수 2k 에서만, 같은 보조함수를 2k − 1 번 미분해 −(2k − 1)! Σ 1/(τ + n)^{2k} 와 −(−1)^k(2π)^{2k} Σ d^{2k−1}q^d 를 얻는다. 미분과 합의 차례를 바꾸어도 되는 까닭은 적지 않고, 이 항목은 원판마다 누르는 조건으로 그 까닭을 댄다. 이 항목은 홀수 지수도 다룬다. 확인 질문 '자연수 $m$에 대하여 $\\sum_{n \\in \\mathbb{Z}} (mz + n)^{-k}$은 $q$로 어떻게 적히는가?'의 대입은 출처가 mτ 를 넣어 G_{2k} 를 얻는 자리와 같은 계산이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 집합 위의 합 $\sum_{n \in \mathbb{Z}}$와 절대합가능하다는 것은 [[absolutely-summable-complex-function|복소수값 함수의 합]]의 것이다. 정수 지수의 거듭제곱은 [[power-of-a-complex-number]], 급수의 합 $\sum_{d=1}^{\infty}$와 절대수렴은 [[complex-series]]와 [[absolute-convergence-of-complex-series]], 복소 지수함수 $\exp$는 [[complex-exponential-function]], 원주율 $\pi$는 [[definition-of-pi]], 계승은 [[factorial]]의 것이다.

$k$를 $2$ 이상인 정수, $z \in \mathfrak{H}$라 하고 $q = \exp(2\pi i z)$로 두자.

1. (왼쪽의 수렴) $n$에서의 값이 $(z + n)^{-k}$인 함수는 $\mathbb{Z}$ 위에서 절대합가능하다.
2. (**립시츠 공식**) $d$번째 항이 $d^{k-1} q^d$인 급수는 절대수렴하고
   $$
   \begin{aligned}
   &\sum_{n \in \mathbb{Z}} \frac{1}{(z + n)^k} \\
   &\quad = \frac{(-2\pi i)^k}{(k - 1)!} \sum_{d=1}^{\infty} d^{k-1} q^d
   \end{aligned}
   $$
   이다.
:::

:::english
The upper half-plane $\mathfrak{H}$ is that of the entry on the upper half-plane, and the sum $\sum_{n \in \mathbb{Z}}$ over a set and absolute summability are those of the entry on sums of complex-valued functions. Powers with integer exponents are those of the entry on powers of a complex number, sums of series $\sum_{d=1}^{\infty}$ and absolute convergence those of the entries on complex series and their absolute convergence, the complex exponential function $\exp$ that of the entry on it, $\pi$ that of the entry on the definition of pi, and factorials those of the entry on factorials.

Let $k$ be an integer with $k \ge 2$, let $z \in \mathfrak{H}$, and put $q = \exp(2\pi i z)$.

1. (Convergence of the left side) The function whose value at $n$ is $(z + n)^{-k}$ is absolutely summable over $\mathbb{Z}$.
2. (**Lipschitz formula**) The series with $d$th term $d^{k-1} q^d$ converges absolutely and
   $$
   \begin{aligned}
   &\sum_{n \in \mathbb{Z}} \frac{1}{(z + n)^k} \\
   &\quad = \frac{(-2\pi i)^k}{(k - 1)!} \sum_{d=1}^{\infty} d^{k-1} q^d.
   \end{aligned}
   $$
:::

## 직관

왼쪽은 $z$를 정수만큼 옮긴 점들에서 $1/z^k$의 값을 모두 더한 것입니다. $z$를 $z + 1$로 바꾸면 더하는 차례만 달라지므로 값이 그대로입니다. 오른쪽은 그런 주기함수를 $q$로 적은 모습이고, 정수에 걸친 분수의 합이 지수적으로 작아지는 항의 급수로 바뀝니다. 왼쪽은 $n$이 커져도 항이 천천히 줄지만, 오른쪽은 $\operatorname{Im} z$가 아주 작지만 않으면 몇 항만 더해도 값이 거의 정해집니다.

[[cotangent-partial-fractions-on-upper-half-plane|상반평면에서의 코탄젠트 부분분수]]가 $k = 1$에 해당하는 등식입니다. $1/(z + n)$을 한 번 미분하면 $-1/(z + n)^2$이고, 미분할 때마다 지수가 하나 올라갑니다. $q^d = \exp(2\pi i d z)$는 미분할 때마다 $2\pi i d$가 곱해집니다. 그래서 $k - 1$번 미분하면 왼쪽에는 $(k - 1)!$이, 오른쪽에는 $d^{k-1}$이 나타납니다.

$k \ge 2$라는 가정은 두 곳에 쓰입니다. 하나는 왼쪽이 절댓값으로 합해진다는 것이고, 다른 하나는 적어도 한 번 미분한다는 것입니다. 한 번이라도 미분하면 코탄젠트 등식의 상수 $-\pi i$가 사라집니다.

## 증명

:::idea
코탄젠트의 부분분수 등식은 $\mathfrak{H}$ 위의 두 정칙함수가 같다는 것이므로 $k - 1$계 도함수도 같다. 양쪽을 항별로 미분하고 $(-1)^{k-1}(k - 1)!$로 나눈다.
:::

:::hint
(1)에서는 $|n| \le 2|z|$일 때 $|z + n| \ge \operatorname{Im} z$를, $|n| > 2|z|$일 때 $|z + n| \ge |n|/2$을 써 보세요.
:::

:::hint
$z$에서의 값이 $1/(z + n)$인 함수의 $j$계 도함수는 $(-1)^j j!\,(z + n)^{-(j+1)}$입니다.
:::

:::proof
**1의 증명.** $\delta = \operatorname{Im} z > 0$이고 $C = 4 + 4|z|^2/\delta^2$이라 하자. $n$을 $0$이 아닌 정수라 하자. $z + n$의 허수부는 $\delta$이므로 $|z + n| \ge \delta$이고 특히 $z + n \ne 0$이다. $|n| \le 2|z|$이면 $n^2/|z + n|^2 \le 4|z|^2/\delta^2 \le C$이다. $|n| > 2|z|$이면 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (4)에 의해 $|z + n| \ge |n| - |z| \ge |n|/2$이므로 $n^2/|z + n|^2 \le 4 \le C$이다. 어느 경우에나 $|z + n|^{-2} \le C/n^2$이고, $k - 2 \ge 0$이므로
$$
|(z + n)^{-k}| \le \delta^{-(k-2)} \cdot \frac{C}{n^2}
$$
이다. [[absolutely-summable-complex-function|복소수값 함수의 합]]의 (8)의 (ii)에 의해 이 함수는 절대합가능하다.

**2의 증명.** $j = k - 1$로 둔다. $j \ge 1$이다. 정수 $n$에 대하여 $\mathfrak{H}$ 위의 함수 $h_n(z) = 1/(z + n)$을 두면, 자연수 $m$에 대한 귀납법과 [[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (ii), (5)에 의해 $h_n$의 $m$계 도함수는
$$
h_n^{(m)}(z) = (-1)^m m!\,(z + n)^{-(m+1)}
$$
이다. $m + 1$번째 단계는 $\bigl((z + n)^{-(m+1)}\bigr)' = -(m + 1)(z + n)^{-(m+2)}$과 $(m + 1)! = m!\,(m + 1)$이다.

(왼쪽) 자연수 $n$에 대하여 $f_n = h_n + h_{-n}$이라 하면 $f_n(z) = 2z/(z^2 - n^2)$이다. $a \in \mathfrak{H}$에 대하여 [[upper-half-plane|상반평면]]의 (4)의 $r = (\operatorname{Im} a)/2$를 잡고 $R = |a| + r$로 두면, $B(a, r)$의 모든 $z$에서 $r \le \operatorname{Im} z$이고 $|z| \le R$이다. $n > 2R$이면 $|z + n|$, $|z - n|$은 $n/2$ 이상이고, $n \le 2R$이면 둘 다 $r$ 이상이므로, (1)의 증명과 같이
$$
\begin{aligned}
|f_n(z)| &= \frac{2|z|}{|z + n|\,|z - n|} \\
&\le \frac{2R}{n^2}\Bigl(4 + \frac{4R^2}{r^2}\Bigr)
\end{aligned}
$$
이다. 오른쪽은 $z$에 따라 달라지지 않고 그 급수는 수렴한다. 곧 $(f_n)$은 $\mathfrak{H}$에서 [[series-of-holomorphic-functions|정칙함수항 급수의 항별 미분]]의 원판마다 누르는 조건을 만족한다. $L(z) = h_0(z) + \sum_{n=1}^{\infty} f_n(z)$로 두면 그 항목의 (3)과 [[higher-complex-derivatives|고계 복소 도함수]]의 (6)에 의해
$$
\begin{aligned}
&L^{(j)}(z) = (-1)^j j!\,\Bigl( z^{-k} \\
&\quad + \sum_{n=1}^{\infty} \bigl((z + n)^{-k} + (z - n)^{-k}\bigr)\Bigr)
\end{aligned}
$$
이고, (1)과 [[absolutely-summable-complex-function|복소수값 함수의 합]]의 (8)의 (i)에 의해 큰 괄호 안은 $\sum_{n \in \mathbb{Z}} (z + n)^{-k}$이다.

(오른쪽) 자연수 $d$에 대하여 $g_d(z) = \exp(2\pi i d z)$라 하면 $g_d(z) = q^d$이다. 위의 $a$, $r$에 대하여 $B(a, r)$의 모든 $z$에서 $|g_d(z)| = \exp(-2\pi d \operatorname{Im} z) \le \rho^d$, $\rho = \exp(-2\pi r) < 1$이고 $\rho^d$의 급수는 수렴한다. 따라서 $(g_d)$도 원판마다 누르는 조건을 만족한다. [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (3)에 의해 $g_d^{(j)}(z) = (2\pi i d)^j q^d$이므로, [[series-of-holomorphic-functions|정칙함수항 급수의 항별 미분]]의 (3)에 의해 이 항들의 급수는 절대수렴한다. $0$이 아닌 상수 $(2\pi i)^j$으로 나누면 $d^{k-1} q^d$의 급수도 절대수렴한다. $M(z) = -\pi i - 2\pi i \sum_{d=1}^{\infty} g_d(z)$로 두면 $j \ge 1$이어서 상수함수의 $j$계 도함수는 $0$이고
$$
M^{(j)}(z) = -2\pi i\,(2\pi i)^j \sum_{d=1}^{\infty} d^{k-1} q^d
$$
이다.

(견주기) [[cotangent-partial-fractions-on-upper-half-plane|상반평면에서의 코탄젠트 부분분수]]의 (1)에 의해 $\mathfrak{H}$ 위에서 $L = M$이므로 $L^{(j)} = M^{(j)}$이다. 양변에 $(-1)^j/j!$을 곱하면 $(-1)^j (2\pi i)^j = (-2\pi i)^j$이므로 오른쪽의 상수는 $(-2\pi i)(-2\pi i)^{k-1}/(k - 1)! = (-2\pi i)^k/(k - 1)!$이다.
:::

## 예시와 반례

:::example[지수가 $2$, $3$, $4$일 때의 상수]
$(-2\pi i)^2 = -4\pi^2$, $(-2\pi i)^3 = 8\pi^3 i$, $(-2\pi i)^4 = 16\pi^4$이므로
$$
\begin{aligned}
\sum_{n \in \mathbb{Z}} \frac{1}{(z + n)^2} &= -4\pi^2 \sum_{d=1}^{\infty} d\,q^d, \\
\sum_{n \in \mathbb{Z}} \frac{1}{(z + n)^3} &= 4\pi^3 i \sum_{d=1}^{\infty} d^2 q^d, \\
\sum_{n \in \mathbb{Z}} \frac{1}{(z + n)^4} &= \frac{8\pi^4}{3} \sum_{d=1}^{\infty} d^3 q^d
\end{aligned}
$$
입니다. $k$가 짝수이면 상수는 실수이고, 홀수이면 실수에 $i$를 곱한 것입니다.
:::

:::example[$z = i$, $k = 2$의 수치]
$q = \exp(-2\pi)$는 약 $0.0018674$입니다. 오른쪽은 $-4\pi^2(q + 2q^2 + 3q^3 + \cdots)$이고 처음 두 항만 더해도 약 $-0.0740$입니다. 왼쪽은 $n$과 $-n$을 짝지어 $\frac{1}{(i + n)^2} + \frac{1}{(i - n)^2} = \frac{2(n^2 - 1)}{(n^2 + 1)^2}$을 쓰면
$$
-1 + 2\sum_{n=1}^{\infty} \frac{n^2 - 1}{(n^2 + 1)^2}
$$
인데, $n = 1000$까지 더해도 약 $-0.0760$이고 남은 차이는 $2/1000$쯤입니다. 같은 수를 두 급수가 아주 다른 빠르기로 줍니다.
:::

:::counterexample[지수가 $1$인 경우]
$z \in \mathfrak{H}$이면 $n \ge |z|$인 자연수 $n$에서 $|z + n| \le 2n$이므로 $|1/(z + n)| \ge 1/(2n)$이고, 조화급수는 발산하므로 $n$에서의 값이 $1/(z + n)$인 함수는 $\mathbb{Z}$ 위에서 절대합가능하지 않습니다. 이때 $\sum_{n \in \mathbb{Z}}$라는 기호는 쓸 수 없습니다. 양쪽 합의 극한은 있지만 그 값은 [[cotangent-partial-fractions-on-upper-half-plane|상반평면에서의 코탄젠트 부분분수]]에 의해 $-\pi i - 2\pi i \sum_{d=1}^{\infty} q^d$이고, (2)의 오른쪽에 $k = 1$을 넣은 식과 $-\pi i$만큼 다릅니다.
:::

## 확인 질문

:::check[$z$를 실수 $\tfrac12$로 바꾸어도 (2)가 성립하는가?]
성립하지 않습니다. 왼쪽의 함수는 $n$에서의 값이 $(n + \frac12)^{-k}$이고 $k \ge 2$이므로 절대합가능합니다. 그러나 $q = \exp(\pi i) = -1$이어서 오른쪽의 항 $d^{k-1}(-1)^d$은 $0$으로 가지 않고 급수가 발산합니다. $\operatorname{Im} z > 0$은 오른쪽의 수렴에 꼭 필요합니다.
:::

:::check[자연수 $m$에 대하여 $\sum_{n \in \mathbb{Z}} (mz + n)^{-k}$은 $q$로 어떻게 적히는가?]
$mz \in \mathfrak{H}$이고 $\exp(2\pi i m z) = q^m$이므로 (2)의 $z$에 $mz$를 넣으면 $\frac{(-2\pi i)^k}{(k - 1)!} \sum_{d=1}^{\infty} d^{k-1} q^{md}$입니다.
:::
