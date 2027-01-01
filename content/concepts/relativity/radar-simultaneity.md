---
title: 레이더 좌표와 아인슈타인 동시성
title_en: Radar Coordinates and Einstein Simultaneity
aliases: [레이더 좌표, 레이더 시각, 레이더 거리, 아인슈타인 동시성, 빛으로 시계 맞추기, radar coordinates, radar time, Einstein synchronization]
kind: theorem
field: relativity
msc: ["83A05", "15A63"]
level: undergrad
summary: 관찰자가 빛을 보냈다가 되받은 두 시각의 평균은 빛이 반사된 점의 시각이고, 차의 절반은 그 점까지의 거리이다. 이렇게 정한 동시는 동치관계이고, 동시인 점들은 관찰자의 세계선에 직교하는 초평면을 이룬다.
requires: [minkowski-form, causal-vectors, subspaces-of-minkowski-space, inertial-observer, equivalence-relation, reversed-cauchy-schwarz-inequality]
proof: full
sources:
  - ref: giulini-rich-structure-minkowski
    loc: "3.1절, 보조정리 10, 명제 11, 식 (50)–(52), p.25–26; 따름정리 12, p.27"
    checked: original
    note: "출처의 명제 11 은 세계선 위의 두 점 q₊ 와 q₋ 사이의 점 q 에서 (52)의 등식을 보이고, 출처는 두 점이 이루는 선분의 중점과 p 가 동시인 것을 정의로 삼는다. 이 항목은 시각을 먼저 내적으로 정해 두었으므로 그것이 중점과 같다는 것을 정리로 보인다. 진술 (1)에서 (τ₊ − τ)(τ − τ₋)를 적은 식은 (52)를 세계선의 모든 점으로 넓힌 것이다. 출처의 형식은 시간 쪽이 양수이다. 반례 '세계선이 시간꼴이 아니면 두 점이 나오지 않을 수 있다'는 보조정리 10 에서 직선이 빛꼴인 경우와 같은 대상이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 $\eta$와 $q$는 [[minkowski-form|민코프스키 공간]]의 것이다. 미래 벡터와 벡터의 종류는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]], $u^{\perp}$은 [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]]의 것이다. 관찰자, 세계선, 시각 $t_{p,u}$와 공간 부분 $r_{p,u}$, 공간 거리, 동시는 [[inertial-observer|관성 관찰자와 4-속도]]의 것이다.

$(p, u)$가 관찰자이고 $x$가 시공간의 점이라 하자. $t = t_{p,u}(x)$로 쓰고 $\rho = \sqrt{q(r_{p,u}(x))} \ge 0$이라 하자. $\rho$는 $x$와 세계선의 점 $p$의 공간 거리이다.
$$
\tau_{-} = t - \rho, \qquad \tau_{+} = t + \rho
$$
로 둔다.

1. (빛이 닿는 두 점) $\tau$가 실수이면
   $$
   \begin{aligned}
   q\bigl(x - (p + \tau u)\bigr) &= \rho^2 - (t - \tau)^2 \\
   &= (\tau_{+} - \tau)(\tau - \tau_{-})
   \end{aligned}
   $$
   이다. 따라서 이 값이 $0$인 $\tau$는 $\tau_{-}$와 $\tau_{+}$뿐이다. $x$가 세계선 위에 없으면 $\tau_{-} < \tau_{+}$이고, $x - (p + \tau_{-}u)$와 $(p + \tau_{+}u) - x$는 미래 빛꼴 벡터이다. $x$가 세계선 위에 있으면 $\tau_{-} = \tau_{+} = t$이다.
2. (레이더 좌표)
   $$
   \begin{aligned}
   t &= \frac{\tau_{+} + \tau_{-}}{2}, \\
   \rho &= \frac{\tau_{+} - \tau_{-}}{2}, \\
   q(x - p) &= -\tau_{+}\tau_{-}
   \end{aligned}
   $$
   이다.
