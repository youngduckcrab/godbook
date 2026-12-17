---
title: 월리스 적분의 값
title_en: Values of the Wallis Integrals
aliases: [월리스 적분의 닫힌 꼴, values of Wallis integrals]
kind: theorem
field: real-analysis
msc: ["26A42", "05A10"]
level: undergrad
summary: 0 이상인 정수 n 에 대하여 W_(2n) = (π/2) C(2n, n) / 4^n 이고 W_(2n+1) = 4^n / ((2n + 1) C(2n, n)) 이다. 계승으로 쓰면 W_(2n) = (2n)! π / (2 · 4^n (n!)^2), W_(2n+1) = 4^n (n!)^2 / (2n + 1)! 이다. 중심 이항계수 사이의 등식 (n + 1) C(2n + 2, n + 1) = 2(2n + 1) C(2n, n) 도 함께 진술한다.
requires: [real-number-arithmetic, power-of-a-real-number, binomial-coefficient, factorial, factorial-from-zero, wallis-integrals]
proof: full
sources:
  - ref: cerf-revisiting-de-moivre-laplace
    loc: "2.5 Avoiding Stirling's formula, 식 (50), (51) p.10 과 그 계승 꼴 p.11, 식 (53) p.11"
    checked: original
    note: "출처는 (48)을 되풀이하면 (50) W_{2n} = ((2n − 1) × ⋯ × 1)/((2n) × ⋯ × 2) · π/2, (51) W_{2n+1} = ((2n) × ⋯ × 2)/((2n + 1) × ⋯ × 3) 이 나온다고 적고, p.11 에서 이것을 계승의 몫 W_{2n} = (2n)!/(2^{2n}(n!)²) · π/2, W_{2n+1} = (1/(2n + 1)) · 2^{2n}(n!)²/(2n)! 로 고쳐 쓴다. 귀납은 적지 않는다. 출처의 (53)은 이 두 식을 동전을 2n 번 던져 앞면이 정확히 n 번 나올 확률 P(S_{2n} = n) 으로 W_{2n} = P(S_{2n} = n) π/2, W_{2n+1} = 1/((2n + 1)P(S_{2n} = n)) 이라 적는다. 이 항목의 (1), (2)는 P(S_{2n} = n) 자리에 C(2n, n)/4ⁿ 을 쓴 꼴이고, 증명은 줄임표가 있는 곱 대신 n 에 대한 귀납으로 쓴다."
  - ref: bshouty-stirling-bounds
    loc: "5 APPENDIX, p.7, 1802.07046 의 텍스트 352–355줄"
    checked: original
    note: "출처는 점화식에서 I_{2n} = (2n)!/(2^{2n}(n!)²) · π/2, I_{2n+1} = 2^{2n}(n!)²/(2n + 1)! 이 나온다고만 적는다. 이 항목의 (3)의 두 식과 같은 꼴이다(출처의 I_n 은 이 사이트의 W_n 이다)."
  - ref: smolik-elementary-stirling
    loc: "Definition 2 와 Observation 3, p.2, 2310.04872 의 텍스트 105–106줄"
    checked: original
    note: "출처는 이중계승 (2n)!! = 2 · 4 ⋯ (2n), (2n − 1)!! = 1 · 3 ⋯ (2n − 1) 을 정의하고 (2n)!!(2n − 1)!! = (2n)!, (2n)!! = 2ⁿn! 을 증명 없이 적는다. 이 항목은 이중계승을 쓰지 않고, 같은 계산을 (3)의 (n!)²C(2n, n) = (2n)! 와 (4)의 등식으로 한다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토. 지휘자가 W_n² 의 양쪽 어림(n = 0–3, 7), 중심 이항계수의 월리스 어림(n = 1, 2, 5, 10), w_5 의 π 어림을 다시 계산하고 세 출처에 cos 가 나오지 않음을 확인했다"
updated: 2026-12-17
---

:::statement
월리스 적분 $W_n$은 [[wallis-integrals|월리스 적분]]의 것이다. 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이고, $0$ 이상인 정수 $n$의 계승 $n!$($0! = 1$)은 [[factorial-from-zero|0부터의 계승]]의 것이며, 실수의 거듭제곱 $4^n$은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다. [[real-number-arithmetic]]의 (K7)에 의해 정수는 실수이므로, 정수 $C(2n, n)$과 $n!$을 실수의 식에 그대로 쓴다.

다음이 성립한다. 아래에서 $n$은 $0$ 이상인 정수이다.

1. (짝수 첨자)
   $$
   W_{2n} = \frac{\pi}{2} \cdot \frac{C(2n, n)}{4^n}
   $$
   이다.
2. (홀수 첨자) $C(2n, n)$은 자연수이고
   $$
   W_{2n+1} = \frac{4^n}{(2n + 1)\,C(2n, n)}
   $$
   이다.
