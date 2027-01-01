---
title: 일정한 전자기장 속의 전하
title_en: A Charge in a Constant Electromagnetic Field
aliases: [일정한 전자기장에서의 운동, 표류 속도, 상대론적 원운동, charge in a constant electromagnetic field, drift velocity, relativistic cyclotron motion]
kind: theorem
field: relativity
msc: ["78A35", "83A05", "34A30"]
level: undergrad
proof: full
summary: 장이 시각과 위치에 따라 변하지 않으면 전하의 4-속도는 행렬 지수로 정확히 풀린다. 전기장만 있으면 등가속도 운동이 되기도 하고, 자기장만 있으면 나선을 그린다. 두 장이 직교하면 한쪽 장을 없애는 관찰자를 골라 이 두 경우로 돌아가고, 널 장에서는 4-속도가 고유시간의 이차식이다.
requires: [electromagnetic-field, lorentz-force-equation, inertial-observer, matrix-exponential, electromagnetic-field-invariants, hermitian-matrices-and-minkowski-space, sl2c-to-lorentz-group, orthochronous-lorentz-group, special-linear-group, complex-exponential-function, uniformly-accelerated-motion, four-acceleration, lorentz-boost, proper-time, rotation-about-an-axis, causal-vectors, complex-matrix-exponential-laws, constant-coefficient-linear-system, lie-algebra-of-the-lorentz-group, lie-algebra-examples, cross-product, transformation-of-electric-and-magnetic-fields, reversed-cauchy-schwarz-inequality]
sources:
  - ref: chin-constant-electromagnetic-field
    loc: "2절, 식 (2.1)–(2.2), (2.9)–(2.13), p.2; 3절, 식 (3.1)–(3.9), p.3–4; 4절, 식 (4.1)–(4.8), p.4, 식 (4.9)–(4.14), p.4–5"
    checked: original
    note: "출처는 (2.9)–(2.13)에서 한쪽 장만 있는 경우를, 3절에서 두 장이 나란한 경우를, 4절에서 일반의 경우를 푼다. 출처의 길은 4-속도에 작용하는 미분연산자의 지수를 서로 교환하는 두 복소 연산자의 지수의 곱으로 나누는 것이고, 이 항목은 행렬의 지수와 2×2 복소 행렬을 쓴다. 출처는 전하가 음수인 입자의 식이라 부호가 반대이고, 복소수로 묶은 장도 E + iB 이다. 이 항목의 (2)는 출처의 (4.13)–(4.14)를 성분으로 풀지 않고 행렬의 꼴로 적은 것이다."
  - ref: zakamska-special-relativity
    loc: "8.2절, Problem 8.3, p.83–85; Problem 8.4와 식 (8.19)–(8.20), p.85"
    checked: original
    note: "Problem 8.4 가 이 항목의 (4)에서 속도가 자기장과 직교하는 경우의 각진동수와 반지름이다. Problem 8.3 은 전기장에 수직으로 들어온 입자를 다루며, '전기장에 수직으로 들어가면 등가속도 운동이 아니다'가 같은 상황이다. 출처는 에너지와 운동량의 식으로 나중의 속도를 구하고, 이 항목은 고유가속도를 본다."
  - ref: jacobson-aristotelian-electrodynamics
    loc: "I절, p.1"
    checked: original
    note: "출처는 두 장이 직교하고 자기장이 더 크면 전기장이 사라지는 기준틀이 있고 거기에서 전하가 계속 가속되지 않는다고 증명 없이 적는다. (5)의 (i)에 해당한다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
공간의 차원은 $3$이다. $E, B \in \mathbb{R}^3$이고
$$
F = {\operatorname{wk}_E} \wedge dt + {\operatorname{fl}_B}
$$
는 $\mathbb{R}^{1+3}$의 모든 점에서 값이 같은 [[electromagnetic-field|전자기장]]이다. 그 행렬 $\widehat{F}$도 상수 행렬이다. $m > 0$과 $Q$는 실수이고 $\kappa = Q/m$으로 둔다. $z$는 $F$ 속에서 질량이 $m$, 전하가 $Q$인 입자의 [[lorentz-force-equation|운동]]이고 $u = z'$, $p = z(0)$, $w = u(0)$이다. $w$는 [[inertial-observer|4-속도]]이다. $\exp$는 [[matrix-exponential|행렬 지수]], 널과 $X_F = \frac{1}{2}(S(E) - iS(B))$, 관찰자가 재는 장은 [[electromagnetic-field-invariants|전자기장의 불변량과 표준꼴]], $H$는 [[hermitian-matrices-and-minkowski-space|에르미트 행렬로 쓴 민코프스키 공간]], $\Phi$는 [[sl2c-to-lorentz-group|SL(2, ℂ)에서 로런츠 군으로]]의 것이다.

