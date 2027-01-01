---
title: 로런츠 힘과 대전 입자의 운동
title_en: The Lorentz Force and the Motion of a Charged Particle
aliases: [로런츠 힘, 대전 입자의 운동방정식, Lorentz force, equation of motion of a charged particle]
kind: theorem
field: relativity
msc: ["78A35", "83A05", "34A12"]
level: undergrad
proof: full
summary: 전하가 전자기장에서 받는 힘의 법칙을 4-속도의 미분방정식으로 적는다. 4-속도의 길이는 저절로 보존되고, 시각으로 다시 적으면 운동량과 에너지의 변화율이 나온다. 장이 연속미분가능하면 처음 위치와 속도가 운동을 정하고, 로런츠 변환은 운동을 운동으로 보낸다.
requires: [open-set-in-metric-space, electromagnetic-field, inertial-observer, proper-time, lorentz-boost, minkowski-form, interval, standard-inner-product, four-momentum, orthochronous-lorentz-group, four-acceleration, electromagnetic-field-invariants, curves-and-mean-value-inequality, intermediate-value-theorem, cross-product, rules-for-k-times-continuously-differentiable-maps, system-of-first-order-equations, continuously-differentiable-maps-are-locally-lipschitz, maximal-solution, global-existence-under-linear-growth, lorentz-invariance-of-maxwell-equations, transformation-of-electric-and-magnetic-fields]
sources:
  - ref: zakamska-special-relativity
    loc: "8.1절, 식 (8.2)–(8.5), p.80–81; 8.2절, 식 (8.6)–(8.7), p.81; 식 (8.11)–(8.12), p.82; Problem 8.2, p.83; 9.1절, 식 (9.1)–(9.2), p.89; 9.2절, 식 (9.5), p.90; 식 (9.10)–(9.11), p.92"
    checked: original
    note: "출처의 (8.11)–(8.12)가 이 항목의 (2)의 두 식이고 (9.11)이 이 항목의 정의의 식이다. 출처는 힘의 법칙을 실험의 결과로 받아들인다. 이 항목도 정의로 둔다. 출처는 단위 두 벌(cgs, MKS)을 함께 적으며, 이 항목은 c = 1 로 쓴다. 반례 '가속도는 힘과 나란하지 않을 수 있다'는 (8.4)와 그 뒤의 설명(p.81)과 같은 대상이고, (8.4)에 로런츠 힘을 넣으면 (2)의 (다)이다. 예시 '시간에 따라 변하지 않는 퍼텐셜과 에너지'는 퍼텐셜의 차로 나중의 에너지를 구하는 Problem 8.2 와 같은 발상이다. 확인 질문 '자기장만 있는 곳에서 입자의 빠르기는 어떻게 변하는가?'의 답은 자기장의 힘이 일을 하지 않는다는 p.82 의 말과 같다."
  - ref: chin-constant-electromagnetic-field
    loc: "1절, 식 (1.1), p.1"
    checked: original
    note: "출처의 (1.1)이 이 항목의 방정식이다. 전하가 음수인 입자에 대해 적혀 있다."
  - ref: physlib-relativity
    loc: "PhyslibAlpha/Relativity/Special/ChargedParticle/EquationOfMotion.lean:99, 115, 123, 150, 156"
    checked: original
    note: "출처는 위치와 운동량의 함수로 운동을 정의하고(IsRelativisticTrajectory), 속력이 빛의 빠르기보다 작은 것(99행)과 운동에너지의 변화율(115행, 123행), 자기장만 있을 때 로런츠 인자와 속력의 보존(150행, 156행)을 보인다. 이 항목은 고유시간으로 매긴 세계선으로 정의하고 (2)에서 시각으로 쓴 꼴과 맞춘다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
