---
title: 유수로 하는 이상적분의 예
title_en: Examples of Improper Integrals by Residues
aliases: [유수로 계산한 이상적분, 유리함수의 이상적분의 예, examples of improper integrals by residues]
kind: proposition
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "유리함수의 이상적분과 exp(ikx) 를 곱한 적분의 정리를 몇 함수에 써서 실수 전체 위의 이상적분을 계산한다. 위 반평면에 분모의 근이 둘인 경우, 분자의 차수가 분모의 차수보다 정확히 2 작은 경우, 근이 짝을 이루지 않는 이차식, 위수 3 인 극, 코사인을 곱한 두 경우를 다룬다."
requires: [real-valued-function, square-root-exists, real-power, polynomial-function, coefficients-of-polynomial-function, cosine-and-sine, exponential-function, improper-integral, improper-integral-on-open-interval, properties-of-improper-integrals, comparison-test-for-improper-integrals, p-integrals, complex-number, complex-field, power-of-a-complex-number, complex-derivative, complex-derivative-rules, complex-polynomial-function, higher-complex-derivatives, factorial-from-zero, isolated-singularity, computing-residues, improper-integrals-of-rational-functions, fourier-type-integrals-by-residues]
proof: full
sources:
  - ref: beck-first-course-complex-analysis
    loc: "9장 연습문제 ex_9_4, source/exercises-chap9.ptx:328–338; 5장 연습문제 ex_1__1_x_4_ 와 ex_cos_x___1_x_2_, source/exercises-chap5.ptx:389–401, 402–456; 9장 연습문제, sin(x)/(1 + x⁴), source/exercises-chap9.ptx:351–358"
    checked: original
    note: "출처 연습문제 ex_9_4(exercises-chap9.ptx:328–338)는 ∫_{−∞}^{∞} dx/(1 + x²)² 를 계산하게 하고 답을 π/2 로 준다. (4)의 1/(x² + 1)³ 은 같은 분모의 세제곱이고, 극의 위수가 2 가 아니라 3 이다. 출처 연습문제 ex_1__1_x_4_(exercises-chap5.ptx:389–401)는 ∫_{−∞}^{∞} dx/(x⁴ + 1) 을 계산하게 하고 답을 π/√2 로 준다. 출처 연습문제 ex_cos_x___1_x_2_(402–456)는 위 반원 경로로 ∫_{−∞}^{∞} cos(x)/(x² + 1) dx = π/e 를 얻게 한다. (5)와 (6)은 같은 꼴의 계산이고 (6)은 분모가 x² + 1 이며 코사인의 진동수가 2 이다. 출처 9장의 연습문제(exercises-chap9.ptx:351–358)는 ∫_{−∞}^{∞} sin(x)/(1 + x⁴) dx 를 계산하게 한다. (5)와 (6)의 사인 쪽 적분은 같은 꼴(짝함수인 유리함수에 사인을 곱한 함수)이다."
  - ref: lebl-guide-complex-analysis
    loc: "5.3절 Residue theorem, Example 5.3.6 (pp.133–134); 5.3절 연습문제, Exercise 5.3.5 (p.135)"
    checked: original
    note: "출처 Example 5.3.6(pp.133–134)은 ∫_{−∞}^{∞} 1/(1 + x²) dx = π 를 i 에서의 유수로 계산한다. 출처 Exercise 5.3.5(p.135)는 (a) ∫_{−∞}^{∞} 1/(x² + 1)² dx 와 (b) ∫_{−∞}^{∞} cos(3x)/(x⁴ + 1) dx 를 유수 정리로 계산하게 한다. (4)는 (a)의 분모를 세제곱한 것이고, (5)와 (6)은 (b)처럼 코사인을 exp 의 실수부로 보는 계산이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수 전체 위의 이상적분 $\int_{-\infty}^{\infty}$는 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 것이고, 코사인과 사인은 [[cosine-and-sine|코사인과 사인]], 실수의 지수함수 $\exp$는 [[exponential-function]], 제곱근 $\sqrt{3}$은 [[square-root-exists]]의 것이다. 아래의 이상적분은 모두 수렴한다(증명에서 [[improper-integrals-of-rational-functions|유리함수의 이상적분]]의 (3)과 [[fourier-type-integrals-by-residues|exp(ikx) 를 곱한 적분]]의 (1)로 확인한다).

