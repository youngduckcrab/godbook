---
title: 급감소함수
title_en: Rapidly Decreasing Functions
aliases: [슈바르츠 함수, 슈바르츠 공간의 함수, 급격히 감소하는 함수, Schwartz function, rapidly decreasing function, Schwartz class]
kind: definition
field: harmonic-analysis
msc: ["42A38", "46F05"]
level: undergrad
summary: "몇 번이든 미분할 수 있고, 함수와 모든 도함수에 x 의 어떤 거듭제곱을 곱해도 유계인 함수 ℝ → ℂ 를 급감소함수(슈바르츠 함수)라 한다. 도함수를 취하거나 x 를 곱하거나 서로 더하고 곱해도 다시 급감소함수이고, 가우스 함수 exp(−πtx²) 이 기본 예이다."
requires: [complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-exponential-function, power-of-a-real-number, decay-of-fourier-coefficients, continuity-of-complex-operations, function-of-moderate-decrease, derivative-of-complex-valued-function, complex-triangle-inequality, addition-law-of-complex-exponential, derivative-of-power, limits-of-exponential-logarithm-and-powers]
proof: full
sources:
  - ref: limani-uncertainty-principle
    loc: "4.1절 The Fourier transform on the real line (pp.75–76)"
    checked: original
    note: "출처는 0 이상인 모든 정수 M, N 에서 (1 + |x|)^M |f^{(N)}(x)| 가 유계인 매끄러운 함수의 모임을 'the Schwartz class' 라 부른다. 이 항목의 정의는 (1 + |x|)^M 대신 거듭제곱 |x|^n 을 쓴다. n 을 0 과 M 으로 두어 더하면 출처의 조건이 나오므로 같은 모임이다. 출처는 미분과 곱에 닫혀 있다는 것을 증명 없이 적는다(p.76). (1)과 (3)의 (ii)가 그 증명이다."
  - ref: mathlib4-fourier-gamma
    loc: "Mathlib/Analysis/Distribution/SchwartzSpace/Basic.lean, 구조 SchwartzMap (72–80), 정의 smulLeftCLM (742–747)"
    checked: original
    note: "출처는 매끄럽고, 모든 k, n 에서 ‖x‖^k 와 n계 도함수의 노름의 곱이 유계인 사상으로 정의한다. ℝ 에서 ℂ 로 가는 경우가 이 항목의 정의이다. 출처의 같은 파일은 도함수가 다항식 정도로 커지는 함수(HasTemperateGrowth)를 급감소함수에 곱하는 연산 smulLeftCLM 을 정의하고, (3)의 (i)의 가정이 그 조건과 같은 꼴이다."
  - ref: gelbart-miller-riemann-zeta
    loc: "2절 Riemann's Integral Representation (1859), 식 (2.2) 와 그 뒤의 문단 (p.5); 2.1절 Mellin Transforms of Theta Functions, 첫 문단 (p.6)"
    checked: original
    note: "출처는 푸아송 합 공식을 쓸 수 있는 함수의 예로 Schwartz functions 를 들고, 함수와 모든 도함수의 감소로 짧게 설명한다. 가우스 함수가 여기에 든다는 것도 증명 없이 적는다. (4)가 그 증명이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 복소 지수함수 $\exp$는 [[complex-exponential-function]]의 것이고, 실수의 거듭제곱 $x^n$($x^0 = 1$)은 [[power-of-a-real-number]]의 것이다. 함수 $\mathbb{R} \to \mathbb{C}$가 $k$번 연속미분가능하다는 것과 $k$계 도함수 $f^{(k)}$는 [[decay-of-fourier-coefficients|계수의 감소와 매끄러움]]의 머리에서 정한 것이고, $f^{(0)} = f$이다. $f + g$, $wf$, $fg$, $\overline{f}$는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 머리말의 것이며, 알맞게 감소한다는 것은 [[function-of-moderate-decrease|알맞게 감소하는 함수]]의 것이다.

**급감소함수.** 함수 $f : \mathbb{R} \to \mathbb{C}$가 **급감소함수**(rapidly decreasing function) 또는 **슈바르츠 함수**(Schwartz function)라는 것은 정확히 다음 두 조건이 성립할 때이다.

