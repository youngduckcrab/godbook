---
title: 나비에–스토크스 방정식의 고전적 해의 유일성
title_en: Uniqueness of Classical Solutions of the Navier–Stokes Equations
aliases: [고전적 해의 유일성, 처음 속도에 대한 안정성, 유일성의 반례, 상대 에너지, uniqueness of classical solutions, stability with respect to initial data, nonuniqueness without decay]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "35A02", "76D05"]
level: grad
summary: 유계 영역에서 처음 속도와 벽의 속도와 힘이 같은 두 고전적 해는 속도가 같고, 압력은 시각만의 함수만큼만 다르다. 처음 속도가 조금 다르면 차이가 얼마나 커질 수 있는지도 두 가지로 어림한다. 전체 공간에서는 조건 없이는 유일하지 않다.
requires: [incompressible-navier-stokes-equations, energy-balance-of-viscous-flow, divergence-theorem-on-smooth-domains, bounded-domain-with-smooth-boundary, square-integrable-functions-on-an-open-set, cauchy-schwarz-inequality, derivative-and-monotonicity, fundamental-theorem-of-calculus-second-form, exponential-function, connected-space, extreme-value-theorem-for-compact-spaces]
proof: full
sources:
  - ref: schoeffel-fluid-mechanics
    loc: "§10, 운동에너지의 소산에 대한 풀이 (pp.44–45); 오일러 방정식의 해의 유일성 (p.65)"
    checked: original
    note: "출처에서 가져온 것은 방정식에 속도를 곱해 적분하는 에너지 계산이다. 출처는 p.65 에서 점성이 없는 오일러 방정식의 두 해의 차이의 𝐋² 크기가 만족하는 미분 부등식을 적고 유일성을 얻는다. 이 항목의 (3)과 같은 발상이다. 유계 영역과 주기해에 대한 진술의 꼴과 증명의 글은 이 사이트에서 썼다."
  - ref: ozanski-pooley-leray-review
    loc: "보조정리 3.5, 식 (3.8)과 그 증명 (pp.26–27)"
    checked: original
    note: "출처는 ν = 1 인 전체 공간 ℝ³ 의 두 강한 해의 차이에 에너지 계산을 하여, 차이의 크기가 한 해의 최대 속도의 제곱의 적분으로 어림된다는 것과 유일성을 얻는다. 이 항목의 (2), (1)과 어림의 꼴과 방법이 같다."
  - ref: leray-viscous-liquid-translation
    loc: "§18, 식 (3.7)과 그 뒤의 유일성 정리 (원문 pp.221–222, PDF pp.59–61)"
    checked: original
    note: "출처는 전체 공간의 정칙인 두 해의 차이 w 에서 같은 어림을 점성 ν 를 남긴 꼴 exp(∫V²/(2ν)) 로 적고 유일성을 얻는다. 이 항목의 (2)는 V 를 상수로 둔 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\Omega \subseteq \mathbb{R}^n$은 공집합이 아닌 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]], $T > 0$이다. 나비에–스토크스 방정식과 주기해는 [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]], $[0, T]$에서 경계까지 고전적인 해와 크기 $\lVert v \rVert$, $\lVert Dv \rVert$는 [[energy-balance-of-viscous-flow|점성 흐름의 에너지 등식]]의 것이다. 동점성계수는 $\nu > 0$이다.

$(u, p)$와 $(v, q)$가 힘이 같은 $f$인 경계까지 고전적인 해이고 $\partial\Omega \times [0, T]$에서 $u = v$라 하자. 벽의 속도는 $0$이 아니어도 된다. $w = u - v$로 쓴다.