1. (위 반평면에 근이 둘)
   $$
   \int_{-\infty}^{\infty} \frac{1}{(x^2 + 1)(x^2 + 4)}\,dx = \frac{\pi}{6}
   $$
   이다.
2. (차수의 차가 정확히 $2$)
   $$
   \int_{-\infty}^{\infty} \frac{x^2}{(x^2 + 1)(x^2 + 4)}\,dx = \frac{\pi}{3}
   $$
   이다.
3. (짝함수가 아닌 분모)
   $$
   \int_{-\infty}^{\infty} \frac{1}{x^2 + x + 1}\,dx = \frac{2\pi}{\sqrt{3}}
   $$
   이다.
4. (위수 $3$인 극)
   $$
   \int_{-\infty}^{\infty} \frac{1}{(x^2 + 1)^3}\,dx = \frac{3\pi}{8}
   $$
   이다.
5. (코사인을 곱한 적분)
   $$
   \begin{aligned}
   \int_{-\infty}^{\infty} \frac{\cos x}{x^2 + 4}\,dx &= \frac{\pi}{2}\exp(-2), \\
   \int_{-\infty}^{\infty} \frac{\sin x}{x^2 + 4}\,dx &= 0
   \end{aligned}
   $$
   이다.
6. (진동수가 $2$인 코사인)
   $$
   \begin{aligned}
   \int_{-\infty}^{\infty} \frac{\cos(2x)}{x^2 + 1}\,dx &= \pi\exp(-2), \\
   \int_{-\infty}^{\infty} \frac{\sin(2x)}{x^2 + 1}\,dx &= 0
   \end{aligned}
   $$
   이다.
:::

:::english
1. (Two roots in the upper half-plane) $\displaystyle\int_{-\infty}^{\infty} \frac{dx}{(x^2 + 1)(x^2 + 4)} = \frac{\pi}{6}$.
2. (Degree gap exactly $2$) $\displaystyle\int_{-\infty}^{\infty} \frac{x^2\,dx}{(x^2 + 1)(x^2 + 4)} = \frac{\pi}{3}$.
3. (A denominator that is not even) $\displaystyle\int_{-\infty}^{\infty} \frac{dx}{x^2 + x + 1} = \frac{2\pi}{\sqrt{3}}$.
4. (A pole of order $3$) $\displaystyle\int_{-\infty}^{\infty} \frac{dx}{(x^2 + 1)^3} = \frac{3\pi}{8}$.
5. (With a cosine factor) $\displaystyle\int_{-\infty}^{\infty} \frac{\cos x}{x^2 + 4}\,dx = \frac{\pi}{2}\exp(-2)$ and $\displaystyle\int_{-\infty}^{\infty} \frac{\sin x}{x^2 + 4}\,dx = 0$.
6. (Cosine with frequency $2$) $\displaystyle\int_{-\infty}^{\infty} \frac{\cos(2x)}{x^2 + 1}\,dx = \pi\exp(-2)$ and $\displaystyle\int_{-\infty}^{\infty} \frac{\sin(2x)}{x^2 + 1}\,dx = 0$.

All these improper integrals converge.
:::

## 직관

모든 계산은 같은 순서입니다. 분모가 실수에서 $0$이 되지 않는지와 차수의 차가 $2$ 이상인지를 확인하고, 분모의 근 가운데 허수부가 양수인 것을 찾아 그 유수를 구한 뒤, 합에 $2\pi i$를 곱합니다. 결과가 실수인 복소수로 나오는 것은 [[improper-integrals-of-rational-functions|유리함수의 이상적분]]의 (3)이 보장하므로, 계산이 맞았는지 보는 한 가지 확인이 됩니다.

