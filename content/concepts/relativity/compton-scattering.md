---
title: 콤프턴 산란
title_en: Compton Scattering
aliases: [콤프턴 효과, 콤프턴 산란 공식, 광자의 산란, Compton effect, Compton formula]
kind: theorem
field: relativity
msc: ["83A05", "70F05"]
level: undergrad
summary: 광자가 멈추어 있는 입자에 부딪쳐 각 θ 만큼 꺾이면, 나가는 광자의 진동수는 들어온 진동수와 입자의 질량과 θ 로 정해진다. 거꾸로 나가는 방향마다 그런 충돌이 하나씩 있다. 잃은 에너지는 되튄 입자의 운동에너지이고 광자가 곧장 되돌아올 때 가장 크다.
requires: [minkowski-form, reversed-cauchy-schwarz-inequality, subspaces-of-minkowski-space, inertial-observer, doppler-effect-and-aberration, four-momentum, inner-product-space, cauchy-schwarz-inequality, inverse-cosine]
proof: full
sources:
  - ref: firk-relativistic-collisions
    loc: "3절, 식 (20)–(22), p.5; 3.1절, 식 (23)–(24), p.6–7"
    checked: original
    note: "출처는 둘이 둘로 바뀌는 충돌의 일반식 (20)–(22)에 질량을 넣어 에너지의 차의 식 (24)를 얻는다. 이 항목의 (1)의 둘째 식과 같다. 이 항목은 나간 입자의 4-운동량을 넘겨 제곱하는 방법으로 계산하고, 나가는 방향마다 충돌이 하나씩 있다는 것과 되튄 입자의 운동량을 덧붙여 증명한다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 민코프스키 형식 $\eta$와 $q$는 [[minkowski-form|민코프스키 공간]], $u^{\perp}$은 [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]], 4-속도는 [[inertial-observer|관성 관찰자와 4-속도]]의 것이다. 광자의 진동수와 진행 방향은 [[doppler-effect-and-aberration|도플러 효과와 광행차]]의 것이고, 4-운동량, 질량, 광자, 충돌, 운동량 $R_u$, 운동에너지 $T_u$는 [[four-momentum|4-운동량, 에너지와 질량]]의 것이다. 광자의 에너지는 진동수와 같은 수이다.

$m > 0$이고 $u$가 4-속도이며 $P = mu$라 하자. $k = \nu(u + w)$는 $u$가 재는 진동수가 $\nu > 0$이고 진행 방향이 $w$인 광자의 4-운동량이다. $P, k$가 $P', k'$으로 바뀌는 충돌 가운데 $P'$의 질량이 $m$이고 $k'$이 광자인 것을 **콤프턴 산란**(Compton scattering)이라 한다. $k' = \nu'(u + w')$이 $u$가 재는 진동수와 진행 방향으로 쓴 것일 때, $-1 \le \eta(w, w') \le 1$이고
$$
\theta = \arccos \eta(w, w') \in [0, \pi]
$$
를 **산란각**이라 한다([[inverse-cosine|아크코사인]]).

1. (나가는 진동수) 콤프턴 산란에서
   $$
   \nu' = \frac{\nu}{1 + \dfrac{\nu}{m}(1 - \cos \theta)}
   $$
   이다. 같은 말로
   $$
   \frac{1}{\nu'} - \frac{1}{\nu} = \frac{1 - \cos \theta}{m}
   $$
   이다.
2. (방향마다 하나) $w' \in u^{\perp}$이고 $q(w') = 1$이면 나가는 광자의 진행 방향이 $w'$인 콤프턴 산란이 정확히 하나 있다. $n \ge 2$이면 $[0, \pi]$의 모든 $\theta$가 산란각이 될 수 있고, $n = 1$이면 산란각은 $0$과 $\pi$뿐이다.
3. (에너지의 이동) 콤프턴 산란에서
   $$
   \begin{aligned}
   T_u(P') &= \nu - \nu' \\
   &= \frac{\nu^2(1 - \cos \theta)}{m + \nu(1 - \cos \theta)}
   \end{aligned}
   $$
   이다. 따라서 $\nu' \le \nu$이고, 등호가 성립하는 것은 정확히 $\theta = 0$일 때이며 이때 $k' = k$, $P' = P$이다. $\theta$가 커지면 $T_u(P')$도 커지고, $\theta = \pi$에서 가장 큰 값 $\dfrac{2\nu^2}{m + 2\nu}$를 갖는다. 이때 $\nu' = \dfrac{m\nu}{m + 2\nu}$이고 이것은 $\dfrac{m}{2}$보다 작다.
4. (되튄 입자의 운동량) 콤프턴 산란에서
   $$
   \begin{aligned}
   R_u(P') &= \nu'\Bigl(1 + \frac{\nu}{m}\Bigr)(1 - \cos \theta)\,w \\
   &\quad - \nu'(w' - \cos \theta\,w)
   \end{aligned}
   $$
   이다. $w' - \cos \theta\,w$는 $w$와 $\eta$에 대해 직교하고 그 $q$의 값은 $\sin^2 \theta$이다. 따라서 $\theta \ne 0$이면 $\eta(R_u(P'), w) > 0$이다.
