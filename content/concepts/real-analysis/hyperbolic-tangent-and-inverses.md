---
title: 쌍곡탄젠트와 역쌍곡함수
title_en: Hyperbolic Tangent and Inverse Hyperbolic Functions
aliases: [쌍곡탄젠트, 역쌍곡함수, 역쌍곡사인, 역쌍곡코사인, 역쌍곡탄젠트, tanh, arsinh, arcosh, artanh, hyperbolic tangent, inverse hyperbolic functions]
kind: definition
field: real-analysis
msc: ["26A09", "33B10"]
level: undergrad
summary: "쌍곡탄젠트는 쌍곡사인을 쌍곡코사인으로 나눈 실함수이고, 실수 전체에서 −1 과 1 사이의 열린구간으로 가는 순증가인 전단사이다. 세 역쌍곡함수를 자연로그의 식으로 정의하고, 그것이 쌍곡사인, 0 이상인 실수로 제한한 쌍곡코사인, 쌍곡탄젠트의 역함수임을 보인다. 반각 공식과 덧셈 공식도 함께 둔다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, interval, real-valued-function, injective-surjective-bijective, inverse-function, continuous-function, derivative, derivative-rules, chain-rule, continuously-differentiable, derivative-and-monotonicity, inverse-of-strictly-monotone-function, derivative-of-inverse-function, natural-logarithm, exponential-function, laws-of-exponential-function, hyperbolic-cosine-and-sine]
sources:
  - ref: shifrin-differential-geometry
    loc: "1.1 Examples, Arclength Parametrization, Brief review of hyperbolic trigonometric functions, p.4"
    checked: original
    note: "출처(p.4)는 tanh t = sinh t/cosh t, sech t = 1/cosh t 를 두고 tanh² t + sech² t = 1 과 tanh′(t) = sech² t 가 'easy to check' 라고 적는다. 쌍곡탄젠트의 정의와 (3)의 도함수가 이 문단의 것과 같다. 이 항목은 sech 를 두지 않는다. Exercises 3.2 의 17(p.100)은 원판에서 r = tanh(R/2) 를 쓰고, 이것은 (3)의 마지막 식의 꼴이다."
  - ref: martelli-geometric-topology
    loc: "2.1.9 Geodesics in the conformal models, p.55"
    checked: original
    note: "출처는 Proposition 2.1.25 앞에서 tanh(t) = sinh(t)/cosh(t) = (e^t − e^{−t})/(e^t + e^{−t}) = (e^{2t} − 1)/(e^{2t} + 1) 을 적고, 그 명제에서 (e^t − 1)/(e^t + 1) = tanh(t/2) 를 쓴다. (3)의 두 식과 같다."
  - ref: mathlib4-upper-half-plane
    loc: "dist, sinh_half_dist, cosh_dist, Mathlib/Analysis/Complex/UpperHalfPlane/Metric.lean:38–39, 44–46, 66–68"
    checked: original
    note: "arsinh 라는 이름의 근거이다. 출처는 상반평면의 거리를 2 arsinh(…) 로 정하고 sinh(arsinh x) = x 와 cosh 의 두 배 공식을 써서 cosh 의 식으로 옮긴다."
  - ref: petrunin-euclidean-plane
    loc: "12 Hyperbolic plane, E Hyperbolic trigonometry, 첫 문단, p.101, 12.22 Exercise, 12.23 Exercise, 12.24 Double-argument identities, p.102"
    checked: original
    note: "출처는 쌍곡코사인, 쌍곡사인, 쌍곡탄젠트를 ch, sh, th 로 쓰고 th x 를 sh x 를 ch x 로 나눈 것으로 정의한다. 12.24 의 둘째 식 sh(2x) = 2 sh x ch x 는 (6)의 셋째 식이고, 첫째 식 ch(2x) = (ch x)² + (sh x)² 에 12.22 의 (ch x)² − (sh x)² = 1 을 넣으면 (6)의 앞의 두 식이 된다. 12.23 은 원판의 중심에서의 유클리드 거리가 쌍곡 거리의 반의 쌍곡탄젠트라는 연습문제이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍곡코사인 $\cosh$와 쌍곡사인 $\sinh$, 그 값의 거듭제곱을 $(\cosh x)^2$처럼 쓰는 약속은 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 것이다. 지수함수 $\exp$와 자연로그 $\ln$은 [[exponential-function]]와 [[natural-logarithm]], 제곱근은 [[square-root-exists]], 절댓값은 [[absolute-value]]의 것이다. 구간과 그 기호는 [[interval]], 실함수와 몫은 [[real-valued-function]], 순증가는 [[derivative-and-monotonicity|도함수와 증가·감소]], 전단사와 역함수는 [[injective-surjective-bijective|단사·전사·전단사]]와 [[inverse-function]]의 것이다. 연속함수는 [[continuous-function]], 미분가능과 도함수는 [[derivative]], 연속미분가능은 [[continuously-differentiable|연속미분가능한 함수]]의 것이다.