- (a) 모든 자연수 $k$에서 $f$는 $k$번 연속미분가능하다.
- (b) $0$ 이상인 모든 정수 $n$, $k$에 대하여 실수 $B$가 있어 모든 실수 $x$에서 $|x^n f^{(k)}(x)| \le B$이다.

$f$가 급감소함수라는 것을 $f$가 급감소한다고도 한다. 실함수 $g : \mathbb{R} \to \mathbb{R}$는 $\iota \circ g$가 급감소함수일 때 급감소함수라 한다.

다음이 성립한다. 아래에서 $f$, $g$는 급감소함수이고, $w$는 복소수, $m$, $l$, $a$는 실수이며 $m \ne 0$이다.

1. (도함수와 거듭제곱)
   - (i) $0$ 이상인 모든 정수 $k$에서 $f^{(k)}$는 급감소함수이고, $0$ 이상인 모든 정수 $j$에서 $(f^{(k)})^{(j)} = f^{(k + j)}$이다.
   - (ii) $0$ 이상인 모든 정수 $n$, $k$에서, $x$에서의 값이 $x^n f^{(k)}(x)$인 함수는 알맞게 감소한다. 특히 급감소함수는 알맞게 감소한다.
2. (합, 상수배, 켤레, 일차 치환) $f + g$, $wf$, $\overline{f}$와, $x$에서의 값이 $f(mx + l)$인 함수는 급감소함수이다. $0$ 이상인 모든 정수 $k$에서 이들의 $k$계 도함수의 $x$에서의 값은 각각 $f^{(k)}(x) + g^{(k)}(x)$, $w f^{(k)}(x)$, $\overline{f^{(k)}(x)}$, $m^k f^{(k)}(mx + l)$이다.
3. (곱)
   - (i) (판정) $h : \mathbb{R} \to \mathbb{C}$가 모든 자연수 $k$에서 $k$번 연속미분가능하고, $0$ 이상인 정수 $k$마다 실수 $C$와 $0$ 이상인 정수 $N$이 있어 모든 실수 $x$에서 $|h^{(k)}(x)| \le C(1 + x^2)^N$이면, $hf$는 급감소함수이다.
   - (ii) 다음 함수는 급감소함수이다: $gf$; $0$ 이상인 정수 $n$에 대하여 $x$에서의 값이 $x^n f(x)$인 함수; $x$에서의 값이 $\exp(2\pi i a x) f(x)$인 함수.
4. (가우스 함수) $t$가 양의 실수이면 $x$에서의 값이 $\exp(-\pi t x^2)$인 함수는 급감소함수이다.
:::

:::english
Complex numbers, $i$, the operations of the field $\mathbb{C}$, the convention for writing real numbers in place of complex ones, conjugates, moduli and the complex exponential function $\exp$ are those of their entries, and the power $x^n$ of a real number ($x^0 = 1$) is that of its entry. That a function $\mathbb{R} \to \mathbb{C}$ is $k$ times continuously differentiable, and its $k$-th derivative $f^{(k)}$, are as defined at the head of the entry on decay of Fourier coefficients and smoothness, with $f^{(0)} = f$. The functions $f + g$, $wf$, $fg$, $\overline{f}$ are those of the preamble of the entry on continuity of complex operations, and moderate decrease is that of the entry on functions of moderate decrease.

**Rapidly decreasing functions.** A function $f : \mathbb{R} \to \mathbb{C}$ is called a **rapidly decreasing function** or a **Schwartz function** exactly when the following two conditions hold.

- (a) For every natural number $k$, $f$ is $k$ times continuously differentiable.
- (b) For all integers $n, k \ge 0$ there is a real number $B$ with $|x^n f^{(k)}(x)| \le B$ for every real $x$.

We also say that $f$ decreases rapidly. A real-valued function $g : \mathbb{R} \to \mathbb{R}$ is called rapidly decreasing when $\iota \circ g$ is.