1. (**유일성**) 모든 $x \in \Omega$에서 $u(x, 0) = v(x, 0)$이면 $\overline{\Omega} \times [0, T]$에서 $u = v$이다. 이때 $\Omega$가 [[connected-space|연결]]이면 $0 < t \le T$마다 $p(\cdot, t) - q(\cdot, t)$는 상수이다.
2. (**차이의 어림: 속도의 크기로**) $\overline{\Omega} \times [0, T]$에서 $|v| \le V$인 실수 $V$가 있고, 그런 $V$마다 $0 \le t \le T$에서
   $$
   \lVert w(t) \rVert^2 \le \exp\Bigl(\frac{V^2t}{2\nu}\Bigr)\lVert w(0) \rVert^2
   $$
   이다.
3. (**차이의 어림: 기울기의 크기로**) $0 < t \le T$에서 $M(t)$를 행렬 $Dv(x, t)$의 성분의 제곱의 합의 제곱근이 $x \in \overline{\Omega}$에서 갖는 최댓값이라 하자. $M$은 $(0, T]$에서 연속이고, $0 < s \le t \le T$에서
   $$
   \begin{aligned}
   &\lVert w(t) \rVert^2 \\
   &\ \le \exp\Bigl(2\int_s^t M(\tau)\,d\tau\Bigr)\lVert w(s) \rVert^2
   \end{aligned}
   $$
   이다. 이 어림에는 $\nu$가 들어가지 않는다.
4. (주기해) $(u, p)$와 $(v, q)$가 $[0, T]$에서의 주기해이고 힘이 같은 연속이고 주기가 $2\pi$인 $f$이면, $\Omega$를 $Q = [0, 2\pi]^n$으로 바꾼 (1), (2), (3)이 성립한다.
5. (**전체 공간에서는 유일하지 않다**) $a : [0, \infty) \to \mathbb{R}^n$이 연속미분가능하고 $a(0) = 0$이라 하자. $\mathbb{R}^n \times [0, \infty)$에서
   $$
   \begin{aligned}
   u(x, t) &= a(t), \\
   p(x, t) &= -\langle a'(t), x \rangle
   \end{aligned}
   $$
   는 힘이 $0$이고 처음 속도가 $0$인 나비에–스토크스 방정식의 고전적 해이다. 따라서 이 문제의 고전적 해는, 속도가 유계인 것만 세어도 무한히 많다.
:::

:::english
Let $n$ be a natural number, $\Omega \subseteq \mathbb{R}^n$ a nonempty bounded open set with smooth boundary and $T > 0$. The Navier–Stokes equations and periodic solutions are those of the entry on the incompressible Navier–Stokes equations. Solutions classical up to the boundary on $[0, T]$ and the sizes $\lVert v \rVert$, $\lVert Dv \rVert$ are those of the entry on the energy balance of viscous flow. The kinematic viscosity is $\nu > 0$.

Let $(u, p)$ and $(v, q)$ be solutions classical up to the boundary with the same force $f$ and with $u = v$ on $\partial\Omega \times [0, T]$. The velocity of the wall need not be $0$. Write $w = u - v$.

1. (Uniqueness) If $u(x, 0) = v(x, 0)$ for every $x \in \Omega$, then $u = v$ on $\overline{\Omega} \times [0, T]$. If moreover $\Omega$ is connected, then $p(\cdot, t) - q(\cdot, t)$ is constant for each $0 < t \le T$.
2. (Estimating the difference by the size of the velocity) There is a real number $V$ with $|v| \le V$ on $\overline{\Omega} \times [0, T]$, and for every such $V$ and $0 \le t \le T$ we have $\lVert w(t) \rVert^2 \le \exp\bigl(\frac{V^2t}{2\nu}\bigr)\lVert w(0) \rVert^2$.
3. (Estimating the difference by the size of the gradient) For $0 < t \le T$ let $M(t)$ be the largest value over $x \in \overline{\Omega}$ of the square root of the sum of the squares of the entries of $Dv(x, t)$. Then $M$ is continuous on $(0, T]$, and $\lVert w(t) \rVert^2 \le \exp\bigl(2\int_s^t M(\tau)\,d\tau\bigr)\lVert w(s) \rVert^2$ for $0 < s \le t \le T$. This estimate does not involve $\nu$.
4. (Periodic solutions) If $(u, p)$ and $(v, q)$ are periodic solutions on $[0, T]$ with the same force $f$, continuous and of period $2\pi$, then (1), (2) and (3) hold with $\Omega$ replaced by $Q = [0, 2\pi]^n$.
5. (No uniqueness in the whole space) Let $a : [0, \infty) \to \mathbb{R}^n$ be continuously differentiable with $a(0) = 0$. On $\mathbb{R}^n \times [0, \infty)$ the pair $u(x, t) = a(t)$, $p(x, t) = -\langle a'(t), x \rangle$ is a classical solution of the Navier–Stokes equations with no force and zero initial velocity. So this problem has infinitely many classical solutions, even if only those with bounded velocity are counted.
:::

