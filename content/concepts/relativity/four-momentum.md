---
title: 4-운동량, 에너지와 질량
title_en: Four-Momentum, Energy and Mass
aliases: [4-운동량, 에너지-운동량 벡터, 상대론적 에너지, 상대론적 운동량, 정지 에너지, 상대론적 운동에너지, 광자, 입자의 충돌, four-momentum, 4-momentum, energy-momentum vector, rest energy]
kind: definition
field: relativity
msc: ["83A05", "70A05"]
level: undergrad
summary: 질량이 m 인 입자의 4-운동량은 민코프스키 길이가 m 인 미래 벡터이다. 관찰자는 이 벡터의 시간 쪽을 에너지로, 공간 쪽을 운동량으로 읽는다. 질량은 누가 재어도 같고 에너지는 질량보다 작을 수 없다. 충돌은 앞뒤의 4-운동량의 합이 같은 것으로 정의한다.
requires: [minkowski-form, causal-vectors, reversed-cauchy-schwarz-inequality, subspaces-of-minkowski-space, orthochronous-lorentz-group, lorentz-boost, inertial-observer, relative-velocity, doppler-effect-and-aberration, square-root-exists]
sources:
  - ref: zakamska-special-relativity
    loc: "6.3절, 식 (6.9), p.53; 식 (6.10)–(6.16), p.53–54; 식 (6.17), p.55; Problem 6.8, p.57; 7.1절, 식 (7.1)–(7.2), p.68"
    checked: original
    note: "출처는 4-속도에 질량을 곱해 4-운동량을 정하고 c 를 남겨 둔다. 질량이 0인 입자는 7.1절에서 질량을 0으로 보내는 극한으로 들여온다. 이 항목은 질량이 m 인 입자의 4-운동량을 q 의 값이 −m² 인 미래 벡터로 정해서 두 경우를 함께 다룬다. 출처의 (6.10)은 느린 입자에서 에너지의 근사식이고, 이 항목의 (5)는 나머지까지 적은 등식이다. 한 기준틀에서 보존되면 다른 기준틀에서도 보존된다는 것은 출처의 (6.17)에 있다. 반례 '뉴턴의 운동량은 관찰자를 바꾸면 보존되지 않을 수 있다'는 출처 6.1절(p.47)과 같은 발상이고 충돌의 모양은 다르다. 예시 '광자의 에너지는 재는 사람마다 다르다'는 뒤쫓는 관찰자가 재는 양성자의 에너지가 더 작다는 Problem 6.8 과 같은 발상이다."
  - ref: firk-relativistic-collisions
    loc: "1절, 식 (1)–(11), p.1–3; 2절, 식 (12)–(14), p.3; 3절, 식 (15), p.4"
    checked: original
    note: "출처는 로런츠 인자를 곱한 질량을 상대론적 질량이라 부르고 에너지를 거기서 얻는다. 이 항목은 그 말을 쓰지 않는다. 운동에너지를 전체 에너지에서 정지 에너지를 뺀 것으로 정하는 것은 출처의 (8)(9)와 같다. 출처는 4-운동량의 보존을 실험과 맞는 사실로 적고, 이 항목은 충돌의 정의에 넣는다. 예시 '광자의 에너지는 재는 사람마다 다르다'의 비는 2절의 도플러 식 (14)와 같은 대상이다."
  - ref: physlib-relativity
    loc: "PhyslibAlpha/Relativity/Special/ChargedParticle/Momentum.lean:232, 249, 259"
    checked: original
    note: "출처의 249행은 에너지와 운동량의 관계식, 259행은 운동에너지를 운동량의 제곱으로 나타낸 식이다. 이 항목의 (1)과 (5)의 첫 식에 해당한다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 민코프스키 형식 $\eta$와 $q$, 표준기저의 $e_0$, 표기 $x = (x_0, \mathbf{x})$는 [[minkowski-form|민코프스키 공간]]의 것이다. 미래 벡터와 빛꼴은 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]], 민코프스키 길이 $|x|_\eta$는 [[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]], $u^{\perp}$은 [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]]의 것이다. 4-속도와 표준 관찰자는 [[inertial-observer|관성 관찰자와 4-속도]]의 것이고, 아래에서 재는 값은 관찰자의 기준점에 따르지 않으므로 4-속도가 $u$인 관찰자를 관찰자 $u$라고 쓴다.

