---
title: 리–야우 부등식과 하르나크 부등식
title_en: The Li–Yau Inequality and the Harnack Inequality
aliases: [열방정식의 하르나크 부등식, 리–야우 기울기 어림, 포물형 하르나크 부등식, 열방정식의 리우빌 정리, Li–Yau gradient estimate, parabolic Harnack inequality, differential Harnack inequality]
kind: theorem
field: partial-differential-equations
msc: ["35K05", "35B45", "35B53"]
level: grad
summary: "0 이상인 처음 온도의 열핵 적분으로 주어진 해에서, 온도의 로그의 이계 도함수는 시각만으로 아래에서 눌린다. 이 어림을 시공간의 선분을 따라 적분하면 지금 한 곳이 따뜻할 때 나중에 다른 곳이 얼마나 따뜻한지의 하한이 나온다. 상수는 열핵에서 등호가 되고, 같은 시각끼리의 비교는 없다."
requires: [euclidean-metric-on-rn, standard-inner-product, continuous-map, derivative, partial-derivative, vector-fields-and-forms, hessian-matrix, quadratic-form, positive-definite-matrix, natural-logarithm, exponential-function, second-derivative-test, chain-rule-along-a-curve, derivative-and-monotonicity, square-integrable-functions-on-an-open-set, heat-equation-in-n-variables, heat-kernel-on-rn, initial-value-problem-on-rn, uniqueness-for-the-heat-equation-on-rn, interior-regularity-for-the-heat-equation, zero-derivative-on-connected-open-set, strong-maximum-principle-for-the-heat-equation]
proof: full
sources:
  - ref: slegers-harnack-type-inequalities
    loc: "1장의 (1.2)–(1.9)와 Theorem 1.2 (인쇄 pp.2–3, 6), 3장의 Theorem 1.1 의 증명 (인쇄 pp.18–21), 4.1 The Heat Equation (인쇄 pp.25–26)"
    checked: original
    note: "출처의 Theorem 1.2 는 ℝᵈ × (0, T) 의 모든 양의 해에 대한 (3)의 (i)이고, 리와 야우의 기울기 어림 (1.8)을 가져다 쓴다. 이 항목은 열핵 적분으로 주어진 해로 좁히고, 그 대신 기울기 어림까지 증명한다. 어림을 두 점을 잇는 길을 따라 적분하는 (3)의 증명은 출처 4.1절과 같은 길이다. 출처는 길을 최소화 문제로 고르고, 이 항목은 선분을 쓴다. 기다린 뒤 공 위의 값을 견주는 (3)의 (ii)는 출처의 (1.2)와 같은 꼴이다. (5)는 출처가 모저의 것으로 적은 n = 1 의 예와 같은 생각이다. (1)의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고, $\mathbb{R}^{n+1}$의 점을 $(x, t)$로 쓴다. $\operatorname{grad}$와 $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것, $\operatorname{Hess}$는 [[hessian-matrix|헤세 행렬]]이고 모두 $x$에 대한 것이다. $H$와 $\mathsf{K}^n_{4\pi t}$는 [[heat-kernel-on-rn|ℝⁿ 의 열핵]]의 것이다.

$f : \mathbb{R}^n \to \mathbb{R}$는 연속이고 $f \ge 0$이며 영함수가 아니고, $0$ 이상인 실수 $A$, $a$가 있어 모든 $y$에서 $f(y) \le A\exp(a\lVert y \rVert^2)$이라 하자. $t > 0$이고 $4at < 1$일 때
$$
u(x, t) = \int_{\mathbb{R}^n} \mathsf{K}^n_{4\pi t}(x - y)f(y)\,dy
$$
로 둔다. 곧 $u$는 $f$의 [[initial-value-problem-on-rn|열핵 적분]]이다. $u$는 매끄러운 해이고 모든 점에서 양수이다. **(1)–(3)은 이렇게 열핵 적분으로 주어진 해에 대한 것이고, 모든 양의 해에 대한 것으로 적지 않는다.** 아래의 시각은 모두 $t > 0$, $4at < 1$인 것이다.