공간의 차원은 $3$이고 $U$는 $\mathbb{R}^{1+3}$의 [[open-set-in-metric-space|열린집합]], $F$는 $U$ 위의 연속인 전자기장이며 $E$, $B$와 행렬 $\widehat{F}$는 [[electromagnetic-field|전자기장]]의 것이다. $m > 0$과 $Q$는 실수이다. $m$을 **질량**, $Q$를 **전하**(charge)라 부른다. 4-속도는 [[inertial-observer|관성 관찰자와 4-속도]], 고유시간으로 매겨진 시간꼴 세계선은 [[proper-time|시간꼴 세계선과 고유시간]], $\gamma$는 [[lorentz-boost|로런츠 인자]], $\eta$와 $q$는 [[minkowski-form|민코프스키 공간]]의 것이다.

**로런츠 힘의 방정식.** $I$가 [[interval|구간]]이고 $z : I \to U$가 고유시간으로 매겨진 두 번 연속미분가능한 시간꼴 세계선이며 $u = z'$이라 하자. 모든 $\tau \in I$에서
$$
m\,u'(\tau) = Q\,\widehat{F}(z(\tau))\,u(\tau)
$$
일 때 $z$를 $F$ 속에서 질량이 $m$, 전하가 $Q$인 **입자의 운동**이라 한다. 이 식을 **로런츠 힘의 방정식**(Lorentz force equation)이라 한다. 이것은 물리의 법칙이므로 정의로 둔다. $F$는 미리 주어진 장이고, 입자 자신이 만드는 장이 입자에 주는 영향은 넣지 않는다.

다음이 성립한다.

1. (길이의 보존) $I$가 구간이고 곡선 $z : I \to U$가 두 번 연속미분가능하며 모든 $\tau \in I$에서 $mz''(\tau) = Q\widehat{F}(z(\tau))z'(\tau)$라 하자. $q(z'(\tau))$는 상수이다. 어떤 $\tau_0 \in I$에서 $z'(\tau_0)$이 4-속도이면 모든 $\tau$에서 $z'(\tau)$가 4-속도이고 $z$는 입자의 운동이다.
2. (시각으로 쓴 꼴) $J$가 구간이고 $\mathbf{x} : J \to \mathbb{R}^3$이 두 번 연속미분가능하며 모든 $t \in J$에서 $\lVert \mathbf{x}'(t) \rVert < 1$이고 $(t, \mathbf{x}(t)) \in U$라 하자. $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이다. $\mathbf{v} = \mathbf{x}'$, $\gamma = (1 - \lVert \mathbf{v} \rVert^2)^{-1/2}$으로 쓰고 $E$와 $B$는 $(t, \mathbf{x}(t))$에서의 값이라 하자. 다음 셋은 서로 같은 말이다.
   - (가) $(t, \mathbf{x}(t))$를 고유시간으로 다시 매긴 세계선은 질량이 $m$, 전하가 $Q$인 입자의 운동이다.
   - (나) $J$에서 $(m\gamma\mathbf{v})' = Q(E + \mathbf{v} \times B)$이다.
   - (다) $J$에서
     $$
     \begin{aligned}
     m\gamma\,\mathbf{v}' = Q\bigl(&E + \mathbf{v} \times B \\
     &- \langle E, \mathbf{v} \rangle\mathbf{v}\bigr)
     \end{aligned}
     $$
     이다.

   이때 $(m\gamma)' = Q\langle E, \mathbf{v} \rangle$도 성립한다. $m\gamma\mathbf{v}$와 $m\gamma$는 표준 관찰자가 재는 입자의 [[four-momentum|운동량과 에너지]]이다.
