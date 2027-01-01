---
title: 4-가속도와 고유가속도
title_en: Four-Acceleration and Proper Acceleration
aliases: [4-가속도, 고유가속도, 사차원 가속도, four-acceleration, proper acceleration]
kind: definition
field: relativity
msc: ["83A05", "53A04"]
level: undergrad
summary: 고유시간으로 매긴 세계선의 4-속도를 한 번 더 미분한 것을 4-가속도라 하고 그 길이를 고유가속도라 한다. 4-가속도는 4-속도에 늘 직교하고, 그 순간 함께 움직이는 관성 관찰자가 재는 보통의 가속도와 같다. 표준 관찰자가 재는 속도와 가속도로 쓴 식도 얻는다.
requires: [minkowski-form, reversed-cauchy-schwarz-inequality, subspaces-of-minkowski-space, orthochronous-lorentz-group, lorentz-boost, inertial-observer, proper-time, curves-and-mean-value-inequality, rules-for-higher-derivatives-of-real-functions, chain-rule, derivative-and-monotonicity, lorentz-group]
sources:
  - ref: oblak-lorentz-celestial-sphere
    loc: "1.4절, 번호 없는 식과 식 (1.21), p.13–14"
    checked: original
    note: "출처는 공간의 한 축을 따라 움직이는 경우에 고유가속도를 적고, 그 값이 그 순간 같은 속도로 움직이는 관성 관찰자가 재는 가속도라고 설명한다. 이 항목은 공간의 차원이 n 이고 방향이 바뀌는 운동에서 정의하며, 그 설명을 (2)로 적어 증명한다. (4)의 식은 직접 계산한다."
  - ref: minguzzi-differential-aging
    loc: "II절, p.2–3"
    checked: original
    note: "출처는 가속도 벡터를 세계선을 따라 옮긴 틀의 성분으로 적는다. 출처의 부호수는 이 강의와 반대이다. p.3 에서는 공간이 1차원일 때 가속도의 제곱을 속도로 적고 가속도가 신속도의 도함수임을 보인다. (4)의 식에서 속도와 가속도가 나란한 경우이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 $\eta$와 $q$는 [[minkowski-form|민코프스키 공간]], $u^{\perp}$은 [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]], 관찰자와 시각 $t_{p,u}$, 공간 부분 $r_{p,u}$는 [[inertial-observer|관성 관찰자와 4-속도]], $\operatorname{O}^{+}(1, n)$은 [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]의 것이다. 시간꼴 세계선, 고유시간으로 매겨져 있다는 것, 곡선의 $k$번 연속미분가능은 [[proper-time|시간꼴 세계선과 고유시간]]의 것이다.

$I$가 구간이고 $z : I \to \mathbb{R}^{1+n}$이 고유시간으로 매겨진 시간꼴 세계선이며 두 번 연속미분가능하다고 하자. $\tau \in I$일 때
$$
\begin{aligned}
u(\tau) &= z'(\tau), \\
a(\tau) &= u'(\tau) = z''(\tau)
\end{aligned}
$$
를 차례로 $z$의 $\tau$에서의 **4-속도**와 **4-가속도**(four-acceleration)라 하고
$$
\alpha(\tau) = \sqrt{q(a(\tau))}
$$
를 **고유가속도**(proper acceleration)라 한다. 아래 (1)에 의해 근호 안은 $0$ 이상이다. 관찰자 $(z(\tau), u(\tau))$를 $\tau$에서의 **순간 정지 관찰자**라 한다.

