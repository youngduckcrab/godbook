---
title: 질량이 같은 두 입자의 탄성 충돌
title_en: Elastic Collision of Two Particles of Equal Mass
aliases: [탄성 충돌, 탄성 산란, 같은 질량의 산란, elastic collision, elastic scattering of equal masses]
kind: theorem
field: relativity
msc: ["83A05", "70F05"]
level: undergrad
summary: 멈추어 있는 입자에 질량이 같은 입자가 부딪쳐 질량이 그대로인 두 입자가 나갈 때, 두 입자가 들어온 방향과 이루는 각의 탄젠트의 곱은 로런츠 인자만으로 정해진다. 그래서 둘 다 움직이면 그 사이의 각은 늘 직각보다 작다. 뉴턴 역학에서는 꼭 직각이다.
requires: [minkowski-form, reversed-cauchy-schwarz-inequality, subspaces-of-minkowski-space, inertial-observer, relative-velocity, four-momentum, inner-product-space, cauchy-schwarz-inequality, inverse-cosine, trigonometric-addition-formulas]
proof: full
sources:
  - ref: firk-relativistic-collisions
    loc: "3절, 식 (15)–(22), p.4–6"
    checked: original
    note: "출처는 둘이 둘로 바뀌는 충돌에서 4-운동량의 차를 제곱해, 둘째 입자가 멈춘 기준틀에서 에너지와 각의 일반식을 얻는다. 이 항목은 네 질량이 모두 같은 경우에 두 운동에너지로 운동량의 내적과 각을 나타내고, 두 탄젠트의 곱의 식을 계산한다."
  - ref: zakamska-special-relativity
    loc: "6.1절, p.47; Problem 6.6, p.56"
    checked: original
    note: "출처는 같은 입자 둘이 마주 와서 직각으로 튀는 탄성 충돌을 한 입자가 멈춘 기준틀로 옮겨 속도를 구하고, 상대론의 에너지와 운동량이 보존되는지 확인하는 것을 문제로 둔다. 예시 '에너지를 똑같이 나누는 경우'와 같은 대상이고, 출처는 각을 구하지 않는다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 민코프스키 형식 $\eta$와 $q$는 [[minkowski-form|민코프스키 공간]], $u^{\perp}$은 [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]], 4-속도는 [[inertial-observer|관성 관찰자와 4-속도]]의 것이다. 4-운동량, 질량, 충돌, 운동량 $R_u$, 운동에너지 $T_u$는 [[four-momentum|4-운동량, 에너지와 질량]]의 것이다. 충돌 앞뒤로 입자의 수와 질량이 차례로 같으면 **탄성 충돌**(elastic collision)이라 한다.

$m > 0$이고 $u_1$, $u$가 서로 다른 4-속도이며 $\gamma = -\eta(u_1, u) > 1$이라 하자. $P_1 = mu_1$이 멈추어 있는 $P_2 = mu$에 부딪친다.
$$
w = \frac{1}{\sqrt{\gamma^2 - 1}}(u_1 - \gamma u)
$$
는 $u^{\perp}$의 원소이고 $q(w) = 1$이며, $u$가 재는 들어오는 방향이다. $P_1, P_2$가 질량이 모두 $m$인 $Q_1, Q_2$로 바뀌는 충돌에서 $R_j = R_u(Q_j)$, $T_j = T_u(Q_j)$라 하자($j = 1, 2$).

1. (운동에너지) $T_1, T_2 \ge 0$이고 $T_1 + T_2 = m(\gamma - 1)$이다. $T_2 = 0$인 것은 정확히 $Q_1 = P_1$, $Q_2 = P_2$일 때이고, $T_1 = 0$인 것은 정확히 $Q_1 = P_2$, $Q_2 = P_1$일 때이다.
2. (운동량) $R_1 + R_2 = m\sqrt{\gamma^2 - 1}\,w$이고 $j = 1, 2$에서
   $$
   \begin{aligned}
   q(R_j) &= T_j(T_j + 2m), \\
   \eta(R_j, w) &= \sqrt{\frac{\gamma + 1}{\gamma - 1}}\;T_j, \\
   \eta(R_1, R_2) &= T_1T_2
   \end{aligned}
   $$
   이다. $R_j$에서 $w$와 직교하는 부분 $B_j = R_j - \eta(R_j, w)w$는 $B_1 = -B_2$이고 $q(B_j) = 2T_1T_2/(\gamma - 1)$이다.