1. (**헤세 행렬의 어림**) 행렬
   $$
   \operatorname{Hess}(\ln u)(x, t) + \frac{1}{2t}I_n
   $$
   은 [[positive-definite-matrix|양의 준정부호]]이다. $I_n$은 단위행렬이다.
2. (**리–야우 부등식**)
   $$
   \begin{aligned}
   \frac{\partial_tu}{u} - \frac{\lVert \operatorname{grad} u \rVert^2}{u^2} &= \operatorname{lap}(\ln u) \\
   &\ge -\frac{n}{2t}
   \end{aligned}
   $$
   이다.
3. (**하르나크 부등식**) $0 < t_1 < t_2$라 하자.
   - (i) 모든 $x_1, x_2 \in \mathbb{R}^n$에서
     $$
     \begin{aligned}
     &u(x_2, t_2) \ge u(x_1, t_1)\Bigl(\frac{t_1}{t_2}\Bigr)^{n/2} \\
     &\quad \cdot \exp\Bigl(-\frac{\lVert x_2 - x_1 \rVert^2}{4(t_2 - t_1)}\Bigr)
     \end{aligned}
     $$
     이다.
   - (ii) $p \in \mathbb{R}^n$, $R > 0$이고 $C = \{x : \lVert x - p \rVert \le R\}$이면
     $$
     \begin{aligned}
     &\max_{x \in C} u(x, t_1) \\
     &\quad \le \Bigl(\frac{t_2}{t_1}\Bigr)^{n/2}e^{R^2/(t_2 - t_1)} \\
     &\qquad \cdot \min_{x \in C} u(x, t_2)
     \end{aligned}
     $$
     이다.
4. (**열핵에서의 등호와 상수**) $0 < t_1 < t_2$이고 $x_1, x_2 \in \mathbb{R}^n$이라 하자.
   - (i) $u$의 자리에 $H$를 넣으면 (3)의 (i)의 왼쪽은 오른쪽에
     $$
     \exp\Bigl(\frac{\lVert t_1x_2 - t_2x_1 \rVert^2}{4t_1t_2(t_2 - t_1)}\Bigr)
     $$
     을 곱한 것과 같다. 따라서 $H$에서도 그 부등식이 성립하고, 등호는 정확히 $t_1x_2 = t_2x_1$일 때이다.
   - (ii) (3)의 (i)의 상수는 더 좋게 할 수 없다. 곧 $c > 1$이면, 오른쪽에 $c$를 곱한 부등식을 이 $x_1, x_2, t_1, t_2$에서 어기는 유계인 $f$가 있다.
5. (**같은 시각의 비교는 없다**) $t > 0$이고 $x \ne x'$이며 $L > 0$이면, $u(x', t) > L\,u(x, t)$인 유계인 $f$가 있다.
6. (**아주 먼 과거부터 유계인 해**) $v : \mathbb{R}^n \times (-\infty, 0) \to \mathbb{R}$가 [[heat-equation-in-n-variables|열방정식의 해]]이고 유계이면 $v$는 상수함수이다. 여기서는 $v$가 열핵 적분이라고도 양수라고도 가정하지 않는다.
:::

:::english
Let $f : \mathbb{R}^n \to \mathbb{R}$ be continuous, $f \ge 0$, not identically zero, with $f(y) \le A\exp(a\lVert y \rVert^2)$ for some $A, a \ge 0$. For $t > 0$ with $4at < 1$ let $u(x, t) = \int_{\mathbb{R}^n} \mathsf{K}^n_{4\pi t}(x - y)f(y)\,dy$ be the heat-kernel integral of $f$; it is a smooth positive solution. **Statements (1)–(3) concern solutions given in this way; they are not stated for all positive solutions.** All times satisfy $t > 0$ and $4at < 1$.

