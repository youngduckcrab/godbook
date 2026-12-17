---
title: 월리스 적분의 어림과 극한
title_en: Bounds and Limit of the Wallis Integrals
aliases: [월리스 적분의 극한, 월리스 적분의 크기]
kind: theorem
field: real-analysis
msc: ["26A42", "40A05"]
level: undergrad
summary: 0 이상인 정수 n 에서 π/(2(n + 1)) ≤ (W_n)^2 ≤ π(n + 2)/(2(n + 1)^2) 이고, n ≥ 1 이면 (W_n)^2 ≤ π/(2n) 이다. 이웃한 두 값의 비 W_n / W_(n+1) 은 1 과 (n + 2)/(n + 1) 사이에 있다. 따라서 n (W_n)^2 은 π/2 로, √n W_n 은 √(π/2) 로 수렴하고, 첨자가 jn + k 인 수열에서는 √n W_(jn+k) 가 √(π/(2j)) 로 수렴한다.
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, sequence, basic-limits, limit-of-sum-and-product, squeeze-lemma, limit-of-absolute-value-and-square-root, definition-of-pi, wallis-integrals]
proof: full
sources:
  - ref: cerf-revisiting-de-moivre-laplace
    loc: "2.5 Avoiding Stirling's formula, 식 (47)–(49) p.10 과 식 (52) p.11"
    checked: original
    note: "출처는 (48)에서 W_{n+1} ∼ W_{n−1} 이고, 이것과 (47)에서 W_n ∼ W_{n+1} 이며, (49)에서 n(W_n)² ∼ π/2 이므로 (52) W_n ∼ √(π/(2n)) 이라고 세 문장으로 적는다. 출처의 (52)는 비의 극한이 1 이라는 ∼ 꼴의 진술이다. 이 항목은 ∼ 를 쓰지 않고, 같은 재료 (47), (49)를 엮어 (1), (2)의 상수를 밝힌 부등식을 먼저 진술한 뒤 (3)의 극한을 조임 정리로 얻는다. (1)의 위 끝 π(n + 2)/(2(n + 1)²) 와 (4)의 등차 첨자 꼴은 출처의 2.5절에 없다."
  - ref: bshouty-stirling-bounds
    loc: "5 APPENDIX, p.7, 1802.07046 의 텍스트 356–358줄"
    checked: original
    note: "출처는 엄격한 부등식 I_{2n−1} > I_{2n} > I_{2n+1} 에서 √(πn) < 2^{2n}(n!)²/(2n)! < √(π(n + 1/2)) 를 얻는다고 적는다. 이것은 이 항목의 (2)를 짝수 첨자에 쓴 것과 같은 재료이고, 그 결과는 다음 항목 central-binomial-coefficient-and-wallis 의 (1)과 같은 꼴이다(그 항목의 (1)은 출처의 왼쪽 부등식에 해당하는 √(nπ)·C(2n, n)/4ⁿ < 1 을 등호 없이 진술하고, 출처의 오른쪽 부등식에 해당하는 쪽은 등호가 있는 꼴로 둔다)."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토. 지휘자가 W_n² 의 양쪽 어림(n = 0–3, 7), 중심 이항계수의 월리스 어림(n = 1, 2, 5, 10), w_5 의 π 어림을 다시 계산하고 세 출처에 cos 가 나오지 않음을 확인했다"
updated: 2026-12-17
---

:::statement
월리스 적분 $W_n$은 [[wallis-integrals|월리스 적분]]의 것이고, 제곱근 $\sqrt{a}$는 [[square-root-exists|제곱근의 존재]]의 것이다. 수열과 그 극한 $\lim_{n \to \infty}$는 [[sequence|수열]]의 것이고, 수열의 첨자 $n$은 자연수 $1, 2, 3, \dots$이다.

다음이 성립한다.

1. (제곱의 어림) $0$ 이상인 모든 정수 $n$에서
   $$
   \frac{\pi}{2(n + 1)} \le (W_n)^2 \le \frac{\pi\,(n + 2)}{2(n + 1)^2}
   $$
   이다. $n \ge 1$이면 오른쪽 끝은 $\pi/(2n)$ 이하이고, 따라서
   $$
   \frac{\pi}{2(n + 1)} \le (W_n)^2 \le \frac{\pi}{2n}
   $$
   이다.
