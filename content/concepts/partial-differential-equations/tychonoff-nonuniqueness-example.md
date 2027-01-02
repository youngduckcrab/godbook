---
title: 티호노프의 유일하지 않은 해
title_en: Tychonoff's Example of Nonuniqueness
aliases: [티호노프의 예, 티호노프의 반례, 열방정식의 비유일성, 영이 아닌 영 초깃값 해, Tychonoff example, Tychonov example, nonuniqueness for the heat equation]
kind: theorem
field: partial-differential-equations
msc: ["35A02", "35K05", "35C10"]
level: grad
summary: "처음 온도가 어디서나 0 인데 그 뒤에 0 이 아닌 열방정식의 해가 있다. 멀리서 exp(ax²) 보다 빨리 커지는 해이다. 급수로 만들고, 급수와 그 모든 편도함수가 고르게 수렴한다는 것과 해의 크기를 코시 부등식으로 어림한다."
requires: [euclidean-metric-on-rn, partial-differential-equation, heat-equation-in-n-variables, uniqueness-for-the-heat-equation-on-rn, initial-value-problem-on-rn, termwise-partial-differentiation-of-series, holomorphic-derivatives-and-cauchy-estimates, complex-derivative, complex-derivative-rules, derivative-of-complex-exponential, complex-exponential-function, modulus-of-complex-number, higher-derivative, smooth-map-on-a-subset, exponential-function, exponential-power-series, limits-of-exponential-logarithm-and-powers, ratio-test-for-series, comparison-test, factorial-from-zero, series-indexed-from-zero, binomial-coefficient, derivative]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, Higher Dimensional Heat Equation 소절의 Remarks 의 셋째 항목 (heat.tex:522–548)"
    checked: original
    note: "출처의 g 는 t < 0 에서도 e^{−1/t²} 이다. 여기서는 t ≤ 0 에서 0 으로 두어 해가 t ≤ 0 에서 영함수가 되게 했다. 출처는 같은 꼴의 급수를 적고 콤팩트 집합 위의 고른 수렴을 증명 없이 말한다. 도함수의 어림 (1), 고른 수렴의 증명, 크기의 어림 (3)과 유일성 정리와의 비교 (4), (5)는 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbb{R}^2$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고 점을 $(x, t)$로 쓴다. 열방정식 $\partial_tu = \operatorname{lap} u$의 해는 [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]], 번호 열 $\alpha$와 $\partial_\alpha$는 [[partial-differential-equation|편미분방정식과 고전적 해]], 매끄럽다는 것은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], $k$계 도함수는 [[higher-derivative|고계도함수]], 0부터 번호가 붙은 급수의 합은 [[series-indexed-from-zero]], 계승은 [[factorial-from-zero]]의 것이다. $n = 1$이면 $\operatorname{lap} u = \partial_1\partial_1u$이다.

함수 $g : \mathbb{R} \to \mathbb{R}$를
$$
g(t) = \begin{cases} \exp(-t^{-2}) & (t > 0) \\ 0 & (t \le 0) \end{cases}
$$
로 정하고
$$
u(x, t) = \sum_{k=0}^{\infty} \frac{g^{(k)}(t)}{(2k)!}\,x^{2k}
$$
로 둔다. 다음이 성립한다.

1. (도함수의 크기) $g$는 매끄럽다. $t \le 0$이면 모든 $k \ge 0$에서 $g^{(k)}(t) = 0$이고, $t > 0$이면
   $$
   |g^{(k)}(t)| \le k!\,\Bigl(\frac{8}{t}\Bigr)^k\exp\Bigl(-\frac{1}{2t^2}\Bigr)
   $$
   이다.
2. (**영 초깃값의 영이 아닌 해**) 위의 급수는 모든 $(x, t) \in \mathbb{R}^2$에서 절대수렴한다. $u$는 $\mathbb{R}^2$에서 매끄럽고 $\mathbb{R}^2$ 전체에서 열방정식의 해이며, 모든 편도함수는 항별로 편미분한 급수의 합이다. 항별로 편미분한 급수는 모든 $R > 0$에서 $\{(x, t) : |x| \le R\}$ 위에서 고르게 수렴한다. $t \le 0$이면 $u(x, t) = 0$이고, $t > 0$이면 $u(0, t) = g(t) > 0$이다.
3. (크기) $t > 0$이면
   $$
   \begin{aligned}
   |u(x, t)| &\le \exp\Bigl(\frac{8x^2}{t} - \frac{1}{2t^2}\Bigr) \\
   &\le \exp(32x^4)
   \end{aligned}
   $$
   이다.
