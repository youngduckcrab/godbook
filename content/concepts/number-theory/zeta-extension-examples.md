---
title: 넓힌 제타 함수를 읽는 예
title_en: Reading the Extended Zeta Function
aliases: [넓힌 제타 함수의 예, 실수에서의 제타 함수의 부호, "sign of the zeta function on the negative axis"]
kind: theorem
field: number-theory
msc: ["11M06"]
level: undergrad
summary: "실수부가 0 이하인 s 에서는 n^(−s) 의 급수가 발산하므로 ζ(s) 는 그 급수의 합이 아니다. 대신 함수 방정식이 ζ(s) 를 수렴하는 급수의 합과 감마함수로 적어 준다. 이것으로 음의 실수에서 제타 함수의 부호를 모두 정한다. 부호는 음의 짝수를 지날 때마다 바뀐다."
requires: [zeta-on-the-punctured-plane, extended-gamma-function, gamma-limit-product, complex-power-of-a-positive-real, definition-of-pi, complex-number, complex-field, complex-series, functional-equation-of-zeta, zeta-continuation, completed-zeta-function, entire-form-of-completed-zeta, complex-gamma-function, gamma-function, trivial-zeros-of-zeta, zeta-on-the-real-segment]
proof: full
sources:
  - ref: perez-marco-riemann-hypothesis
    loc: "2.2절 Value at negative integers, p.10; 2.3절 First proof of the functional equation, pp.11–12"
    checked: original
    note: "음의 정수에서의 값과 자명한 영점, 함수 방정식을 적은 곳이다. 이 항목은 그 방정식을 실수부가 음수인 s 에 넣은 것이다. p.10 의 값 −1/12, 1/120, −1/252, 1/240 의 부호가 (3)의 부호와 맞는다. 예시 's = −1 을 (2)에 넣기'의 값 −1/12 과 확인 질문 '제곱을 모두 더하면 0 인가요?'의 ζ(−2) = 0 도 p.10 에 있다."
  - ref: mathlib4-zeta
    loc: "zeta_eq_tsum_one_div_nat_cpow (RiemannZeta.lean:204–210)"
    checked: original
    note: "급수로 읽는 등식에 실수부가 1 보다 크다는 가정을 두고, 주석에서 'when `re s ≤ 1` the sum is divergent' 라고 적는다. (1)은 이 가운데 실수부가 0 이하인 경우이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
제타 함수 $\zeta : \mathbb{C} - \{1\} \to \mathbb{C}$는 [[zeta-on-the-punctured-plane]], $\Gamma(s)$는 [[extended-gamma-function]], 정함수 $\mathsf{G}$는 [[gamma-limit-product]], 양의 실수의 복소 거듭제곱은 [[complex-power-of-a-positive-real]], 원주율 $\pi$는 [[definition-of-pi]]의 것이다. 복소수와 $\operatorname{Re}$는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 복소수 항의 급수의 수렴과 발산, 합은 [[complex-series]]의 것이다. $x$가 $1$이 아닌 실수이면 $\zeta(x)$는 실수인 복소수이고([[zeta-on-the-punctured-plane]]의 (5)), 실수로 읽어 부등식에 쓴다. 다음이 성립한다.

1. (**급수의 합이 아닌 자리**) $\operatorname{Re} s \le 0$인 복소수 $s$에서 $n$번째 항이 $n^{-s}$인 급수는 발산한다. 따라서 $\zeta(s)$는 이 급수의 합이 아니다.
2. (**왼쪽에서의 급수 표시**) $\operatorname{Re} s < 0$이면 $n$번째 항이 $n^{s-1}$인 급수는 수렴하고
   $$
   \begin{aligned}
   \zeta(s) &= \pi^{s - 1/2}\,\Gamma\Bigl(\frac{1 - s}{2}\Bigr)\,\mathsf{G}\Bigl(\frac{s}{2}\Bigr) \\
   &\qquad \cdot \sum_{n=1}^{\infty} n^{s-1}
   \end{aligned}
   $$
   이다.
3. (**음의 실수에서의 부호**) $k$가 자연수이고 $x$가 $-2k < x < -2k + 2$인 실수라 하자. $k$가 홀수이면 $\zeta(x) < 0$이고, $k$가 짝수이면 $0 < \zeta(x)$이다.
4. ($-2$와 $1$ 사이) $-2 < x < 1$인 모든 실수 $x$에서 $\zeta(x) < 0$이다.
:::

