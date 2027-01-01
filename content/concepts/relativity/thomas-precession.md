---
title: 회전하지 않는 틀과 토머스 세차
title_en: Nonrotating Frames and Thomas Precession
aliases: [토머스 세차, 페르미–워커 수송, 회전하지 않는 틀, Thomas precession, Fermi–Walker transport, nonrotating frame]
kind: theorem
field: relativity
msc: ["83A05", "34A30"]
level: undergrad
summary: 가속하는 세계선을 따라 공간의 벡터를 돌리지 않고 옮기는 방법을 정하고, 그것이 선형 미분방정식의 해로 꼭 하나 있음을 보인다. 표준 관찰자에서 부스트한 좌표축을 기준으로 보면 이 벡터는 천천히 돈다. 일정한 속력의 원운동에서 그 각속도를 구한다.
requires: [minkowski-form, subspaces-of-minkowski-space, pseudo-orthonormal-basis, lorentz-boost, proper-time, four-acceleration, linear-system-existence-and-uniqueness, curves-and-mean-value-inequality, derivative-and-monotonicity, cross-product, rotation-about-an-axis, derivatives-of-cosine-and-sine, chain-rule, standard-inner-product, interval, uniformly-accelerated-motion]
proof: full
sources:
  - ref: odonnell-visser-wigner-rotation
    loc: "2.1.2절, p.6; 3.2.2절 식 (7)–(8), p.10; 3.3.2절 식 (24)–(26)과 각주 4, p.14"
    checked: original
    note: "출처는 작은 부스트를 잇달아 할 때의 토머스 회전의 비율로 세차를 정한다. 원운동의 (8)은 크기만 적고, (25)와 (26)은 속도와 가속도의 외적으로 적은 벡터의 식이다. (4)의 크기 γ − 1 과 각속도의 곱은 출처의 (25)와 같다. 출처는 (25)를 다른 관점에서 얻는 식이라 하고 자기 결과로는 (26)을 적는다. (3)의 각속도를 표준 관찰자의 시간에 대한 것으로 고치면 (25)와 크기가 같고 부호가 반대이다. 이 항목은 표준 관찰자에서 부스트한 축을 기준으로 삼아 부호를 정한다."
  - ref: giulini-algebraic-geometric-structures-sr
    loc: "4.6절, 식 (88), p.27"
    checked: original
    note: "출처는 자이로스코프의 회전축이 세계선을 따라 페르미–워커 도함수가 0 이 되게 옮겨진다고 적는다. u 에 직교하는 벡터에서 그 조건이 이 항목의 정의이다. 같은 쪽에서 공간에서 주기적인 궤도를 한 바퀴 돌았을 때의 어긋남이 토머스 회전이라고 증명 없이 적는다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 $\eta$, 표기 $x = (x_0, \mathbf{x})$는 [[minkowski-form|민코프스키 공간]], $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]], $u^{\perp}$은 [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]], 부스트 $L_u$와 로런츠 인자는 [[lorentz-boost|로런츠 부스트]], 유사정규직교 기저는 [[pseudo-orthonormal-basis|유사정규직교 기저]]의 것이다. $I$는 [[interval|구간]]이고, $z : I \to \mathbb{R}^{1+n}$은 고유시간으로 매겨지고 두 번 연속미분가능한 [[proper-time|시간꼴 세계선]]이며, $u = z'$과 $a = u'$은 그 4-속도와 4-가속도이다([[four-acceleration|4-가속도와 고유가속도]]).

**회전하지 않는 벡터와 틀.** 연속미분가능한 곡선 $w : I \to \mathbb{R}^{1+n}$이 모든 $\tau \in I$에서 $w(\tau) \in u(\tau)^{\perp}$이고 $w'(\tau)$가 $u(\tau)$의 실수배일 때, $w$가 $z$를 따라 **회전하지 않는다**(nonrotating)고 한다. $f_1, \dots, f_n : I \to \mathbb{R}^{1+n}$이 모두 $z$를 따라 회전하지 않고 모든 $\tau$에서 $u(\tau), f_1(\tau), \dots, f_n(\tau)$가 유사정규직교 기저일 때, $f_1, \dots, f_n$을 $z$를 따르는 **회전하지 않는 틀**이라 한다.