**4-운동량과 질량.** $m$이 $0$ 이상의 실수일 때, $q(P) = -m^2$인 미래 벡터 $P$를 질량이 $m$인 입자의 **4-운동량**(four-momentum)이라 한다. 모든 미래 벡터 $P$는 질량이 $m = |P|_\eta$인 입자의 4-운동량이고, 질량은 $P$로 정해진다. 아래에서 입자에 대해 말하는 것은 모두 4-운동량에 대한 말이다. 질량이 $0$인 입자, 곧 4-운동량이 빛꼴인 입자를 **광자**(photon)라 부른다.

**관찰자가 재는 것.** $P$가 4-운동량이고 $u$가 4-속도일 때
$$
\begin{aligned}
E_u(P) &= -\eta(P, u), \\
R_u(P) &= P - E_u(P)\,u
\end{aligned}
$$
를 차례로 관찰자 $u$가 재는 $P$의 **에너지**와 **운동량**이라 하고, $T_u(P) = E_u(P) - m$을 **운동에너지**라 한다. 표준 관찰자가 재면 $P = (E, \mathbf{P})$에서 에너지는 $E$이고 운동량은 $(0, \mathbf{P})$이다.

**충돌.** $N, N' \ge 1$이 정수이고 $P_1, \dots, P_N$과 $Q_1, \dots, Q_{N'}$이 4-운동량의 열이라 하자.
$$
P_1 + \cdots + P_N = Q_1 + \cdots + Q_{N'}
$$
일 때 이 두 열의 순서쌍을 **충돌**(collision)이라 하고, $P_1, \dots, P_N$이 $Q_1, \dots, Q_{N'}$으로 바뀐다고 한다. $N = 1$이면 **붕괴**(decay)라고도 한다. 에너지와 운동량의 보존은 정리가 아니라 이 정의의 조건이다.

다음이 성립한다. 아래에서 $u$는 4-속도, $P$는 질량이 $m$인 입자의 4-운동량이고 $E = E_u(P)$, $R = R_u(P)$, $T = T_u(P)$이다.

1. (에너지와 운동량의 관계) $E > 0$이고 $R \in u^{\perp}$이며 $P = Eu + R$이고
   $$
   E^2 = q(R) + m^2
   $$
   이다. 거꾸로 $R' \in u^{\perp}$이고 $m' \ge 0$이며 $R' \ne 0$이거나 $m' > 0$이면, 질량이 $m'$이고 $u$가 재는 운동량이 $R'$인 4-운동량은 $\sqrt{q(R') + m'^2}\,u + R'$ 하나뿐이다.
2. (질량이 양수인 입자) $m > 0$이면 $P = mu'$인 4-속도 $u'$이 하나뿐이다. $\gamma = -\eta(u, u')$이고 $v_u(u')$이 [[relative-velocity|상대속도]]이면
   $$
   E = m\gamma, \quad R = m\gamma\, v_u(u')
   $$
   이다. 특히 표준 관찰자가 재면 $\lVert \mathbf{v} \rVert < 1$인 $\mathbf{v} = \mathbf{P}/E$로 $P = m\gamma(1, \mathbf{v})$이고, $\gamma$는 $\mathbf{v}$의 [[lorentz-boost|로런츠 인자]]이다.
3. (광자) $m = 0$이면 $q(R) = E^2$이고, $w = R/E$로 두면 $P = E(u + w)$이다. $E$와 $w$는 $u$가 재는 $P$의 [[doppler-effect-and-aberration|진동수와 진행 방향]]이다. $P$는 어느 4-속도의 실수배도 아니다.
4. (에너지의 범위) $E \ge m$이다. $m > 0$이면 등호가 성립하는 것은 정확히 $P = mu$일 때이다. $m = 0$이면 $E > 0$이고, 모든 양수 $\varepsilon$에 대하여 $E_{u''}(P) = \varepsilon$인 4-속도 $u''$이 있다.
5. (운동에너지) $T \ge 0$이고 $q(R) = T(T + 2m)$이다. $m > 0$이고 $v$가 $u$와 $u'$의 상대속력이면
   $$
   \begin{aligned}
   T &= m(\gamma - 1) \\
   &= \frac{\gamma^2}{\gamma + 1}\,mv^2, \\
   T - \tfrac{1}{2}mv^2 &= \frac{\gamma^2(2\gamma + 1)}{2(\gamma + 1)^2}\,mv^4
   \end{aligned}
   $$
   이다. 여기서 $u'$과 $\gamma$는 (2)의 것이다.
6. (로런츠 변환) $\Lambda \in \operatorname{O}^{+}(1, n)$([[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]])이면 $\Lambda P$도 질량이 $m$인 입자의 4-운동량이고 $E_{\Lambda u}(\Lambda P) = E$, $R_{\Lambda u}(\Lambda P) = \Lambda R$이다. 충돌의 모든 4-운동량에 $\Lambda$를 곱한 것도 충돌이다.
7. (모든 관찰자의 보존) 4-운동량의 두 열 $P_1, \dots, P_N$과 $Q_1, \dots, Q_{N'}$에 대하여 다음 셋은 서로 같은 말이다.
   - (가) 두 열은 충돌이다.
   - (나) 어떤 관찰자가 잰 에너지의 합과 운동량의 합이 모두 앞뒤로 같다.
   - (다) 모든 관찰자에게 잰 에너지의 합이 앞뒤로 같다.
:::

:::english
Let $n$ be a natural number. The Minkowski form $\eta$ on $\mathbb{R}^{1+n}$, $q$, the standard basis vector $e_0$ and the notation $x = (x_0, \mathbf{x})$ are as in "Minkowski Space". Future vectors and lightlike vectors, the Minkowski length $|x|_\eta$ and $u^{\perp}$ are as in the earlier items. Four-velocities and the standard observer are as in "Inertial Observers and Four-Velocities"; since the quantities measured below do not depend on the base point of an observer, an observer with four-velocity $u$ is called the observer $u$.

**Four-momentum and mass.** For a real number $m \ge 0$, a future vector $P$ with $q(P) = -m^2$ is called the **four-momentum** of a particle of mass $m$. Every future vector $P$ is the four-momentum of a particle of mass $m = |P|_\eta$, and the mass is determined by $P$. Below, every statement about a particle is a statement about its four-momentum. A particle of mass $0$, that is, one whose four-momentum is lightlike, is called a **photon**.

**What an observer measures.** For a four-momentum $P$ and a four-velocity $u$,
$$
\begin{aligned}
E_u(P) &= -\eta(P, u), \\
R_u(P) &= P - E_u(P)\,u
\end{aligned}
$$
are called the **energy** and the **momentum** of $P$ measured by the observer $u$, and $T_u(P) = E_u(P) - m$ is called the **kinetic energy**. For $P = (E, \mathbf{P})$ the standard observer measures the energy $E$ and the momentum $(0, \mathbf{P})$.

**Collisions.** Let $N, N' \ge 1$ be integers and let $P_1, \dots, P_N$ and $Q_1, \dots, Q_{N'}$ be lists of four-momenta. If
$$
P_1 + \cdots + P_N = Q_1 + \cdots + Q_{N'},
$$
then the ordered pair of the two lists is called a **collision**, and we say that $P_1, \dots, P_N$ turn into $Q_1, \dots, Q_{N'}$. If $N = 1$ it is also called a **decay**. Conservation of energy and momentum is not a theorem but the condition in this definition.

The following hold. Below $u$ is a four-velocity, $P$ is the four-momentum of a particle of mass $m$, and $E = E_u(P)$, $R = R_u(P)$, $T = T_u(P)$.

1. (Energy and momentum) We have $E > 0$, $R \in u^{\perp}$, $P = Eu + R$ and
   $$
   E^2 = q(R) + m^2.
   $$
   Conversely, if $R' \in u^{\perp}$, $m' \ge 0$, and $R' \ne 0$ or $m' > 0$, then $\sqrt{q(R') + m'^2}\,u + R'$ is the only four-momentum of mass $m'$ whose momentum measured by $u$ is $R'$.
2. (Particles of positive mass) If $m > 0$, there is exactly one four-velocity $u'$ with $P = mu'$. If $\gamma = -\eta(u, u')$ and $v_u(u')$ is the relative velocity, then
   $$
   E = m\gamma, \quad R = m\gamma\, v_u(u').
   $$
   In particular, for the standard observer, $P = m\gamma(1, \mathbf{v})$ with $\mathbf{v} = \mathbf{P}/E$, $\lVert \mathbf{v} \rVert < 1$, and $\gamma$ is the Lorentz factor of $\mathbf{v}$.
3. (Photons) If $m = 0$, then $q(R) = E^2$, and with $w = R/E$ we have $P = E(u + w)$. Here $E$ and $w$ are the frequency and the direction of propagation of $P$ measured by $u$. The vector $P$ is not a real multiple of any four-velocity.
4. (Range of the energy) We have $E \ge m$. If $m > 0$, equality holds exactly when $P = mu$. If $m = 0$, then $E > 0$, and for every positive number $\varepsilon$ there is a four-velocity $u''$ with $E_{u''}(P) = \varepsilon$.
5. (Kinetic energy) We have $T \ge 0$ and $q(R) = T(T + 2m)$. If $m > 0$ and $v$ is the relative speed of $u$ and $u'$, then
   $$
   \begin{aligned}
   T &= m(\gamma - 1) \\
   &= \frac{\gamma^2}{\gamma + 1}\,mv^2, \\
   T - \tfrac{1}{2}mv^2 &= \frac{\gamma^2(2\gamma + 1)}{2(\gamma + 1)^2}\,mv^4,
   \end{aligned}
   $$
   where $u'$ and $\gamma$ are those of (2).
6. (Lorentz transformations) If $\Lambda \in \operatorname{O}^{+}(1, n)$, then $\Lambda P$ is again the four-momentum of a particle of mass $m$, and $E_{\Lambda u}(\Lambda P) = E$, $R_{\Lambda u}(\Lambda P) = \Lambda R$. Multiplying every four-momentum of a collision by $\Lambda$ gives a collision.
7. (Conservation for all observers) For two lists of four-momenta $P_1, \dots, P_N$ and $Q_1, \dots, Q_{N'}$ the following are equivalent.
   - (a) The two lists form a collision.
   - (b) For some observer, both the sum of the measured energies and the sum of the measured momenta are the same before and after.
   - (c) For every observer, the sum of the measured energies is the same before and after.
:::

## 직관

입자 하나를 시공간의 화살표 하나로 나타냅니다. 질량이 양수이면 화살표의 방향은 입자의 4-속도이고 길이는 질량입니다. 관찰자는 이 화살표를 자기 시간 쪽과 공간 쪽으로 나누어 읽는데, 시간 쪽이 에너지이고 공간 쪽이 운동량입니다. 막대기 하나를 여러 방향의 자로 재는 것과 같습니다. 막대기의 길이는 그대로인데 가로와 세로의 눈금은 자를 놓는 방향마다 다릅니다. 여기서 막대기의 길이에 해당하는 것이 질량입니다.

(1)의 식은 직각삼각형의 식과 닮았습니다. 에너지가 빗변이고 운동량의 크기와 질량이 두 변입니다. 입자가 관찰자와 함께 움직이면 운동량이 $0$이고 에너지는 질량과 같습니다. $c$를 되살려 쓰면 이것이 $E = mc^2$입니다. "움직이면 질량이 커진다"는 말은 $m\gamma$를 질량이라 부르던 때의 것이고, 이 강의에서 $m\gamma$는 에너지입니다.

질량이 $0$이면 삼각형이 납작해져 에너지와 운동량의 크기가 같습니다. 광자에는 함께 움직이는 관찰자가 없고, 에너지의 하한 $0$에도 이르지 않습니다. 광자를 따라가며 재면 에너지가 얼마든지 작아지지만 $0$이 되지는 않습니다.

(5)는 이 에너지가 느린 입자에서 [[momentum-and-center-of-mass|뉴턴 역학]]의 운동에너지와 가까운 까닭을 말합니다. 질량을 정해 두고 속력이 $0$에 가까워지면 둘의 차이는 속력의 네제곱만큼 빠르게 작아집니다. (7)은 보존의 조건이 한 관찰자의 사정이 아니라는 뜻입니다. 벡터의 등식이므로 한 사람에게 성립하면 모두에게 성립합니다.

## 성질의 증명

:::proof
"형식의 ($k$)"는 [[minkowski-form|민코프스키 공간]], "역CS의 ($k$)"는 [[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]], "관찰자의 ($k$)"는 [[inertial-observer|관성 관찰자와 4-속도]], "상대속도의 ($k$)"는 [[relative-velocity|상대속도]]의 번호이다. 미래 벡터는 인과 벡터이므로 $q(P) \le 0$이고, $m = |P|_\eta = \sqrt{-q(P)}$는 $m \ge 0$이고 $q(P) = -m^2$인 하나뿐인 실수이다([[square-root-exists|제곱근의 존재]]의 (1)). 질량이 $0$인 것은 정확히 $P$가 빛꼴일 때이다. $P = (E, \mathbf{P})$이면 형식의 (1)에 의해 $-\eta(P, e_0) = E$이고 $P - Ee_0 = (0, \mathbf{P})$이다.

**(1)의 증명.** $u$는 시간꼴이고 $u$와 $P$는 둘 다 미래 벡터이므로 역CS의 (1)의 (ii)에 의해 $\eta(P, u) < 0$, 곧 $E > 0$이다. $\eta(R, u) = \eta(P, u) - E\,\eta(u, u) = -E + E = 0$이므로 $R \in u^{\perp}$이다. $P = Eu + R$이고 형식의 (3)에 의해 $-m^2 = q(P) = -E^2 + q(R)$이다.

거꾸로 관찰자의 (1)의 (ii)에 의해 $q(R') \ge 0$이고, $R' \ne 0$이면 $q(R') > 0$이다. 그러므로 $E' = \sqrt{q(R') + m'^2}$은 양수이다. $P' = E'u + R'$이라 하면 $q(P') = -E'^2 + q(R') = -m'^2 \le 0$이고 $\eta(P', u) = -E' < 0$이다. 따라서 $P'$은 영벡터가 아닌 인과 벡터이고, 역CS의 (1)의 (ii)에 의해 미래 벡터이다. $u$가 재는 에너지는 $E'$, 운동량은 $R'$이다. 유일성은 앞 문단에서 에너지가 $\sqrt{q(R') + m'^2}$일 수밖에 없다는 것에서 나온다.

**(2)의 증명.** $u' = m^{-1}P$는 미래 벡터의 양수배이므로 미래 벡터이고([[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]]의 (3)) $q(u') = -1$이다. $P = mu'$에서 $u'$은 하나뿐이다. $E = -m\,\eta(u', u) = m\gamma$이고
$$
R = mu' - m\gamma u = m\gamma\Bigl(\frac{1}{\gamma}u' - u\Bigr)
$$
이므로 $R = m\gamma\, v_u(u')$이다. $u = e_0$이면 [[lorentz-boost|로런츠 부스트]]의 (8)에 의해 $u' = \gamma(1, \mathbf{v})$인 $\mathbf{v}$가 있고 $\lVert \mathbf{v} \rVert < 1$이며 $\gamma$는 $\mathbf{v}$의 로런츠 인자이다. $P = m\gamma(1, \mathbf{v})$이므로 $\mathbf{v} = \mathbf{P}/E$이다.

**(3)의 증명.** (1)에서 $m = 0$으로 두면 $q(R) = E^2$이다. $E > 0$이므로 $w = R/E \in u^{\perp}$이고 $q(w) = 1$이며 $P = E(u + w)$이다. 관찰자의 (5)에 의해 이렇게 쓰는 방법은 하나뿐이므로 $E$와 $w$는 도플러 효과 항목에서 정한 진동수와 진행 방향이다. $c$가 실수이고 $u''$이 4-속도이면 $q(cu'') = -c^2$이므로, $q$의 값이 $0$인 4-속도의 실수배는 영벡터뿐이다. $P \ne 0$이므로 마지막 문장이 나온다.

**(4)의 증명.** $q(R) \ge 0$이므로 (1)에 의해 $E^2 \ge m^2$이고, $E > 0$, $m \ge 0$이므로 $E \ge m$이다. 등호는 정확히 $q(R) = 0$, 곧 관찰자의 (1)의 (ii)에 의해 $R = 0$일 때 성립한다. 이때 $P = Eu = mu$이다. 거꾸로 $m > 0$이고 $P = mu$이면 $E = m$이다.

$m = 0$이면 $P = \nu(1, \mathbf{e})$, $\nu > 0$, $\lVert \mathbf{e} \rVert = 1$로 쓸 수 있다((3)을 $u = e_0$에 쓴다). $\varepsilon > 0$에 대하여 $s = \varepsilon/\nu$, $v = (1 - s^2)/(1 + s^2)$이라 하면 $-1 < v < 1$이고
$$
\frac{1 - v}{1 + v} = \frac{2s^2}{2} = s^2
$$
이다. 도플러 효과 항목의 (3)에 의해 $\mathbf{v} = v\mathbf{e}$의 4-속도 $u'' = \gamma(1, \mathbf{v})$가 재는 진동수는 $s\nu = \varepsilon$이다. (3)에 의해 이것이 $E_{u''}(P)$이다.

**(5)의 증명.** (4)에 의해 $T \ge 0$이고 $q(R) = E^2 - m^2 = (E - m)(E + m) = T(T + 2m)$이다. $m > 0$이면 (2)에 의해 $T = m(\gamma - 1)$이다. 상대속도의 (1)에 의해 $\gamma^2v^2 = \gamma^2 - 1 = (\gamma - 1)(\gamma + 1)$이므로 첫 줄의 둘째 등호가 성립한다. 이어서
$$
\begin{aligned}
\frac{\gamma^2}{\gamma + 1} - \frac{1}{2} &= \frac{2\gamma^2 - \gamma - 1}{2(\gamma + 1)} \\
&= \frac{(2\gamma + 1)(\gamma - 1)}{2(\gamma + 1)} \\
&= \frac{(2\gamma + 1)\gamma^2v^2}{2(\gamma + 1)^2}
\end{aligned}
$$
이고, 여기에 $mv^2$을 곱하면 둘째 줄이다.

**(6)의 증명.** $q(\Lambda P) = q(P)$이고, 시간 방향을 지키는 로런츠 변환의 (2)에 의해 $\Lambda P$와 $\Lambda u$는 미래 벡터이며 $q(\Lambda u) = -1$이다. $\eta(\Lambda P, \Lambda u) = \eta(P, u)$이므로 에너지가 같고, $\Lambda P - E\Lambda u = \Lambda R$이다. $\Lambda$는 선형이므로 합의 등식을 지킨다.

**(7)의 증명.** $D = (P_1 + \cdots + P_N) - (Q_1 + \cdots + Q_{N'})$이라 하자. 관찰자 $u$가 잰 에너지의 합의 차는 $-\eta(D, u)$이고 운동량의 합의 차는 $D + \eta(D, u)u$이다. (가)이면 $D = 0$이므로 (나)와 (다)가 성립한다. (나)이면 $D$는 에너지의 차의 $u$배와 운동량의 차의 합이므로 $D = 0$이다.

(다)를 가정하자. $u = e_0$에서 $D_0 = 0$이다. $j \in \{1, \dots, n\}$이고 $u = \frac{5}{4}e_0 + \frac{3}{4}e_j$이면 $q(u) = -1$이고 $u$는 4-속도이므로 형식의 (1)에 의해 $0 = \eta(D, u) = \frac{3}{4}D_j$이다. 따라서 $D = 0$이다.
:::

## 예시와 반례

:::example[에너지가 5이고 운동량이 3인 입자]
$n = 1$에서 $P = (5, 3)$이라 합시다. $q(P) = -25 + 9 = -16$이므로 질량은 $4$이고, 속도는 $\frac{3}{5}$, 로런츠 인자는 $\frac{5}{4}$입니다. 표준 관찰자가 재는 운동에너지는 $5 - 4 = 1$이고, 뉴턴의 식 $\frac{1}{2}mv^2$은 $\frac{18}{25} = 0.72$입니다. (5)의 둘째 식의 오른쪽은 $0.28$로 차이와 맞습니다.

4-속도가 $u' = \frac{1}{4}P = (\frac{5}{4}, \frac{3}{4})$인 관찰자가 재면 에너지는 $\frac{25}{4} - \frac{9}{4} = 4$입니다. 이 관찰자에게 입자는 멈추어 있고 에너지는 질량과 같습니다. 수는 모두 예시로 잡은 것입니다.
:::

:::example[광자의 에너지는 재는 사람마다 다르다]
광자 $P = (3, 3)$을 위의 관찰자 $u' = (\frac{5}{4}, \frac{3}{4})$이 재면 에너지는 $\frac{15}{4} - \frac{9}{4} = \frac{3}{2}$입니다. 광자를 뒤쫓는 관찰자여서 표준 관찰자가 재는 $3$보다 작습니다. 반대로 마주 가는 관찰자 $(\frac{5}{4}, -\frac{3}{4})$이 재면 $6$입니다. 질량은 누가 재어도 $0$입니다.
:::

:::counterexample[뉴턴의 운동량은 관찰자를 바꾸면 보존되지 않을 수 있다]
질량이 $4$인 두 입자가 속도 $\frac{3}{5}$과 $-\frac{3}{5}$으로 다가와 하나로 합쳐져 멈추었다고 합시다. 질량과 속도를 곱한 것의 합은 표준 관찰자에게 앞뒤로 $0$입니다. 합쳐진 것의 질량을 뉴턴 역학처럼 $8$로 둡니다.

속도 $\frac{3}{5}$으로 움직이는 관찰자에게 처음 두 입자의 속도는 $0$과 $-\frac{15}{17}$이고 합쳐진 입자의 속도는 $-\frac{3}{5}$입니다. 질량과 속도를 곱한 것의 합은 앞에서는 $-\frac{60}{17}$, 뒤에서는 $-\frac{24}{5}$로 서로 다릅니다. 이 강의의 4-운동량으로는 $(5, 3) + (5, -3) = (10, 0)$이고, 합쳐진 입자의 질량은 $8$이 아니라 $10$입니다.
:::

:::counterexample[영벡터는 4-운동량이 아니다]
질량이 $0$이고 운동량도 $0$인 입자를 생각하면 에너지가 $0$이 되어 영벡터가 나옵니다. 영벡터는 미래 벡터가 아니므로 4-운동량이 아닙니다. (1)의 거꾸로에서 $R' \ne 0$이거나 $m' > 0$이라는 조건은 이 경우를 뺍니다.
:::

## 확인 질문

:::check[표준 관찰자에게 에너지가 13이고 운동량의 크기가 5인 입자의 질량, 속력, 운동에너지는 얼마인가?]
$m^2 = 169 - 25 = 144$이므로 질량은 $12$입니다. 속력은 $\frac{5}{13}$이고 운동에너지는 $13 - 12 = 1$입니다.
:::

:::check[질량이 양수인 입자의 에너지를 재는 관찰자마다 값이 다르다면, 그 가운데 가장 작은 값은 누가 재는가?]
(4)에 의해 입자와 4-속도가 같은 관찰자가 재는 값이 가장 작고, 그 값은 질량입니다. 광자에는 이런 관찰자가 없습니다.
:::
