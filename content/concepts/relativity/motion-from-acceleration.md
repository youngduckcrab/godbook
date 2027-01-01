---
title: 가속도계로 정하는 운동
title_en: Motion Determined by an Accelerometer
aliases: [가속도로 정하는 운동, 시간 지연과 가속도의 식, reconstruction of motion from acceleration, time dilation-acceleration equation]
kind: theorem
field: relativity
msc: ["83A05", "34A12"]
level: undergrad
summary: 공간이 1차원일 때 부호를 붙인 고유가속도를 고유시간으로 적분하면 신속도가 되고, 처음의 자리와 속도를 알면 세계선 전체가 정해진다. 처음 속도를 몰라도 가속도만으로 두 끝점 사이의 곧은 세계선의 고유시간을 구할 수 있다.
requires: [minkowski-form, reversed-cauchy-schwarz-inequality, inertial-observer, proper-time, twin-paradox, four-acceleration, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, integral-of-vector-valued-function, fundamental-theorem-of-calculus-second-form, fundamental-theorem-of-calculus-first-form, derivative-and-monotonicity, oriented-integral, chain-rule, exponential-function, additivity-of-the-integral]
proof: full
sources:
  - ref: minguzzi-differential-aging
    loc: "Theorem I.1 과 I.2, 식 (1)–(2), p.1; I.B절과 I.C절, p.2; II절, 식 (3)–(6)과 그 뒤의 식, p.3"
    checked: original
    note: "출처의 Theorem I.1 은 한 관성 관찰자를 떠나 같은 관찰자에게 돌아올 때 그 관찰자의 시간을 가속도의 두 적분으로 적고, p.3 에서 그것이 처음 속도에 따르지 않는다고 말한다. (3)이 그 식이고, (4)의 두 값은 I.B절과 I.C절의 것이다. 출처의 가속도 a 가 이 항목의 β 이다. (1)과 (2)는 II절에서 운동을 되찾는 식을 4-속도의 신속도로 적은 것이다. 부등식의 등호는 쌍둥이 문제에서 끌어낸다. 늘 T 가 고유시간 이상이라는 것을 출처는 p.1 에서 코시–슈바르츠 부등식으로도 보인다. 예시 '네 번 나누어 다녀오기'는 I.C절의 운동과 같은 대상이다."
  - ref: oblak-lorentz-celestial-sphere
    loc: "1.4절, 식 (1.21)–(1.23), p.14"
    checked: original
    note: "출처는 정지에서 출발해 양의 방향으로 가속하는 운동에서 고유가속도의 적분이 신속도임을 보인다. 이 항목의 (1)은 처음 속도가 있고 가속도의 부호가 바뀌는 경우도 다룬다. 반례 '가속도를 적분한 것은 속도가 아니다'는 p.13–14 의 설명과 같은 발상이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
공간의 차원이 $1$인 민코프스키 공간 $\mathbb{R}^{1+1}$을 생각한다. $\eta$와 $q$는 [[minkowski-form|민코프스키 공간]], 민코프스키 길이 $|\cdot|_\eta$는 [[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]], 4-속도는 [[inertial-observer|관성 관찰자와 4-속도]]의 것이다. 시간꼴 세계선과 고유시간으로 매겨져 있다는 것은 [[proper-time|시간꼴 세계선과 고유시간]], 4-가속도와 고유가속도는 [[four-acceleration|4-가속도와 고유가속도]]의 것이다. $\cosh$, $\sinh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]], $\exp$는 [[exponential-function|지수함수]], 두 점 사이의 적분은 [[oriented-integral|방향 있는 적분]]이다. $I$는 구간이고 $\tau_0 \in I$이다.

**부호 있는 신속도와 고유가속도.** $\mathbb{R}^{1+1}$의 4-속도는 모두 꼭 하나의 실수 $\theta$에 대하여 $(\cosh\theta, \sinh\theta)$이다. $z : I \to \mathbb{R}^{1+1}$이 고유시간으로 매겨진 시간꼴 세계선이면, 모든 $\tau \in I$에서
$$
z'(\tau) = (\cosh\theta(\tau), \sinh\theta(\tau))
$$
인 함수 $\theta : I \to \mathbb{R}$가 꼭 하나 있다. $\theta$를 $z$의 **부호 있는 신속도**라 한다. $\theta$는 연속이다. $z$가 두 번 연속미분가능하면 4-가속도는 $\beta(\tau)(\sinh\theta(\tau), \cosh\theta(\tau))$ 꼴이고, 연속함수 $\beta$를 $z$의 **부호 있는 고유가속도**라 한다. 고유가속도는 $|\beta|$이다.