유수는 근이 단순 근이면 유리함수의 이상적분의 (4)의 $g(w)P(w)/Q'(w)$로 바로 나옵니다. (4)의 $1/(x^2 + 1)^3$처럼 근이 겹치면 $Q'(i) = 0$이라 이 공식을 쓸 수 없고, $(z - i)^3$을 떼어 낸 나머지의 이계 도함수로 구합니다. (5)와 (6)에서는 분모가 짝함수이고 분자가 $1$이라 $2\pi i$와 유수의 곱이 실수인 복소수로 나오고, 그래서 사인 쪽의 적분이 $0$입니다. 피적분함수 $\sin x/(x^2 + 4)$가 홀함수라는 것과 맞습니다.

## 증명

:::idea
(1)–(4)는 유리함수의 이상적분의 (3)이고, 단순 근의 유수는 그 항목의 (4), 위수 $3$인 극의 유수는 [[computing-residues|유수의 계산]]의 (1)로 구한다. (5)와 (6)은 exp(ikx) 를 곱한 적분의 (2)를 $k = 1$, $k = 2$로 쓴 것이다.
:::

:::proof
아래에서 [[improper-integrals-of-rational-functions|유리함수의 이상적분]]을 "유리함수 항목", [[fourier-type-integrals-by-residues|exp(ikx) 를 곱한 적분]]을 "코사인 항목"으로 줄여 쓰고, $P$, $Q$, $Z$, $Z_+$는 유리함수 항목의 것이다. 복소 다항함수의 미분계수는 [[complex-derivative-rules|복소 미분 법칙]]의 (4)의 (iii)으로 계산한다. 각 경우에 $q$는 [[polynomial-function|다항함수]]이고, 그 차수는 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 것이다.

**1의 증명.** $p(x) = 1$, $q(x) = (x^2 + 1)(x^2 + 4) = x^4 + 5x^2 + 4$이다. 모든 실수에서 $x^2 \ge 0$이므로 $q(x) \ge 4 > 0$이고, $\deg q = 4 \ge 0 + 2$이다. 모든 복소수 $z$에서 $Q(z) = (z - i)(z + i)(z - 2i)(z + 2i)$이므로 $Z = \{i, -i, 2i, -2i\}$이고 $Z_+ = \{i, 2i\}$이다. $Q'(z) = 4z^3 + 10z$이므로 $Q'(i) = 6i$, $Q'(2i) = -12i$이고, 둘 다 $0$이 아니다. 유리함수 항목의 (4)를 $g = 1$로 쓰면
$$
\begin{aligned}
\operatorname{Res}\Bigl(\frac{P}{Q}, i\Bigr) &= \frac{1}{6i}, \\
\operatorname{Res}\Bigl(\frac{P}{Q}, 2i\Bigr) &= \frac{1}{-12i}
\end{aligned}
$$
이고, 유리함수 항목의 (3)에 의해 적분은 $2\pi i\bigl(\frac{1}{6i} - \frac{1}{12i}\bigr) = 2\pi i \cdot \frac{1}{12i} = \frac{\pi}{6}$이다.

**2의 증명.** $p(x) = x^2$이고 $q$는 (1)의 것이다. $\deg q = 4 \ge 2 + 2$이다. (1)의 $Q'$으로
$$
\begin{aligned}
\operatorname{Res}\Bigl(\frac{P}{Q}, i\Bigr) &= \frac{i^2}{6i} = -\frac{1}{6i}, \\
\operatorname{Res}\Bigl(\frac{P}{Q}, 2i\Bigr) &= \frac{(2i)^2}{-12i} = \frac{1}{3i}
\end{aligned}
$$
이고, 적분은 $2\pi i\bigl(-\frac{1}{6i} + \frac{1}{3i}\bigr) = \frac{\pi}{3}$이다.