3. (계승 꼴) $(n!)^2\,C(2n, n) = (2n)!$이다. 따라서
   $$
   \begin{aligned}
   W_{2n} &= \frac{(2n)!\,\pi}{2 \cdot 4^n\,(n!)^2}, \\
   W_{2n+1} &= \frac{4^n\,(n!)^2}{(2n + 1)!}
   \end{aligned}
   $$
   이다.
4. (중심 이항계수 사이의 등식) 정수 사이의 등식
   $$
   \begin{aligned}
   &(n + 1)\,C(2n + 1, n) \\
   &\qquad = (2n + 1)\,C(2n, n), \\
   &C(2n + 2, n + 1) \\
   &\qquad = 2\,C(2n + 1, n), \\
   &(n + 1)\,C(2n + 2, n + 1) \\
   &\qquad = 2(2n + 1)\,C(2n, n)
   \end{aligned}
   $$
   이 성립한다. 따라서
   $$
   \begin{aligned}
   &\frac{C(2n + 2, n + 1)}{4^{n+1}} \\
   &\qquad = \frac{2n + 1}{2n + 2} \cdot \frac{C(2n, n)}{4^n}
   \end{aligned}
   $$
   이다.
:::

:::english
The Wallis integral $W_n$ is that of the entry on Wallis integrals. The binomial coefficient $C(n, k)$ is that of the entry on binomial coefficients, the factorial $n!$ of an integer $n \ge 0$ (with $0! = 1$) is that of the entry on factorials from zero, and the power $4^n$ is that of the entry on powers of a real number. Since integers are real numbers by (K7) of the entry on real number arithmetic, the integers $C(2n, n)$ and $n!$ are used directly in expressions with real numbers.

The following hold. Below, $n$ is an integer with $n \ge 0$.

1. (Even index)
   $$
   W_{2n} = \frac{\pi}{2} \cdot \frac{C(2n, n)}{4^n} .
   $$
2. (Odd index) $C(2n, n)$ is a natural number and
   $$
   W_{2n+1} = \frac{4^n}{(2n + 1)\,C(2n, n)} .
   $$
3. (Factorial form) $(n!)^2\,C(2n, n) = (2n)!$. Hence
   $$
   \begin{aligned}
   W_{2n} &= \frac{(2n)!\,\pi}{2 \cdot 4^n\,(n!)^2}, \\
   W_{2n+1} &= \frac{4^n\,(n!)^2}{(2n + 1)!} .
   \end{aligned}
   $$
4. (Identities among central binomial coefficients) The identities between integers
   $$
   \begin{aligned}
   &(n + 1)\,C(2n + 1, n) \\
   &\qquad = (2n + 1)\,C(2n, n), \\
   &C(2n + 2, n + 1) \\
   &\qquad = 2\,C(2n + 1, n), \\
   &(n + 1)\,C(2n + 2, n + 1) \\
   &\qquad = 2(2n + 1)\,C(2n, n)
   \end{aligned}
   $$
   hold. Hence
   $$
   \begin{aligned}
   &\frac{C(2n + 2, n + 1)}{4^{n+1}} \\
   &\qquad = \frac{2n + 1}{2n + 2} \cdot \frac{C(2n, n)}{4^n} .
   \end{aligned}
   $$
:::

## 직관

[[wallis-integrals|월리스 적분]]의 점화식 $W_n = \frac{n-1}{n} W_{n-2}$를 짝수 첨자에서 되풀이하면
$$
W_{2n} = \frac{2n - 1}{2n} \cdot \frac{2n - 3}{2n - 2} \cdots \frac{1}{2} \cdot \frac{\pi}{2}
$$
가 됩니다. 분모의 짝수들의 곱은 $2^n n!$이고, 분자의 홀수들의 곱은 $(2n)!$을 그 짝수들의 곱으로 나눈 것이므로, 이 곱은 $(2n)!/(4^n (n!)^2) = C(2n, n)/4^n$입니다. 이 수는 동전을 $2n$번 던져 앞면이 정확히 $n$번 나올 확률이기도 합니다. 홀수 첨자의 값은 [[wallis-integrals|월리스 적분]]의 (5) "이웃한 두 값의 곱은 $\pi/(2n)$"에서 짝수 첨자의 값으로 나누어 얻습니다. 짝수 첨자에는 $\pi$가 곱해져 있고 홀수 첨자는 유리수라는 차이가 다음 항목들에서 $\pi$를 이항계수로 잡아내는 길이 됩니다.

