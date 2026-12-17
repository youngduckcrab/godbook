---
title: 월리스 곱
title_en: Wallis Product
aliases: [월리스의 공식, Wallis product, Wallis formula, 월리스 곱 공식]
kind: theorem
field: real-analysis
msc: ["40A20", "26A42"]
level: undergrad
summary: "0 이상인 정수 n 에 대하여 w_n = 4^(2n) / ((2n + 1) C(2n, n)^2) 로 두면 w_0 = 1 이고 w_(n+1) = w_n (2n + 2)^2 / ((2n + 1)(2n + 3)) 이므로, w_n 은 2/1 · 2/3 · 4/3 · 4/5 ⋯ 의 처음 2n 개 인수의 곱이다. w_n = (π/2) W_(2n+1) / W_(2n) 이고 ((2n + 1)/(2n + 2)) π/2 ≤ w_n ≤ π/2 이므로 w_n 은 π/2 로 수렴한다."
requires: [real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, binomial-coefficient, factorial-from-zero, sequence, basic-limits, limit-of-sum-and-product, squeeze-lemma, wallis-integrals, values-of-wallis-integrals, limit-of-wallis-integrals]
proof: full
sources:
  - ref: smolik-elementary-stirling
    loc: "Lemma 4 의 증명, p.2, 2310.04872 의 텍스트 110–119줄"
    checked: original
    note: "출처는 Lemma 4 의 증명 첫머리에서 잘 알려진 월리스 곱 2/1 · 2/3 · 4/3 · 4/5 · 6/5 · 6/7 ⋯ = π/2 를 극한 lim (2n)!!²/((2n − 1)!!²(2n + 1)) = π/2 로 고쳐 쓰고, 이중계승을 풀어 lim 2^{4n}(n!)⁴/((2n)!²(2n + 1)) = π/2 를 얻는다. 월리스 곱 자체의 증명은 적지 않고, 첫 쪽 머리말(텍스트 7–9줄)에서 월리스 곱이 초등 대수만으로 유도될 수 있다며 Wästlund 의 2007년 글을 인용한다(참고문헌 [Wäs07], 텍스트 153–154줄). 이 항목의 (2)의 첫째 식과 (4)가 출처의 마지막 극한과 같은 수열·같은 극한이다. 이 항목은 무한곱 기호와 이중계승을 쓰지 않고, 수열 w_n 을 정의해 월리스 적분으로 증명한다. 이름 'Wallis product' 는 출처의 것이다."
  - ref: bshouty-stirling-bounds
    loc: "5 APPENDIX, p.7, 1802.07046 의 텍스트 337–338줄, 356–358줄"
    checked: original
    note: "출처의 부록은 첫 문장에서 'Wallis' formula' 의 증명의 스케치를 준다고 하고, 엄격한 부등식 I_{2n−1} > I_{2n} > I_{2n+1} 에서 √(πn) < 2^{2n}(n!)²/(2n)! < √(π(n + 1/2)) 를 얻는다고 적는다. 이 부등식의 각 변을 제곱해 (2n + 1) 로 나누면 πn/(2n + 1) < w_n < π/2 가 된다. 이 항목의 (3)의 위 끝은 그 오른쪽과 같은 수를 등호가 있는 꼴로 두고, 아래 끝 ((2n + 1)/(2n + 2))·(π/2) 는 πn/(2n + 1) 보다 큰 수이며 월리스 적분의 극한 항목의 (2)를 2n 에 써서 얻는다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토. 지휘자가 W_n² 의 양쪽 어림(n = 0–3, 7), 중심 이항계수의 월리스 어림(n = 1, 2, 5, 10), w_5 의 π 어림을 다시 계산하고 세 출처에 cos 가 나오지 않음을 확인했다"
updated: 2026-12-17
---

:::statement
월리스 적분 $W_n$은 [[wallis-integrals|월리스 적분]]의 것이고, 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이며, $0$ 이상인 정수의 계승 $n!$은 [[factorial-from-zero|0부터의 계승]]의 것이다. 실수의 거듭제곱은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이고, 수열과 그 극한은 [[sequence|수열]]의 것이다.

$0$ 이상인 정수 $n$에 대하여
$$
w_n = \frac{4^{2n}}{(2n + 1)\,C(2n, n)^2}
$$
로 둔다. [[values-of-wallis-integrals|월리스 적분의 값]]의 (2)에 의해 $C(2n, n) \ne 0$이므로 $w_n$은 실수이다. 이름 $w_n$은 이 항목과, 이 항목의 번호를 인용하는 자리에서만 쓴다.