**쌍곡탄젠트.** 모든 실수 $x$에서 $1 \le \cosh x$이므로 몫
$$
\tanh x = \frac{\sinh x}{\cosh x}
$$
가 정해진다. 실함수 $\tanh : \mathbb{R} \to \mathbb{R}$를 **쌍곡탄젠트**(hyperbolic tangent)라 한다.

**역쌍곡함수.** 실수 $y$, $1 \le u$인 실수 $u$, $|s| < 1$인 실수 $s$에 대하여
$$
\begin{aligned}
\operatorname{arsinh} y &= \ln\bigl(y + \sqrt{y^2 + 1}\bigr), \\
\operatorname{arcosh} u &= \ln\bigl(u + \sqrt{u^2 - 1}\bigr), \\
\operatorname{artanh} s &= \frac{1}{2}\ln\frac{1 + s}{1 - s}
\end{aligned}
$$
로 정한다. 세 로그의 인수는 모두 양수이다(아래 증명). 이 세 실함수를 차례로 **역쌍곡사인**, **역쌍곡코사인**, **역쌍곡탄젠트**(inverse hyperbolic functions)라 한다. 인수가 글자 하나나 수 하나가 아니면 괄호를 치고, $\tanh$의 값의 거듭제곱도 $(\tanh x)^2$처럼 괄호를 쳐서 쓴다.

다음이 성립한다. 아래에서 $x$, $x'$은 실수이다.

1. (쌍곡코사인의 크기) $|x| < |x'|$인 것은 정확히 $\cosh x < \cosh x'$일 때이고, $|x| = |x'|$인 것은 정확히 $\cosh x = \cosh x'$일 때이다. 특히 $\cosh$를 $\{x \in \mathbb{R} : 0 \le x\}$로 제한한 함수는 순증가이다.
2. (역쌍곡코사인) $1 \le u$이면 $0 \le \operatorname{arcosh} u$이고, $\cosh x = u$이며 $0 \le x$인 실수 $x$는 정확히 하나이고 그것은 $\operatorname{arcosh} u$이다. $\operatorname{arcosh}$는 순증가인 연속함수이고 $\operatorname{arcosh} 1 = 0$이다. $1 < u$이면 $u$에서 미분가능하고 미분계수는 $1/\sqrt{u^2 - 1}$이다. $1$에서는 미분가능하지 않다.
3. (쌍곡탄젠트) $\tanh 0 = 0$이고 $\tanh(-x) = -\tanh x$이며 $|\tanh x| < 1$이다. $\tanh$는 연속미분가능하고
   $$
   \begin{aligned}
   \tanh'(x) &= \frac{1}{(\cosh x)^2} \\
   &= 1 - (\tanh x)^2
   \end{aligned}
   $$
   이다. $\tanh$는 순증가이고 $\mathbb{R}$에서 열린구간 $(-1, 1)$로의 전단사이다. 또
   $$
   \begin{aligned}
   \tanh x &= \frac{\exp(2x) - 1}{\exp(2x) + 1}, \\
   \tanh\frac{x}{2} &= \frac{\exp(x) - 1}{\exp(x) + 1}
   \end{aligned}
   $$
   이다.
