---
title: 일어날 수 없는 과정
title_en: Particle Processes Forbidden by Conservation
aliases: [금지된 과정, 광자의 방출과 흡수, 광자의 붕괴, forbidden processes, emission of a photon, absorption of a photon]
kind: theorem
field: relativity
msc: ["83A05", "70F99"]
level: undergrad
summary: 4-운동량의 합이 앞뒤로 같다는 조건만으로 몇 가지 과정이 막힌다. 질량이 있는 입자는 광자 하나로 바뀔 수 없고, 광자는 질량이 있는 입자를 낳으며 붕괴할 수 없다. 혼자 있는 입자가 질량을 그대로 둔 채 광자를 내거나 삼킬 수도 없다. 질량이 줄면 광자를 낼 수 있고 그 에너지가 정해진다.
requires: [minkowski-form, reversed-cauchy-schwarz-inequality, subspaces-of-minkowski-space, inertial-observer, four-momentum, invariant-mass]
proof: full
sources:
  - ref: zakamska-special-relativity
    loc: "Problem 7.1, p.68–69; Problem 7.2, 식 (7.5), p.70; Problem 7.3 (c), p.71–72"
    checked: original
    note: "출처는 두 과정을 문제로 두고 여러 방법으로 푼다. 이 항목의 (1)의 뒤 문장은 Problem 7.1 의 첫째 방법, (3)에서 질량이 같은 경우는 Problem 7.2 의 첫째 방법과 같은 계산이다. 출처는 광자의 에너지와 운동량을 성분으로 적어 곱이 0이 아님을 보이고, 이 항목은 역 코시–슈바르츠 부등식을 쓴다. Problem 7.3 (c)는 두 광자가 전자와 양전자로 바뀌는 데 필요한 에너지를 구한다. 반례 '광자가 둘이면 질량이 있는 입자를 낳을 수 있다'와 같은 대상이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 민코프스키 형식 $\eta$와 $q$는 [[minkowski-form|민코프스키 공간]], $u^{\perp}$은 [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]], 4-속도는 [[inertial-observer|관성 관찰자와 4-속도]]의 것이다. 4-운동량, 질량, 광자, 충돌과 붕괴, 에너지 $E_u$는 [[four-momentum|4-운동량, 에너지와 질량]]의 것이다.

1. (하나가 하나로) 4-운동량 $P$ 하나가 $Q$ 하나로 바뀌는 충돌에서는 $P = Q$이다. 특히 질량이 양수인 입자 하나가 광자 하나로 바뀌는 충돌은 없다.
2. (광자의 붕괴) 광자의 4-운동량 $k$가 $Q_1, \dots, Q_N$으로 바뀌면 $Q_1, \dots, Q_N$은 모두 광자의 4-운동량이고 $k$의 양수배이다. 특히 광자 하나가 질량이 양수인 입자를 하나라도 포함한 것으로 바뀌는 충돌은 없다.
3. (광자 하나를 내거나 삼키기) $P$의 질량이 $m > 0$이고 $Q$의 질량이 $m'$이며 $k$가 광자의 4-운동량이라 하자.
   - (i) $P = Q + k$이면 $m' < m$이다.
   - (ii) $P + k = Q$이면 $m' > m$이다.

   따라서 $m' = m$이면 두 등식은 모두 성립하지 않는다.