4. (**증가 조건을 어긴다**) $T > 0$이면, $\mathbb{R} \times [0, T]$의 모든 점에서 $u(x, t) \le A\exp(ax^2)$인 $0$ 이상인 실수 $A$, $a$는 없다.
5. (모든 초깃값과 모든 차원에서) $n$이 자연수, $T > 0$이고 $w : \mathbb{R}^n \times [0, T] \to \mathbb{R}$가 연속이며 $\mathbb{R}^n \times (0, T)$에서 열방정식의 해라 하자. 그러면 실수 $c$마다 $(x, t)$에서의 값이 $w(x, t) + c\,u(x_1, t)$인 함수도 그러하고 $t = 0$에서 $w$와 같으며, $c$가 다르면 서로 다르다. 곧 크기에 조건을 두지 않으면, 해가 하나라도 있는 초깃값 문제는 한없이 많은 해를 갖는다.
:::

:::english
Let $g(t) = \exp(-t^{-2})$ for $t > 0$ and $g(t) = 0$ for $t \le 0$, and put $u(x, t) = \sum_{k=0}^{\infty} \frac{g^{(k)}(t)}{(2k)!}x^{2k}$ for $(x, t) \in \mathbb{R}^2$.

1. (Size of the derivatives) $g$ is smooth, $g^{(k)}(t) = 0$ for $t \le 0$, and $|g^{(k)}(t)| \le k!\,(8/t)^k\exp(-1/(2t^2))$ for $t > 0$ and $k \ge 0$.
2. (**A nonzero solution with zero initial values**) The series converges absolutely at every point. The function $u$ is smooth and solves the heat equation on all of $\mathbb{R}^2$, and every partial derivative is the sum of the termwise differentiated series, which converges uniformly on $\{|x| \le R\}$ for every $R > 0$. Moreover $u(x, t) = 0$ for $t \le 0$ and $u(0, t) = g(t) > 0$ for $t > 0$.
3. (Size) $|u(x, t)| \le \exp(8x^2/t - 1/(2t^2)) \le \exp(32x^4)$ for $t > 0$.
4. (**The growth condition fails**) For $T > 0$ there are no $A, a \ge 0$ with $u(x, t) \le A\exp(ax^2)$ on $\mathbb{R} \times [0, T]$.
5. (All initial values, all dimensions) Let $w : \mathbb{R}^n \times [0, T] \to \mathbb{R}$ be continuous and solve the heat equation on $\mathbb{R}^n \times (0, T)$. For each real $c$ the function $w(x, t) + c\,u(x_1, t)$ has the same properties and the same values at $t = 0$, and different $c$ give different functions. So without a growth condition an initial value problem that has a solution has infinitely many.
:::

## 직관

열방정식은 보통 처음 온도를 주고 앞으로의 온도를 찾습니다. 여기서는 방향을 바꾸어 봅시다. 원점 $x = 0$에서 모든 시각의 온도 $u(0, t) = g(t)$와 기울기 $\partial_1u(0, t) = 0$을 주고, $x$ 방향으로 풀어 나갑니다. $\partial_1\partial_1u = \partial_tu$를 되풀이하면 $x$에 대한 $2k$계 도함수가 $t$에 대한 $k$계 도함수이므로 $u$의 $x$에 대한 멱급수는 위의 식일 수밖에 없습니다.

이제 $g$를 고릅니다. 시각 $0$까지는 아무 일도 없다가 그 뒤에 매끄럽게 솟아오르는 함수이면 됩니다. 그러면 처음 온도는 어디서나 $0$인데 원점은 저절로 더워집니다. 열은 어디에서 왔을까요? 무한히 먼 곳입니다. 해는 멀리서 아주 커지고, $A$와 $a$를 어떻게 잡아도 $Ae^{ax^2}$으로 눌리지 않습니다. [[uniqueness-for-the-heat-equation-on-rn|증가 조건과 유일성]]이 막아 둔 것이 바로 이런 해입니다.