1. (**Hessian estimate**) The matrix $\operatorname{Hess}(\ln u)(x, t) + \frac{1}{2t}I_n$ is positive semidefinite.
2. (**Li–Yau inequality**) $\dfrac{\partial_tu}{u} - \dfrac{\lVert \operatorname{grad} u \rVert^2}{u^2} = \operatorname{lap}(\ln u) \ge -\dfrac{n}{2t}$.
3. (**Harnack inequality**) Let $0 < t_1 < t_2$.
   - (i) $u(x_2, t_2) \ge u(x_1, t_1)(t_1/t_2)^{n/2}\exp\bigl(-\lVert x_2 - x_1 \rVert^2/(4(t_2 - t_1))\bigr)$ for all $x_1$, $x_2$.
   - (ii) On a closed ball $C$ of radius $R > 0$, $\max_C u(\cdot, t_1) \le (t_2/t_1)^{n/2}e^{R^2/(t_2 - t_1)}\min_C u(\cdot, t_2)$.
4. (**Equality for the heat kernel; the constant**) Let $0 < t_1 < t_2$ and $x_1, x_2 \in \mathbb{R}^n$.
   - (i) With $H$ in place of $u$, the left side of (3)(i) equals the right side times $\exp\bigl(\lVert t_1x_2 - t_2x_1 \rVert^2/(4t_1t_2(t_2 - t_1))\bigr)$. So the inequality holds for $H$, with equality exactly when $t_1x_2 = t_2x_1$.
   - (ii) The constant in (3)(i) cannot be improved: for every $c > 1$ there is a bounded $f$ violating, at these $x_1, x_2, t_1, t_2$, the inequality with the right side multiplied by $c$.
5. (**No comparison at equal times**) If $t > 0$, $x \ne x'$ and $L > 0$, there is a bounded $f$ with $u(x', t) > L\,u(x, t)$.
6. (**Bounded ancient solutions**) If $v : \mathbb{R}^n \times (-\infty, 0) \to \mathbb{R}$ is a bounded solution of the heat equation, then $v$ is constant. Here $v$ is not assumed to be a heat-kernel integral or positive.
:::

## 직관

[[strong-maximum-principle-for-the-heat-equation|강한 최대 원리]]는 한 곳이 따뜻하면 그 뒤에는 어디나 온도가 양수라고 말합니다. 얼마나 따뜻한지는 말하지 않습니다. 하르나크 부등식이 그 양을 적습니다. 지금 $x_1$의 온도를 알면, 시간이 $t_2 - t_1$만큼 지난 뒤 $x_2$의 온도는 적어도 얼마입니다. 거리가 멀면 이 하한은 작고, 기다리는 시간이 아주 짧아도 작습니다.

왜 기다려야 할까요? 열이 아주 좁은 곳에 모여 있으면 바로 옆의 온도는 그곳의 온도에 비해 얼마든지 작을 수 있습니다. 그 열은 시간이 지나야 옆으로 옵니다. (5)가 그 말입니다.

열쇠는 온도의 로그가 얼마나 급하게 오목할 수 있는지에 한계가 있다는 것입니다. 열핵의 로그는 $-\frac{\lVert x \rVert^2}{4t}$에 상수를 더한 것이어서 이계 도함수가 정확히 $-\frac{1}{2t}$입니다. 처음 온도를 이루는 점마다 이런 산이 하나씩 퍼져 나가고, 그 산들을 더하면 로그가 더 오목해지지는 않습니다. 곧 시각 $t$까지 퍼진 온도는 열핵 하나보다 더 뾰족할 수 없습니다. 이 어림에는 처음 온도가 들어가지 않습니다.

## 증명

:::idea
$u$에 $e^{\lVert x \rVert^2/(4t)}$을 곱하면 지수 안의 $\lVert x \rVert^2$이 사라지고, $x$에 대해 일차인 지수함수들을 양의 무게로 적분한 것이 남습니다. 이런 적분의 로그는 코시–슈바르츠 부등식에 의해 볼록합니다. 볼록하다는 것을 이계 도함수로 적으면 (1)입니다.
:::

:::hint
(2)의 왼쪽은 $\ln u$를 두 번 미분해 더하고 열방정식을 쓰면 나옵니다.
:::

:::hint
(3)은 시공간에서 $(x_1, t_1)$과 $(x_2, t_2)$를 잇는 선분 위의 $\ln u$의 도함수를 아래에서 어림하세요. 기울기 $p$에 대해 $\lVert p \rVert^2 + \langle p, q \rangle \ge -\frac{1}{4}\lVert q \rVert^2$입니다.
:::

