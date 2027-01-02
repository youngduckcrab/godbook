---
title: 정상해가 가르는 사라짐과 폭발
title_en: A Steady State as the Threshold between Extinction and Blow-up
aliases: [사라짐과 폭발의 문턱, 정상해와 폭발의 문턱, 거듭제곱 반응항의 문턱, 불안정한 정상해와 폭발, threshold for blow-up, threshold between decay and blow-up, separating steady state]
kind: theorem
field: partial-differential-equations
msc: ["35B44", "35K58", "35B40", "35B35"]
level: grad
summary: "구간의 양 끝이 0 이고 반응항이 거듭제곱이면 양의 정상해가 꼭 하나 있다. 처음 값이 그보다 작으면 해가 0 으로 사라지고 그보다 크면 유한한 시각에 폭발한다는 것을 증명하고, 폭발 시각의 상한을 식으로 적는다. 정상해와 순서를 견줄 수 없는 처음 값에서 이 판정이 어디까지 답하는지도 사인 곡선으로 살핀다."
requires: [time-map-for-steady-states, reaction-diffusion-equation, reaction-diffusion-on-bounded-domains, blow-up-rate-for-semilinear-heat-equations, comparison-on-space-time-regions, regularity-and-limits-of-reaction-diffusion-solutions, convexity-by-derivatives, dini-theorem, reflection-method-for-reaction-diffusion, leibniz-integral-rule, integration-by-parts, maximal-solutions-of-reaction-diffusion-equations]
proof: full
sources:
  - ref: muratov-zhong-threshold-phenomena
    loc: "1절, p.3"
    checked: original
    note: "온 직선에서 처음 값을 한 매개변수로 키울 때 사라짐과 번짐을 가르는 값 λ* 가 있는지를 다룬다. 이 항목은 벽이 있는 구간과 거듭제곱 반응항에서 사라짐과 폭발을 가르는 것이라 문제가 다르고, 처음 값의 모임을 둘로 가르는 것을 찾는다는 물음만 같다. (1)–(4)의 진술과 증명은 이 사이트에서 썼다."
  - ref: laugesen-spectral-theory-pde
    loc: "13장 Theorem 13.1 (p.71), 길이 함수의 정의 (p.74), Theorem 13.3 과 그 증명 (pp.75–77)"
    checked: original
    note: "끝에서의 기울기로 적은 길이 함수가 줄어드는 곳의 정상해가 선형화한 뜻에서 불안정하다는 정리이다. 거듭제곱 반응항의 길이 함수는 줄어든다. Theorem 13.1 은 f(0) = f″(0) = 0 이고 f‴ > 0 이면 상수가 아닌 정상해가 불안정하다는 것이고, 보기로 든 y³ 은 이 항목의 p = 3 인 경우이다. 이 항목의 (4)는 선형화를 거치지 않고 해의 움직임을 직접 견준다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$L > 0$, $p > 1$은 실수이고 $f(s) = |s|^{p-1}s$($f(0) = 0$)이다. [[time-map-for-steady-states|길이 함수]]의 (6)의 (ii)에 의해
$$
\begin{gathered}
-U'' = U^p \quad (0 < x < L), \\
U(0) = U(L) = 0
\end{gathered}
$$
의 양의 해 $U$가 정확히 하나 있다. $u_0 : [0, L] \to \mathbb{R}$는 연속이고 $u_0 \ge 0$이며 $u_0(0) = u_0(L) = 0$이다. $u$와 $T^*$는 [[reaction-diffusion-equation|반응확산 방정식]] $\partial_tu = \partial_x^2u + f(u)$의 디리클레 문제의 처음 값이 $u_0$인 [[reaction-diffusion-on-bounded-domains|최대 해와 최대 존재 시각]]이다. 적분은 모두 $0$에서 $L$까지의 것이다. 다음이 성립한다.

1. (**정상해의 상수배 아래**) $0 \le \lambda < 1$이고 $u_0 \le \lambda U$이면 $T^* = \infty$이고, $t \to \infty$일 때 $\max u(\cdot, t) \to 0$이다.
2. (**정상해의 상수배 위**) $\lambda > 1$이고 $u_0 \ge \lambda U$이면 $T^* < \infty$이고
   $$
   \begin{aligned}
   T^* &\le \frac{1}{(p - 1)(1 - \lambda^{1-p})} \\
   &\quad \cdot \Bigl( \frac{\int U}{\lambda\int U^2} \Bigr)^{p-1}
   \end{aligned}
   $$
   이다.
