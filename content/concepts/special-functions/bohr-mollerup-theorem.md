---
title: 보어–몰레루프 정리
title_en: The Bohr–Mollerup Theorem
aliases: [감마함수의 로그 볼록성, 감마함수의 특징짓기, "Bohr-Mollerup theorem", "log-convexity of the gamma function"]
kind: theorem
field: special-functions
msc: ["33B15", "26A51"]
level: undergrad
summary: "양의 실수에서 감마함수의 로그가 순볼록임을 보이고, 1 에서의 값이 1 이고 f(x + 1) = x f(x) 를 만족하며 로그가 볼록한 양의 함수는 감마함수뿐임을 증명한다. 증명에서 감마함수의 값을 계승과 거듭제곱으로 누르는 어림을 얻고, 볼록을 빼면 정리가 틀린다는 것을 예로 보인다."
requires: [gamma-function, gamma-functional-equation, natural-logarithm, real-power, exponential-function, convex-function, convexity-by-derivatives, slope-inequalities-for-convex-functions, factorial-from-zero, rising-factorial, digamma-function, digamma-integral-and-special-values, basic-limits, limits-preserve-inequalities, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, gamma-duplication-formula, gamma-of-one-half]
proof: full
sources:
  - ref: mathlib4-special-functions
    loc: "Real.convexOn_log_Gamma, Mathlib/Analysis/SpecialFunctions/Gamma/BohrMollerup.lean:110; f_add_nat_le, BohrMollerup.lean:167; f_add_nat_ge, BohrMollerup.lean:177; tendsto_logGammaSeq, BohrMollerup.lean:240; eq_Gamma_of_log_convex, BohrMollerup.lean:306; doublingGamma, BohrMollerup.lean:385"
    checked: original
    note: "차례로 (1)의 볼록, (2)의 증명에서 얻는 위와 아래의 어림, 그 극한, (2), 예시 '보어–몰레루프 정리로 다시 얻는 배가 공식'의 함수에 대응한다. 볼록으로 n + x 에서의 값을 누르고 점화식으로 x 까지 내려오는 길은 출처의 것이다. 출처는 아래 어림을 기울기의 비교로, 위 어림을 볼록의 정의로 얻고, 이 항목은 둘 다 기울기로 얻는다. 출처는 볼록을 횔더 부등식으로 얻고, 이 항목은 디감마 함수가 순증가한다는 것으로 순볼록을 얻는다. 출처는 어림한 식의 극한이 감마함수의 로그라는 것을 보이고, 이 항목은 같은 어림을 감마함수에도 써서 두 함수의 비를 누른다."
  - ref: petronilho-orthogonal-polynomials
    loc: "9장 1절 The gamma and beta functions, 정의 9.1, 식 (9.1)–(9.3), p.115; 9장 연습문제 3, p.138"
    checked: original
    note: "(2)의 조건 (가), (나)에 해당하는 감마함수의 성질과, (3)의 어림의 바탕인 극한식의 출처이다. 예시 '보어–몰레루프 정리로 다시 얻는 배가 공식'의 공식은 연습문제 3 이 증명하라는 것이고, 출처의 도움말은 올림 계승의 등식과 (9.4)를 쓰는 다른 길이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 경계에서 거짓이던 설명 문장 둘, 표시말이 제목과 다른 링크 다섯, 빠진 근거와 연습문제와의 겹침 메모를 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
양의 실수에서의 $\Gamma$는 [[gamma-function|감마함수]], $\mathbb{R}_{>0} = (0, \infty)$과 $\ln$은 [[natural-logarithm|자연로그]], 양수의 실수 거듭제곱은 [[real-power]], 볼록과 순볼록은 [[convex-function|볼록함수]], 계승은 [[factorial-from-zero|0부터의 계승]], $x^{\overline{n}}$은 [[rising-factorial|올림 계승]], 사인은 [[cosine-and-sine|코사인과 사인]], $\pi$는 [[definition-of-pi|원주율]]의 것이다. 모든 값이 양수인 함수 $f : \mathbb{R}_{>0} \to \mathbb{R}$에 대하여 $\ln \circ f$는 $x$에서의 값이 $\ln(f(x))$인 함수 $\mathbb{R}_{>0} \to \mathbb{R}$이다. 다음이 성립한다.