:::english
The zeta function $\zeta : \mathbb{C} - \{1\} \to \mathbb{C}$ is that of the entry on the zeta function on the punctured plane, $\Gamma(s)$ that of the entry on the extension of the gamma function, the entire function $\mathsf{G}$ that of the entry on the limit giving the reciprocal of the gamma function, complex powers of positive real numbers those of the entry on complex powers, and $\pi$ that of the entry on pi. Complex numbers and $\operatorname{Re}$ are those of the entry on complex numbers, the convention for writing real numbers in the place of complex numbers that of the entry on the field of complex numbers, and convergence, divergence and sums of series of complex terms those of the entry on complex series. If $x$ is a real number other than $1$, then $\zeta(x)$ is a complex number that is real (item (5) of the entry on the zeta function on the punctured plane), and we read it as a real number in inequalities. The following hold.

1. (**Where the zeta function is not the sum of the series**) For a complex number $s$ with $\operatorname{Re} s \le 0$, the series whose $n$th term is $n^{-s}$ diverges. Hence $\zeta(s)$ is not the sum of this series.
2. (**A series on the left**) If $\operatorname{Re} s < 0$, then the series whose $n$th term is $n^{s-1}$ converges, and
   $$
   \begin{aligned}
   \zeta(s) &= \pi^{s - 1/2}\,\Gamma\Bigl(\frac{1 - s}{2}\Bigr)\,\mathsf{G}\Bigl(\frac{s}{2}\Bigr) \\
   &\qquad \cdot \sum_{n=1}^{\infty} n^{s-1} .
   \end{aligned}
   $$
3. (**Signs at negative real numbers**) Let $k$ be a natural number and $x$ a real number with $-2k < x < -2k + 2$. If $k$ is odd, then $\zeta(x) < 0$; if $k$ is even, then $0 < \zeta(x)$.
4. (Between $-2$ and $1$) $\zeta(x) < 0$ for every real number $x$ with $-2 < x < 1$.
:::

## 직관

$\zeta(-1) = -\frac{1}{12}$이라는 값을 보고 $1, 2, 3, \dots$을 모두 더하면 $-\frac{1}{12}$이 된다고 읽고 싶어질 수 있습니다. 그렇게 읽을 수는 없습니다. $s = -1$에서 $n^{-s} = n$이고, 부분합 $1, 3, 6, 10, \dots$은 끝없이 커져서 급수의 합이라는 수가 없습니다. $\zeta(-1)$은 다른 방법으로 정한 값입니다. 급수가 수렴하는 $\operatorname{Re} s > 1$에서 함수를 정하고, 그 함수를 $1$을 뺀 평면 전체의 정칙함수로 넓힌 것이 하나뿐이므로 그 함수의 $-1$에서의 값을 읽은 것입니다.

그렇다고 왼쪽에서 급수가 아주 쓸모없는 것은 아닙니다. $\operatorname{Re} s < 0$이면 $\operatorname{Re}(1 - s) > 1$이므로 $\zeta(1 - s)$는 급수의 합입니다. 함수 방정식은 이 합에 감마함수의 값을 곱해 $\zeta(s)$를 줍니다. 급수는 $n^{-s}$이 아니라 $n^{s-1}$의 급수로 바뀌어 있습니다.

실수에서의 부호도 여기서 읽을 수 있습니다. (2)의 인수 가운데 음의 실수에서 부호가 바뀌는 것은 $\mathsf{G}(\frac{s}{2})$뿐입니다. 이것은 음의 짝수를 지날 때마다 부호를 바꿉니다.

## 증명

:::idea
(1)은 항이 $0$으로 가지 않는다는 것이고, (2)는 함수 방정식에 $1 - s$를 넣은 것이다. (3)은 $\zeta(x) = \pi^{x/2}\,\mathsf{G}(\frac{x}{2})\,\Upsilon(x)$에서 $\mathsf{G}$의 부호만 센다.
:::

:::hint
$-2k < x < -2k + 2$이면 $\frac{x}{2} + k$는 어느 구간에 있는가? $\mathsf{G}(\frac{x}{2})$를 $\mathsf{G}(\frac{x}{2} + k)$로 쓰면 앞에 붙는 인수는 몇 개이고 부호는 무엇인가?
:::