2. (이웃한 두 값의 비) $0$ 이상인 모든 정수 $n$에서
   $$
   1 \le \frac{W_n}{W_{n+1}} \le \frac{n + 2}{n + 1}
   $$
   이다.
3. (극한) $n$번째 항이 $n\,(W_n)^2$인 수열은 $\pi/2$로 수렴하고, $n$번째 항이 $\sqrt{n}\,W_n$인 수열은 $\sqrt{\pi/2}$로 수렴한다.
4. (등차인 첨자) $j$가 자연수이고 $k$가 $j + k \ge 0$인 정수이면, 모든 자연수 $n$에서 $jn + k \ge 0$이고, $n$번째 항이 $n\,(W_{jn+k})^2$인 수열은 $\pi/(2j)$로, $n$번째 항이 $\sqrt{n}\,W_{jn+k}$인 수열은 $\sqrt{\pi/(2j)}$로 수렴한다. 특히 $n$번째 항이 $\sqrt{n}\,W_{2n}$, $\sqrt{n}\,W_{2n+1}$, $\sqrt{n}\,W_{2n-2}$인 세 수열은 모두 $\sqrt{\pi}/2$로 수렴한다.
5. (짝을 이룬 첨자의 어림) 모든 자연수 $n$에서
   $$
   \frac{\pi}{4} \cdot \frac{n}{n + 1} \le n\,(W_{2n+1})^2
   $$
   이고, $n \ge 2$이면
   $$
   n\,(W_{2n-2})^2 \le \frac{\pi}{4} \cdot \frac{n}{n - 1}
   $$
   이다.
:::

:::english
The Wallis integral $W_n$ is that of the entry on Wallis integrals, and the square root $\sqrt{a}$ is that of the entry on the existence of square roots. Sequences and their limits $\lim_{n \to \infty}$ are those of the entry on sequences, and the index $n$ of a sequence runs over the natural numbers $1, 2, 3, \dots$.

The following hold.

1. (Bounds for the square) For every integer $n \ge 0$,
   $$
   \frac{\pi}{2(n + 1)} \le (W_n)^2 \le \frac{\pi\,(n + 2)}{2(n + 1)^2} .
   $$
   If $n \ge 1$, the right-hand end is at most $\pi/(2n)$, and hence
   $$
   \frac{\pi}{2(n + 1)} \le (W_n)^2 \le \frac{\pi}{2n} .
   $$
2. (Ratio of two neighbours) For every integer $n \ge 0$,
   $$
   1 \le \frac{W_n}{W_{n+1}} \le \frac{n + 2}{n + 1} .
   $$
3. (Limit) The sequence whose $n$th term is $n\,(W_n)^2$ converges to $\pi/2$, and the sequence whose $n$th term is $\sqrt{n}\,W_n$ converges to $\sqrt{\pi/2}$.
4. (Indices in arithmetic progression) If $j$ is a natural number and $k$ is an integer with $j + k \ge 0$, then $jn + k \ge 0$ for every natural number $n$, the sequence whose $n$th term is $n\,(W_{jn+k})^2$ converges to $\pi/(2j)$, and the sequence whose $n$th term is $\sqrt{n}\,W_{jn+k}$ converges to $\sqrt{\pi/(2j)}$. In particular, the three sequences whose $n$th terms are $\sqrt{n}\,W_{2n}$, $\sqrt{n}\,W_{2n+1}$ and $\sqrt{n}\,W_{2n-2}$ all converge to $\sqrt{\pi}/2$.
5. (Bounds at paired indices) For every natural number $n$,
   $$
   \frac{\pi}{4} \cdot \frac{n}{n + 1} \le n\,(W_{2n+1})^2 ,
   $$
   and if $n \ge 2$, then
   $$
   n\,(W_{2n-2})^2 \le \frac{\pi}{4} \cdot \frac{n}{n - 1} .
   $$
:::

## 직관