1. (방정식) $\tau_0 \in I$라 하자. 연속미분가능한 곡선 $w : I \to \mathbb{R}^{1+n}$이 $z$를 따라 회전하지 않는 것은 정확히 $w(\tau_0) \in u(\tau_0)^{\perp}$이고 모든 $\tau \in I$에서
   $$
   w' = \eta(w, a)\,u - \eta(w, u)\,a
   $$
   일 때이다.
2. (존재와 유일성) $\tau_0 \in I$이고 $b \in u(\tau_0)^{\perp}$이면 $z$를 따라 회전하지 않고 $w(\tau_0) = b$인 $w$가 꼭 하나 있다. $w$, $\tilde{w}$가 회전하지 않으면 $\eta(w, \tilde{w})$는 상수이다. $u(\tau_0), b_1, \dots, b_n$이 유사정규직교 기저이면 $f_j(\tau_0) = b_j$인 회전하지 않는 틀 $f_1, \dots, f_n$이 꼭 하나 있다.
3. (부스트한 축에서 본 회전) 곡선 $w : I \to \mathbb{R}^{1+n}$이 모든 $\tau$에서 $w(\tau) \in u(\tau)^{\perp}$이면 $w = L_u(0, \mathbf{y})$인 곡선 $\mathbf{y} : I \to \mathbb{R}^n$이 꼭 하나 있다. 이때 $w$가 연속미분가능하고 $z$를 따라 회전하지 않는 것은 정확히 $\mathbf{y}$가 연속미분가능하고 모든 $\tau \in I$에서
   $$
   \mathbf{y}' = \frac{\langle \mathbf{u}', \mathbf{y} \rangle\mathbf{u} - \langle \mathbf{u}, \mathbf{y} \rangle\mathbf{u}'}{1 + u_0}
   $$
   일 때이다. $n = 3$이면 이 식은 [[cross-product|외적]]으로
   $$
   \begin{aligned}
   &\mathbf{y}' = \boldsymbol{\omega} \times \mathbf{y}, \\
   &\boldsymbol{\omega} = -\frac{\mathbf{u} \times \mathbf{u}'}{1 + u_0}
   \end{aligned}
   $$
   이다. 모든 $\tau$에서 $\mathbf{u}(\tau)$와 $\mathbf{u}'(\tau)$가 일차종속이면 $\mathbf{y}$는 상수이다.
4. (원운동의 **토머스 세차**, Thomas precession) $n = 3$이고 $r > 0$, $\Omega > 0$, $v = r\Omega < 1$, $\gamma = 1/\sqrt{1 - v^2}$이라 하자. 시각 $t$에서 $(r\cos(\Omega t), r\sin(\Omega t), 0)$에 있는 점의 세계선, 곧
   $$
   \begin{aligned}
   z(\tau) = \bigl(&\gamma\tau,\ r\cos(\Omega\gamma\tau), \\
   &r\sin(\Omega\gamma\tau),\ 0\bigr)
   \end{aligned}
   $$
   인 $z : \mathbb{R} \to \mathbb{R}^{1+3}$은 고유시간으로 매겨져 있다. $w = L_u(0, \mathbf{y})$가 $z$를 따라 회전하지 않으면, 시각 $t = \gamma\tau$에서
   $$
   \begin{aligned}
   &\mathbf{y}(\tau) \\
   &\quad = \operatorname{Rot}\bigl(\mathbf{e}_3, -(\gamma - 1)\Omega t\bigr)\mathbf{y}(0)
   \end{aligned}
   $$
   이다. $\operatorname{Rot}$은 [[rotation-about-an-axis|축과 각으로 정한 회전]]이다. 곧 부스트한 축에서 보면 $w$는 원운동과 반대쪽으로, 표준 관찰자의 시간마다 각 $(\gamma - 1)\Omega$만큼 돈다. 한 바퀴를 돌아 $u$가 처음 값으로 돌아오는 시각 $t = 2\pi/\Omega$에서 그 각은 $-2\pi(\gamma - 1)$이다.
:::

:::english
Let $n$ be a natural number, and let $\eta$, $x = (x_0, \mathbf{x})$, $u^{\perp}$, the boost $L_u$, Lorentz factors and pseudo-orthonormal bases be as before. Let $I$ be an interval and let $z : I \to \mathbb{R}^{1+n}$ be a timelike world line that is parametrized by proper time and twice continuously differentiable, with four-velocity $u = z'$ and four-acceleration $a = u'$.

**Nonrotating vectors and frames.** A continuously differentiable curve $w : I \to \mathbb{R}^{1+n}$ is called **nonrotating** along $z$ if $w(\tau) \in u(\tau)^{\perp}$ and $w'(\tau)$ is a real multiple of $u(\tau)$ for every $\tau \in I$. If $f_1, \dots, f_n : I \to \mathbb{R}^{1+n}$ are all nonrotating along $z$ and $u(\tau), f_1(\tau), \dots, f_n(\tau)$ is a pseudo-orthonormal basis for every $\tau$, then $f_1, \dots, f_n$ is called a **nonrotating frame** along $z$.

1. (Equation) Let $\tau_0 \in I$. A continuously differentiable curve $w : I \to \mathbb{R}^{1+n}$ is nonrotating along $z$ if and only if $w(\tau_0) \in u(\tau_0)^{\perp}$ and
   $$
   w' = \eta(w, a)\,u - \eta(w, u)\,a
   $$
   for every $\tau \in I$.
2. (Existence and uniqueness) If $\tau_0 \in I$ and $b \in u(\tau_0)^{\perp}$, there is exactly one $w$ that is nonrotating along $z$ and satisfies $w(\tau_0) = b$. If $w$ and $\tilde{w}$ are nonrotating, then $\eta(w, \tilde{w})$ is constant. If $u(\tau_0), b_1, \dots, b_n$ is a pseudo-orthonormal basis, there is exactly one nonrotating frame $f_1, \dots, f_n$ with $f_j(\tau_0) = b_j$.
3. (Rotation relative to the boosted axes) If a curve $w : I \to \mathbb{R}^{1+n}$ satisfies $w(\tau) \in u(\tau)^{\perp}$ for every $\tau$, there is exactly one curve $\mathbf{y} : I \to \mathbb{R}^n$ with $w = L_u(0, \mathbf{y})$. Then $w$ is continuously differentiable and nonrotating along $z$ if and only if $\mathbf{y}$ is continuously differentiable and
   $$
   \mathbf{y}' = \frac{\langle \mathbf{u}', \mathbf{y} \rangle\mathbf{u} - \langle \mathbf{u}, \mathbf{y} \rangle\mathbf{u}'}{1 + u_0}
   $$
   for every $\tau \in I$. For $n = 3$ this equation is, in terms of the cross product,
   $$
   \begin{aligned}
   &\mathbf{y}' = \boldsymbol{\omega} \times \mathbf{y}, \\
   &\boldsymbol{\omega} = -\frac{\mathbf{u} \times \mathbf{u}'}{1 + u_0} .
   \end{aligned}
   $$
   If $\mathbf{u}(\tau)$ and $\mathbf{u}'(\tau)$ are linearly dependent for every $\tau$, then $\mathbf{y}$ is constant.
4. (**Thomas precession** of circular motion) Let $n = 3$, $r > 0$, $\Omega > 0$, $v = r\Omega < 1$ and $\gamma = 1/\sqrt{1 - v^2}$. The world line of the point that is at $(r\cos(\Omega t), r\sin(\Omega t), 0)$ at time $t$, that is $z : \mathbb{R} \to \mathbb{R}^{1+3}$ with
   $$
   \begin{aligned}
   z(\tau) = \bigl(&\gamma\tau,\ r\cos(\Omega\gamma\tau), \\
   &r\sin(\Omega\gamma\tau),\ 0\bigr),
   \end{aligned}
   $$
   is parametrized by proper time. If $w = L_u(0, \mathbf{y})$ is nonrotating along $z$, then at time $t = \gamma\tau$
   $$
   \begin{aligned}
   &\mathbf{y}(\tau) \\
   &\quad = \operatorname{Rot}\bigl(\mathbf{e}_3, -(\gamma - 1)\Omega t\bigr)\mathbf{y}(0) ,
   \end{aligned}
   $$
   where $\operatorname{Rot}$ is the rotation with given axis and angle. Thus, seen from the boosted axes, $w$ turns in the direction opposite to the circular motion, by the angle $(\gamma - 1)\Omega$ per unit of time of the standard observer. At the time $t = 2\pi/\Omega$, when $u$ returns to its initial value after one revolution, the angle is $-2\pi(\gamma - 1)$.
:::

## 직관

돌고 있는 팽이를 하나 들고 달린다고 합시다. 아무도 비틀지 않으면 팽이의 축은 "그대로" 있어야 합니다. 그런데 축은 늘 나의 공간 $u^{\perp}$ 안의 벡터여야 하고, 가속하면 $u^{\perp}$ 자체가 기울어집니다. 그래서 축도 바뀌어야 합니다. 꼭 필요한 만큼만, 곧 나의 공간 안에서는 바뀌지 않고 $u$ 쪽으로만 바뀌게 한 것이 회전하지 않는 벡터입니다. 이 정의를 팽이의 축의 모형으로 삼습니다. 실제 팽이가 그렇게 움직인다는 것은 여기서 증명하는 일이 아닙니다.

기준으로 쓸 만한 축이 하나 더 있습니다. 표준 관찰자의 좌표축을 그때그때 $L_u$로 부스트한 것입니다. 직선으로만 가속하면 둘은 어긋나지 않습니다. 방향을 바꾸며 달리면 어긋날 수 있습니다. 조금 다른 방향의 부스트를 잇달아 할 때마다 작은 [[thomas-rotation|토머스 회전]]이 생기고, 그것이 쌓여 세차가 됩니다.

## 증명

:::idea
(1)에서는 $w \perp u$를 미분해 $w'$의 $u$ 쪽 계수를 알아낸다. (3)에서는 $\mathbf{y}$의 방정식을 만족하는 $\mathbf{y}$에서 $w'$을 직접 계산해 $u$의 실수배임을 보이고, 거꾸로는 해의 유일성으로 끝낸다.
:::

:::hint
$u$ 자신도 (1)의 방정식을 만족하는가?
:::

:::hint
(3)에서 $s = \langle \mathbf{u}, \mathbf{y} \rangle$로 두면 $w = (s, \mathbf{y} + \frac{s}{1 + u_0}\mathbf{u})$이다. $\lVert \mathbf{u} \rVert^2 = (u_0 - 1)(u_0 + 1)$을 써라.
:::

:::proof
"연립방정식의 ($k$)"는 [[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]의 번호이다. $\eta(u, u) = -1$, $\eta(u, a) = 0$이고([[four-acceleration|4-가속도와 고유가속도]]의 (1)), $\eta$와 내적의 미분에는 곱의 규칙이 성립한다([[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)).

**(1)의 증명.** $w$가 회전하지 않고 $w' = cu$라 하자. $\eta(w, u) = 0$을 미분하면 $-c + \eta(w, a) = 0$이므로 $c = \eta(w, a)$이고, $\eta(w, u) = 0$이므로 적은 방정식이 성립한다. 거꾸로 $w$와 $\tilde{w}$가 둘 다 방정식을 만족하면
$$
\begin{aligned}
\eta(w, \tilde{w})' &= \eta(w, a)\eta(u, \tilde{w}) \\
&\quad - \eta(w, u)\eta(a, \tilde{w}) \\
&\quad + \eta(\tilde{w}, a)\eta(w, u) \\
&\quad - \eta(\tilde{w}, u)\eta(w, a) \\
&= 0
\end{aligned}
$$
이므로 $\eta(w, \tilde{w})$는 상수이다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)). $w = u$를 방정식의 오른쪽에 넣으면 $0 \cdot u + a = u'$이므로 $u$도 해이다. 그러므로 방정식을 만족하는 $w$에서 $\eta(w, u)$는 상수이고, $\tau_0$에서 $0$이면 늘 $0$이다. 그러면 $w' = \eta(w, a)u$이므로 $w$는 회전하지 않는다.

**(2)의 증명.** 방정식의 오른쪽은 $w$에 대해 선형이고, 그 행렬의 성분은 연속함수 $u$, $a$의 성분의 곱의 합이므로 연속이다. 연립방정식의 (2)의 (i)에 의해 $w(\tau_0) = b$인 해가 $I$ 전체에서 꼭 하나 있다. 해의 도함수는 연속이므로 (1)에 의해 회전하지 않는 벡터가 꼭 하나 있다. 둘째 문장은 (1)의 증명에서 보았다. $f_j$를 $f_j(\tau_0) = b_j$인 것으로 잡으면 $\eta(f_i, f_j)$는 상수이고 $\eta(u, f_j) = 0$이므로 모든 $\tau$에서 유사정규직교 기저이다.

**(3)의 증명.** $L_u$는 로런츠 변환이고 $L_ue_0 = u$이므로([[lorentz-boost|로런츠 부스트]]의 (3)) $w \in u^{\perp}$인 것은 $L_u^{-1}w \in e_0^{\perp}$, 곧 $L_u^{-1}w = (0, \mathbf{y})$인 것과 같다. $L_u$와 $L_u^{-1} = L_{(u_0, -\mathbf{u})}$의 성분은 연속미분가능하므로 $w$와 $\mathbf{y}$는 함께 연속미분가능하다.

먼저 $\mathbf{y}$가 적은 방정식을 만족한다고 하자. $k = 1 + u_0$, $s = \langle \mathbf{u}, \mathbf{y} \rangle$, $\sigma = \langle \mathbf{u}', \mathbf{y} \rangle$로 쓰면 $\mathbf{y}' = \frac{1}{k}(\sigma\mathbf{u} - s\mathbf{u}')$이다. $u_0^2 = 1 + \lVert \mathbf{u} \rVert^2$에서 $\lVert \mathbf{u} \rVert^2 = (u_0 - 1)k$이고 $\langle \mathbf{u}, \mathbf{u}' \rangle = u_0u_0'$이므로
$$
\begin{aligned}
s' &= \sigma + \langle \mathbf{u}, \mathbf{y}' \rangle \\
&= \sigma + \sigma(u_0 - 1) - \frac{s\,u_0u_0'}{k} \\
&= u_0\Bigl(\sigma - \frac{s\,u_0'}{k}\Bigr)
\end{aligned}
$$
이다. $c = \sigma - s u_0'/k$로 두면 $s' = cu_0$이다. $w = (s, \mathbf{y} + \frac{s}{k}\mathbf{u})$이므로 $w'$의 시간 성분은 $cu_0$이고, 공간 성분은
$$
\begin{aligned}
&\mathbf{y}' + \Bigl(\frac{s}{k}\Bigr)'\mathbf{u} + \frac{s}{k}\mathbf{u}' \\
&= \Bigl(\frac{\sigma}{k} + \frac{cu_0}{k} - \frac{s\,u_0'}{k^2}\Bigr)\mathbf{u} \\
&= \frac{c + cu_0}{k}\mathbf{u} = c\mathbf{u}
\end{aligned}
$$
이다. 곧 $w' = cu$이고 $w$는 회전하지 않는다.

거꾸로 $w = L_u(0, \mathbf{y})$가 회전하지 않는다고 하자. $\tau_0 \in I$를 잡는다. $\mathbf{y}$에 대한 방정식도 계수가 연속인 선형 연립 방정식이므로 $\tilde{\mathbf{y}}(\tau_0) = \mathbf{y}(\tau_0)$인 해 $\tilde{\mathbf{y}}$가 $I$ 위에 있다. 앞에서 보인 것에 의해 $\tilde{w} = L_u(0, \tilde{\mathbf{y}})$는 회전하지 않고 $\tilde{w}(\tau_0) = w(\tau_0)$이므로 (2)에 의해 $\tilde{w} = w$이고 $\tilde{\mathbf{y}} = \mathbf{y}$이다.

$n = 3$이면 $(\mathbf{u} \times \mathbf{u}') \times \mathbf{y} = \langle \mathbf{u}, \mathbf{y} \rangle\mathbf{u}' - \langle \mathbf{u}', \mathbf{y} \rangle\mathbf{u}$이므로(양쪽의 성분을 펼쳐 견준다) 둘째 꼴이 나온다. $\mathbf{u}$, $\mathbf{u}'$이 일차종속이면 하나가 다른 하나의 실수배이고, 방정식의 오른쪽의 분자에 넣으면 $\mathbf{0}$이므로 $\mathbf{y}' = \mathbf{0}$이다.

**(4)의 증명.** $\phi = \Omega\gamma\tau$, $\mathbf{g} = (\cos\phi, \sin\phi, 0)$, $\mathbf{h} = (-\sin\phi, \cos\phi, 0)$으로 쓰면 $\mathbf{g}' = \Omega\gamma\mathbf{h}$, $\mathbf{h}' = -\Omega\gamma\mathbf{g}$이고([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)과 [[chain-rule|연쇄법칙]])
$$
\begin{aligned}
u &= (\gamma, \gamma v\,\mathbf{h}), \\
\mathbf{u}' &= -\gamma^2 v\,\Omega\,\mathbf{g}
\end{aligned}
$$
이다. $q(u) = -\gamma^2(1 - v^2) = -1$이므로 $z$는 고유시간으로 매겨져 있다. $\mathbf{h} \times \mathbf{g} = -\mathbf{e}_3$이므로 $\mathbf{u} \times \mathbf{u}' = \gamma^3v^2\Omega\,\mathbf{e}_3$이고, $\gamma^2v^2 = \gamma^2 - 1$을 쓰면 (3)에 의해
$$
\begin{aligned}
\boldsymbol{\omega} &= -\frac{\gamma(\gamma^2 - 1)\Omega}{1 + \gamma}\mathbf{e}_3 \\
&= -\gamma(\gamma - 1)\Omega\,\mathbf{e}_3
\end{aligned}
$$
이다. $\kappa = -\gamma(\gamma - 1)\Omega$로 쓰면 $\mathbf{y}' = \kappa\,\mathbf{e}_3 \times \mathbf{y}$이다. $\operatorname{Rot}(\mathbf{e}_3, \kappa\tau)\mathbf{y}(0)$은 회전의 (7)의 행렬을 미분해 보면 같은 방정식을 만족하고 $\tau = 0$에서 $\mathbf{y}(0)$이므로, 연립방정식의 (2)의 (i)에 의해 $\mathbf{y}(\tau)$와 같다. $\kappa\tau = -(\gamma - 1)\Omega t$이다. $t = 2\pi/\Omega$이면 $\phi = 2\pi$이므로 $u$는 처음 값이고 각은 $-2\pi(\gamma - 1)$이다.
:::

## 예시와 반례

:::example[속력이 3/5 인 원운동]
$v = \frac{3}{5}$이면 $\gamma - 1 = \frac{1}{4}$입니다. 한 바퀴를 돌면 $\mathbf{y}$는 원운동과 반대쪽으로 $\frac{\pi}{2}$, 곧 직각만큼 돕니다. 처음에 $w = L_u(0, \mathbf{e}_1)$이었다면 한 바퀴 뒤에는 $L_u(0, -\mathbf{e}_2)$입니다. 세계선의 4-속도는 처음으로 돌아왔는데 회전하지 않는 벡터는 돌아오지 않았습니다.
:::

:::example[축 방향의 벡터]
원운동에서 $\mathbf{y}(0) = \mathbf{e}_3$이면 회전이 $\mathbf{e}_3$을 고정하므로 $\mathbf{y}$는 상수이고 $w = (0, \mathbf{e}_3)$도 상수입니다. 세차는 궤도의 평면에 놓인 성분에만 나타납니다.
:::

:::counterexample[한 바퀴 뒤에 제자리로 돌아온다고 세차가 없는 것은 아니다]
$v = \frac{\sqrt{3}}{2}$이면 $\gamma = 2$이고 한 바퀴의 각은 $-2\pi$입니다. 모든 회전하지 않는 벡터가 한 바퀴 뒤에 처음 값으로 돌아옵니다. 그러나 반 바퀴에서는 $\mathbf{y}$가 $-\pi$만큼 돌아 있습니다.
:::

:::counterexample[부스트한 축은 회전하지 않는 틀이 아닐 수 있다]
$L_u(0, \mathbf{e}_1), L_u(0, \mathbf{e}_2), L_u(0, \mathbf{e}_3)$은 모든 순간에 $u$와 함께 유사정규직교 기저를 이룹니다. 그러나 원운동에서는 $\mathbf{y} = \mathbf{e}_1$이 (3)의 방정식을 만족하지 않으므로 회전하지 않는 틀이 아닙니다. 직선 운동에서는 (3)의 마지막 문장에 의해 회전하지 않는 틀입니다.
:::

## 확인 질문

:::check[관성 관찰자의 세계선에서 회전하지 않는 벡터는 무엇인가?]
$a = 0$이므로 (1)의 방정식은 $w' = 0$입니다. $u$에 직교하는 상수 벡터가 모두 그것입니다.
:::

:::check[등가속도 운동에서 4-가속도 $a$는 회전하지 않는가?]
그렇습니다. $a \in u^{\perp}$이고, [[uniformly-accelerated-motion|등가속도 운동]]의 정의가 바로 $a' = \alpha^2u$, 곧 $a'$이 $u$의 실수배라는 것입니다.
:::