다음이 성립한다.

1. (해) 시공간의 점 $p$와 4-속도 $w$마다 운동 $z : \mathbb{R} \to \mathbb{R}^{1+3}$이 꼭 하나 있고, 모든 $\tau$에서
   $$
   u(\tau) = \exp(\kappa\tau\widehat{F})\,w
   $$
   이다. $\exp(\kappa\tau\widehat{F})$는 [[orthochronous-lorentz-group|제한 로런츠 군]] $\operatorname{SO}^{+}(1, 3)$의 원소이다. 아래에서 $z$는 이렇게 $\mathbb{R}$ 전체에서 정해진 운동이다.
2. ($2 \times 2$ 행렬로 쓴 해) 실수 $s$에 대하여 $N_s = \exp(sX_F)$로 두면 $N_s \in SL_2(\mathbb{C})$([[special-linear-group|특수선형군]])이고
   $$
   \begin{aligned}
   \exp(s\widehat{F}) &= \Phi(N_s), \\
   H(u(\tau)) &= N_{\kappa\tau}H(w)N_{\kappa\tau}^*
   \end{aligned}
   $$
   이다. 복소수의 $\exp$는 [[complex-exponential-function|복소 지수함수]]이다. $\mu$가 $X_F^2 = \mu^2I_2$인 복소수일 때, $\mu \ne 0$이면
   $$
   \begin{aligned}
   N_s &= c_sI_2 + d_sX_F, \\
   c_s &= \tfrac{1}{2}\bigl(\exp(s\mu) + \exp(-s\mu)\bigr), \\
   d_s &= \tfrac{1}{2\mu}\bigl(\exp(s\mu) - \exp(-s\mu)\bigr)
   \end{aligned}
   $$
   이고, $\mu = 0$이면 $N_s = I_2 + sX_F$이다.
3. (전기장만 있을 때) $B = 0$, $E \ne 0$, $Q \ne 0$이라 하자. $z$가 [[uniformly-accelerated-motion|등가속도 운동]]인 것은 정확히 $\mathbf{w}$가 $E$의 실수배일 때이고, 이때 [[four-acceleration|고유가속도]]는 $|\kappa|\lVert E \rVert$이다.
4. (자기장만 있을 때) $E = 0$, $B \ne 0$, $Q \ne 0$이라 하자. $b = \lVert B \rVert$, $\mathbf{e} = B/b$라 하고, $w = \gamma(1, \mathbf{v})$($\gamma$는 [[lorentz-boost|로런츠 인자]]), $\mathbf{v}_\parallel = \langle \mathbf{v}, \mathbf{e} \rangle\mathbf{e}$, $\mathbf{v}_\perp = \mathbf{v} - \mathbf{v}_\parallel$로 둔다. $z$를 [[proper-time|시각]] $t$로 매긴 것을 $(t, \mathbf{x}(t))$라 하면 $\gamma$와 빠르기는 시간에 따라 변하지 않고
   $$
   \begin{aligned}
   \mathbf{x}(t) &= \mathbf{c} + t\,\mathbf{v}_\parallel \\
   &\quad + \operatorname{Rot}(\mathbf{e}, -\Omega(t - p_0))\,\mathbf{r}, \\
   \Omega &= \frac{Qb}{m\gamma}, \\
   \mathbf{r} &= -\frac{1}{\Omega}\,\mathbf{v}_\perp \times \mathbf{e}
   \end{aligned}
   $$
   인 $\mathbf{c} \in \mathbb{R}^3$이 있다. $\operatorname{Rot}$은 [[rotation-about-an-axis|축과 각으로 정한 회전]]이다. 곧 $\mathbf{e}$에 수직인 방향으로는 반지름이
   $$
   \lVert \mathbf{r} \rVert = \frac{m\gamma\lVert \mathbf{v}_\perp \rVert}{|Q|\,b}
   $$
   이고 각속도의 크기가 $|Q|b/(m\gamma)$인 원운동을 하고($\mathbf{v}_\perp = 0$이면 점이다), $\mathbf{e}$ 방향으로는 일정한 속도로 움직인다.