**3의 증명.** $p(x) = 1$, $q(x) = x^2 + x + 1 = (x + \frac{1}{2})^2 + \frac{3}{4}$이므로 모든 실수에서 $q(x) \ge \frac{3}{4} > 0$이고 $\deg q = 2$이다. $w_\pm = (-1 \pm \sqrt{3}\,i)/2$로 두면 $w_+ + w_- = -1$, $w_+ w_- = 1$이므로 모든 복소수 $z$에서 $Q(z) = (z - w_+)(z - w_-)$이고, $Z = \{w_+, w_-\}$이며 $\operatorname{Im} w_+ = \sqrt{3}/2 > 0 > \operatorname{Im} w_-$이므로 $Z_+ = \{w_+\}$이다. $Q'(w_+) = 2w_+ + 1 = \sqrt{3}\,i \ne 0$이므로 유리함수 항목의 (4)에 의해 $\operatorname{Res}(P/Q, w_+) = 1/(\sqrt{3}\,i)$이고, 적분은 $2\pi i/(\sqrt{3}\,i) = 2\pi/\sqrt{3}$이다.

**4의 증명.** $p(x) = 1$, $q(x) = (x^2 + 1)^3$이므로 모든 실수에서 $q(x) \ge 1$이고 $\deg q = 6$이다. 모든 복소수 $z$에서 $Q(z) = (z - i)^3(z + i)^3$이므로 $Z = \{i, -i\}$이고 $Z_+ = \{i\}$이다. $G = \mathbb{C} - \{-i\}$로 두면 [[isolated-singularity|고립 특이점]]의 (6)에 의해 $G$는 $i$를 원소로 갖는 열린집합이고 $G - \{i\} = \mathbb{C} - Z$이며, $\operatorname{Res}(P/Q, i)$는 $P/Q$를 $G - \{i\}$ 위의 함수로 본 유수이다. $z$에서의 값이 $(z + i)^{-3}$인 함수 $h : G \to \mathbb{C}$는 복소 미분 법칙의 (4)의 (ii)와 (5)(연쇄법칙, 안쪽 함수 $z + i$)에 의해 정칙함수이고, 모든 $z \in G$에서
$$
\begin{aligned}
h'(z) &= -3(z + i)^{-4}, \\
h''(z) &= 12(z + i)^{-5}
\end{aligned}
$$
이다. $G - \{i\}$의 모든 $z$에서 $P(z)/Q(z) = h(z)/(z - i)^3$이므로, [[computing-residues|유수의 계산]]의 (1)을 $m = 3$으로 쓰면
$$
\begin{aligned}
\operatorname{Res}\Bigl(\frac{P}{Q}, i\Bigr) &= \frac{h''(i)}{2!} = \frac{12}{2\,(2i)^5} \\
&= \frac{6}{32i} = \frac{3}{16i}
\end{aligned}
$$
이다($(2i)^5 = 32i$). 유리함수 항목의 (3)에 의해 적분은 $2\pi i \cdot \frac{3}{16i} = \frac{3\pi}{8}$이다.

**5의 증명.** $p(x) = 1$, $q(x) = x^2 + 4 \ge 4$이고 $\deg q = 2$이다. $Q(z) = (z - 2i)(z + 2i)$이므로 $Z_+ = \{2i\}$이고 $Q'(2i) = 4i \ne 0$이다. $g$를 $z$에서의 값이 $\exp(iz)$인 정함수라 하면(코사인 항목의 (1)), 유리함수 항목의 (4)에 의해
$$
\begin{aligned}
\operatorname{Res}\Bigl(\frac{gP}{Q}, 2i\Bigr) &= \frac{\exp(i \cdot 2i)}{4i} \\
&= \frac{\exp(-2)}{4i}
\end{aligned}
$$
이다. 여기서 [[cosine-and-sine|코사인과 사인]]의 (5)와 (2)에 의해 복소 지수함수의 실수 $-2$에서의 값은 실수의 지수함수의 값 $\exp(-2)$를 $\iota$로 옮긴 것이다. 코사인 항목의 (2)를 $k = 1$로 쓰면 $2\pi i \cdot \exp(-2)/(4i) = \frac{\pi}{2}\exp(-2)$는 실수인 복소수이므로, 그 실수부가 코사인 쪽의 적분이고 허수부 $0$이 사인 쪽의 적분이다.

