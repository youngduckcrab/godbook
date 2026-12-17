---
title: 월리스 적분의 계산 예
title_en: Examples of Computing Wallis Integrals
aliases: [월리스 적분의 예, 월리스 곱으로 π 어림하기]
kind: proposition
field: real-analysis
msc: ["26A42", "40A20"]
level: undergrad
summary: W_2 부터 W_7 까지의 값, (cos t)^4 와 (sin t)^2 (cos t)^2 의 0 부터 π/2 까지의 적분, n = 5 에서 중심 이항계수 C(10, 5) = 252 의 월리스 어림, 월리스 곱의 다섯째 항으로 얻는 π 의 어림 131072/43659 ≤ π ≤ 524288/160083 을 계산한다.
requires: [real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, definition-of-pi, trigonometric-values-and-pi-estimates, cosine-and-sine, linearity-of-the-integral, factorial, factorial-from-zero, binomial-coefficient, wallis-integrals, values-of-wallis-integrals, wallis-product, central-binomial-coefficient-and-wallis]
proof: full
sources:
  - ref: cerf-revisiting-de-moivre-laplace
    loc: "2.5 Avoiding Stirling's formula, 식 (48), (50), (51), p.10"
    checked: original
    note: "(1)의 값은 출처의 점화식 (48)과 닫힌 꼴 (50), (51)에 n = 1, 2, 3 을 넣은 것이다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "3.2 Combinations, Figure 3.3 Pascal's triangle, p.94 (prob.txt 4800–4803줄)과 연습문제 14, p.115"
    checked: original
    note: "출처의 연습문제 14 는 공정한 동전을 2n 번 던져 앞면이 정확히 n 번 나올 확률 b(2n, .5, n) 을 1/√(πn) 과 n = 10 부터 25 까지 비교하게 한다. (3)은 같은 대상 C(2n, n)/4ⁿ 을 n = 5 에서 중심 이항계수의 월리스 어림으로 끼운 것이다. (3)의 C(10, 5) = 252 는 3.2절 Figure 3.3 의 파스칼 삼각형(p.94)의 n = 10 인 줄에 있다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토. 지휘자가 W_n² 의 양쪽 어림(n = 0–3, 7), 중심 이항계수의 월리스 어림(n = 1, 2, 5, 10), w_5 의 π 어림을 다시 계산하고 세 출처에 cos 가 나오지 않음을 확인했다"
updated: 2026-12-17
---

:::statement
월리스 적분 $W_n$은 [[wallis-integrals|월리스 적분]]의 것이고, 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이며, 수 $w_n$은 [[wallis-product|월리스 곱]]의 것이다.

다음이 성립한다.

1. (처음 몇 값)
   $$
   \begin{gathered}
   W_2 = \frac{\pi}{4}, \quad W_3 = \frac{2}{3}, \\
   W_4 = \frac{3\pi}{16}, \quad W_5 = \frac{8}{15}, \\
   W_6 = \frac{5\pi}{32}, \quad W_7 = \frac{16}{35}
   \end{gathered}
   $$
   이다.
2. (코사인이 섞인 적분)
   $$
   \begin{aligned}
   \int_0^{\pi/2} (\cos t)^4\,dt &= \frac{3\pi}{16}, \\
   \int_0^{\pi/2} (\sin t)^2 (\cos t)^2\,dt &= \frac{\pi}{16}
   \end{aligned}
   $$
   이다.
3. ($n = 5$의 중심 이항계수) $C(10, 5) = 252$이고
   $$
   \frac{1024}{\sqrt{5.5\,\pi}} \le 252 \le \frac{1024}{\sqrt{5\pi}}
   $$
   이다.
4. ($\pi$의 어림) $w_5 = 65536/43659$이고
   $$
   \frac{131072}{43659} \le \pi \le \frac{524288}{160083}
   $$
   이다. 왼쪽 끝은 $3$보다 크다.
:::

:::english
The Wallis integral $W_n$ is that of the entry on Wallis integrals, the binomial coefficient $C(n, k)$ is that of the entry on binomial coefficients, and the number $w_n$ is that of the entry on the Wallis product.

The following hold.

1. (First few values)
   $$
   \begin{gathered}
   W_2 = \frac{\pi}{4}, \quad W_3 = \frac{2}{3}, \\
   W_4 = \frac{3\pi}{16}, \quad W_5 = \frac{8}{15}, \\
   W_6 = \frac{5\pi}{32}, \quad W_7 = \frac{16}{35} .
   \end{gathered}
   $$