:::proof
**1단계: (1).** $\operatorname{Re} s \le 0$이면 [[complex-power-of-a-positive-real]]의 (2)에 의해 모든 자연수 $n$에서 $|n^{-s}| = n^{-\operatorname{Re} s} \ge 1$이다. 따라서 $n$번째 항이 $n^{-s}$인 복소수열은 $0$으로 수렴하지 않고, [[complex-series]]의 (7)에 의해 급수는 발산한다.

**2단계: (2).** $\operatorname{Re} s < 0$이라 하고 $w = 1 - s$로 둔다. $1 < \operatorname{Re} w$이므로 $w$는 $0$도 $1$도 아니고 음의 짝수도 아니다. [[functional-equation-of-zeta]]의 (3)을 $w$에 쓰면 $1 - w = s$이고 $\frac{1}{2} - w = s - \frac{1}{2}$이므로
$$
\begin{aligned}
\zeta(s) &= \pi^{s - 1/2}\,\Gamma\Bigl(\frac{1 - s}{2}\Bigr) \\
&\qquad \cdot \mathsf{G}\Bigl(\frac{s}{2}\Bigr)\,\zeta(1 - s)
\end{aligned}
$$
이다. $1 < \operatorname{Re}(1 - s)$이므로 [[zeta-on-the-punctured-plane]]의 (1)의 (ii)와 [[zeta-continuation]]의 (1)에 의해 $\zeta(1 - s)$는 $n$번째 항이 $n^{-(1 - s)} = n^{s-1}$인 수렴하는 급수의 합이다.

**3단계: (3).** $x < 0$이므로 $x$는 $0$도 $1$도 아니고, [[zeta-on-the-punctured-plane]]의 (2)의 (i)에 의해
$$
\zeta(x) = \pi^{x/2}\,\mathsf{G}\Bigl(\frac{x}{2}\Bigr)\,\Upsilon(x)
$$
이다. 여기서 $\Upsilon$은 [[completed-zeta-function]]의 완비 제타 함수이다. $\pi^{x/2}$은 양수이다. [[entire-form-of-completed-zeta]]의 (2)의 (i)과 (4)에 의해 $x(x - 1)\,\Upsilon(x)$는 양수인데 $x < 0$이면 $x(x - 1) > 0$이므로 $\Upsilon(x) > 0$이다. 따라서 $\zeta(x)$와 $\mathsf{G}(\frac{x}{2})$의 부호가 같다.

[[gamma-limit-product]]의 (4)의 (ii)에 의해
$$
\begin{aligned}
\mathsf{G}\Bigl(\frac{x}{2}\Bigr) &= \frac{x}{2}\Bigl(\frac{x}{2} + 1\Bigr) \cdots \\
&\qquad \cdot \Bigl(\frac{x}{2} + k - 1\Bigr) \\
&\qquad \cdot \mathsf{G}\Bigl(\frac{x}{2} + k\Bigr)
\end{aligned}
$$
이다. $-k < \frac{x}{2} < -k + 1$이므로, $0 \le j \le k - 1$인 정수 $j$에서 $\frac{x}{2} + j < 0$이고 $0 < \frac{x}{2} + k < 1$이다. $u = \frac{x}{2} + k$로 두면 [[extended-gamma-function]]의 (1)의 (i), (ii)와 [[complex-gamma-function]]의 (2), [[gamma-function]]의 (3)에 의해 $\mathsf{G}(u) = \frac{1}{\Gamma(u)} > 0$이다. 그러므로 $\mathsf{G}(\frac{x}{2})$는 음수 $k$개와 양수 하나의 곱이고, $k$가 홀수이면 음수, 짝수이면 양수이다.

**4단계: (4).** $-2 < x < 0$이면 (3)의 $k = 1$인 경우이다. $x = 0$이면 $\zeta(0) = -\frac{1}{2}$이다([[trivial-zeros-of-zeta]]의 (1)). $0 < x < 1$이면 [[zeta-on-the-real-segment]]의 (2)와 [[zeta-on-the-punctured-plane]]의 (1)의 (ii)에 의해 $\zeta(x) < 0$이다.
:::

## 예시와 반례

:::example[음의 반정수에서의 값]
다음은 계산한 어림값입니다.