5. (직교하는 두 장) $\langle E, B \rangle = 0$이라 하자.
   - (i) $\lVert E \rVert < \lVert B \rVert$이면 $\mathbf{v}_d = E \times B/\lVert B \rVert^2$은 $\lVert \mathbf{v}_d \rVert = \lVert E \rVert/\lVert B \rVert < 1$을 만족한다. $\gamma_d$가 그 로런츠 인자이면 관찰자 $u_d = \gamma_d(1, \mathbf{v}_d)$가 재는 전기장은 $0$이고 자기장은 $\gamma_d^{-1}B$이다. $\mathbf{v}_d$를 **표류 속도**(drift velocity)라 한다. $Q \ne 0$이고 $\langle \mathbf{w}, B \rangle = 0$이면, 시각 $t$로 매긴 운동 $(t, \mathbf{x}(t))$에서 $\mathbf{x}(t) - t\,\mathbf{v}_d$는 유계이다.
   - (ii) $\lVert E \rVert > \lVert B \rVert$이면 $\mathbf{v}_e = E \times B/\lVert E \rVert^2$은 $\lVert \mathbf{v}_e \rVert = \lVert B \rVert/\lVert E \rVert < 1$을 만족하고, 그 로런츠 인자가 $\gamma_e$일 때 관찰자 $\gamma_e(1, \mathbf{v}_e)$가 재는 자기장은 $0$이고 전기장은 $\gamma_e^{-1}E$이다.
   - (iii) $\lVert E \rVert = \lVert B \rVert > 0$, 곧 $F$가 널이면 $k = \bigl(\lVert E \rVert,\ \lVert E \rVert^{-1}E \times B\bigr)$는 미래 [[causal-vectors|빛꼴]] 벡터이고
     $$
     \begin{aligned}
     u(\tau) &= w + \kappa\tau\,\widehat{F}w \\
     &\quad - \tfrac{1}{2}\kappa^2\tau^2\,\eta(w, k)\,k
     \end{aligned}
     $$
     이다. $\eta(w, k) < 0$이다. $Q \ne 0$이면 $\tau \to \infty$일 때와 $\tau \to -\infty$일 때 모두 입자의 속도 $\mathbf{u}/u_0$은 단위벡터 $\lVert E \rVert^{-2}E \times B$로 수렴한다.
:::

:::english
The dimension of space is $3$. Let $E, B \in \mathbb{R}^3$, and let
$$
F = {\operatorname{wk}_E} \wedge dt + {\operatorname{fl}_B}
$$
be the electromagnetic field on $\mathbb{R}^{1+3}$ with the same value at every point. Its matrix $\widehat{F}$ is also constant. Let $m > 0$ and $Q$ be real numbers and put $\kappa = Q/m$. Let $z$ be a motion of a particle of mass $m$ and charge $Q$ in $F$, and put $u = z'$, $p = z(0)$, $w = u(0)$. Then $w$ is a four-velocity. Here $\exp$ is the matrix exponential, null fields, $X_F = \frac{1}{2}(S(E) - iS(B))$ and the fields measured by an observer are as in the item on invariants, $H$ is the Hermitian matrix of a vector, and $\Phi$ is the homomorphism from $SL_2(\mathbb{C})$ to the Lorentz group.

The following hold.

1. (The solution) For each point $p$ of spacetime and each four-velocity $w$ there is exactly one motion $z : \mathbb{R} \to \mathbb{R}^{1+3}$, and for all $\tau$
   $$
   u(\tau) = \exp(\kappa\tau\widehat{F})\,w .
   $$
   The matrix $\exp(\kappa\tau\widehat{F})$ belongs to the restricted Lorentz group $\operatorname{SO}^{+}(1, 3)$. Below, $z$ is this motion defined on all of $\mathbb{R}$.
2. (The solution by $2 \times 2$ matrices) For real $s$ put $N_s = \exp(sX_F)$. Then $N_s \in SL_2(\mathbb{C})$ and
   $$
   \begin{aligned}
   \exp(s\widehat{F}) &= \Phi(N_s), \\
   H(u(\tau)) &= N_{\kappa\tau}H(w)N_{\kappa\tau}^* .
   \end{aligned}
   $$
   Let $\mu$ be a complex number with $X_F^2 = \mu^2I_2$. If $\mu \ne 0$, then
   $$
   \begin{aligned}
   N_s &= c_sI_2 + d_sX_F, \\
   c_s &= \tfrac{1}{2}\bigl(\exp(s\mu) + \exp(-s\mu)\bigr), \\
   d_s &= \tfrac{1}{2\mu}\bigl(\exp(s\mu) - \exp(-s\mu)\bigr) ,
   \end{aligned}
   $$
   and if $\mu = 0$, then $N_s = I_2 + sX_F$.