[[wallis-integrals|월리스 적분]]의 (5)는 이웃한 두 값의 곱이 정확히 $\pi/(2n)$이라고 말합니다. 그런데 $W_n$은 감소하므로 이웃한 두 값 $W_{n-1}$과 $W_n$은 크기가 비슷하고, 그러면 곱 $W_n W_{n-1}$은 제곱 $(W_n)^2$과 비슷합니다. 감소한다는 사실을 부등식 그대로 쓰면 $(W_n)^2$이 $\pi/(2(n+1))$과 $\pi/(2n)$ 사이에 끼고, 두 끝의 비가 $(n+1)/n$이라 $n$이 커지면 $1$에 가까워집니다. 그래서 $W_n$은 대략 $\sqrt{\pi/(2n)}$이고, $n$을 곱해 $W_n$이 얼마나 빨리 $0$으로 가는지를 정확히 잴 수 있습니다.

첨자를 $jn + k$로 바꾸면 $W_{jn+k}$는 대략 $\sqrt{\pi/(2jn)}$이므로 $\sqrt{n}$을 곱한 값은 $\sqrt{\pi/(2j)}$ 근처에 머뭅니다. 첨자의 $+k$는 극한에 영향을 주지 않지만 곱하는 수 $j$는 영향을 줍니다. 이것을 (4)로 따로 진술해 두면, 짝수 첨자나 홀수 첨자만 모은 수열의 극한을 부분수열을 따로 따지지 않고 읽을 수 있습니다.

## 증명

:::idea
[[wallis-integrals|월리스 적분]]의 곱 $(n + 1) W_{n+1} W_n = \pi / 2$에서 $W_{n+1}$을 $W_n$ 이하로, 또는 $W_n$을 $W_{n+1}$의 $(n + 2)/(n + 1)$배 이하로 바꾸면 (1)이 나온다. (3), (4)는 (1)의 양 끝에 $n$을 곱해 조임 정리를 쓴다.
:::

:::hint
(2)의 오른쪽은 점화식 $(n + 2) W_{n+2} = (n + 1) W_n$과 $W_{n+2} \le W_{n+1}$을 함께 쓰면 나옵니다.
:::

:::hint
(4)에서 $jn + k + 1 \ge 1$이므로 $\frac{n}{jn + k + 1} = \frac{1}{j + (k + 1)n^{-1}}$로 고쳐 쓸 수 있습니다.
:::

:::proof
"월리스 (5)"처럼 쓴 것은 [[wallis-integrals|월리스 적분]]의 번호이고, "순서 성질 (4)"는 [[order-properties-of-reals]]의 번호, "극한의 연산 (4)"는 [[limit-of-sum-and-product|극한의 사칙연산]]의 번호, "기본 극한 (2)"는 [[basic-limits|기본적인 극한]]의 번호, "제곱근 (2)"는 [[square-root-exists|제곱근의 존재]]의 번호이다. 월리스 (6)에 의해 모든 $W_n$은 양수이므로 아래에서 $W_n$으로 나누어도 된다.

**2의 증명.** 월리스 (3)에 의해 $W_{n+1} \le W_n$이고 $0 < W_{n+1}$이므로 [[order-properties-of-reals]]의 (6)의 (iv)에 의해 $1 \le W_n / W_{n+1}$이다. 월리스 (4)를 $n + 2 \ge 2$에 쓰면 $(n + 2) W_{n+2} = (n + 1) W_n$이므로 $W_n = \frac{n + 2}{n + 1} W_{n+2}$이고, 월리스 (3)의 $W_{n+2} \le W_{n+1}$과 순서 성질 (4)의 (iii)에 의해 $W_n \le \frac{n + 2}{n + 1} W_{n+1}$이다. 양쪽을 $W_{n+1} > 0$으로 나누면 (2)의 오른쪽 부등식이다.