1. (직교) $a(\tau) \in u(\tau)^{\perp}$이다. 따라서 $a(\tau)$는 $0$이거나 공간꼴이고, $\alpha(\tau) = 0$인 것은 정확히 $a(\tau) = 0$일 때이다.
2. (순간 정지 관찰자가 재는 가속도) $\tau_0 \in I$를 고정하고 $\tau_0$에서의 순간 정지 관찰자가 재는 $z(\tau)$의 시각과 공간 부분을 $t(\tau)$, $r(\tau)$라 하자. $I$ 전체에서 $t' \ge 1$이므로 $V(\tau) = r'(\tau)/t'(\tau)$가 정해진다. 이것은 이 관찰자가 재는 속도이고
   $$
   \begin{aligned}
   &t(\tau_0) = 0, \quad r(\tau_0) = 0, \\
   &t'(\tau_0) = 1, \quad V(\tau_0) = 0, \\
   &\frac{V'(\tau_0)}{t'(\tau_0)} = a(\tau_0)
   \end{aligned}
   $$
   이다. 곧 이 관찰자가 자기 시각에 대해 잰 그 순간의 가속도는 $a(\tau_0)$이다.
3. (가속도가 없는 세계선) 모든 $\tau \in I$에서 $\alpha(\tau) = 0$인 것은 정확히 $z(\tau) = p + \tau w$인 시공간의 점 $p$와 4-속도 $w$가 있을 때이다.
4. (속도와 가속도로 쓴 식) $z$를 시각으로 매긴 것을 $(t, \mathbf{x}(t))$라 하자([[proper-time|시간꼴 세계선과 고유시간]]의 (2)). $\mathbf{x}$는 두 번 연속미분가능하다. $t = z_0(\tau)$에서 $\mathbf{v} = \mathbf{x}'(t)$, $\mathbf{a} = \mathbf{x}''(t)$이고 $\gamma$가 $\mathbf{v}$의 [[lorentz-boost|로런츠 인자]]이면 $u(\tau) = \gamma(1, \mathbf{v})$이고
   $$
   \begin{aligned}
   a(\tau) &= \bigl(\gamma^4\langle \mathbf{v}, \mathbf{a} \rangle, \\
   &\qquad \gamma^2\mathbf{a} + \gamma^4\langle \mathbf{v}, \mathbf{a} \rangle\mathbf{v}\bigr), \\
   \alpha(\tau)^2 &= \gamma^4\lVert \mathbf{a} \rVert^2 + \gamma^6\langle \mathbf{v}, \mathbf{a} \rangle^2
   \end{aligned}
   $$
   이다. 따라서 $\langle \mathbf{v}, \mathbf{a} \rangle = 0$이면 $\alpha = \gamma^2\lVert \mathbf{a} \rVert$이고, $\mathbf{a}$와 $\mathbf{v}$가 일차종속이면 $\alpha = \gamma^3\lVert \mathbf{a} \rVert$이다.
5. (로런츠 변환과 시작점) $\Lambda \in \operatorname{O}^{+}(1, n)$이고 $c \in \mathbb{R}^{1+n}$이면 $\Lambda z + c$의 $\tau$에서의 4-가속도는 $\Lambda a(\tau)$이고 고유가속도는 $\alpha(\tau)$이다. 고유시간의 시작점을 바꾸어 $z(\tau + \sigma)$로 매겨도 같은 점에서의 4-가속도는 같다.
:::

:::english
Let $n$ be a natural number, and let $\eta$, $q$ and $u^{\perp}$ be those of Minkowski space $\mathbb{R}^{1+n}$. Observers, the time $t_{p,u}$ and the spatial part $r_{p,u}$ are as in the definition of inertial observers, and $\operatorname{O}^{+}(1, n)$ is the orthochronous Lorentz group. Timelike world lines, parametrization by proper time and $k$ times continuously differentiable curves are as in the definition of proper time.

Let $I$ be an interval and let $z : I \to \mathbb{R}^{1+n}$ be a timelike world line that is parametrized by proper time and twice continuously differentiable. For $\tau \in I$,
$$
\begin{aligned}
u(\tau) &= z'(\tau), \\
a(\tau) &= u'(\tau) = z''(\tau)
\end{aligned}
$$
are called the **four-velocity** and the **four-acceleration** of $z$ at $\tau$, and
$$
\alpha(\tau) = \sqrt{q(a(\tau))}
$$
is called the **proper acceleration**. By (1) below the number under the root is nonnegative. The observer $(z(\tau), u(\tau))$ is called the **momentarily comoving observer** at $\tau$.