줄임표가 있는 곱을 늘어놓는 대신, 아래 증명은 (4)의 등식 $\frac{C(2n+2, n+1)}{4^{n+1}} = \frac{2n+1}{2n+2}\cdot\frac{C(2n, n)}{4^n}$이 월리스 적분의 점화식과 같은 꼴이라는 것을 써서 귀납법으로 보입니다.

## 증명

:::idea
(4)의 등식은 이항계수의 흡수 등식과 대칭으로 얻는다. 그러면 $C(2n, n)/4^n$과 $W_{2n}/(\pi/2)$가 같은 처음 값 $1$과 같은 점화식을 따르므로 귀납법으로 같다. (2)는 월리스 적분의 곱 (5)에서, (3)은 이항계수의 계승 꼴에서 나온다.
:::

:::hint
흡수 등식 $k \cdot C(m, k) = m \cdot C(m - 1, k - 1)$을 $m = 2n + 1$, $k = n + 1$과 $m = 2n + 2$, $k = n + 1$에 써 보십시오.
:::

:::proof
"이항계수 (4)"처럼 쓴 것은 [[binomial-coefficient|이항계수]]의 번호이고, "월리스 (4)"는 [[wallis-integrals|월리스 적분]]의 번호, "거듭제곱 (1)"은 [[power-of-a-real-number|실수의 거듭제곱]]의 번호, "계승 (1)"은 [[factorial-from-zero|0부터의 계승]]의 번호이다. 정수의 합과 곱은 [[real-number-arithmetic]]의 (K7)에 의해 실수로서 계산해도 같으므로, 아래에서 정수 사이의 등식을 실수의 등식으로도 쓴다.

**4의 증명.** 이항계수 (4)를 $2n + 1 \ge 1$과 $k = n + 1$에 쓰면 $(n + 1)\,C(2n + 1, n + 1) = (2n + 1)\,C(2n, n)$이다. 이항계수 (3)에 의해 $C(2n + 1, n + 1) = C(2n + 1, (2n + 1) - (n + 1)) = C(2n + 1, n)$이므로 첫째 등식을 얻는다. 이항계수 (4)를 $2n + 2 \ge 1$과 $k = n + 1$에 쓰면
$$
\begin{aligned}
&(n + 1)\,C(2n + 2, n + 1) \\
&\qquad = (2n + 2)\,C(2n + 1, n) \\
&\qquad = (n + 1) \cdot 2\,C(2n + 1, n)
\end{aligned}
$$
이다. $n + 1 \ne 0$이므로 양쪽을 $n + 1$로 나누면 둘째 등식을 얻고, 이 식의 오른쪽에 첫째 등식을 쓰면 $(n + 1)\,C(2n + 2, n + 1) = 2(n + 1)\,C(2n + 1, n) = 2(2n + 1)\,C(2n, n)$이 되어 셋째 등식을 얻는다. 마지막 식은 셋째 등식의 양쪽을 실수 $(n + 1)\,4^{n+1}$로 나눈 것이다. 여기서 거듭제곱 (6)의 (i)에 의해 $4^n > 0$이고, 거듭제곱 (1)에 의해 $4^{n+1} = 4^n \cdot 4$이므로
$$
\begin{aligned}
&\frac{C(2n + 2, n + 1)}{4^{n+1}} \\
&\qquad = \frac{2(2n + 1)\,C(2n, n)}{(n + 1) \cdot 4 \cdot 4^n} \\
&\qquad = \frac{2n + 1}{2n + 2} \cdot \frac{C(2n, n)}{4^n}
\end{aligned}
$$
이다.

**1의 증명.** $n$에 대한 귀납법으로 보인다. $n = 0$이면 이항계수 (2)에 의해 $C(0, 0) = 1$이고 거듭제곱의 정의에 의해 $4^0 = 1$이므로 오른쪽은 $\pi/2$이며, 월리스 (1)에 의해 $W_0 = \pi/2$이다. $n$에서 (1)이 성립한다고 하자. $2n + 2 \ge 2$이므로 월리스 (4)에 의해 $(2n + 2) W_{2n+2} = (2n + 1) W_{2n}$이고, 귀납 가정과 (4)의 마지막 식에 의해
$$
\begin{aligned}
W_{2n+2} &= \frac{2n + 1}{2n + 2} \cdot \frac{\pi}{2} \cdot \frac{C(2n, n)}{4^n} \\
&= \frac{\pi}{2} \cdot \frac{C(2n + 2, n + 1)}{4^{n+1}}
\end{aligned}
$$
이다.

**2의 증명.** $0 \le n \le 2n$이므로 이항계수 (2)에 의해 $C(2n, n)$은 자연수이고, 특히 $0$이 아니다. $2n + 1 \ge 1$이므로 월리스 (5)에 의해 $(2n + 1) W_{2n+1} W_{2n} = \pi / 2$이다. 여기에 (1)을 넣으면
$$
(2n + 1)\,W_{2n+1} \cdot \frac{\pi}{2} \cdot \frac{C(2n, n)}{4^n} = \frac{\pi}{2}
$$
이고, 양쪽에 $\frac{2}{\pi} \cdot \frac{4^n}{(2n + 1)\,C(2n, n)}$을 곱하면 (2)를 얻는다.

