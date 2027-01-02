---
title: 단열 정리
title_en: The Adiabatic Theorem
aliases: [가토의 단열 정리, 단열 근사, 느리게 바뀌는 해밀토니언, 기하학적 위상, adiabatic theorem, Kato adiabatic evolution, geometric phase]
kind: theorem
field: functional-analysis
msc: ["47A55", "81Q15", "34E15"]
level: grad
summary: 유계인 자기수반작용소가 시각에 따라 천천히 바뀌고 한 고윳값이 나머지 스펙트럼과 줄곧 떨어져 있으면, 그 고유공간에서 출발한 상태는 바뀌어 가는 고유공간을 따라간다. 벗어나는 크기는 바뀌는 데 걸리는 시간에 반비례하고 상수는 떨어진 거리와 작용소의 도함수로 적힌다.
requires: [unbounded-self-adjoint-operators, hilbert-space, space-of-bounded-operators, self-adjoint-operator, unitary-and-normal-operators, orthogonal-decomposition-of-a-hilbert-space, invertible-operators-and-neumann-series, integral-of-a-banach-valued-function, riesz-projection, dyson-series-for-time-dependent-potentials, unitary-groups-and-their-generators]
proof: full
sources:
  - ref: simon-kato-work-on-quantum-mechanics
    loc: "§17, 정리 17.2, 17.3 과 증명, pp. 162–165; 베리 위상, p. 166"
    checked: original
    note: "가토의 단열 진화 W′ = [P′, P]W 와 오차가 1/T 의 크기라는 결과를 여기에서 가져왔다. 출처의 증명도 줄인 분해 작용소를 써서 한 번 부분적분한다((17.34), p. 165). 오차를 T 와 간격으로 적은 (3)의 상수는 이 사이트에서 구했다. 예시 '한 바퀴 돌려도 남는 부호'는 닫힌 길을 따라 W 가 남기는 위상을 적은 p. 166 과 같은 발상이다."
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[21.2]–[21.5], pp. 104–107; [36.2], pp. 180–181"
    checked: original
    note: "시각마다의 고유벡터로 전개한 계수의 방정식에서, 변화가 느리고 이웃한 준위의 간격이 크면 전이를 무시할 수 있다는 조건 (21.14)를 일차의 어림으로 얻는 곳이다. [36.2]는 두 준위가 가장 가까워지는 간격과 속력으로 전이 확률을 적은 란다우–제너의 식 (36.12)를 다룬다. 반례 '준위가 만나면'은 그 해밀토니언에서 간격이 0 인 경우와 같은 대상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$H$는 스칼라가 $\mathbb{C}$인 [[hilbert-space|힐베르트 공간]]이고 $H \ne \{0_H\}$이다. [[space-of-bounded-operators|유계 작용소의 공간]] $\mathscr{L}(H)$의 값을 갖는 함수의 미분은 작용소 노름으로 잰다. $i_H$는 항등함수이고, $S, T \in \mathscr{L}(H)$에 대하여 $[S, T] = ST - TS$이다.

**가정.** $A : [0, 1] \to \mathscr{L}(H)$는 두 번 연속미분가능하고 모든 $A(s)$는 [[self-adjoint-operator|자기수반]]이다. $\lambda : [0, 1] \to \mathbb{R}$는 연속이고, $d > 0$이 모든 $s \in [0, 1]$에서
$$
\begin{aligned}
&\operatorname{Sp}(A(s)) \cap (\lambda(s) - d, \lambda(s) + d) \\
&\quad = \{\lambda(s)\}
\end{aligned}
$$
를 만족한다. $P(s)$는 $\operatorname{Ker}(A(s) - \lambda(s)i_H)$로의 [[orthogonal-decomposition-of-a-hilbert-space|직교사영]]이다. 도함수의 크기를
$$
\begin{aligned}
h_1 &= \max_{s \in [0, 1]}\lVert A'(s) \rVert_{\mathrm{op}}, \\
h_2 &= \max_{s \in [0, 1]}\lVert A''(s) \rVert_{\mathrm{op}}
\end{aligned}
$$
로 쓴다.