1. (Orthogonality) $a(\tau) \in u(\tau)^{\perp}$. Hence $a(\tau)$ is $0$ or spacelike, and $\alpha(\tau) = 0$ if and only if $a(\tau) = 0$.
2. (Acceleration measured by the comoving observer) Fix $\tau_0 \in I$ and let $t(\tau)$, $r(\tau)$ be the time and the spatial part of $z(\tau)$ measured by the momentarily comoving observer at $\tau_0$. Then $t' \ge 1$ on all of $I$, so $V(\tau) = r'(\tau)/t'(\tau)$ is defined. It is the velocity measured by this observer, and
   $$
   \begin{aligned}
   &t(\tau_0) = 0, \quad r(\tau_0) = 0, \\
   &t'(\tau_0) = 1, \quad V(\tau_0) = 0, \\
   &\frac{V'(\tau_0)}{t'(\tau_0)} = a(\tau_0) .
   \end{aligned}
   $$
   That is, the acceleration at that instant, measured with respect to this observer's own time, is $a(\tau_0)$.
3. (World lines without acceleration) $\alpha(\tau) = 0$ for every $\tau \in I$ if and only if there are a point $p$ of space-time and a four-velocity $w$ with $z(\tau) = p + \tau w$.
4. (Formula in terms of velocity and acceleration) Let $(t, \mathbf{x}(t))$ be $z$ parametrized by time, as in (2) of the definition of proper time. Then $\mathbf{x}$ is twice continuously differentiable. At $t = z_0(\tau)$ let $\mathbf{v} = \mathbf{x}'(t)$, $\mathbf{a} = \mathbf{x}''(t)$, and let $\gamma$ be the Lorentz factor of $\mathbf{v}$. Then $u(\tau) = \gamma(1, \mathbf{v})$ and
   $$
   \begin{aligned}
   a(\tau) &= \bigl(\gamma^4\langle \mathbf{v}, \mathbf{a} \rangle, \\
   &\qquad \gamma^2\mathbf{a} + \gamma^4\langle \mathbf{v}, \mathbf{a} \rangle\mathbf{v}\bigr), \\
   \alpha(\tau)^2 &= \gamma^4\lVert \mathbf{a} \rVert^2 + \gamma^6\langle \mathbf{v}, \mathbf{a} \rangle^2 .
   \end{aligned}
   $$
   Hence $\alpha = \gamma^2\lVert \mathbf{a} \rVert$ if $\langle \mathbf{v}, \mathbf{a} \rangle = 0$, and $\alpha = \gamma^3\lVert \mathbf{a} \rVert$ if $\mathbf{a}$ and $\mathbf{v}$ are linearly dependent.
5. (Lorentz transformations and the origin) If $\Lambda \in \operatorname{O}^{+}(1, n)$ and $c \in \mathbb{R}^{1+n}$, then the four-acceleration of $\Lambda z + c$ at $\tau$ is $\Lambda a(\tau)$ and its proper acceleration is $\alpha(\tau)$. If the origin of proper time is changed and the curve is written as $z(\tau + \sigma)$, the four-acceleration at the same point is the same.
:::

## 직관

4-속도는 길이가 늘 $1$입니다. 길이가 바뀌지 않는 벡터는 방향만 바뀔 수 있고, 그 변화는 자기 자신에 직교합니다. 단위 속력으로 매긴 평면곡선에서 접벡터의 도함수가 접벡터에 직교하는 것과 같은 까닭입니다. 그래서 4-가속도는 그 순간의 관찰자에게 시간 쪽 성분이 없는, 순전히 공간의 벡터입니다.