**3의 증명.** $n = 0$이면 계승 (1)과 이항계수 (2)에 의해 $(0!)^2\,C(0, 0) = 1 = 0!$이다. $n \ge 1$이면 $2n \ge 2$이고 $1 \le n \le 2n - 1$이므로 이항계수 (6)에 의해 [[factorial|계승]]에 대하여 $n! \cdot n! \cdot C(2n, n) = (2n)!$이고, [[factorial-from-zero|0부터의 계승]]의 정의에 의해 이 계승들은 그 항목의 계승과 같은 수이다. 따라서 $(n!)^2\,C(2n, n) = (2n)!$이고, 계승 (3)에 의해 $n! \ne 0$이므로 $C(2n, n) = (2n)!/(n!)^2$이다. 이것을 (1)과 (2)에 넣으면 첫째 식과
$$
W_{2n+1} = \frac{4^n\,(n!)^2}{(2n + 1)\,(2n)!}
$$
을 얻고, 계승 (1)에 의해 $(2n)!\,(2n + 1) = (2n + 1)!$이므로 둘째 식을 얻는다. $\blacksquare$
:::

## 예시와 반례

:::example[n = 3 에서 두 꼴 맞추어 보기]
$n = 3$이면 $C(6, 3) = 20$이고 $4^3 = 64$이므로 (1)에 의해 $W_6 = \frac{\pi}{2}\cdot\frac{20}{64} = \frac{5\pi}{32}$이고, (2)에 의해 $W_7 = \frac{64}{7 \cdot 20} = \frac{16}{35}$입니다. 계승 꼴로 계산하면 $6! = 720$, $3! = 6$이므로 $\frac{720\,\pi}{2 \cdot 64 \cdot 36} = \frac{5\pi}{32}$이고, $7! = 5040$이므로 $\frac{64 \cdot 36}{5040} = \frac{16}{35}$으로 같습니다. 여기서 $C(6, 3) = 20$은 (3)의 $(3!)^2\,C(6, 3) = 6!$, 곧 $36\,C(6, 3) = 720$에서 나옵니다.
:::

:::counterexample[짝수 첨자 값의 역수]
(2)의 분모에는 $2n + 1$과 $C(2n, n)$이 있고 $\pi$는 없습니다. 홀수 첨자의 값을 짝수 첨자의 값의 역수로 짐작하면 틀립니다. $n = 0$이면 $1/W_0 = 2/\pi$이지만 [[wallis-integrals|월리스 적분]]의 (1)에 의해 $W_1 = 1$이고, [[definition-of-pi|원주율]]의 (4)에 의해 $2 < \pi$이므로 $2/\pi < 1$입니다. 맞는 관계는 [[wallis-integrals|월리스 적분]]의 (5)를 $2n + 1$에 쓴 $W_{2n}\,W_{2n+1} = \pi / (2(2n + 1))$입니다.
:::

## 역사와 맥락

Cerf 는 월리스 적분의 값을 계승의 몫으로 고쳐 쓰면 동전을 $2n$번 던져 앞면이 정확히 $n$번 나올 확률 $P(S_{2n} = n)$, 곧 이 항목의 $C(2n, n)/4^n$이 저절로 나타난다고 적습니다. 그리고 이것으로 스털링 공식을 거치지 않고 $\sqrt{n\pi}\,P(S_{2n} = n)$이 $1$로 수렴한다는 것을 얻으며, 앞의 논증에서 스털링 공식은 그 극한을 증명하는 데에만 쓰였다고 적습니다.

## 확인 질문

:::check[W_(2n+1) 은 늘 유리수인가?]
그렇습니다. (2)에 의해 $W_{2n+1} = 4^n / ((2n + 1)\,C(2n, n))$이고, 분자와 분모가 모두 $0$이 아닌 정수입니다. 예컨대 $W_5 = 16/(5 \cdot 6) = 8/15$입니다($C(4, 2) = 6$).
:::

:::check[(4)의 첫째 등식을 n = 0 에서 확인하면 무엇인가?]
$1 \cdot C(1, 0) = 1 \cdot C(0, 0)$, 곧 $1 = 1$입니다. [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(1, 0) = C(0, 0) = 1$입니다. 셋째 등식은 $1 \cdot C(2, 1) = 2 \cdot 1 \cdot C(0, 0)$, 곧 $2 = 2$입니다(같은 항목의 (2)에 의해 $C(2, 1) = 2$).
:::