3. (존재와 유일) $F$가 연속미분가능하고 $p \in U$, $w$가 4-속도, $\tau_0$이 실수라 하자. $z(\tau_0) = p$, $z'(\tau_0) = w$인 입자의 운동 $z : I \to U$로서, 같은 조건을 만족하는 모든 운동이 $z$의 제한인 것이 꼭 하나 있다. 그 정의역 $I$는 최댓값도 최솟값도 갖지 않는 구간이다.
4. (모든 고유시간) $U = \mathbb{R}^{1+3}$이고 $F$가 연속미분가능하며 $\lVert E \rVert$와 $\lVert B \rVert$가 유계이면 (3)의 $I$는 $\mathbb{R}$이다.
5. (로런츠 변환) $\Lambda \in \operatorname{O}^{+}(1, 3)$([[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]), $c \in \mathbb{R}^{1+3}$이고 $f(x) = \Lambda x + c$라 하자. $z : I \to U$가 $F$ 속의 입자의 운동인 것은 정확히 $f^{-1} \circ z$가 $f^*F$ 속에서 질량과 전하가 같은 입자의 운동일 때이다.
6. (고유가속도) $z$가 입자의 운동이면 $\tau$에서의 [[four-acceleration|고유가속도]]는 $\frac{|Q|}{m}\lVert E_*\rVert$이다. $E_*$는 관찰자 $u(\tau)$가 $z(\tau)$에서 [[electromagnetic-field-invariants|재는 전기장]]이다. 특히 $Q = 0$인 입자의 운동은 $z(\tau) = p + \tau w$($w$는 4-속도) 꼴이다.
:::

:::english
The dimension of space is $3$, $U$ is an open subset of $\mathbb{R}^{1+3}$, $F$ is a continuous electromagnetic field on $U$, and $E$, $B$ and the matrix $\widehat{F}$ are those of the electromagnetic field. Let $m > 0$ and $Q$ be real numbers. We call $m$ the **mass** and $Q$ the **charge**. Four-velocities, timelike world lines parametrized by proper time, the Lorentz factor $\gamma$ and the forms $\eta$ and $q$ are as before.

**The Lorentz force equation.** Let $I$ be an interval, let $z : I \to U$ be a twice continuously differentiable timelike world line parametrized by proper time, and let $u = z'$. If
$$
m\,u'(\tau) = Q\,\widehat{F}(z(\tau))\,u(\tau)
$$
for all $\tau \in I$, then $z$ is called a **motion of a particle** of mass $m$ and charge $Q$ in $F$. This equation is called the **Lorentz force equation**. It is a law of physics, so we take it as a definition. $F$ is a field given in advance, and the influence on the particle of the field produced by the particle itself is not included.

The following hold.

1. (Conservation of length) Let $I$ be an interval and let $z : I \to U$ be a twice continuously differentiable curve with $mz''(\tau) = Q\widehat{F}(z(\tau))z'(\tau)$ for all $\tau \in I$. Then $q(z'(\tau))$ is constant. If $z'(\tau_0)$ is a four-velocity for some $\tau_0 \in I$, then $z'(\tau)$ is a four-velocity for every $\tau$ and $z$ is a motion of a particle.
2. (In terms of time) Let $J$ be an interval and let $\mathbf{x} : J \to \mathbb{R}^3$ be twice continuously differentiable with $\lVert \mathbf{x}'(t) \rVert < 1$ and $(t, \mathbf{x}(t)) \in U$ for all $t \in J$. Write $\mathbf{v} = \mathbf{x}'$ and $\gamma = (1 - \lVert \mathbf{v} \rVert^2)^{-1/2}$, and let $E$ and $B$ be the values at $(t, \mathbf{x}(t))$. The following three statements are equivalent.
   - (a) The world line $(t, \mathbf{x}(t))$, reparametrized by proper time, is a motion of a particle of mass $m$ and charge $Q$.
   - (b) $(m\gamma\mathbf{v})' = Q(E + \mathbf{v} \times B)$ on $J$.
   - (c) On $J$,
     $$
     \begin{aligned}
     m\gamma\,\mathbf{v}' = Q\bigl(&E + \mathbf{v} \times B \\
     &- \langle E, \mathbf{v} \rangle\mathbf{v}\bigr) .
     \end{aligned}
     $$

   In this case $(m\gamma)' = Q\langle E, \mathbf{v} \rangle$ also holds. $m\gamma\mathbf{v}$ and $m\gamma$ are the momentum and the energy of the particle measured by the standard observer.