1. (신속도는 가속도의 적분) $z$가 고유시간으로 매겨지고 두 번 연속미분가능하면 $\theta$는 연속미분가능하고 $\theta' = \beta$이다. 따라서
   $$
   \theta(\tau) = \theta(\tau_0) + \int_{\tau_0}^{\tau} \beta
   $$
   이다.
2. (운동이 정해진다) $\beta : I \to \mathbb{R}$가 연속함수이고 $p \in \mathbb{R}^{1+1}$, $\theta_0$이 실수이면, 고유시간으로 매겨지고 두 번 연속미분가능하며 부호 있는 고유가속도가 $\beta$이고 $z(\tau_0) = p$, $z'(\tau_0) = (\cosh\theta_0, \sinh\theta_0)$인 시간꼴 세계선 $z : I \to \mathbb{R}^{1+1}$이 꼭 하나 있다. 그것은 $\theta(\tau) = \theta_0 + \int_{\tau_0}^{\tau} \beta$로 두고
   $$
   \begin{aligned}
   z(\tau) = p + \Bigl(&\int_{\tau_0}^{\tau} \cosh\theta(s)\, ds, \\
   &\int_{\tau_0}^{\tau} \sinh\theta(s)\, ds\Bigr)
   \end{aligned}
   $$
   이다.
3. (끝점 사이의 시간) $\bar{T} > 0$이고 $z : [0, \bar{T}] \to \mathbb{R}^{1+1}$이 고유시간으로 매겨진 시간꼴 세계선이며 $\theta$가 그 부호 있는 신속도라 하자. $A(\tau) = \theta(\tau) - \theta(0)$으로 두고 $T = |z(\bar{T}) - z(0)|_\eta$라 하면
   $$
   \begin{aligned}
   T^2 = {}&\int_0^{\bar{T}} \exp(A(\tau))\, d\tau \\
   &\cdot \int_0^{\bar{T}} \exp(-A(\tau))\, d\tau
   \end{aligned}
   $$
   이다. $z$가 두 번 연속미분가능하면 $A(\tau) = \int_0^{\tau} \beta$이므로, $T$는 처음 속도를 몰라도 $\beta$만으로 정해진다. 늘 $T \ge \bar{T}$이고, 등호가 성립하는 것은 정확히 $\theta$가 상수일 때이다.
4. (일정한 가속과 감속) $g > 0$이고 (3)의 기호를 쓴다.
   - (i) 모든 $\tau$에서 $A(\tau) = g\tau$이면 $T = \dfrac{2}{g}\sinh\dfrac{g\bar{T}}{2}$이다.
   - (ii) $\theta(0) = 0$이고 $\theta$가 연속이며, $[0, \bar{T}]$를 길이가 같은 네 구간으로 나눌 때 차례로 기울기가 $g$, $-g$, $-g$, $g$인 일차함수이면, $z(\bar{T}) - z(0) = (T, 0)$이고
     $$
     T = \frac{4}{g}\sinh\frac{g\bar{T}}{4}
     $$
     이다.
:::

:::english
Consider Minkowski space $\mathbb{R}^{1+1}$ with space of dimension $1$. $\eta$, $q$ and the Minkowski length $|\cdot|_\eta$ are as before, and so are four-velocities, timelike world lines, parametrization by proper time, the four-acceleration and the proper acceleration. Integrals between two points are oriented integrals. $I$ is an interval and $\tau_0 \in I$.

**Signed rapidity and signed proper acceleration.** Every four-velocity of $\mathbb{R}^{1+1}$ is $(\cosh\theta, \sinh\theta)$ for exactly one real number $\theta$. If $z : I \to \mathbb{R}^{1+1}$ is a timelike world line parametrized by proper time, then there is exactly one function $\theta : I \to \mathbb{R}$ with
$$
z'(\tau) = (\cosh\theta(\tau), \sinh\theta(\tau))
$$
for every $\tau \in I$. It is called the **signed rapidity** of $z$, and it is continuous. If $z$ is twice continuously differentiable, its four-acceleration has the form $\beta(\tau)(\sinh\theta(\tau), \cosh\theta(\tau))$, and the continuous function $\beta$ is called the **signed proper acceleration** of $z$. The proper acceleration is $|\beta|$.