1. (**로그의 볼록**) $\ln \circ \Gamma$는 순볼록이다.
2. (**보어–몰레루프 정리**) 모든 값이 양수인 함수 $f : \mathbb{R}_{>0} \to \mathbb{R}$가 다음 세 조건을 만족하면, 모든 양의 실수 $x$에서 $f(x) = \Gamma(x)$이다.
   - (가) $f(1) = 1$이다.
   - (나) 모든 양의 실수 $x$에서 $f(x + 1) = x\,f(x)$이다.
   - (다) $\ln \circ f$는 볼록이다.

   또 $\Gamma$는 이 세 조건을 만족한다.
3. (유한 단계의 어림) $0 < x \le 1$이고 $n$이 $2$ 이상인 자연수이면
   $$
   \begin{aligned}
   \frac{(n - 1)^x\,(n - 1)!}{x^{\overline{n}}} &\le \Gamma(x) \\
   &\le \frac{n^x\,(n - 1)!}{x^{\overline{n}}}
   \end{aligned}
   $$
   이다.
4. (볼록 조건은 뺄 수 없다) $F(x) = \Gamma(x)\exp(\sin(2\pi x))$로 정한 함수 $F : \mathbb{R}_{>0} \to \mathbb{R}$는 모든 값이 양수이고 (가)와 (나)를 만족하지만 $F\bigl(\frac{1}{4}\bigr) \ne \Gamma\bigl(\frac{1}{4}\bigr)$이다. 따라서 $\ln \circ F$는 볼록이 아니다.
:::

:::english
$\Gamma$ on the positive real numbers is that of the entry on the gamma function, $\mathbb{R}_{>0} = (0, \infty)$ and $\ln$ those of the entry on the natural logarithm, real powers of positive numbers those of the entry on real powers, convexity and strict convexity those of the entry on convex functions, factorials those of the entry on factorials from zero, $x^{\overline{n}}$ that of the entry on rising factorials, sine that of the entry on cosine and sine, and $\pi$ that of the entry on the number pi. For a function $f : \mathbb{R}_{>0} \to \mathbb{R}$ all of whose values are positive, $\ln \circ f$ is the function $\mathbb{R}_{>0} \to \mathbb{R}$ with value $\ln(f(x))$ at $x$. The following hold.

1. (Convexity of the logarithm) $\ln \circ \Gamma$ is strictly convex.
2. (Bohr–Mollerup theorem) If a function $f : \mathbb{R}_{>0} \to \mathbb{R}$ all of whose values are positive satisfies the following three conditions, then $f(x) = \Gamma(x)$ for every positive real number $x$.
   - (a) $f(1) = 1$.
   - (b) $f(x + 1) = x\,f(x)$ for every positive real number $x$.
   - (c) $\ln \circ f$ is convex.

   Moreover $\Gamma$ satisfies these three conditions.
3. (Bounds at a finite stage) If $0 < x \le 1$ and $n$ is a natural number at least $2$, then
   $$
   \begin{aligned}
   \frac{(n - 1)^x\,(n - 1)!}{x^{\overline{n}}} &\le \Gamma(x) \\
   &\le \frac{n^x\,(n - 1)!}{x^{\overline{n}}} .
   \end{aligned}
   $$
4. (The convexity condition cannot be dropped) The function $F : \mathbb{R}_{>0} \to \mathbb{R}$ defined by $F(x) = \Gamma(x)\exp(\sin(2\pi x))$ has only positive values and satisfies (a) and (b), but $F\bigl(\frac{1}{4}\bigr) \ne \Gamma\bigl(\frac{1}{4}\bigr)$. Hence $\ln \circ F$ is not convex.
:::