3. (Existence and uniqueness) Let $F$ be continuously differentiable, $p \in U$, $w$ a four-velocity and $\tau_0$ a real number. There is exactly one motion $z : I \to U$ of a particle with $z(\tau_0) = p$ and $z'(\tau_0) = w$ such that every motion satisfying the same conditions is a restriction of $z$. Its domain $I$ is an interval with neither a maximum nor a minimum.
4. (For all proper times) If $U = \mathbb{R}^{1+3}$, $F$ is continuously differentiable, and $\lVert E \rVert$ and $\lVert B \rVert$ are bounded, then the interval $I$ in (3) is $\mathbb{R}$.
5. (Lorentz transformations) Let $\Lambda \in \operatorname{O}^{+}(1, 3)$, $c \in \mathbb{R}^{1+3}$ and $f(x) = \Lambda x + c$. Then $z : I \to U$ is a motion of a particle in $F$ if and only if $f^{-1} \circ z$ is a motion of a particle with the same mass and charge in $f^*F$.
6. (Proper acceleration) If $z$ is a motion of a particle, its proper acceleration at $\tau$ is $\frac{|Q|}{m}\lVert E_*\rVert$, where $E_*$ is the electric field measured at $z(\tau)$ by the observer $u(\tau)$. In particular, every motion of a particle with $Q = 0$ has the form $z(\tau) = p + \tau w$ with a four-velocity $w$.
:::

## 직관

가만히 있는 전하는 전기장의 $Q$배만큼 힘을 받습니다. 이 말을 입자가 순간순간 멈춰 보이는 관찰자에게 맡기면 법칙이 정해집니다. 4-속도가 $u$인 입자에게 전기장은 $\widehat{F}u$이므로 $mu' = Q\widehat{F}u$입니다. 움직이는 전하가 자기장에서 받는 힘 $Q\mathbf{v} \times B$는 따로 넣은 것이 아니라 이 식을 표준 관찰자의 좌표로 풀 때 나옵니다.

4-가속도는 4-속도와 직교해야 합니다. 아무 힘이나 오른쪽에 적으면 이 조건을 어길 수 있지만, $\eta(\widehat{F}u, u) = F(u, u) = 0$이므로 로런츠 힘은 언제나 지킵니다. 그래서 처음에 빛보다 느린 입자는 끝까지 빛보다 느립니다.

(2)의 (나)는 뉴턴의 식과 닮았습니다. 다른 것은 운동량이 $m\mathbf{v}$가 아니라 $m\gamma\mathbf{v}$라는 점뿐입니다. 힘이 하는 일은 $Q\langle E, \mathbf{v} \rangle$이고 자기장은 여기에 나오지 않습니다. 자기장은 방향만 틀고 에너지를 바꾸지 않습니다.

## 증명

:::idea
위치와 4-속도를 묶으면 $\mathbb{R}^8$의 1계 미분방정식이 된다. 행렬 $\widehat{F}$가 $\eta$에 대해 반대칭이라는 것이 4-속도의 조건을 지켜 준다.
:::

:::hint
$q(z')$을 미분하면 $2\eta(z'', z')$입니다.
:::

:::hint
(2)에서는 $\tau$에 대한 미분이 $t$에 대한 미분의 $\gamma$배라는 것을 씁니다. 에너지의 식은 운동량의 식과 $(m\gamma)^2 = m^2 + \lVert m\gamma\mathbf{v} \rVert^2$에서 나옵니다.
:::

:::hint
(4)에서는 $\lVert \widehat{F}(x)u \rVert$를 $\lVert u \rVert$의 상수배로 누릅니다.
:::

