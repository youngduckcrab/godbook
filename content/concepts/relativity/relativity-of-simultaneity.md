---
title: 동시의 상대성
title_en: Relativity of Simultaneity
aliases: [동시성의 상대성, 시간 순서, relativity of simultaneity, temporal order, causal order]
kind: theorem
field: relativity
msc: ["83A05", "15A63"]
level: undergrad
summary: 두 점의 차가 공간꼴이면 관찰자에 따라 어느 쪽이 먼저인지가 달라지고 동시로 보는 관찰자도 있다. 차가 미래를 향하는 시간꼴이나 빛꼴이면 누가 재어도 순서가 같다. 4-속도가 다른 두 관찰자는 동시인 점들의 초평면을 다르게 잡는다.
requires: [minkowski-form, causal-vectors, subspaces-of-minkowski-space, inertial-observer, reversed-cauchy-schwarz-inequality, lorentz-boost]
proof: full
sources:
  - ref: jovanovic-affine-geometry-relativity
    loc: "6절, p.14–15 (Remark 5와 그 앞뒤)"
    checked: original
    note: "출처는 p.15 에서 두 점의 차가 공간꼴이면 동시로 보는 관성계, 한쪽이 먼저인 관성계, 나중인 관성계를 쉽게 만들 수 있다고 적고 만드는 방법은 적지 않는다. 미래에 있는 점과의 시간 차가 모든 관성계에서 양수라는 문장도 같은 곳에 있다. 출처는 공간이 1차원인 경우이다. 이 항목은 공간의 차원이 n 인 경우에 그런 관찰자를 식으로 적어 증명한다."
  - ref: giulini-rich-structure-minkowski
    loc: "3.1절, 명제 13과 그 증명, p.27"
    checked: original
    note: "출처의 명제 13 이 이 항목의 (6)이다. 출처도 직교 조건 둘을 연립방정식 (57)로 적고, 해가 하나뿐인 것을 역 코시–슈바르츠 부등식에서 얻는다. 이 항목의 증명도 같은 길이다. 나란한 두 관찰자의 동시가 같고 나란하지 않으면 다르다는 것은 같은 쪽의 (56) 다음에 있다."
  - ref: zakamska-special-relativity
    loc: "4.1절, p.33–34; Problem 4.2, p.39"
    checked: original
    note: "출처는 Problem 4.2 에서 동시로 보는 좌표계가 있으면 간격이 공간꼴이어야 한다는 쪽을 보이고, p.34 에서 빛원뿔 안의 두 점은 순서가 바뀌지 않는다고 적는다. 이 항목은 거꾸로 공간꼴이면 그런 관찰자가 있다는 것까지 증명한다. 확인 질문 '빛의 점이 벽을 빛보다 빠르게 훑고 지나갈 수 있는가?'는 p.33–34 의 등대 역설과 같은 대상이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 $\eta$와 $q$는 [[minkowski-form|민코프스키 공간]]의 것이다. 벡터의 종류와 미래 벡터는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]], $u^{\perp}$은 [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]]의 것이다. 4-속도, 관찰자, 세계선, 시간 차, 동시, 같은 곳은 [[inertial-observer|관성 관찰자와 4-속도]]의 것이다. 시간 차와 공간 거리는 관찰자의 4-속도만으로 정해지므로, 아래에서는 4-속도가 $u$인 관찰자를 관찰자 $u$라고도 쓴다.

$x$, $y$가 시공간의 서로 다른 점이고 $w = y - x$라 하자. 관찰자 $u$에게 $x$가 $y$보다 **먼저**라는 것은 정확히 $x$에서 $y$까지의 시간 차 $-\eta(w, u)$가 양수일 때이다.

