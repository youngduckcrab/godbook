---
title: 문턱 에너지
title_en: Threshold Energy
aliases: [문턱값 에너지, 생성 문턱, 입자 생성의 문턱 에너지, threshold energy, production threshold, reaction threshold]
kind: theorem
field: relativity
msc: ["83A05", "70F99"]
level: undergrad
summary: 멈춘 표적에 입자를 부딪쳐 질량의 합이 정해진 입자들을 만들려면 들어오는 입자의 에너지가 문턱 에너지 이상이어야 한다. 입자가 둘 이상 생기고 에너지가 문턱보다 크면 그런 충돌이 있다. 꼭 문턱에서는 생기는 입자의 질량이 모두 양수일 때만 있고, 그때 생긴 입자들은 나란히 움직인다.
requires: [minkowski-form, inertial-observer, subspaces-of-minkowski-space, four-momentum, invariant-mass, two-body-decay]
proof: full
sources:
  - ref: zakamska-special-relativity
    loc: "Problem 7.3 (c), p.71–72; 7.4절, p.77–78; Problem 7.8, p.78; Problem 7.9, 식 (7.24), p.78"
    checked: original
    note: "출처의 (7.24)는 생기는 입자가 둘일 때의 문턱 에너지이고 c 를 남겨 둔 것 말고는 이 항목의 식과 같다. 출처는 문턱에서 생긴 입자들이 질량중심계에서 멈추어 있다는 것을 Problem 7.8 에서 에너지의 최솟값으로 설명하고, 표적과 함께 움직이는 기준틀에서 멈춘다고 보는 것이 흔한 잘못이라고 적는다. 이 항목은 문턱보다 큰 에너지에서 그런 충돌이 있다는 것과, 질량이 0인 입자가 생길 때 문턱에 이르지 못한다는 것을 나누어 진술하고 증명한다. Problem 7.3 (c)는 두 광자에서 전자와 양전자가 생기는 문턱을 같은 생각으로 구하며, 멈춘 표적이 없는 경우라 이 항목의 식에는 들지 않는다."
  - ref: firk-relativistic-collisions
    loc: "4절, 식 (32)–(34), p.8–9; 5.1절, p.11–12"
    checked: original
    note: "출처의 (32)는 멈춘 표적과의 충돌에서 전체의 정지 에너지를 들어오는 입자의 에너지로 나타낸 식이다. 이 항목의 (1)의 첫 식과 같다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 민코프스키 형식 $\eta$와 $q$는 [[minkowski-form|민코프스키 공간]], 4-속도는 [[inertial-observer|관성 관찰자와 4-속도]]의 것이다. 4-운동량, 질량, 충돌, 에너지 $E_u$는 [[four-momentum|4-운동량, 에너지와 질량]]의 것이다.

$u$가 4-속도이고 $m_2 > 0$이라 하자. $P_2 = m_2u$는 관찰자 $u$에게 멈추어 있는 표적의 4-운동량이다. $P_1$은 질량이 $m_1 \ge 0$인 입자의 4-운동량이고 $E_1 = E_u(P_1)$이다. $N \ge 1$이 정수이고 $m_1', \dots, m_N' \ge 0$이라 하고 $\mu = m_1' + \cdots + m_N'$이라 하자.
$$
E_{\mathrm{th}} = \frac{\mu^2 - m_1^2 - m_2^2}{2m_2}
$$
을 **문턱 에너지**(threshold energy)라 한다. 아래에서 "생성"은 $P_1, P_2$가 질량이 차례로 $m_1', \dots, m_N'$인 4-운동량 $Q_1, \dots, Q_N$으로 바뀌는 충돌을 뜻한다.

1. (필요한 에너지) $P_1, P_2$의 불변질량 $M$은 $M^2 = m_1^2 + m_2^2 + 2m_2E_1$을 만족하고 $M > 0$이다. 또
   $$
   M^2 - \mu^2 = 2m_2(E_1 - E_{\mathrm{th}})
   $$
   이다. 생성이 있으면 $E_1 \ge E_{\mathrm{th}}$이다.
2. (충분한 에너지) $N \ge 2$라 하자. 생성이 있는 것은 정확히 다음 둘 가운데 하나가 성립할 때이다.
   - (i) $E_1 > E_{\mathrm{th}}$이다.
   - (ii) $E_1 = E_{\mathrm{th}}$이고 $m_1', \dots, m_N'$이 모두 양수이다.
