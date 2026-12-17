---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-17
---

:::exercise[W_9 와 W_10 의 값]
[[values-of-wallis-integrals|월리스 적분의 값]]의 공식으로 $W_9$와 $W_{10}$을 구하고, 두 값이 [[wallis-integrals|월리스 적분]]의 (5)를 $n = 10$에서 만족하는지 확인하라.
:::

:::solution
[[values-of-wallis-integrals|월리스 적분의 값]]의 (2)를 $n = 4$에, (1)을 $n = 5$에 쓴다. 같은 항목의 (3)에 의해 $(4!)^2\,C(8, 4) = 8!$, 곧 $576\,C(8, 4) = 40320$이므로 $C(8, 4) = 70$이고, $(5!)^2\,C(10, 5) = 10!$, 곧 $14400\,C(10, 5) = 3628800$이므로 $C(10, 5) = 252$이다. 따라서
$$
\begin{aligned}
W_9 &= \frac{4^4}{9 \cdot C(8, 4)} = \frac{256}{630} = \frac{128}{315}, \\
W_{10} &= \frac{\pi}{2} \cdot \frac{C(10, 5)}{4^5} = \frac{\pi}{2} \cdot \frac{252}{1024} \\
&= \frac{63\pi}{512}
\end{aligned}
$$
이다. [[wallis-integrals|월리스 적분]]의 (5)는 $n = 10$에서 $10\,W_{10}\,W_9 = \pi/2$라는 것인데, 실제로
$$
10 \cdot \frac{63\pi}{512} \cdot \frac{128}{315} = \frac{80640\,\pi}{161280} = \frac{\pi}{2}
$$
이다.
:::

:::exercise[사인의 세제곱과 코사인의 네제곱]
월리스 적분의 일차결합으로 고쳐 써서 다음 두 적분을 구하라.
$$
\begin{gathered}
\int_0^{\pi/2} (\sin t)^3 (\cos t)^4\,dt, \\
\int_0^{\pi/2} (\sin t)^2 (\cos t)^4\,dt
\end{gathered}
$$
:::