| $x$ | $\zeta(x)$ | (3)의 $k$ |
|---|---|---|
| $-0.5$ | $-0.2079$ | $1$ |
| $-1.5$ | $-0.0255$ | $1$ |
| $-2.5$ | $0.0085$ | $2$ |
| $-3.5$ | $0.0044$ | $2$ |
| $-4.5$ | $-0.0031$ | $3$ |

부호는 $-2$와 $-4$를 지날 때 바뀝니다. 절댓값은 작지만 $0$은 아닙니다. 이 범위의 실수 가운데 $\zeta$가 $0$인 것은 $-2$와 $-4$뿐입니다.
:::

:::example[s = −1 을 (2)에 넣기]
$s = -1$이면 급수는 $n$번째 항이 $n^{-2}$인 급수이고 합은 $\frac{\pi^2}{6}$입니다. $\Gamma(1) = 1$이고, $\Gamma(-\frac{1}{2}) = -2\sqrt{\pi}$이므로 $\mathsf{G}(-\frac{1}{2}) = -\frac{1}{2\sqrt{\pi}}$입니다. 따라서 (2)의 오른쪽은
$$
\pi^{-3/2} \cdot 1 \cdot \Bigl(-\frac{1}{2\sqrt{\pi}}\Bigr) \cdot \frac{\pi^2}{6} = -\frac{1}{12}
$$
입니다. $\zeta(-1)$은 $n$의 급수가 아니라 $n^{-2}$의 급수의 합으로 정해지는 값입니다.
:::

:::counterexample[발산하는 급수에 이름을 붙이고 계산하기]
$1 + 2 + 3 + \cdots$에 합 $A$가 있다고 하고, 수렴하는 급수처럼 다루어 봅시다. 앞에 $0$을 하나 붙여 한 칸 민 $0 + 1 + 2 + \cdots$도 합이 $A$이므로, 항마다 빼면 $1 + 1 + 1 + \cdots$의 합이 $A - A = 0$입니다. 이 급수에 같은 일을 한 번 더 하면 $1 + 0 + 0 + \cdots$의 합이 $0 - 0 = 0$이 됩니다. 그런데 이 급수의 합은 $1$입니다. 모순은 $A$가 있다고 한 데서 왔습니다. 수렴하는 급수에서 옳은 계산이 발산하는 급수에서는 근거를 잃습니다.
:::

:::counterexample[s = 0 에서의 (2)]
(2)의 조건 $\operatorname{Re} s < 0$을 $\operatorname{Re} s \le 0$으로 바꿀 수는 없습니다. $s = 0$이면 $n^{s-1} = \frac{1}{n}$의 급수가 되어 발산합니다. 이때 앞의 인수 $\mathsf{G}(0)$은 $0$입니다. $0$과 없는 합의 곱에서 $\zeta(0) = -\frac{1}{2}$을 읽어 낼 수는 없습니다.
:::

## 확인 질문

:::check[제곱을 모두 더하면 0 인가요?]
$\zeta(-2) = 0$에서 $1^2 + 2^2 + 3^2 + \cdots = 0$이라고 쓸 수 있나요?

**답.** 없습니다. (1)에 의해 $n$번째 항이 $n^2$인 급수는 발산합니다. 부분합은 모두 $1$ 이상이므로 $0$에 다가가지도 않습니다. $\zeta(-2) = 0$은 넓힌 함수의 값이고, $\mathsf{G}(-1) = 0$에서 나옵니다.
:::

:::check[ζ(−11) 의 부호]
$\zeta(-11)$의 부호를 (3)으로 정해 보세요.

**답.** $-12 < -11 < -10$이므로 $k = 6$이고 짝수입니다. 따라서 $\zeta(-11) > 0$입니다.
:::

:::check[직선 Re s = 0 위의 급수]
$s = i$일 때 항 $n^{-i}$의 절댓값은 늘 $1$입니다. 항들이 돌면서 서로 지워져 급수가 수렴할 수도 있지 않을까요?

**답.** 그럴 수 없습니다. 수렴하는 급수의 항은 $0$으로 수렴해야 하는데 절댓값이 $1$인 항은 $0$에 다가가지 않습니다. 부분합은 한 걸음마다 길이 $1$만큼 움직이므로 한 점에 머무르지 못합니다.
:::
