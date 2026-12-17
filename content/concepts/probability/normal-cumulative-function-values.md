---
title: 표준정규 누적함수의 값 어림
title_en: Bounds for Values of the Standard Normal Cumulative Distribution Function
aliases: [Φ(1) 의 어림, Φ(2) 와 Φ(3) 의 꼬리, "2/3 < Φ(1) − Φ(−1) < 3/4", values of the standard normal distribution function, normal table values]
kind: proposition
field: probability
msc: ["60E05", "26D15"]
level: undergrad
summary: "π 의 어림 3 < π < 16/5 로 39/100 < 1/√(2π) < 5/12 이다. 멱급수의 부분합으로 Φ(1) 을 폭이 1/(42240√(2π)) < 10⁻⁵ 인 두 수 사이에 넣고, 2/3 < Φ(1) − Φ(−1) < 3/4 를 얻는다. 가우스 꼬리의 어림과 지수함수의 부분합으로 1 − Φ(2) < 1/32, 1 − Φ(3) < 1/600 이고, 따라서 Φ(2) − Φ(−2) > 15/16, Φ(3) − Φ(−3) > 299/300 이다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, exponential-function, laws-of-exponential-function, exponential-power-series, trigonometric-values-and-pi-estimates, standard-normal-density, standard-normal-cumulative-function, gaussian-tail-bounds, power-series-of-normal-cumulative-function]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "9.1 Central Limit Theorem for Bernoulli Trials, Figure 9.4 p.331 (prob.txt 16730–16755줄)과 그 앞 문단 p.330 (16697–16709줄); 8.2 Law of Large Numbers for Continuous Random Variables, 연습문제 5 p.321 (16289–16298줄); Appendix A, Normal distribution table p.500 (25194–25240줄); 5.2 Important Densities, Example 5.8 p.214–215 (10833–10867줄); 9.1절 Theorem 9.1 뒤 문단 p.328 (16603–16607줄)"
    checked: original
    note: "출처 Figure 9.4 는 0 부터 z 까지의 표준정규 밀도 아래 넓이 NA(0, z) 를 넷째 자리까지 적은 표이고, z = 1, 2, 3 에서 .3413, .4772, .4987 이다(p.331). 이 수들은 Φ(z) − 1/2 와 같은 넓이이다. 같은 절은 그 넓이를 적분할 간단한 방법이 없어 표나 수치 적분 프로그램을 쓴다고 하고, 대칭으로 −2 와 3 사이의 넓이를 0 부터 2 까지와 0 부터 3 까지의 넓이의 합으로 구한다고 적는다(p.330). 확인 질문 'Φ(3) − Φ(−2) 는 어느 범위에 있는가?'는 같은 넓이를 묻는다. 연습문제 8.2.5 (b)는 −1 과 1, −2 와 2, −3 과 3 사이의 넓이를 .6827, .9545, .9973 이라 적고 Appendix A 의 표를 가리킨다(p.321). 이 항목의 (3), (4), (5)는 그 세 넓이에 대한 부등식이다. Appendix A 는 같은 넓이를 소수 둘째 자리의 z 마다 적은 더 큰 표이다(p.500). 5.2절 Example 5.8 은 (4)의 Φ(2) − Φ(−2) 와 같은 넓이를 표의 값 F_Z(2) = .9772, F_Z(−2) = .0228 로 .9544 라 적는다(p.215). 반례 '(1)의 어림만으로는 Φ(1) 의 소수 둘째 자리가 정해지지 않는다'가 다루는 1/√(2π) 를 출처는 Theorem 9.1 뒤에서 .3989… 로 적는다(p.328)."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 꼬리 어림과 Phi(1) 의 분수 끼우기를 수치로 확인"
---