4. (역쌍곡탄젠트) $|s| < 1$이면 $\tanh x = s$인 실수 $x$는 정확히 하나이고 그것은 $\operatorname{artanh} s$이다. $\operatorname{artanh} : (-1, 1) \to \mathbb{R}$는 순증가이고 연속미분가능하며, $s$에서의 미분계수는 $1/(1 - s^2)$이다. $\operatorname{artanh}(-s) = -\operatorname{artanh} s$이다.
5. (역쌍곡사인) 실수 $y$에 대하여 $\sinh x = y$인 실수 $x$는 정확히 하나이고 그것은 $\operatorname{arsinh} y$이다. $\operatorname{arsinh}$는 순증가이고 연속미분가능하며, $y$에서의 미분계수는 $1/\sqrt{y^2 + 1}$이다. $\operatorname{arsinh}(-y) = -\operatorname{arsinh} y$이고, $0 \le y$이면 $0 \le \operatorname{arsinh} y$이다.
6. (두 배와 반)
   $$
   \begin{aligned}
   \cosh x - 1 &= 2\Bigl(\sinh\frac{x}{2}\Bigr)^2, \\
   \cosh x + 1 &= 2\Bigl(\cosh\frac{x}{2}\Bigr)^2, \\
   \sinh x &= 2\sinh\frac{x}{2}\cosh\frac{x}{2}, \\
   \Bigl(\tanh\frac{x}{2}\Bigr)^2 &= \frac{\cosh x - 1}{\cosh x + 1}
   \end{aligned}
   $$
   이다. $t = \tanh\dfrac{x}{2}$로 두면
   $$
   \begin{aligned}
   \cosh x &= \frac{1 + t^2}{1 - t^2}, \\
   \sinh x &= \frac{2t}{1 - t^2}
   \end{aligned}
   $$
   이다.