:::

:::english
Let $n$ be a natural number. The Minkowski form $\eta$ on $\mathbb{R}^{1+n}$, $q$, $u^{\perp}$ and four-velocities are as in the earlier items. The frequency and the direction of propagation of a photon are as in "The Doppler Effect and Aberration", and four-momenta, masses, photons, collisions, the momentum $R_u$ and the kinetic energy $T_u$ are as in "Four-Momentum, Energy and Mass". The energy of a photon is the same number as its frequency.

Let $m > 0$, let $u$ be a four-velocity and let $P = mu$. Let $k = \nu(u + w)$ be the four-momentum of a photon whose frequency measured by $u$ is $\nu > 0$ and whose direction of propagation is $w$. A collision turning $P, k$ into $P', k'$ in which $P'$ has mass $m$ and $k'$ is a photon is called **Compton scattering**. If $k' = \nu'(u + w')$ is written with the frequency and the direction of propagation measured by $u$, then $-1 \le \eta(w, w') \le 1$, and
$$
\theta = \arccos \eta(w, w') \in [0, \pi]
$$
is called the **scattering angle**.

1. (The outgoing frequency) In Compton scattering
   $$
   \nu' = \frac{\nu}{1 + \dfrac{\nu}{m}(1 - \cos \theta)}.
   $$
   Equivalently,
   $$
   \frac{1}{\nu'} - \frac{1}{\nu} = \frac{1 - \cos \theta}{m}.
   $$
2. (One for each direction) If $w' \in u^{\perp}$ and $q(w') = 1$, there is exactly one Compton scattering in which the outgoing photon has direction of propagation $w'$. If $n \ge 2$, every $\theta \in [0, \pi]$ can be the scattering angle, and if $n = 1$, the only scattering angles are $0$ and $\pi$.
3. (Transfer of energy) In Compton scattering
   $$
   \begin{aligned}
   T_u(P') &= \nu - \nu' \\
   &= \frac{\nu^2(1 - \cos \theta)}{m + \nu(1 - \cos \theta)}.
   \end{aligned}
   $$
   Hence $\nu' \le \nu$, with equality exactly when $\theta = 0$, and then $k' = k$ and $P' = P$. As $\theta$ increases, $T_u(P')$ increases, and it takes its greatest value $\dfrac{2\nu^2}{m + 2\nu}$ at $\theta = \pi$. In that case $\nu' = \dfrac{m\nu}{m + 2\nu}$, which is less than $\dfrac{m}{2}$.
4. (The momentum of the recoiling particle) In Compton scattering
   $$
   \begin{aligned}
   R_u(P') &= \nu'\Bigl(1 + \frac{\nu}{m}\Bigr)(1 - \cos \theta)\,w \\
   &\quad - \nu'(w' - \cos \theta\,w).
   \end{aligned}
   $$
   The vector $w' - \cos \theta\,w$ is orthogonal to $w$ with respect to $\eta$, and its $q$-value is $\sin^2 \theta$. Hence if $\theta \ne 0$, then $\eta(R_u(P'), w) > 0$.
:::

## 직관

탁구공이 멈추어 있는 볼링공에 부딪치면 거의 그대로 튀어나오고, 다른 탁구공에 부딪치면 많은 에너지를 넘겨줍니다. 광자도 그렇습니다. 광자의 진동수, 곧 에너지가 입자의 질량에 견주어 작으면 거의 줄지 않고 나오고, 크면 많이 줄어듭니다. 식에 $\nu/m$이 들어 있는 것이 이 비교입니다. 광자는 느려질 수 없으므로 에너지를 잃는 것은 진동수가 작아지는 것으로 나타납니다.

얼마나 잃는지는 얼마나 꺾이는지로 정해집니다. 꺾이지 않으면 아무 일도 없었던 것과 같습니다. 많이 꺾일수록 입자에게 운동량을 많이 주어야 하고, 곧장 되돌아올 때 가장 많이 줍니다.

둘째 식은 진동수의 역수가 늘어나는 양이 처음 진동수와 관계없다는 말입니다. 빛의 파장은 진동수의 역수에 비례하므로, 파장의 늘어남은 질량과 각만으로 정해집니다. 이 강의의 단위에서는 에너지와 진동수를 같은 수로 두었고, 보통의 단위로 돌아가려면 둘 사이의 비례상수를 넣어야 합니다.

(2)가 말하듯이 산란각은 보존만으로 정해지지 않습니다. 어느 방향으로 얼마나 자주 꺾이는지는 이 정리가 답하지 않는 물음입니다.