3. (동시인 점들) 관찰자 $(p, u)$에게 동시라는 것은 $\mathbb{R}^{1+n}$ 위의 [[equivalence-relation|동치관계]]이다. 동시인 점들의 집합은 실수 $\tau$마다 하나씩 있는
   $$
   \begin{aligned}
   &\{x : t_{p,u}(x) = \tau\} \\
   &\quad = \{p + \tau u + y : y \in u^{\perp}\}
   \end{aligned}
   $$
   이고, 이것은 세계선과 꼭 한 점 $p + \tau u$에서 만난다. 이 관계는 $u$만으로 정해지고, $x$, $y$가 동시인 것은 정확히 $y - x \in u^{\perp}$일 때이다.
4. (세계선의 나머지 점) $z = p + \tau u$이고 $z \ne x$라 하자. $\tau \le \tau_{-}$인 것은 정확히 $x - z$가 미래 벡터일 때이고, $\tau \ge \tau_{+}$인 것은 정확히 $z - x$가 미래 벡터일 때이다. $\tau_{-} < \tau < \tau_{+}$인 것은 정확히 $x - z$가 공간꼴일 때이다.
:::

:::english
Let $n$ be a natural number, and let $\eta$, $q$ and $u^{\perp}$ be those of Minkowski space $\mathbb{R}^{1+n}$. Observers, world lines, the time $t_{p,u}$, the spatial part $r_{p,u}$, spatial distances and simultaneity are as in the definition of inertial observers.

Let $(p, u)$ be an observer and $x$ a point of spacetime. Write $t = t_{p,u}(x)$ and let $\rho = \sqrt{q(r_{p,u}(x))} \ge 0$, which is the spatial distance between $x$ and the point $p$ of the world line. Put
$$
\tau_{-} = t - \rho, \qquad \tau_{+} = t + \rho .
$$

1. (The two points reached by light) For every real number $\tau$,
   $$
   \begin{aligned}
   q\bigl(x - (p + \tau u)\bigr) &= \rho^2 - (t - \tau)^2 \\
   &= (\tau_{+} - \tau)(\tau - \tau_{-}) .
   \end{aligned}
   $$
   Hence this value is $0$ only for $\tau = \tau_{-}$ and $\tau = \tau_{+}$. If $x$ is not on the world line, then $\tau_{-} < \tau_{+}$, and $x - (p + \tau_{-}u)$ and $(p + \tau_{+}u) - x$ are lightlike future vectors. If $x$ is on the world line, then $\tau_{-} = \tau_{+} = t$.
2. (Radar coordinates)
   $$
   \begin{aligned}
   t &= \frac{\tau_{+} + \tau_{-}}{2}, \\
   \rho &= \frac{\tau_{+} - \tau_{-}}{2}, \\
   q(x - p) &= -\tau_{+}\tau_{-} .
   \end{aligned}
   $$
3. (Simultaneous points) Being simultaneous for the observer $(p, u)$ is an equivalence relation on $\mathbb{R}^{1+n}$. The sets of simultaneous points are
   $$
   \begin{aligned}
   &\{x : t_{p,u}(x) = \tau\} \\
   &\quad = \{p + \tau u + y : y \in u^{\perp}\},
   \end{aligned}
   $$
   one for each real number $\tau$, and this set meets the world line in exactly one point, $p + \tau u$. The relation is determined by $u$ alone: $x$ and $y$ are simultaneous if and only if $y - x \in u^{\perp}$.
4. (The other points of the world line) Let $z = p + \tau u$ and $z \ne x$. Then $\tau \le \tau_{-}$ if and only if $x - z$ is a future vector, and $\tau \ge \tau_{+}$ if and only if $z - x$ is a future vector. We have $\tau_{-} < \tau < \tau_{+}$ if and only if $x - z$ is spacelike.
:::

## 직관