:::proof
$u > 0$인 것은 [[initial-value-problem-on-rn|ℝⁿ 의 초깃값 문제와 매끄러워짐]]의 (4)이고 매끄러운 해인 것은 그 (1)이다.

**1의 증명.** $t$를 고정하고 $W(x) = (4\pi t)^{n/2}e^{\lVert x \rVert^2/(4t)}u(x, t)$로 둔다. $-\lVert x - y \rVert^2 + \lVert x \rVert^2 = 2\langle x, y \rangle - \lVert y \rVert^2$이므로
$$
\begin{aligned}
&W(x) \\
&\ = \int_{\mathbb{R}^n} e^{\langle x, y \rangle/(2t)}e^{-\lVert y \rVert^2/(4t)}f(y)\,dy
\end{aligned}
$$
이다. $x, \xi \in \mathbb{R}^n$이라 하고
$$
\begin{aligned}
&h_{\pm}(y) = e^{\langle x \pm \xi, y \rangle/(4t)} \\
&\qquad \cdot e^{-\lVert y \rVert^2/(8t)}\sqrt{f(y)}
\end{aligned}
$$
로 둔다. $h_+$와 $h_-$는 연속이고 $\int h_{\pm}^2 = W(x \pm \xi)$이며 $\int h_+h_- = W(x)$이다. [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (1)에 의해
$$
W(x)^2 \le W(x + \xi)\,W(x - \xi)
$$
이다. $\varphi(s) = \ln W(x + s\xi)$라 하면, $\xi$의 자리에 $s\xi$를 넣어 모든 실수 $s$에서
$$
\psi(s) = \varphi(s) + \varphi(-s) - 2\varphi(0) \ge 0
$$
이다. $\psi(0) = 0$, $\psi'(0) = 0$, $\psi''(0) = 2\varphi''(0)$이다. 만일 $\varphi''(0) < 0$이면 $\psi$는 $0$에서 엄격한 극대이므로([[second-derivative-test|이계도함수 판정법]]의 (3)) $0$ 가까이의 $s \ne 0$에서 $\psi(s) < 0$이 되어 모순이다. 따라서 $\varphi''(0) \ge 0$이다.

$\ln W(x) = \ln u(x, t) + \frac{1}{4t}\lVert x \rVert^2 + \frac{n}{2}\ln(4\pi t)$이므로 헤세 행렬의 (4)의 (ii)에 의해 $\varphi''(0)$은 $\operatorname{Hess}(\ln u)(x, t)$의 [[quadratic-form|이차형식]]의 $\xi$에서의 값에 $\frac{1}{2t}\lVert \xi \rVert^2$을 더한 것이다. 이것이 모든 $\xi$에서 $0$ 이상이라는 것이 (1)이다.

**2의 증명.** (1)에서 $\xi$를 표준기저의 벡터로 잡으면 $\partial_j\partial_j(\ln u) \ge -\frac{1}{2t}$이고, 더하면 $\operatorname{lap}(\ln u) \ge -\frac{n}{2t}$이다. 또
$$
\partial_j\partial_j(\ln u) = \frac{\partial_j\partial_ju}{u} - \frac{(\partial_ju)^2}{u^2}
$$
을 더하고 $\operatorname{lap} u = \partial_tu$를 쓰면 등식을 얻는다.

**3의 증명.** (i) $q = \frac{x_2 - x_1}{t_2 - t_1}$이라 하고, $t \in [t_1, t_2]$에서
$$
\ell(t) = \ln u(x_1 + (t - t_1)q,\ t)
$$
로 둔다. 그 점에서의 $\frac{1}{u}\operatorname{grad} u$를 $p$로 쓰면, [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)와 위의 (2)에 의해
$$
\begin{aligned}
\ell'(t) &= \frac{\partial_tu}{u} + \langle p, q \rangle \\
&\ge -\frac{n}{2t} + \lVert p \rVert^2 + \langle p, q \rangle \\
&\ge -\frac{n}{2t} - \frac{1}{4}\lVert q \rVert^2
\end{aligned}
$$
이다. 마지막은 $\lVert p + \frac{1}{2}q \rVert^2 \ge 0$이다. 그러므로 $\ell(t) + \frac{n}{2}\ln t + \frac{1}{4}\lVert q \rVert^2t$의 도함수는 $0$ 이상이고 이 함수는 단조증가이다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)). $t_1$과 $t_2$에서의 값을 견주면
$$
\begin{aligned}
&\ln\frac{u(x_2, t_2)}{u(x_1, t_1)} \\
&\ \ge -\frac{n}{2}\ln\frac{t_2}{t_1} - \frac{\lVert x_2 - x_1 \rVert^2}{4(t_2 - t_1)}
\end{aligned}
$$
이다. 지수함수를 취한다.