3. (Electric field only) Let $B = 0$, $E \ne 0$ and $Q \ne 0$. Then $z$ is a uniformly accelerated motion if and only if $\mathbf{w}$ is a real multiple of $E$, and in this case its proper acceleration is $|\kappa|\lVert E \rVert$.
4. (Magnetic field only) Let $E = 0$, $B \ne 0$ and $Q \ne 0$. Put $b = \lVert B \rVert$, $\mathbf{e} = B/b$, $w = \gamma(1, \mathbf{v})$, $\mathbf{v}_\parallel = \langle \mathbf{v}, \mathbf{e} \rangle\mathbf{e}$ and $\mathbf{v}_\perp = \mathbf{v} - \mathbf{v}_\parallel$. If $z$ parametrized by time $t$ is $(t, \mathbf{x}(t))$, then $\gamma$ and the speed do not change with time, and there is $\mathbf{c} \in \mathbb{R}^3$ with
   $$
   \begin{aligned}
   \mathbf{x}(t) &= \mathbf{c} + t\,\mathbf{v}_\parallel \\
   &\quad + \operatorname{Rot}(\mathbf{e}, -\Omega(t - p_0))\,\mathbf{r}, \\
   \Omega &= \frac{Qb}{m\gamma}, \\
   \mathbf{r} &= -\frac{1}{\Omega}\,\mathbf{v}_\perp \times \mathbf{e} .
   \end{aligned}
   $$
   Here $\operatorname{Rot}$ is the rotation with given axis and angle. That is, perpendicular to $\mathbf{e}$ the particle moves on a circle of radius
   $$
   \lVert \mathbf{r} \rVert = \frac{m\gamma\lVert \mathbf{v}_\perp \rVert}{|Q|\,b}
   $$
   with angular speed $|Q|b/(m\gamma)$ (a point if $\mathbf{v}_\perp = 0$), and along $\mathbf{e}$ it moves with constant velocity.
5. (Orthogonal fields) Let $\langle E, B \rangle = 0$.
   - (i) If $\lVert E \rVert < \lVert B \rVert$, then $\mathbf{v}_d = E \times B/\lVert B \rVert^2$ satisfies $\lVert \mathbf{v}_d \rVert = \lVert E \rVert/\lVert B \rVert < 1$. If $\gamma_d$ is its Lorentz factor, the observer $u_d = \gamma_d(1, \mathbf{v}_d)$ measures the electric field $0$ and the magnetic field $\gamma_d^{-1}B$. We call $\mathbf{v}_d$ the **drift velocity**. If $Q \ne 0$ and $\langle \mathbf{w}, B \rangle = 0$, then for the motion $(t, \mathbf{x}(t))$ parametrized by time $t$, $\mathbf{x}(t) - t\,\mathbf{v}_d$ is bounded.
   - (ii) If $\lVert E \rVert > \lVert B \rVert$, then $\mathbf{v}_e = E \times B/\lVert E \rVert^2$ satisfies $\lVert \mathbf{v}_e \rVert = \lVert B \rVert/\lVert E \rVert < 1$, and if $\gamma_e$ is its Lorentz factor, the observer $\gamma_e(1, \mathbf{v}_e)$ measures the magnetic field $0$ and the electric field $\gamma_e^{-1}E$.
   - (iii) If $\lVert E \rVert = \lVert B \rVert > 0$, that is, if $F$ is null, then $k = \bigl(\lVert E \rVert,\ \lVert E \rVert^{-1}E \times B\bigr)$ is a future lightlike vector and
     $$
     \begin{aligned}
     u(\tau) &= w + \kappa\tau\,\widehat{F}w \\
     &\quad - \tfrac{1}{2}\kappa^2\tau^2\,\eta(w, k)\,k .
     \end{aligned}
     $$
     Here $\eta(w, k) < 0$. If $Q \ne 0$, then both as $\tau \to \infty$ and as $\tau \to -\infty$ the velocity $\mathbf{u}/u_0$ of the particle converges to the unit vector $\lVert E \rVert^{-2}E \times B$.
:::

## 직관

장이 상수이면 로런츠 힘의 방정식은 상수계수 선형 방정식 $u' = \kappa\widehat{F}u$입니다. 그래서 4-속도는 로런츠 변환 $\exp(\kappa\tau\widehat{F})$가 처음 4-속도를 계속 옮기는 것과 같습니다. 전기장은 부스트를, 자기장은 회전을 만듭니다.