멀리서 일어난 일의 시각을 내 시계로 어떻게 정할까요? 빛을 보내 봅니다. 내 시계가 $\tau_{-}$일 때 보낸 빛이 그곳에서 반사되어 $\tau_{+}$에 돌아왔다고 합시다. 빛은 갈 때나 올 때나 같은 빠르기이므로, 반사된 시각을 두 시각의 한가운데로 정하는 것이 자연스럽습니다. 거리는 오가는 데 걸린 시간의 절반입니다.

앞에서는 시각을 $-\eta(x - p, u)$로, 거리를 $u^{\perp}$의 길이로 정했습니다. 이 정리는 두 방법이 같은 답을 준다고 말합니다. 그래서 "동시"라는 말은 관찰자가 시계 하나와 빛만으로 확인할 수 있는 말이 됩니다.

동시인 점들이 세계선에 직교하는 초평면을 이룬다는 것이 이 단원의 그림입니다. 세계선을 기울이면 이 초평면도 함께 기웁니다. 기우는 방향은 유클리드 기하와 달라서, 둘은 빛의 직선 쪽으로 서로 다가갑니다.

## 증명

:::idea
$x - p$를 $tu + r$로 나누면 $x$에서 세계선의 점까지의 $q$의 값이 $\tau$의 이차식이 된다. 이차식을 인수분해하면 빛이 닿는 두 시각이 나온다.
:::

:::hint
$x - (p + \tau u) = (t - \tau)u + r$입니다. $u$와 $r$이 직교하므로 $q$의 값은 두 항의 합입니다.
:::

:::hint
(4)에서는 $x - z$와 $u$의 $\eta$의 값이 $-(t - \tau)$라는 것을 씁니다. 인과 벡터가 미래인지는 이 부호로 압니다.
:::

:::proof
$r = r_{p,u}(x)$로 쓴다. "관찰자의 ($k$)"는 [[inertial-observer|관성 관찰자와 4-속도]], "역CS의 ($k$)"는 [[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]]의 번호이다.

**(1)의 증명.** 관찰자의 (1)에 의해 $x - (p + \tau u) = (t - \tau)u + r$이고 $r \in u^{\perp}$이므로 $q$의 값은 $-(t - \tau)^2 + \rho^2$이다. 이것은 $(\rho + t - \tau)(\rho - t + \tau) = (\tau_{+} - \tau)(\tau - \tau_{-})$이다.

관찰자의 (1)에 의해 $x$가 세계선 위에 있는 것은 정확히 $r = 0$, 곧 $\rho = 0$일 때이다. $\rho > 0$이면 $\tau_{-} < \tau_{+}$이다. 이때
$$
\begin{aligned}
x - (p + \tau_{-}u) &= \rho u + r, \\
(p + \tau_{+}u) - x &= \rho u - r
\end{aligned}
$$
이다. $w = \rho^{-1}r$과 $-w$는 $u^{\perp}$의 원소이고 $q$의 값이 $1$이므로, 관찰자의 (5)에 의해 두 벡터 $\rho(u + w)$와 $\rho(u - w)$는 미래 빛꼴 벡터이다.

**(2)의 증명.** 앞의 두 식은 $\tau_{-}$와 $\tau_{+}$의 정의이고, 마지막 식은 (1)에 $\tau = 0$을 넣은 것이다.

**(3)의 증명.** 동시라는 것은 함수 $t_{p,u}$의 값이 같다는 것이므로 반사적이고 대칭적이고 추이적이다. $t_{p,u}(x) = \tau$인 것은 관찰자의 (1)에 의해 정확히 $x = p + \tau u + y$인 $y \in u^{\perp}$이 있을 때이다. $t_{p,u}(p + \tau u) = \tau$이므로 이런 집합은 실수마다 하나씩 있고, 세계선의 점 가운데 시각이 $\tau$인 것은 $p + \tau u$뿐이다. 시간 차는 $-\eta(y - x, u)$이므로 마지막 문장이 나온다.