**느린 방정식.** 실수 $T > 0$과 $y_0 \in H$에 대하여 $y_T : [0, 1] \to H$는
$$
\begin{gathered}
iy_T'(s) = TA(s)y_T(s), \\
y_T(0) = y_0
\end{gathered}
$$
의 C¹인 하나뿐인 해이다. $u(t) = y_T(t/T)$로 두면 $iu'(t) = A(t/T)u(t)$이므로, $T$는 $A(0)$에서 $A(1)$까지 바꾸는 데 걸리는 시간이다.

다음이 성립한다.

1. (**고유공간은 매끄럽게 움직인다**) $P$와 $\lambda$는 두 번 연속미분가능하고, $\lVert P'(s) \rVert_{\mathrm{op}} \le h_1/d$, $|\lambda'(s)| \le h_1$이며 $P(s)P'(s)P(s) = o$이다.
2. (**가토의 진화**) $W(0) = i_H$이고 모든 $x \in H$에서 $W(s)x$가 C¹이며 $\frac{d}{ds}W(s)x = [P'(s), P(s)]W(s)x$인 $W : [0, 1] \to \mathscr{L}(H)$가 정확히 하나 있다. $W(s)$는 전사인 [[unitary-and-normal-operators|유니터리 사상]]이고 $W(s)P(0) = P(s)W(s)$이다.
3. (**단열 정리**) $y_0 \in \operatorname{Ran}P(0)$이면 모든 $s \in [0, 1]$과 $T > 0$에서
   $$
   \begin{aligned}
   &\Bigl\lVert y_T(s) - e^{-iT\int_0^s\lambda}\,W(s)y_0 \Bigr\rVert \\
   &\quad \le \frac{C}{T}\lVert y_0 \rVert, \\
   &C = \frac{2h_1}{d^2} + \frac{h_2}{d^2} + \frac{7h_1^2}{d^3}
   \end{aligned}
   $$
   이다. 특히 $\lVert y_T(s) - P(s)y_T(s) \rVert \le \frac{C}{T}\lVert y_0 \rVert$이다.
4. (**위상**) $\operatorname{Ran}P(0)$이 $1$차원이고 $\lVert y_0 \rVert = 1$이라 하자. $\psi : [0, 1] \to H$가 C¹이고 $\lVert \psi(s) \rVert = 1$, $A(s)\psi(s) = \lambda(s)\psi(s)$, $\psi(0) = y_0$이면 $\langle \psi', \psi \rangle$의 값은 순허수이고
   $$
   \begin{aligned}
   &W(s)y_0 \\ &\quad = \exp\Bigl(-\int_0^s\langle \psi', \psi \rangle\Bigr)\psi(s)
   \end{aligned}
   $$
   이다.
5. (**돌아가는 자기장**) $H = \mathbb{C}^2$이고
   $$
   A(s) = \frac{1}{2}\begin{pmatrix}\cos\pi s & \sin\pi s \\ \sin\pi s & -\cos\pi s\end{pmatrix}
   $$
   이며 $\lambda(s) = \frac{1}{2}$, $y_0 = (1, 0)$이면 $d = 1$로 가정이 성립하고
   $$
   \begin{aligned}
   &\lVert y_T(s) - P(s)y_T(s) \rVert \\
   &\quad = \frac{\pi}{\Omega}\Bigl|\sin\frac{\Omega s}{2}\Bigr|, \\
   &\Omega = \sqrt{T^2 + \pi^2}
   \end{aligned}
   $$
   이다.
:::

:::english
$H$ is a Hilbert space with scalar field $\mathbb{C}$, $H \ne \{0_H\}$. Derivatives of functions with values in the space $\mathscr{L}(H)$ of bounded operators are taken in the operator norm. $i_H$ is the identity, and $[S, T] = ST - TS$ for $S, T \in \mathscr{L}(H)$.

**Assumptions.** $A : [0, 1] \to \mathscr{L}(H)$ is twice continuously differentiable and every $A(s)$ is self-adjoint. $\lambda : [0, 1] \to \mathbb{R}$ is continuous, and $d > 0$ satisfies
$$
\begin{aligned}
&\operatorname{Sp}(A(s)) \cap (\lambda(s) - d, \lambda(s) + d) \\
&\quad = \{\lambda(s)\}
\end{aligned}
$$
for all $s \in [0, 1]$. $P(s)$ is the orthogonal projection onto $\operatorname{Ker}(A(s) - \lambda(s)i_H)$. The sizes of the derivatives are
$$
\begin{aligned}
h_1 &= \max_{s \in [0, 1]}\lVert A'(s) \rVert_{\mathrm{op}}, \\
h_2 &= \max_{s \in [0, 1]}\lVert A''(s) \rVert_{\mathrm{op}} .
\end{aligned}
$$

**The slow equation.** For real $T > 0$ and $y_0 \in H$, $y_T : [0, 1] \to H$ is the unique C¹ solution of
$$
\begin{gathered}
iy_T'(s) = TA(s)y_T(s), \\
y_T(0) = y_0 .
\end{gathered}
$$
With $u(t) = y_T(t/T)$ we have $iu'(t) = A(t/T)u(t)$, so $T$ is the time taken to change $A(0)$ into $A(1)$.

The following hold.

1. (**The eigenspace moves smoothly**) $P$ and $\lambda$ are twice continuously differentiable, $\lVert P'(s) \rVert_{\mathrm{op}} \le h_1/d$, $|\lambda'(s)| \le h_1$ and $P(s)P'(s)P(s) = o$.
2. (**Kato's evolution**) There is exactly one $W : [0, 1] \to \mathscr{L}(H)$ with $W(0) = i_H$ such that for every $x \in H$ the function $W(s)x$ is C¹ and $\frac{d}{ds}W(s)x = [P'(s), P(s)]W(s)x$. $W(s)$ is a surjective unitary map and $W(s)P(0) = P(s)W(s)$.
3. (**Adiabatic theorem**) If $y_0 \in \operatorname{Ran}P(0)$, then for all $s \in [0, 1]$ and $T > 0$
   $$
   \begin{aligned}
   &\Bigl\lVert y_T(s) - e^{-iT\int_0^s\lambda}\,W(s)y_0 \Bigr\rVert \\
   &\quad \le \frac{C}{T}\lVert y_0 \rVert, \\
   &C = \frac{2h_1}{d^2} + \frac{h_2}{d^2} + \frac{7h_1^2}{d^3} .
   \end{aligned}
   $$
   In particular $\lVert y_T(s) - P(s)y_T(s) \rVert \le \frac{C}{T}\lVert y_0 \rVert$.
4. (**Phase**) Let $\operatorname{Ran}P(0)$ be one-dimensional and $\lVert y_0 \rVert = 1$. If $\psi : [0, 1] \to H$ is C¹ with $\lVert \psi(s) \rVert = 1$, $A(s)\psi(s) = \lambda(s)\psi(s)$ and $\psi(0) = y_0$, then the values of $\langle \psi', \psi \rangle$ are purely imaginary and
   $$
   \begin{aligned}
   &W(s)y_0 \\ &\quad = \exp\Bigl(-\int_0^s\langle \psi', \psi \rangle\Bigr)\psi(s)
   \end{aligned} .
   $$
5. (**A rotating magnetic field**) If $H = \mathbb{C}^2$,
   $$
   A(s) = \frac{1}{2}\begin{pmatrix}\cos\pi s & \sin\pi s \\ \sin\pi s & -\cos\pi s\end{pmatrix} ,
   $$
   $\lambda(s) = \frac{1}{2}$ and $y_0 = (1, 0)$, then the assumptions hold with $d = 1$ and
   $$
   \begin{aligned}
   &\lVert y_T(s) - P(s)y_T(s) \rVert \\
   &\quad = \frac{\pi}{\Omega}\Bigl|\sin\frac{\Omega s}{2}\Bigr|, \\
   &\Omega = \sqrt{T^2 + \pi^2} .
   \end{aligned}
   $$
:::

## 직관

벽을 천천히 움직이는 상자 안의 바닥상태를 생각합니다. 벽이 충분히 느리면 상태는 그때그때의 상자의 바닥상태로 남아 있습니다. 급히 움직이면 상태는 따라가지 못하고 여러 준위가 섞입니다.

얼마나 느려야 하는지를 정하는 것은 준위의 간격 $d$입니다. 고유공간에서 벗어난 성분은 원래 성분과 견주어 $Td$ 정도의 진동수로 위상이 돌아갑니다. 조금씩 새어 나가는 양이 시각마다 다른 위상으로 더해지므로 서로 지워지고, 한 번 부분적분하면 $\frac{1}{T}$이 나옵니다. 간격이 좁으면 위상이 천천히 돌아 지워지지 않습니다. 상수의 분모에 있는 $d^2$과 $d^3$이 그것을 말합니다.

$W$는 이상적인 길입니다. $[P', P]$는 고유공간의 안에서는 벡터를 돌리지 않고, 고유공간이 기우는 만큼만 벡터를 함께 기울입니다. 실제의 해는 여기에 빠른 위상 $e^{-iT\int\lambda}$를 곱한 것과 $\frac{C}{T}$만큼 다릅니다. (4)의 나머지 위상은 $T$에 상관없이 $\psi$가 지나간 길로만 정해집니다.

## 증명

:::idea
빠른 위상을 떼어 낸 $z(s) = e^{iT\int_0^s\lambda}y_T(s)$와 $\varphi(s) = W(s)y_0$의 차이는 외력이 $P'\varphi$인 방정식을 만족한다. 외력이 고유공간과 직교하므로 줄인 분해 작용소로 $P'\varphi = (A - \lambda)\chi$로 쓸 수 있고, $\frac{i}{T}\chi$를 빼면 남는 외력이 $\frac{1}{T}$의 크기가 된다.
:::

:::hint
$(A - \lambda)P = o$를 미분하고 줄인 분해 작용소를 왼쪽에 곱하면 $P'P = -SA'P$이다.
:::

:::hint
$\varphi \in \operatorname{Ran}P$이면 $\varphi' = P'\varphi$이고, $P'P'\varphi$는 다시 $\operatorname{Ran}P$에 든다.
:::

:::proof
변수 $s$를 생략하고, 실수 $r$에 대하여 $A - r = A - ri_H$로 쓴다. 유계인 자기수반작용소이므로 [[unbounded-self-adjoint-operators|유계가 아닌 자기수반작용소]]의 (7)에 의해 그 항목을 모두 쓸 수 있고, (9)에 의해 $\lambda(s)$는 $A(s)$의 고윳값이며 $x \in \operatorname{Ker}P(s)$에서 $\lVert (A - \lambda)x \rVert \ge d\lVert x \rVert$이다. (8)과 (5)의 (ii), (iv)에 의해, $P$의 상에서 $0$이고 $\operatorname{Ker}P$에서 $A - \lambda$의 역인 $S(s) \in \mathscr{L}(H)$가 있으며 $S$는 자기수반이고
$$
\begin{gathered}
(A - \lambda)S = S(A - \lambda) = i_H - P, \\
SP = PS = o, \quad \lVert S \rVert_{\mathrm{op}} \le d^{-1}
\end{gathered}
$$
이다. $y_T$와 (2)의 $W$의 존재에는 [[dyson-series-for-time-dependent-potentials|시각에 따르는 퍼텐셜과 다이슨 급수]]를 항등함수로만 이루어진 유니터리 군과 구간 $[0, 1]$에서 쓴다. 그러면 적분방정식의 해는 C¹이고, C¹인 해는 적분방정식을 만족하므로 유일하다.

**(1).** $s_0 \in [0, 1]$을 잡고, $\gamma$를 중심이 $\lambda(s_0)$, 반지름이 $\frac{d}{2}$인 원을 한 바퀴 도는 경로라 하자. $|\lambda(s) - \lambda(s_0)| < \frac{d}{4}$인 $s$에서 원 위의 $\zeta$는 $\frac{d}{4} < |\zeta - \lambda(s)| < \frac{3d}{4}$를 만족하므로 $\operatorname{Sp}(A(s))$에 들지 않고, 원 안의 스펙트럼 점은 $\lambda(s)$뿐이다. [[riesz-projection|리스 사영]]의 (1)의 (i)과 (5)에 의해
$$
P(s) = \frac{1}{2\pi i}\int_\gamma(\zeta i_H - A(s))^{-1}\,d\zeta
$$
이다. $R_\zeta(s) = (\zeta i_H - A(s))^{-1}$은 [[invertible-operators-and-neumann-series|가역인 작용소]]의 (5)에 의해 $(\zeta, s)$에 대하여 연속이고, $R_\zeta(s) - R_\zeta(s_1) = R_\zeta(s)(A(s) - A(s_1))R_\zeta(s_1)$에서 $R_\zeta' = R_\zeta A'R_\zeta$이다. 한 번 더 미분하면 $R_\zeta'' = 2R_\zeta A'R_\zeta A'R_\zeta + R_\zeta A''R_\zeta$이고, 모두 $(\zeta, s)$에 대하여 연속이므로 두 번의 미분에서 차분몫은 원 위의 $\zeta$에 대하여 고르게 수렴한다. [[integral-of-a-banach-valued-function|벡터값 적분]]의 (4)의 (i)과 (ii)에 의해 적분의 차분몫과 도함수의 적분의 차이는 그 상한에 원의 길이를 곱한 것 이하이므로, $P$는 $s_0$ 가까이에서 두 번 연속미분가능하다. $e \in \operatorname{Ran}P(s_0)$이 단위벡터이면 $s_0$ 가까이에서 $\langle P(s)e, e \rangle > 0$이고
$$
\lambda(s) = \frac{\langle A(s)P(s)e, e \rangle}{\langle P(s)e, e \rangle}
$$
이므로 $\lambda$도 그렇다.

$P^2 = P$를 미분하면 $P'P + PP' = P'$이고, 양쪽에 $P$를 곱하면 $PP'P = o$이다. $Q = i_H - P$를 양쪽에 곱하면 $QP'Q = o$이다. $(A - \lambda)P = o$를 미분한
$$
(A' - \lambda')P + (A - \lambda)P' = o
$$
의 왼쪽에 $P$를 곱하면 $\lambda'P = PA'P$이고, $P \ne o$이므로 $|\lambda'| \le h_1$이다. 왼쪽에 $S$를 곱하면 $SP = o$이므로 $QP' = -SA'P$이고, $P'P = QP'P = -SA'P$이다. 수반을 잡으면 $PP' = -PA'S$이다. 그러므로 $P' = -SA'P - PA'S$이고, $x \in H$에서
$$
\begin{aligned}
\lVert P'x \rVert^2 &= \lVert SA'Px \rVert^2 + \lVert PA'Sx \rVert^2 \\
&\le \frac{h_1^2}{d^2}\bigl(\lVert Px \rVert^2 + \lVert Qx \rVert^2\bigr)
\end{aligned}
$$
이다.

**(2).** $K = [P', P]$는 연속이고 $K^* = PP' - P'P = -K$이므로 $iK$는 자기수반이다. [[unitary-groups-and-their-generators|유니터리 군]] $U_0 = i_H$와 다이슨 급수 항목의 (1), (3)을 $B(s) = iK(s)$에 쓰면 $W$가 정확히 하나 있고 전사인 유니터리 사상이다. $PP'P = o$를 쓰면
$$
\begin{aligned}
P' + PK &= P' - PP' = P'P, \\
KP &= P'P
\end{aligned}
$$
이므로 $P' + PK = KP$이다. $x \in H$에서 $q(s) = P(s)W(s)x - W(s)P(0)x$로 두면 $q' = (P' + PK)Wx - KWP(0)x = Kq$이고 $q(0) = 0$이다. 유일성에 의해 $q = 0$이다.

**(3).** $\varphi(s) = W(s)y_0$라 하자. (2)에 의해 $P\varphi = \varphi$이고 $\lVert \varphi \rVert = \lVert y_0 \rVert$이며
$$
\varphi' = P'P\varphi - PP'P\varphi = P'\varphi
$$
이다. $P'\varphi = P'P\varphi \in \operatorname{Ker}P$이므로 $\chi = SP'\varphi$는 $(A - \lambda)\chi = P'\varphi$를 만족한다. $z(s) = e^{iT\int_0^s\lambda}y_T(s)$는 $z' = -iT(A - \lambda)z$를 만족한다. $\rho = z - \varphi - \frac{i}{T}\chi$라 하면 $(A - \lambda)\varphi = 0$이므로
$$
\begin{aligned}
\rho' &= -iT(A - \lambda)z - P'\varphi - \frac{i}{T}\chi' \\
&= -iT(A - \lambda)\rho + (A - \lambda)\chi \\
&\quad - P'\varphi - \frac{i}{T}\chi' \\
&= -iT(A - \lambda)\rho - \frac{i}{T}\chi'
\end{aligned}
$$
이다. $A - \lambda$가 자기수반이므로 $\frac{d}{ds}\lVert \rho \rVert^2 = 2\operatorname{Re}\langle -\frac{i}{T}\chi', \rho \rangle \le \frac{2}{T}\lVert \chi' \rVert\lVert \rho \rVert$이고, $\epsilon > 0$에 대하여 $(\lVert \rho \rVert^2 + \epsilon)^{1/2}$의 도함수는 $\frac{1}{T}\lVert \chi' \rVert$ 이하이다. 적분하고 $\epsilon$을 $0$으로 보내면 $\lVert \rho(s) \rVert \le \lVert \rho(0) \rVert + \frac{1}{T}\int_0^s\lVert \chi' \rVert$이다. $z(0) = \varphi(0)$이므로
$$
\begin{aligned}
&\lVert z(s) - \varphi(s) \rVert \\
&\quad \le \frac{1}{T}\Bigl(\lVert \chi(s) \rVert + \lVert \chi(0) \rVert \\
&\qquad + \int_0^1\lVert \chi' \rVert\Bigr)
\end{aligned}
$$
이다. $\lVert \chi \rVert \le \frac{1}{d} \cdot \frac{h_1}{d}\lVert y_0 \rVert$이다.

**$\chi'$의 크기.** $(A - \lambda + P)(S + P) = i_H$이고 순서를 바꾸어도 같으므로 $S = (A - \lambda + P)^{-1} - P$는 연속미분가능하다. $(A - \lambda)S = Q$를 미분하고 왼쪽에 $S$를 곱하면 $QS' = -S(A' - \lambda')S - SP'$이고, $PS = o$를 미분하면 $PS' = -P'S$이다. $x \in \operatorname{Ker}P$이면 $QP'x = QP'Qx = 0$이므로 $SP'x = 0$이고
$$
S'x = -P'Sx - S(A' - \lambda')Sx
$$
이며 그 노름은 $\bigl(\frac{h_1}{d^2} + \frac{2h_1}{d^2}\bigr)\lVert x \rVert$ 이하이다. 이것을 $x = P'\varphi$에 쓰면
$$
\lVert S'P'\varphi \rVert \le \frac{3h_1^2}{d^3}\lVert y_0 \rVert
$$
이다. 다음으로 $\chi' = S'P'\varphi + SP''\varphi + SP'\varphi'$이다. $\varphi' = P'\varphi \in \operatorname{Ker}P$이므로 $SP'\varphi' = 0$이다. 남은 것은 $SP''\varphi$이다. $P'P = -SA'P$를 미분하면
$$
\begin{aligned}
P''P &= -P'P' - S'A'P - SA''P \\
&\quad - SA'P'
\end{aligned}
$$
이고, $S$를 왼쪽에 곱하고 $\varphi$에 쓴다. $SP'P'\varphi = 0$이고 $SS' = S(QS') = -S^2(A' - \lambda')S - S^2P'$이므로
$$
\begin{aligned}
SP''\varphi &= S^2(A' - \lambda')SA'\varphi \\
&\quad + S^2P'A'\varphi \\
&\quad - S^2A''\varphi - S^2A'P'\varphi
\end{aligned}
$$
이다. 그 노름은 $\bigl(\frac{2h_1^2}{d^3} + \frac{h_1^2}{d^3} + \frac{h_2}{d^2} + \frac{h_1^2}{d^3}\bigr)\lVert y_0 \rVert$ 이하이다. 모으면 $\lVert \chi' \rVert \le \bigl(\frac{h_2}{d^2} + \frac{7h_1^2}{d^3}\bigr)\lVert y_0 \rVert$이고 첫 부등식이 나온다. $e^{-iT\int\lambda}\varphi(s) \in \operatorname{Ran}P(s)$이고 $i_H - P(s)$의 노름은 $1$ 이하이므로 둘째 부등식도 나온다.

**(4).** $\langle \psi, \psi \rangle = 1$을 미분하면 $2\operatorname{Re}\langle \psi', \psi \rangle = 0$이다. $W(s)$는 $\operatorname{Ran}P(0)$을 $\operatorname{Ran}P(s)$로 보내는 전단사를 주므로 $\operatorname{Ran}P(s)$도 $1$차원이고, $\varphi = c\psi$인 $c = \langle \varphi, \psi \rangle$는 C¹이다. $\varphi' = P'\varphi \in \operatorname{Ker}P$이므로
$$
0 = \langle \varphi', \psi \rangle = c' + c\langle \psi', \psi \rangle
$$
이고 $c(0) = 1$이다.

**(5).** $\sigma_z = \operatorname{diag}(1, -1)$, $\sigma_y = \begin{pmatrix}0 & -i \\ i & 0\end{pmatrix}$라 하고
$$
\begin{aligned}
\Theta(s) &= \exp\Bigl(-\frac{i\pi s}{2}\sigma_y\Bigr) \\
&= \begin{pmatrix}\cos\frac{\pi s}{2} & -\sin\frac{\pi s}{2} \\ \sin\frac{\pi s}{2} & \cos\frac{\pi s}{2}\end{pmatrix}
\end{aligned}
$$
로 두면 $A(s) = \frac{1}{2}\Theta(s)\sigma_z\Theta(s)^{-1}$이다. 고윳값은 $\pm\frac{1}{2}$이므로 $d = 1$이고, $i_H - P(s)$는 $\Theta(s)(0, 1)$이 생성하는 직선으로의 사영이다. $w = \Theta^{-1}y_T$는
$$
w' = -\frac{i}{2}(T\sigma_z - \pi\sigma_y)w
$$
를 만족한다. $N = T\sigma_z - \pi\sigma_y$는 $N^2 = \Omega^2i_H$를 만족하므로
$$
\begin{aligned}
w(s) &= \Bigl(\cos\frac{\Omega s}{2} \\
&\quad - \frac{i}{\Omega}\sin\frac{\Omega s}{2}\,N\Bigr)(1, 0)
\end{aligned}
$$
이다. $N(1, 0) = (T, -i\pi)$이므로 둘째 성분의 크기는 $\frac{\pi}{\Omega}|\sin\frac{\Omega s}{2}|$이고, 이것이 $\lVert y_T(s) - P(s)y_T(s) \rVert$이다.
:::

## 예시와 반례

:::example[한계와 실제]
(5)의 예에서 $h_1 = \frac{\pi}{2}$, $h_2 = \frac{\pi^2}{2}$이므로 (3)의 상수는 $C = \pi + \frac{9\pi^2}{4} \approx 25.3$입니다. 실제로 $s = 1$에서 벗어난 크기에 $T$를 곱하면 다음과 같습니다.

| $T$ | $20$ | $40$ | $80$ | $160$ |
|---|---|---|---|---|
| $T$를 곱한 값 | $1.99$ | $2.93$ | $2.27$ | $3.13$ |

값은 줄어들지 않고 $\pi$ 아래에서 오르내립니다. 그러므로 $\frac{1}{T}$보다 빠르게 작아지지 않고, (3)의 $T$의 지수는 더 좋게 할 수 없습니다. 벗어난 상태를 볼 확률은 크기의 제곱이므로 $\frac{1}{T^2}$의 크기입니다.
:::

:::example[한 바퀴 돌려도 남는 부호]
(5)의 식에서 $\pi s$를 $2\pi s$로 바꾸면 자기장이 한 바퀴 돌아 $A(1) = A(0)$이 됩니다. 고유벡터 $\psi(s) = (\cos\pi s, \sin\pi s)$는 실수 벡터이므로 $\langle \psi', \psi \rangle = 0$이고, (4)에 의해 $W(1)y_0 = \psi(1) = -y_0$입니다. 작용소는 제자리로 돌아왔지만 상태에는 빠른 위상 말고도 부호 $-1$이 남습니다. 이 부호는 $T$에 상관없고, 길이 어떻게 놓였는지만으로 정해집니다.
:::

:::counterexample[준위가 만나면]
$H = \mathbb{C}^2$이고 $A(s) = (s - \frac{1}{2})\sigma_z$라 합시다. 해는 성분마다 위상만 바뀌므로 $y_0 = (1, 0)$에서 출발하면 언제나 $(1, 0)$의 배수입니다. $s < \frac{1}{2}$에서 $(1, 0)$은 가장 작은 고윳값 $s - \frac{1}{2}$의 고유벡터이지만 $s > \frac{1}{2}$에서는 가장 큰 고윳값의 고유벡터입니다. 가장 작은 고윳값의 고유공간에서 벗어난 크기는 $T$가 아무리 커도 $1$입니다. $s = \frac{1}{2}$에서 두 준위가 만나 $d > 0$인 가정이 깨졌기 때문입니다.

만나지 않고 간격이 아주 작게 남는 경우에도 $C$의 $\frac{1}{d^3}$ 때문에 정리가 쓸모 있으려면 $T$가 그만큼 커야 합니다.
:::

## 확인 질문

:::check[$P(s)$가 $s$에 상관없고 $y_0 \in \operatorname{Ran}P$이면 $y_T$는 무엇인가?]
$A(s)$의 고윳값은 바뀌어도 됩니다. $P' = o$이므로 $W(s) = i_H$이고, $e^{-iT\int_0^s\lambda}y_0$가 방정식을 그대로 만족하므로 $y_T$와 같습니다. 이때 오차는 $T$가 작아도 $0$입니다.
:::

:::check[(3)에서 $T$를 두 배로 하면 고유공간 밖에서 상태를 볼 확률의 한계는 몇 배가 되는가?]
$\frac{1}{4}$배입니다. 벗어난 크기의 한계가 $\frac{C}{T}$이고 확률은 그 제곱이기 때문입니다.
:::