1. (동시) $x$, $y$가 동시인 관찰자가 있는 것은 정확히 $w$가 공간꼴일 때이다.
2. (같은 곳) $x$, $y$가 같은 곳에 있는 관찰자가 있는 것은 정확히 $w$가 시간꼴일 때이다. 이때 그 관찰자의 4-속도는 하나뿐이고, $w$가 미래 벡터이면 $\bigl(-q(w)\bigr)^{-1/2}\,w$이다.
3. (순서가 정해지지 않는 경우) $w$가 공간꼴이면 $x$가 먼저인 관찰자도 있고 $y$가 먼저인 관찰자도 있다.
4. (순서가 정해지는 경우) $w$가 미래 벡터인 것은 정확히 모든 관찰자에게 $x$가 $y$보다 먼저일 때이다.
5. (두 관찰자의 동시) $u$, $u'$이 4-속도라 하자. 두 관찰자의 동시가 같은 관계인 것은 정확히 $u = u'$일 때이다. $u \ne u'$이면 두 관찰자 모두에게 $x$와 동시인 점 전체는 $x + (u^{\perp} \cap u'^{\perp})$이고 $\dim(u^{\perp} \cap u'^{\perp}) = n - 1$이다.
6. (서로 동시인 한 쌍) $(p, u)$와 $(p', u')$이 관찰자이고 $u \ne u'$이라 하자. 첫째 세계선의 점 $z$와 둘째 세계선의 점 $z'$으로 이루어진 쌍 가운데 두 관찰자 모두에게 동시인 것은 정확히 하나 있다.
:::

:::english
Let $n$ be a natural number, and let $\eta$, $q$ and $u^{\perp}$ be those of Minkowski space $\mathbb{R}^{1+n}$. Four-velocities, observers, world lines, time differences, and the notions of being simultaneous and being at the same place are as in the definition of inertial observers. Time differences and spatial distances are determined by the four-velocity of the observer alone, so an observer with four-velocity $u$ is also called the observer $u$.

Let $x \ne y$ be points of spacetime and $w = y - x$. For the observer $u$, the point $x$ is **earlier** than $y$ if and only if the time difference $-\eta(w, u)$ from $x$ to $y$ is positive.

1. (Simultaneity) There is an observer for whom $x$ and $y$ are simultaneous if and only if $w$ is spacelike.
2. (Same place) There is an observer for whom $x$ and $y$ are at the same place if and only if $w$ is timelike. In this case the four-velocity of the observer is unique, and it is $\bigl(-q(w)\bigr)^{-1/2}\,w$ if $w$ is a future vector.
3. (Undetermined order) If $w$ is spacelike, then $x$ is earlier for some observer and $y$ is earlier for some observer.
4. (Determined order) $w$ is a future vector if and only if $x$ is earlier than $y$ for every observer.
5. (Simultaneity of two observers) Let $u$, $u'$ be four-velocities. The two simultaneity relations coincide if and only if $u = u'$. If $u \ne u'$, the set of all points simultaneous with $x$ for both observers is $x + (u^{\perp} \cap u'^{\perp})$, and $\dim(u^{\perp} \cap u'^{\perp}) = n - 1$.
6. (One mutually simultaneous pair) Let $(p, u)$ and $(p', u')$ be observers with $u \ne u'$. Among the pairs of a point $z$ on the first world line and a point $z'$ on the second, exactly one is simultaneous for both observers.
:::

## 직관

기차 한가운데에서 불을 켰을 때 빛이 앞문과 뒷문에 동시에 닿는지를 생각해 봅시다. 기차에 탄 사람에게는 동시입니다. 철길에 선 사람에게는 뒷문이 빛 쪽으로 다가오고 앞문은 달아나므로 뒷문에 먼저 닿습니다. 빛의 빠르기는 두 사람에게 같기 때문입니다. 어느 한쪽이 잘못 잰 것이 아닙니다. 두 사람이 "동시"로 묶는 초평면이 다를 뿐입니다.

그렇다고 순서가 아무렇게나 뒤바뀌지는 않습니다. $x$에서 떠난 빛이나 빛보다 느린 것이 $y$에 닿을 수 있으면, 곧 $y - x$가 미래 벡터이면 모든 관찰자가 $x$를 먼저라고 합니다. 순서가 바뀔 수 있는 것은 빛으로도 서로 닿을 수 없는 두 점뿐입니다. 그래서 영향이 빛보다 빠르게 전해지지 않는다면, 순서가 관찰자에 따라 달라도 원인과 결과가 뒤집히지는 않습니다.

## 증명

:::idea
시간 차는 $-\eta(w, u)$이므로, 물음은 모두 $w$와 4-속도들의 $\eta$의 값의 부호에 관한 것이다. $w$가 인과 벡터이면 역 코시–슈바르츠 부등식이 부호를 정하고, 공간꼴이면 $w^{\perp}$에 시간꼴 벡터가 있다.
:::

:::hint
$w$가 공간꼴이면 $w^{\perp}$은 시간꼴 부분공간입니다. 그 안의 시간꼴 벡터의 길이를 $1$로 맞추고 필요하면 부호를 바꾸면 동시로 보는 관찰자가 나옵니다.
:::

:::hint
(3)에서는 $w = (w_0, \mathbf{w})$의 공간 방향으로 빛에 가까운 빠르기로 움직이는 관찰자를 잡아 봅니다. 얼마나 빨라야 하는지는 $|w_0|/\lVert \mathbf{w} \rVert$가 정합니다.
:::

:::proof
"벡터의 ($k$)"는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]], "역CS의 ($k$)"는 [[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]], "부분공간의 ($k$)"는 [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]]의 번호이다.