1. (Rapidity is the integral of acceleration) If $z$ is parametrized by proper time and twice continuously differentiable, then $\theta$ is continuously differentiable and $\theta' = \beta$. Hence
   $$
   \theta(\tau) = \theta(\tau_0) + \int_{\tau_0}^{\tau} \beta .
   $$
2. (The motion is determined) Let $\beta : I \to \mathbb{R}$ be continuous, $p \in \mathbb{R}^{1+1}$, and let $\theta_0$ be a real number. There is exactly one timelike world line $z : I \to \mathbb{R}^{1+1}$ that is parametrized by proper time and twice continuously differentiable, has signed proper acceleration $\beta$, and satisfies $z(\tau_0) = p$ and $z'(\tau_0) = (\cosh\theta_0, \sinh\theta_0)$. With $\theta(\tau) = \theta_0 + \int_{\tau_0}^{\tau} \beta$ it is
   $$
   \begin{aligned}
   z(\tau) = p + \Bigl(&\int_{\tau_0}^{\tau} \cosh\theta(s)\, ds, \\
   &\int_{\tau_0}^{\tau} \sinh\theta(s)\, ds\Bigr) .
   \end{aligned}
   $$
3. (Time between the endpoints) Let $\bar{T} > 0$, let $z : [0, \bar{T}] \to \mathbb{R}^{1+1}$ be a timelike world line parametrized by proper time, and let $\theta$ be its signed rapidity. Put $A(\tau) = \theta(\tau) - \theta(0)$ and $T = |z(\bar{T}) - z(0)|_\eta$. Then
   $$
   \begin{aligned}
   T^2 = {}&\int_0^{\bar{T}} \exp(A(\tau))\, d\tau \\
   &\cdot \int_0^{\bar{T}} \exp(-A(\tau))\, d\tau .
   \end{aligned}
   $$
   If $z$ is twice continuously differentiable, then $A(\tau) = \int_0^{\tau} \beta$, so $T$ is determined by $\beta$ alone, without knowing the initial velocity. Always $T \ge \bar{T}$, and equality holds if and only if $\theta$ is constant.
4. (Constant acceleration and deceleration) Let $g > 0$ and use the notation of (3).
   - (i) If $A(\tau) = g\tau$ for every $\tau$, then $T = \dfrac{2}{g}\sinh\dfrac{g\bar{T}}{2}$.
   - (ii) Let $\theta(0) = 0$, and let $\theta$ be continuous and, on the four intervals of equal length into which $[0, \bar{T}]$ is divided, affine with slopes $g$, $-g$, $-g$, $g$ in this order. Then $z(\bar{T}) - z(0) = (T, 0)$ and
     $$
     T = \frac{4}{g}\sinh\frac{g\bar{T}}{4} .
     $$
:::

## 직관

창문이 없는 차 안에서도 가속도계와 시계는 읽을 수 있습니다. 그 두 가지만으로 얼마나 알 수 있을까요? 뉴턴의 역학에서는 가속도를 시간으로 적분하면 속도가 됩니다. 여기서는 속도 대신 신속도가 그 자리를 차지합니다. 순간 정지 관찰자가 볼 때 짧은 동안에 늘어난 속도는 신속도의 늘어난 양과 거의 같고, 한 직선 위에서 신속도는 그냥 더해지기 때문입니다.

처음 속도는 안에서 알 수 없습니다. 그러나 (3)은 그것을 몰라도 답할 수 있는 물음이 있다고 말합니다. 떠난 곳과 도착한 곳을 곧게 잇는 사람의 시계가 얼마나 갔는가 하는 것입니다. 쌍둥이 문제에서 다녀온 쪽이 자기 가속도계의 기록만으로 집에 있던 쪽의 나이를 셈할 수 있다는 뜻입니다.

## 증명

:::idea
$z_0' + z_1' = \exp(\theta)$이고 $z_0' - z_1' = \exp(-\theta)$이다. $-q$는 시간 성분과 공간 성분의 합과 차의 곱이므로, 끝점의 차의 $-q$는 두 지수함수의 적분의 곱이 된다.
:::

:::hint
$\exp(\theta) = \exp(\theta(0))\exp(A)$에서 처음 신속도는 곱에서 어떻게 되는가?
:::

:::hint
$T \ge \bar{T}$는 새로 계산하지 않아도 [[twin-paradox|쌍둥이 문제]]에서 나온다.
:::