3. (**정상해 자신이 경계이다**)
   - (i) $u_0 \le U$이고 $u_0 \ne U$이면 $T^* = \infty$이고 $\max u(\cdot, t) \to 0$이다.
   - (ii) $u_0 \ge U$이고 $u_0 \ne U$이면 $T^* < \infty$이다.
4. (**정상해의 불안정**) 모든 $\eta > 0$에 대하여 $|u_0 - U| \le \eta$이면서 해가 $0$으로 사라지는 $u_0$도 있고, $|u_0 - U| \le \eta$이면서 해가 유한한 시각에 폭발하는 $u_0$도 있다. $U$의 최댓값은
   $$
   \begin{aligned}
   &\max U \\
   &= \Bigl( \frac{\sqrt{2(p + 1)}}{L} \\
   &\quad \cdot \int_0^1 \frac{ds}{\sqrt{1 - s^{p+1}}} \Bigr)^{\frac{2}{p-1}}
   \end{aligned}
   $$
   이다.
:::

:::english
Let $L > 0$ and $p > 1$ be real numbers and $f(s) = |s|^{p-1}s$ with $f(0) = 0$. By part (6)(ii) of the entry on the time map, $-U'' = U^p$ for $0 < x < L$, $U(0) = U(L) = 0$ has exactly one positive solution $U$. Let $u_0 : [0, L] \to \mathbb{R}$ be continuous with $u_0 \ge 0$ and $u_0(0) = u_0(L) = 0$, and let $u$ and $T^*$ be the maximal solution with initial value $u_0$ and its maximal existence time for the Dirichlet problem of the reaction-diffusion equation $\partial_tu = \partial_x^2u + f(u)$. All integrals are from $0$ to $L$. The following hold.

1. (**Below a multiple of the steady state**) If $0 \le \lambda < 1$ and $u_0 \le \lambda U$, then $T^* = \infty$ and $\max u(\cdot, t) \to 0$ as $t \to \infty$.
2. (**Above a multiple of the steady state**) If $\lambda > 1$ and $u_0 \ge \lambda U$, then $T^* < \infty$ and
   $$
   \begin{aligned}
   T^* &\le \frac{1}{(p - 1)(1 - \lambda^{1-p})} \\
   &\quad \cdot \Bigl( \frac{\int U}{\lambda\int U^2} \Bigr)^{p-1}.
   \end{aligned}
   $$
3. (**The steady state itself is the border**)
   - (i) If $u_0 \le U$ and $u_0 \ne U$, then $T^* = \infty$ and $\max u(\cdot, t) \to 0$.
   - (ii) If $u_0 \ge U$ and $u_0 \ne U$, then $T^* < \infty$.
4. (**Instability of the steady state**) For every $\eta > 0$ there is $u_0$ with $|u_0 - U| \le \eta$ whose solution tends to $0$, and there is $u_0$ with $|u_0 - U| \le \eta$ whose solution blows up in finite time. The maximum of $U$ is
   $$
   \begin{aligned}
   &\max U \\
   &= \Bigl( \frac{\sqrt{2(p + 1)}}{L} \\
   &\quad \cdot \int_0^1 \frac{ds}{\sqrt{1 - s^{p+1}}} \Bigr)^{\frac{2}{p-1}}.
   \end{aligned}
   $$
:::

## 직관

양 끝으로 새어 나가는 양은 해가 낮을 때 우세하고, 반응으로 늘어나는 양은 해가 높을 때 우세합니다. $p > 1$이므로 높이를 $\lambda$배 하면 새는 양은 $\lambda$배, 늘어나는 양은 $\lambda^p$배가 됩니다. 정상해 $U$는 둘이 자리마다 꼭 맞는 모양입니다. 조금 낮추면 새는 쪽이 이기고, 조금 높이면 늘어나는 쪽이 이깁니다. 어느 쪽이든 한 번 기울면 되돌아오지 않습니다.

로지스틱 반응에서는 반대였습니다. 양이 많아지면 반응이 약해지므로 정상해로 되돌아옵니다. 여기서는 많을수록 반응이 세지므로 정상해는 언덕 꼭대기에 놓인 공과 같습니다.

(3)은 상수배만큼 떨어져 있지 않아도 된다는 말입니다. $u_0$이 $U$와 한 군데에서만 달라도, 잠깐 뒤에는 모든 자리에서 벌어지고 그 차이가 벽 가까이에서도 $U$의 일정한 비율만큼 됩니다. 그러면 (1)이나 (2)로 넘어갑니다.

## 증명