The following hold. Here $f$, $g$ are rapidly decreasing functions, $w$ is a complex number, and $m$, $l$, $a$ are real numbers with $m \ne 0$.

1. (Derivatives and powers)
   - (i) For every integer $k \ge 0$, $f^{(k)}$ is rapidly decreasing, and $(f^{(k)})^{(j)} = f^{(k + j)}$ for every integer $j \ge 0$.
   - (ii) For all integers $n, k \ge 0$, the function with value $x^n f^{(k)}(x)$ at $x$ is of moderate decrease. In particular a rapidly decreasing function is of moderate decrease.
2. (Sums, scalar multiples, conjugates, affine substitution) $f + g$, $wf$, $\overline{f}$ and the function with value $f(mx + l)$ at $x$ are rapidly decreasing. For every integer $k \ge 0$ the values at $x$ of their $k$-th derivatives are $f^{(k)}(x) + g^{(k)}(x)$, $w f^{(k)}(x)$, $\overline{f^{(k)}(x)}$ and $m^k f^{(k)}(mx + l)$ respectively.
3. (Products)
   - (i) (Criterion) If $h : \mathbb{R} \to \mathbb{C}$ is $k$ times continuously differentiable for every natural number $k$, and for each integer $k \ge 0$ there are a real number $C$ and an integer $N \ge 0$ with $|h^{(k)}(x)| \le C(1 + x^2)^N$ for every real $x$, then $hf$ is rapidly decreasing.
   - (ii) The following functions are rapidly decreasing: $gf$; for an integer $n \ge 0$, the function with value $x^n f(x)$ at $x$; the function with value $\exp(2\pi i a x) f(x)$ at $x$.
4. (Gaussian functions) If $t$ is a positive real number, the function with value $\exp(-\pi t x^2)$ at $x$ is rapidly decreasing.
:::

## 직관

푸리에 변환을 다루다 보면 두 연산이 번갈아 나옵니다. 하나는 미분하는 것이고, 다른 하나는 $x$를 곱하는 것입니다. 알맞게 감소하는 함수는 어느 쪽에도 닫혀 있지 않습니다. 미분이 되지 않을 수도 있고, $x$를 곱하면 적분이 발산할 수도 있습니다. 급감소함수는 두 연산을 몇 번이든 마음 놓고 할 수 있도록 고른 함수입니다. 조건 (b)가 모든 $n$과 모든 $k$를 한꺼번에 요구하는 것은 그 때문입니다.

(b)는 유계라는 말로만 적혀 있지만 실은 더 강한 것을 말합니다. $x^n f^{(k)}(x)$가 유계일 뿐 아니라 $x^{n+2} f^{(k)}(x)$도 유계이므로, $x^n f^{(k)}(x)$는 $1/(1 + x^2)$의 상수배로 눌립니다. (1)의 (ii)가 이것이고, 그래서 급감소함수에 다항식을 곱하고 미분한 것은 모두 이상적분이 절대수렴합니다.

가우스 함수 $\exp(-\pi t x^2)$은 미분할 때마다 앞에 다항식이 하나 붙지만, 지수함수가 어떤 거듭제곱보다도 빨리 작아지므로 여전히 유계입니다. 이 함수가 이 강의에서 가장 많이 쓰이는 급감소함수입니다.

## 증명

:::idea
(1)과 (2)는 정의와 미분 법칙에서 바로 나온다. (3)의 (i)은 고계 도함수의 곱 공식을 쓰지 않고, $(hf)' = h'f + hf'$의 오른쪽 두 곱이 다시 같은 꼴이라는 것을 이용해 미분 횟수에 대한 귀납으로 보인다. (4)도 $x^n \exp(-\pi t x^2)$의 도함수가 같은 꼴의 합이라는 것으로 귀납한다.
:::

:::hint
(3)의 (i)과 (4)에서는 한 함수에 대한 주장이 아니라 그 꼴의 모든 함수에 대한 주장을 귀납의 명제로 삼습니다. 한 번 미분하면 함수가 바뀌기 때문입니다.
:::