2. (Integrals involving cosine)
   $$
   \begin{aligned}
   \int_0^{\pi/2} (\cos t)^4\,dt &= \frac{3\pi}{16}, \\
   \int_0^{\pi/2} (\sin t)^2 (\cos t)^2\,dt &= \frac{\pi}{16} .
   \end{aligned}
   $$
3. (Central binomial coefficient for $n = 5$) $C(10, 5) = 252$ and
   $$
   \frac{1024}{\sqrt{5.5\,\pi}} \le 252 \le \frac{1024}{\sqrt{5\pi}} .
   $$
4. (Bounds for $\pi$) $w_5 = 65536/43659$ and
   $$
   \frac{131072}{43659} \le \pi \le \frac{524288}{160083} .
   $$
   The left-hand end is greater than $3$.
:::

## 직관

월리스 적분의 계산은 처음 두 값 $W_0 = \pi/2$, $W_1 = 1$에서 점화식 $W_n = \frac{n-1}{n}W_{n-2}$로 두 칸씩 나아가는 것이 전부입니다. 짝수 첨자는 $\pi/2$에서, 홀수 첨자는 $1$에서 출발하므로 짝수 첨자에만 $\pi$가 남습니다. 사인과 코사인의 거듭제곱이 섞인 적분도 $(\cos t)^2 = 1 - (\sin t)^2$로 사인의 거듭제곱으로 바꾸면 월리스 적분의 합으로 계산됩니다.

(4)는 월리스 곱이 $\pi$를 어떻게 잡아내는지 보여 줍니다. $w_5$는 유리수이고 $\pi/2$보다 조금 작으며, 모자라는 비율이 많아야 $1/12$이므로 $\pi$가 두 유리수 사이에 갇힙니다. 왼쪽 끝은 약 $3.0022$, 오른쪽 끝은 약 $3.2751$입니다.

## 증명

:::idea
(1)은 월리스 적분의 점화식, (2)는 코사인 꼴과 $(\cos t)^2 = 1 - (\sin t)^2$, (3)은 계승 꼴과 중심 이항계수의 월리스 어림, (4)는 월리스 곱의 점화식과 $\pi$의 어림을 그대로 계산한다.
:::

:::proof
"월리스 (4)"처럼 쓴 것은 [[wallis-integrals|월리스 적분]]의 번호이고, "값 (3)"은 [[values-of-wallis-integrals|월리스 적분의 값]]의 번호, "월리스 곱 (5)"는 [[wallis-product|월리스 곱]]의 번호이다. 분수의 계산은 [[real-number-arithmetic]]의 법칙으로 한다.

**1의 증명.** 월리스 (1)의 $W_0 = \pi/2$, $W_1 = 1$에서 월리스 (4)의 $W_n = \frac{n-1}{n}W_{n-2}$를 $n = 2, 3, 4, 5, 6, 7$에 차례로 쓰면
$$
\begin{aligned}
W_2 &= \tfrac{1}{2} \cdot \tfrac{\pi}{2} = \tfrac{\pi}{4}, \\
W_3 &= \tfrac{2}{3} \cdot 1 = \tfrac{2}{3}, \\
W_4 &= \tfrac{3}{4} \cdot \tfrac{\pi}{4} = \tfrac{3\pi}{16}, \\
W_5 &= \tfrac{4}{5} \cdot \tfrac{2}{3} = \tfrac{8}{15}, \\
W_6 &= \tfrac{5}{6} \cdot \tfrac{3\pi}{16} = \tfrac{5\pi}{32}, \\
W_7 &= \tfrac{6}{7} \cdot \tfrac{8}{15} = \tfrac{16}{35}
\end{aligned}
$$
이다.