:::idea
$\lambda U$는 $\lambda < 1$이면 정상 윗해, $\lambda > 1$이면 정상 아랫해이다. 아래쪽은 시각과 함께 줄어드는 해의 극한이 정상해라는 것과 정상해의 유일성에서, 위쪽은 $\int uU$가 만족하는 미분부등식에서 나온다.
:::

:::hint
(2)에서 $\frac{d}{dt}\int uU$를 계산하고 부분적분으로 이계 미분을 $U$로 옮겨 보라. $u \ge \lambda U$는 어디에 쓰이는가?
:::

:::hint
(3)에서는 차 $|U - u|$에 [[blow-up-rate-for-semilinear-heat-equations|폭발의 빠르기]]의 (4)를 쓴다.
:::

:::proof
**$\lambda U$.** $\lambda \ge 0$이면 $(0, L)$에서
$$
(\lambda U)'' + (\lambda U)^p = (\lambda^p - \lambda)U^p
$$
이다. [[comparison-on-space-time-regions|시공간 영역 위의 비교 원리]]의 (1)에 의해 $0 \le \lambda \le 1$이면 $\lambda U$는 정상 윗해이고 $\lambda \ge 1$이면 정상 아랫해이다. $0$은 해이므로 디리클레 문제의 (4)에 의해 $u \ge 0$이다.

**(1).** $v$를 처음 값이 $\lambda U$인 최대 해라 하자. 디리클레 문제의 (5)에 의해 $0 \le v(\cdot, t) \le \lambda U$이고, 유계이므로 그 (3)에 의해 모든 시각에서 있다. $h > 0$이면 $v(x, t + h)$는 처음 값이 $v(\cdot, h) \le \lambda U$인 해이므로 (4)에 의해 $v(x, t + h) \le v(x, t)$이다. 따라서 $v(x, t)$는 $t$에 대하여 줄어들고, $t \to \infty$일 때 어떤 $V(x) \in [0, \lambda U(x)]$로 수렴한다. [[regularity-and-limits-of-reaction-diffusion-solutions|해의 매끄러움, 안쪽 추정, 해의 극한]]의 (4)에 의해 $V$는 $(0, L)$에서 두 번 연속미분가능하고 $V'' + V^p = 0$이다. $0 \le V \le \lambda U$이므로 $V$는 두 끝에서도 연속이고 $0$이다.

$V$가 어떤 점에서 양수라 하자. $V'' \le 0$이므로 $V$는 [[convexity-by-derivatives|오목]]하고, $0$ 이상이며 어디선가 양수인 오목함수는 $(0, L)$의 모든 점에서 양수이다. 그러면 $V$는 양의 해이므로 $V = U$인데, $V \le \lambda U < U$에 어긋난다. 따라서 $V = 0$이다. $v(\cdot, t)$는 $[0, L]$에서 연속이고 줄어들며 $0$으로 가므로 [[dini-theorem|디니 정리]]의 (3)을 $t = 1, 2, \dots$에 쓰면 $\max v(\cdot, t) \to 0$이다. 디리클레 문제의 (4)에 의해 $u \le v$이고, $u$는 유계이므로 $T^* = \infty$이다.

**(2).** 디리클레 문제의 (5)에 의해 $0 \le t < T^*$에서 $u(\cdot, t) \ge \lambda U$이다. $y(t) = \int uU$로 두자. $u$는 $[0, L] \times [0, T^*)$에서 연속이므로 $y$도 연속이고, $y(0) \ge \lambda\int U^2 > 0$이다. $0 < t < T^*$라 하자. [[reflection-method-for-reaction-diffusion|반사법]]의 (2)에 의해 $\partial_tu$와 $\partial_x^2u$는 $[0, L]$까지 연속이고, 길이 함수의 (1)의 (i)에 의해 $U$는 $[0, L]$에서 두 번 연속미분가능하다. 두 함수가 끝에서 $0$이므로 [[leibniz-integral-rule|라이프니츠 적분 규칙]]과 [[integration-by-parts|부분적분]] 두 번에 의해
$$
\begin{aligned}
y' &= \int (\partial_x^2u + u^p)U \\
&= \int (uU'' + u^pU) \\
&= \int uU(u^{p-1} - U^{p-1})
\end{aligned}
$$
이다. $U \le \frac{u}{\lambda}$이므로 $U^{p-1} \le \lambda^{1-p}u^{p-1}$이고
$$
y' \ge (1 - \lambda^{1-p})\int u^pU
$$
이다. $m = \int U$, $a = \frac{y(t)}{m} > 0$으로 두자. $s > 0$에서 $s^p$은 [[convexity-by-derivatives|볼록]]이므로 $a$에서의 접선 위에 있다. 곧 $s^p \ge a^p + pa^{p-1}(s - a)$이고, $s = 0$이면 오른쪽이 $(1 - p)a^p < 0$이므로 역시 성립한다. $s = u(x, t)$를 넣고 $U$를 곱해 적분하면 일차항은 $y - am = 0$이므로
$$
\int u^pU \ge a^pm = m^{1-p}y^p
$$
이다. $\gamma = (1 - \lambda^{1-p})m^{1-p} > 0$으로 두면 $y' \ge \gamma y^p$이고, $(y^{1-p})' \le -(p - 1)\gamma$이다. $y > 0$이므로 $0 < t < T^*$에서
$$
\begin{aligned}
0 < y(t)^{1-p} &\le y(0)^{1-p} \\
&\quad - (p - 1)\gamma t
\end{aligned}
$$
이다. 따라서
$$
T^* \le \frac{y(0)^{1-p}}{(p - 1)\gamma} \le \frac{\bigl( \lambda\int U^2 \bigr)^{1-p}}{(p - 1)\gamma}
$$
이고, 이것이 주장이다.