## 직관

같은 그릇에서 같은 처음 상태로 출발하여 같은 힘을 받은 두 흐름은 같아야 한다는 것이 (1)입니다. 방정식이 비선형이라서 두 해의 차이 $w$는 나비에–스토크스 방정식의 해가 아닙니다. 그래도 $w$의 에너지를 따라가면 대류항에서 남는 것은 $\int_\Omega \langle (w \cdot \nabla)v, w \rangle$ 하나뿐이고, 이것은 $w$에 대하여 이차입니다. 그래서 처음에 $w = 0$이면 $0$에서 떠날 수 없습니다.

남은 항을 누르는 방법이 둘입니다. (2)는 점성을 씁니다. 미분을 $w$로 옮긴 뒤 점성이 없애는 몫으로 상쇄하므로 $v$의 크기만 알면 되지만, $\nu$가 작으면 어림이 쓸모없이 커집니다. (3)은 점성을 쓰지 않는 대신 $v$의 기울기를 알아야 합니다. 점성이 $0$으로 갈 때를 다룰 때는 (3)의 꼴이 필요합니다.

두 어림 모두 차이가 지수적으로 커질 수 있다고 허락합니다. 일기예보처럼 처음 상태를 정확히 알 수 없는 문제에서, 해가 유일하다는 것과 먼 앞날을 내다볼 수 있다는 것은 다른 말입니다.

(5)는 무한히 먼 곳에서 압력이 유체 전체를 밀고 당기는 해입니다. 전체 공간에서 유일성을 말하려면 속도의 에너지가 유한하다거나 압력이 멀리서 지나치게 커지지 않는다는 조건을 더해야 합니다. 주기해의 뜻에 압력도 주기적이라는 것을 넣은 까닭도 이것입니다.

(1)은 유일성만 말합니다. 처음 속도마다 이런 고전적 해가 있다는 말은 아닙니다.

## 증명

:::idea
두 방정식을 빼고 차이 $w$를 곱해 적분한다. 대류항의 반대칭 때문에 한 항만 남고, 그것을 $\lVert w \rVert^2$의 상수배로 누르면 $\lVert w \rVert^2$에 지수함수를 곱한 것이 단조감소한다.
:::

:::hint
$(u \cdot \nabla)u - (v \cdot \nabla)v$를 $w$가 한 번씩 들어간 두 항의 합으로 쓰라. 그 가운데 어느 것이 $w$를 곱해 적분하면 사라지는가?
:::

:::proof
**차이의 에너지.** 두 방정식을 빼면 $\Omega \times (0, T]$에서 $\operatorname{div} w = 0$이고
$$
\begin{aligned}
\partial_tw &= -(u \cdot \nabla)w - (w \cdot \nabla)v \\
&\quad - \operatorname{grad}(p - q) + \nu\operatorname{lap} w
\end{aligned}
$$
이다. $(u \cdot \nabla)u - (v \cdot \nabla)v = (u \cdot \nabla)(u - v) + ((u - v) \cdot \nabla)v$이기 때문이다. $w$는 $\partial\Omega$에서 $0$이다. 에너지 등식 항목의 "미분하기"와 같은 까닭으로 $\lVert w(t) \rVert^2$은 $[0, T]$에서 연속이고 $(0, T]$에서 미분가능하며, 미분은 적분 안에서 할 수 있다. 네 항에 $w$를 곱해 적분하자.