3. (문턱에서의 모양) $E_1 = E_{\mathrm{th}}$이고 생성이 있으면 $\mu > 0$이고 모든 $j$에서
   $$
   Q_j = \frac{m_j'}{\mu}(P_1 + P_2)
   $$
   이다.
4. (하나로 합쳐지기) $N = 1$이면 생성이 있는 것은 정확히 $E_1 = E_{\mathrm{th}}$일 때이다.
5. (운동에너지로 본 문턱)
   - (i) $\mu > m_1 + m_2$이면
     $$
     \begin{aligned}
     E_{\mathrm{th}} - m_1 &= (\mu - m_1 - m_2) \\
     &\quad \cdot \frac{\mu + m_1 + m_2}{2m_2}
     \end{aligned}
     $$
     이고, 이것은 $\mu - m_1 - m_2$보다 크다.
   - (ii) $\mu \le m_1 + m_2$이면 $E_{\mathrm{th}} \le m_1$이고, 질량이 $m_1$인 입자의 모든 4-운동량 $P_1$에서 $E_1 \ge E_{\mathrm{th}}$이다.
6. (가장 작은 에너지) 실수 $E$에 대하여 질량이 $m_1$이고 $u$가 재는 에너지가 $E$인 4-운동량이 있는 것은 정확히 $E \ge m_1$이고 $E > 0$일 때이다. 따라서 $\mu > m_1 + m_2$이고 $N \ge 2$이며 $m_1', \dots, m_N'$이 모두 양수이면, 생성이 있는 $P_1$의 에너지 $E_1$ 가운데 가장 작은 것은 $E_{\mathrm{th}}$이다.
:::

:::english
Let $n$ be a natural number. The Minkowski form $\eta$ on $\mathbb{R}^{1+n}$, $q$ and four-velocities are as in the earlier items. Four-momenta, masses, collisions and the energy $E_u$ are as in "Four-Momentum, Energy and Mass".

Let $u$ be a four-velocity and $m_2 > 0$. Then $P_2 = m_2u$ is the four-momentum of a target at rest for the observer $u$. Let $P_1$ be the four-momentum of a particle of mass $m_1 \ge 0$, and let $E_1 = E_u(P_1)$. Let $N \ge 1$ be an integer, $m_1', \dots, m_N' \ge 0$, and $\mu = m_1' + \cdots + m_N'$. We call
$$
E_{\mathrm{th}} = \frac{\mu^2 - m_1^2 - m_2^2}{2m_2}
$$
the **threshold energy**. Below, "production" means a collision turning $P_1, P_2$ into four-momenta $Q_1, \dots, Q_N$ of masses $m_1', \dots, m_N'$ in this order.

1. (Energy that is necessary) The invariant mass $M$ of $P_1, P_2$ satisfies $M^2 = m_1^2 + m_2^2 + 2m_2E_1$ and $M > 0$. Moreover
   $$
   M^2 - \mu^2 = 2m_2(E_1 - E_{\mathrm{th}}).
   $$
   If production exists, then $E_1 \ge E_{\mathrm{th}}$.
2. (Energy that is sufficient) Let $N \ge 2$. Production exists exactly when one of the following two holds.
   - (i) $E_1 > E_{\mathrm{th}}$.
   - (ii) $E_1 = E_{\mathrm{th}}$ and $m_1', \dots, m_N'$ are all positive.
3. (The shape at the threshold) If $E_1 = E_{\mathrm{th}}$ and production exists, then $\mu > 0$ and for every $j$
   $$
   Q_j = \frac{m_j'}{\mu}(P_1 + P_2).
   $$
4. (Merging into one) If $N = 1$, production exists exactly when $E_1 = E_{\mathrm{th}}$.
5. (The threshold as a kinetic energy)
   - (i) If $\mu > m_1 + m_2$, then
     $$
     \begin{aligned}
     E_{\mathrm{th}} - m_1 &= (\mu - m_1 - m_2) \\
     &\quad \cdot \frac{\mu + m_1 + m_2}{2m_2},
     \end{aligned}
     $$
     and this is greater than $\mu - m_1 - m_2$.
   - (ii) If $\mu \le m_1 + m_2$, then $E_{\mathrm{th}} \le m_1$, and $E_1 \ge E_{\mathrm{th}}$ for every four-momentum $P_1$ of a particle of mass $m_1$.
6. (The least energy) For a real number $E$, a four-momentum of mass $m_1$ whose energy measured by $u$ is $E$ exists exactly when $E \ge m_1$ and $E > 0$. Hence if $\mu > m_1 + m_2$, $N \ge 2$ and $m_1', \dots, m_N'$ are all positive, then the least energy $E_1$ of a $P_1$ for which production exists is $E_{\mathrm{th}}$.
:::

## 직관

무거운 입자를 새로 만들려면 에너지를 넣어야 합니다. 질량이 늘어난 만큼만 운동에너지를 주면 될 것 같지만 그것으로는 모자랍니다. 들어오는 입자에는 운동량이 있고, 충돌 뒤에도 그 운동량이 남아 있어야 하기 때문입니다. 생긴 입자들이 모두 멈출 수는 없으므로 운동에너지의 일부는 새 질량이 되지 못하고 전체가 나아가는 데 쓰입니다.

새 입자를 만드는 데 쓸 수 있는 것은 전체 에너지가 아니라 불변질량입니다. 그래서 문턱은 불변질량이 생길 입자들의 질량의 합과 같아지는 에너지입니다. 꼭 문턱에서는 질량중심 관찰자에게 남는 에너지가 없어 생긴 입자들이 모두 멈추어 있습니다. 표적과 함께 있는 관찰자가 보면 모두 한 덩어리처럼 나란히 나아갑니다.

생길 입자 가운데 광자가 있으면 이 모양이 되지 않습니다. 광자는 어느 관찰자에게도 멈추어 있지 않습니다. 이때 문턱은 넘어야 하는 값이지 이를 수 있는 값이 아닙니다.

## 증명

:::idea
생성이 있다는 것은 $P_1 + P_2$를 질량이 정해진 4-운동량들로 나눌 수 있다는 말이다. 이것은 질량이 $M$인 입자의 붕괴의 조건과 같고, $M$과 $\mu$의 비교는 $E_1$과 $E_{\mathrm{th}}$의 비교와 같다.
:::

:::hint
$M^2$을 $E_1$로 나타내고 $\mu^2$을 $E_{\mathrm{th}}$로 나타내어 빼 보세요.
:::

:::hint
$P_1 + P_2$는 질량이 $M$인 입자의 4-운동량입니다. 이것이 여러 입자로 나뉠 조건은 이미 알고 있습니다.
:::

:::proof
"불변질량의 ($k$)"는 [[invariant-mass|불변질량과 질량중심계]], "붕괴의 ($k$)"는 [[two-body-decay|두 입자로의 붕괴]], "운동량의 ($k$)"는 [[four-momentum|4-운동량, 에너지와 질량]]의 번호이다.

**(1)의 증명.** 첫 식은 불변질량의 (5)의 (ii)이다. $E_1 > 0$이므로 $M^2 \ge m_2^2 > 0$이다. $E_{\mathrm{th}}$의 정의에서 $\mu^2 = m_1^2 + m_2^2 + 2m_2E_{\mathrm{th}}$이므로 빼면 둘째 식이다. 생성이 있으면 불변질량의 (4)와 (1)에 의해 $M \ge \mu$이고, $\mu \ge 0$, $m_2 > 0$이므로 $E_1 \ge E_{\mathrm{th}}$이다.

아래에서 $M$, $\mu$가 모두 $0$ 이상이므로 (1)의 둘째 식에 의해 $E_1 > E_{\mathrm{th}}$, $E_1 = E_{\mathrm{th}}$인 것은 차례로 정확히 $M > \mu$, $M = \mu$일 때이다. $U = (P_1 + P_2)/M$은 불변질량의 (3)에 의해 4-속도이고 $P_1 + P_2 = MU$이다. 생성은 $MU = Q_1 + \cdots + Q_N$이고 각 $Q_j$의 질량이 $m_j'$인 것이다.

**(2)의 증명.** $N \ge 2$이므로 붕괴의 (5)를 $MU$에 쓴다. 생성이 있는 것은 정확히 $M > \mu$이거나, $M = \mu$이고 모든 $m_j'$이 양수일 때이다.

**(3)과 (4)의 증명.** $E_1 = E_{\mathrm{th}}$이면 $\mu = M > 0$이다. $N \ge 2$이고 생성이 있으면 붕괴의 (5)의 (ii)에 의해 $Q_j = m_j'U$이고, $U = (P_1 + P_2)/\mu$이므로 (3)이다. $N = 1$이면 생성은 $Q_1 = MU$이고 $Q_1$의 질량이 $m_1' = \mu$라는 것이다. $MU$의 질량은 $M$이므로 생성이 있는 것은 정확히 $M = \mu$, 곧 $E_1 = E_{\mathrm{th}}$일 때이고, 이때 $Q_1 = P_1 + P_2$는 (3)의 식과 같다.

**(5)의 증명.** 정의에서
$$
\begin{aligned}
&E_{\mathrm{th}} - m_1 = \frac{\mu^2 - (m_1 + m_2)^2}{2m_2} \\
&= \frac{(\mu - m_1 - m_2)(\mu + m_1 + m_2)}{2m_2}
\end{aligned}
$$
이다. $\mu > m_1 + m_2$이면 $\mu + m_1 + m_2 > 2(m_1 + m_2) \ge 2m_2$이므로 둘째 인수를 $2m_2$로 나눈 것은 $1$보다 크고, 첫째 인수는 양수이다. $\mu \le m_1 + m_2$이면 $\mu + m_1 + m_2 > 0$이므로 $E_{\mathrm{th}} \le m_1$이고, 운동량의 (4)에 의해 $E_1 \ge m_1$이다.

**(6)의 증명.** 그런 4-운동량이 있으면 운동량의 (1)과 (4)에 의해 $E > 0$이고 $E \ge m_1$이다. 거꾸로 $E \ge m_1$, $E > 0$이라 하자. [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]]의 (4)에 의해 $u^{\perp}$은 차원이 $n \ge 1$인 공간꼴 부분공간이므로 $q(w) = 1$인 $w \in u^{\perp}$이 있다. $R' = \sqrt{E^2 - m_1^2}\,w$라 하면 $q(R') + m_1^2 = E^2$이다. $m_1 = 0$이면 $R' \ne 0$이므로 운동량의 (1)의 거꾸로에 의해 $Eu + R'$은 질량이 $m_1$인 4-운동량이고 에너지는 $E$이다.