:::proof
"쌍곡의 ($k$)"는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]], "역쌍곡의 ($k$)"는 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]], "기본정리"는 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 번호이다.

**정의가 뜻을 갖는 것.** $u = (u_0, u_1)$이 4-속도이면 $u_0 = \sqrt{1 + u_1^2}$이다. 역쌍곡의 (5)에 의해 $\sinh\theta = u_1$인 실수는 $\theta = \operatorname{arsinh} u_1$ 하나뿐이고, 쌍곡의 (2), (3)에 의해 이때 $\cosh\theta = \sqrt{1 + u_1^2} = u_0$이다. 그러므로 $\theta = \operatorname{arsinh} \circ z_1'$이고 $\operatorname{arsinh}$가 연속이므로 $\theta$도 연속이다. $z$가 두 번 연속미분가능하면 $z_1'$이 연속미분가능하므로 [[chain-rule|연쇄법칙]]에 의해 $\theta$도 연속미분가능하고, $z' = (\cosh\theta, \sinh\theta)$를 미분하면 쌍곡의 (4)에 의해 4-가속도는
$$
\theta'(\tau)\,(\sinh\theta(\tau), \cosh\theta(\tau))
$$
이다. 괄호의 벡터는 $0$이 아니므로 $\beta = \theta'$은 하나로 정해지고 연속이다. 이 벡터의 $q$의 값은 $1$이므로 고유가속도는 $|\beta|$이다.

**(1)의 증명.** $\theta' = \beta$는 바로 위에서 보았다. $\theta - \int_{\tau_0}^{\tau}\beta$는 기본정리의 (4)에 의해 도함수가 $0$이므로 상수이고([[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)), $\tau_0$에서의 값은 $\theta(\tau_0)$이다.

**(2)의 증명.** 그런 $z$가 있으면 (1)에 의해 $\theta$는 적은 식이고, $z' = (\cosh\theta, \sinh\theta)$의 적분은 [[integral-of-vector-valued-function|곡선의 적분]]의 (5)의 (ii)에 의해 $z(\tau) - p$이다. 그러므로 많아야 하나이다. 거꾸로 적은 식으로 $\theta$와 $z$를 정하면 기본정리의 (4)에 의해 $\theta$는 연속미분가능하고 $z' = (\cosh\theta, \sinh\theta)$이다. 이 벡터는 시간 성분이 양수이고 $q$의 값이 $-1$이므로 4-속도이다. $z'$은 연속미분가능하므로 $z$는 두 번 연속미분가능하고, 부호 있는 고유가속도는 $\theta' = \beta$이다. $\tau_0$에서의 값도 맞다.

**(3)의 증명.** $w = z(\bar{T}) - z(0) = (w_0, w_1)$이라 하자. 쌍곡의 (2)에 의해
$$
\begin{aligned}
&w_0 + w_1 \\
&\quad = \int_0^{\bar{T}} \exp(\theta(\tau))\, d\tau \\
&\quad = \exp(\theta(0))\int_0^{\bar{T}} \exp(A(\tau))\, d\tau
\end{aligned}
$$
이고, 마찬가지로 $w_0 - w_1 = \exp(-\theta(0))\int_0^{\bar{T}} \exp(-A(\tau))\, d\tau$이다. [[twin-paradox|쌍둥이 문제]]의 (1)에 의해 $w$는 미래 시간꼴이고 $T^2 = -q(w) = (w_0 + w_1)(w_0 - w_1)$이므로 적은 식이 나온다. $z$의 고유시간은 $\bar{T}$이므로 같은 항목의 (2)에 의해 $T \ge \bar{T}$이다.

등호가 성립하면 같은 (2)에 의해 $z(\tau)$는 늘 두 끝점을 잇는 선분 위에 있으므로 $z(\tau) = z(0) + \psi(\tau)w$이다. $w_0 > 0$이므로 시간 성분에서 $\psi$는 미분가능하고 $z' = \psi' w$이다. $z'(\tau)$는 늘 $w$의 양수배인 4-속도이므로 늘 $w/|w|_\eta$이고 $\theta$는 상수이다. 거꾸로 $\theta$가 상수이면 $A = 0$이므로 $T^2 = \bar{T}^2$이다.

**(4)의 증명.** $m$이 $0$이 아닌 실수이면 $\exp(m\tau)$는 $\frac{1}{m}\exp(m\tau)$의 도함수이므로 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]로 적분한다.

