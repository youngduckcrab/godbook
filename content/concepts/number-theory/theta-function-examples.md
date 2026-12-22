---
title: 세타 함수의 도함수와 값
title_en: The Derivative of the Theta Function and Some Values
aliases: [세타 함수의 미분, 세타 함수의 1 에서의 값, "derivative of the theta function", "value of the theta function at 1"]
kind: theorem
field: number-theory
msc: ["11F27", "26A24"]
level: undergrad
summary: "세타 함수는 연속미분가능하고 항별로 미분할 수 있으며 도함수는 늘 음수이다. 변환식을 미분하면 t 와 1/t 에서의 도함수가 이어지고, t = 1 에서는 𝖳′(1) = −𝖳(1)/4 를 얻는다. 𝖳(1) 이 1.08 과 1.1 사이임을 지수함수의 값을 유리수로 눌러 증명한다."
requires: [theta-function, exponential-function, definition-of-pi, real-power, sum-of-a-series, derivative, continuously-differentiable, exponential-power-series, comparison-test, weierstrass-m-test, termwise-differentiation-of-series, limit-of-a-function, continuous-function, theta-transformation-formula, chain-rule, derivative-rules, trigonometric-values-and-pi-estimates, theta-function-estimates]
proof: full
sources:
  - ref: mathlib4-fourier-gamma
    loc: "differentiableAt_jacobiTheta (Mathlib/NumberTheory/ModularForms/JacobiTheta/OneVariable.lean:121–124)"
    checked: original
    note: "출처는 위 반평면에서 세타 함수가 복소 미분가능하다는 것을 두 변수 세타 함수의 미분가능에서 끌어낸다. (1)의 미분가능은 그 허수축 위의 경우에 해당하고, 여기서는 실함수의 항별 미분으로 증명한다."
  - ref: laugesen-harmonic-analysis
    loc: "23장 Periodization and Poisson summation, Example 23.7 (Periodizing the Gauss kernel), p.140"
    checked: original
    note: "(2)는 출처가 적는 세타 함수의 'functional equation' 을 미분한 것이다. (1)–(3)의 증명은 이 사이트가 썼다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
세타 함수 $\mathsf{T} : \mathbb{R}_{>0} \to \mathbb{R}$는 [[theta-function|세타 함수]], 지수함수 $\exp$는 [[exponential-function|지수함수]], 원주율 $\pi$는 [[definition-of-pi|원주율]], 양수의 실수 거듭제곱은 [[real-power|양수의 실수 거듭제곱]], 급수의 합은 [[sum-of-a-series|급수의 합의 기호]]의 것이다. 미분가능과 도함수는 [[derivative|미분계수와 도함수]], 연속미분가능은 [[continuously-differentiable|연속미분가능한 함수]]의 것이다. $\mathbb{R}_{>0}$은 구간이다. 다음이 성립한다.

1. (**도함수**) $\mathsf{T}$는 연속미분가능하고, 모든 양의 실수 $t$에서
   $$
   \begin{aligned}
   \mathsf{T}'(t) &= -2\pi\sum_{n=1}^{\infty} n^2\exp(-\pi n^2 t) \\
   &< 0
   \end{aligned}
   $$
   이다. 오른쪽의 급수는 수렴한다.
2. (도함수의 변환식) 모든 양의 실수 $t$에서
   $$
   \begin{aligned}
   \mathsf{T}'\Bigl(\frac{1}{t}\Bigr) &= -\frac{1}{2}\,t^{3/2}\,\mathsf{T}(t) \\
   &\quad - t^{5/2}\,\mathsf{T}'(t)
   \end{aligned}
   $$
   이다. 특히 $\mathsf{T}'(1) = -\frac{1}{4}\,\mathsf{T}(1)$이다.
3. ($t = 1$에서의 값의 어림)
   $$
   \begin{gathered}
   1.08 < \mathsf{T}(1) < 1.1, \\
   -0.275 < \mathsf{T}'(1) < -0.27
   \end{gathered}
   $$
   이다.
:::

:::english
The theta function $\mathsf{T} : \mathbb{R}_{>0} \to \mathbb{R}$ is that of the entry on the theta function, $\exp$ that of the entry on the exponential function, $\pi$ that of the entry on pi, real powers of positive numbers are those of the entry on real powers, and sums of series those of the entry on the notation for the sum of a series. Differentiability and derivatives are those of the entry on derivatives, and continuous differentiability that of the entry on continuously differentiable functions. $\mathbb{R}_{>0}$ is an interval. The following hold.

1. (Derivative) $\mathsf{T}$ is continuously differentiable, and for every positive real number $t$
   $$
   \begin{aligned}
   \mathsf{T}'(t) &= -2\pi\sum_{n=1}^{\infty} n^2\exp(-\pi n^2 t) \\
   &< 0 .
   \end{aligned}
   $$
   The series on the right converges.