:::statement
표준정규 밀도함수 $\varphi$는 [[standard-normal-density|표준정규 밀도함수]]의 것이고, 표준정규 누적함수 $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이다. 부분합 $A_N(x)$와 $w_k(x)$는 [[power-series-of-normal-cumulative-function|표준정규 누적함수의 멱급수]]의 것이고, 원주율 $\pi$는 [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 것이다.

다음이 성립한다.

1. ($1/\sqrt{2\pi}$의 어림)
   $$
   \frac{39}{100} < \frac{1}{\sqrt{2\pi}} < \frac{5}{12}
   $$
   이다.
2. ($\Phi(1)$의 두 끝) $A_5(1) \le \Phi(1) \le A_4(1)$이고,
   $$
   \begin{aligned}
   A_4(1) &= \frac{1}{2} + \frac{103499}{120960}\cdot\frac{1}{\sqrt{2\pi}}, \\
   A_5(1) &= \frac{1}{2} + \frac{455383}{532224}\cdot\frac{1}{\sqrt{2\pi}}
   \end{aligned}
   $$
   이다. 두 끝의 차는 $1/(42240\sqrt{2\pi})$이고 $10^{-5}$보다 작다.
3. ($-1$과 $1$ 사이)
   $$
   \frac{2}{3} < \Phi(1) - \Phi(-1) < \frac{3}{4}
   $$
   이다.
4. ($2$에서의 꼬리) $0 < 1 - \Phi(2) < 1/32$이고 $15/16 < \Phi(2) - \Phi(-2) < 1$이다.
5. ($3$에서의 꼬리) $0 < 1 - \Phi(3) < 1/600$이고 $299/300 < \Phi(3) - \Phi(-3) < 1$이다.
:::

:::english
The standard normal density function $\varphi$ and the standard normal cumulative distribution function $\Phi$ are those of the entries on them. The partial sums $A_N(x)$ and the numbers $w_k(x)$ are those of the entry on the power series of the standard normal cumulative distribution function, and $\pi$ is that of the entry on special values of trigonometric functions and bounds for $\pi$.

The following hold.

1. (Bounds for $1/\sqrt{2\pi}$)
   $$
   \frac{39}{100} < \frac{1}{\sqrt{2\pi}} < \frac{5}{12}.
   $$
2. (Two bounds for $\Phi(1)$) $A_5(1) \le \Phi(1) \le A_4(1)$, where
   $$
   \begin{aligned}
   A_4(1) &= \frac{1}{2} + \frac{103499}{120960}\cdot\frac{1}{\sqrt{2\pi}}, \\
   A_5(1) &= \frac{1}{2} + \frac{455383}{532224}\cdot\frac{1}{\sqrt{2\pi}}.
   \end{aligned}
   $$
   The difference of the two bounds is $1/(42240\sqrt{2\pi})$, which is less than $10^{-5}$.
3. (Between $-1$ and $1$)
   $$
   \frac{2}{3} < \Phi(1) - \Phi(-1) < \frac{3}{4}.
   $$
4. (The tail at $2$) $0 < 1 - \Phi(2) < 1/32$ and $15/16 < \Phi(2) - \Phi(-2) < 1$.
5. (The tail at $3$) $0 < 1 - \Phi(3) < 1/600$ and $299/300 < \Phi(3) - \Phi(-3) < 1$.
:::

## 직관

$\Phi(x)$는 기본 함수로 쓸 수 없는 적분이어서, 값은 어림으로 구합니다. 앞의 두 항목이 두 가지 도구를 줍니다. $0$ 근처에서는 멱급수의 부분합이 $\Phi(x)$를 위아래에서 번갈아 끼우고, 큰 $x$에서는 꼬리 $1 - \Phi(x)$가 $\varphi(x)/x$보다 작습니다. 이 항목은 $x = 1$에 앞의 것을, $x = 2, 3$에 뒤의 것을 써서 구체적인 유리수 부등식을 얻습니다.

남는 어려움은 상수 $1/\sqrt{2\pi}$입니다. 모든 값이 이 상수를 곱한 꼴이어서, $\pi$를 얼마나 정확히 아느냐가 어림의 정확도를 정합니다. 이 사이트에 있는 $\pi$의 어림은 $3 < \pi < 16/5$이므로 $1/\sqrt{2\pi}$는 $39/100$과 $5/12$ 사이로만 정해집니다((1)). 그래서 (2)는 $1/\sqrt{2\pi}$를 남긴 꼴로 적고, (3)–(5)처럼 $1/\sqrt{2\pi}$를 지운 부등식은 그 폭이 허락하는 만큼만 날카롭습니다.

## 증명

:::idea
(1)은 $\pi$의 어림을 제곱근으로 옮긴 것이다. (2)는 멱급수 항목의 (3)을 $x = 1$, $N = 4$에 쓰고 분수를 계산한다. (3)은 대칭 $\Phi(-1) = 1 - \Phi(1)$과 (1), (2)에서 나온다. (4), (5)는 꼬리의 위 끝 $\varphi(x)/x$에 지수함수의 부분합으로 얻는 $\exp(2) \ge 7$, $\exp(9/2) \ge 86$을 넣는다.
:::

:::hint
$\Phi(x) - \Phi(-x) = 1 - 2\bigl(1 - \Phi(x)\bigr)$이므로 $1 - \Phi(x)$의 위 끝이 곧 $\Phi(x) - \Phi(-x)$의 아래 끝을 줍니다.
:::

:::proof
"누적 (3)"처럼 쓴 것은 [[standard-normal-cumulative-function|표준정규 누적함수]]의 번호이고, "꼬리 (2)"는 [[gaussian-tail-bounds|가우스 꼬리의 어림]]의, "멱급수 (3)"은 [[power-series-of-normal-cumulative-function|표준정규 누적함수의 멱급수]]의, "지수 급수 (3)"은 [[exponential-power-series|지수함수의 멱급수]]의, "지수 법칙 (2)"는 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의, "제곱근 (2)"는 [[square-root-exists|제곱근의 존재]]의 번호이다. 아래에서 $\kappa = 1/\sqrt{2\pi}$로 둔다. 이 글자는 이 증명 안에서만 쓴다.

**1의 증명.** [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)에 의해 $3 < \pi < 16/5$이므로 $6 < 2\pi < 32/5$이고, 역수를 취해 $5/32 < 1/(2\pi) < 1/6$이다. 실수의 계산으로 $(39/100)^2 = 1521/10000$이고 $1521 \cdot 32 = 48672 < 50000 = 5 \cdot 10000$이므로 $(39/100)^2 < 5/32$이다. 또 $(5/12)^2 = 25/144$이고 $6 \cdot 25 = 150 > 144$이므로 $1/6 < (5/12)^2$이다. 따라서
$$
\Bigl(\frac{39}{100}\Bigr)^2 < \frac{1}{2\pi} < \Bigl(\frac{5}{12}\Bigr)^2
$$
이다. 제곱근 (2)의 $\sqrt{ab} = \sqrt{a}\sqrt{b}$를 $a = 2\pi$, $b = 1/(2\pi)$에 쓰면 $\sqrt{2\pi}\,\sqrt{1/(2\pi)} = \sqrt{1} = 1$이므로 $\sqrt{1/(2\pi)} = \kappa$이다. 제곱근 (2)의 "$a < b$인 것은 정확히 $\sqrt{a} < \sqrt{b}$일 때"와 $\sqrt{aa} = a$를 위 부등식에 쓰면 $39/100 < \kappa < 5/12$이다.

**2의 증명.** $x = 1$이면 $0 \le x$이고 $x^2 = 1 \le 6$이므로 멱급수 (3)을 쓸 수 있다. $N = 4$는 짝수이므로 $A_5(1) \le \Phi(1) \le A_4(1)$이다. $w_k(1) = 1/\bigl(2^k\,k!\,(2k + 1)\bigr)$이므로
$$
\begin{aligned}
w_0(1) &= 1, \quad w_1(1) = \frac{1}{6}, \\
w_2(1) &= \frac{1}{40}, \quad w_3(1) = \frac{1}{336}, \\
w_4(1) &= \frac{1}{3456}, \quad w_5(1) = \frac{1}{42240}
\end{aligned}
$$
이다. 실수의 계산으로
$$
\begin{aligned}
1 - \frac{1}{6} + \frac{1}{40} - \frac{1}{336}& \\
+ \frac{1}{3456} &= \frac{103499}{120960}, \\
\frac{103499}{120960} - \frac{1}{42240} &= \frac{455383}{532224}
\end{aligned}
$$
이고(첫째 줄은 공통분모 $120960 = 2^7 \cdot 3^3 \cdot 5 \cdot 7$로, 둘째 줄은 공통분모 $532224 = 2^8 \cdot 3^3 \cdot 7 \cdot 11$로 맞춘다), $A_N(1)$의 정의에 넣으면 진술의 두 식을 얻는다. 두 끝의 차는 $A_4(1) - A_5(1) = \kappa\,w_5(1) = \kappa/42240$이다. (1)에 의해 이 수는 $(5/12)/42240 = 5/506880$보다 작고, $5 \cdot 100000 = 500000 < 506880$이므로 $10^{-5}$보다 작다.

**3의 증명.** 누적 (3)에 의해 $\Phi(-1) = 1 - \Phi(1)$이므로 $\Phi(1) - \Phi(-1) = 2\Phi(1) - 1$이다. (2)에 의해
$$
\begin{aligned}
2\kappa\cdot\frac{455383}{532224} &\le 2\Phi(1) - 1 \\
&\le 2\kappa\cdot\frac{103499}{120960}
\end{aligned}
$$
이다. 아래 끝: (1)의 $39/100 < \kappa$와 $0 < 455383/532224$로 $2\kappa\cdot 455383/532224 > (78/100)(455383/532224) = 5919979/8870400$이고, $2/3 = 5913600/8870400$이므로 이 수는 $2/3$보다 크다. 위 끝: (1)의 $\kappa < 5/12$로 $2\kappa\cdot 103499/120960 < (5/6)(103499/120960) = 103499/145152$이고, $4 \cdot 103499 = 413996 < 435456 = 3 \cdot 145152$이므로 이 수는 $3/4$보다 작다.

**4의 증명.** 누적 (5)에 의해 $\Phi(2) < 1$이므로 $0 < 1 - \Phi(2)$이다. 꼬리 (2)를 $x = 2$에 쓰면 $1 - \Phi(2) \le \varphi(2)/2$이고, 표준정규 밀도함수의 정의에 의해 $\varphi(2) = \kappa\exp(-2)$이다. 지수 급수 (3)을 $x = 2$, $N = 4$에 쓰면
$$
\begin{aligned}
\exp(2) &\ge 1 + 2 + \frac{4}{2} + \frac{8}{6} + \frac{16}{24} \\
&= 7
\end{aligned}
$$
이고, 지수 법칙 (2)에 의해 $\exp(-2) = \exp(2)^{-1} \le 1/7$이다. (1)과 함께
$$
\begin{aligned}
1 - \Phi(2) &\le \frac{\kappa}{2}\exp(-2) \\
&< \frac{5}{12}\cdot\frac{1}{2}\cdot\frac{1}{7} = \frac{5}{168}
\end{aligned}
$$
이고, $5 \cdot 32 = 160 < 168$이므로 $5/168 < 1/32$이다. 누적 (3)에 의해 $\Phi(-2) = 1 - \Phi(2)$이므로 $\Phi(2) - \Phi(-2) = 1 - 2\bigl(1 - \Phi(2)\bigr)$이고, 방금 보인 $0 < 1 - \Phi(2) < 1/32$에 의해 이 수는 $1 - 1/16 = 15/16$보다 크고 $1$보다 작다.

**5의 증명.** (4)의 증명과 같다. 누적 (5)에 의해 $0 < 1 - \Phi(3)$이다. 꼬리 (2)를 $x = 3$에 쓰면 $1 - \Phi(3) \le \varphi(3)/3 = (\kappa/3)\exp(-9/2)$이다. 지수 급수 (3)을 $x = 9/2$, $N = 8$에 쓰면, $n = 0, 1, \dots, 8$에서 $(9/2)^n/n!$이 차례로
$$
\begin{aligned}
&1, \ \frac{9}{2}, \ \frac{81}{8}, \ \frac{243}{16}, \ \frac{2187}{128}, \ \frac{19683}{1280}, \\
&\frac{59049}{5120}, \ \frac{531441}{71680}, \ \frac{4782969}{1146880}
\end{aligned}
$$
이고 그 합은 $99082729/1146880$이므로 $\exp(9/2) \ge 99082729/1146880$이다. $86 \cdot 1146880 = 98631680 < 99082729$이므로 $\exp(9/2) > 86$이고, 지수 법칙 (2)에 의해 $\exp(-9/2) = \exp(9/2)^{-1} < 1/86$이다. (1)과 함께
$$
1 - \Phi(3) < \frac{5}{12}\cdot\frac{1}{3}\cdot\frac{1}{86} = \frac{5}{3096}
$$
이고, $5 \cdot 600 = 3000 < 3096$이므로 $5/3096 < 1/600$이다. 누적 (3)에 의해 $\Phi(3) - \Phi(-3) = 1 - 2\bigl(1 - \Phi(3)\bigr)$이고, $0 < 1 - \Phi(3) < 1/600$에 의해 이 수는 $1 - 1/300 = 299/300$보다 크고 $1$보다 작다.
:::

## 예시와 반례

:::example[표의 세 값과 견주기]
Grinstead 와 Snell 의 표는 $0$부터 $z$까지의 넓이 $\Phi(z) - 1/2$를 $z = 1, 2, 3$에서 $.3413$, $.4772$, $.4987$로 적습니다. 수치 계산으로 $1/\sqrt{2\pi} \approx 0.398942$를 넣으면 (2)의 두 끝은 $A_5(1) \approx 0.8413441$, $A_4(1) \approx 0.8413536$이어서 $\Phi(1) - 1/2$는 $0.34134$와 $0.34136$ 사이에 있고, 표의 $.3413$과 맞습니다. (4)와 (5)는 $\Phi(2) - 1/2 > 1/2 - 1/32 = 0.46875$, $\Phi(3) - 1/2 > 1/2 - 1/600 \approx 0.49833$을 줍니다. 표의 $.4772$, $.4987$보다 작은 아래 끝이고, 실제 꼬리는 $1 - \Phi(2) \approx 0.02275$, $1 - \Phi(3) \approx 0.00135$입니다.
:::

:::counterexample[(1)의 어림만으로는 Φ(1) 의 소수 둘째 자리가 정해지지 않는다]
(2)의 두 끝은 소수 다섯째 자리 아래에서만 다르지만, 그 값에는 $1/\sqrt{2\pi}$가 곱해져 있습니다. (1)의 $39/100 < 1/\sqrt{2\pi} < 5/12$만 쓰면 $\Phi(1)$은
$$
\begin{aligned}
\frac{1}{2} + \frac{39}{100}\cdot\frac{455383}{532224} &\approx 0.83369, \\
\frac{1}{2} + \frac{5}{12}\cdot\frac{103499}{120960} &\approx 0.85652
\end{aligned}
$$
사이에 있다는 것까지만 알 수 있고, 이 두 수는 소수 둘째 자리가 $3$과 $5$로 다릅니다. 그래서 (2)는 $1/\sqrt{2\pi}$를 남긴 꼴로 적습니다. 소수 넷째 자리까지 정하려면 $\pi$를 더 정확히 어림해야 합니다.
:::

## 역사와 맥락

$\Phi$의 값은 오랫동안 표로 쓰였습니다. Grinstead 와 Snell 의 교과서도 표준정규 밀도의 적분을 간단히 계산할 방법이 없다고 하며, 넓이를 넷째 자리까지 적은 표를 본문(Figure 9.4)과 부록에 싣고 표나 수치 적분 프로그램을 쓰라고 합니다. 같은 책의 연습문제는 $-1$과 $1$, $-2$와 $2$, $-3$과 $3$ 사이의 넓이를 $.6827$, $.9545$, $.9973$으로 적고, 그것을 체비쇼프 부등식의 어림과 견주게 합니다. 이 항목의 (3)–(5)는 그 세 넓이를 수치 적분 없이, 이 사이트의 항목만으로 유리수 사이에 넣은 것입니다.

## 확인 질문

:::check[A_5(1) 과 A_6(1) 가운데 어느 쪽이 Φ(1) 보다 큰가?]
$N = 5$는 홀수이므로 [[power-series-of-normal-cumulative-function|표준정규 누적함수의 멱급수]]의 (3)에 의해 $A_5(1) \le \Phi(1) \le A_6(1)$입니다. $A_6(1)$이 큰 쪽이고, 두 수의 차는 $w_6(1)/\sqrt{2\pi} = 1/(599040\sqrt{2\pi})$입니다. (1)에 의해 이 수는 $5/7188480$보다 작아서 $10^{-6}$보다 작습니다.
:::

:::check[Φ(3) − Φ(−2) 는 어느 범위에 있는가?]
[[standard-normal-cumulative-function|표준정규 누적함수]]의 (3)에 의해 $\Phi(-2) = 1 - \Phi(2)$이므로 $\Phi(3) - \Phi(-2) = 1 - \bigl(1 - \Phi(3)\bigr) - \bigl(1 - \Phi(2)\bigr)$입니다. (4)와 (5)에 의해 이 수는 $1 - 1/600 - 1/32 = 2321/2400$보다 크고 $1$보다 작습니다. 수치로는 $\Phi(3) - \Phi(-2) \approx 0.97590$입니다.
:::