:::solution
[[cosine-and-sine|코사인과 사인]]의 (4)에 의해 모든 실수 $t$에서 $(\cos t)^2 = 1 - (\sin t)^2$이므로, $s = \sin t$로 쓰면 [[power-of-a-real-number|실수의 거듭제곱]]의 (2)에 의해
$$
\begin{aligned}
(\cos t)^4 &= \bigl((\cos t)^2\bigr)^2 = (1 - s^2)^2 \\
&= 1 - 2s^2 + s^4
\end{aligned}
$$
이다. 따라서 $(\sin t)^3(\cos t)^4 = s^3 - 2s^5 + s^7$이고 $(\sin t)^2(\cos t)^4 = s^2 - 2s^4 + s^6$이다. [[wallis-integrals|월리스 적분]]의 (1)에 의해 $(\sin t)^n$들은 $[0, \pi/2]$에서 리만 적분가능하므로, [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 두 적분은 각각
$$
\begin{gathered}
W_3 - 2W_5 + W_7, \\
W_2 - 2W_4 + W_6
\end{gathered}
$$
이다. [[wallis-integral-examples|월리스 적분의 계산 예]]의 (1)의 값을 넣으면
$$
\begin{aligned}
\frac{2}{3} - \frac{16}{15} + \frac{16}{35} &= \frac{70 - 112 + 48}{105} \\
&= \frac{2}{35}, \\
\frac{\pi}{4} - \frac{6\pi}{16} + \frac{5\pi}{32} &= \frac{8\pi - 12\pi + 5\pi}{32} \\
&= \frac{\pi}{32}
\end{aligned}
$$
이다. 코사인의 지수가 짝수인 이 꼴에서는 사인의 지수의 홀짝이 바뀌지 않으므로, 첫째 적분에는 홀수 첨자의 월리스 적분만 나와 유리수가 되고 둘째 적분에는 짝수 첨자의 것만 나와 $\pi$의 유리수배가 된다.
:::

:::exercise[3n + 1 의 제곱근으로 누르는 중심 이항계수]
$0$ 이상인 정수 $n$에 대하여 $a_n = C(2n, n)/4^n$으로 두자.

1. $0$ 이상인 모든 정수 $n$에서 $a_n \le 1/\sqrt{3n + 1}$임을 귀납법으로 보이고, 등호가 정확히 $n = 0, 1$에서 성립함을 보여라.
2. 자연수 $n$에서 이 어림과 [[central-binomial-coefficient-and-wallis|중심 이항계수의 월리스 어림]]의 (1)의 위 끝 $1/\sqrt{n\pi}$를 견주어, $n \le 5$이면 1의 위 끝이 더 작고, 어떤 자연수 $N$ 이상의 모든 $n$에서는 월리스 어림의 위 끝이 더 작음을 보여라.
:::

:::solution
**1.** 양변이 양수이므로 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 보일 것은 $(3n + 1)\,a_n^2 \le 1$이다. $n = 0$이면 $a_0 = C(0, 0)/1 = 1$이므로 $(3 \cdot 0 + 1) \cdot 1 = 1$이다.

$n$에서 성립한다고 하자. [[values-of-wallis-integrals|월리스 적분의 값]]의 (4)에 의해 $a_{n+1} = \frac{2n + 1}{2n + 2}\,a_n$이므로
$$
\begin{aligned}
(3n + 4)\,a_{n+1}^2 &= \frac{(2n + 1)^2 (3n + 4)}{(2n + 2)^2 (3n + 1)} \\
&\qquad \cdot (3n + 1)\,a_n^2
\end{aligned}
$$
이다. 전개하면
$$
\begin{aligned}
(2n + 1)^2(3n + 4) &= 12n^3 + 28n^2 \\
&\qquad + 19n + 4, \\
(2n + 2)^2(3n + 1) &= 12n^3 + 28n^2 \\
&\qquad + 20n + 4
\end{aligned}
$$
이고 둘째에서 첫째를 빼면 $n \ge 0$이다. 그래서 오른쪽의 분수는 $1$ 이하이고, 귀납 가정 $(3n + 1)\,a_n^2 \le 1$과 함께 $(3n + 4)\,a_{n+1}^2 \le 1$이다. [[mathematical-induction|수학적 귀납법]]에 의해 모든 $n$에서 $a_n \le 1/\sqrt{3n + 1}$이다.

등호: $n = 1$이면 $a_1 = 2/4 = 1/2 = 1/\sqrt{4}$이다. $n \ge 1$이면 위의 차가 $n > 0$이어서 분수가 $1$보다 작고, $(3n + 1)\,a_n^2 > 0$이므로 $(3n + 4)\,a_{n+1}^2 < (3n + 1)\,a_n^2 \le 1$이다. 따라서 $n \ge 2$에서는 등호 없이 $a_n < 1/\sqrt{3n + 1}$이다.

**2.** [[square-root-exists|제곱근의 존재]]의 (2)와 [[order-properties-of-reals|실수의 순서의 성질]]의 (6)의 (ii)에 의해 양수의 제곱근은 순서를 지키고 역수는 순서를 뒤집으므로, $1/\sqrt{3n + 1} < 1/\sqrt{n\pi}$인 것은 정확히 $n\pi < 3n + 1$, 곧 $n(\pi - 3) < 1$일 때이고, $1/\sqrt{n\pi} < 1/\sqrt{3n + 1}$인 것은 정확히 $n(\pi - 3) > 1$일 때이다. [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)에 의해 $3 < \pi < 16/5$이므로 $0 < \pi - 3 < 1/5$이다.

- $n \le 5$이면 $n(\pi - 3) < n/5 \le 1$이므로 1의 위 끝 $1/\sqrt{3n + 1}$이 더 작다.
- $\pi - 3 > 0$이므로 [[archimedean-property|아르키메데스 성질]]의 (2)에 의해 $1 < N(\pi - 3)$인 자연수 $N$이 있고, $n \ge N$이면 $n(\pi - 3) \ge N(\pi - 3) > 1$이므로 월리스 어림의 위 끝 $1/\sqrt{n\pi}$가 더 작다.
:::

:::exercise[월리스 곱의 역수]
$0$ 이상인 정수 $n$에 대하여
$$
p_n = \frac{(2n + 1)\,C(2n, n)^2}{4^{2n}}
$$
으로 두자.

1. $p_0 = 1$이고, 자연수 $n$에서 $p_n = p_{n-1}\bigl(1 - 1/(4n^2)\bigr)$임을 보여라.
2. $n$번째 항이 $p_n$인 수열이 $2/\pi$로 수렴함을 보이고, $0$ 이상인 모든 정수 $n$에서 다음을 보여라.
   $$
   \frac{2}{\pi} \le p_n \le \frac{2n + 2}{2n + 1} \cdot \frac{2}{\pi}
   $$
:::

:::solution
[[wallis-product|월리스 곱]]의 $w_n$으로 쓰면 정의에서 $p_n\,w_n = 1$, 곧 $p_n = w_n^{-1}$이다. 월리스 곱의 (3)의 아래 끝은 양수이므로 $w_n > 0$이다.

**1.** $p_0 = w_0^{-1} = 1$이다(월리스 곱의 (1)). 자연수 $n$에서 월리스 곱의 (1)을 $n - 1$에 쓰면
$$
w_n = w_{n-1} \cdot \frac{(2n)^2}{(2n - 1)(2n + 1)}
$$
이다. 한편
$$
\begin{aligned}
1 - \frac{1}{4n^2} &= \frac{4n^2 - 1}{4n^2} \\
&= \frac{(2n - 1)(2n + 1)}{(2n)^2}
\end{aligned}
$$
이므로, 역수를 취하면 $p_n = p_{n-1}\bigl(1 - 1/(4n^2)\bigr)$이다.

**2.** 월리스 곱의 (4)에 의해 $(w_n)$은 $\pi/2 \ne 0$으로 수렴하고 모든 항이 $0$이 아니므로, [[limit-of-sum-and-product|극한의 사칙연산]]의 (4)에 의해 $(p_n) = (w_n^{-1})$은 $(\pi/2)^{-1} = 2/\pi$로 수렴한다. 월리스 곱의 (3)
$$
\frac{2n + 1}{2n + 2} \cdot \frac{\pi}{2} \le w_n \le \frac{\pi}{2}
$$
의 각 변은 양수이므로 역수를 취하면 부등호가 뒤집혀 $2/\pi \le p_n \le \frac{2n + 2}{2n + 1} \cdot \frac{2}{\pi}$이다.

1의 점화식을 되풀이하면 $p_n$은 $1 - 1/4$, $1 - 1/16$, $\dots$, $1 - 1/(4n^2)$을 차례로 곱한 수이고, 각 인수가 $1$보다 작으므로 $p_n$은 줄어들고, 2는 그 값이 위에서 $2/\pi$로 다가간다는 것을 말한다.
:::

:::exercise[첨자를 두 배·네 배로 늘린 월리스 적분의 비]
$n$번째 항이 각각 $W_{2n}/W_n$, $W_{4n}/W_n$인 두 수열의 극한을 구하라.
:::

:::solution
[[wallis-integrals|월리스 적분]]의 (6)에 의해 모든 $W_m$은 양수이므로 두 비가 정해지고
$$
\begin{gathered}
\frac{W_{2n}}{W_n} = \frac{\sqrt{n}\,W_{2n}}{\sqrt{n}\,W_n}, \\
\frac{W_{4n}}{W_n} = \frac{\sqrt{n}\,W_{4n}}{\sqrt{n}\,W_n}
\end{gathered}
$$
이다. [[limit-of-wallis-integrals|월리스 적분의 극한]]의 (4)를 $(j, k) = (1, 0)$, $(2, 0)$, $(4, 0)$에 쓰면 분모, 첫째 분자, 둘째 분자의 수열은 각각
$$
\sqrt{\frac{\pi}{2}}, \qquad \sqrt{\frac{\pi}{4}}, \qquad \sqrt{\frac{\pi}{8}}
$$
로 수렴한다. 분모의 극한이 $0$이 아니고 분모의 항이 모두 양수이므로, [[limit-of-sum-and-product|극한의 사칙연산]]의 (4)에 의해 두 수열은 각각
$$
\begin{gathered}
\frac{\sqrt{\pi/4}}{\sqrt{\pi/2}} = \sqrt{\frac{1}{2}}, \\
\frac{\sqrt{\pi/8}}{\sqrt{\pi/2}} = \sqrt{\frac{1}{4}} = \frac{1}{2}
\end{gathered}
$$
로 수렴한다. 여기서 [[square-root-exists|제곱근의 존재]]의 (2)의 $\sqrt{ab} = \sqrt{a}\sqrt{b}$를 $\pi/4 = (\pi/2)(1/2)$, $\pi/8 = (\pi/2)(1/4)$에 썼다.

$W_m$은 대략 $\sqrt{\pi/(2m)}$이므로 첨자를 $4$배로 늘리면 값이 약 절반이 된다는 것이 둘째 극한이다.
:::

:::exercise[첨자가 등차가 아닐 때]
[[limit-of-wallis-integrals|월리스 적분의 극한]]의 (4)는 첨자 $jn + k$에서 $j$가 자연수일 것을 요구한다.

1. $j = 0$, $k = 3$으로 놓은 수열, 곧 $n$번째 항이 $\sqrt{n}\,W_3$인 수열은 수렴하지 않음을 보여라.
2. 첨자가 $n^2$인 경우, $n$번째 항이 $n\,W_{n^2}$인 수열은 $\sqrt{\pi/2}$로 수렴하고 $n$번째 항이 $\sqrt{n}\,W_{n^2}$인 수열은 $0$으로 수렴함을 보여라.
:::

:::solution
**1.** [[wallis-integral-examples|월리스 적분의 계산 예]]의 (1)에 의해 $W_3 = 2/3$이다. 수열 $\bigl((2/3)\sqrt{n}\bigr)$이 수렴한다면 [[convergent-sequence-is-bounded|수렴하는 수열은 유계이다]]의 (2)에 의해 모든 $n$에서 $(2/3)\sqrt{n} \le B$인 실수 $B$가 있다. $n = 1$에서 $B \ge 2/3 > 0$이다. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $(3B/2)^2 < n$인 자연수 $n$이 있고, $0 \le 3B/2$이므로 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $3B/2 < \sqrt{n}$, 곧 $B < (2/3)\sqrt{n}$이어서 모순이다. 따라서 수렴하지 않는다. 극한 $\sqrt{\pi/(2j)}$의 분모가 $j = 0$에서 $0$이 되는 것과 맞는다.

**2.** 자연수 $n$에서 $n^2 \ge 1$이므로 [[limit-of-wallis-integrals|월리스 적분의 극한]]의 (1)의 둘째 꼴을 첨자 $n^2$에 쓰면
$$
\frac{\pi}{2(n^2 + 1)} \le (W_{n^2})^2 \le \frac{\pi}{2n^2}
$$
이고, 각 변에 $n^2$을 곱하면
$$
\frac{\pi}{2}\Bigl(1 - \frac{1}{n^2 + 1}\Bigr) \le \bigl(n\,W_{n^2}\bigr)^2 \le \frac{\pi}{2}
$$
이다. $0 < 1/(n^2 + 1) \le 1/n$이고 [[basic-limits|기본 극한]]의 (2)에 의해 $1/n$은 $0$으로 수렴하므로 [[squeeze-lemma|조임 정리]]의 (1)에 의해 $1/(n^2 + 1)$은 $0$으로 수렴하고, [[limit-of-sum-and-product|극한의 사칙연산]]의 (5)에 의해 왼쪽 끝은 $\pi/2$로 수렴한다. 다시 조임 정리의 (1)에 의해 $(n\,W_{n^2})^2$은 $\pi/2$로 수렴하고, $n\,W_{n^2} \ge 0$이므로 [[limit-of-absolute-value-and-square-root|절댓값과 제곱근의 극한]]의 (2)와 제곱근의 존재의 (2)($\sqrt{aa} = a$)에 의해 $n\,W_{n^2}$은 $\sqrt{\pi/2}$로 수렴한다.

또 $\sqrt{n}\,W_{n^2} = (1/\sqrt{n}) \cdot n\,W_{n^2}$이다. 절댓값과 제곱근의 극한의 (2)에 의해 $1/\sqrt{n} = \sqrt{1/n}$은 $\sqrt{0} = 0$으로 수렴하므로, 극한의 사칙연산의 (3)에 의해 $\sqrt{n}\,W_{n^2}$은 $0 \cdot \sqrt{\pi/2} = 0$으로 수렴한다.

첨자가 $n^2$처럼 빨리 자라면 맞추어 곱할 수는 $\sqrt{n}$이 아니라 $n$이다. $\sqrt{n}$을 곱한 수열의 극한 $0$은 (4)가 주는 양수 $\sqrt{\pi/(2j)}$ 가운데 어느 것과도 다르다.
:::