급수가 수렴하는 까닭은 $(2k)!$이 $k!$보다 훨씬 크기 때문입니다. $g$의 $k$계 도함수는 $k!$보다도 조금 더 빨리 커지지만 $(2k)!$에는 미치지 못합니다. 그 크기를 도함수의 식으로 재기는 번거롭고, $e^{-1/z^2}$을 복소평면에서 보고 코시 부등식을 쓰면 한 줄에 나옵니다.

## 증명

:::idea
$e^{-1/z^2}$을 $t$를 중심으로 하고 반지름이 $\frac{t}{8}$인 원 위에서 어림해 (1)을 얻습니다. $t$에 대해 가장 큰 값을 잡으면 $t$에 무관한 상한이 나오고, 그것으로 급수의 모든 항을 한꺼번에 누릅니다.
:::

:::hint
$s = \frac1t$로 두면 (1)의 오른쪽은 $k!\,8^ks^ke^{-s^2/2}$입니다. $s$에 대한 최댓값을 구하고 $k! \ge (k/e)^k$과 견주어 보세요.
:::

:::hint
(3)에는 $(k!)^2 \le (2k)!$을 씁니다. (4)는 계산이 필요 없습니다. 유일성 정리의 최대 원리를 $M = 0$으로 써 보세요.
:::

:::proof
**1의 증명.** $z \ne 0$인 복소수 $z$에서 $\mathsf{G}(z) = \exp(-z^{-2})$로 두면 $\mathsf{G}$는 정칙함수이다([[complex-derivative-rules|복소 미분의 법칙]], [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)). $t > 0$에서 $\mathsf{G}(t) = g(t)$이고, 복소 미분의 차분몫을 실수에서만 본 것이 실수의 미분이므로 $t > 0$에서 $g$는 무한 번 미분가능하고 $g^{(k)}(t) = \mathsf{G}^{(k)}(t)$이다([[complex-derivative|복소 미분]]의 (6)).

$t > 0$이고 $|z - t| = \frac{t}{8}$이라 하자. $z = t(1 + w)$로 쓰면 $|w| = \frac18$이고
$$
\begin{aligned}
\Bigl|\frac{1}{(1 + w)^2} - 1\Bigr| &= \frac{|w|\,|2 + w|}{|1 + w|^2} \\
&\le \frac{\frac18 \cdot \frac{17}{8}}{\bigl(\frac78\bigr)^2} = \frac{17}{49}
\end{aligned}
$$
이므로 $\operatorname{Re}(z^{-2}) \ge t^{-2}\bigl(1 - \frac{17}{49}\bigr) = \frac{32}{49t^2} \ge \frac{1}{2t^2}$이다. $|\exp(\zeta)| = \exp(\operatorname{Re}\zeta)$이므로([[complex-exponential-function|복소 지수함수]]) 그 원 위에서 $|\mathsf{G}(z)| \le \exp\bigl(-\frac{1}{2t^2}\bigr)$이다. $\mathsf{G}$는 $B(t, \frac{t}{4})$에서 정칙이므로 [[holomorphic-derivatives-and-cauchy-estimates|코시 부등식]]의 (3)을 반지름 $\frac{t}{8}$로 쓰면 (1)의 부등식이다.

이 부등식과 [[limits-of-exponential-logarithm-and-powers|지수함수·로그·거듭제곱의 극한]]의 (6)에 의해 $t \to 0+$에서 $t^{-1}g^{(k)}(t) \to 0$이다($s = \frac1t$로 두면 $s \ge 1$에서 $s^{k+1}e^{-s^2/2} \le s^{k+1}e^{-s/2}$이다). $t < 0$에서 $g$는 영함수이다. $g^{(k)}$가 $\mathbb{R}$에서 있고 $t \le 0$에서 $0$이면, $0$에서의 차분몫 $t^{-1}g^{(k)}(t)$의 극한이 $0$이므로 $g^{(k+1)}(0) = 0$이다. $k$에 대한 귀납으로 $g$는 $\mathbb{R}$에서 무한 번 미분가능하고 $t \le 0$에서 모든 도함수가 $0$이다.