**1의 증명.** 월리스 (5)를 $n + 1 \ge 1$에 쓰면 $(n + 1) W_{n+1} W_n = \pi / 2$이다. (2)의 왼쪽($W_{n+1} \le W_n$)과 $0 < (n + 1) W_n$에 의해
$$
\begin{aligned}
\frac{\pi}{2} &= (n + 1) W_{n+1} W_n \\
&\le (n + 1) (W_n)^2
\end{aligned}
$$
이고, 양쪽을 $n + 1$로 나누면 왼쪽 부등식이다. (2)의 오른쪽($W_n \le \frac{n+2}{n+1} W_{n+1}$)과 $0 < W_n$에 의해
$$
\begin{aligned}
(W_n)^2 &\le \frac{n + 2}{n + 1}\, W_{n+1} W_n \\
&= \frac{n + 2}{n + 1} \cdot \frac{\pi}{2(n + 1)}
\end{aligned}
$$
이므로 오른쪽 부등식이다. $n \ge 1$이면 $n(n + 2) = n^2 + 2n \le n^2 + 2n + 1 = (n + 1)^2$이므로, 양쪽에 양수 $\pi/(2n(n+1)^2)$을 곱하면 $\pi(n + 2)/(2(n + 1)^2) \le \pi/(2n)$이다.

**4의 증명.** $j$, $k$를 진술과 같이 두자. 자연수 $n$에서 $jn + k = j(n - 1) + (j + k)$이고 $j(n - 1) \ge 0$, $j + k \ge 0$이므로 $jn + k \ge 0$이다. $m_n = jn + k$로 두고 $a_n = n/(m_n + 1)$이라 하자($m_n + 1 \ge 1$). (1)을 $m_n$에 쓰고 양쪽에 $n > 0$을 곱하면
$$
\begin{aligned}
\frac{\pi}{2}\,a_n &\le n\,(W_{m_n})^2 \\
&\le \frac{\pi}{2}\,a_n\Bigl(1 + \frac{1}{m_n + 1}\Bigr)
\end{aligned}
$$
이다. 여기서 $\frac{m_n + 2}{m_n + 1} = 1 + \frac{1}{m_n + 1}$을 썼다.

$a_n$의 극한을 구한다. 분자와 분모를 $n$으로 나누면 $a_n = \bigl(j + (k + 1)n^{-1}\bigr)^{-1}$이고 $j + (k + 1)n^{-1} = (m_n + 1)/n > 0$이다. 기본 극한 (2)와 극한의 연산 (5)에 의해 $(k + 1)n^{-1}$은 $0$으로, $j + (k + 1)n^{-1}$은 $j$로 수렴하고, $j \ne 0$이며 모든 항이 $0$이 아니므로 극한의 연산 (4)에 의해 $a_n$은 $1/j$로 수렴한다. 또 $\frac{1}{m_n + 1} = a_n \cdot n^{-1}$이므로 극한의 연산 (3)에 의해 $\frac{1}{m_n + 1}$은 $(1/j) \cdot 0 = 0$으로 수렴한다. 따라서 극한의 연산 (5), (1), (3)에 의해 위 부등식의 왼쪽 끝과 오른쪽 끝은 모두 $\frac{\pi}{2} \cdot \frac{1}{j} = \frac{\pi}{2j}$로 수렴하고, [[squeeze-lemma|조임 정리]]의 (1)에 의해 $n\,(W_{m_n})^2$은 $\pi/(2j)$로 수렴한다.

제곱근으로 옮긴다. $n\,(W_{m_n})^2 \ge 0$이므로 [[limit-of-absolute-value-and-square-root|절댓값과 제곱근의 극한]]의 (2)에 의해 $\sqrt{n\,(W_{m_n})^2}$은 $\sqrt{\pi/(2j)}$로 수렴한다. 제곱근 (2)에 의해 $\sqrt{n\,(W_{m_n})^2} = \sqrt{n}\,\sqrt{W_{m_n} W_{m_n}} = \sqrt{n}\,W_{m_n}$이다($0 \le W_{m_n}$).

끝의 세 수열은 $(j, k) = (2, 0)$, $(2, 1)$, $(2, -2)$인 경우이고 모두 $j + k \ge 0$을 만족한다. 이때 극한은 $\sqrt{\pi/4}$이고, 제곱근 (2)에 의해 $\sqrt{\pi/4}\,\sqrt{4} = \sqrt{\pi}$이며 $2 \cdot 2 = 4$이므로 제곱근 (1)의 유일성에 의해 $\sqrt{4} = 2$이다. 따라서 $\sqrt{\pi/4} = \sqrt{\pi}/2$이다.