**6의 증명.** $p(x) = 1$, $q(x) = x^2 + 1 \ge 1$, $\deg q = 2$이고, $Z_+ = \{i\}$, $Q'(i) = 2i \ne 0$이다. $g$를 $z$에서의 값이 $\exp(2iz)$인 정함수라 하면 유리함수 항목의 (4)에 의해 $\operatorname{Res}(gP/Q, i) = \exp(2i \cdot i)/(2i) = \exp(-2)/(2i)$이고, 코사인 항목의 (2)를 $k = 2$로 쓰면 $2\pi i \cdot \exp(-2)/(2i) = \pi\exp(-2)$이므로 (5)와 같이 결론을 얻는다. $\blacksquare$
:::

## 예시와 반례

:::counterexample[차수의 차가 0 인 x²/(x² + 1)]
$p(x) = x^2$, $q(x) = x^2 + 1$이면 $\deg q = \deg p$라 유리함수 항목의 (3)의 가정이 성립하지 않습니다. $|x| \ge 1$이면 $x^2 + 1 \le 2x^2$이므로 $x^2/(x^2 + 1) \ge 1/2$이고, [[p-integrals]]의 (1)을 지수 $0$으로 쓰면 $x^{-0} = 1$([[real-power]]의 (1))의 $[1, \infty)$ 위의 이상적분은 수렴하지 않고, [[properties-of-improper-integrals|이상적분의 성질]]의 (1)에 의해 값이 $1/2$인 상수함수의 이상적분도 수렴하지 않으므로 [[comparison-test-for-improper-integrals|비교 판정법]]의 (1)의 (ii)에 의해 $\int_1^\infty x^2/(x^2 + 1)\,dx$도 $\infty$로 발산합니다. $\mathbb{R}$ 위의 이상적분이 수렴한다면 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 (1)에 의해 나누는 점 $1$에서 $\int_1^\infty$도 수렴해야 하므로, $\mathbb{R}$ 위의 이상적분은 발산합니다. 그런데 공식을 그대로 쓰면 $\operatorname{Res}(z^2/(z^2 + 1), i) = i^2/(2i) = i/2$이고 $2\pi i \cdot i/2 = -\pi$가 되어, 모든 값이 양수인 함수의 적분이 음수로 나옵니다.
:::

## 확인 질문

:::check[(1)과 (2)의 피적분함수를 더하면 무엇의 적분이 되는가?]
$(1 + x^2)/((x^2 + 1)(x^2 + 4)) = 1/(x^2 + 4)$이므로, [[properties-of-improper-integrals|이상적분의 성질]]의 (6)의 (i)에 의해 $\int_{-\infty}^{\infty} (x^2 + 4)^{-1}\,dx = \pi/6 + \pi/3 = \pi/2$입니다. 유리함수 항목으로 직접 계산해도 $2\pi i \cdot \frac{1}{4i} = \frac{\pi}{2}$로 같습니다.
:::

:::check[(6)에서 진동수 2 를 −2 로 바꾸면 코사인 쪽의 적분은?]
[[fourier-type-integrals-by-residues|exp(ikx) 를 곱한 적분]]의 (3)에 의해 $\cos(-2x) = \cos(2x)$이므로 같은 값 $\pi\exp(-2)$입니다. 위 반평면의 유수로 $\exp(-2iz)$를 그대로 쓰면 $\pi\exp(2)$가 나오는데, 이것은 틀린 값입니다.
:::