**2의 증명.** 월리스 (2)를 $n = 4$에 쓰면 첫째 적분은 $W_4 = 3\pi/16$이다. [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $(\cos t)^2 = 1 - (\sin t)^2$이므로 $(\sin t)^2(\cos t)^2 = (\sin t)^2 - (\sin t)^4$이다. 월리스 (1)에 의해 두 함수는 $[0, \pi/2]$에서 리만 적분가능하고, [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 둘째 적분은 $W_2 - W_4 = \frac{\pi}{4} - \frac{3\pi}{16} = \frac{\pi}{16}$이다.

**3의 증명.** 값 (3)에 의해 $(5!)^2\,C(10, 5) = 10!$이다. [[factorial|계승]]의 계산으로 $5! = 120$, $10! = 3628800$이고([[factorial-from-zero|0부터의 계승]]의 (1)을 되풀이한다), $120^2 = 14400$이므로 $C(10, 5) = 3628800/14400 = 252$이다. 거듭제곱의 정의로 $4^5 = 1024$이다. [[central-binomial-coefficient-and-wallis|중심 이항계수의 월리스 어림]]의 (1)의 둘째 꼴을 $n = 5$에 쓰면 $n + \frac{1}{2} = 5.5$이므로 (3)의 부등식이다.

**4의 증명.** 월리스 곱의 정의에서 $w_5 = 4^{10}/(11 \cdot 252^2)$이고 $4^{10} = 1048576$, $11 \cdot 252^2 = 11 \cdot 63504 = 698544$이다. 분자와 분모를 $16$으로 나누면 $w_5 = 65536/43659$이다. 월리스 곱 (5)를 $n = 5$에 쓰면 $2w_5 \le \pi \le \frac{12}{11}\cdot 2w_5$이다. $2w_5 = 131072/43659$이고
$$
\frac{12}{11} \cdot \frac{131072}{43659} = \frac{1572864}{480249} = \frac{524288}{160083}
$$
이다(분자와 분모를 $3$으로 나누었다). 끝으로 $3 \cdot 43659 = 130977 < 131072$이므로 [[order-properties-of-reals]]의 (6)의 (iv)에 의해 $3 < 131072/43659$이다. $\blacksquare$
:::

## 예시와 반례

:::example[W_6 을 두 길로 계산하기]
(1)의 $W_6 = 5\pi/32$를 [[values-of-wallis-integrals|월리스 적분의 값]]의 (1)로 다시 계산하면, $C(6, 3) = 20$이고(같은 항목의 (3)의 $(3!)^2\,C(6, 3) = 6!$, 곧 $36\,C(6, 3) = 720$) $4^3 = 64$이므로 $\frac{\pi}{2}\cdot\frac{20}{64} = \frac{5\pi}{32}$입니다. [[wallis-integrals|월리스 적분]]의 (5)를 $n = 7$에서 확인하면 $7 \cdot \frac{16}{35}\cdot\frac{5\pi}{32} = \frac{560\pi}{1120} = \frac{\pi}{2}$입니다.
:::

:::counterexample[곱의 적분과 적분의 곱]
(2)의 둘째 적분 $\int_0^{\pi/2}(\sin t)^2(\cos t)^2\,dt = \pi/16$은 두 적분의 곱 $W_2 \cdot W_2 = \pi^2/16$과 다릅니다. $\pi \ne 1$이기 때문입니다([[definition-of-pi|원주율]]의 (4)에 의해 $2 < \pi$). 사인과 코사인의 거듭제곱이 섞인 적분은 곱으로 나누지 말고, $(\cos t)^2 = 1 - (\sin t)^2$로 사인의 거듭제곱의 합으로 바꾸어 계산합니다.
:::

## 확인 질문

:::check[W_8 은 얼마인가?]
[[wallis-integrals|월리스 적분]]의 (4)에 의해 $W_8 = \frac{7}{8}W_6 = \frac{7}{8}\cdot\frac{5\pi}{32} = \frac{35\pi}{256}$입니다. [[values-of-wallis-integrals|월리스 적분의 값]]의 (1)로 계산하면 $C(8, 4) = 70$이고(같은 항목의 (3)의 $(4!)^2\,C(8, 4) = 8!$, 곧 $576\,C(8, 4) = 40320$) $4^4 = 256$이므로 $\frac{\pi}{2}\cdot\frac{70}{256} = \frac{35\pi}{256}$으로 같습니다.
:::

:::check[(4)의 위 끝은 π < 16/5 보다 좁은 범위를 주는가?]
아닙니다. [[trigonometric-values-and-pi-estimates]]의 (3)은 $3 < \pi < 16/5$를 줍니다. $524288/160083$은 약 $3.2751$이고 $16/5 = 3.2$입니다. 정확히는 $5 \cdot 524288 = 2621440 > 2561328 = 16 \cdot 160083$이므로 $524288/160083 > 16/5$입니다. 같은 $w_5$의 아래 끝은 $3$보다 커서 $3 < \pi$보다 좁지만, 위 끝은 넓습니다.
:::
