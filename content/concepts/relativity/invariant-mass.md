---
title: 불변질량과 질량중심계
title_en: Invariant Mass and the Center-of-Mass Frame
aliases: [불변질량, 질량중심 관찰자, 질량중심 에너지, 운동량 중심계, 맨들스탐 변수 s, invariant mass, center-of-mass frame, center-of-momentum frame, center-of-mass energy]
kind: theorem
field: relativity
msc: ["83A05", "70F99"]
level: undergrad
summary: 입자 여럿의 4-운동량의 합의 민코프스키 길이를 불변질량이라 한다. 불변질량은 질량의 합보다 작지 않고, 모두 나란히 움직일 때만 같다. 불변질량이 양수이면 전체 운동량이 0이 되는 관찰자가 하나뿐이고, 그 관찰자가 재는 전체 에너지가 가장 작다.
requires: [minkowski-form, causal-vectors, reversed-triangle-inequality, reversed-cauchy-schwarz-inequality, inertial-observer, four-momentum, orthochronous-lorentz-group]
proof: full
sources:
  - ref: firk-relativistic-collisions
    loc: "4절, 식 (33)–(35), p.9; 5절, 식 (36)–(42), p.9–10; 식 (43), p.11; 5.1절, p.11"
    checked: original
    note: "출처는 두 입자의 경우에 합의 4-운동량의 제곱을 맨들스탐 변수 s 라 하고, 실험실과 질량중심계에서 각각 계산한다. 이 항목의 (5)의 첫 식과 (ii)가 출처의 (39)와 (42)에 해당한다. 이 항목은 입자가 여럿인 경우를 다루고, 질량의 합과 견주는 부등식을 역삼각부등식에서 얻는다. 4절의 (34)는 합쳐진 입자의 정지 에너지를 로런츠 인자로 적은 식으로, 이 항목의 (5)의 (i)에 해당한다."
  - ref: zakamska-special-relativity
    loc: "Problem 6.9, 식 (6.21)–(6.25), p.59–60; Problem 6.10, 식 (6.26), p.60–62; Problem 6.11, 식 (6.28), p.65–66; Problem 7.3, p.70–72"
    checked: original
    note: "출처는 둘이 합쳐져 생기는 입자의 질량을 같은 식으로 구한다. Problem 6.11 은 질량을 무시할 만큼 빠른 두 입자가 마주 올 때의 어림이고, 이 항목의 (5)는 질량이 0일 때의 등식이다. Problem 7.3 은 수직으로 만나는 두 광자의 전체 에너지를 운동량의 합이 0인 기준틀에서 구한다. (5)의 (iii)에서 두 진행 방향이 수직인 경우이다. Problem 6.10 은 표적이 멈춘 경우, 마주 오는 경우, 수직으로 오는 경우의 질량을 차례로 구한다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 민코프스키 형식 $\eta$와 $q$는 [[minkowski-form|민코프스키 공간]], 민코프스키 길이 $|x|_\eta$는 [[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]], 4-속도는 [[inertial-observer|관성 관찰자와 4-속도]]의 것이다. 4-운동량, 질량, 광자, 충돌, 관찰자 $u$가 재는 에너지 $E_u$와 운동량 $R_u$는 [[four-momentum|4-운동량, 에너지와 질량]]의 것이다.

$N \ge 1$이 정수이고 $P_1, \dots, P_N$이 질량이 $m_1, \dots, m_N$인 입자들의 4-운동량이라 하자. $P = P_1 + \cdots + P_N$은 미래 벡터이다([[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]]의 (5)).
$$
M = |P|_\eta = \sqrt{-q(P)}
$$
를 이 입자들의 **불변질량**(invariant mass)이라 한다. 곧 $P$는 질량이 $M$인 입자의 4-운동량이기도 하다. $E_u(P)$와 $R_u(P)$는 관찰자 $u$가 재는 에너지의 합과 운동량의 합이다.

1. (질량의 합과의 비교)
   $$
   M \ge m_1 + \cdots + m_N
   $$
   이다. 등호가 성립하는 것은 정확히 $P_1, \dots, P_N$이 모두 $P_1$의 양수배일 때이다.