다음이 성립한다. 아래에서 $n$은 $0$ 이상인 정수이다.

1. (점화식) $w_0 = 1$이고
   $$
   w_{n+1} = w_n \cdot \frac{(2n + 2)^2}{(2n + 1)(2n + 3)}
   $$
   이다.
2. (계승 꼴과 월리스 적분)
   $$
   \begin{aligned}
   w_n &= \frac{4^{2n}\,(n!)^4}{\bigl((2n)!\bigr)^2\,(2n + 1)} \\
   &= \frac{\pi}{2} \cdot \frac{W_{2n+1}}{W_{2n}}
   \end{aligned}
   $$
   이다.
3. (어림)
   $$
   \frac{2n + 1}{2n + 2} \cdot \frac{\pi}{2} \le w_n \le \frac{\pi}{2}
   $$
   이다.
4. (**월리스 곱**, Wallis product) $n$번째 항이 $w_n$인 수열은 $\pi / 2$로 수렴한다.
5. ($\pi$의 어림) $2 w_n \le \pi \le \dfrac{2n + 2}{2n + 1} \cdot 2 w_n$이다.
:::

:::english
The Wallis integral $W_n$ is that of the entry on Wallis integrals, the binomial coefficient $C(n, k)$ is that of the entry on binomial coefficients, and the factorial $n!$ of an integer $n \ge 0$ is that of the entry on factorials from zero. Powers of real numbers are those of the corresponding entry, and sequences and their limits are those of the entry on sequences.

For an integer $n \ge 0$, put
$$
w_n = \frac{4^{2n}}{(2n + 1)\,C(2n, n)^2} .
$$
By item (2) of the entry on the values of the Wallis integrals, $C(2n, n) \ne 0$, so $w_n$ is a real number. The name $w_n$ is used only in this entry and wherever its items are cited.

The following hold. Below, $n$ is an integer with $n \ge 0$.

1. (Recurrence) $w_0 = 1$ and
   $$
   w_{n+1} = w_n \cdot \frac{(2n + 2)^2}{(2n + 1)(2n + 3)} .
   $$
2. (Factorial form and Wallis integrals)
   $$
   \begin{aligned}
   w_n &= \frac{4^{2n}\,(n!)^4}{\bigl((2n)!\bigr)^2\,(2n + 1)} \\
   &= \frac{\pi}{2} \cdot \frac{W_{2n+1}}{W_{2n}} .
   \end{aligned}
   $$
3. (Bounds)
   $$
   \frac{2n + 1}{2n + 2} \cdot \frac{\pi}{2} \le w_n \le \frac{\pi}{2} .
   $$
4. (**Wallis product**) The sequence whose $n$th term is $w_n$ converges to $\pi / 2$.
5. (Bounds for $\pi$) $2 w_n \le \pi \le \dfrac{2n + 2}{2n + 1} \cdot 2 w_n$.
:::

## 직관

점화식 (1)의 곱하는 수 $\frac{(2n+2)^2}{(2n+1)(2n+3)}$는 $\frac{2n+2}{2n+1}\cdot\frac{2n+2}{2n+3}$이므로, $w_1 = \frac{2}{1}\cdot\frac{2}{3}$, $w_2 = \frac{2}{1}\cdot\frac{2}{3}\cdot\frac{4}{3}\cdot\frac{4}{5}$처럼 $w_n$은
$$
\frac{2}{1} \cdot \frac{2}{3} \cdot \frac{4}{3} \cdot \frac{4}{5} \cdot \frac{6}{5} \cdot \frac{6}{7} \cdots
$$
의 처음 $2n$개 인수를 곱한 것입니다. (4)는 이 곱을 끝없이 이어 가면 $\pi/2$에 다가간다는 월리스 곱의 공식입니다. 인수가 모두 유리수인데 극한에 $\pi$가 나오는 까닭은, $w_n$이 $\pi$가 들어간 짝수 첨자 월리스 적분과 유리수인 홀수 첨자 월리스 적분의 비로 쓰이기 때문입니다((2)). 두 적분은 이웃한 첨자라 거의 같으므로 그 비가 $1$로 가고, 남는 것이 $\pi/2$입니다.

