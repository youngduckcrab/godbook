---
title: 반직선의 스타인 해
title_en: Stein Solution for a Half-Line
aliases: [스타인 방정식의 해, 스타인 해, "f_x′(w) − w f_x(w) = χ(w ≤ x) − Φ(x)", solution of the Stein equation, Stein equation for a half-line]
kind: definition
field: probability
msc: ["60F05", "60E05"]
level: undergrad
summary: "실수 x 마다 w ≤ x 이면 Φ(w)(1 − Φ(x))/φ(w), w ≥ x 이면 Φ(x)(1 − Φ(w))/φ(w) 인 함수 f_x 를 정한다. f_x 는 연속이고 w ≠ x 에서 도함수가 g_x(w) = w f_x(w) + χ(w ≤ x) − Φ(x) 이며, 모든 확률변수 W 에서 P(W ≤ x) − Φ(x) 는 g_x(W) 의 기댓값에서 W f_x(W) 의 기댓값을 뺀 것이다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, interval, limit-of-a-function, continuous-function, derivative, differentiable-implies-continuous, derivative-rules, standard-normal-density, standard-normal-cumulative-function, gaussian-tail-bounds, discrete-probability-space, random-variable-and-its-distribution, expectation, linearity-of-expectation]
proof: full
sources:
  - ref: ross-fundamentals-stein-method
    loc: "2 Normal Approximation, Lemma 2.2 와 그 증명 p.6–7, Corollary 2.3 p.7; 3.6 Normal approximation in the Kolmogorov metric, Theorem 3.24 p.33"
    checked: original
    note: "출처 Lemma 2.2 는 미분방정식 (2.1) f_x′(w) − w f_x(w) = I[w ⩽ x] − Φ(x) 의 하나뿐인 유계인 해를 적분 두 개로 적고, 그 증명은 (2.1)의 양변에 e^{−w²/2} 을 곱해 적분하는 길을 보인 뒤 이 항목의 정의와 같은 닫힌 꼴 √(2π)e^{w²/2}Φ(w)(1 − Φ(x)) (w ⩽ x), √(2π)e^{w²/2}Φ(x)(1 − Φ(w)) (w > x) 를 적는다(p.7). √(2π)e^{w²/2} 은 1/φ(w) 이다. 이 항목은 닫힌 꼴을 정의로 삼고 미분해서 (1)을 확인하며, 해가 하나뿐이라는 것은 다루지 않는다. 출처의 Corollary 2.3 은 모든 확률변수 W 에서 |P(W ⩽ x) − Φ(x)| = |E[f_x′(W) − W f_x(W)]| 라고 진술하고, Theorem 3.24 는 이것을 기댓값이 유한한 W 에 대해 x 의 상한을 취한 꼴로 다시 적는다. w = x 에서는 f_x 의 미분계수가 없으므로 이 항목은 f_x′ 대신 모든 실수에서 정한 g_x 로 (2)를 적고, 두 기댓값이 따로 있다는 것을 (4)로 보인다."
  - ref: vershynin-berry-esseen
    loc: "8 Solving Stein’s ODE, 식 (8.1)–(8.3) p.12–13"
    checked: original
    note: "출처는 반직선 대신 유계인 연속함수 h 에 대한 스타인 방정식 f′(x) − xf(x) = h(x) − E h(G) 를 적분 꼴로 푼다. 반직선의 지시함수는 연속이 아니어서 출처는 그것을 꺾은선으로 바꾼 함수에 이 해를 쓴다. 이 항목은 지시함수를 그대로 둔다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
표준정규 밀도함수 $\varphi$는 [[standard-normal-density|표준정규 밀도함수]]의 것이고 표준정규 누적함수 $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이다. 미분가능과 미분계수는 [[derivative|미분계수와 도함수]]의 것이고, 확률변수는 [[random-variable-and-its-distribution|확률변수와 그 분포]], 기댓값은 [[expectation|기댓값]]의 것이다. $x$를 실수라 하자.