둘째 항을 뺀 나머지는 이렇게 된다. $w$가 $\partial\Omega$에서 $0$이므로 $\operatorname{div}(\tfrac12|w|^2u)$의 적분은 $0$이고, $\operatorname{div} u = 0$이므로 그것은 $\langle (u \cdot \nabla)w, w \rangle$의 적분이다. 여기서는 $u$가 벽을 따르는지를 쓰지 않았다. 압력의 항은 $\operatorname{div}((p - q)w)$의 적분이므로 $0$이다. 점성의 항은 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 (3)에 의해 $-\nu\lVert Dw \rVert^2$이다. 따라서 $0 < t \le T$에서
$$
\begin{aligned}
&\frac{d}{dt}\,\frac12\lVert w \rVert^2 + \nu\lVert Dw \rVert^2 \\
&\quad = -\int_\Omega \langle (w \cdot \nabla)v, w \rangle \qquad (*)
\end{aligned}
$$
이다.

**2의 증명.** $v$는 콤팩트 집합 $\overline{\Omega} \times [0, T]$에서 연속이므로 $V$가 있다. $w$는 $\operatorname{div} w = 0$이고 $\partial\Omega$에서 $0$이므로 에너지 등식 항목의 (4)에 의해 $(*)$의 오른쪽은 $\int_\Omega \langle (w \cdot \nabla)w, v \rangle$이다. 점마다 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]을 두 번 쓰면 $|(w \cdot \nabla)w|$는 $|w|$와 $Dw$의 성분의 제곱합의 제곱근의 곱 이하이다. 적분에 대한 코시–슈바르츠 부등식([[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (1))과 $ab \le \nu a^2 + b^2/(4\nu)$에 의해 오른쪽은
$$
\begin{aligned}
&V\lVert w \rVert\,\lVert Dw \rVert \\
&\quad \le \nu\lVert Dw \rVert^2 + \frac{V^2}{4\nu}\lVert w \rVert^2
\end{aligned}
$$
이하이다. 그러므로 $\frac{d}{dt}\lVert w \rVert^2 \le \frac{V^2}{2\nu}\lVert w \rVert^2$이고, $\exp(-V^2t/(2\nu))\lVert w(t) \rVert^2$의 미분계수는 $0$ 이하이다. 이 함수는 $(0, T]$에서 단조감소이고([[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)) $[0, T]$에서 연속이므로 $t$에서의 값은 $0$에서의 값 $\lVert w(0) \rVert^2$ 이하이다.

**1의 증명.** $w(0) = 0$이므로 (2)에 의해 모든 $t$에서 $\lVert w(t) \rVert = 0$이고, $w$가 연속이므로 $w = 0$이다(같은 항목의 (2)). 압력에 대한 말은 나비에–스토크스 방정식 항목의 (1)이다.

**3의 증명.** $Dv$는 $\overline{\Omega} \times (0, T]$에서 연속이다. $(0, T]$에 포함되는 유계인 닫힌구간 $J$에서 $\overline{\Omega} \times J$는 콤팩트이므로 $Dv$는 거기서 고르게 연속이고, $x$에 대한 최댓값 $M$은([[extreme-value-theorem-for-compact-spaces|콤팩트 공간에서의 최대·최소]]) $J$에서 연속이다. 점마다 $|\langle (w \cdot \nabla)v, w \rangle| \le M(t)|w|^2$이므로 $(*)$에서 $\frac{d}{dt}\lVert w \rVert^2 \le 2M(t)\lVert w \rVert^2$이다. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $\exp\bigl(-2\int_s^t M\bigr)\lVert w(t) \rVert^2$은 $t$에 대하여 미분가능하고 그 미분계수는 $0$ 이하이므로, $[s, T]$에서 단조감소이다.

**4의 증명.** $w$와 $p - q$가 주기적이므로 에너지 등식 항목의 (6)에서처럼 벡터장의 발산의 적분이 모두 $0$이고, 위의 계산이 그대로 성립한다. $Q$에서 $w = 0$이면 주기성에 의해 $\mathbb{R}^n$에서 $0$이다. $\mathbb{R}^n$은 연결이다.

**5의 증명.** $u$는 $x$에 따르지 않으므로 $\operatorname{div} u = 0$, $(u \cdot \nabla)u = 0$, $\operatorname{lap} u = 0$이고 $\partial_tu = a'(t) = -\operatorname{grad} p$이다. 실수 $c$마다 $a(t) = c\,(1 - \cos t)e_1$은 유계이고 $a(0) = 0$이며, $c$가 다르면 해가 다르다.
:::

## 예시와 반례

:::example[움직이는 벽이 있는 그릇]
뚜껑이 미끄러지며 물을 끄는 그릇의 문제에서도 (1)을 쓸 수 있습니다. 두 해의 벽의 속도가 같으면 차이 $w$는 벽에서 $0$이기 때문입니다. 다만 (1)은 해가 벽까지 연속이라고 가정합니다. 움직이는 뚜껑이 멈춘 옆벽과 모서리에서 만나면 속도가 거기서 끊기므로, 그런 이상적인 그릇은 이 정리의 범위 밖입니다.
:::

:::example[두 어림의 크기]
반지름 $0.1\ \mathrm{m}$인 그릇에 담긴 물이 $0.1\ \mathrm{m/s}$쯤으로 움직이고 기울기가 $1\ \mathrm{s^{-1}}$쯤이라 합시다. $\nu = 10^{-6}\ \mathrm{m^2/s}$이면 (2)의 지수는 $V^2t/(2\nu) = 5000\,t$이고(시간의 단위는 초) (3)의 지수는 $2t$입니다. 점성이 작은 유체에서 (2)는 유일성을 증명하는 데에는 충분하지만 차이의 크기를 말해 주는 데에는 거의 쓸모가 없습니다.
:::

:::counterexample[힘이 없는데도 저절로 움직이기 시작하는 유체]
(5)에서 $a(t) = (t^2, 0, \dots, 0)$으로 두면 멈춰 있던 유체 전체가 오른쪽으로 점점 빨리 움직입니다. 압력은 $-2tx_1$이어서 왼쪽 먼 곳에서 끝없이 높습니다. 바깥에서 준 힘은 없지만 무한히 먼 곳의 압력이 힘의 구실을 합니다. 유계 영역에서는 벽이 유체를 붙잡으므로 이런 해가 없습니다.
:::

:::counterexample[압력만 주기적이지 않은 해]
$a$가 상수가 아니면 (5)의 속도는 모든 좌표에 대하여 주기적이지만 압력은 그렇지 않습니다. 속도만 주기적이라고 하면 (4)는 거짓입니다.
:::

## 확인 질문

:::check[두 해의 차이는 나비에–스토크스 방정식을 만족하는가?]
대개 아닙니다. $w = u - v$의 방정식은 $\partial_tw + (u \cdot \nabla)w + (w \cdot \nabla)v = -\operatorname{grad}(p - q) + \nu\operatorname{lap} w$입니다. $u$와 $v$가 주어진 것으로 보면 $w$에 대해 선형인 방정식입니다.
:::

:::check[멈춰 있는 그릇 속의 물이 처음에 멈춰 있고 힘이 없으면 어떻게 되는가?]
계속 멈춰 있습니다. $v = 0$, $q = 0$이 해이고, 경계까지 고전적인 해는 (1)에 의해 이것과 속도가 같습니다.
:::