자기장만 있으면 에너지가 일정하고 운동량의 방향만 돕니다. 빠를수록 $\gamma$가 커서 천천히 돕니다. 두 장이 직교하면 계산을 새로 할 필요가 없습니다. 자기장이 더 길면 표류 속도로 함께 움직이는 관찰자에게는 자기장만 있으므로 입자가 나선이나 원을 그립니다. 원이라면 처음 관찰자에게는 $\mathbf{v}_d$로 흘러가며 도는 모습입니다. 이 속도에는 전하도 질량도 들어 있지 않습니다. 전기장이 더 길면 자기장을 없앨 수 있습니다. 두 장의 길이가 꼭 같으면 어느 쪽도 없앨 수 없고, 전하가 $0$이 아닌 입자는 결국 $E \times B$ 쪽으로 빛의 빠르기에 가까워집니다.

## 증명

:::idea
(1)과 (2)는 선형 방정식의 해가 하나뿐이라는 것으로 얻는다. 나머지는 $\widehat{F}$의 거듭제곱이 간단해지는 경우를 하나씩 계산한다.
:::

:::hint
$H(x(s)) = N_sH(x)N_s^*$로 $x(s)$를 정하고 $s$로 미분하면 $x' = \widehat{F}x$가 됩니다.
:::

:::hint
(3)에서 $a' = \kappa^2\widehat{F}^2u$입니다. $B = 0$이면 $\widehat{F}^2u = (\lVert E \rVert^2u_0,\ \langle E, \mathbf{u} \rangle E)$입니다.
:::

:::hint
(5)의 (i)의 마지막 말은 $w$를 $u_d$의 배수와 나머지로 나누어 봅니다. $\widehat{F}u_d = 0$입니다.
:::