(ii) $x_1, x_2 \in C$이면 $\lVert x_2 - x_1 \rVert \le 2R$이므로 (i)에서 나온다.

**4의 증명.** (i) 지수를 견주면 된다. $\tau = t_2 - t_1$이라 하면
$$
\begin{aligned}
&-\frac{\lVert x_2 \rVert^2}{4t_2} + \frac{\lVert x_1 \rVert^2}{4t_1} + \frac{\lVert x_2 - x_1 \rVert^2}{4\tau} \\
&= \frac{1}{4\tau}\Bigl(\frac{t_1}{t_2}\lVert x_2 \rVert^2 + \frac{t_2}{t_1}\lVert x_1 \rVert^2 \\
&\qquad\quad - 2\langle x_1, x_2 \rangle\Bigr) \\
&= \frac{\lVert t_1x_2 - t_2x_1 \rVert^2}{4t_1t_2\tau}
\end{aligned}
$$
이다. 둘째 줄에는 $\frac{1}{\tau} - \frac{1}{t_2} = \frac{t_1}{t_2\tau}$과 $\frac{1}{\tau} + \frac{1}{t_1} = \frac{t_2}{t_1\tau}$을 썼다.

(ii) $z = \frac{t_2x_1 - t_1x_2}{t_2 - t_1}$이라 하면 $t_1(x_2 - z) = t_2(x_1 - z)$이다. $s > 0$마다 $f(y) = \mathsf{K}^n_{4\pi s}(y - z)$는 연속이고 유계이며, 열핵의 반군 성질((4))에 의해 그 열핵 적분은 $u(x, t) = H(x - z, t + s)$이다. $s \to 0$이면
$$
\frac{u(x_2, t_2)}{u(x_1, t_1)} \to \frac{H(x_2 - z, t_2)}{H(x_1 - z, t_1)}
$$
이고, (i)에 의해 오른쪽은 (3)의 (i)의 $u(x_1, t_1)$에 곱한 수 $\bigl(\frac{t_1}{t_2}\bigr)^{n/2}\exp\bigl(-\frac{\lVert x_2 - x_1 \rVert^2}{4(t_2 - t_1)}\bigr)$과 같다. 따라서 $c > 1$이면 충분히 작은 $s$에서 $c$를 곱한 부등식이 깨진다.