**2의 증명.** 먼저 $t$에 무관한 상한을 구한다. $l$이 자연수일 때 $s > 0$에서 $s^le^{-s^2/2}$의 도함수는 $s^{l-1}(l - s^2)e^{-s^2/2}$이므로 최댓값은 $s = \sqrt{l}$에서 $l^{l/2}e^{-l/2} = \bigl(\frac{l^l}{e^l}\bigr)^{1/2}$이다. [[exponential-power-series|지수함수의 멱급수]]의 (3)에 의해 $\frac{l^l}{l!} \le e^l$이므로 이 값은 $(l!)^{1/2}$ 이하이다. 따라서 (1)에 의해 모든 실수 $t$와 모든 $l \ge 0$에서
$$
|g^{(l)}(t)| \le 8^l(l!)^{3/2}
$$
이다($l = 0$이면 $|g| \le 1$이다).

$f_k(x, t) = \frac{g^{(k)}(t)}{(2k)!}x^{2k}$로 쓰자. $f_k$는 매끄럽다. 번호 열 $\alpha$에 $1$이 $j$번, $2$가 $m$번 나온다고 하자. $2k < j$이면 $\partial_\alpha f_k = 0$이고, $2k \ge j$이면
$$
\partial_\alpha f_k(x, t) = \frac{g^{(k+m)}(t)}{(2k - j)!}\,x^{2k-j}
$$
이다. $R \ge 1$이고 $|x| \le R$이면 그 절댓값은
$$
M_k = \frac{8^{k+m}\bigl((k + m)!\bigr)^{3/2}R^{2k}}{(2k - j)!}
$$
이하이다. 이웃한 항의 비는
$$
\begin{aligned}
\frac{M_{k+1}}{M_k} &= \frac{8R^2(k + m + 1)^{3/2}}{(2k + 2 - j)(2k + 1 - j)}
\end{aligned}
$$
이고 $k \to \infty$에서 $0$으로 가므로 $(M_k)$의 급수는 수렴한다([[ratio-test-for-series|비 판정법]]의 (2)). $M_k$는 $t$에 따르지 않는다. 그러므로 $(\partial_\alpha f_k)$의 급수는 $\{|x| \le R\}$ 위에서 고르게 수렴하고, $(\partial_\alpha f_k)$는 $\mathbb{R}^2$에서 국소적으로 지배된다. [[termwise-partial-differentiation-of-series|함수항 급수의 항별 편미분]]의 (5), (6)에 의해 $u$는 모든 $r$에서 $r$번 연속미분가능하고 항별로 편미분할 수 있다. 특히
$$
\begin{aligned}
\partial_1\partial_1u &= \sum_{k=1}^{\infty} \frac{g^{(k)}(t)}{(2k - 2)!}x^{2k-2} \\
&= \sum_{k=0}^{\infty} \frac{g^{(k+1)}(t)}{(2k)!}x^{2k} = \partial_tu
\end{aligned}
$$
이다. $t \le 0$이면 모든 항이 $0$이고, $x = 0$이면 $k = 0$인 항만 남는다.

**3의 증명.** $(k!)^2 \le (2k)!$이므로(몫은 [[binomial-coefficient|이항계수]] $\binom{2k}{k}$이고 $1$ 이상이다) (1)에 의해
$$
\begin{aligned}
|u(x, t)| &\le e^{-1/(2t^2)}\sum_{k=0}^{\infty} \frac{k!}{(2k)!}\Bigl(\frac{8x^2}{t}\Bigr)^k \\
&\le e^{-1/(2t^2)}\sum_{k=0}^{\infty} \frac{1}{k!}\Bigl(\frac{8x^2}{t}\Bigr)^k \\
&= \exp\Bigl(\frac{8x^2}{t} - \frac{1}{2t^2}\Bigr)
\end{aligned}
$$
이다. $s = \frac1t$로 두면 $8x^2s - \frac{s^2}{2} = 32x^4 - \frac12(s - 8x^2)^2 \le 32x^4$이다.