$\mu > m_1 + m_2$이면 (5)에 의해 $E_{\mathrm{th}} > m_1 \ge 0$이므로 에너지가 $E_{\mathrm{th}}$인 $P_1$이 있고, (2)에 의해 그때 생성이 있다. (1)에 의해 더 작은 에너지에서는 없다.
:::

## 예시와 반례

:::example[질량이 1인 입자 둘로 넷을 만들기]
모든 질량을 $1$로 잡고, 멈춘 표적에 입자를 부딪쳐 입자 넷을 만든다고 합시다. $\mu = 4$이므로 문턱 에너지는 $\frac{16 - 2}{2} = 7$이고 운동에너지로는 $6$입니다. 늘어난 질량은 $2$뿐이므로 세 배가 필요합니다.

두 입자를 같은 빠르기로 마주 오게 하면 한 입자의 에너지가 $2$, 운동에너지가 $1$이면 됩니다. 표준 관찰자가 질량중심 관찰자이므로 운동에너지가 모두 새 질량이 됩니다.
:::

:::example[광자를 멈춘 입자에 부딪치기]
질량이 $1$인 표적에 광자를 부딪쳐 질량이 $1$인 입자 셋을 만들려면 $\mu = 3$이므로 광자의 에너지가 $\frac{9 - 1}{2} = 4$ 이상이어야 합니다. 꼭 $4$일 때 $n = 1$로 쓰면 $(4, 4) + (1, 0) = (5, 4)$이고, 생긴 세 입자의 4-운동량은 모두 $(\frac{5}{3}, \frac{4}{3})$입니다. 수는 예시로 잡은 것입니다.
:::