**스타인 해.** 실수 $w$마다
$$
\begin{aligned}
&f_x(w) \\
&= \begin{cases}
\dfrac{\Phi(w)\,(1 - \Phi(x))}{\varphi(w)} & (w \le x) \\[2ex]
\dfrac{\Phi(x)\,(1 - \Phi(w))}{\varphi(w)} & (w \ge x)
\end{cases}
\end{aligned}
$$
로 정한다. $w = x$이면 두 식의 값이 같으므로 수 하나가 정해진다. 함수 $f_x : \mathbb{R} \to \mathbb{R}$를 반직선 $\{y \in \mathbb{R} : y \le x\}$의 **스타인 해**(Stein solution)라 한다. 또 실수 $w$마다
$$
\begin{aligned}
&g_x(w) \\
&= \begin{cases}
w f_x(w) + 1 - \Phi(x) & (w \le x) \\
w f_x(w) - \Phi(x) & (w > x)
\end{cases}
\end{aligned}
$$
로 함수 $g_x : \mathbb{R} \to \mathbb{R}$를 정한다.

다음이 성립한다. 아래에서 $w$는 실수이다.

1. (연속과 도함수) $f_x$는 연속함수이고, $w \ne x$인 모든 $w$에서 미분가능하며 $f_x'(w) = g_x(w)$이다.
2. (확률변수의 등식) $W$가 이산 확률공간 위의 확률변수이면 확률변수 $W f_x(W)$와 $g_x(W)$의 기댓값이 있고
   $$
   \begin{aligned}
   &P(W \le x) - \Phi(x) \\
   &\quad = \mathbb{E}\bigl(g_x(W)\bigr) - \mathbb{E}\bigl(W f_x(W)\bigr)
   \end{aligned}
   $$
   이다. 여기서 $P(W \le x)$는 사건 $\{\omega \in \Omega : W(\omega) \le x\}$의 확률이고($\Omega$는 표본공간), $\omega$에서의 두 확률변수의 값은 $W(\omega)f_x(W(\omega))$와 $g_x(W(\omega))$이다. $W$ 자신의 기댓값이 있다고 가정하지 않는다.
3. (대칭) $f_{-x}(-w) = f_x(w)$이다. $w \ne x$이면 $g_{-x}(-w) = -g_x(w)$이다.
4. (유계) $|w f_x(w)| \le 1$이다.
:::

:::english
The standard normal density function $\varphi$ and the standard normal cumulative distribution function $\Phi$ are those of the entries on them. Differentiability and the derivative at a point are those of the entry on derivatives, random variables are those of the entry on random variables and their distributions, and expected values are those of the entry on expected values. Let $x$ be a real number.

**Stein solution.** For each real number $w$ put
$$
\begin{aligned}
&f_x(w) \\
&= \begin{cases}
\dfrac{\Phi(w)\,(1 - \Phi(x))}{\varphi(w)} & (w \le x) \\[2ex]
\dfrac{\Phi(x)\,(1 - \Phi(w))}{\varphi(w)} & (w \ge x).
\end{cases}
\end{aligned}
$$
For $w = x$ the two expressions have the same value, so a single number is determined. The function $f_x : \mathbb{R} \to \mathbb{R}$ is called the **Stein solution** for the half-line $\{y \in \mathbb{R} : y \le x\}$. Also, for each real number $w$ put
$$
\begin{aligned}
&g_x(w) \\
&= \begin{cases}
w f_x(w) + 1 - \Phi(x) & (w \le x) \\
w f_x(w) - \Phi(x) & (w > x),
\end{cases}
\end{aligned}
$$
which defines a function $g_x : \mathbb{R} \to \mathbb{R}$.

The following hold, where $w$ is a real number.