**(4)의 증명.** $d = x - z$라 하자. $d \ne 0$이고 $\eta(d, u) = -(t - \tau)$이며 $q(d) = \rho^2 - (t - \tau)^2$이다. $d$가 공간꼴인 것은 정확히 $|t - \tau| < \rho$일 때, 곧 $\tau_{-} < \tau < \tau_{+}$일 때이다. $d$가 공간꼴이 아니면 $d$는 인과 벡터이고, 역CS의 (1)의 (ii)에 의해 $t - \tau \ne 0$이며 $d$가 미래 벡터인 것은 정확히 $t - \tau > 0$일 때이다. 따라서 $d$가 미래 벡터인 것은 정확히 $|t - \tau| \ge \rho$이고 $t - \tau > 0$일 때이다.

이것은 $\tau \le t - \rho = \tau_{-}$와 같다. 실제로 $\tau \le \tau_{-}$이면 $t - \tau \ge \rho \ge 0$이고, $t - \tau = 0$이라면 $\rho = 0$이어서 $d = 0$이 되므로 $t - \tau > 0$이다. 반대 방향은 바로 나온다. $-d$가 미래 벡터인 것은 정확히 $d$가 인과 벡터이고 $t - \tau < 0$일 때이므로, 같은 방법으로 $\tau \ge \tau_{+}$와 같다.
:::

## 예시와 반례

:::example[움직이는 관찰자의 레이더]
$n = 1$이고 관찰자 $(0, u)$의 4-속도가 $u = (\frac{5}{4}, \frac{3}{4})$이라 합시다. 점 $x = (5, 1)$에 닿는 빛은 언제 보낸 것일까요? $x - \tau u$가 빛꼴이 되는 $\tau$를 찾습니다. $5 - \frac{5}{4}\tau = -(1 - \frac{3}{4}\tau)$에서 $\tau = 3$이고, $5 - \frac{5}{4}\tau = 1 - \frac{3}{4}\tau$에서 $\tau = 8$입니다. 따라서 $\tau_{-} = 3$, $\tau_{+} = 8$이고
$$
t = \tfrac{11}{2}, \qquad \rho = \tfrac{5}{2}
$$
입니다. $-\tau_{+}\tau_{-} = -24$는 $q(x) = -25 + 1$과 같습니다.
:::

:::counterexample[빛을 받은 순간을 그대로 시각으로 삼으면 다른 관계가 된다]
$n = 1$에서 표준 관찰자가 점 $x$에서 온 빛을 받는 시각은 $\tau_{+} = x_0 + |x_1|$입니다. 이 값이 같은 두 점을 동시라고 하면 그것도 동치관계이지만, 동시인 점들은 초평면이 아니라 꺾인 직선입니다. 밤하늘에서 한꺼번에 보이는 별빛은 이런 뜻으로 한때의 것이지, (3)의 뜻으로 동시인 것이 아닙니다.
:::

:::counterexample[세계선이 시간꼴이 아니면 두 점이 나오지 않을 수 있다]
$n = 1$에서 직선 $\{\tau(1, 1) : \tau \in \mathbb{R}\}$과 점 $x = (0, 1)$을 봅시다. $q(x - \tau(1, 1)) = -\tau^2 + (1 - \tau)^2 = 1 - 2\tau$이므로 빛이 닿는 점은 $\tau = \frac{1}{2}$ 하나뿐입니다. 보낸 시각과 받은 시각의 평균을 낼 수 없습니다.
:::

## 확인 질문

:::check[빛을 보낸 시각과 받은 시각이 $2$와 $2$로 같으면 무엇을 알 수 있는가?]
(2)에 의해 $\rho = 0$이므로 반사한 점은 세계선 위에 있고 그 시각은 $2$입니다. 관찰자가 있는 그 자리에서 일어난 일입니다.
:::

:::check[$-\tau_{+}\tau_{-} > 0$이면 $x$와 $p$는 어떤 관계인가?]
$\tau_{-} < 0 < \tau_{+}$이고 $x - p$는 공간꼴입니다. 시계가 $0$일 때 보낸 빛은 $x$에 너무 늦게 닿고, $x$에서 온 빛은 시계가 $0$일 때 아직 도착하지 않았습니다.
:::