:::counterexample[광자가 생기면 문턱에 이르지 못한다]
$m_1 = m_2 = 1$이고 생길 입자의 질량이 $3$과 $0$이라 합시다. 문턱 에너지는 $\frac{9 - 2}{2} = \frac{7}{2}$입니다. $E_1 = \frac{7}{2}$이면 불변질량이 $3$이어서, 질량이 $3$인 입자를 만들고 나면 광자에 줄 에너지가 남지 않습니다. $E_1$이 $\frac{7}{2}$보다 크기만 하면 생성이 있으므로 가장 작은 에너지는 없습니다.
:::

:::counterexample[하나로 합쳐지려면 에너지가 꼭 맞아야 한다]
$N = 1$이면 에너지가 크다고 되는 것이 아닙니다. 질량이 $1$인 입자 둘이 질량이 $3$인 입자 하나가 되려면 $E_1$이 꼭 $\frac{7}{2}$이어야 합니다. 에너지가 $4$이면 불변질량은 $\sqrt{10}$이고, 남는 것을 실어 나를 다른 입자가 없습니다.
:::

## 확인 질문

:::check[질량이 3인 입자가 질량이 3인 멈춘 표적에 부딪쳐 질량이 1인 입자 둘이 되려면 에너지가 얼마나 필요한가?]
$\mu = 2$가 $m_1 + m_2 = 6$보다 작으므로 (5)의 (ii)에 의해 문턱이 걸림돌이 되지 않습니다. 식으로는 $E_{\mathrm{th}} = \frac{4 - 18}{6} < 0$입니다. 질량이 $3$인 입자의 에너지는 늘 $3$ 이상이므로 어떤 $P_1$에서도 4-운동량의 합을 맞출 수 있습니다.
:::

:::check[표적의 질량이 0이면 왜 이 정리를 쓸 수 없는가?]
광자에는 그것을 멈춘 것으로 보는 관찰자가 없으므로 $P_2 = m_2u$로 쓸 수 없고, 식의 분모도 $0$이 됩니다. 이때에는 두 입자의 진행 방향까지 넣어 불변질량을 구한 다음 $\mu$와 견주어야 합니다.
:::