1. (Continuity and derivative) $f_x$ is continuous, and at every $w \ne x$ it is differentiable with $f_x'(w) = g_x(w)$.
2. (Identity for random variables) If $W$ is a random variable on a discrete probability space, then the random variables $W f_x(W)$ and $g_x(W)$ have expected values and
   $$
   \begin{aligned}
   &P(W \le x) - \Phi(x) \\
   &\quad = \mathbb{E}\bigl(g_x(W)\bigr) - \mathbb{E}\bigl(W f_x(W)\bigr).
   \end{aligned}
   $$
   Here $P(W \le x)$ is the probability of the event $\{\omega \in \Omega : W(\omega) \le x\}$ ($\Omega$ being the sample space), and the values of the two random variables at $\omega$ are $W(\omega)f_x(W(\omega))$ and $g_x(W(\omega))$. It is not assumed that $W$ itself has an expected value.
3. (Symmetry) $f_{-x}(-w) = f_x(w)$. If $w \ne x$ then $g_{-x}(-w) = -g_x(w)$.
4. (Boundedness) $|w f_x(w)| \le 1$.
:::

## 직관

확률변수 $W$의 누적된 확률 $P(W \le x)$가 $\Phi(x)$와 얼마나 다른지 알고 싶다고 합시다. $P(W \le x)$는 "$W \le x$이면 $1$, 아니면 $0$"인 확률변수의 기댓값입니다. 그런데 뛰는 함수의 기댓값은 다루기 어렵습니다. 스타인의 생각은 이 뛰는 함수에서 $\Phi(x)$를 뺀 것을 어떤 함수 $f$의 $f'(w) - wf(w)$로 적는 것입니다. 그러면 알고 싶은 차가 $f'(W)$와 $W f(W)$의 기댓값의 차로 바뀌고((2)), $W$가 작은 확률변수들의 합이면 이 차를 $f$의 증분으로 계산할 수 있습니다. 이 항목의 $f_x$가 그런 함수입니다.

식의 모양은 이렇게 읽을 수 있습니다. $\varphi'(w) = -w\varphi(w)$이므로 $f = H/\varphi$ 꼴의 함수를 미분하면 $f'(w) = H'(w)/\varphi(w) + wf(w)$입니다. 따라서 $H'(w)$가 $w \le x$에서 $(1 - \Phi(x))\varphi(w)$, $w > x$에서 $-\Phi(x)\varphi(w)$이기만 하면 됩니다. 앞쪽에서는 $H(w) = (1 - \Phi(x))\Phi(w)$, 뒤쪽에서는 $H(w) = \Phi(x)(1 - \Phi(w))$가 그런 함수이고, 두 식은 $w = x$에서 이어집니다.

$g_x$는 $f_x$의 도함수를 $w = x$에서도 값이 있게 적어 둔 것입니다. $f_x$의 그래프는 $w = x$에서 꺾이고, 그 점에서 $g_x$의 값은 왼쪽 식을 따릅니다. 확률변수 $W$가 값 $x$를 양의 확률로 가질 수 있으므로, 한 점에서의 약속도 (2)에서는 무시할 수 없습니다.

## 증명

:::idea
두 식을 저마다 모든 실수에서 정한 함수로 보고 몫의 법칙으로 미분한 다음, $w \ne x$에서는 $f_x$가 가까이에서 그 가운데 하나와 같다는 것을 쓴다. (2)는 $g_x$의 정의를 기댓값으로 옮긴 것이고, 기댓값이 있다는 것은 (4)에서 나온다. (4)는 가우스 꼬리의 위 끝 $1 - \Phi(v) \le \varphi(v)/v$이다.
:::

:::hint
$w \le x$일 때 $w > 0$과 $w < 0$을 나누어 보세요. $w > 0$이면 $1 - \Phi(x) \le 1 - \Phi(w)$로, $w < 0$이면 $\Phi(w) = 1 - \Phi(-w)$로 꼬리의 어림을 쓸 수 있습니다.
:::