**(4)의 앞쪽.** $w$가 미래 벡터이고 $u$가 4-속도이면 역CS의 (1)의 (ii)에 의해 $-\eta(w, u) > 0$이다.

**(1)의 증명.** $\eta(w, u) = 0$인 4-속도 $u$가 있으면 $w \ne 0$이므로 역CS의 (2)에 의해 $w$는 공간꼴이다. 거꾸로 $w$가 공간꼴이면 부분공간의 (4)에 의해 $w^{\perp}$은 시간꼴이므로 시간꼴 벡터 $d \in w^{\perp}$이 있다. $-d$도 그러하므로 $d$를 미래 벡터로 잡을 수 있다. $u = (-q(d))^{-1/2}\,d$는 4-속도이고 $\eta(w, u) = 0$이다.

**(2)의 증명.** [[inertial-observer|관성 관찰자와 4-속도]]의 (1)의 (ii)와 (iii)에 의해, 관찰자 $u$에게 $x$, $y$가 같은 곳에 있는 것은 정확히 $w = Tu$일 때이다. 여기서 $T$는 시간 차이고 $w \ne 0$이므로 $T \ne 0$이다. 이때 $q(w) = -T^2 < 0$이므로 $w$는 시간꼴이다. 거꾸로 $w$가 시간꼴이면 $w$와 $-w$ 가운데 미래 벡터인 것을 $d$라 하고 $u = (-q(d))^{-1/2}\,d$로 두면 $w$는 $u$의 실수배이다. $w = Tu$이고 $u$가 미래 벡터이며 $q(u) = -1$이면 $|T| = (-q(w))^{1/2}$이고, $w$가 미래인지 과거인지가 $T$의 부호를 정하므로 $u$는 하나뿐이다.