2. (Transformation formula for the derivative) For every positive real number $t$
   $$
   \begin{aligned}
   \mathsf{T}'\Bigl(\frac{1}{t}\Bigr) &= -\frac{1}{2}\,t^{3/2}\,\mathsf{T}(t) \\
   &\quad - t^{5/2}\,\mathsf{T}'(t) .
   \end{aligned}
   $$
   In particular $\mathsf{T}'(1) = -\frac{1}{4}\,\mathsf{T}(1)$.
3. (Bounds for the values at $t = 1$)
   $$
   \begin{gathered}
   1.08 < \mathsf{T}(1) < 1.1, \\
   -0.275 < \mathsf{T}'(1) < -0.27 .
   \end{gathered}
   $$
:::

## 직관

$\exp(-\pi n^2 t)$를 $t$로 미분하면 $-\pi n^2$이 앞으로 나옵니다. $n^2$은 커지지만 $\exp(-\pi n^2 t)$가 훨씬 빨리 줄어들므로, 항마다 미분한 급수도 $0$에서 떨어진 구간에서는 고르게 수렴합니다. 그래서 급수를 항별로 미분해도 됩니다.

변환식 $\mathsf{T}(1/t) = \sqrt{t}\,\mathsf{T}(t)$는 모든 $t$에서 성립하는 등식이므로 양쪽을 미분할 수 있습니다. $t = 1$에서는 $1/t$와 $t$가 같은 점이어서, 등식에 $\mathsf{T}'(1)$이 양쪽에 나타나고 그것을 $\mathsf{T}(1)$로 풀 수 있습니다. 변환식에 $t = 1$을 바로 넣으면 아무것도 나오지 않지만, 미분한 뒤에 넣으면 쓸모 있는 관계가 나옵니다.

(3)은 급수의 첫 항 $2\exp(-\pi)$만으로 거의 정해집니다. $\pi$를 $3$과 $3.2$ 사이로 누르고 $\exp(3)$과 $\exp(3.2)$를 유리수로 어림하면 됩니다. 실제 값은 $\mathsf{T}(1)$이 약 $1.0864348$이고 $\mathsf{T}'(1)$이 약 $-0.2716087$입니다.

## 증명

:::idea
(1)은 닫힌구간 $[a, b]$ 위에서 도함수의 급수를 $\frac{1}{n^2}$의 상수배로 누르고 항별 미분 정리를 쓴다. (2)는 변환식의 양변을 미분한다. (3)은 $\exp(3) > 20.03$과 $\exp(16/5) < 25$를 지수함수의 멱급수로 보인다.
:::

:::hint
$x \ge 0$이면 $\exp(x) \ge \frac{x^2}{2}$입니다. $x = \pi n^2 a$를 넣으면 $n^2\exp(-\pi n^2 a)$를 어떻게 누를 수 있습니까?
:::

:::hint
$\exp(16/5) = \exp(1/5)^{16}$이고, $\exp(1/5)$의 멱급수는 처음 몇 항으로 거의 정해집니다.
:::

:::proof
**(1).** $t_0$을 양의 실수라 하고 $a = \frac{t_0}{2}$, $b = 2t_0$으로 두자. $[a, b]$ 위에서 $f_n(t) = \exp(-\pi n^2 t)$로 정한 함수는 연속미분가능하고 $f_n'(t) = -\pi n^2\exp(-\pi n^2 t)$이다([[exponential-function|지수함수]]의 (3), [[continuously-differentiable|연속미분가능한 함수]]의 (4)와 (5)).