7. (덧셈 공식) $1 + \tanh x \tanh x' > 0$이고
   $$
   \begin{aligned}
   &\tanh(x + x') \\
   &\quad = \frac{\tanh x + \tanh x'}{1 + \tanh x \tanh x'}
   \end{aligned}
   $$
   이다.
:::

:::english
The hyperbolic cosine $\cosh$ and the hyperbolic sine $\sinh$, and the convention of writing powers of their values as $(\cosh x)^2$, are those of the entry on the hyperbolic cosine and sine. The exponential function $\exp$, the natural logarithm $\ln$, square roots, absolute values, intervals, real-valued functions and quotients, strictly increasing functions, bijections and inverse functions, continuous functions, derivatives, and continuously differentiable functions are those of their entries.

**Hyperbolic tangent.** Since $1 \le \cosh x$ for every real number $x$, the quotient
$$
\tanh x = \frac{\sinh x}{\cosh x}
$$
is defined. The real-valued function $\tanh : \mathbb{R} \to \mathbb{R}$ is called the **hyperbolic tangent**.

**Inverse hyperbolic functions.** For a real number $y$, a real number $u$ with $1 \le u$, and a real number $s$ with $|s| < 1$, set
$$
\begin{aligned}
\operatorname{arsinh} y &= \ln\bigl(y + \sqrt{y^2 + 1}\bigr), \\
\operatorname{arcosh} u &= \ln\bigl(u + \sqrt{u^2 - 1}\bigr), \\
\operatorname{artanh} s &= \frac{1}{2}\ln\frac{1 + s}{1 - s}.
\end{aligned}
$$
The arguments of the three logarithms are positive (see the proof). These three functions are called the **inverse hyperbolic functions**. When the argument is not a single letter or number we use parentheses, and powers of values of $\tanh$ are also written as $(\tanh x)^2$.

The following hold. Below, $x$ and $x'$ are real numbers.

1. (Size of the hyperbolic cosine) $|x| < |x'|$ if and only if $\cosh x < \cosh x'$, and $|x| = |x'|$ if and only if $\cosh x = \cosh x'$. In particular the restriction of $\cosh$ to $\{x \in \mathbb{R} : 0 \le x\}$ is strictly increasing.
2. (Inverse hyperbolic cosine) If $1 \le u$, then $0 \le \operatorname{arcosh} u$, and there is exactly one real number $x$ with $\cosh x = u$ and $0 \le x$, namely $\operatorname{arcosh} u$. The function $\operatorname{arcosh}$ is strictly increasing and continuous, and $\operatorname{arcosh} 1 = 0$. If $1 < u$, it is differentiable at $u$ with derivative $1/\sqrt{u^2 - 1}$. It is not differentiable at $1$.
3. (Hyperbolic tangent) $\tanh 0 = 0$, $\tanh(-x) = -\tanh x$, and $|\tanh x| < 1$. The function $\tanh$ is continuously differentiable, and
   $$
   \begin{aligned}
   \tanh'(x) &= \frac{1}{(\cosh x)^2} \\
   &= 1 - (\tanh x)^2.
   \end{aligned}
   $$
   It is strictly increasing and is a bijection from $\mathbb{R}$ to the open interval $(-1, 1)$. Moreover
   $$
   \begin{aligned}
   \tanh x &= \frac{\exp(2x) - 1}{\exp(2x) + 1}, \\
   \tanh\frac{x}{2} &= \frac{\exp(x) - 1}{\exp(x) + 1}.
   \end{aligned}
   $$
4. (Inverse hyperbolic tangent) If $|s| < 1$, there is exactly one real number $x$ with $\tanh x = s$, namely $\operatorname{artanh} s$. The function $\operatorname{artanh} : (-1, 1) \to \mathbb{R}$ is strictly increasing and continuously differentiable, with derivative $1/(1 - s^2)$ at $s$. Also $\operatorname{artanh}(-s) = -\operatorname{artanh} s$.
5. (Inverse hyperbolic sine) For a real number $y$ there is exactly one real number $x$ with $\sinh x = y$, namely $\operatorname{arsinh} y$. The function $\operatorname{arsinh}$ is strictly increasing and continuously differentiable, with derivative $1/\sqrt{y^2 + 1}$ at $y$. Also $\operatorname{arsinh}(-y) = -\operatorname{arsinh} y$, and $0 \le \operatorname{arsinh} y$ if $0 \le y$.
6. (Doubling and halving)
   $$
   \begin{aligned}
   \cosh x - 1 &= 2\Bigl(\sinh\frac{x}{2}\Bigr)^2, \\
   \cosh x + 1 &= 2\Bigl(\cosh\frac{x}{2}\Bigr)^2, \\
   \sinh x &= 2\sinh\frac{x}{2}\cosh\frac{x}{2}, \\
   \Bigl(\tanh\frac{x}{2}\Bigr)^2 &= \frac{\cosh x - 1}{\cosh x + 1}.
   \end{aligned}
   $$
   With $t = \tanh\dfrac{x}{2}$,
   $$
   \begin{aligned}
   \cosh x &= \frac{1 + t^2}{1 - t^2}, \\
   \sinh x &= \frac{2t}{1 - t^2}.
   \end{aligned}
   $$
7. (Addition formula) $1 + \tanh x \tanh x' > 0$ and
   $$
   \begin{aligned}
   &\tanh(x + x') \\
   &\quad = \frac{\tanh x + \tanh x'}{1 + \tanh x \tanh x'}.
   \end{aligned}
   $$
:::

## 직관

$\sinh x$와 $\cosh x$는 $x$가 커지면 둘 다 $\exp(x)/2$에 가까워집니다. 그래서 둘의 비 $\tanh x$는 $1$에 바짝 다가가지만 $1$이 되지는 않습니다. 왼쪽으로 가면 같은 까닭으로 $-1$에 다가갑니다. 끝없이 긴 직선 전체를 길이가 $2$인 구간 안에 눌러 담는 함수이고, $\operatorname{artanh}$는 그것을 다시 펼치는 함수입니다.

역함수의 식은 모두 이차방정식에서 나옵니다. $\cosh x$와 $\sinh x$는 $\exp(x)$와 그 역수로 만든 것이므로, 값을 알면 $\exp(x)$에 대한 이차방정식이 생기고 그 근의 로그가 $x$입니다. $\cosh$는 짝함수여서 $1$보다 큰 값을 두 번 갖기 때문에, $0$ 이상인 쪽을 골라야 역함수를 말할 수 있습니다.

(7)은 $-1$과 $1$ 사이의 두 수를 "더하는" 방법을 줍니다. 보통의 덧셈을 하면 구간을 벗어날 수 있지만, 분모로 나누면 언제나 구간 안에 남습니다. 단위 원판의 유사쌍곡거리가 만족하는 부등식에 똑같은 분수가 나오고, 그래서 이 함수로 그 거리를 보통의 덧셈으로 재는 거리로 바꿀 수 있습니다.

## 성질의 증명

:::proof
"쌍곡 (2)"처럼 쓴 것은 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 번호이고, "지수 (1)"은 [[exponential-function]], "역함수 (3)"은 [[inverse-of-strictly-monotone-function|순단조함수의 역함수]], "역미분 (1)"은 [[derivative-of-inverse-function|역함수의 미분]]의 번호이다. 실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]에 의하고, 거듭제곱의 대소는 [[power-of-a-real-number]]의 (6)에 의한다.

**로그의 인수.** 쌍곡 (6)에 의해 $0 < y + \sqrt{y^2 + 1}$이다. $1 \le u$이면 $0 \le u^2 - 1$이므로 제곱근이 있고 $1 \le u + \sqrt{u^2 - 1}$이다. $|s| < 1$이면 $0 < 1 + s$이고 $0 < 1 - s$이므로 그 몫은 양수이다.

**1의 증명.** 쌍곡 (1)에 의해 $\cosh x = \cosh |x|$이고 $\cosh x' = \cosh |x'|$이다. 그러므로 $0 \le x$이고 $0 \le x'$이라 해도 된다. $x < x'$이면 쌍곡 (1), (6)에 의해 $0 \le \sinh x < \sinh x'$이고, 쌍곡 (2)에 의해
$$
\begin{aligned}
(\cosh x)^2 &= 1 + (\sinh x)^2 \\
&< 1 + (\sinh x')^2 \\
&= (\cosh x')^2
\end{aligned}
$$
이다. 두 값은 양수이므로 $\cosh x < \cosh x'$이다. $x = x'$이면 두 값은 같고, $x' < x$이면 방금 보인 것에 의해 $\cosh x' < \cosh x$이다. 세 경우의 결론이 서로 겹치지 않으므로 진술의 두 동치가 나온다. $0 \le x$에서는 $|x| = x$이므로 마지막 문장이 나온다.

**2의 증명.** $1 \le u$라 하고 $v = \sqrt{u^2 - 1}$, $x = \operatorname{arcosh} u = \ln(u + v)$로 두자. $1 \le u + v$이므로 [[natural-logarithm]]의 (1), (3)에 의해 $0 \le x$이다. 지수 (1)에 의해 $\exp(x) = u + v$이다. $(u + v)(u - v) = u^2 - v^2 = 1$이고 지수 (5)에 의해 $\exp(x)\exp(-x) = 1$이므로 $\exp(-x) = u - v$이다. 따라서 $\cosh x = u$이다. $0 \le x'$이고 $\cosh x' = u$이면 (1)에 의해 $x' = x$이다.

$I = \{x \in \mathbb{R} : 0 \le x\}$, $J = \{u \in \mathbb{R} : 1 \le u\}$로 두면 $I$와 $J$는 [[interval]]의 (2)에 의해 구간이다. 쌍곡 (3)의 (i)과 방금 보인 것에 의해 $\cosh$를 $I$로 제한한 함수 $f : I \to J$는 전사이고 (1)에 의해 순증가이며, 그 역함수가 $\operatorname{arcosh}$이다. 역함수 (2), (3)에 의해 $\operatorname{arcosh}$는 순증가인 연속함수이다. $\cosh 0 = 1$이므로 $\operatorname{arcosh} 1 = 0$이다.

$1 < u$이고 $x = \operatorname{arcosh} u$이면 $x \ne 0$, 곧 $0 < x$이므로 쌍곡 (4), (3)의 (ii)에 의해 $f'(x) = \sinh x > 0$이고, 쌍곡 (2)에 의해 $(\sinh x)^2 = u^2 - 1$이므로 $\sinh x = \sqrt{u^2 - 1}$이다. 역미분 (1)에 의해 $\operatorname{arcosh}$는 $u$에서 미분가능하고 미분계수는 $1/\sqrt{u^2 - 1}$이다. $f'(0) = \sinh 0 = 0$이므로 역미분 (3)에 의해 $\operatorname{arcosh}$는 $\cosh 0 = 1$에서 미분가능하지 않다.

**3의 증명.** 쌍곡 (1)에서 $\tanh 0 = 0$과 $\tanh(-x) = -\tanh x$가 나오고, 쌍곡 (3)의 (iii)에 의해 $|\tanh x| < 1$이다. 쌍곡 (4)와 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 $\tanh$는 미분가능하고, 쌍곡 (2)에 의해
$$
\begin{aligned}
\tanh'(x) &= \frac{(\cosh x)^2 - (\sinh x)^2}{(\cosh x)^2} \\
&= \frac{1}{(\cosh x)^2}
\end{aligned}
$$
이다. 가운데 분수를 나누어 쓰면 $1 - (\tanh x)^2$이다. 뒤의 꼴에서 $\tanh'$은 미분가능한 함수로 만든 다항식이므로 미분가능하고 연속이다. 그러므로 $\tanh$는 연속미분가능하다. 모든 $x$에서 $0 < \tanh'(x)$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 순증가이다.

$\tanh x$의 분자와 분모에 $2\exp(x)$를 곱하고 $\exp(x)\exp(-x) = 1$, $\exp(x)\exp(x) = \exp(2x)$([[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1))를 쓰면 첫째 식이 나온다. $x$ 대신 $x/2$를 넣으면 둘째 식이다. 전단사라는 것은 (4)의 증명에서 보인다.

**4의 증명.** $|s| < 1$이고 $E = \exp(2x)$로 두자. $E + 1 > 0$이므로 (3)의 첫째 식에 의해 $\tanh x = s$인 것은 정확히 $E - 1 = s(E + 1)$, 곧 $E(1 - s) = 1 + s$일 때이다. $0 < 1 - s$이므로 이것은 $E = (1 + s)/(1 - s)$와 같고, 지수 (1)에 의해 $2x = \ln\bigl((1 + s)/(1 - s)\bigr)$과 같다. 따라서 $\tanh x = s$인 실수는 정확히 하나이고 $\operatorname{artanh} s$이다. (3)에 의해 $\tanh$의 값은 모두 $(-1, 1)$에 들므로 $\tanh : \mathbb{R} \to (-1, 1)$는 전단사이고 그 역함수가 $\operatorname{artanh}$이다. 역함수 (2)에 의해 $\operatorname{artanh}$는 순증가이다. $\tanh'$은 $0$이 되지 않으므로 역미분 (2)에 의해 $\operatorname{artanh}$는 연속미분가능하고, $x = \operatorname{artanh} s$로 두면 미분계수는 $1/\tanh'(x) = 1/(1 - s^2)$이다. $\tanh(-x) = -s$이므로 $\operatorname{artanh}(-s) = -\operatorname{artanh} s$이다.

**5의 증명.** 첫 문장은 쌍곡 (6)이다. 곧 $\operatorname{arsinh}$는 순증가인 전단사 $\sinh : \mathbb{R} \to \mathbb{R}$의 역함수이다. 역함수 (2)에 의해 순증가이고, $\sinh' = \cosh$는 $0$이 되지 않으므로 역미분 (2)에 의해 연속미분가능하다. $x = \operatorname{arsinh} y$이면 $0 < \cosh x$이고 $(\cosh x)^2 = 1 + y^2$이므로 미분계수는 $1/\cosh x = 1/\sqrt{y^2 + 1}$이다. $\sinh(-x) = -y$이므로 $\operatorname{arsinh}(-y) = -\operatorname{arsinh} y$이다. $\sinh 0 = 0$이므로 $\operatorname{arsinh} 0 = 0$이고, 순증가이므로 $0 \le y$이면 $0 \le \operatorname{arsinh} y$이다.

**6의 증명.** $C = \cosh\dfrac{x}{2}$, $S = \sinh\dfrac{x}{2}$로 두면 쌍곡 (5)에 의해 $\cosh x = C^2 + S^2$, $\sinh x = 2SC$이고 쌍곡 (2)에 의해 $C^2 - S^2 = 1$이다. $C^2 = 1 + S^2$을 넣으면 $\cosh x = 1 + 2S^2$이고, $S^2 = C^2 - 1$을 넣으면 $\cosh x = 2C^2 - 1$이다. 앞의 세 식이 나왔다. 첫째를 둘째로 나누면($\cosh x + 1 = 2C^2 > 0$) 넷째이다. $t = S/C$이면 $1 - t^2 = (C^2 - S^2)/C^2 = 1/C^2 > 0$이고 $1 + t^2 = (C^2 + S^2)/C^2$, $2t = 2SC/C^2$이므로 나머지 두 식이 나온다.

**7의 증명.** $|\tanh x \tanh x'| < 1$이므로 $1 + \tanh x \tanh x' > 0$이다. 쌍곡 (5)에 의해
$$
\begin{aligned}
&\tanh(x + x') \\
&\quad = \frac{\sinh x \cosh x' + \cosh x \sinh x'}{\cosh x \cosh x' + \sinh x \sinh x'}
\end{aligned}
$$
이고, 분자와 분모를 $\cosh x \cosh x' > 0$으로 나누면 진술의 식이다.
:::

## 예시와 반례

:::example[ln 3 과 그 절반에서의 값]
$\exp(\ln 3) = 3$이므로 (3)의 둘째 식에서 $\tanh\bigl(\tfrac{1}{2}\ln 3\bigr) = (3 - 1)/(3 + 1) = 1/2$입니다. 거꾸로 $\operatorname{artanh}\tfrac{1}{2} = \tfrac{1}{2}\ln\tfrac{3/2}{1/2} = \tfrac{1}{2}\ln 3$입니다. (6)에 $t = 1/2$을 넣으면 $\cosh(\ln 3) = (5/4)/(3/4) = 5/3$이고 $\sinh(\ln 3) = 1/(3/4) = 4/3$이어서, $\exp$로 바로 셈한 $(3 + 1/3)/2$, $(3 - 1/3)/2$와 같습니다.
:::

:::example[역쌍곡함수의 값 셋]
$\operatorname{arcosh}\tfrac{5}{4} = \ln\bigl(\tfrac{5}{4} + \sqrt{\tfrac{25}{16} - 1}\bigr) = \ln\bigl(\tfrac{5}{4} + \tfrac{3}{4}\bigr) = \ln 2$입니다. $\operatorname{arsinh}\tfrac{3}{4} = \ln\bigl(\tfrac{3}{4} + \tfrac{5}{4}\bigr) = \ln 2$이고, $\operatorname{artanh}\tfrac{3}{5} = \tfrac{1}{2}\ln\tfrac{8/5}{2/5} = \tfrac{1}{2}\ln 4 = \ln 2$입니다. 셋이 같은 것은 $\cosh(\ln 2) = 5/4$, $\sinh(\ln 2) = 3/4$, $\tanh(\ln 2) = 3/5$이기 때문입니다.
:::

:::counterexample[arcosh 와 cosh 를 이은 것은 x = −1 에서 x 가 아니다]
$\operatorname{arcosh}(\cosh(-1)) = \operatorname{arcosh}(\cosh 1) = 1$이고 이것은 $-1$이 아닙니다. (2)는 $0 \le x$인 실수 가운데에서만 하나라고 말합니다. (1)에 의해 모든 실수 $x$에서 $\operatorname{arcosh}(\cosh x) = |x|$입니다.
:::

:::counterexample[보통의 덧셈은 열린구간 (−1, 1) 을 벗어날 수 있다]
$\tanh x = \tanh x' = \tfrac{1}{2}$이면 두 값의 합은 $1$이어서 어떤 실수의 쌍곡탄젠트도 아닙니다. (7)이 주는 값은 $1/(1 + \tfrac{1}{4}) = \tfrac{4}{5}$입니다. 실제로 $x + x' = \ln 3$이고 $\tanh(\ln 3) = (9 - 1)/(9 + 1) = \tfrac{4}{5}$입니다.
:::

## 확인 질문

:::check[$\operatorname{arsinh} y$와 $\operatorname{arcosh}(y^2 + 1)$은 $y = 1$에서 같은가?]
같지 않습니다. $\operatorname{arsinh} 1 = \ln(1 + \sqrt{2})$이고 $\operatorname{arcosh} 2 = \ln(2 + \sqrt{3})$입니다. $0 \le y$일 때 $x = \operatorname{arsinh} y$이면 $\cosh x = \sqrt{y^2 + 1}$이므로 맞는 식은 $\operatorname{arsinh} y = \operatorname{arcosh}\sqrt{y^2 + 1}$입니다. 또 (6)에 의해 $\cosh(2x) = 1 + 2y^2$이므로 $2\operatorname{arsinh} y = \operatorname{arcosh}(1 + 2y^2)$이기도 합니다.
:::

:::check[$\operatorname{arcosh}$가 $1$에서 미분가능하지 않은 것을 그래프로 말하면 무엇인가?]
$\cosh$의 그래프는 $0$에서 접선이 가로로 누워 있습니다. 가로축과 세로축을 맞바꾸면 역함수의 그래프가 되고 누운 접선은 선 접선이 됩니다. 그래서 $1$의 오른쪽 가까이에서 차분몫이 한없이 커지고 미분계수인 실수가 없습니다. (2)의 식 $1/\sqrt{u^2 - 1}$도 $u$가 $1$에 가까워지면 한없이 커집니다.
:::