3. (각) $T_1 > 0$이고 $T_2 > 0$이라 하자. $R_1$, $R_2$는 영벡터가 아니다. $R_j$가 $w$와 이루는 각 $\theta_j = \arccos\bigl(\eta(R_j, w)/\sqrt{q(R_j)}\bigr)$([[inverse-cosine|아크코사인]])는 $0 < \theta_j < \pi/2$이고, $\tan \theta = \sin \theta/\cos \theta$로 쓰면
   $$
   \begin{aligned}
   \tan \theta_1 &= \sqrt{\frac{2T_2}{(\gamma + 1)T_1}}, \\
   \tan \theta_2 &= \sqrt{\frac{2T_1}{(\gamma + 1)T_2}}
   \end{aligned}
   $$
   이다. 따라서
   $$
   \tan \theta_1 \tan \theta_2 = \frac{2}{\gamma + 1} < 1
   $$
   이다. $R_1$과 $R_2$가 이루는 각은 $\theta_1 + \theta_2$이고 $\theta_1 + \theta_2 < \pi/2$이다.
4. (모두 일어난다) $n = 1$이면 $T_1T_2 = 0$이다. $n \ge 2$라 하자. $0 < T < m(\gamma - 1)$이고 $z \in u^{\perp}$이 $q(z) = 1$, $\eta(z, w) = 0$이면, $T_1 = T$이고 $B_1$이 $z$의 양수배인 이런 충돌이 정확히 하나 있다.
:::

:::english
Let $n$ be a natural number. The Minkowski form $\eta$ on $\mathbb{R}^{1+n}$, $q$, $u^{\perp}$ and four-velocities are as in the earlier items. Four-momenta, masses, collisions, the momentum $R_u$ and the kinetic energy $T_u$ are as in "Four-Momentum, Energy and Mass". A collision is called an **elastic collision** if the number of particles and their masses, in order, are the same before and after.

Let $m > 0$, let $u_1$, $u$ be distinct four-velocities and let $\gamma = -\eta(u_1, u) > 1$. The particle $P_1 = mu_1$ hits $P_2 = mu$, which is at rest. The vector
$$
w = \frac{1}{\sqrt{\gamma^2 - 1}}(u_1 - \gamma u)
$$
is an element of $u^{\perp}$ with $q(w) = 1$; it is the incoming direction measured by $u$. In a collision turning $P_1, P_2$ into $Q_1, Q_2$, all of mass $m$, let $R_j = R_u(Q_j)$ and $T_j = T_u(Q_j)$ for $j = 1, 2$.

1. (Kinetic energies) We have $T_1, T_2 \ge 0$ and $T_1 + T_2 = m(\gamma - 1)$. We have $T_2 = 0$ exactly when $Q_1 = P_1$, $Q_2 = P_2$, and $T_1 = 0$ exactly when $Q_1 = P_2$, $Q_2 = P_1$.
2. (Momenta) We have $R_1 + R_2 = m\sqrt{\gamma^2 - 1}\,w$, and for $j = 1, 2$
   $$
   \begin{aligned}
   q(R_j) &= T_j(T_j + 2m), \\
   \eta(R_j, w) &= \sqrt{\frac{\gamma + 1}{\gamma - 1}}\;T_j, \\
   \eta(R_1, R_2) &= T_1T_2.
   \end{aligned}
   $$
   The parts $B_j = R_j - \eta(R_j, w)w$ of $R_j$ orthogonal to $w$ satisfy $B_1 = -B_2$ and $q(B_j) = 2T_1T_2/(\gamma - 1)$.
3. (Angles) Let $T_1 > 0$ and $T_2 > 0$. Then $R_1$, $R_2$ are nonzero. The angle $\theta_j = \arccos\bigl(\eta(R_j, w)/\sqrt{q(R_j)}\bigr)$ between $R_j$ and $w$ satisfies $0 < \theta_j < \pi/2$, and writing $\tan \theta = \sin \theta/\cos \theta$ we have
   $$
   \begin{aligned}
   \tan \theta_1 &= \sqrt{\frac{2T_2}{(\gamma + 1)T_1}}, \\
   \tan \theta_2 &= \sqrt{\frac{2T_1}{(\gamma + 1)T_2}}.
   \end{aligned}
   $$
   Hence
   $$
   \tan \theta_1 \tan \theta_2 = \frac{2}{\gamma + 1} < 1.
   $$
   The angle between $R_1$ and $R_2$ is $\theta_1 + \theta_2$, and $\theta_1 + \theta_2 < \pi/2$.
4. (All of them occur) If $n = 1$, then $T_1T_2 = 0$. Let $n \ge 2$. If $0 < T < m(\gamma - 1)$ and $z \in u^{\perp}$ satisfies $q(z) = 1$, $\eta(z, w) = 0$, then there is exactly one such collision with $T_1 = T$ and $B_1$ a positive multiple of $z$.
:::