4. (질량이 줄면서 광자를 내기) $m > m' \ge 0$이고 $P = mu$가 질량이 $m$인 입자의 4-운동량이라 하자. 여기서 $u$는 4-속도이다.
   $$
   \nu = \frac{m^2 - m'^2}{2m}
   $$
   으로 둔다. $Q$의 질량이 $m'$이고 $k$가 광자의 4-운동량이며 $P = Q + k$이면 $E_u(k) = \nu$이다. 거꾸로 $w \in u^{\perp}$이고 $q(w) = 1$이면 $k = \nu(u + w)$는 광자의 4-운동량이고 $Q = P - k$는 질량이 $m'$인 입자의 4-운동량이다.
:::

:::english
Let $n$ be a natural number. The Minkowski form $\eta$ on $\mathbb{R}^{1+n}$, $q$, $u^{\perp}$ and four-velocities are as in the earlier items. Four-momenta, masses, photons, collisions and decays, and the energy $E_u$ are as in "Four-Momentum, Energy and Mass".

1. (One into one) In a collision turning a single four-momentum $P$ into a single $Q$ we have $P = Q$. In particular, there is no collision turning one particle of positive mass into one photon.
2. (Decay of a photon) If the four-momentum $k$ of a photon turns into $Q_1, \dots, Q_N$, then $Q_1, \dots, Q_N$ are all four-momenta of photons and positive multiples of $k$. In particular, there is no collision turning one photon into particles at least one of which has positive mass.
3. (Emitting or absorbing one photon) Let $P$ have mass $m > 0$, let $Q$ have mass $m'$, and let $k$ be the four-momentum of a photon.
   - (i) If $P = Q + k$, then $m' < m$.
   - (ii) If $P + k = Q$, then $m' > m$.

   Hence if $m' = m$, neither equation holds.
4. (Emitting a photon while losing mass) Let $m > m' \ge 0$ and let $P = mu$ be the four-momentum of a particle of mass $m$, where $u$ is a four-velocity. Put
   $$
   \nu = \frac{m^2 - m'^2}{2m}.
   $$
   If $Q$ has mass $m'$, $k$ is the four-momentum of a photon and $P = Q + k$, then $E_u(k) = \nu$. Conversely, if $w \in u^{\perp}$ and $q(w) = 1$, then $k = \nu(u + w)$ is the four-momentum of a photon and $Q = P - k$ is the four-momentum of a particle of mass $m'$.
:::

## 직관

장부를 맞추는 일로 생각해 봅시다. 앞의 화살표의 합과 뒤의 화살표의 합이 같아야 하므로, 두 쪽의 불변질량도 같아야 합니다. 질량이 있는 입자 하나의 불변질량은 양수이고 광자 하나의 불변질량은 $0$입니다. 이 둘은 맞출 수 없습니다.

멈추어 있는 입자가 광자를 하나 낸다고 합시다. 광자는 에너지를 가지고 나가고, 남은 입자는 반동으로 움직이므로 에너지가 그 질량보다 큽니다. 남은 입자의 질량이 처음과 같다면 뒤의 에너지의 합이 앞보다 큽니다. 그래서 광자를 내려면 질량이 줄어야 합니다. 삼키는 경우는 거꾸로 질량이 늘어야 합니다.

이 정리가 말하는 것은 입자 하나가 홀로 있을 때의 일입니다. 곁에 다른 입자가 있어 운동량을 나누어 받으면 사정이 다릅니다. 또 (4)는 등식을 맞추는 벡터가 있다는 말이고, 실제로 그런 일이 일어난다고 말하지는 않습니다. 보존은 과정이 일어나는 데 필요한 조건으로 쓰입니다.

## 증명

:::idea
등식의 양변의 $q$를 견준다. 미래 시간꼴 벡터와 미래 빛꼴 벡터의 $\eta$의 값은 $0$이 아니라 음수라는 것이 핵심이다.
:::

:::hint
$P = Q + k$이면 $Q = P - k$이고 $q(Q) = q(P) - 2\eta(P, k)$입니다. $P$는 시간꼴입니다. $\eta(P, k)$의 부호를 생각해 보세요.
:::

:::proof
"역CS의 (1)"은 [[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]]의 (1)이다.

**(1)의 증명.** 충돌의 정의가 $P = Q$이다. 질량은 4-운동량으로 정해지므로 앞뒤의 질량이 같다.

**(2)의 증명.** $Q_1, \dots, Q_N$의 합이 $k$이므로 이 열의 불변질량은 $0$이다. [[invariant-mass|불변질량과 질량중심계]]의 (2)에 의해 $Q_1, \dots, Q_N$은 모두 빛꼴이고 $Q_1$의 양수배이다. 그 합 $k$도 $Q_1$의 양수배이므로 모든 $Q_j$는 $k$의 양수배이다.

**(3)의 증명.** $P$는 미래 시간꼴 벡터이고 $k$는 미래 벡터이므로 역CS의 (1)의 (ii)에 의해 $\eta(P, k) < 0$이다. [[minkowski-form|민코프스키 공간]]의 (3)을 쓴다. (i)에서는 $Q = P - k$이므로
$$
\begin{aligned}
-m'^2 &= q(P) - 2\eta(P, k) + q(k) \\
&= -m^2 - 2\eta(P, k) > -m^2
\end{aligned}
$$
이고 $m'^2 < m^2$이다. (ii)에서는 $Q = P + k$이므로
$$
-m'^2 = -m^2 + 2\eta(P, k) < -m^2
$$
이고 $m'^2 > m^2$이다. $m, m' \ge 0$이므로 결론이 나온다.

**(4)의 증명.** $P = Q + k$이면 (3)의 계산에서 $m'^2 = m^2 + 2\eta(P, k)$이고 $\eta(P, k) = m\,\eta(u, k) = -mE_u(k)$이다. 따라서 $E_u(k) = \nu$이다.

거꾸로 $\nu > 0$이므로 [[inertial-observer|관성 관찰자와 4-속도]]의 (5)에 의해 $k = \nu(u + w)$는 미래 빛꼴 벡터이다. $Q = P - k$라 하면 $\eta(P, k) = -m\nu$이므로 $q(Q) = -m^2 + 2m\nu = -m'^2 \le 0$이다. 또
$$
-\eta(Q, u) = m - \nu = \frac{m^2 + m'^2}{2m} > 0
$$
이다. 따라서 $Q$는 영벡터가 아닌 인과 벡터이고, 역CS의 (1)의 (ii)에 의해 미래 벡터이다. 그 질량은 $m'$이다.
:::

## 예시와 반례

:::example[질량이 5에서 3으로 줄 때]
$n = 1$, $u = e_0$이고 $m = 5$, $m' = 3$이라 합시다(예시로 잡은 수입니다). $\nu = \frac{25 - 9}{10} = \frac{8}{5}$입니다. $k = (\frac{8}{5}, \frac{8}{5})$이면 $Q = (\frac{17}{5}, -\frac{8}{5})$이고 $q(Q) = \frac{64 - 289}{25} = -9$로 질량이 $3$입니다.

광자의 에너지는 줄어든 질량 $2$보다 작습니다. 나머지 $\frac{2}{5}$는 반동으로 움직이는 입자의 운동에너지입니다.
:::

:::example[입자 하나가 광자 둘로]
(4)에서 $m' = 0$으로 두면 $Q$도 광자입니다. $m = 2$이고 $P = (2, 0)$이면 $(1, 1)$과 $(1, -1)$로 바뀝니다. 광자 하나로는 맞추지 못하던 운동량을 둘이 서로 지웁니다.
:::

:::counterexample[광자가 둘이면 질량이 있는 입자를 낳을 수 있다]
(2)는 광자 하나의 이야기입니다. 마주 오는 두 광자 $(1, 1)$과 $(1, -1)$의 합은 $(2, 0)$입니다. 이것은 $(1, \frac{3}{5}) + (1, -\frac{3}{5})$과 같고, 두 벡터는 질량이 $\frac{4}{5}$인 입자의 4-운동량입니다. 나란하지 않은 두 광자의 불변질량은 양수이므로 앞의 까닭으로 막히지 않습니다.
:::

:::counterexample[질량이 0이면 질량을 지키며 광자를 낼 수 있다]
(3)의 가정 $m > 0$을 빼면 결론이 깨집니다. $P = (3, 3)$, $Q = (2, 2)$, $k = (1, 1)$은 모두 질량이 $0$이고 $P = Q + k$입니다. (2)가 말하는 대로 셋은 같은 방향입니다.
:::

## 확인 질문

:::check[질량이 2인 입자가 멈추어 있다가 에너지가 3인 광자를 삼켜 입자 하나가 되면 그 질량은 얼마인가?]
$n = 1$로 쓰면 $(2, 0) + (3, 3) = (5, 3)$이므로 질량은 $\sqrt{25 - 9} = 4$입니다. (3)의 (ii)대로 늘었습니다.
:::

:::check[질량이 m 인 입자가 광자를 하나 내고 질량이 m′ 이 될 때, 입자가 처음에 움직이고 있었다면 (4)의 식은 틀리는가?]
틀리지 않습니다. $\nu$는 처음 입자와 함께 움직이는 관찰자 $u$가 재는 에너지입니다. 다른 관찰자가 재는 광자의 에너지는 이 값과 다를 수 있고, 도플러 효과의 식으로 구합니다.
:::