**(3)의 증명.** $w = (w_0, \mathbf{w})$가 공간꼴이면 $|w_0| < \lVert \mathbf{w} \rVert$이다. $a = |w_0|/\lVert \mathbf{w} \rVert$, $\beta = (1 + a)/2$, $\mathbf{e} = \lVert \mathbf{w} \rVert^{-1}\mathbf{w}$로 두면 $a < \beta < 1$이다. $\gamma$를 $\beta\mathbf{e}$의 로런츠 인자라 하자. [[lorentz-boost|로런츠 부스트]]의 (8)에 의해 $u = \gamma(1, \beta\mathbf{e})$와 $u' = \gamma(1, -\beta\mathbf{e})$는 4-속도이고
$$
\begin{aligned}
-\eta(w, u) &= \gamma\bigl(w_0 - \beta\lVert \mathbf{w} \rVert\bigr) \\
&< 0, \\
-\eta(w, u') &= \gamma\bigl(w_0 + \beta\lVert \mathbf{w} \rVert\bigr) \\
&> 0
\end{aligned}
$$
이다. $|w_0| = a\lVert \mathbf{w} \rVert < \beta\lVert \mathbf{w} \rVert$이기 때문이다. 따라서 관찰자 $u$에게는 $y$가 먼저이고 관찰자 $u'$에게는 $x$가 먼저이다.

**(4)의 뒤쪽.** 모든 관찰자에게 $x$가 먼저라 하자. (1)에 의해 $w$는 공간꼴이 아니므로 벡터의 (1)에 의해 인과 벡터이다. $w$가 과거 벡터이면 $-w$가 미래 벡터이므로 앞쪽에 의해 모든 관찰자에게 $y$가 먼저가 되어 맞지 않는다. 따라서 $w$는 미래 벡터이다.

**(5)의 증명.** $x$, $y$가 동시인 것은 $w \in u^{\perp}$과 같으므로 두 관계가 같은 것은 정확히 $u^{\perp} = u'^{\perp}$일 때이다. 부분공간의 (1)에 의해 이것은 $\mathbb{R}u = \mathbb{R}u'$과 같고, 이때 $u' = cu$이면 $c^2 = 1$이고 둘 다 미래 벡터이므로 $c = 1$이다. $u \ne u'$이면 같은 까닭으로 $u$, $u'$은 일차독립이고, $u^{\perp} \cap u'^{\perp}$은 둘이 생성하는 평면 $W$의 $W^{\perp}$이므로 차원은 $(n + 1) - 2$이다.

**(6)의 증명.** $\gamma = -\eta(u, u')$으로 두면 역CS의 (5)에 의해 $\gamma > 1$이다. $z = p + \tau u$, $z' = p' + \tau'u'$, $a = p' - p$라 하자. $\eta(z' - z, u) = 0$과 $\eta(z' - z, u') = 0$은 차례로
$$
\begin{aligned}
\tau - \gamma\tau' &= -\eta(a, u), \\
\gamma\tau - \tau' &= -\eta(a, u')
\end{aligned}
$$
이다. 첫째 식에서 $\tau = \gamma\tau' - \eta(a, u)$를 둘째 식에 넣으면 $(\gamma^2 - 1)\tau' = \gamma\eta(a, u) - \eta(a, u')$이다. $\gamma^2 - 1 > 0$이므로 $\tau'$이 하나로 정해지고 $\tau$도 정해지며, 이 둘은 두 식을 만족한다.
:::

## 예시와 반례

:::example[세 관찰자에게 순서가 모두 다르다]
$n = 1$이고 $x = (0, 0)$, $y = (0, 1)$이라 합시다. 표준 관찰자에게 둘은 동시입니다. 4-속도가 $u = (\frac{5}{4}, \frac{3}{4})$인 관찰자에게 $x$에서 $y$까지의 시간 차는 $-\eta(y - x, u) = -\frac{3}{4}$이므로 $y$가 먼저입니다. 4-속도가 $u' = (\frac{5}{4}, -\frac{3}{4})$인 관찰자에게는 $\frac{3}{4}$이므로 $x$가 먼저입니다. $y$ 쪽으로 움직이는 관찰자가 $y$를 먼저라고 합니다.
:::

:::example[서로 동시인 한 쌍 찾기]
$n = 1$에서 $p = (0, 0)$, $u = e_0$과 $p' = (0, 1)$, $u' = (\frac{5}{4}, \frac{3}{4})$을 잡읍시다. $a = (0, 1)$이고 $\eta(a, u) = 0$, $\eta(a, u') = \frac{3}{4}$, $\gamma = \frac{5}{4}$입니다. $\frac{9}{16}\tau' = -\frac{3}{4}$에서 $\tau' = -\frac{4}{3}$, $\tau = -\frac{5}{3}$입니다. 두 점은 모두 $(-\frac{5}{3}, 0)$으로, 두 세계선이 만나는 점입니다. $n = 1$에서는 $u^{\perp} \cap u'^{\perp} = \{0\}$이므로 늘 이렇게 됩니다.
:::

:::counterexample[빛꼴로 이어진 두 점은 동시일 수 없다]
$x = (0, 0)$, $y = (1, 1)$이면 $y - x$는 빛꼴입니다. 4-속도 $\gamma(1, v)$인 관찰자에게 시간 차는 $\gamma(1 - v)$이고, $v$를 $1$에 가깝게 잡으면 얼마든지 작아지지만 $0$이 되지는 않습니다. (1)에서 공간꼴이라는 조건을 공간꼴이나 빛꼴로 넓힐 수 없습니다.
:::

:::counterexample[동시는 여러 관찰자에 걸쳐 이어지지 않는다]
위의 첫 예에서 $x = (0, 0)$과 $y = (0, 1)$은 표준 관찰자에게 동시이고, $y$와 $z = y + (-\frac{3}{4}, -\frac{5}{4})$은 관찰자 $u$에게 동시입니다. 그런데 $z = (-\frac{3}{4}, -\frac{1}{4})$은 시간꼴이므로 $x$와 $z$는 어느 관찰자에게도 동시가 아닙니다. 동시는 관찰자 한 사람 안에서만 동치관계입니다.
:::

## 확인 질문

:::check[빛의 점이 벽을 빛보다 빠르게 훑고 지나갈 수 있는가?]
벽의 두 곳에 점이 나타나는 순간을 $x$, $y$라 할 때 $y - x$가 공간꼴일 수는 있습니다. 그러면 (3)에 의해 점이 반대쪽으로 훑었다고 보는 관찰자도 있습니다. 점의 자취는 어느 관찰자의 세계선도 아닙니다.
:::

:::check[$x$가 먼저라고 하는 관찰자가 한 사람 있으면 $y - x$는 미래 벡터인가?]
아닙니다. $y - x$가 공간꼴일 수 있습니다. 미래 벡터라고 말하려면 (4)처럼 모든 관찰자에게 물어야 합니다. 다만 $y - x$가 인과 벡터라는 것을 이미 알면 한 사람에게 물어도 충분합니다.
:::