## 증명

:::idea
모르는 $P'$을 한쪽에 두고 $P' = P + k - k'$의 $q$를 계산하면 $P'$이 사라지고 $\nu'$과 $\theta$의 식이 남는다. 이 계산은 거꾸로 읽을 수 있어서, 식을 만족하는 $\nu'$을 넣으면 $P'$의 질량이 저절로 $m$이 된다.
:::

:::hint
$\eta(P, k) = -m\nu$, $\eta(P, k') = -m\nu'$입니다. $\eta(k, k')$은 얼마인가요?
:::

:::hint
$P' = P + k - k'$이 미래 벡터인지는 $u$가 재는 에너지의 부호로 판정합니다.
:::

:::proof
"관찰자의 (1)"은 [[inertial-observer|관성 관찰자와 4-속도]]의 (1)이고 "운동량의 ($k$)"는 [[four-momentum|4-운동량, 에너지와 질량]]의 번호이다. 관찰자의 (1)의 (ii)에 의해 $u^{\perp}$ 위에서 $\eta$는 [[inner-product-space|내적]]이다. $w, w' \in u^{\perp}$이고 $q(w) = q(w') = 1$이므로 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $|\eta(w, w')| \le 1$이다. $c = \eta(w, w') = \cos \theta$로 쓴다.

**계산.** $\nu' > 0$이고 $k' = \nu'(u + w')$, $P' = P + k - k'$이라 하자. $\eta(P, k) = -m\nu$, $\eta(P, k') = -m\nu'$이고
$$
\eta(k, k') = \nu\nu'(-1 + c)
$$
이다. $q(k) = q(k') = 0$이므로
$$
\begin{aligned}
q(P') &= q(P) + 2\eta(P, k) \\
&\quad - 2\eta(P, k') - 2\eta(k, k') \\
&= -m^2 - 2m\nu + 2m\nu' \\
&\quad + 2\nu\nu'(1 - c)
\end{aligned}
$$
이다. 따라서 $q(P') = -m^2$인 것은 정확히 $\nu'\bigl(m + \nu(1 - c)\bigr) = m\nu$일 때이다. $1 - c \ge 0$이므로 괄호 안은 양수이다. 이 등식을 (가)라 하자.

**(1)의 증명.** 콤프턴 산란이면 $P' = P + k - k'$이고 $q(P') = -m^2$이므로 (가)가 성립한다. 양변을 $m$으로 나누어 정리하면 첫 식이고, $m\nu\nu'$으로 나누면 둘째 식이다.

**(2)의 증명.** (가)를 만족하는 $\nu'$은 하나뿐이고 양수이다. 이 $\nu'$으로 $k' = \nu'(u + w')$이라 하면 관찰자 항목의 (5)에 의해 $k'$은 미래 빛꼴 벡터이다. $P' = P + k - k'$이라 하면 계산에 의해 $q(P') = -m^2$이고, (가)에서 $\nu' \le \nu$이므로 $-\eta(P', u) = m + \nu - \nu' \ge m > 0$이다. $P'$은 시간꼴이므로 [[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]]의 (1)의 (ii)에 의해 미래 벡터이다. 그러므로 $P'$은 질량이 $m$인 입자의 4-운동량이고 콤프턴 산란이 있다. $w'$이 정해지면 (1)에 의해 $\nu'$이 정해지고 $k'$과 $P'$도 정해지므로 하나뿐이다.

$n \ge 2$라 하자. $u^{\perp}$은 차원이 $n$인 공간꼴 부분공간이므로(부분공간 항목의 (4)) $w$의 실수배가 아닌 $y \in u^{\perp}$이 있고, $y - \eta(y, w)w$를 $\sqrt{q}$의 값으로 나누면 $\eta(w, z) = 0$, $q(z) = 1$인 $z \in u^{\perp}$이 나온다. $w' = \cos \theta\,w + \sin \theta\,z$이면 $q(w') = 1$이고 $\eta(w, w') = \cos \theta$이다. $n = 1$이면 $u^{\perp}$의 원소는 모두 $w$의 실수배이므로 $w' = w$이거나 $w' = -w$이고, $\theta$는 차례로 $0$과 $\pi$이다.

**(3)의 증명.** $-\eta(P', u) = m + \nu - \nu'$이므로 $T_u(P') = \nu - \nu'$이고, (가)에서
$$
\begin{aligned}
\nu - \nu' &= \nu - \frac{m\nu}{m + \nu(1 - c)} \\
&= \frac{\nu^2(1 - c)}{m + \nu(1 - c)}
\end{aligned}
$$
이다. $s = 1 - c$라 하면 $0 \le s \le 2$이고 오른쪽은 $\nu - m\nu/(m + \nu s)$이므로 $s$가 커지면 커진다. 아크코사인 항목의 (1)에 의해 $\cos$는 $[0, \pi]$에서 순감소이므로 $s$는 $\theta$가 커지면 커진다. $s = 0$인 것은 정확히 $\theta = 0$일 때이고, $s = 2$인 것은 정확히 $\theta = \pi$일 때이다. $s = 2$를 넣으면 가장 큰 값이 나오고, $2m\nu < m(m + 2\nu)$이므로 $m\nu/(m + 2\nu) < m/2$이다.

$\theta = 0$이면 $\eta(w, w') = 1$이므로 $q(w - w') = 1 - 2 + 1 = 0$이고, 관찰자의 (1)의 (ii)에 의해 $w' = w$이다. $\nu' = \nu$이므로 $k' = k$이고 $P' = P$이다.

**(4)의 증명.** $R_u$는 선형이고 $R_u(P) = 0$이므로 $R_u(P') = \nu w - \nu'w'$이다. (가)에서 $\nu = \nu' + \nu'\frac{\nu}{m}(1 - c)$이므로
$$
\nu - \nu'c = \nu'(1 - c)\Bigl(1 + \frac{\nu}{m}\Bigr)
$$
이고, $\nu w - \nu'w' = (\nu - \nu'c)w - \nu'(w' - cw)$이다. $\eta(w' - cw, w) = c - c = 0$이고 $q(w' - cw) = 1 - 2c^2 + c^2 = 1 - c^2 = \sin^2 \theta$이다. 따라서 $\eta(R_u(P'), w) = \nu'(1 - c)(1 + \nu/m)$이고, $\theta \ne 0$이면 $c < 1$이므로 양수이다.
:::

## 예시와 반례

:::example[직각으로 꺾인 광자]
$n = 2$, $u = e_0$이고 $m = 3$, $\nu = 3$이라 합시다(예시로 잡은 수입니다). $k = (3, 3, 0)$이 들어와 $\theta = \pi/2$로 꺾이면 $\nu' = \frac{3}{1 + 1} = \frac{3}{2}$이고 $k' = (\frac{3}{2}, 0, \frac{3}{2})$입니다. 그러면
$$
\begin{aligned}
P' &= (3, 0, 0) + (3, 3, 0) - (\tfrac{3}{2}, 0, \tfrac{3}{2}) \\
&= (\tfrac{9}{2}, 3, -\tfrac{3}{2})
\end{aligned}
$$
이고 $q(P') = -\frac{81}{4} + 9 + \frac{9}{4} = -9$로 질량이 $3$입니다. 운동에너지는 $\frac{3}{2}$입니다.
:::

:::example[곧장 되돌아온 광자]
같은 수에서 $\theta = \pi$이면 $\nu' = \frac{3 \cdot 3}{3 + 6} = 1$입니다. $n = 1$로 쓰면 $(3, 0) + (3, 3) = (5, 4) + (1, -1)$이고, $(5, 4)$의 질량은 $3$입니다. 되튄 입자의 운동에너지는 $2$로 (3)의 가장 큰 값 $\frac{18}{9}$과 같습니다.
:::

:::counterexample[움직이는 입자에 부딪치면 광자가 에너지를 얻을 수 있다]
$\nu' \le \nu$는 입자가 처음에 멈추어 있다고 보는 관찰자의 말입니다. 앞의 충돌을 거꾸로 읽은
$$
(5, 4) + (1, -1) = (3, 0) + (3, 3)
$$
도 충돌이고, 표준 관찰자에게 광자의 에너지는 $1$에서 $3$으로 늘었습니다. 빠르게 다가오던 입자가 에너지를 넘겨주고 멈춘 것입니다.
:::

:::counterexample[꺾이면서 진동수를 지킬 수는 없다]
$m = 3$이고 진동수 $3$인 광자가 진동수를 그대로 두고 $\theta = \pi$로 되돌아온다고 합시다. $n = 1$에서 남는 벡터는 $(3, 0) + (3, 3) - (3, -3) = (3, 6)$이고 이것은 공간꼴이어서 어느 입자의 4-운동량도 아닙니다.
:::

## 확인 질문

:::check[질량이 1인 멈춘 입자에 진동수가 100인 광자가 부딪쳐 곧장 되돌아오면 진동수는 얼마인가?]
$\nu' = \frac{100}{1 + 200} = \frac{100}{201}$로 $\frac{1}{2}$보다 조금 작습니다. 들어오는 진동수를 아무리 키워도 되돌아오는 진동수는 질량의 절반에 이르지 못합니다.
:::

:::check[같은 산란각에서 질량이 두 배인 입자에 부딪치면 진동수의 역수의 늘어남은 어떻게 되는가?]
(1)의 둘째 식에 의해 절반이 됩니다. $\theta = 0$이면 둘 다 $0$입니다.
:::