:::proof
"장의 ($k$)"는 [[electromagnetic-field|전자기장은 2-형식이다]]의, "불변량의 ($k$)"는 [[electromagnetic-field-invariants|전자기장의 불변량과 표준꼴]]의, "지수의 ($k$)"는 [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 번호이다.

**(1)의 증명.** 상수 장은 연속미분가능하고 유계이므로 [[lorentz-force-equation|로런츠 힘과 대전 입자의 운동]]의 (3), (4)에 의해 운동이 $\mathbb{R}$에서 꼭 하나 있다. $u' = \kappa\widehat{F}u$이므로 [[constant-coefficient-linear-system|상수계수 선형 연립 방정식]]의 (2)에 의해 $u(\tau) = \exp(\kappa\tau\widehat{F})w$이다. 장의 (3)에 의해 $\widehat{F}$는 $\eta$에 대해 반대칭이므로 [[lie-algebra-of-the-lorentz-group|로런츠 군의 리 대수]]의 (1)과 (5)에 의해 그 실수배의 지수는 $\operatorname{SO}^{+}(1, 3)$의 원소이다.

**(2)의 증명.** $\operatorname{tr} X_F = 0$이므로 지수의 (4)에 의해 $\det N_s = 1$이다. $x \in \mathbb{R}^{1+3}$을 잡고 $x(s) = \Phi(N_s)x$라 하자. $H(x(s)) = N_sH(x)N_s^*$이고 $N_s^* = \exp(sX_F^*)$이다(지수의 (3)). 지수의 (5), (6)과 불변량의 (2)에 의해
$$
\begin{aligned}
&\bigl(N_sH(x)N_s^*\bigr)' \\
&\ = X_FH(x(s)) + H(x(s))X_F^* \\
&\ = H(\widehat{F}x(s))
\end{aligned}
$$
이다. 값이 행렬인 함수의 미분은 성분마다 한다. $H(y)$의 성분과 $y$의 좌표는 서로 선형으로 정해지므로 $x(s)$는 미분가능하고 $x'(s) = \widehat{F}x(s)$, $x(0) = x$이다. 따라서 $x(s) = \exp(s\widehat{F})x$이고 $x$는 임의이므로 첫째 식이 나온다. $s = \kappa\tau$, $x = w$로 두면 둘째 식이다.

$\mu \ne 0$이라 하고 $P_\pm = \frac{1}{2}(I_2 \pm \mu^{-1}X_F)$로 두자. $X_FP_\pm = \pm\mu P_\pm$이므로, $Y(s) = c_sI_2 + d_sX_F$는 $Y(s) = \exp(s\mu)P_+ + \exp(-s\mu)P_-$이고 $Y'(s) = X_FY(s)$, $Y(0) = I_2$를 만족한다. 지수의 (5), (6)에 의해 $(\exp(-sX_F)Y(s))' = O$이므로 $\exp(-sX_F)Y(s) = I_2$이고 $Y(s) = N_s$이다(지수의 (2)). $\mu = 0$이면 $X_F^2 = O$이므로 행렬 지수의 (8)을 쓴다.

**(3)의 증명.** $B = 0$이면 $\widehat{F}x = (\langle E, \mathbf{x} \rangle, x_0E)$이므로
$$
\widehat{F}^2x = \bigl(\lVert E \rVert^2x_0,\ \langle E, \mathbf{x} \rangle E\bigr)
$$
이다. $u$는 모든 번 미분할 수 있으므로 $z$는 세 번 연속미분가능하고 $a = \kappa\widehat{F}u$, $a' = \kappa^2\widehat{F}^2u$이다. $z$가 고유가속도 $\alpha$로 등가속도 운동이면 $\tau = 0$에서 $\kappa^2\widehat{F}^2w = \alpha^2w$이다. 시간 성분에서 $\alpha^2 = \kappa^2\lVert E \rVert^2$이고, 공간 성분에서 $\mathbf{w} = \lVert E \rVert^{-2}\langle E, \mathbf{w} \rangle E$이다. 거꾸로 $\mathbf{w}$가 $E$의 실수배이면 $\widehat{F}^2w = \lVert E \rVert^2w$이다. $\widehat{F}$와 $\exp(\kappa\tau\widehat{F})$는 교환하므로([[matrix-exponential|행렬 지수]]의 (7)) 모든 $\tau$에서 $\widehat{F}^2u(\tau) = \lVert E \rVert^2u(\tau)$이고 $a' = \kappa^2\lVert E \rVert^2u$이다.

**(4)의 증명.** $E = 0$이면 $\widehat{F} = \operatorname{diag}(0, -bK_{\mathbf{e}})$이므로 로런츠 군의 리 대수의 (2)와 [[lie-algebra-examples|행렬군의 리 대수의 예]]의 (4)에 의해
$$
\exp(\kappa\tau\widehat{F}) = \operatorname{diag}\bigl(1, \operatorname{Rot}(\mathbf{e}, -\kappa b\tau)\bigr)
$$
이다. 따라서 $u_0 = \gamma$는 상수이고 $t = p_0 + \gamma\tau$이며, $\kappa b\tau = \Omega(t - p_0)$이므로
$$
\begin{aligned}
\mathbf{x}'(t) &= \operatorname{Rot}(\mathbf{e}, -\Omega(t - p_0))\mathbf{v} \\
&= \mathbf{v}_\parallel + \operatorname{Rot}(\mathbf{e}, -\Omega(t - p_0))\mathbf{v}_\perp
\end{aligned}
$$
이다. $\operatorname{Rot}(\mathbf{e}, \theta)$의 $\theta$에 대한 도함수는 $K_{\mathbf{e}}\operatorname{Rot}(\mathbf{e}, \theta) = \operatorname{Rot}(\mathbf{e}, \theta)K_{\mathbf{e}}$이므로
$$
\begin{aligned}
&\bigl(\operatorname{Rot}(\mathbf{e}, -\Omega(t - p_0))\mathbf{r}\bigr)' \\
&\ = -\Omega\operatorname{Rot}(\mathbf{e}, -\Omega(t - p_0))(\mathbf{e} \times \mathbf{r})
\end{aligned}
$$
이다. $\mathbf{r} = \Omega^{-1}\mathbf{e} \times \mathbf{v}_\perp$이고 $\mathbf{e} \times (\mathbf{e} \times \mathbf{v}_\perp) = -\mathbf{v}_\perp$이므로([[rotation-about-an-axis|축과 각으로 정한 회전]]의 (1)의 (iii)) 이것은 $\operatorname{Rot}(\mathbf{e}, -\Omega(t - p_0))\mathbf{v}_\perp$이다. 진술의 오른쪽에서 $\mathbf{c}$를 뺀 것과 $\mathbf{x}$의 도함수가 같으므로 차는 상수이다. $\lVert \mathbf{v}_\perp \times \mathbf{e} \rVert = \lVert \mathbf{v}_\perp \rVert$에서 반지름이 나온다.

**(5)의 증명.** $\langle E, B \rangle = 0$이므로 [[cross-product|외적]]의 (4)에 의해 $\lVert E \times B \rVert = \lVert E \rVert\lVert B \rVert$이다. 또 축과 각으로 정한 회전의 (1)의 (iii)에 의해
$$
\begin{aligned}
(E \times B) \times B &= B \times (B \times E) \\
&= -\lVert B \rVert^2E, \\
(E \times B) \times E &= -E \times (E \times B) \\
&= \lVert E \rVert^2B
\end{aligned}
$$
이다.

(i) $E + \mathbf{v}_d \times B = 0$이고, $\langle \mathbf{v}_d, E \rangle = \langle \mathbf{v}_d, B \rangle = 0$이므로 [[transformation-of-electric-and-magnetic-fields|전기장과 자기장의 변환]]의 (1)에 의해 $E' = 0$이고
$$
\begin{aligned}
B' &= \gamma_d(B - \mathbf{v}_d \times E) \\
&= \gamma_d\bigl(1 - \lVert \mathbf{v}_d \rVert^2\bigr)B = \gamma_d^{-1}B
\end{aligned}
$$
이다.

$Q \ne 0$, $\langle \mathbf{w}, B \rangle = 0$이라 하자. $\lambda = -\eta(w, u_d)$는 양수이고([[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]]의 (5)) $y = w - \lambda u_d$는 $u_d$와 $\eta$에 대해 직교한다. $f(x) = L_{u_d}x$로 당기면 $L_{u_d}^{-1}y = (0, \mathbf{y}')$이다. $n = (0, B)$라 하면 $\langle \mathbf{v}_d, B \rangle = 0$이므로 $L_{u_d}n = n$이고, $\langle \mathbf{y}', B \rangle = \eta(L_{u_d}^{-1}y, n) = \eta(y, n) = \langle \mathbf{w}, B \rangle - \lambda\gamma_d\langle \mathbf{v}_d, B \rangle = 0$이다. 당긴 장의 행렬은 $\operatorname{diag}(0, -\gamma_d^{-1}K_B)$이므로, (4)의 증명처럼
$$
\begin{aligned}
&L_{u_d}^{-1}u(\tau) \\
&\ = \lambda e_0 + \bigl(0,\ \operatorname{Rot}(\mathbf{e}, -\sigma\tau)\mathbf{y}'\bigr), \\
&\sigma = \kappa\gamma_d^{-1}\lVert B \rVert \ne 0
\end{aligned}
$$
이다. 여기서 $\mathbf{e} = B/\lVert B \rVert$이고 $\mathbf{y}'$은 $\mathbf{e}$와 직교한다. 둘째 항은 $\tau$에서의 값이 $\sigma^{-1}\operatorname{Rot}(\mathbf{e}, -\sigma\tau)(\mathbf{e} \times \mathbf{y}')$인 유계인 곡선의 도함수이다. 그러므로
$$
z(\tau) = \lambda\tau u_d + g(\tau)
$$
이고 $g$는 유계이다. 시간 성분은 $t = \lambda\gamma_d\tau + g_0(\tau)$, 공간 성분은 $\mathbf{x} = \lambda\gamma_d\tau\mathbf{v}_d + \mathbf{g}(\tau)$이므로 $\mathbf{x}(t) - t\mathbf{v}_d = \mathbf{g}(\tau) - g_0(\tau)\mathbf{v}_d$이고, 이것은 유계이다.

(ii) $B - \mathbf{v}_e \times E = 0$이고 $E + \mathbf{v}_e \times B = (1 - \lVert \mathbf{v}_e \rVert^2)E$이므로 (i)과 같이 나온다.

(iii) $\lVert E \times B \rVert = \lVert E \rVert^2$이므로 $k$는 미래 빛꼴 벡터이다. 장의 (2)를 두 번 쓰면 $x \in \mathbb{R}^{1+3}$에서 $\widehat{F}^2x$의 시간 성분은
$$
\begin{aligned}
&\langle E, x_0E + \mathbf{x} \times B \rangle \\
&\ = x_0\lVert E \rVert^2 - \langle \mathbf{x}, E \times B \rangle \\
&\ = -\lVert E \rVert\,\eta(x, k)
\end{aligned}
$$
이다. 공간 성분은 $\langle E, \mathbf{x} \rangle E + x_0E \times B + (\mathbf{x} \times B) \times B$이다. $E$, $B$, $E \times B$는 서로 직교하고 길이가 차례로 $\lVert E \rVert$, $\lVert E \rVert$, $\lVert E \rVert^2$이므로
$$
\begin{aligned}
(\mathbf{x} \times B) \times B &= \langle \mathbf{x}, B \rangle B - \lVert E \rVert^2\mathbf{x} \\
&= -\langle \mathbf{x}, E \rangle E \\
&\quad - \frac{\langle \mathbf{x}, E \times B \rangle}{\lVert E \rVert^2}E \times B
\end{aligned}
$$
이고, 공간 성분은 $-\lVert E \rVert^{-1}\eta(x, k)\,E \times B$이다. 따라서 $\widehat{F}^2x = -\eta(x, k)\,k$이다. 불변량의 (6)에 의해 $\widehat{F}^3 = 0$이므로 행렬 지수의 (8)에 의해 $\exp(s\widehat{F}) = I_4 + s\widehat{F} + \frac{1}{2}s^2\widehat{F}^2$이고 진술의 식이 나온다.

$w$는 미래 시간꼴, $k$는 미래 빛꼴이므로 $w_0k_0 > \lVert \mathbf{w} \rVert\lVert \mathbf{k} \rVert$이고 $\eta(w, k) < 0$이다. $Q \ne 0$이면 $u(\tau)/\tau^2$은 $-\frac{1}{2}\kappa^2\eta(w, k)\,k$로 수렴하고 이것은 $k$의 양수배이므로, $\mathbf{u}/u_0$은 $\mathbf{k}/k_0 = \lVert E \rVert^{-2}E \times B$로 수렴한다.
:::

## 예시와 반례

:::example[정지에서 출발하는 전하]
$B = 0$, $E = (1, 0, 0)$, $Q = m = 1$이고 $z(0) = 0$에 정지해 있었다고 합시다. (3)에 의해 고유가속도가 $1$인 등가속도 운동이고, [[uniformly-accelerated-motion|등가속도 운동과 린들러 지평선]]의 (4)에 의해 시각 $t$에서의 위치는 $x_1 = \sqrt{1 + t^2} - 1$, 속도는 $\frac{t}{\sqrt{1 + t^2}}$입니다. 시각 $\frac{3}{4}$에서 속도는 $\frac{3}{5}$입니다.
:::

:::example[표류하는 전하]
$E = (0, 3, 0)$, $B = (0, 0, 5)$이면 $\mathbf{v}_d = (\frac{15}{25}, 0, 0) = (\frac{3}{5}, 0, 0)$입니다. 이 속도로 들어온 입자는 $\widehat{F}w = 0$이므로 휘지 않고 곧게 지나갑니다. 전하의 부호나 크기, 질량이 무엇이든 그렇습니다. $w = e_0$, 곧 정지해 있다가 출발한 입자는 $\langle \mathbf{w}, B \rangle = 0$이므로 평균하여 같은 $\mathbf{v}_d$로 흘러갑니다. 전기장은 둘째 축 방향인데 흘러가는 방향은 첫째 축입니다.
:::

:::counterexample[전기장에 수직으로 들어가면 등가속도 운동이 아니다]
$B = 0$, $E = (1, 0, 0)$, $Q = m = 1$이고 $w = (\frac{5}{4}, 0, \frac{3}{4}, 0)$이라 합시다. $\mathbf{w}$가 $E$의 실수배가 아니므로 (3)에 의해 등가속도 운동이 아닙니다. 실제로 $a(0) = (0, \frac{5}{4}, 0, 0)$이므로 $0$에서의 고유가속도는 $\lVert E \rVert = 1$이 아니라 $\frac{5}{4}$입니다. 공간에 고르게 퍼진 힘이라고 해서 늘 등가속도 운동을 만드는 것은 아닙니다.
:::

:::counterexample[널 장에서는 표류 속도의 관찰자가 없다]
$E = (0, 1, 0)$, $B = (0, 0, 1)$이면 $E \times B/\lVert B \rVert^2 = (1, 0, 0)$의 길이가 $1$이어서 그런 관찰자가 없습니다. $Q = m = 1$이고 $w = e_0$이면 $k = (1, 1, 0, 0)$, $\widehat{F}w = (0, 0, 1, 0)$이므로
$$
u(\tau) = \bigl(1 + \tfrac{1}{2}\tau^2,\ \tfrac{1}{2}\tau^2,\ \tau,\ 0\bigr)
$$
입니다. $u_0^2 - u_1^2 = 1 + \tau^2$이므로 $q(u) = -1$이 맞습니다. 처음에는 전기장 쪽으로 움직이지만 점점 첫째 축 쪽으로 기울어 빛의 빠르기에 가까워집니다.
:::

## 확인 질문

:::check[자기장만 있는 곳에서 한 바퀴 도는 데 걸리는 시간은 얼마인가?]
$\mathbf{v}_\perp \ne 0$이면 표준 관찰자의 시각으로 $2\pi m\gamma/(|Q|b)$입니다. 입자의 고유시간으로는 이것을 $\gamma$로 나눈 $2\pi m/(|Q|b)$이고, 입자의 빠르기와 관계가 없습니다.
:::

:::check[전하가 0 이면 (1)의 식은 무엇이 되는가?]
$\kappa = 0$이므로 $\exp(O) = I_4$이고 $u(\tau) = w$입니다. 장이 아무리 강해도 입자는 $z(\tau) = p + \tau w$로 곧게 움직입니다.
:::