**3의 증명.** (4)를 $j = 1$, $k = 0$에 쓴 것이다.

**5의 증명.** (1)의 왼쪽 부등식을 $2n + 1$에 쓰고 $n > 0$을 곱하면 $n\,(W_{2n+1})^2 \ge \frac{n\pi}{2(2n + 2)} = \frac{\pi}{4}\cdot\frac{n}{n + 1}$이다. $n \ge 2$이면 $2n - 2 \ge 2 \ge 1$이므로 (1)의 둘째 꼴의 오른쪽 부등식을 $2n - 2$에 쓰고 $n$을 곱하면 $n\,(W_{2n-2})^2 \le \frac{n\pi}{2(2n - 2)} = \frac{\pi}{4}\cdot\frac{n}{n - 1}$이다. $\blacksquare$
:::

## 예시와 반례

:::example[n = 4 에서 부등식 확인하기]
[[wallis-integrals|월리스 적분]]의 점화식 (4)에서 $W_2 = \pi/4$, $W_4 = \frac{3}{4}W_2 = 3\pi/16$입니다. 그러면 $(W_4)^2 = 9\pi^2/256$이고, (1)의 둘째 꼴은 $\frac{\pi}{10} \le \frac{9\pi^2}{256} \le \frac{\pi}{8}$입니다. 양쪽을 $\pi > 0$으로 나누면 $\frac{256}{90} \le \pi \le \frac{256}{72}$, 곧 $\frac{128}{45} \le \pi \le \frac{32}{9}$와 같습니다. 이것은 [[definition-of-pi|원주율]]의 (4)의 $2 < \pi < 4$보다 좁은 범위입니다. 첫째 꼴의 오른쪽 끝 $\frac{6\pi}{50}$을 쓰면 위 끝이 $\frac{256 \cdot 6}{9 \cdot 50} = \frac{256}{75}$으로 더 좁아집니다.
:::

:::counterexample[짝수 첨자만 모은 수열의 극한은 √(π/2) 가 아니다]
(3)의 극한 $\sqrt{\pi/2}$를 짝수 첨자에 그대로 옮기면 틀립니다. (4)에 의해 $n$번째 항이 $\sqrt{n}\,W_{2n}$인 수열의 극한은 $\sqrt{\pi}/2$이고, $\sqrt{\pi/2} = \sqrt{2}\cdot\sqrt{\pi}/2$이므로([[square-root-exists|제곱근의 존재]]의 (2)) 두 값은 $\sqrt{2}$배 다릅니다. 수열 $\sqrt{2n}\,W_{2n}$이라면 $\sqrt{2}\cdot\sqrt{\pi}/2 = \sqrt{\pi/2}$로 수렴하므로, 곱하는 수는 첨자에 맞춰 $\sqrt{2n}$이어야 합니다.
:::

## 확인 질문

:::check[(1)의 둘째 꼴 (W_n)^2 ≤ π/(2n) 을 n = 0 에 쓸 수 있는가?]
쓸 수 없습니다. $n = 0$이면 $\pi/(2n)$의 분모가 $0$입니다. 그래서 (1)은 $0$ 이상인 모든 $n$에서 쓸 수 있는 위 끝 $\pi(n + 2)/(2(n + 1)^2)$을 따로 둡니다. $n = 0$에서 그것은 $\pi$이고, $(W_0)^2 = \pi^2/4 \le \pi$는 [[definition-of-pi|원주율]]의 (4)의 $\pi < 4$와 같습니다.
:::

:::check[(4)에서 j = 1, k = −1 이면 무엇을 말하는가?]
$j + k = 0 \ge 0$이므로 쓸 수 있고, $n$번째 항이 $\sqrt{n}\,W_{n-1}$인 수열이 $\sqrt{\pi/2}$로 수렴한다는 뜻입니다. $n = 1$에서 첨자는 $0$이고 그 항은 $W_0 = \pi/2$입니다. 첨자를 하나 늦춰도 극한은 (3)과 같습니다.
:::