$x \ge 0$이면 [[exponential-power-series|지수함수의 멱급수]]의 (3)에 $N = 2$를 넣어 $\exp(x) \ge 1 + x + \frac{x^2}{2} \ge \frac{x^2}{2}$이다. $t \in [a, b]$이면 $x = \pi n^2 a > 0$으로 두어
$$
\begin{aligned}
|f_n'(t)| &\le \pi n^2\exp(-\pi n^2 a) \\
&\le \pi n^2 \cdot \frac{2}{(\pi n^2 a)^2} \\
&= \frac{2}{\pi a^2} \cdot \frac{1}{n^2}
\end{aligned}
$$
이다. [[comparison-test|비교 판정법]]의 (6)에 의해 $\frac{1}{n^2}$의 급수는 수렴하므로 [[weierstrass-m-test|바이어슈트라스 M 판정법]]의 (2)에 의해 $(f_n')$의 함수항 급수는 $[a, b]$ 위에서 고르게 수렴한다. $(f_n(t_0))$의 급수도 [[theta-function|세타 함수]]의 (1)에 의해 수렴한다. [[termwise-differentiation-of-series|함수항 급수의 항별 미분]]의 (1)에 의해 합 함수 $\frac{\mathsf{T}(t) - 1}{2}$은 $[a, b]$ 위에서 연속미분가능하고 그 도함수는 $\sum_{n=1}^{\infty} f_n'(t)$이다. 따라서 $\mathsf{T}|_{[a, b]}$는 연속미분가능하고, $[a, b]$의 모든 $t$에서 그 미분계수는
$$
-2\pi\sum_{n=1}^{\infty} n^2\exp(-\pi n^2 t)
$$
이다.

$t_0$은 $a < t_0 < b$를 만족하므로, $\delta = \frac{t_0}{2}$로 두면 $|t - t_0| < \delta$인 양의 실수 $t$는 모두 $[a, b]$에 든다. $\mathsf{T}$의 $t_0$에서의 차분몫과 $\mathsf{T}|_{[a, b]}$의 $t_0$에서의 차분몫은 이런 $t$에서 같으므로, [[limit-of-a-function|함수의 극한]]의 (8)에 의해 $\mathsf{T}$도 $t_0$에서 미분가능하고 미분계수가 같다. $t_0$은 임의의 양의 실수였으므로 $\mathsf{T}$는 미분가능한 함수이고 (1)의 등식이 성립한다. 또 $\mathsf{T}'|_{[a, b]}$는 $\mathsf{T}|_{[a, b]}$의 도함수이므로 연속이고, [[continuous-function|연속함수]]의 (5)와 (6)에 의해 $\mathsf{T}'$은 $t_0$에서 연속이다. 급수의 항은 모두 양수이므로 [[sum-of-a-series|급수의 합의 기호]]의 (4)의 (ii)에 의해 그 합은 첫 항 $\exp(-\pi t)$ 이상이고, 따라서 $\mathsf{T}'(t) < 0$이다.

**(2).** [[theta-transformation-formula|세타 함수의 변환식]]의 (1)에 의해 모든 양의 실수 $t$에서 $\mathsf{T}\bigl(\frac{1}{t}\bigr) = t^{1/2}\,\mathsf{T}(t)$이다. 왼쪽은 [[chain-rule|연쇄 법칙]]의 (1)과 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (5)로, 오른쪽은 같은 항목의 (4)와 [[real-power|양수의 실수 거듭제곱]]의 (7)의 (ii)로 미분하면
$$
\begin{aligned}
&-\frac{1}{t^2}\,\mathsf{T}'\Bigl(\frac{1}{t}\Bigr) \\
&\quad = \frac{1}{2}\,t^{-1/2}\,\mathsf{T}(t) + t^{1/2}\,\mathsf{T}'(t)
\end{aligned}
$$
이다. 양변에 $-t^2$을 곱하면 등식이 나온다. $t = 1$을 넣으면 $\mathsf{T}'(1) = -\frac{1}{2}\,\mathsf{T}(1) - \mathsf{T}'(1)$이고, 이것을 $\mathsf{T}'(1)$에 대해 푼다.

**(3).** [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)에 의해 $3 < \pi < \frac{16}{5}$이다.

*위쪽.* [[exponential-power-series|지수함수의 멱급수]]의 (3)에 $x = 1$, $N = 5$를 넣으면
$$
\begin{aligned}
\exp(1) &\ge 1 + 1 + \frac{1}{2} + \frac{1}{6} \\
&\quad + \frac{1}{24} + \frac{1}{120} \\
&= \frac{163}{60} > 2.716
\end{aligned}
$$
이다. $2.716^2 = 7.376656$이고 $7.376656 \cdot 2.716 > 20.03$이므로 $\exp(\pi) > \exp(3) = \exp(1)^3 > 20.03$이다. 따라서 $2\exp(-\pi) < \frac{2}{20.03} < 0.0999$이고 $\exp(-\pi) < \frac{1}{20}$이다. [[theta-function|세타 함수]]의 (2)에 $m = 1$, $t = 1$을 넣으면
$$
\begin{aligned}
&\mathsf{T}(1) - 1 - 2\exp(-\pi) \\
&\quad < \frac{2\exp(-\pi)^4}{1 - \exp(-\pi)^2} \\
&\quad < \frac{2/160000}{1 - 1/400} < 0.0001
\end{aligned}
$$
이다. 더하면 $\mathsf{T}(1) < 1 + 0.0999 + 0.0001 = 1.1$이다.

*아래쪽.* $n \ge 3$이면 $n! \ge 6$이므로, $2$ 이상인 모든 정수 $N$에서
$$
\begin{aligned}
&\sum_{n=0}^{N} \frac{1}{n!}\Bigl(\frac{1}{5}\Bigr)^n \\
&\quad \le 1 + \frac{1}{5} + \frac{1}{50} \\
&\qquad + \frac{1}{6}\sum_{n=3}^{N} \Bigl(\frac{1}{5}\Bigr)^n \\
&\quad \le 1.22 + \frac{1}{6} \cdot \frac{(1/5)^3}{1 - 1/5} \\
&\quad = 1.22 + \frac{1}{600} < 1.222
\end{aligned}
$$
이다. 셋째 줄에서 넷째 줄로 갈 때 [[sum-of-a-series|급수의 합의 기호]]의 (6)의 (iii)과 (4)의 (ii)를 썼다. [[exponential-power-series|지수함수의 멱급수]]의 (1)에 의해 $\exp\bigl(\frac{1}{5}\bigr) \le 1.222$이다. 네 번 거듭 제곱하면
$$
\begin{gathered}
1.222^2 < 1.494, \quad 1.494^2 < 2.233, \\
2.233^2 < 4.987, \quad 4.987^2 < 25
\end{gathered}
$$
이므로 $\exp\bigl(\frac{16}{5}\bigr) = \exp\bigl(\frac{1}{5}\bigr)^{16} < 25$이다. $\pi < \frac{16}{5}$이므로 $\exp(-\pi) > \exp\bigl(-\frac{16}{5}\bigr) > \frac{1}{25}$이고, [[theta-function-estimates|세타 함수의 어림]]의 (1)에 의해 $\mathsf{T}(1) > 1 + 2\exp(-\pi) > 1 + \frac{2}{25} = 1.08$이다.

$\mathsf{T}'(1)$의 부등식은 (2)의 $\mathsf{T}'(1) = -\frac{1}{4}\,\mathsf{T}(1)$에서 나온다.
:::

## 예시와 반례

:::example[t = 4 에서 t = 1/4 의 도함수 얻기]
$\mathsf{T}(4)$는 약 $1.0000070$이고 $\mathsf{T}'(4)$는 첫 항 $-2\pi\exp(-4\pi)$만으로 약 $-0.0000219$입니다. (2)에 $t = 4$를 넣으면 $4^{3/2} = 8$, $4^{5/2} = 32$이므로
$$
\begin{aligned}
\mathsf{T}'(1/4) &= -4\,\mathsf{T}(4) - 32\,\mathsf{T}'(4) \\
&\approx -4.0000279 + 0.0007012 \\
&\approx -3.9993267
\end{aligned}
$$
입니다. $t^{-1/2}$의 $\frac{1}{4}$에서의 미분계수가 $-\frac{1}{2} \cdot 8 = -4$이므로, 값뿐 아니라 기울기도 $t^{-1/2}$과 비슷합니다.
:::

:::counterexample[양의 실수 전체에서 한꺼번에 누르기]
(1)의 증명에서 구간 $[a, b]$를 $\mathbb{R}_{>0}$ 전체로 바꿀 수는 없습니다. $t = \frac{1}{n^2}$에서 $|f_n'(t)| = \pi n^2\exp(-\pi)$이므로, 모든 양의 실수 $t$에서 $|f_n'(t)| \le M_n$인 수 $M_n$은 적어도 $\pi n^2\exp(-\pi)$이고 그 급수는 발산합니다. $0$에서 떨어진 $a$를 먼저 잡아야 $\exp(-\pi n^2 a)$가 $n^2$을 이깁니다.
:::

## 확인 질문

:::check[t 의 네제곱근을 곱한 함수]
$g(t) = t^{1/4}\,\mathsf{T}(t)$라 하면 $g(1/t) = g(t)$임을 보이고, 이것으로 $\mathsf{T}'(1) = -\frac{1}{4}\,\mathsf{T}(1)$을 다시 얻으십시오.

**답.** 변환식에 의해 $g(1/t) = t^{-1/4}\,t^{1/2}\,\mathsf{T}(t) = g(t)$입니다. 양변을 미분하면 $-t^{-2}g'(1/t) = g'(t)$이고 $t = 1$에서 $-g'(1) = g'(1)$이므로 $g'(1) = 0$입니다. 곱의 법칙에 의해 $g'(1) = \frac{1}{4}\,\mathsf{T}(1) + \mathsf{T}'(1)$이므로 구하는 등식이 나옵니다.
:::

:::check[(2)에 t 대신 1/t 를 넣기]
(2)에서 $t$를 $1/t$로 바꾼 등식이 (2)와 같은 내용임을 확인하십시오.

**답.** 바꾸면 $\mathsf{T}'(t) = -\frac{1}{2}\,t^{-3/2}\,\mathsf{T}(1/t) - t^{-5/2}\,\mathsf{T}'(1/t)$입니다. $\mathsf{T}(1/t) = t^{1/2}\,\mathsf{T}(t)$를 넣고 양변에 $t^{5/2}$을 곱하면 $t^{5/2}\,\mathsf{T}'(t) = -\frac{1}{2}\,t^{3/2}\,\mathsf{T}(t) - \mathsf{T}'(1/t)$이고, 이것은 (2)를 옮겨 적은 것입니다.
:::