## 직관

당구공 하나가 멈추어 있는 똑같은 공을 비스듬히 맞히면 두 공은 직각으로 갈라집니다. 뉴턴 역학에서 에너지의 보존은 속도의 제곱의 합에 대한 식이고, 운동량의 보존은 세 속도가 삼각형을 이룬다는 말이어서, 둘을 합치면 피타고라스의 정리가 됩니다.

빠른 입자에서는 에너지와 운동량의 관계가 달라 이 직각이 좁아집니다. (2)의 넷째 식이 얼마나 벗어나는지를 말합니다. 두 운동량의 내적은 $0$이 아니라 두 운동에너지의 곱입니다. 둘 다 양수이면 사이의 각은 직각보다 작습니다. 들어오는 입자가 빠를수록 $\frac{2}{\gamma + 1}$이 작아지고, 운동에너지를 똑같이 나누는 충돌끼리 견주면 두 갈래가 앞으로 쏠립니다. $\gamma$가 $1$에 가까우면 탄젠트의 곱이 $1$에 가까워져 직각에 가까워집니다.

운동에너지가 하나라도 $0$이면 갈라진 것이 아닙니다. 그냥 지나갔거나, 들어온 입자가 멈추고 표적이 그대로 이어 나간 경우입니다. 직선 위에서는 이 둘뿐입니다.

## 증명

:::idea
두 입자의 질량이 같아서 식이 간단해진다. 운동량의 크기를 운동에너지로 쓰고, 운동량의 합의 크기도 전체 운동에너지로 쓰면 내적이 $T_1T_2$로 나온다. 들어오는 방향의 성분은 $Q_2 = P_1 + P_2 - Q_1$의 $q$를 계산해서 얻는다.
:::

:::hint
$q(R_1 + R_2)$를 두 가지로 쓰세요. 한쪽은 $q(R_1) + 2\eta(R_1, R_2) + q(R_2)$이고, 다른 쪽은 들어온 입자의 운동량의 크기의 제곱입니다.
:::

:::hint
$q(P_1 + P_2 - Q_1) = -m^2$에서 $\eta(u_1, Q_1) + \eta(u, Q_1)$의 값이 나옵니다.
:::

:::proof
"관찰자의 (1)"은 [[inertial-observer|관성 관찰자와 4-속도]]의 (1), "운동량의 ($k$)"는 [[four-momentum|4-운동량, 에너지와 질량]]의 번호이다. [[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]]의 (5)에 의해 $u_1 \ne u$이면 $\gamma > 1$이다. $w$는 [[relative-velocity|상대속도]] $v_u(u_1) = \frac{1}{\gamma}u_1 - u$의 양수배이다. 실제로 $\eta(u_1 - \gamma u, u) = -\gamma + \gamma = 0$이고
$$
q(u_1 - \gamma u) = -1 + 2\gamma^2 - \gamma^2 = \gamma^2 - 1
$$
이므로 $w \in u^{\perp}$이고 $q(w) = 1$이다. $\sigma = \sqrt{\gamma^2 - 1} > 0$으로 쓰면 $u_1 = \gamma u + \sigma w$이다. $u$가 재는 $Q_j$의 에너지는 $m + T_j$이고 $Q_j = (m + T_j)u + R_j$이다.

**(1)의 증명.** 운동량의 (5)에 의해 $T_j \ge 0$이다. 에너지의 합은 앞에서 $m\gamma + m$, 뒤에서 $2m + T_1 + T_2$이므로 $T_1 + T_2 = m(\gamma - 1)$이다. 운동량의 (4)에 의해 $T_j = 0$인 것은 정확히 $Q_j = mu = P_2$일 때이고, 이때 나머지 하나는 $P_1$이다.

**(2)의 증명.** $R_u(P_2) = 0$이고 $R_u(P_1) = m\sigma w$이므로 첫 식이 나온다. 둘째 식은 운동량의 (5)이다. $K = T_1 + T_2 = m(\gamma - 1)$이라 하면 $q(R_1 + R_2) = m^2(\gamma^2 - 1) = K(K + 2m)$이므로
$$
\begin{aligned}
2\eta(R_1, R_2) &= K(K + 2m) \\
&\quad - T_1(T_1 + 2m) \\
&\quad - T_2(T_2 + 2m) \\
&= K^2 - T_1^2 - T_2^2 = 2T_1T_2
\end{aligned}
$$
이다.