2. (불변질량이 $0$인 경우) $M = 0$인 것은 정확히 $P_1, \dots, P_N$이 모두 광자의 4-운동량이고 $P_1$의 양수배일 때이다.
3. (질량중심 관찰자) $M > 0$이면 $U = P/M$은 4-속도이다. 4-속도 $u$에 대하여 $R_u(P) = 0$인 것은 정확히 $u = U$일 때이다. 또 모든 4-속도 $u$에서
   $$
   E_u(P) \ge E_U(P) = M
   $$
   이고, 등호가 성립하는 것은 정확히 $u = U$일 때이다. 관찰자 $U$를 이 입자들의 **질량중심 관찰자**(center-of-mass observer)라 하고, 이 관찰자로 재는 것을 질량중심계에서 잰다고 한다. $M = 0$이면 $R_u(P) = 0$인 4-속도 $u$가 없다.
4. (보존과 불변) $P_1, \dots, P_N$이 $Q_1, \dots, Q_{N'}$으로 바뀌는 충돌에서 두 열의 불변질량은 같다. $\Lambda \in \operatorname{O}^{+}(1, n)$([[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]])이면 $\Lambda P_1, \dots, \Lambda P_N$의 불변질량은 $M$이다.
5. (두 입자) $N = 2$라 하자. $u$가 4-속도이고 $E_i = E_u(P_i)$, $R_i = R_u(P_i)$이면
   $$
   \begin{aligned}
   M^2 &= m_1^2 + m_2^2 \\
   &\quad + 2\bigl(E_1E_2 - \eta(R_1, R_2)\bigr)
   \end{aligned}
   $$
   이다.
   - (i) $m_1, m_2 > 0$이고 $P_1 = m_1u_1$, $P_2 = m_2u_2$, $\gamma = -\eta(u_1, u_2)$이면
     $$
     \begin{aligned}
     M^2 &= (m_1 + m_2)^2 \\
     &\quad + 2m_1m_2(\gamma - 1)
     \end{aligned}
     $$
     이다.
   - (ii) $m_2 > 0$이고 $P_2 = m_2u$이면 $M^2 = m_1^2 + m_2^2 + 2m_2E_1$이다.
   - (iii) $m_1 = m_2 = 0$이고 $u$가 재는 두 광자의 진행 방향이 $w_1$, $w_2$이면 $M^2 = 2E_1E_2(1 - \eta(w_1, w_2))$이다. 특히 $w_2 = -w_1$이면 $M = 2\sqrt{E_1E_2}$이다.
:::

:::english
Let $n$ be a natural number. The Minkowski form $\eta$ on $\mathbb{R}^{1+n}$, $q$, the Minkowski length $|x|_\eta$ and four-velocities are as in the earlier items. Four-momenta, masses, photons, collisions, and the energy $E_u$ and the momentum $R_u$ measured by an observer $u$ are as in "Four-Momentum, Energy and Mass".

Let $N \ge 1$ be an integer and let $P_1, \dots, P_N$ be the four-momenta of particles of masses $m_1, \dots, m_N$. The sum $P = P_1 + \cdots + P_N$ is a future vector.
$$
M = |P|_\eta = \sqrt{-q(P)}
$$
is called the **invariant mass** of these particles. Thus $P$ is also the four-momentum of a particle of mass $M$. Here $E_u(P)$ and $R_u(P)$ are the sum of the energies and the sum of the momenta measured by the observer $u$.

1. (Comparison with the sum of the masses)
   $$
   M \ge m_1 + \cdots + m_N.
   $$
   Equality holds exactly when $P_1, \dots, P_N$ are all positive multiples of $P_1$.
2. (Invariant mass $0$) We have $M = 0$ exactly when $P_1, \dots, P_N$ are all four-momenta of photons and positive multiples of $P_1$.
3. (The center-of-mass observer) If $M > 0$, then $U = P/M$ is a four-velocity. For a four-velocity $u$ we have $R_u(P) = 0$ exactly when $u = U$. Moreover, for every four-velocity $u$,
   $$
   E_u(P) \ge E_U(P) = M,
   $$
   and equality holds exactly when $u = U$. The observer $U$ is called the **center-of-mass observer** of these particles, and a description using this observer is called the center-of-mass frame. If $M = 0$, there is no four-velocity $u$ with $R_u(P) = 0$.
4. (Conservation and invariance) In a collision turning $P_1, \dots, P_N$ into $Q_1, \dots, Q_{N'}$ the two lists have the same invariant mass. If $\Lambda \in \operatorname{O}^{+}(1, n)$, then the invariant mass of $\Lambda P_1, \dots, \Lambda P_N$ is $M$.
5. (Two particles) Let $N = 2$. If $u$ is a four-velocity and $E_i = E_u(P_i)$, $R_i = R_u(P_i)$, then
   $$
   \begin{aligned}
   M^2 &= m_1^2 + m_2^2 \\
   &\quad + 2\bigl(E_1E_2 - \eta(R_1, R_2)\bigr).
   \end{aligned}
   $$
   - (i) If $m_1, m_2 > 0$, $P_1 = m_1u_1$, $P_2 = m_2u_2$ and $\gamma = -\eta(u_1, u_2)$, then
     $$
     \begin{aligned}
     M^2 &= (m_1 + m_2)^2 \\
     &\quad + 2m_1m_2(\gamma - 1).
     \end{aligned}
     $$
   - (ii) If $m_2 > 0$ and $P_2 = m_2u$, then $M^2 = m_1^2 + m_2^2 + 2m_2E_1$.
   - (iii) If $m_1 = m_2 = 0$ and $w_1$, $w_2$ are the directions of propagation of the two photons measured by $u$, then $M^2 = 2E_1E_2(1 - \eta(w_1, w_2))$. In particular, if $w_2 = -w_1$, then $M = 2\sqrt{E_1E_2}$.
:::

## 직관

입자 여럿을 상자 하나에 넣고 겉에서만 본다고 합시다. 겉에서 보이는 것은 4-운동량의 합이고, 상자를 입자 하나로 여기면 그 질량이 불변질량입니다. 상자의 질량은 안에 든 것들의 질량의 합보다 클 수 있습니다. 안에서 서로 다르게 움직이는 만큼의 에너지가 상자의 질량으로 잡히기 때문입니다.

그 까닭은 [[reversed-triangle-inequality|역삼각부등식]]입니다. 화살표를 꺾어서 이으면 곧게 이은 것보다 짧으므로, 각 화살표의 길이의 합은 전체 화살표의 길이를 넘지 못합니다. 모두 나란하면 꺾인 데가 없어 등호가 됩니다.

질량중심 관찰자는 전체를 멈춘 것으로 보는 사람입니다. 전체 운동량이 $0$이므로 이 사람이 재는 에너지에는 전체가 움직이는 몫이 없고, 그래서 가장 작습니다. 충돌의 계산은 이 관찰자에게서 간단해질 때가 많습니다. 예외는 모두가 나란히 나아가는 광자일 때입니다. 전체가 빛의 빠르기로 움직이므로 멈춘 것으로 볼 관찰자가 없습니다.

## 증명

:::idea
합 $P$는 그 자체로 질량이 $M$인 입자의 4-운동량이다. 그러므로 입자 하나에 대해 보인 것을 $P$에 쓰면 된다. 질량의 합과의 비교는 역삼각부등식이다.
:::

:::hint
$|P_i|_\eta = m_i$입니다. 여러 벡터의 역삼각부등식이 무엇을 말하는지 적어 보세요.
:::

:::hint
$M > 0$일 때 $E_u(P) \ge M$과 그 등호는 질량이 $M$인 입자의 에너지의 범위입니다.
:::

:::proof
"운동량의 ($k$)"는 [[four-momentum|4-운동량, 에너지와 질량]]의 번호이다. $\eta$는 쌍선형이므로 $E_u(P) = E_u(P_1) + \cdots + E_u(P_N)$이고 $R_u(P) = R_u(P_1) + \cdots + R_u(P_N)$이다.

**(1)의 증명.** $|P_i|_\eta = m_i$이므로 [[reversed-triangle-inequality|역삼각부등식]]의 (2)이다.

**(2)의 증명.** $M = 0$인 것은 정확히 미래 벡터 $P$가 빛꼴일 때이다. 시간꼴·빛꼴·공간꼴 벡터의 (5)에 의해 이것은 정확히 $P_1$이 빛꼴이고 모든 $P_i$가 $P_1$의 양수배일 때이다. 이때 모든 $P_i$가 빛꼴이다.

**(3)의 증명.** $P$는 질량이 $M$인 입자의 4-운동량이다. $M > 0$이면 운동량의 (2)에 의해 $U = P/M$은 4-속도이다. 운동량의 (4)에 의해 $E_u(P) \ge M$이고 등호는 정확히 $P = Mu$, 곧 $u = U$일 때 성립한다. 운동량의 (1)에 의해 $E_u(P)^2 = q(R_u(P)) + M^2$이므로 $R_u(P) = 0$이면 $E_u(P) = M$이고 $u = U$이다. 거꾸로 $u = U$이면 $R_U(P) = P - MU = 0$이다.

$M = 0$이면 운동량의 (3)에 의해 $q(R_u(P)) = E_u(P)^2 > 0$이므로 $R_u(P) \ne 0$이다.

**(4)의 증명.** 충돌의 정의에 의해 두 열의 합이 같으므로 합의 길이도 같다. $\Lambda P_1 + \cdots + \Lambda P_N = \Lambda P$이고 $q(\Lambda P) = q(P)$이다.

**(5)의 증명.** 민코프스키 공간의 (3)에 의해 $-M^2 = q(P_1) + 2\eta(P_1, P_2) + q(P_2)$이므로
$$
M^2 = m_1^2 + m_2^2 - 2\eta(P_1, P_2)
$$
이다. $P_i = E_iu + R_i$이고 $R_i \in u^{\perp}$이므로 $\eta(P_1, P_2) = -E_1E_2 + \eta(R_1, R_2)$이다.

(i)에서는 $-2\eta(P_1, P_2) = 2m_1m_2\gamma$이다. (ii)에서는 $-2\eta(P_1, m_2u) = 2m_2E_1$이다. (iii)에서는 운동량의 (3)에 의해 $R_i = E_iw_i$이다. $w_2 = -w_1$이면 $\eta(w_1, w_2) = -q(w_1) = -1$이므로 $M^2 = 4E_1E_2$이다.
:::

## 예시와 반례

:::example[마주 오는 두 입자]
$n = 1$에서 $P_1 = (5, 3)$, $P_2 = (5, -3)$이라 합시다. 질량은 저마다 $4$인데 $P = (10, 0)$이므로 불변질량은 $10$입니다. 질량의 합 $8$보다 $2$ 큰 것은 두 운동에너지 $1 + 1$과 같습니다. 표준 관찰자가 질량중심 관찰자이기 때문입니다.

(5)의 (i)로도 셈할 수 있습니다. $\gamma = \frac{25}{16} + \frac{9}{16} = \frac{17}{8}$이고 $64 + 32 \cdot \frac{9}{8} = 100$입니다.
:::

:::example[에너지가 다른 두 광자]
$n = 1$에서 $P_1 = (1, 1)$과 $P_2 = (4, -4)$는 마주 오는 두 광자입니다. 합은 $(5, -3)$이고 불변질량은 $4 = 2\sqrt{1 \cdot 4}$입니다. 질량중심 관찰자의 4-속도는 $U = (\frac{5}{4}, -\frac{3}{4})$이고, 이 관찰자가 재는 두 광자의 에너지는 $\frac{5}{4} + \frac{3}{4} = 2$와 $5 - 3 = 2$로 같습니다. 합은 불변질량 $4$입니다.
:::

:::counterexample[질량은 더해지지 않는다]
바로 앞 예의 두 광자는 질량이 모두 $0$이지만 둘을 합친 것의 불변질량은 $4$입니다. 입자 하나하나의 질량을 더해서는 전체의 불변질량을 알 수 없습니다. 어떻게 움직이는지도 알아야 합니다.
:::

:::counterexample[나란한 두 광자에는 질량중심 관찰자가 없다]
$P_1 = (1, 1)$, $P_2 = (2, 2)$이면 $P = (3, 3)$은 빛꼴이고 불변질량은 $0$입니다. 어느 관찰자가 재어도 전체 운동량은 $0$이 아닙니다. 전체 에너지는 관찰자에 따라 얼마든지 작아지므로 가장 작은 값도 없습니다.
:::

## 확인 질문

:::check[질량이 1인 입자가 멈추어 있고 질량이 1이고 에너지가 7/2인 입자가 다가온다. 불변질량은 얼마인가?]
(5)의 (ii)에 의해 $M^2 = 1 + 1 + 2 \cdot \frac{7}{2} = 9$이므로 $M = 3$입니다. 전체 에너지는 $\frac{9}{2}$인데 불변질량은 그보다 작습니다.
:::

:::check[입자가 하나뿐일 때 (1)과 (3)은 무엇을 말하는가?]
불변질량은 그 입자의 질량이고 (1)은 등호입니다. (3)은 질량이 양수이면 입자와 함께 움직이는 관찰자만이 운동량을 $0$으로 잰다는 말입니다.
:::