:::proof
"밀도 (3)"처럼 쓴 것은 [[standard-normal-density|표준정규 밀도함수]]의 번호이고 "누적 (3)"은 [[standard-normal-cumulative-function|표준정규 누적함수]]의 번호이다. 밀도 (1)에 의해 $\varphi$의 값은 모두 양수이고, 누적 (5)에 의해 $0 < \Phi(w) < 1$이다. (1), (3), (4), (2)의 차례로 증명한다.

**1의 증명.** 모든 실수 $w$에서
$$
\begin{aligned}
L(w) &= \frac{(1 - \Phi(x))\,\Phi(w)}{\varphi(w)}, \\
R(w) &= \frac{\Phi(x)\,(1 - \Phi(w))}{\varphi(w)}
\end{aligned}
$$
로 정한 함수 $L$, $R$를 생각하자. $w \le x$이면 $f_x(w) = L(w)$이고 $w \ge x$이면 $f_x(w) = R(w)$이다. 누적 (4)에 의해 $\Phi'(w) = \varphi(w)$이고 밀도 (3)에 의해 $\varphi'(w) = -w\varphi(w)$이므로, [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (1), (3), (5)에 의해 $L$과 $R$는 미분가능하고
$$
\begin{aligned}
&\frac{L'(w)}{1 - \Phi(x)} \\
&\quad = \frac{\varphi(w)^2 + w\,\Phi(w)\,\varphi(w)}{\varphi(w)^2} \\
&\quad = 1 + \frac{w\,\Phi(w)}{\varphi(w)}, \\
&\frac{R'(w)}{\Phi(x)} \\
&\quad = \frac{-\varphi(w)^2 + w\,(1 - \Phi(w))\,\varphi(w)}{\varphi(w)^2} \\
&\quad = -1 + \frac{w\,(1 - \Phi(w))}{\varphi(w)}
\end{aligned}
$$
이다. 곧 $L'(w) = 1 - \Phi(x) + wL(w)$이고 $R'(w) = -\Phi(x) + wR(w)$이다. 분모의 $1 - \Phi(x)$와 $\Phi(x)$는 $0$이 아니다.

$w < x$라 하자. $|y - w| < x - w$인 모든 실수 $y$는 $y < x$를 만족하므로 $f_x(y) = L(y)$이고, $f_x(w) = L(w)$이다. 그러므로 $w$에서의 $f_x$의 차분몫과 $L$의 차분몫은 $w$ 가까이에서 같고, [[limit-of-a-function|함수의 극한]]의 (5)에 의해 $f_x$는 $w$에서 미분가능하며 $f_x'(w) = L'(w) = 1 - \Phi(x) + wf_x(w) = g_x(w)$이다. $w > x$이면 $|y - w| < w - x$인 모든 $y$에서 $f_x(y) = R(y)$이므로 같은 논법으로 $f_x'(w) = R'(w) = -\Phi(x) + wf_x(w) = g_x(w)$이다.

[[differentiable-implies-continuous|미분가능하면 연속이다]]의 (1)에 의해 $f_x$는 $w \ne x$인 모든 $w$에서 연속이고, $L$과 $R$는 $x$에서 연속이다. $x$에서는 $L(x) = R(x) = f_x(x)$이다. 양의 실수 $\varepsilon$이 주어지면 양의 실수 $\delta_1$, $\delta_2$가 있어 $|y - x| < \delta_1$이면 $|L(y) - f_x(x)| < \varepsilon$이고 $|y - x| < \delta_2$이면 $|R(y) - f_x(x)| < \varepsilon$이다. $f_x(y)$는 $L(y)$이거나 $R(y)$이므로 $|y - x| < \min\{\delta_1, \delta_2\}$이면 $|f_x(y) - f_x(x)| < \varepsilon$이다. 따라서 $f_x$는 $x$에서도 연속이고, 연속함수이다.

**3의 증명.** 누적 (3)에 의해 $\Phi(-w) = 1 - \Phi(w)$, $\Phi(-x) = 1 - \Phi(x)$이고 밀도 (1)에 의해 $\varphi(-w) = \varphi(w)$이다. $w \le x$이면 $-w \ge -x$이므로 정의의 둘째 식에 의해
$$
\begin{aligned}
&f_{-x}(-w) \\
&\quad = \frac{\Phi(-x)\,(1 - \Phi(-w))}{\varphi(-w)} \\
&\quad = \frac{(1 - \Phi(x))\,\Phi(w)}{\varphi(w)} = f_x(w)
\end{aligned}
$$
이다. $w \ge x$이면 $-w \le -x$이므로 첫째 식에 의해 $f_{-x}(-w) = \Phi(-w)(1 - \Phi(-x))/\varphi(-w) = (1 - \Phi(w))\Phi(x)/\varphi(w) = f_x(w)$이다.

$w < x$이면 $-w > -x$이므로
$$
\begin{aligned}
g_{-x}(-w) &= -w f_{-x}(-w) - \Phi(-x) \\
&= -w f_x(w) - (1 - \Phi(x)) \\
&= -g_x(w)
\end{aligned}
$$
이다. $w > x$이면 $-w < -x$이므로 $g_{-x}(-w) = -w f_{-x}(-w) + 1 - \Phi(-x) = -wf_x(w) + \Phi(x) = -g_x(w)$이다.

**4의 증명.** 먼저 $w \le x$라 하자. $w = 0$이면 $wf_x(w) = 0$이다.

$w < 0$이면 $v = -w$는 양수이고, [[gaussian-tail-bounds|가우스 꼬리의 어림]]의 (2)에 의해 $\Phi(w) = \Phi(-v) \le \varphi(v)/v = \varphi(w)/|w|$이다. $0 < 1 - \Phi(x) < 1$이므로
$$
\begin{aligned}
|w f_x(w)| &= (1 - \Phi(x))\,\frac{|w|\,\Phi(w)}{\varphi(w)} \\
&\le 1 - \Phi(x) < 1
\end{aligned}
$$
이다.

$0 < w$이면 $w \le x$이고 $\Phi$는 순증가(누적 (4))이므로 $1 - \Phi(x) \le 1 - \Phi(w)$이고, 같은 (2)에 의해 $1 - \Phi(w) \le \varphi(w)/w$이다. 따라서
$$
\begin{aligned}
|w f_x(w)| &\le \Phi(w)\,\frac{w\,(1 - \Phi(w))}{\varphi(w)} \\
&\le \Phi(w) < 1
\end{aligned}
$$
이다.

$w > x$이면 $-w < -x$이므로 방금 보인 것을 $-x$, $-w$에 쓰고 (3)을 쓰면 $|wf_x(w)| = |(-w)f_{-x}(-w)| \le 1$이다.

**2의 증명.** (4)에 의해 확률변수 $W f_x(W)$의 절댓값은 $1$ 이하이다. $E = \{\omega \in \Omega : W(\omega) \le x\}$로 두고 $\chi_E$를 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (7)의 지시확률변수라 하면, $g_x$의 정의에 의해 모든 $\omega \in \Omega$에서
$$
\begin{aligned}
&g_x(W(\omega)) \\
&\quad = W(\omega) f_x(W(\omega)) \\
&\qquad + \chi_E(\omega) - \Phi(x)
\end{aligned}
$$
이다. 따라서 $|g_x(W)| \le 1 + 1 + 1 = 3$이고, [[linearity-of-expectation|기댓값의 선형성]]의 (4)에 의해 두 확률변수의 기댓값이 있다. 같은 항목의 (2)와 [[expectation|기댓값]]의 (4)에 의해
$$
\begin{aligned}
&\mathbb{E}\bigl(g_x(W)\bigr) - \mathbb{E}\bigl(Wf_x(W)\bigr) \\
&\quad = \mathbb{E}\bigl(g_x(W) - Wf_x(W)\bigr) \\
&\quad = \mathbb{E}(\chi_E - \Phi(x)) \\
&\quad = P(W \le x) - \Phi(x)
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[값이 1 과 −1 뿐인 확률변수에서 (2)를 확인하기]
$x = 0$이면 $\Phi(0) = 1/2$이므로 $f_0(1) = f_0(-1) = (1 - \Phi(1))/(2\varphi(1))$입니다. 이 수를 $a$로 쓰면(약 $0.328$입니다) $g_0(-1) = -a + 1/2$이고 $g_0(1) = a - 1/2$입니다. $0 \le p \le 1$이고 $W$가 확률 $p$로 $1$, 확률 $1 - p$로 $-1$인 확률변수라 합시다. 그러면
$$
\begin{aligned}
\mathbb{E}\bigl(g_0(W)\bigr) &= (2p - 1)\,(a - 1/2), \\
\mathbb{E}\bigl(Wf_0(W)\bigr) &= (2p - 1)\,a
\end{aligned}
$$
이고 그 차는 $1/2 - p$입니다. 왼쪽도 $P(W \le 0) - \Phi(0) = (1 - p) - 1/2 = 1/2 - p$입니다. $a$의 값은 지워져서 답에 남지 않습니다.
:::

:::example[상수인 확률변수에서는 한 점의 값만 남는다]
$W$가 모든 결과에서 값이 $x$인 확률변수이면 (2)의 오른쪽은 $g_x(x) - xf_x(x) = 1 - \Phi(x)$이고, 왼쪽도 $P(W \le x) - \Phi(x) = 1 - \Phi(x)$입니다. $g_x(x)$를 $w > x$의 식으로 정했다면 오른쪽은 $-\Phi(x)$가 되어 등식이 깨집니다. 등호를 $w \le x$ 쪽에 붙인 것은 사건 $\{W \le x\}$가 등호를 포함하기 때문입니다.
:::

:::counterexample[w = x 에서는 f_x 가 미분가능하지 않다]
(1)이 $w = x$를 뺀 까닭입니다. 증명의 $L$, $R$를 쓰면 $f_x$의 제한은 구간 $\{y : y \le x\}$에서 $L$, 구간 $\{y : y \ge x\}$에서 $R$와 같습니다. $f_x$가 $x$에서 미분가능하다면 [[derivative|미분계수와 도함수]]의 (2)에 의해 두 제한의 $x$에서의 미분계수가 모두 $f_x'(x)$이고, 따라서 $L'(x) = R'(x)$입니다. 그런데 $L'(x) - R'(x) = 1 - \Phi(x) + \Phi(x) = 1$이므로 그럴 수 없습니다. 꺾이는 크기는 $x$가 무엇이든 $1$입니다.
:::

## 확인 질문

:::check[f_x(x) 의 값은 무엇이고, x = 0 이면 얼마인가?]
$f_x(x) = \Phi(x)(1 - \Phi(x))/\varphi(x)$입니다. $x = 0$이면 $\Phi(0) = 1/2$, $\varphi(0) = 1/\sqrt{2\pi}$이므로 $f_0(0) = \sqrt{2\pi}/4$, 약 $0.627$입니다.
:::

:::check[W 의 기댓값이 없어도 (2)의 두 기댓값이 있는 까닭은 무엇인가?]
(2)에 나오는 확률변수는 $W$가 아니라 $Wf_x(W)$와 $g_x(W)$이고, (4)에 의해 둘 다 유계이기 때문입니다. $|w|$가 클 때 $f_x(w)$가 $1/|w|$ 이하로 작아서 $W$가 큰 값을 가져도 곱은 $1$을 넘지 않습니다.
:::