$w$ 방향의 성분을 구하자. $q(P_1 + P_2) = -2m^2 - 2m^2\gamma = -2m^2(\gamma + 1)$이다. $Q_2 = P_1 + P_2 - Q_1$의 질량이 $m$이므로
$$
\begin{aligned}
-m^2 &= q(P_1 + P_2) \\
&\quad - 2\eta(P_1 + P_2, Q_1) - m^2
\end{aligned}
$$
이고, 따라서 $\eta(u_1, Q_1) + \eta(u, Q_1) = -m(\gamma + 1)$이다. 이 등식을 (가)라 하자. $\eta(u, Q_1) = -(m + T_1)$이고
$$
\eta(u_1, Q_1) = -\gamma(m + T_1) + \sigma\eta(R_1, w)
$$
이므로 (가)에서 $\sigma\eta(R_1, w) = (\gamma + 1)(m + T_1) - m(\gamma + 1) = (\gamma + 1)T_1$이다. $\sigma = \sqrt{\gamma - 1}\sqrt{\gamma + 1}$이므로 셋째 식이 $j = 1$에서 나온다. $Q_1$과 $Q_2$의 자리를 바꾸어도 같은 계산이 되므로 $j = 2$에서도 성립한다.

$R_1 + R_2$가 $w$의 실수배이므로 $B_1 + B_2 = 0$이다. $B_j$는 $w$와 직교하므로 $q(B_j) = q(R_j) - \eta(R_j, w)^2$이고
$$
\begin{aligned}
q(B_1) &= T_1(T_1 + 2m) - \frac{\gamma + 1}{\gamma - 1}T_1^2 \\
&= \frac{2T_1}{\gamma - 1}\bigl(m(\gamma - 1) - T_1\bigr) \\
&= \frac{2T_1T_2}{\gamma - 1}
\end{aligned}
$$
이다. $B_2 = -B_1$이므로 $q(B_2)$도 같다.

**(3)의 증명.** $q(R_j) = T_j(T_j + 2m) > 0$이므로 $R_j \ne 0$이다. 관찰자의 (1)의 (ii)에 의해 $u^{\perp}$ 위에서 $\eta$는 [[inner-product-space|내적]]이므로 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $\theta_j$가 정해진다. $r_j = \sqrt{q(R_j)}$, $a_j = \eta(R_j, w)$, $b = \sqrt{q(B_1)} = \sqrt{q(B_2)}$라 하면 $r_j^2 = a_j^2 + b^2$이고 (2)에 의해 $a_j > 0$, $b > 0$이다. 따라서 $0 < \cos \theta_j = a_j/r_j < 1$이고 아크코사인 항목의 (5)와 (1)에 의해 $0 < \theta_j < \pi/2$이다. 같은 항목의 (4)에 의해 $\sin \theta_j = b/r_j$이므로 $\tan \theta_j = b/a_j$이고
$$
\begin{aligned}
\tan^2 \theta_1 &= \frac{2T_1T_2}{\gamma - 1} \cdot \frac{\gamma - 1}{(\gamma + 1)T_1^2} \\
&= \frac{2T_2}{(\gamma + 1)T_1}
\end{aligned}
$$
이다. $\theta_2$도 같다. 둘을 곱하면 $\frac{2}{\gamma + 1}$이고 $\gamma > 1$이므로 $1$보다 작다.

$R_j = a_jw + B_j$이고 $B_2 = -B_1$이므로
$$
\frac{\eta(R_1, R_2)}{r_1r_2} = \frac{a_1a_2 - b^2}{r_1r_2}
$$
이고, 오른쪽은 $\cos \theta_1 \cos \theta_2 - \sin \theta_1 \sin \theta_2$, 곧 [[trigonometric-addition-formulas|덧셈정리]]의 (1)에 의해 $\cos(\theta_1 + \theta_2)$이다. $0 < \theta_1 + \theta_2 < \pi$이므로 $R_1$과 $R_2$가 이루는 각은 $\theta_1 + \theta_2$이다. (2)에 의해 이 코사인은 $T_1T_2/(r_1r_2) > 0$이므로 아크코사인 항목의 (5)에 의해 $\theta_1 + \theta_2 < \pi/2$이다.

**(4)의 증명.** $n = 1$이면 [[subspaces-of-minkowski-space|부분공간]] 항목의 (4)에 의해 $u^{\perp}$은 1차원이고 $w$가 생성하므로 $B_1 = 0$이다. (2)에 의해 $T_1T_2 = 0$이다.