(i) $T^2 = \frac{1}{g^2}(\exp(g\bar{T}) - 1)(1 - \exp(-g\bar{T}))$이다. 첫 인수에서 $\exp(g\bar{T}/2)$를, 둘째 인수에서 $\exp(-g\bar{T}/2)$를 묶어 내면 두 인수에 모두 $2\sinh(g\bar{T}/2)$가 남는다. 그러므로 $T^2 = \frac{4}{g^2}\bigl(\sinh\frac{g\bar{T}}{2}\bigr)^2$이다.

(ii) $b = g\bar{T}/4$로 쓰자. $A = \theta$는 첫 구간에서 $0$에서 $b$까지, 가운데 두 구간에서 $b$에서 $-b$까지, 마지막 구간에서 $-b$에서 $0$까지 간다. 네 구간의 적분을 더한다([[additivity-of-the-integral|적분의 구간 덧셈]]의 (3)). $\exp(A)$의 적분은 첫 구간, 가운데 두 구간, 마지막 구간에서 차례로
$$
\begin{aligned}
&\frac{\exp(b) - 1}{g}, \\
&\frac{\exp(b) - \exp(-b)}{g}, \\
&\frac{1 - \exp(-b)}{g}
\end{aligned}
$$
이고 합은 $\frac{2}{g}(\exp(b) - \exp(-b)) = \frac{4}{g}\sinh b$이다. $\exp(-A)$의 적분은 $g$와 $b$의 부호를 함께 바꾼 것이므로 같은 값이다. $\theta(0) = 0$이므로 $w_0 + w_1 = w_0 - w_1 = \frac{4}{g}\sinh b$이고, 따라서 $w_1 = 0$, $w_0 = T = \frac{4}{g}\sinh b$이다.
:::

## 예시와 반례

:::example[네 번 나누어 다녀오기]
(4)의 (ii)에서 $g\bar{T}/4 = \ln 2$가 되도록 수를 잡아 봅시다. $\sinh(\ln 2) = \frac{3}{4}$이므로 $T = \frac{3}{g}$이고 $\bar{T} = \frac{4\ln 2}{g}$로 약 $\frac{2.77}{g}$입니다. 이때 가장 빠른 순간의 속력은 $\tanh(\ln 2) = \frac{3}{5}$입니다.
:::

:::example[오래 갈수록 차이가 커진다]
(4)의 (ii)에서 $T$는 $\bar{T}$의 지수함수처럼 커집니다. $g = 1$일 때 $\bar{T} = 4$이면 $T = 4\sinh 1$로 약 $4.70$이지만, $\bar{T} = 20$이면 $T = 4\sinh 5$로 약 $297$입니다. $g$와 $\bar{T}$는 예시로 잡은 수입니다.
:::

:::counterexample[크기만 적어 두면 운동을 되찾을 수 없다]
$[0, 2\pi]$에서 부호 있는 고유가속도가 $\sin\tau$인 운동과 $|\sin\tau|$인 운동은 고유가속도의 크기가 늘 같습니다. 둘 다 $\theta(0) = 0$에서 떠나면 끝에서의 신속도는 앞의 것이 $0$이고 뒤의 것이 $4$입니다. (2)에는 부호가 필요합니다.
:::

:::counterexample[가속도를 적분한 것은 속도가 아니다]
$g = 1$로 고유시간 $2$ 동안 가속하면 가속도의 적분은 $2$로 빛의 빠르기 $1$을 넘습니다. 이것은 신속도이고, 정지에서 떠났다면 속력은 $\tanh 2$로 약 $0.964$입니다.
:::

## 확인 질문

:::check[(3)의 $T$는 떠날 때와 도착할 때의 속도가 같아야 뜻이 있는가?]
아닙니다. $T$는 두 끝점을 곧게 잇는 세계선의 고유시간이므로 세계선의 끝에서의 속도와 상관없이 정해집니다. (4)의 (i)에서는 떠날 때와 도착할 때의 신속도가 $g\bar{T}$만큼 다릅니다.
:::

:::check[가속도계의 기록을 시간 순서로 뒤집어 재생하면 $T$가 달라지는가?]
달라지지 않습니다. $\beta$ 대신 $\beta(\bar{T} - \tau)$를 쓰면 새로운 $A$는 $A(\bar{T}) - A(\bar{T} - \tau)$입니다. 이것을 (3)에 넣으면 상수 $A(\bar{T})$의 지수는 두 적분의 곱에서 지워지고, 두 적분이 서로 자리를 바꿉니다.
:::