## 직관

계승을 자연수가 아닌 곳까지 잇는 방법은 얼마든지 있습니다. $f(x + 1) = x\,f(x)$를 지키더라도 $0$과 $1$ 사이의 값을 마음대로 정한 뒤 이 식으로 옮겨 가면 되기 때문입니다. (4)의 $F$는 감마함수에 주기가 $1$인 물결을 곱한 것입니다.

그 가운데 감마함수를 골라내는 조건이 로그의 볼록입니다. 자연수에서 $\ln f$의 값은 이미 정해져 있고, $n$ 가까이에서 이웃한 점을 잇는 기울기는 $\ln(n - 1)$과 $\ln n$입니다. 볼록이면 $n$과 $n + x$ 사이의 기울기가 이 둘 사이에 끼이는데, $n$이 크면 둘의 차가 거의 없습니다. 먼 곳에서 값이 거의 하나로 정해지고, 점화식이 그것을 $x$까지 끌고 내려옵니다. 물결은 아무리 멀리 가도 줄지 않으므로 이 좁은 틈을 지나지 못합니다.

## 증명

:::idea
볼록함수의 기울기 부등식을 $n - 1$, $n$, $n + x$, $n + 1$에 써서 $f(n + x)$를 누르고, 점화식으로 $f(x)$의 어림을 얻는다. $\Gamma$도 같은 어림을 만족하므로 $f(x)/\Gamma(x)$가 $1$에 얼마든지 가까운 두 수 사이에 든다.
:::

:::hint
$g = \ln \circ f$라 하면 $g(n + 1) - g(n)$은 얼마인가? $g(n) - g(n - 1)$은?
:::

:::hint
$\bigl(\frac{n - 1}{n}\bigr)^x$은 $0 < x \le 1$일 때 $\frac{n - 1}{n}$ 이상이다.
:::

:::proof
**1단계: (1).** [[digamma-function|디감마 함수]]의 (1)에 의해 $\ln \circ \Gamma$는 미분가능하고 도함수의 값은 $\digamma(x)$이다. [[digamma-integral-and-special-values|디감마 함수의 적분 표시와 특수값]]의 (4)에 의해 이 도함수는 순증가하므로 [[convexity-by-derivatives|도함수로 보는 볼록]]의 (3)에 의해 $\ln \circ \Gamma$는 순볼록이다.

따라서 $\Gamma$는 (다)를 만족한다. [[gamma-function|감마함수]]의 (3)과 (4)에 의해 $\Gamma$의 값은 양수이고 $\Gamma(1) = 1$이며, [[gamma-functional-equation|감마함수의 점화식과 계승]]의 (1)에 의해 (나)도 만족한다.

**2단계: 세 조건을 만족하는 함수의 어림.** $f$가 모든 값이 양수이고 (가), (나), (다)를 만족한다고 하자. (가)와 (나)에서 귀납법에 의해 모든 자연수 $n$에서 $f(n) = (n - 1)!$이고, $x > 0$이면 모든 자연수 $n$에서 $f(x + n) = x^{\overline{n}}\,f(x)$이다. 뒤의 식은 [[rising-factorial|올림 계승]]의 (1)을 쓴 것이다. $x > 0$이면 $x^{\overline{n}} > 0$이다.