(3)은 단지 극한이 아니라 오차를 알려 줍니다. $w_n$은 언제나 $\pi/2$ 이하이고, 모자라는 비율은 많아야 $\frac{1}{2n+2}$입니다. 그래서 (5)처럼 $\pi$를 유리수 사이에 가둘 수 있습니다.

## 증명

:::idea
$x_n = C(2n, n)/4^n$으로 두면 $w_n = 1/((2n + 1)x_n^2)$이고, 월리스 적분의 값에 의해 $W_{2n} = \frac{\pi}{2}x_n$, $W_{2n+1} = 1/((2n + 1)x_n)$이다. 그러면 (2)가 바로 나오고, (3)은 월리스 적분의 이웃한 두 값의 비의 어림이며, (4)는 조임 정리이다.
:::

:::hint
$4^{2n} = (4^n)^2$이므로 $w_n$은 $C(2n, n)/4^n$의 제곱으로 나타납니다. 이 수의 점화식은 월리스 적분의 값 항목의 (4)에 있습니다.
:::

:::proof
"값 (1)"처럼 쓴 것은 [[values-of-wallis-integrals|월리스 적분의 값]]의 번호이고, "어림 (2)"는 [[limit-of-wallis-integrals|월리스 적분의 어림과 극한]]의 번호, "거듭제곱 (2)"는 [[power-of-a-real-number|실수의 거듭제곱]]의 번호, "순서 성질 (6)"은 [[order-properties-of-reals]]의 번호, "극한의 연산 (4)"는 [[limit-of-sum-and-product|극한의 사칙연산]]의 번호이다.

$x_n = C(2n, n)/4^n$으로 두자(이 증명 안에서만 쓰는 이름이다). 값 (2)에 의해 $C(2n, n)$은 자연수이고 거듭제곱 (6)의 (i)에 의해 $4^n > 0$이므로 $x_n > 0$이다. 거듭제곱 (2)의 (ii)에 의해 $4^{2n} = (4^n)^2$이므로
$$
\begin{aligned}
w_n &= \frac{(4^n)^2}{(2n + 1)\,C(2n, n)^2} \\
&= \frac{1}{(2n + 1)\,x_n^2}
\end{aligned}
$$
이다.

**1의 증명.** $n = 0$이면 $x_0 = C(0, 0)/4^0 = 1$([[binomial-coefficient|이항계수]]의 (2))이므로 $w_0 = 1$이다. 값 (4)의 마지막 식에 의해 $x_{n+1} = \frac{2n + 1}{2n + 2}x_n$이므로
$$
\begin{aligned}
w_{n+1} &= \frac{1}{(2n + 3)\,x_{n+1}^2} \\
&= \frac{(2n + 2)^2}{(2n + 3)(2n + 1)^2\,x_n^2} \\
&= \frac{1}{(2n + 1)\,x_n^2} \\
&\qquad \cdot \frac{(2n + 2)^2}{(2n + 1)(2n + 3)}
\end{aligned}
$$
이고, 이것은 $w_n \cdot \frac{(2n+2)^2}{(2n+1)(2n+3)}$이다.

**2의 증명.** 값 (3)에 의해 $C(2n, n) = (2n)!/(n!)^2$이므로 첫째 식을 얻는다. 값 (1), (2)에 의해 $W_{2n} = \frac{\pi}{2}x_n$이고 $W_{2n+1} = \frac{1}{(2n + 1)x_n}$이므로
$$
\begin{aligned}
\frac{\pi}{2} \cdot \frac{W_{2n+1}}{W_{2n}} &= \frac{\pi}{2} \cdot \frac{1}{(2n + 1)x_n} \cdot \frac{2}{\pi x_n} \\
&= \frac{1}{(2n + 1)x_n^2} = w_n
\end{aligned}
$$
이다.

**3의 증명.** 어림 (2)를 $2n$에 쓰면 $1 \le W_{2n}/W_{2n+1} \le \frac{2n + 2}{2n + 1}$이다. 세 수가 모두 양수이므로 순서 성질 (6)의 (ii)(같을 때는 그대로)에 의해 역수를 취하면 $\frac{2n + 1}{2n + 2} \le W_{2n+1}/W_{2n} \le 1$이고, 양수 $\pi/2$를 곱하고 (2)를 쓰면 (3)이다.