:::proof
$\kappa = Q/m$으로 쓴다. "장의 ($k$)"는 [[electromagnetic-field|전자기장은 2-형식이다]]의 번호이다.

**(1)의 증명.** $\eta$는 쌍선형이므로 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)에 의해
$$
\begin{aligned}
\bigl(q(z')\bigr)' &= 2\eta(z'', z') \\
&= 2\kappa\,\eta(\widehat{F}(z)z', z') = 0
\end{aligned}
$$
이다(장의 (3)). $z'(\tau_0)$이 4-속도이면 모든 $\tau$에서 $q(z'(\tau)) = -1$이고 $z'(\tau)$의 시간 성분의 제곱은 $1$ 이상이다. 시간 성분은 연속이고 $\tau_0$에서 양수이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 늘 양수이다. 따라서 $z'(\tau)$는 4-속도이다.

**(2)의 증명.** $(t, \mathbf{x}(t))$는 시간꼴 세계선이고([[proper-time|시간꼴 세계선과 고유시간]]의 (2)의 (ii)), 고유시간으로 다시 매긴 $z$는 두 번 연속미분가능하며 $u = \gamma(1, \mathbf{v})$이다(같은 항목의 (4)의 (i)). $t$를 $\tau$의 함수로 보면 그 도함수는 $u$의 시간 성분 $\gamma$이므로, $t$의 함수를 $\tau$로 미분한 것은 $t$로 미분한 것의 $\gamma$배이다. 장의 (4)의 (ii)에 의해 (가)는
$$
\begin{aligned}
&m\gamma\bigl(\gamma',\ (\gamma\mathbf{v})'\bigr) \\
&\ = Q\gamma\bigl(\langle E, \mathbf{v} \rangle,\ E + \mathbf{v} \times B\bigr)
\end{aligned}
$$
와 같다. 프라임은 $t$에 대한 미분이다. $\gamma > 0$으로 나누면 (나)와 $(m\gamma)' = Q\langle E, \mathbf{v} \rangle$이 함께 성립하는 것과 같다.

(나)만 성립해도 뒤의 식이 따라 나온다. $\mathbf{p} = m\gamma\mathbf{v}$라 하면 $(m\gamma)^2 = m^2 + \lVert \mathbf{p} \rVert^2$이고, 미분하면 $m\gamma\,(m\gamma)' = \langle \mathbf{p}, \mathbf{p}' \rangle$이다. $m\gamma$로 나누면
$$
\begin{aligned}
(m\gamma)' &= \langle \mathbf{v}, \mathbf{p}' \rangle \\
&= Q\langle \mathbf{v}, E + \mathbf{v} \times B \rangle \\
&= Q\langle E, \mathbf{v} \rangle
\end{aligned}
$$
이다([[cross-product|외적]]의 (3)). 따라서 (가)와 (나)는 같은 말이다.

$(m\gamma\mathbf{v})' = m\gamma\mathbf{v}' + (m\gamma)'\mathbf{v}$이므로 (나)이면 (다)이다. (다)이면 $\mathbf{v}$와 내적하여
$$
m\gamma\langle \mathbf{v}, \mathbf{v}' \rangle = Q\langle E, \mathbf{v} \rangle\bigl(1 - \lVert \mathbf{v} \rVert^2\bigr)
$$
이고, $\gamma' = \gamma^3\langle \mathbf{v}, \mathbf{v}' \rangle$이므로 $\gamma^2(1 - \lVert \mathbf{v} \rVert^2) = 1$에 의해 $(m\gamma)' = Q\langle E, \mathbf{v} \rangle$이다. 이것을 (다)와 더하면 (나)이다. 마지막 말은 [[four-momentum|4-운동량, 에너지와 질량]]의 (2)를 $P = mu$에 쓴 것이다.

**(3)의 증명.** $W = U \times \mathbb{R}^{1+3}$은 $\mathbb{R}^8$의 열린집합이고
$$
G(x, y) = \bigl(y,\ \kappa\widehat{F}(x)y\bigr)
$$
로 정한 $G : W \to \mathbb{R}^8$의 성분은 좌표와 $E$, $B$의 성분의 곱과 합이므로 연속미분가능하다(장의 (1), [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (2), (5)). $\zeta = (z, y)$가 $\zeta' = G(\zeta)$의 해인 것은 정확히 $y = z'$이고 $mz'' = Q\widehat{F}(z)z'$일 때이고, 해는 연속미분가능하므로([[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 (2)의 (iii)) $z$는 두 번 연속미분가능하다. (1)에 의해 초깃값 $(p, w)$에서 이 방정식의 해와 입자의 운동은 같은 것이다.

[[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (3)에 의해 $\mathbb{R} \times W$ 위의 이 방정식은 상태 변수에 대하여 국소 립시츠이다. [[maximal-solution|최대 해]]의 (1)–(3)에 의해 최대 해가 꼭 하나 있고, 모든 해는 그 제한이며, 최대 구간은 최댓값도 최솟값도 갖지 않는다.

**(4)의 증명.** $\lVert E \rVert \le M$, $\lVert B \rVert \le M$이라 하자. 장의 (2)와 [[cross-product|외적]]의 (4)에 의해 $y = (y_0, \mathbf{y})$에서
$$
\begin{aligned}
\lVert \widehat{F}(x)y \rVert &\le |\langle E, \mathbf{y} \rangle| + |y_0|\lVert E \rVert \\
&\quad + \lVert \mathbf{y} \times B \rVert \\
&\le 3M\lVert y \rVert
\end{aligned}
$$
이므로 $\lVert G(x, y) \rVert \le (1 + 3|\kappa|M)\lVert (x, y) \rVert$이다. [[global-existence-under-linear-growth|선형 증가 조건과 전역 존재]]의 (1)에 의해 최대 구간은 $\mathbb{R}$이다.

**(5)의 증명.** $\tilde{z} = f^{-1} \circ z = \Lambda^{-1}(z - c)$라 하자. $\Lambda^{-1} \in \operatorname{O}^{+}(1, 3)$이므로 $\tilde{z}$가 고유시간으로 매겨진 시간꼴 세계선인 것은 정확히 $z$가 그럴 때이다. $\tilde{u} = \Lambda^{-1}u$이고 [[lorentz-invariance-of-maxwell-equations|맥스웰 방정식의 로런츠 불변성]]의 (1)에 의해
$$
\begin{aligned}
\widehat{f^*F}(\tilde{z})\tilde{u} &= \Lambda^{-1}\widehat{F}(z)\Lambda\Lambda^{-1}u \\
&= \Lambda^{-1}\widehat{F}(z)u
\end{aligned}
$$
이다. $m\tilde{u}' = \Lambda^{-1}(mu')$이므로 한 식은 다른 식에 가역행렬을 곱한 것이다.

**(6)의 증명.** 4-가속도는 $a = u' = \kappa\widehat{F}(z)u$이다. [[transformation-of-electric-and-magnetic-fields|전기장과 자기장의 변환]]의 (1)에 의해 $\widehat{F}(z)u = L_u(0, E_*)$이고 $L_u$는 $q$를 보존하므로 $q(a) = \kappa^2\lVert E_* \rVert^2$이다. $Q = 0$이면 고유가속도가 늘 $0$이므로 [[four-acceleration|4-가속도와 고유가속도]]의 (3)을 쓴다.
:::

## 예시와 반례

:::example[시간에 따라 변하지 않는 퍼텐셜과 에너지]
$F$의 전기장이 $E(t, \mathbf{x}) = -\operatorname{grad} \phi(\mathbf{x})$이고 $\phi$가 두 번 연속미분가능하다고 합시다. 자기장은 무엇이든 됩니다. (2)에 의해
$$
\begin{aligned}
&\bigl(m\gamma + Q\phi(\mathbf{x}(t))\bigr)' \\
&\ = Q\langle E, \mathbf{v} \rangle + Q\langle \operatorname{grad} \phi, \mathbf{v} \rangle \\
&\ = 0
\end{aligned}
$$
이므로 $m\gamma + Q\phi$는 운동을 따라 일정합니다. 정지해 있던 입자가 $Q\phi$가 $m$만큼 낮은 곳에 이르면 $\gamma = 2$이고 속력은 $\frac{\sqrt{3}}{2}$입니다. 장의 모양도 지나온 길도 몰라도 됩니다.
:::

:::counterexample[가속도는 힘과 나란하지 않을 수 있다]
$B = 0$, $E = (1, 0, 0)$이고 어떤 순간에 $\mathbf{v} = (\frac{1}{2}, \frac{1}{2}, 0)$이라 합시다. $Q = m = 1$이면 힘은 $(1, 0, 0)$이지만 (2)의 (다)에 의해 $\gamma\mathbf{v}' = (\frac{3}{4}, -\frac{1}{4}, 0)$입니다. 힘을 받지 않는 둘째 축 방향의 속도가 줄어듭니다. 그 방향의 운동량은 그대로인데 $\gamma$가 커지기 때문입니다.
:::

:::counterexample[장이 유계가 아니면 유한한 고유시간에 끝날 수 있다]
$\mathbb{R}^{1+3}$에서 $E = (x_1, 0, 0)$, $B = 0$이고 $Q = m = 1$이라 합시다. $-\frac{\pi}{2} < \tau < \frac{\pi}{2}$에서
$$
z(\tau) = \Bigl(\frac{2\sin\tau}{\cos\tau} - \tau,\ \frac{2}{\cos\tau},\ 0,\ 0\Bigr)
$$
로 두면 $u_0 = \frac{2}{\cos^2\tau} - 1$, $u_1 = \frac{2\sin\tau}{\cos^2\tau}$이고 $u_0^2 - u_1^2 = 1$입니다. 미분하면 $u_0' = z_1u_1$, $u_1' = z_1u_0$이므로 이것은 $z_1 = 2$인 곳에 정지해 있다가 출발하는 입자의 운동입니다. $\tau$가 $\frac{\pi}{2}$에 가까워지면 $z_1$이 한없이 커지므로 이 운동은 더 이을 수 없습니다. 표준 관찰자의 시각 $z_0$도 한없이 커지므로, 표준 관찰자에게는 끝나지 않는 운동입니다. 장은 얼마든지 여러 번 미분할 수 있지만 (4)의 유계라는 조건이 빠져 있습니다.
:::

:::counterexample[공간을 가로막는 구멍]
$U = \mathbb{R}^{1+3} - \{(1, 0, 0, 0)\}$이고 $F = 0$이면 $z(0) = 0$, $z'(0) = e_0$인 운동은 $z(\tau) = \tau e_0$이고 $\tau < 1$에서만 정해집니다. 장이 유계여도 $U$가 시공간 전체가 아니면 (4)의 결론이 성립하지 않을 수 있습니다.
:::

## 확인 질문

:::check[자기장만 있는 곳에서 입자의 빠르기는 어떻게 변하는가?]
$E = 0$이면 (2)에 의해 $(m\gamma)' = 0$이므로 $\gamma$가 일정하고 빠르기도 일정합니다. 자기장이 시각이나 위치에 따라 달라도 그렇습니다. 방향은 바뀔 수 있습니다.
:::

:::check[질량과 전하를 모두 두 배로 하면 운동이 달라지는가?]
달라지지 않습니다. 방정식에는 비 $Q/m$만 나오므로 처음 위치와 4-속도가 같으면 (3)에 의해 같은 운동입니다. 운동량과 에너지는 두 배가 됩니다.
:::