$n \ge 2$라 하고 $T' = m(\gamma - 1) - T > 0$이라 하자. 이런 충돌이 있으면 (1)과 (2)에 의해 $T_2 = T'$이고
$$
R_1 = \sqrt{\frac{\gamma + 1}{\gamma - 1}}\,T\,w + \sqrt{\frac{2TT'}{\gamma - 1}}\,z
$$
이다. 그러면 $Q_1 = (m + T)u + R_1$과 $Q_2 = P_1 + P_2 - Q_1$이 정해지므로 많아야 하나이다.

거꾸로 이 식으로 $R_1$, $Q_1$, $Q_2$를 정하자. (2)의 마지막 계산을 거꾸로 읽으면 $q(R_1) = T(T + 2m)$이고, $q(R_1) + m^2 = (m + T)^2$이므로 운동량의 (1)의 거꾸로에 의해 $Q_1$은 질량이 $m$인 입자의 4-운동량이다. $\sigma\eta(R_1, w) = (\gamma + 1)T$이므로 (가)가 성립하고, 따라서 $q(Q_2) = -m^2$이다. 또 $-\eta(Q_2, u) = m\gamma + m - (m + T) = m + T' > 0$이므로 역 코시–슈바르츠 부등식의 (1)의 (ii)에 의해 $Q_2$는 미래 벡터이다. 그러므로 이것은 찾던 충돌이고 $T_1 = T$이며 $B_1$은 $z$의 양수배이다.
:::

## 예시와 반례

:::example[에너지를 똑같이 나누는 경우]
$m = 1$, $\gamma = 5$이고 $T_1 = T_2 = 2$라 합시다(예시로 잡은 수입니다). $\tan \theta_1 = \tan \theta_2 = \sqrt{\frac{2}{6}} = \frac{1}{\sqrt{3}}$이므로 두 각은 모두 $\pi/6$이고 사이의 각은 $\pi/3$입니다. 뉴턴 역학이라면 두 각이 모두 $\pi/4$입니다.

벡터로 확인해 봅시다. $q(R_j) = 2 \cdot 4 = 8$이고 $\eta(R_1, R_2) = 4$이므로 사이의 각의 코사인은 $\frac{4}{8} = \frac{1}{2}$입니다.
:::

:::example[에너지를 다르게 나누는 경우]
$m = 1$, $\gamma = 3$이고 $T_1 = \frac{1}{2}$, $T_2 = \frac{3}{2}$이면 $\tan^2 \theta_1 = \frac{3}{2}$이고 $\tan^2 \theta_2 = \frac{1}{6}$입니다. 곱은 $\frac{1}{4}$이므로 탄젠트의 곱은 $\frac{1}{2} = \frac{2}{3 + 1}$입니다. 에너지를 많이 가져간 입자가 들어온 방향에 더 가깝게 나갑니다.
:::

:::counterexample[질량이 다르면 뒤로 튈 수 있다]
질량이 같다는 조건이 없으면 각이 $\pi/2$보다 작다는 결론이 깨질 수 있습니다. $n = 1$에서 광자가 질량이 $3$인 멈춘 입자에 부딪치는 $(3, 3) + (3, 0) = (1, -1) + (5, 4)$에서는 들어온 광자가 반대쪽으로 나갑니다. 질량의 목록은 앞뒤로 $0, 3$이므로 탄성 충돌입니다.
:::

:::counterexample[직선 위의 충돌에는 각의 식이 없다]
$n = 1$이면 $(5, 3) + (4, 0)$이 질량이 $4$인 두 입자로 바뀌는 방법은 $(5, 3) + (4, 0)$과 $(4, 0) + (5, 3)$뿐입니다. 멈춘 쪽의 운동량은 영벡터여서 각을 정할 수 없습니다. (3)에서 $T_1$과 $T_2$가 모두 양수라고 둔 까닭입니다.
:::

## 확인 질문

:::check[두 입자가 운동에너지를 똑같이 나누면 사이의 각의 코사인은 γ 로 어떻게 쓰이는가?]
$T_1 = T_2 = T$이면 코사인은 $\frac{T^2}{T(T + 2m)} = \frac{T}{T + 2m}$입니다. $T = \frac{1}{2}m(\gamma - 1)$을 넣으면 $\frac{\gamma - 1}{\gamma + 3}$입니다. $\gamma = 5$이면 $\frac{1}{2}$로 앞의 예와 맞습니다.
:::

:::check[한 입자의 각이 θ₁ 이라는 것을 알면 다른 입자의 각도 알 수 있는가?]
$\gamma$를 알면 알 수 있습니다. $0 < \theta_1 < \pi/2$이면 (3)에 의해 $\tan \theta_2 = \frac{2}{(\gamma + 1)\tan \theta_1}$이고, $0$과 $\pi/2$ 사이에서 탄젠트의 값은 각을 하나로 정합니다.
:::