**4의 증명.** 자연수 $n$에서 $\frac{2n + 1}{2n + 2} = \frac{2 + n^{-1}}{2 + 2n^{-1}}$이다. [[basic-limits|기본적인 극한]]의 (2)와 극한의 연산 (5)에 의해 분자는 $2$로, 분모는 $2$로 수렴하고 분모의 모든 항은 $0$이 아니므로, 극한의 연산 (4)에 의해 이 수열은 $1$로 수렴한다. 극한의 연산 (5)에 의해 (3)의 왼쪽 끝은 $\pi/2$로 수렴하고, 오른쪽 끝은 상수 $\pi/2$이다([[basic-limits|기본적인 극한]]의 (1)). [[squeeze-lemma|조임 정리]]의 (1)에 의해 $w_n$은 $\pi/2$로 수렴한다.

**5의 증명.** (3)의 오른쪽 부등식에 $2$를 곱하면 $2w_n \le \pi$이고, 왼쪽 부등식에 양수 $2 \cdot \frac{2n + 2}{2n + 1}$을 곱하면 $\pi \le \frac{2n + 2}{2n + 1} \cdot 2w_n$이다(순서 성질 (4)의 (iii)). $\blacksquare$
:::

## 예시와 반례

:::example[처음 몇 값]
(1)에서 $w_1 = 1 \cdot \frac{4}{3} = \frac{4}{3}$, $w_2 = \frac{4}{3}\cdot\frac{16}{15} = \frac{64}{45}$, $w_3 = \frac{64}{45}\cdot\frac{36}{35} = \frac{256}{175}$입니다. 정의식으로 확인하면 $C(4, 2) = 6$이므로 $w_2 = \frac{4^4}{5 \cdot 36} = \frac{256}{180} = \frac{64}{45}$입니다. (5)를 $n = 3$에 쓰면 $\frac{512}{175} \le \pi \le \frac{8}{7}\cdot\frac{512}{175} = \frac{4096}{1225}$이고, 두 끝은 소수로 약 $2.926$과 약 $3.344$입니다.
:::

:::counterexample[인수를 두 개씩 묶지 않은 부분곱]
월리스 곱은 인수를 $\frac{2}{1}\cdot\frac{2}{3}$, $\frac{4}{3}\cdot\frac{4}{5}$처럼 두 개씩 묶은 부분곱 $w_n$의 수열에 대한 진술입니다. 인수를 하나씩 더한 부분곱은 홀수 번째에서 $w_n$에 $\frac{2n+2}{2n+1}$을 곱한 $w_n\cdot\frac{2n+2}{2n+1}$이 됩니다. 예컨대 $n = 0$에서 그 값은 $\frac{2}{1} = 2$이고 [[definition-of-pi|원주율]]의 (4)에 의해 $\pi/2 < 2$이므로, (3)의 위 끝 $w_n \le \pi/2$가 그 부분곱에는 성립하지 않습니다. 다만 (4)와, $\frac{2n+2}{2n+1}$이 $1$로 수렴한다는 것(4의 증명)에서 [[limit-of-sum-and-product|극한의 사칙연산]]의 (3)에 의해 그 부분곱들도 $\pi/2$로 수렴합니다.
:::

## 역사와 맥락

Smolík 은 스털링 공식의 짧은 증명에서 월리스 곱을 the famous Wallis product 라고 부르며 증명 없이 쓰고, 그것이 초등 대수만으로도 유도될 수 있다며 Wästlund 의 2007년 글을 인용합니다. 이 항목은 월리스 적분으로 증명합니다.

## 확인 질문

:::check[w_n 은 늘 유리수인가?]
그렇습니다. 정의에서 분자 $4^{2n}$과 분모 $(2n + 1)\,C(2n, n)^2$이 모두 $0$이 아닌 정수입니다. 수열의 모든 항이 유리수인데 극한이 $\pi/2$라는 것이 (4)입니다.
:::

:::check[w_n 은 n 이 커질수록 커지는가?]
그렇습니다. (1)의 곱하는 수에서 $(2n + 2)^2 = 4n^2 + 8n + 4$이고 $(2n + 1)(2n + 3) = 4n^2 + 8n + 3$이므로 그 수는 $1$보다 크고, $w_n > 0$이므로 $w_{n+1} > w_n$입니다. 곧 $w_n$은 아래에서 $\pi/2$로 다가갑니다. 이것은 (3)의 위 끝 $w_n \le \pi/2$와도 맞습니다.
:::