**5의 증명.** $d = \lVert x' - x \rVert > 0$이라 하고 $\rho > 0$에 대하여 $z = x' + \rho(x' - x)$, $f(y) = \mathsf{K}^n_{4\pi}(y - z)$라 하자. 위와 같이 $u(x, t) = H(x - z, t + 1)$이고 $\lVert x - z \rVert = (1 + \rho)d$, $\lVert x' - z \rVert = \rho d$이므로
$$
\frac{u(x', t)}{u(x, t)} = \exp\Bigl(\frac{(2\rho + 1)d^2}{4(t + 1)}\Bigr)
$$
이다. $\rho$를 키우면 $L$보다 커진다.

**6의 증명.** $|v| \le M$이라 하고 점 $(x_0, t_0)$, $t_0 < 0$을 정한다. 모든 $\varrho > 0$에서 $\{(x, t) : \lVert x - x_0 \rVert \le \varrho,\ t_0 - \varrho^2 \le t \le t_0\}$은 정의역에 포함되므로, [[interior-regularity-for-the-heat-equation|열방정식의 해의 안쪽 매끄러움]]의 (3)에 의해
$$
\begin{aligned}
|\partial_jv(x_0, t_0)| &\le \frac{C_1M}{\varrho}, \\
|\partial_tv(x_0, t_0)| &\le \frac{C_2M}{\varrho^2}
\end{aligned}
$$
이다. $C_1$, $C_2$는 $\varrho$에 따르지 않는다. $\varrho \to \infty$로 보내면 모든 일계 편도함수가 모든 점에서 $0$이다. $\mathbb{R}^n \times (-\infty, 0)$은 볼록하므로 연결이고, [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 (4)에 의해 $v$는 상수이다.
:::

## 예시와 반례

:::example[같은 자리의 온도는 얼마나 빨리 떨어질 수 있는가]
(3)에서 $x_1 = x_2$로 두면 $u(x, t_2) \ge \bigl(\frac{t_1}{t_2}\bigr)^{n/2}u(x, t_1)$입니다. 곧 $t^{n/2}u(x, t)$는 $t$에 대해 줄지 않습니다. 시각이 네 배가 될 때 한 자리의 온도는 직선에서는 $\frac{1}{2}$배, 공간($n = 3$)에서는 $\frac{1}{8}$배보다 더 떨어질 수 없습니다. 처음 온도가 무엇이었는지, 얼마나 멀리까지 퍼져 있었는지는 몰라도 됩니다. 시각은 처음 온도를 준 때부터 잽니다.
:::

:::example[이 항목이 다루는 해인지 알아보기]
$\mathbb{R}^n \times [0, T]$에서 연속이고 $0$ 이상이며 안쪽에서 해인 $u$가 어떤 $A$, $a$로 $u(x, t) \le Ae^{a\lVert x \rVert^2}$을 만족하고 $4aT < 1$이라 합시다. [[uniqueness-for-the-heat-equation-on-rn|증가 조건과 유일성]]의 (3)에 의해 $u$는 처음 온도의 열핵 적분이므로, 영함수가 아닌 처음 온도에서 출발했다면 (1)–(3)을 쓸 수 있습니다. 예컨대 $b \in \mathbb{R}^n$일 때 $u(x, t) = \exp(\langle b, x \rangle + \lVert b \rVert^2t)$가 그렇습니다. 이때 $\ln u$는 $x$에 대해 일차이므로 $\operatorname{lap}(\ln u) = 0$이고 (2)는 등호와 거리가 멉니다.
:::

:::counterexample[부호가 바뀌는 해에는 하르나크 부등식이 없다]
$n = 1$에서 $u(x, t) = x$는 $f(x) = x$의 열핵 적분이고 $u(1, t_1) = 1$이지만 모든 $t_2$에서 $u(0, t_2) = 0$입니다. (3)이 성립한다면 $u(0, t_2)$는 양수여야 합니다. 어긋난 것은 $f \ge 0$입니다.
:::

:::counterexample[(6)에서 유계를 양수로 바꿀 수 없다]
$v(x, t) = e^{x_1 + t}$은 $\mathbb{R}^n \times \mathbb{R}$에서 열방정식의 해이고 어디서나 양수이지만 상수가 아닙니다. 위로 유계가 아니므로 (6)에 어긋나지 않습니다. 시각이 과거로 갈 때 $0$으로 줄어든다는 것만으로는 부족합니다.
:::

## 확인 질문

:::check[하르나크 부등식에서 t₁ 을 t₂ 로 보내면 x₁ ≠ x₂ 일 때 무엇이 남는가?]
지수가 $-\infty$로 가므로 오른쪽은 $0$으로 가고, 남는 것은 $u(x_2, t_2) \ge 0$뿐입니다. 기다린 시간이 없으면 아무 정보도 없다는 뜻이고 (5)와 맞습니다. $x_1 = x_2$이면 양쪽이 같아지는 당연한 부등식이 됩니다.
:::

:::check[(1)의 증명에서 f ≥ 0 은 어디에 쓰였는가?]
$\sqrt{f}$를 써서 피적분함수를 두 함수 $h_+$, $h_-$의 곱으로 나눌 때 썼습니다. $f$가 음수인 곳이 있으면 이렇게 나눌 수 없고, $W$가 $0$이나 음수가 될 수 있어 로그도 정해지지 않습니다.
:::