(2)는 고유가속도가 무엇을 재는지 말합니다. 차를 타고 있는 사람이 좌석에서 느끼는 것은 길가에 선 사람이 잰 속도의 변화가 아니라, 지금 이 순간 차와 나란히 달리는 관성 관찰자가 잰 변화입니다. 가속도가 $0$이 아니면 고유가속도는 길가에서 잰 것의 $\gamma^2$배 이상 $\gamma^3$배 이하이고, (4)에 적은 대로 속도와 수직일 때 $\gamma^2$배, 나란할 때 $\gamma^3$배입니다.

## 성질의 증명

:::proof
"관찰자의 ($k$)"는 [[inertial-observer|관성 관찰자와 4-속도]]의 번호이다. $\eta(x, y) = \langle Jx, y \rangle$이므로([[minkowski-form|민코프스키 공간]]의 (1)) 미분가능한 곡선 $x(\tau)$, $y(\tau)$에서 $\eta(x, y)' = \eta(x', y) + \eta(x, y')$이다([[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)).

**(1)의 증명.** $\eta(u, u) = -1$을 미분하면 $2\eta(a, u) = 0$이다. 관찰자의 (1)의 (ii)에 의해 $q(a) \ge 0$이고, $q(a) = 0$인 것은 $a = 0$과 같다.

**(2)의 증명.** $p = z(\tau_0)$, $w = u(\tau_0)$으로 쓰면 $t(\tau) = -\eta(z(\tau) - p, w)$이고 $r(\tau) = z(\tau) - p - t(\tau)w$이다. 미분하면
$$
\begin{aligned}
t' &= -\eta(u, w), & r' &= u - t'w, \\
t'' &= -\eta(a, w), & r'' &= a - t''w
\end{aligned}
$$
이다. $u(\tau)$, $w$가 4-속도이므로 [[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]]의 (5)에 의해 $t' \ge 1$이다. $\tau_0$에서 $t' = 1$, $r' = 0$이고, (1)에 의해 $t'' = 0$, $r'' = a(\tau_0)$이다. $V = r'/t'$을 미분하면 $V' = r''/t' - t''r'/t'^2$이므로 $V'(\tau_0) = a(\tau_0)$이다. $V$가 재는 속도라는 것은 연쇄법칙으로 $r$을 시각 $t$의 함수로 미분한 것이 $r'/t'$이기 때문이고, 같은 까닭으로 $V$를 $t$로 미분한 것은 $V'/t'$이다.

**(3)의 증명.** $a = 0$이면 $u$는 상수 $w$이고([[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)을 성분마다) $z(\tau) - \tau w$의 도함수가 $0$이므로 이것도 상수 $p$이다. 거꾸로 $z(\tau) = p + \tau w$이면 $a = 0$이다.

**(4)의 증명.** $z_0$은 두 번 연속미분가능하고 도함수가 양수이므로 역함수 $g$도 두 번 연속미분가능하고, $\mathbf{x} = \mathbf{z} \circ g$도 그렇다([[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (5), (8)). $z(\tau) = (t, \mathbf{x}(t))$, $t = z_0(\tau)$를 미분하면 $u = t'(\tau)(1, \mathbf{v})$이고 $q(u) = -1$, $t' > 0$에서 $t'(\tau) = \gamma$이다. $\gamma = (1 - \lVert \mathbf{v} \rVert^2)^{-1/2}$을 $t$로 미분하면 $\gamma^3\langle \mathbf{v}, \mathbf{a} \rangle$이므로, 연쇄법칙에 의해
$$
\begin{aligned}
a(\tau) &= \gamma\,\frac{d}{dt}\bigl(\gamma(1, \mathbf{v})\bigr) \\
&= \gamma\bigl(\gamma^3\langle \mathbf{v}, \mathbf{a} \rangle(1, \mathbf{v}) + \gamma(0, \mathbf{a})\bigr)
\end{aligned}
$$
이다. $b = \langle \mathbf{v}, \mathbf{a} \rangle$로 쓰면 $q((1, \mathbf{v})) = -\gamma^{-2}$이고 $\eta((1, \mathbf{v}), (0, \mathbf{a})) = b$이므로
$$
\begin{aligned}
q(a) &= -\gamma^6 b^2 + 2\gamma^6 b^2 + \gamma^4\lVert \mathbf{a} \rVert^2 \\
&= \gamma^4\lVert \mathbf{a} \rVert^2 + \gamma^6 b^2
\end{aligned}
$$
이다. 일차종속이면 $b^2 = \lVert \mathbf{v} \rVert^2\lVert \mathbf{a} \rVert^2$이므로 $q(a) = \gamma^6\lVert \mathbf{a} \rVert^2(\gamma^{-2} + \lVert \mathbf{v} \rVert^2) = \gamma^6\lVert \mathbf{a} \rVert^2$이다.

**(5)의 증명.** [[proper-time|시간꼴 세계선과 고유시간]]의 (6)에 의해 $\Lambda z + c$도 고유시간으로 매겨진 시간꼴 세계선이고, 두 번 미분하면 $\Lambda a(\tau)$이다. $\Lambda$는 $q$를 보존한다([[lorentz-group|로런츠 군]]의 (1)). 마지막 문장은 [[chain-rule|연쇄법칙]]이다.
:::

## 예시와 반례

:::example[일정한 속력으로 원을 도는 점]
반지름이 $r$이고 속력이 $v$인 원운동에서 $\langle \mathbf{v}, \mathbf{a} \rangle = 0$이고 $\lVert \mathbf{a} \rVert = v^2/r$입니다. 따라서 고유가속도는 $\gamma^2 v^2/r$입니다. 예시로 $r = 1$, $v = \frac{3}{5}$으로 잡으면 표준 관찰자가 재는 가속도는 $\frac{9}{25}$이고 고유가속도는 $\frac{25}{16} \cdot \frac{9}{25} = \frac{9}{16}$입니다.
:::

:::example[고유가속도가 늘 1 인 직선 운동]
$n = 1$이고 $x(t) = \sqrt{1 + t^2}$이면 $v = t/\sqrt{1 + t^2}$, $\gamma = \sqrt{1 + t^2}$이고 $x''(t) = (1 + t^2)^{-3/2}$입니다. 고유가속도는 $\gamma^3 x'' = 1$로 늘 같습니다. 표준 관찰자가 재는 가속도는 $0$에 가까워지지만, 타고 있는 쪽이 느끼는 것은 줄지 않습니다.
:::

:::counterexample[표준 관찰자에게 가속도가 일정해도 고유가속도는 일정하지 않을 수 있다]
$n = 1$, $x(t) = \frac{1}{2}t^2$이면 $x'' = 1$로 일정합니다. 그러나 $|t| < 1$에서만 시간꼴 세계선이고 고유가속도 $\gamma^3 = (1 - t^2)^{-3/2}$은 $t$가 $1$에 가까워질 때 얼마든지 커집니다.
:::

:::counterexample[한순간 0 이라고 곧은 것은 아니다]
$n = 1$, $x(t) = \frac{1}{4}t^3$을 $|t| < 1$에서 보면 $x''(0) = 0$이므로 $t = 0$에서 고유가속도가 $0$입니다. (3)은 모든 점에서 $0$일 때의 말이고, 이 세계선은 곧지 않습니다.
:::

## 확인 질문

:::check[4-가속도의 시간 성분이 $0$이면 고유가속도도 $0$인가?]
아닙니다. (4)에 의해 시간 성분은 $\gamma^4\langle \mathbf{v}, \mathbf{a} \rangle$이므로 속도와 가속도가 수직이면 $0$입니다. 원운동이 그 예입니다.
:::

:::check[$n = 1$일 때 4-가속도의 방향은 몇 가지인가?]
$u^{\perp}$이 1차원이므로 $0$이 아닌 4-가속도의 방향은 서로 반대인 둘뿐입니다. $u = (u_0, u_1)$이면 $(u_1, u_0)$의 방향과 그 반대 방향입니다.
:::