**4의 증명.** 그런 $A$, $a$가 있다고 하자. $u$는 $\mathbb{R} \times [0, T]$에서 연속인 해이고 $u(x, 0) = 0$이므로 증가 조건과 유일성의 (1)을 $n = 1$, $M = 0$으로 쓰면 $u \le 0$이다. $u(0, T) = g(T) > 0$에 어긋난다.

**5의 증명.** $(x, t)$에서의 값이 $u(x_1, t)$인 함수의 $x$에 대한 라플라시안은 $(\partial_1\partial_1u)(x_1, t)$이므로 이 함수는 $\mathbb{R}^{n+1}$에서 열방정식의 해이고 $t \le 0$에서 $0$이다. 해의 일차결합은 해이다. $(0, T)$에서의 값 $w(0, T) + c\,g(T)$는 $c$마다 다르다.
:::

## 예시와 반례

:::example[처음 온도가 0 일 때의 해 셋]
$\mathbb{R} \times [0, 1]$에서 영함수, $u$, $-u$는 모두 처음 온도가 $0$인 매끄러운 해입니다. 이 가운데 유계인 것은 영함수뿐입니다. 물리에서 "처음에 차가웠던 막대는 그대로 차갑다"고 말할 때에는 멀리서 열이 몰려오지 않는다는 조건을 말없이 쓰고 있습니다. 그 조건을 수식으로 적은 것이 $|u| \le Ae^{ax^2}$입니다.
:::

:::example[u 는 시각 0 을 지나서도 매끄럽다]
$u$는 $t < 0$에서도 정해져 있고 시공간 전체에서 매끄러운 해입니다. 과거 전체에서 $0$이던 온도가 $0$이 아니게 됩니다. 열방정식의 해는 어느 한 시각의 값만으로 앞날이 정해지지 않습니다. 공간이 유계가 아니면 멀리서 무슨 일이 있는지를 함께 말해야 합니다.
:::

:::counterexample[멱급수로 쓸 수 있는 g 로는 만들 수 없다]
$g$가 $t = 0$의 둘레에서 $t$의 멱급수의 합이고 모든 $g^{(k)}(0) = 0$이면 $g$는 그 둘레에서 영함수입니다. 이 만들기에는 모든 도함수가 $0$인데도 영함수가 아닌 매끄러운 함수가 꼭 필요합니다. 시각 $0$에 아무 기척도 없다가 시작해야 하기 때문입니다.
:::

:::counterexample[각 시각에 모양을 보고 어림하면 안 된다]
$t > 0$을 하나 정하면 (3)에 의해 $|u(x, t)| \le \exp\bigl(\frac{8}{t}x^2\bigr)$이므로 그 시각의 온도는 $e^{ax^2}$ 꼴로 눌립니다. 이때의 $a = \frac8t$는 $t$가 $0$에 가까우면 한없이 커집니다. (4)가 말하는 것은 모든 $t \in [0, T]$에 함께 통하는 $a$가 없다는 것입니다. 유일성 정리의 증가 조건은 시각에 대해 고른 조건입니다.
:::

## 확인 질문

:::check[x 를 고정하고 t → 0+ 이면 u(x, t) 는 어떻게 되는가? (3)으로 답하라.]
$0$으로 갑니다. (3)에서 $\frac{8x^2}{t} - \frac{1}{2t^2} = \frac{1}{2t^2}(16x^2t - 1)$은 $-\infty$로 갑니다. $|x| \le R$에서는 $x^2$을 $R^2$으로 바꾸면 되므로 이 수렴은 고릅니다.
:::

:::check[(4)와 (3)을 함께 보면 u 가 멀리서 커지는 빠르기에 대해 무엇을 알 수 있는가?]
위로는 $e^{32x^4}$을 넘지 않고, $\mathbb{R} \times [0, T]$에서 $e^{ax^2}$ 꼴의 어떤 함수로도 눌리지 않습니다. 정확한 빠르기가 그 사이의 어디인지는 이 두 결과만으로 알 수 없습니다.
:::