**(3).** **$U$와 벽.** $U$는 오목하므로 $0$에서의 접선 아래에 있고, $U(L - x) = U(x)$이다. 그래서 $U(x) \le U'(0)\min(x, L - x)$이고 $U'(0) > 0$이다.

(i) $0 \le u_0 \le U$이므로 $0 \le u \le U$이고 $T^* = \infty$이다. $u_0 \ne U$이고 둘은 연속이며 두 끝에서 같으므로 안쪽의 어떤 점에서 $u_0 < U$이다. 비교 원리의 (6)에 의해 $t > 0$이면 $(0, L)$에서 $u < U$이다. $d = U - u$는 $[0, L] \times [1, 2]$에서 연속이고 $0$ 이상이며, 안쪽에서
$$
\begin{aligned}
\partial_td &= \partial_x^2d + (U^p - u^p) \\
&\ge \partial_x^2d
\end{aligned}
$$
이고 $d(\frac{L}{2}, t) > 0$이다. 폭발의 빠르기의 (4)에 의해 $c > 0$이 있어
$$
\begin{aligned}
d(x, 2) &\ge c\min(x, L - x) \\
&\ge \frac{c}{U'(0)}U(x)
\end{aligned}
$$
이다. $\kappa = \min\bigl( \frac{c}{U'(0)}, \frac{1}{2} \bigr)$이라 하면 $u(\cdot, 2) \le (1 - \kappa)U$이다. 시각 $2$에서 다시 출발하여 (1)을 쓴다.

(ii) $T^* = \infty$라 하자. 디리클레 문제의 (5)에 의해 $u \ge U$이고, 비교 원리의 (6)에 의해 $t > 0$이면 안쪽에서 $u > U$이다. $d = u - U$는 안쪽에서 $\partial_td = \partial_x^2d + (u^p - U^p) \ge \partial_x^2d$를 만족하므로, 같은 까닭으로 $\kappa > 0$이 있어 $u(\cdot, 2) \ge (1 + \kappa)U$이다. 시각 $2$에서 다시 출발하여 (2)를 쓰면 유한한 시각에 폭발하므로 가정에 어긋난다.

**(4).** $0 < \epsilon < 1$이고 $\epsilon\max U \le \eta$이면 $(1 - \epsilon)U$와 $(1 + \epsilon)U$가 각각 (1)과 (2)의 경우이다. 최댓값의 식은 길이 함수의 (6)의 (ii)이다.
:::

## 예시와 반례

:::example[정상해의 상수배에서 폭발 시각]
$p = 2$, $L = \pi$이면 $\max U$는 약 $1.1953$입니다. $u_0 = \lambda U$에서 (2)의 상한, 계산한 폭발 시각, 그리고 [[maximal-solutions-of-reaction-diffusion-equations|최대 존재 시각과 폭발의 양자택일]]의 (5)가 주는 하한 $\frac{1}{\lambda\max U}$은 다음과 같습니다.

| $\lambda$ | 하한 | 계산한 $T^*$ | (2)의 상한 |
|---|---|---|---|
| $1.1$ | $0.761$ | $2.33$ | $10.8$ |
| $1.5$ | $0.558$ | $1.05$ | $2.16$ |
| $2$ | $0.418$ | $0.651$ | $1.08$ |

$\lambda$가 $1$에 가까우면 상한은 $\frac{1}{\lambda - 1}$처럼 커집니다. 해가 정상해 가까이에서 오래 머뭇거리는 것은 사실이지만, 계산한 시각은 그만큼 빨리 커지지는 않습니다. $\lambda$가 크면 해는 처음부터 상미분방정식처럼 움직이고 세 수는 모두 $\frac{1}{\lambda}$에 비례하는 크기가 됩니다.
:::

:::example[사인 곡선을 키워 보기]
$p = 2$, $L = \pi$, $u_0 = A\sin x$이고 $A > 0$이라 합시다. $u_0$을 $U$와 견주려면 $\frac{U}{\sin x}$의 범위를 알아야 합니다. $D = U'\sin x - U\cos x$로 두면 $D(0) = 0$이고, $U'(\frac{\pi}{2}) = 0$이므로 $D(\frac{\pi}{2}) = 0$이며
$$
\begin{aligned}
D' &= U''\sin x + U\sin x \\
&= U(1 - U)\sin x
\end{aligned}
$$
입니다. $U$는 $[0, \frac{\pi}{2}]$에서 $0$에서 $1.195$까지 늘어나므로 $D$는 늘다가 줄고, 따라서 $D \ge 0$입니다. 곧 $\frac{U}{\sin x}$는 $(0, \frac{\pi}{2}]$에서 늘어나며, $0$에서의 극한 $U'(0) = \sqrt{\frac{2}{3}(\max U)^3} \approx 1.0670$에서 $\max U \approx 1.1953$까지 갑니다. 나머지 반은 대칭입니다.

그러므로 $A \le 1.066$이면 $u_0 \le U$이고 (3)에 의해 해가 사라지며, $A \ge 1.196$이면 $u_0 \ge U$이고 폭발합니다. 그 사이에서는 $u_0$과 $U$가 서로 엇갈려 이 항목으로는 알 수 없습니다. 계산해 보면 $A = 1.16$에서는 사라지고 $A = 1.18$에서는 폭발합니다.
:::

:::counterexample[높이만 보고는 알 수 없다]
앞의 예시에서 $\max U \approx 1.195$보다 낮은 $u_0 = 1.18\sin x$가 계산에서는 폭발합니다. 거꾸로 $\max U$보다 높은 처음 값이 계산에서 사라지기도 합니다. $u_0 = 3(\sin x)^{40}$이 그렇습니다. 문턱은 어떤 높이가 아니라 모양 $U$이고, (3)은 $u_0$과 $U$가 모든 자리에서 같은 쪽으로 놓일 때만 답합니다. 두 그래프가 엇갈리면 다른 방법으로 더 살펴야 합니다.
:::

:::counterexample[정상해가 언제나 문턱인 것은 아니다]
$f(s) = s(1 - s)$이고 $L > \pi$이면 디리클레 문제에 양의 정상해 $U$가 있습니다. 그러나 $\lambda > 1$에서 $\lambda U$는 아랫해가 아니라 윗해입니다. $(\lambda U)'' + f(\lambda U) = \lambda(1 - \lambda)U^2 \le 0$이기 때문입니다. 위에서 출발한 해는 폭발하지 않고 내려옵니다. 이 항목의 결론은 $\frac{f(s)}{s}$가 늘어나는 데서 나온 것이고, 양의 정상해가 하나 있다는 사실만으로는 나오지 않습니다.
:::

## 확인 질문

:::check[(1)의 증명에서 $U$가 하나뿐이라는 사실은 어디에 쓰였는가? 정상해가 여럿이고 그 가운데 가장 작은 양의 정상해가 $U$라면 (1)은 그대로인가?]
줄어드는 해의 극한 $V$가 양의 정상해이면 $V = U$라고 할 때 쓰였습니다. 실제로 필요한 것은 $V \le \lambda U$인 양의 정상해 $V$가 없다는 것뿐입니다. 모든 양의 정상해가 $U$ 이상이면 그런 $V$는 없으므로, $\lambda U$가 윗해이기만 하면 같은 증명이 통합니다.
:::

:::check[$L$을 두 배로 하면 문턱이 되는 정상해의 높이는 어떻게 되는가? $p = 3$일 때 말해 보라.]
(4)의 식에서 $\max U$는 $L^{-2/(p-1)}$에 비례합니다. $p = 3$이면 $L^{-1}$이므로 반이 됩니다. 구간이 길면 벽이 멀어 새어 나가는 양이 적으므로, 낮은 모양도 폭발로 기울 수 있습니다.
:::