$0 < x \le 1$이고 $n \ge 2$라 하자. $g = \ln \circ f$로 두면 (나)에 의해 $g(n) - g(n - 1) = \ln(n - 1)$이고 $g(n + 1) - g(n) = \ln n$이다. $n - 1 < n < n + x$에 [[slope-inequalities-for-convex-functions|볼록함수의 기울기 부등식과 연속]]의 (1)의 (라)를 쓰면
$$
\ln(n - 1) \le \frac{g(n + x) - g(n)}{x}
$$
이다. $x < 1$이면 $n < n + x < n + 1$에 같은 곳의 (나)를 써서
$$
\frac{g(n + x) - g(n)}{x} \le \ln n
$$
을 얻고, $x = 1$이면 이것은 등식이다. $x$를 곱하고 $\exp$를 쓰면
$$
\begin{aligned}
(n - 1)^x\,(n - 1)! &\le f(n + x) \\
&\le n^x\,(n - 1)!
\end{aligned}
$$
이고, 가운데에 $f(n + x) = x^{\overline{n}}\,f(x)$를 넣고 $x^{\overline{n}}$으로 나누면
$$
\begin{aligned}
\frac{(n - 1)^x\,(n - 1)!}{x^{\overline{n}}} &\le f(x) \\
&\le \frac{n^x\,(n - 1)!}{x^{\overline{n}}}
\end{aligned}
$$
이다.

**3단계: (3).** 1단계에 의해 $\Gamma$는 세 조건을 만족하므로 2단계의 끝의 어림을 $f = \Gamma$에 쓰면 된다.

**4단계: (2).** $0 < x \le 1$이고 $n \ge 2$라 하자. $f$와 $\Gamma$가 모두 2단계의 끝의 어림을 만족하므로
$$
\Bigl(\frac{n - 1}{n}\Bigr)^x \le \frac{f(x)}{\Gamma(x)} \le \Bigl(\frac{n}{n - 1}\Bigr)^x
$$
이다. $0 < \frac{n - 1}{n} < 1$이고 $x \le 1$이므로 [[real-power]]의 (6)의 (i)에 의해 왼쪽 끝은 $\frac{n - 1}{n} = 1 - \frac{1}{n}$ 이상이고, 오른쪽 끝은 $\frac{n}{n - 1} = 1 + \frac{1}{n - 1}$ 이하이다. 가운데는 $n$에 따르지 않고, $n$이 커질 때 두 끝의 수는 $1$로 수렴하므로([[basic-limits|기본적인 극한]]의 (2)) [[limits-preserve-inequalities|극한과 부등식]]에 의해 $f(x) = \Gamma(x)$이다.

$x > 1$이면 $x \le m + 1$인 가장 작은 자연수 $m$을 잡는다. $m < x$이므로 $0 < x - m \le 1$이다. $y = x - m$으로 두면 앞의 경우에 의해 $f(y) = \Gamma(y)$이고
$$
\begin{aligned}
f(x) &= y^{\overline{m}}\,f(y) \\
&= y^{\overline{m}}\,\Gamma(y) = \Gamma(x)
\end{aligned}
$$
이다.

**5단계: (4).** $\exp$의 값은 양수이므로 $F$의 값은 양수이다. $\sin(2\pi) = 0$이므로 $F(1) = \Gamma(1) = 1$이고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 $\sin(2\pi(x + 1)) = \sin(2\pi x)$이므로 $F(x + 1) = x\,F(x)$이다. $\sin\frac{\pi}{2} = 1$이므로 $F\bigl(\frac{1}{4}\bigr) = \exp(1)\,\Gamma\bigl(\frac{1}{4}\bigr)$이고, $\exp(1) > 1$이므로 이 값은 $\Gamma\bigl(\frac{1}{4}\bigr)$과 다르다. $\ln \circ F$가 볼록이면 (2)에 의해 $F = \Gamma$여야 하므로 $\ln \circ F$는 볼록이 아니다.
:::

## 예시와 반례

