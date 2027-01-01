---
title: 시간 지연과 길이 수축
title_en: Time Dilation and Length Contraction
aliases: [시간 지연, 시간 팽창, 길이 수축, 로런츠 수축, 고유 길이, time dilation, length contraction, Lorentz contraction, proper length]
kind: theorem
field: relativity
msc: ["83A05", "15A63"]
level: undergrad
summary: 움직이는 시계의 두 눈금 사이를 다른 관찰자는 로런츠 인자 γ배 길게 잰다. 막대의 양 끝 세계선에서 동시인 두 점의 거리를 길이라 하면, 움직이는 막대의 길이는 움직이는 방향과 나란할 때 1/γ배로 가장 짧고 수직이면 그대로이다.
requires: [minkowski-form, subspaces-of-minkowski-space, inertial-observer, reversed-cauchy-schwarz-inequality, lorentz-boost, inverse-cosine, inner-product-space, cauchy-schwarz-inequality]
proof: full
sources:
  - ref: zakamska-special-relativity
    loc: "3.2절, 식 (3.6)–(3.7), p.25; p.26; 3.3절, 식 (3.11), p.27–29"
    checked: original
    note: "출처는 기차와 철길로 설명하고 운동 방향과 나란한 길이와 수직인 길이를 다룬다. 두 쪽이 서로 상대의 시계를 같은 비율로 잰다는 것은 p.28–29 에 있다. 이 항목의 (3)과 (4)처럼 막대의 방향이 비스듬한 경우의 식은 내적으로 직접 계산한 것이다. 예시 '헛간에 들어가는 긴 막대'는 p.26 에서 줄어든 길이만큼 떨어진 두 표지 사이에 기차가 들어가는 순간을 두 쪽에서 견주는 것과 같은 발상이다."
  - ref: jovanovic-affine-geometry-relativity
    loc: "6절, p.14; Problem 18, p.15"
    checked: original
    note: "출처의 p.14 는 세계선 위의 두 점 사이의 고유 시간이 좌표의 시간 차보다 짧다는 식이다. Problem 18 은 평행한 두 시간꼴 직선에서 동시인 두 점의 거리를 견주는 문제이고, 길이를 이렇게 정하는 방법이 이 항목과 같다. 출처는 공간이 1차원인 경우이고 풀이는 독자에게 맡긴다."
  - ref: oblak-lorentz-celestial-sphere
    loc: "1.4.1절 Boosts, p.11–12"
    checked: original
    note: "출처는 움직이는 시계의 두 똑딱임 사이의 시간을 부스트의 행렬로 옮겨 로런츠 인자만큼 길어진다는 것을 얻는다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 $\eta$와 $q$, 표준기저의 $e_0$은 [[minkowski-form|민코프스키 공간]]의 것이며, $u^{\perp}$은 [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]]의 것이다. 4-속도, 관찰자, 세계선, 시간 차, 공간 거리, 동시는 [[inertial-observer|관성 관찰자와 4-속도]]의 것이고, 4-속도가 $u$인 관찰자를 관찰자 $u$라고도 쓴다. $u$, $u'$은 4-속도이고