:::proof
[[decay-of-fourier-coefficients|계수의 감소와 매끄러움]]의 (1)의 (i)–(iii)을 아래에서 "도함수의 규칙"이라 부른다. 곧 $f$가 $1$번 연속미분가능한 것은 연속미분가능한 것과 같고, 자연수 $k$에 대하여 $f$가 $k + 1$번 연속미분가능한 것은 정확히 $f$가 연속미분가능하고 $f'$이 $k$번 연속미분가능할 때이며, 이때 $0 \le j \le k$에서 $(f')^{(j)} = f^{(j+1)}$이고 $(f^{(j)})' = f^{(j+1)}$이다.

**(1).** (i) $k$에 대한 귀납으로 보인다. $k = 0$이면 $f^{(0)} = f$이므로 분명하다. $k$에서 참이라 하고 $F = f^{(k)}$로 두자. 도함수의 규칙에 의해 $F' = f^{(k+1)}$은 모든 자연수 $j$에서 $j$번 연속미분가능하고
$$
\begin{aligned}
(f^{(k+1)})^{(j)} &= (F')^{(j)} = F^{(j+1)} \\
&= f^{(k + j + 1)}
\end{aligned}
$$
이다. 따라서 $f^{(k+1)}$에 대한 (b)는 $f$에 대한 (b)의 일부이다.

(ii) $u(x) = x^n f^{(k)}(x)$로 두자. $u$는 연속이고, (b)에 의해 실수 $B_0$, $B_2$가 있어 모든 $x$에서 $|u(x)| \le B_0$이고 $x^2|u(x)| = |x^{n+2} f^{(k)}(x)| \le B_2$이다. [[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (5)에 의해 $u$는 알맞게 감소한다. $n = k = 0$이면 $u = f$이다.

**(2).** 도함수의 식은 $k$에 대한 귀납으로 나온다. [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (4)와 (6)에 의해, 연속미분가능한 함수 $p$, $q$에 대하여 $p + q$, $wp$와 값이 $p(mx + l)$인 함수의 도함수의 값은 $p'(x) + q'(x)$, $wp'(x)$, $m p'(mx + l)$이다. $\overline{p}$는 실수부가 $\operatorname{Re} p$, 허수부가 $-\operatorname{Im} p$이므로 도함수는 $\overline{p'}$이다. $p = f^{(k)}$, $q = g^{(k)}$로 두면 $k$계 도함수의 식에서 $k + 1$계 도함수의 식이 나오고, 도함수들은 연속이다.

(b)를 본다. 합, 상수배, 켤레는 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)와 [[modulus-of-complex-number]]의 (2), (3)에서 나온다. $f(mx + l)$에서는 $y = mx + l$로 두면 $x = (y - l)/m$이고, $|y| + |l|$은 $2|y|$와 $2|l|$ 가운데 큰 것 이하이므로
$$
\begin{aligned}
|x|^n &\le \frac{(|y| + |l|)^n}{|m|^n} \\
&\le \frac{2^n(|y|^n + |l|^n)}{|m|^n}
\end{aligned}
$$
이다. $|y^n f^{(k)}(y)|$와 $|f^{(k)}(y)|$가 유계이므로 $|x^n m^k f^{(k)}(mx + l)|$도 유계이다.

**(3).** (i) 가정을 만족하는 $h$를 완만한 함수라 부르자(이 증명에서만 쓰는 이름이다). 도함수의 규칙에 의해 $h$가 완만하면 $h'$도 완만하다. $0$ 이상인 정수 $k$에 대하여 다음 명제를 $R_k$라 하자.

> 모든 완만한 함수 $h$와 모든 급감소함수 $f$에 대하여, $k \ge 1$이면 $hf$는 $k$번 연속미분가능하고, $0$ 이상인 모든 정수 $n$에서 $|x^n (hf)^{(k)}(x)|$는 $x$의 함수로서 유계이다.

$R_0$: $|h(x)| \le C(1 + x^2)^N$이라 하자. $x = 0$을 넣으면 $C \ge 0$이다. $1 + x^2$은 $2$와 $2x^2$ 가운데 큰 것 이하이므로 $(1 + x^2)^N \le 2^N(1 + x^{2N})$이고
$$
\begin{aligned}
&|x^n h(x) f(x)| \\
&\quad \le 2^N C\bigl(|x^n f(x)| + |x^{n + 2N} f(x)|\bigr)
\end{aligned}
$$
이다. 오른쪽은 (b)에 의해 유계이다.

$R_k$를 가정하고 $R_{k+1}$을 보인다. $h$와 $f$는 연속미분가능하므로 [[derivative-of-complex-valued-function]]의 (5)에 의해 $hf$는 연속미분가능하고 $(hf)' = h'f + hf'$이다. $h'$은 완만하고 $f'$은 (1)의 (i)에 의해 급감소하므로 $h'f$와 $hf'$에 $R_k$를 쓸 수 있다. $k = 0$이면 도함수의 규칙에 의해 $hf$는 $1$번 연속미분가능하다. $k \ge 1$이면 $h'f$와 $hf'$이 $k$번 연속미분가능하므로 그 합 $(hf)'$도 그렇고, 따라서 $hf$는 $k + 1$번 연속미분가능하다. 두 경우 모두
$$
\begin{aligned}
(hf)^{(k+1)} &= \bigl((hf)'\bigr)^{(k)} \\
&= (h'f)^{(k)} + (hf')^{(k)}
\end{aligned}
$$
이고, 오른쪽의 두 항에 $x^n$을 곱한 것이 유계이므로 왼쪽도 그렇다. 귀납이 끝났고, 모든 $k$에서의 $R_k$가 (i)이다.

(ii) $h = g$이면 (b)에서 $n = 0$으로 둔 것이 $N = 0$인 가정이다. $h(x) = x$이면 $|h(x)| \le 1 + x^2$이고, $h'$은 값이 $1$인 상수함수, 그 뒤의 도함수는 모두 $0$이므로 가정이 성립한다. 따라서 $xf(x)$는 급감소하고, 이것을 $n$번 되풀이하면(귀납) $x^n f(x)$가 급감소한다. $n = 0$이면 $f$ 자신이다. $h(x) = \exp(2\pi i a x)$이면 [[derivative-of-complex-valued-function]]의 (8)에 의해 $h' = 2\pi i a\,h$이므로 $h^{(k)} = (2\pi i a)^k h$이고, [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (5)에 의해 $|h^{(k)}(x)| = |2\pi a|^k$이다. $N = 0$으로 가정이 성립한다.

**(4).** $G(x) = \exp(-\pi t x^2)$으로 두고, $0$ 이상인 정수 $n$에 대하여 $G_n(x) = x^n G(x)$로 두자. 값이 $\exp(-\pi t s)$인 함수에 $s = x^2$을 합성한 것이므로 [[derivative-of-complex-valued-function]]의 (6), (8)과 [[derivative-of-power|거듭제곱 함수의 미분]]의 (1)에 의해 $G$는 연속미분가능하고 $G'(x) = -2\pi t\,x\,G(x)$이다. 곱의 법칙에 의해 $G_n$은 연속미분가능하고
$$
\begin{gathered}
G_0' = -2\pi t\,G_1, \\
G_n' = n\,G_{n-1} - 2\pi t\,G_{n+1} \quad (n \ge 1)
\end{gathered}
$$
이다. $0$ 이상인 정수 $k$에 대하여 "$0$ 이상인 모든 정수 $n$에 대하여, $k \ge 1$이면 $G_n$은 $k$번 연속미분가능하고, $0$ 이상인 모든 정수 $j$에서 $|x^j G_n^{(k)}(x)|$는 유계이다"라는 명제를 $Q_k$라 하자.

$Q_0$: $|x^j G_n(x)| = |x|^q \exp(-\pi t x^2)$, $q = j + n$이 유계임을 보이면 된다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)에 의해 $1$ 이상인 실수 $M$이 있어 $y \ge M$이면 $y^q \exp(-\pi t y) \le 1$이다. $x^2 \ge M$이면 $|x| \ge 1$이므로 $|x|^q \le (x^2)^q$이고, $y = x^2$으로 두어 $|x|^q\exp(-\pi t x^2) \le 1$을 얻는다. $x^2 < M$이면 $|x| \le M$이므로 $|x|^q\exp(-\pi t x^2) \le M^q$이다.

$Q_k$를 가정하면, 위의 식에서 $G_n'$은 $G_0, G_1, \dots$ 가운데 하나나 둘의 상수배의 합이다. $k = 0$이면 $G_n$은 $1$번 연속미분가능하고, $k \ge 1$이면 $G_n'$이 $k$번 연속미분가능하므로 $G_n$은 $k + 1$번 연속미분가능하다. $G_n^{(k+1)} = (G_n')^{(k)}$는 $G_{n-1}^{(k)}$, $G_{n+1}^{(k)}$의 상수배의 합이므로($n = 0$이면 $G_1^{(k)}$의 상수배) $x^j$를 곱해도 유계이다. 이것이 $Q_{k+1}$이다. 모든 $k$에서의 $Q_k$를 $n = 0$에 쓰면 $G$가 급감소함수라는 것이 된다.
:::

## 예시와 반례

:::example[다항식과 가우스 함수의 곱]
$f(x) = (3x^2 - x + i)\exp(-\pi x^2)$은 급감소함수입니다. (4)에 의해 $\exp(-\pi x^2)$이 급감소하고, (3)의 (ii)에 의해 $x\exp(-\pi x^2)$과 $x^2\exp(-\pi x^2)$도 급감소하며, (2)에 의해 상수배와 합이 급감소하기 때문입니다. 같은 까닭으로 중심을 $l$로 옮긴 $\exp(-\pi(x - l)^2)$과, 진동을 붙인 $\exp(2\pi i a x)\exp(-\pi x^2)$도 급감소합니다.
:::

:::counterexample[매끄럽지만 천천히 감소하는 함수: 1/(1 + x²)]
$f(x) = 1/(1 + x^2)$은 알맞게 감소하지만 급감소하지 않습니다. $x \ge 1$이면
$$
x^3 f(x) = \frac{x^3}{1 + x^2} \ge \frac{x}{2}
$$
이므로 $n = 3$, $k = 0$에서 (b)가 깨집니다. (1)의 (ii)의 역은 성립하지 않습니다.
:::

:::counterexample[0 에서 미분가능하지 않은 함수: exp(−|x|)]
$f(x) = \exp(-|x|)$은 모든 $n$에서 $x^n f(x)$가 유계이지만 $0$에서 미분가능하지 않으므로 급감소함수가 아닙니다. $x > 0$에서 $(f(x) - f(0))/x$는 $x$가 $0$에 가까워지면 $-1$에, $x < 0$에서는 $1$에 가까워집니다. 멀리서 빨리 작아지는 것과 매끄러운 것은 따로 확인해야 하는 두 조건입니다.
:::

:::counterexample[곱하는 함수의 도함수가 너무 크면 곱이 급감소하지 않는 예]
$f(x) = \exp(-\pi x^2)$에 $h(x) = \exp(\pi x^2)$을 곱하면 값이 $1$인 상수함수가 되어 급감소하지 않습니다. $h$는 모든 자연수 $k$에서 $k$번 연속미분가능하지만, 어떤 $C$와 $N$으로도 $h(x) \le C(1 + x^2)^N$이 모든 $x$에서 성립하지 않으므로 (3)의 (i)의 가정을 만족하지 않습니다.
:::

## 확인 질문

:::check[영함수는 급감소함수인가?]
그렇습니다. 모든 도함수가 영함수이고 (b)는 $B = 0$으로 성립합니다. (2)에서 $w = 0$으로 둔 경우이기도 합니다.
:::

:::check[f 가 급감소함수이면 |f| 도 급감소함수인가?]
그렇지 않을 수 있습니다. $f(x) = x\exp(-\pi x^2)$은 급감소하지만 $|f(x)| = |x|\exp(-\pi x^2)$은 $0$에서 미분가능하지 않습니다. $x^n|f(x)|$는 여전히 유계이므로 깨지는 것은 (a)입니다. $|f|$가 알맞게 감소한다는 것은 [[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (2)의 (i)에서 나옵니다.
:::