:::example[보어–몰레루프 정리로 다시 얻는 배가 공식]
$x > 0$에서
$$
f(x) = \frac{2^{x-1}}{\sqrt{\pi}}\,\Gamma\Bigl(\frac{x}{2}\Bigr)\,\Gamma\Bigl(\frac{x + 1}{2}\Bigr)
$$
로 둡시다. $\Gamma\bigl(\frac{1}{2}\bigr) = \sqrt{\pi}$이므로 $f(1) = 1$입니다. $x$를 $x + 1$로 바꾸면 두 감마값은 $\Gamma\bigl(\frac{x + 1}{2}\bigr)$과 $\Gamma\bigl(\frac{x}{2} + 1\bigr) = \frac{x}{2}\,\Gamma\bigl(\frac{x}{2}\bigr)$이 되고 앞의 인수는 두 배가 되므로 $f(x + 1) = x\,f(x)$입니다. 또
$$
\begin{aligned}
\ln(f(x)) &= (x - 1)\ln 2 - \ln\sqrt{\pi} \\
&\qquad + \ln\Bigl(\Gamma\Bigl(\frac{x}{2}\Bigr)\Bigr) \\
&\qquad + \ln\Bigl(\Gamma\Bigl(\frac{x + 1}{2}\Bigr)\Bigr)
\end{aligned}
$$
은 일차함수와, 볼록함수에 일차함수를 넣은 것 둘의 합이므로 [[convex-function|볼록함수]]의 (2)와 (5)에 의해 볼록입니다. 따라서 $f = \Gamma$이고, 이것이 양의 실수에서의 [[gamma-duplication-formula|감마함수의 배가 공식]]입니다. 세 조건만 확인하면 되므로 적분을 계산할 일이 없습니다.
:::

:::example[$x = \frac{1}{2}$, $n = 2$인 (3)]
$\bigl(\frac{1}{2}\bigr)^{\overline{2}} = \frac{1}{2} \cdot \frac{3}{2} = \frac{3}{4}$이므로 (3)은
$$
\frac{4}{3} \le \Gamma\Bigl(\frac{1}{2}\Bigr) \le \frac{4\sqrt{2}}{3}
$$
입니다. $\Gamma\bigl(\frac{1}{2}\bigr) = \sqrt{\pi}$는 약 $1.772$이고 오른쪽 끝은 약 $1.886$입니다. 두 끝의 비는 $\bigl(\frac{n}{n - 1}\bigr)^x$이므로 $n$을 키우면 틈이 줄어듭니다.
:::

:::counterexample[조건 (가)를 뺀 경우]
$c$가 $1$이 아닌 양수이고 $f(x) = c\,\Gamma(x)$이면 $f$는 (나)를 만족하고, $\ln \circ f = \ln c + \ln \circ \Gamma$이므로 (다)도 만족합니다. 그러나 $f(1) = c \ne 1$이고 $f \ne \Gamma$입니다. (가)는 이 상수배 하나를 정하는 조건입니다.
:::

## 확인 질문

:::check[(나)와 (다)만 만족하는 함수]
모든 값이 양수인 함수 $f : \mathbb{R}_{>0} \to \mathbb{R}$가 (나)와 (다)를 만족하면 어떤 함수입니까?

**답.** $c = f(1) > 0$으로 두고 $h(x) = f(x)/c$라 하면 $h(1) = 1$이고 $h$도 (나)를 만족합니다. $\ln \circ h$는 $\ln \circ f$에서 상수를 뺀 것이므로 볼록입니다. (2)에 의해 $h = \Gamma$이므로 $f = f(1)\,\Gamma$입니다.
:::

:::check[(4)의 $F$와 $\Gamma$가 만나는 점]
(4)의 $F$에서 $F(x) = \Gamma(x)$인 양의 실수 $x$를 모두 구하십시오.

**답.** $\Gamma(x) > 0$이므로 $\exp(\sin(2\pi x)) = 1$, 곧 $\sin(2\pi x) = 0$일 때입니다. 이것은 정확히 $2x$가 정수일 때이므로 $x = \frac{1}{2}, 1, \frac{3}{2}, 2, \dots$입니다. $F$는 자연수에서 계승의 값을 지키지만 그 사이에서는 물결칩니다.
:::