$$
\gamma = -\eta(u, u')
$$
이라 하자. [[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]]의 (5)에 의해 $\gamma \ge 1$이고, $\gamma = 1$인 것은 정확히 $u = u'$일 때이다. $u = e_0$이고 $u' = \gamma(1, \mathbf{v})$이면 이 $\gamma$는 $\mathbf{v}$의 [[lorentz-boost|로런츠 인자]]이다.

**막대의 길이.** $p$가 시공간의 점이고 $d \in u^{\perp}$, $d \ne 0$이라 하자. 평행한 두 직선
$$
\{p + \tau u : \tau \in \mathbb{R}\}, \quad \{p + d + \tau u : \tau \in \mathbb{R}\}
$$
을 양 끝의 세계선으로 갖는 막대를 생각하고, $\ell = \sqrt{q(d)} > 0$을 그 **고유 길이**(proper length)라 한다. $z$가 첫째 세계선의 점이면 관찰자 $u'$에게 $z$와 동시인 둘째 세계선의 점이 꼭 하나 있고, 두 점의 $u'$이 재는 공간 거리는 $z$에 따르지 않는다(아래 (3)). 이 공간 거리 $\ell'$을 관찰자 $u'$이 재는 막대의 **길이**라 한다.

1. (시간 지연) $\tau_1 \le \tau_2$이면 관찰자 $u'$이 재는 $p + \tau_1 u$에서 $p + \tau_2 u$까지의 시간 차는 $\gamma(\tau_2 - \tau_1)$이다. $\tau_1 < \tau_2$이고 $u \ne u'$이면 이것은 $\tau_2 - \tau_1$보다 크다.
2. (서로 같은 비율) $p'$이 시공간의 점이면, 관찰자 $u$가 재는 $p' + \tau_1 u'$에서 $p' + \tau_2 u'$까지의 시간 차도 $\gamma(\tau_2 - \tau_1)$이다.
3. (움직이는 막대의 길이) $z$가 첫째 세계선의 점이면 $u'$에게 $z$와 동시인 둘째 세계선의 점은
   $$
   z + d + \frac{\eta(d, u')}{\gamma}\,u
   $$
   하나뿐이고
   $$
   \ell'^2 = \ell^2 - \frac{\eta(d, u')^2}{\gamma^2}
   $$
   이다. 특히 $u' = u$이면 $\ell' = \ell$이다.
4. (길이 수축) $b = u' - \gamma u$로 두면 $b \in u^{\perp}$이고 $q(b) = \gamma^2 - 1$이며
   $$
   \frac{\ell}{\gamma} \le \ell' \le \ell
   $$
   이다. 왼쪽 등호가 성립하는 것은 정확히 $b$가 $d$의 실수배일 때이고, 오른쪽 등호가 성립하는 것은 정확히 $\eta(d, b) = 0$일 때이다.
5. (좌표로 쓴 식) $u = e_0$, $d = (0, \mathbf{d})$, $u' = \gamma(1, \mathbf{v})$이면
   $$
   \ell'^2 = \lVert \mathbf{d} \rVert^2 - \langle \mathbf{d}, \mathbf{v} \rangle^2
   $$
   이다. $\mathbf{v} \ne \mathbf{0}$이고 $\alpha$가 $\mathbf{d}$와 $\mathbf{v}$ 사이의 각, 곧 $\alpha = \arccos\dfrac{\langle \mathbf{d}, \mathbf{v} \rangle}{\lVert \mathbf{d} \rVert\,\lVert \mathbf{v} \rVert}$이면([[inverse-cosine|아크코사인]])
   $$
   \ell' = \ell\sqrt{1 - \lVert \mathbf{v} \rVert^2(\cos \alpha)^2}
   $$
   이다.
:::

:::english
Let $n$ be a natural number, and let $\eta$, $q$, $e_0$ and $u^{\perp}$ be those of Minkowski space $\mathbb{R}^{1+n}$. Four-velocities, observers, world lines, time differences, spatial distances and simultaneity are as in the definition of inertial observers, and an observer with four-velocity $u$ is also called the observer $u$. Let $u$, $u'$ be four-velocities and
$$
\gamma = -\eta(u, u') .
$$
By the reversed Cauchy–Schwarz inequality $\gamma \ge 1$, with equality if and only if $u = u'$. If $u = e_0$ and $u' = \gamma(1, \mathbf{v})$, then $\gamma$ is the Lorentz factor of $\mathbf{v}$.

**Length of a rod.** Let $p$ be a point of spacetime and $d \in u^{\perp}$, $d \ne 0$. Consider a rod whose ends have the parallel world lines
$$
\{p + \tau u : \tau \in \mathbb{R}\}, \quad \{p + d + \tau u : \tau \in \mathbb{R}\} .
$$
The number $\ell = \sqrt{q(d)} > 0$ is its **proper length**. For every point $z$ of the first world line there is exactly one point of the second world line that is simultaneous with $z$ for the observer $u'$, and the spatial distance of the two points measured by $u'$ does not depend on $z$ (see (3) below). This distance $\ell'$ is the **length** of the rod measured by $u'$.

1. (Time dilation) If $\tau_1 \le \tau_2$, the time difference from $p + \tau_1 u$ to $p + \tau_2 u$ measured by $u'$ is $\gamma(\tau_2 - \tau_1)$. If $\tau_1 < \tau_2$ and $u \ne u'$, this is greater than $\tau_2 - \tau_1$.
2. (The same ratio in both directions) If $p'$ is a point of spacetime, the time difference from $p' + \tau_1 u'$ to $p' + \tau_2 u'$ measured by $u$ is also $\gamma(\tau_2 - \tau_1)$.
3. (Length of a moving rod) If $z$ is a point of the first world line, the only point of the second world line simultaneous with $z$ for $u'$ is
   $$
   z + d + \frac{\eta(d, u')}{\gamma}\,u ,
   $$
   and
   $$
   \ell'^2 = \ell^2 - \frac{\eta(d, u')^2}{\gamma^2} .
   $$
   In particular $\ell' = \ell$ if $u' = u$.
4. (Length contraction) Put $b = u' - \gamma u$. Then $b \in u^{\perp}$, $q(b) = \gamma^2 - 1$ and
   $$
   \frac{\ell}{\gamma} \le \ell' \le \ell .
   $$
   Equality holds on the left if and only if $b$ is a real multiple of $d$, and on the right if and only if $\eta(d, b) = 0$.
5. (Formula in coordinates) If $u = e_0$, $d = (0, \mathbf{d})$ and $u' = \gamma(1, \mathbf{v})$, then
   $$
   \ell'^2 = \lVert \mathbf{d} \rVert^2 - \langle \mathbf{d}, \mathbf{v} \rangle^2 .
   $$
   If moreover $\mathbf{v} \ne \mathbf{0}$ and $\alpha = \arccos\dfrac{\langle \mathbf{d}, \mathbf{v} \rangle}{\lVert \mathbf{d} \rVert\,\lVert \mathbf{v} \rVert}$ is the angle between $\mathbf{d}$ and $\mathbf{v}$, then
   $$
   \ell' = \ell\sqrt{1 - \lVert \mathbf{v} \rVert^2(\cos \alpha)^2} .
   $$
:::

## 직관

시간 지연은 그림으로 보면 벡터 하나를 비스듬한 자로 재는 일입니다. 시계의 두 눈금을 잇는 벡터는 $u$의 배수이고, 다른 관찰자는 이 벡터에서 자기 시간 축 쪽의 성분을 읽습니다. 유클리드 평면이라면 비스듬히 잰 성분은 원래 길이보다 짧습니다. 민코프스키 공간에서는 코시–슈바르츠 부등식이 뒤집혀 있으므로 더 길게 나옵니다.

두 사람이 서로 상대의 시계가 느리다고 하는 것은 모순이 아닙니다. 두 사람이 견주는 눈금의 쌍이 다르기 때문입니다. $u'$은 $u$의 시계의 두 눈금을 보면서, 그 두 점과 동시인 자기 시계의 눈금을 읽습니다. $u$는 거꾸로 합니다. 동시가 서로 다르므로 두 비교는 같은 것을 재고 있지 않습니다.

길이를 재려면 먼저 무엇을 잴지 정해야 합니다. 움직이는 막대의 앞 끝과 뒤 끝을 서로 다른 때에 표시하면 그 사이의 거리는 막대의 길이가 아닙니다. 그래서 양 끝을 동시에 표시합니다. 그런데 동시가 관찰자마다 다르니 길이도 관찰자마다 다를 수 있습니다. 막대의 자취는 시공간의 띠 하나이고, 관찰자마다 이 띠를 다른 기울기로 자릅니다. 막대가 길이 방향으로 움직이면, 띠를 비스듬히 자른 조각이 유클리드 기하에서와 달리 더 짧습니다.

## 증명

:::idea
시간 지연은 정의에 $\tau u$를 넣은 것이다. 길이는 둘째 세계선에서 $u'$에게 동시인 점을 일차방정식으로 찾고 $q$의 값을 계산한다. 수축의 범위는 $u^{\perp}$ 위의 코시–슈바르츠 부등식이 정한다.
:::

:::hint
$d + \sigma u$가 $u'$과 직교하는 실수 $\sigma$를 찾아봅니다.
:::

:::hint
$q(d + \sigma u) = \ell^2 - \sigma^2$입니다. $d$와 $u$가 직교하기 때문입니다.
:::

:::hint
$\eta(d, u) = 0$이므로 $\eta(d, u') = \eta(d, b)$입니다. $d$와 $b$는 둘 다 $u^{\perp}$에 있고, 그 위에서 $\eta$는 내적입니다.
:::

:::proof
"관찰자의 (1)"은 [[inertial-observer|관성 관찰자와 4-속도]]의 (1)이다.

**(1)과 (2)의 증명.** 관찰자의 (1)의 (iii)에 의해 시간 차는 $-\eta((\tau_2 - \tau_1)u, u') = \gamma(\tau_2 - \tau_1)$이다. $u \ne u'$이면 $\gamma > 1$이다. $\eta$가 대칭이므로 $u$와 $u'$을 바꾸어도 같은 $\gamma$가 나온다.

**(3)의 증명.** $z = p + \tau u$라 하자. 둘째 세계선의 점은 실수 $\sigma$마다 하나씩 있는 $z + d + \sigma u$이다. 이것이 $u'$에게 $z$와 동시인 것은 정확히
$$
\eta(d + \sigma u, u') = \eta(d, u') - \gamma\sigma = 0
$$
일 때이고, $\gamma > 0$이므로 $\sigma = \eta(d, u')/\gamma$ 하나뿐이다. 시간 차가 $0$이므로 관찰자의 (1)의 (iii)에 의해 공간 거리의 제곱은 $q(d + \sigma u)$이고, $\eta(d, u) = 0$이므로 이것은 $q(d) + \sigma^2 q(u) = \ell^2 - \sigma^2$이다. 이 값에는 $z$가 들어 있지 않다. $u' = u$이면 $\sigma = 0$이다.

**(4)의 증명.** $\eta(b, u) = -\gamma + \gamma = 0$이고
$$
\begin{aligned}
q(b) &= q(u') - 2\gamma\eta(u', u) + \gamma^2 q(u) \\
&= -1 + 2\gamma^2 - \gamma^2 = \gamma^2 - 1
\end{aligned}
$$
이다. $\eta(d, u) = 0$이므로 $\eta(d, u') = \eta(d, b)$이다. 관찰자의 (1)의 (ii)에 의해 $u^{\perp}$ 위에서 $\eta$는 [[inner-product-space|내적]]이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해
$$
0 \le \eta(d, b)^2 \le \ell^2(\gamma^2 - 1)
$$
이므로 (3)의 식에서
$$
\begin{aligned}
\ell^2 \ge \ell'^2 &\ge \ell^2 - \frac{\ell^2(\gamma^2 - 1)}{\gamma^2} \\
&= \frac{\ell^2}{\gamma^2}
\end{aligned}
$$
이다. $\ell$, $\ell'$은 $0$ 이상이므로 부등식이 나온다. 오른쪽 등호는 $\eta(d, b) = 0$과 같고, 왼쪽 등호는 코시–슈바르츠 부등식의 등호와 같다. $d \ne 0$이므로 이것은 정확히 $b$가 $d$의 실수배일 때이다.

**(5)의 증명.** $\eta(d, u') = \gamma\langle \mathbf{d}, \mathbf{v} \rangle$이므로 첫 식은 (3)이다. $\langle \mathbf{d}, \mathbf{v} \rangle = \lVert \mathbf{d} \rVert\,\lVert \mathbf{v} \rVert \cos \alpha$를 넣으면 둘째 식이 나온다.
:::

## 예시와 반례

:::example[헛간에 들어가는 긴 막대]
고유 길이가 $10$인 막대가 길이 방향으로 속도 $\frac{3}{5}$로 헛간을 지나고, 헛간의 고유 길이는 $8$이라 합시다(예로 고른 수입니다). $\gamma = \frac{5}{4}$이므로 헛간과 함께 있는 관찰자가 재는 막대의 길이는 $8$이고, 한순간 막대 전체가 헛간에 꼭 들어갑니다. 막대와 함께 움직이는 관찰자가 재는 헛간의 길이는 $8 \cdot \frac{4}{5} = \frac{32}{5}$이므로 막대가 들어갈 수 없습니다.

두 말은 함께 참입니다. $n = 1$이고 헛간의 관찰자를 표준 관찰자로 두어, 막대의 뒤 끝이 뒷문 $(0, 0)$을 지나는 순간 앞 끝이 앞문 $(0, 8)$을 지난다고 합시다. 막대의 관찰자의 4-속도는 $(\frac{5}{4}, \frac{3}{4})$이고, 이 관찰자에게 $(0, 0)$에서 $(0, 8)$까지의 시간 차는 $-\frac{3}{4} \cdot 8 = -6$입니다. 앞 끝이 앞문을 빠져나간 뒤 시간이 $6$만큼 지나서야 뒤 끝이 뒷문을 지납니다. 막대 전체가 헛간 안에 있는 순간은 이 관찰자에게 없습니다.
:::

:::example[비스듬한 막대는 기울기도 달라진다]
$n = 2$이고 $u = e_0$, $\mathbf{d} = (4, 3)$, $\mathbf{v} = (\frac{3}{5}, 0)$이라 합시다. 고유 길이는 $5$이고 $\ell'^2 = 25 - \frac{144}{25} = \frac{481}{25}$이므로 $\ell'$은 약 $4.39$입니다. 막대를 움직이는 방향과 수직인 방향으로 나누면 $4$는 $4 \cdot \frac{4}{5} = \frac{16}{5}$로 줄고 $3$은 그대로입니다. $(\frac{16}{5})^2 + 9 = \frac{481}{25}$로 맞습니다.
:::

:::counterexample[동시가 아닌 두 점으로 재면 길이가 아니다]
위의 헛간 예에서 막대의 관찰자가 $(0, 0)$과 $(0, 8)$을 자기 자로 재면 공간 거리는 $10$입니다. $q$의 값이 $64 = -36 + 100$이기 때문입니다. 이것을 헛간의 길이라고 하면 헛간이 늘어난 것처럼 보입니다. 두 점은 이 관찰자에게 동시가 아니므로 헛간의 길이를 잰 것이 아닙니다.
:::

:::counterexample[움직이는 쪽의 시계가 언제나 덜 간다고 말할 수는 없다]
(2)에 의해 두 관찰자는 서로 상대의 시계를 $\gamma$배 길게 잽니다. "움직이는 쪽"은 누구를 기준으로 삼느냐에 따라 바뀌므로 둘 가운데 정말로 느린 시계가 있는 것이 아닙니다. 두 시계가 헤어졌다가 다시 만나 직접 견주려면 적어도 하나는 방향을 바꾸어야 하고, 그것은 곧은 세계선 둘의 이야기가 아닙니다.
:::

## 확인 질문

:::check[막대가 길이와 수직인 방향으로 움직이면 왜 짧아지지 않는가?]
$\eta(d, b) = 0$이므로 $\eta(d, u') = 0$입니다. 양 끝의 $u$에게 동시인 두 점 $z$와 $z + d$가 $u'$에게도 동시이므로 두 관찰자가 같은 두 점 사이를 잽니다.
:::

:::check[$n = 1$이면 (4)의 부등식은 어떻게 되는가?]
$u^{\perp}$이 1차원이므로 $b$는 늘 $d$의 실수배이고 $\ell' = \ell/\gamma$입니다. 중간의 길이는 나오지 않습니다.
:::
