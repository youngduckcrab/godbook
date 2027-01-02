---
title: 르레–호프 약한 해
title_en: Leray–Hopf Weak Solution
aliases: [나비에–스토크스 방정식의 약한 해, 르레 해, 에너지 부등식을 만족하는 약한 해, Leray–Hopf solution, weak solution of the Navier–Stokes equations]
kind: definition
field: partial-differential-equations
msc: ["35Q30", "76D05", "35D30"]
level: grad
summary: "시각에 따르는 나비에–스토크스 방정식의 약한 해를 정하고, 처음 시각부터 잰 에너지 부등식까지 만족하는 것을 르레–호프 약한 해라 부른다. 시험장을 바꾸어도 같은 뜻이라는 것, 처음 속도로 강하게 수렴한다는 것, 시각에 따르는 시험장을 쓰는 등식, 고전적인 해와의 관계를 증명한다."
requires:
  - solenoidal-spaces
  - trilinear-form-of-navier-stokes
  - hilbert-space-valued-functions-of-time
  - l2-space-of-an-open-set
  - weakly-continuous-functions-with-finite-dissipation
  - energy-identity-for-coefficient-systems
  - energy-balance-of-viscous-flow
  - bounded-domain-with-smooth-boundary
  - connected-space
  - incompressible-navier-stokes-equations
  - divergence-and-the-inf-sup-condition
  - characterization-of-solenoidal-spaces
  - vanishing-boundary-values-criterion
  - weak-derivatives-of-classical-functions
  - leibniz-integral-rule
proof: full
sources:
  - ref: ozanski-pooley-leray-review
    loc: "4.2절, 정의 4.5 와 따름정리 4.6 (pp.44–45)"
    checked: original
    note: "출처는 전체 공간 ℝ³ 에서 힘이 없는 방정식을 다루고, 거의 모든 시각 s 에서 시작하는 에너지 부등식을 정의에 넣는다. 이 항목은 유계 영역과 주기 상자에서 힘이 있는 방정식을 다루고, 시각 0 에서 시작하는 부등식만 요구한다. (1)–(5)의 증명은 이 사이트에서 썼다."
  - ref: leray-viscous-liquid-translation
    loc: "§31 (원문 pp.240–241, PDF pp.97–99)"
    checked: original
    note: "출처는 전체 공간에서 난류 해를 정한다. 시각에 따르는 시험장을 쓴 등식 (5.15)와, 에너지와 소산을 더한 것이 커지지 않는다는 조건으로 적는다. 이 항목의 (4)가 그 등식에 해당하고, 에너지의 조건은 이 항목의 에너지 부등식과 꼴이 다르다."
  - ref: maeda-soga-chorin-projection
    loc: "1절, 식 (1.2) (p.2)"
    checked: original
    note: "출처는 3차원 유계 영역에서 힘이 있는 방정식의 르레–호프 약한 해를 시각과 공간의 시험장을 쓴 등식 (1.2)로 정하고, 에너지 부등식은 그 정의에 넣지 않는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \in \{2, 3\}$이고 $\nu > 0$이다. 두 틀 (D), (P)와 $(\mathcal{V}, V, H)$, $\langle \mathsf{D}u, \mathsf{D}v \rangle$, $\lambda_k$, $e_k$, $c_k$, $P_K$는 [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 것이고 (P)에서는 $\Omega = Q$이다. $b$와 상수 $\kappa$는 [[trilinear-form-of-navier-stokes|나비에–스토크스의 삼중선형 형식]]의 것이고, $C([0, T]; X)$와 $C^1([0, T]; X)$는 [[hilbert-space-valued-functions-of-time|시각의 힐베르트 공간 값 함수]]의 것이다. $T > 0$, $u_0 \in H$이고 $f \in C([0, T]; \mathbf{L}^2(\Omega)^n)$이다. 부류 $\mathcal{W}_T$, 영집합 $Z_u$와 적분에 대한 약속은 [[weakly-continuous-functions-with-finite-dissipation|약하게 연속이고 소산이 유한한 함수]]의 것이다.

**약한 해.** $u \in \mathcal{W}_T$가 $u(0) = u_0$이고, 모든 $\varphi \in \mathcal{V}$와 $t \in [0, T]$에서 $v = J_\Omega\varphi$([[l2-space-of-an-open-set|열린집합의 𝐋² 공간]])로 두었을 때
$$
\begin{aligned}
&\langle u(t), v \rangle - \langle u_0, v \rangle \\
&\ = \int_0^t\bigl(-\nu\langle \mathsf{D}u, \mathsf{D}v \rangle - b(u, u, v) \\
&\qquad\quad + \langle f, v \rangle\bigr)\,ds
\end{aligned}
$$
이면, $u$를 처음 속도가 $u_0$이고 힘이 $f$인 나비에–스토크스 방정식의 $[0, T]$에서의 **약한 해**(weak solution)라 한다. 피적분함수는 $s \in [0, T] - Z_u$에서 정해지고 적분가능하다. $b(u, u, J_\Omega\varphi)$는 삼중선형 형식의 (6)의 $B_\varphi(u, u)$이다.

**르레–호프 약한 해.** 약한 해 $u$가 모든 $t \in [0, T]$에서
$$
\begin{aligned}
&\tfrac12\lVert u(t) \rVert^2 + \nu\int_0^t\lVert \mathsf{D}u \rVert^2\,ds \\
&\quad \le \tfrac12\lVert u_0 \rVert^2 + \int_0^t\langle f, u \rangle\,ds
\end{aligned}
$$
를 만족하면 **르레–호프 약한 해**(Leray–Hopf weak solution)라 한다. 이 식을 **에너지 부등식**이라 한다.

$f : [0, \infty) \to \mathbf{L}^2(\Omega)^n$이 연속이고 $u : [0, \infty) \to H$일 때, 모든 $T > 0$에서 $[0, T]$로 제한한 것이 약한 해이면 $u$를 $[0, \infty)$에서의 약한 해라 하고, 르레–호프 약한 해도 이렇게 정한다.

다음이 성립한다.

1. (**시험장**) $u \in \mathcal{W}_T$이고 $u(0) = u_0$이라 하자. 약한 해의 등식이 다음 가운데 어느 하나의 $v$ 모두와 모든 $t$에서 성립하면 나머지에서도 그렇다.
   - (가) $v = J_\Omega\varphi$, $\varphi \in \mathcal{V}$
   - (나) $v \in V$
   - (다) $v = e_k$, $k \in \mathbb{N}$

   이때
   $$
   \begin{aligned}
   g_k(s) &= -b(u(s), u(s), e_k) \\
   &\quad + \langle f(s), e_k \rangle
   \end{aligned}
   $$
   로 두면 $\gamma_k = -\nu\lambda_kc_k(u) + g_k$는 [[energy-identity-for-coefficient-systems|계수로 적은 에너지 등식]]의 뜻으로 $u$의 변화율의 계수이다.
2. (**시각의 이동과 제한**) $u$가 $[0, T]$에서의 약한 해이고 $0 \le a < T$이면, $s$에서의 값이 $u(a + s)$인 함수는 처음 속도가 $u(a)$이고 힘이 $f(a + s)$인 $[0, T - a]$에서의 약한 해이다. 르레–호프 약한 해를 $0 < T' < T$인 $[0, T']$으로 제한한 것은 르레–호프 약한 해이다.
3. (**크기와 처음 시각**) $u$가 르레–호프 약한 해이면 모든 $t$에서
   $$
   \begin{aligned}
   &\lVert u(t) \rVert^2 + \nu\int_0^t\lVert \mathsf{D}u \rVert^2\,ds \\
   &\quad \le \lVert u_0 \rVert^2 + \frac{1}{\nu\lambda_1}\int_0^t\lVert f \rVert^2\,ds
   \end{aligned}
   $$
   이고, $t \to 0$일 때 $H$에서 $u(t) \to u_0$이다.
4. (**시각에 따르는 시험장**) $u$가 약한 해이고 $v \in C([0, T]; V)$이며 $v \in C^1([0, T]; H)$라 하자. $0 \le a \le t \le T$이면
   $$
   \begin{aligned}
   &\langle u(t), v(t) \rangle + \nu\int_a^t\langle \mathsf{D}u, \mathsf{D}v \rangle\,ds \\
   &\ = \langle u(a), v(a) \rangle \\
   &\quad + \int_a^t\bigl(-b(u, u, v) + \langle f, v \rangle \\
   &\qquad\qquad + \langle u, v' \rangle\bigr)\,ds
   \end{aligned}
   $$
   이다.
5. (**고전적인 해**) 다음의 어느 경우에나 $\mathbf{u}(t) = J_\Omega u(\cdot, t)$는 처음 속도가 $\mathbf{u}(0)$이고 힘이 $J_\Omega f(\cdot, t)$인 르레–호프 약한 해이고, 에너지 부등식이 등식으로 성립한다.
   - (i) (D)에서 $\Omega$가 [[connected-space|연결]]이고 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]이며, $(u, p)$가 [[energy-balance-of-viscous-flow|점성 흐름의 에너지 등식]]의 뜻으로 $[0, T]$에서 경계까지 고전적인 해이고 $\partial\Omega \times [0, T]$에서 $u = 0$이며, $f$가 $\overline{\Omega} \times [0, T]$ 위의 연속함수로 늘어난다.
   - (ii) (P)에서 $(u, p)$가 [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]]의 $\mathbb{R}^n \times [0, T]$에서의 주기해이고, $f$는 연속이며 모든 좌표에 대하여 주기가 $2\pi$이고, 모든 $t$와 $i$에서 $\int_Qu_i(x, t)\,dx = 0$이다.
:::

:::english
Let $n \in \{2, 3\}$, $\nu > 0$, $T > 0$, $u_0 \in H$ and $f \in C([0, T]; \mathbf{L}^2(\Omega)^n)$; the frames (D) and (P), $(\mathcal{V}, V, H)$, $\lambda_k$, $e_k$, $b$, $\kappa$, the class $\mathcal{W}_T$ and the conventions on integrals are those of the items on the spaces $H$ and $V$, on the trilinear form and on weakly continuous functions with finite dissipation.

**Weak solution.** $u \in \mathcal{W}_T$ with $u(0) = u_0$ is a weak solution on $[0, T]$ with initial velocity $u_0$ and force $f$ if for all $v = J_\Omega\varphi$, $\varphi \in \mathcal{V}$, and all $t$, $\langle u(t), v \rangle - \langle u_0, v \rangle = \int_0^t(-\nu\langle \mathsf{D}u, \mathsf{D}v \rangle - b(u, u, v) + \langle f, v \rangle)\,ds$.

**Leray–Hopf weak solution.** A weak solution such that for every $t \in [0, T]$ the energy inequality $\frac12\lVert u(t) \rVert^2 + \nu\int_0^t\lVert \mathsf{D}u \rVert^2 \le \frac12\lVert u_0 \rVert^2 + \int_0^t\langle f, u \rangle$ holds. On $[0, \infty)$ both notions mean that every restriction to $[0, T]$ has the property.

1. (Test fields) For $u \in \mathcal{W}_T$ with $u(0) = u_0$ it is equivalent to require the identity for all $v = J_\Omega\varphi$ with $\varphi \in \mathcal{V}$, for all $v \in V$, or for all $v = e_k$. Then $-\nu\lambda_kc_k(u) + g_k$ with $g_k = -b(u, u, e_k) + \langle f, e_k \rangle$ are rate coefficients of $u$.
2. (Shift and restriction) If $u$ is a weak solution on $[0, T]$ and $0 \le a < T$, then $u(a + \cdot)$ is a weak solution on $[0, T - a]$ with initial velocity $u(a)$ and force $f(a + \cdot)$. The restriction of a Leray–Hopf weak solution to $[0, T']$, $0 < T' < T$, is one.
3. (Size and initial time) A Leray–Hopf weak solution satisfies $\lVert u(t) \rVert^2 + \nu\int_0^t\lVert \mathsf{D}u \rVert^2 \le \lVert u_0 \rVert^2 + \frac{1}{\nu\lambda_1}\int_0^t\lVert f \rVert^2$ and $u(t) \to u_0$ in $H$ as $t \to 0$.
4. (Time-dependent test fields) If $u$ is a weak solution and $v \in C([0, T]; V)$, $v \in C^1([0, T]; H)$, then for $0 \le a \le t \le T$ we have $\langle u(t), v(t) \rangle + \nu\int_a^t\langle \mathsf{D}u, \mathsf{D}v \rangle = \langle u(a), v(a) \rangle + \int_a^t(-b(u, u, v) + \langle f, v \rangle + \langle u, v' \rangle)$.
5. (Classical solutions) In each of the following cases $\mathbf{u}(t) = J_\Omega u(\cdot, t)$ is a Leray–Hopf weak solution with initial velocity $\mathbf{u}(0)$ and force $J_\Omega f(\cdot, t)$, and the energy inequality is an equality: (i) in (D), $\Omega$ is connected with smooth boundary, $(u, p)$ is classical up to the boundary on $[0, T]$ with $u = 0$ on $\partial\Omega \times [0, T]$, and $f$ extends continuously to $\overline{\Omega} \times [0, T]$; (ii) in (P), $(u, p)$ is a periodic solution on $\mathbb{R}^n \times [0, T]$, $f$ is continuous and periodic, and $\int_Qu_i(x, t)\,dx = 0$ for all $t$ and $i$.
:::

## 직관

속도가 미분되지 않는 곳이 있으면 나비에–스토크스 방정식을 점마다 확인할 수 없습니다. 그래도 방정식에 매끄러운 벡터장 $\varphi$를 곱해 적분한 식은 확인할 수 있습니다. 부분적분으로 미분을 $\varphi$에 넘기면 $u$에 필요한 것은 기울기의 제곱이 적분가능하다는 것뿐입니다. 시각에 대해서도 미분하지 않고 적분한 꼴로 적습니다.

시험장의 발산이 $0$이므로 압력은 식에서 사라집니다. 약한 해의 정의에 압력이 없는 것은 잊어서가 아니라, 압력이 할 일이 $u$의 발산을 $0$으로 지키는 것이고 그 일을 공간 $H$와 $V$가 이미 하고 있기 때문입니다.

등식 하나로는 모자란 것이 있습니다. 매끄러운 흐름이라면 시험장 자리에 $u$ 자신을 넣어 에너지의 변화를 계산합니다. 약한 해에서는 그것이 허락되지 않습니다. (4)가 시험장에 요구하는 것, 곧 시각에 대한 미분과 $V$에서의 연속을 $u$ 자신은 만족하지 않을 수 있습니다. 그래서 에너지가 저절로 늘지 않는다는 것을 조건으로 따로 적은 것이 르레–호프 약한 해입니다. 등호가 아니라 부등호인 까닭은, 근사한 흐름에서 극한을 잡는 동안 아주 잘게 흔들리는 부분의 에너지가 사라질 수 있기 때문입니다.

부등식은 시각 $0$에서 시작하는 것만 요구했습니다. 도중의 시각 $a$에서 시작하는 부등식은 여기서 따라 나온다고 말할 수 없습니다. 적게 요구할수록 이 이름의 해는 많아지고, 해가 하나뿐이라는 정리는 세집니다.

## 증명

:::idea
약한 해의 등식은 시험장 $v$에 대하여 선형이고 두 쪽의 차는 $\lVert \mathsf{D}v \rVert$의 상수배로 눌린다. 그래서 조밀한 집합에서 확인하면 $V$ 전체에서 성립한다. 처음 시각의 수렴은 에너지 부등식이 주는 노름의 상극한에서 나온다. 고전적인 해는 $t > 0$에서 확인하고 $t \to 0$으로 보낸다.
:::

:::hint
$v \in V$일 때 등식의 두 쪽의 차를 $\delta(v)$로 두고 $|\delta(v)| \le C\lVert \mathsf{D}v \rVert$인 $C$를 찾아보세요.
:::

:::hint
(3)에서는 $\langle f, u \rangle$를 $\lVert f \rVert^2$과 $\lVert \mathsf{D}u \rVert^2$으로 나누어 누르세요.
:::

:::proof
**피적분함수.** $v \in V$라 하자. $s \in [0, T]$와 $h \in V$에서
$$
\begin{aligned}
\Phi_v(s, h) &= -\nu\langle \mathsf{D}h, \mathsf{D}v \rangle - b(h, h, v) \\
&\quad + \langle f(s), v \rangle
\end{aligned}
$$
로 두면 삼중선형 형식의 (1)에 의해 $\Phi_v$는 $[0, T] \times V$에서 연속이고
$$
\begin{aligned}
&|\Phi_v(s, h)| \le \bigl(\nu\lVert \mathsf{D}h \rVert + \kappa\lVert \mathsf{D}h \rVert^2 \\
&\qquad + \lambda_1^{-1/2}\lVert f(s) \rVert\bigr)\lVert \mathsf{D}v \rVert \qquad (*)
\end{aligned}
$$
이다. 오른쪽은 $1 + \lVert \mathsf{D}h \rVert^2$의 상수배 이하이므로 약하게 연속이고 소산이 유한한 함수의 (3)의 (iii)에 의해 $\Phi_v(s, u(s))$는 적분가능하다.

**1의 증명.** $v \in V$에 대하여
$$
\begin{aligned}
\delta(v) &= \langle u(t), v \rangle - \langle u_0, v \rangle \\
&\quad - \int_0^t\Phi_v(s, u(s))\,ds
\end{aligned}
$$
로 둔다. $\delta$는 선형이고, $(*)$와 $\lVert v \rVert \le \lambda_1^{-1/2}\lVert \mathsf{D}v \rVert$에 의해 $v$와 관계없는 $C$가 있어 $|\delta(v)| \le C\lVert \mathsf{D}v \rVert$이다. $V$의 정의와 공간 $H$와 $V$ 항목의 (1)에 의해 $J_\Omega\varphi$($\varphi \in \mathcal{V}$) 전체는 $V$에서 조밀하고, 같은 항목의 (2)의 (iii)에 의해 $e_1, e_2, \dots$의 일차결합 전체도 그렇다. 그러므로 $\delta$가 (가)에서 사라지거나 (다)에서 사라지면 $V$ 전체에서 사라진다. 나머지는 $J_\Omega\varphi \in V$, $e_k \in V$에서 나온다.

$\langle \mathsf{D}u, \mathsf{D}e_k \rangle = \lambda_kc_k(u)$이므로 (다)의 피적분함수는 $\gamma_k$이다. $\Phi_{e_k}$와 $(*)$의 상수는 $k$마다 정해지므로 약하게 연속이고 소산이 유한한 함수의 (3)의 (ii)에 의해 $(\gamma_k)$의 표현족이 정해진다.

**2의 증명.** 그 항목의 (1)의 (ii)에 의해 옮긴 함수는 $\mathcal{W}_{T-a}$의 원소이다. 시각 $a + t$의 등식에서 시각 $a$의 등식을 뺀다. 제한에 대한 말은 정의에서 바로 나온다.

**3의 증명.** 거의 모든 $s$에서
$$
\begin{aligned}
2\langle f, u \rangle &\le 2\lambda_1^{-1/2}\lVert f \rVert\lVert \mathsf{D}u \rVert \\
&\le \nu\lVert \mathsf{D}u \rVert^2 + \frac{1}{\nu\lambda_1}\lVert f \rVert^2
\end{aligned}
$$
이다. 에너지 부등식에 $2$를 곱하고 넣으면 부등식을 얻는다. $t \to 0$이면 오른쪽은 $\lVert u_0 \rVert^2$으로 수렴하므로 $\limsup_{t \to 0}\lVert u(t) \rVert \le \lVert u(0) \rVert$이다. 약하게 연속이고 소산이 유한한 함수의 (1)의 (i)과 (6)에 의해 $u(t) \to u_0$이다.

**4의 증명.** 계수로 적은 에너지 등식의 (4)의 (ii)를 (1)의 $(g_k)$에 쓴다. $s \notin Z_u$이면
$$
\begin{aligned}
&\sum_{k=1}^{K}g_k(s)c_k(v(s)) \\
&\ = -b(u(s), u(s), P_Kv(s)) \\
&\quad + \langle f(s), P_Kv(s) \rangle
\end{aligned}
$$
이다. $\lVert \mathsf{D}P_Kv(s) \rVert \le \lVert \mathsf{D}v(s) \rVert \le M$인 수 $M$이 있으므로 이 절댓값은 $K$와 관계없이 $M(\kappa\lVert \mathsf{D}u \rVert^2 + \lambda_1^{-1/2}\lVert f \rVert)$ 이하이고, $V$에서 $P_Kv(s) \to v(s)$이므로 $K \to \infty$일 때 $-b(u, u, v) + \langle f, v \rangle$로 수렴한다.

**5의 증명.** *$\mathbf{u}(t) \in V$.* (i)에서는 [[divergence-and-the-inf-sup-condition|발산의 전사성과 하한-상한 조건]]의 (5)에 의해 $\Omega$가 사슬 영역이다. $t > 0$이면 $u(\cdot, t)$는 $\partial\Omega$에서 $0$이고 편도함수가 유계이므로, [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (i)에 의해 $\mathbf{u}(t) \in \mathbf{H}^1_0(\Omega)^n$이고 약한 도함수는 보통의 도함수가 준다. 발산이 $0$이므로 [[characterization-of-solenoidal-spaces|공간 H 와 V 의 특징]]의 (1)에 의해 $\mathbf{u}(t) \in V$이다. (ii)에서는 $u_i(\cdot, t)$의 편도함수도 주기적이므로 부분적분에서 $\alpha_k(\partial_ju_i) = k_j\beta_k(u_i)$, $\beta_k(\partial_ju_i) = -k_j\alpha_k(u_i)$이고, 공간 $H$와 $V$ 항목의 (4)의 (iv)의 합은 $\partial_ju_i$의 노름의 제곱의 합 이하이므로 유한하다. 그래서 $\mathbf{u}(t) \in \mathbf{H}^1_{\mathrm{per}}(Q)^n$이고, [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)과 같은 항목의 (4)의 (iii)에 의해 $\mathbf{u}(t) \in V$이다.

*부류 $\mathcal{W}_T$와 에너지.* 시각의 힐베르트 공간 값 함수의 (4)의 (i)을 성분마다 쓰면 $\mathbf{u} \in C([0, T]; \mathbf{L}^2(\Omega)^n)$이고, $H$는 닫혀 있으므로 $\mathbf{u}(0) \in H$이다. 같은 것을 $\partial_ju_i$에 쓰면 $0 < \delta < T$마다 $\mathbf{u} \in C([\delta, T]; V)$이다. 점성 흐름의 에너지 등식의 (1), (6)을 $[\delta, t]$에서 적분하면
$$
\begin{aligned}
&\tfrac12\lVert \mathbf{u}(t) \rVert^2 + \nu\int_\delta^t\lVert \mathsf{D}\mathbf{u} \rVert^2\,ds \\
&\quad = \tfrac12\lVert \mathbf{u}(\delta) \rVert^2 + \int_\delta^t\langle f, \mathbf{u} \rangle\,ds
\end{aligned}
$$
이다. $\delta \to 0$일 때 오른쪽은 수렴하므로 $\int_\delta^T\lVert \mathsf{D}\mathbf{u} \rVert^2$은 $\delta$와 관계없는 수 이하이다. $\lVert \mathsf{D}P_K\mathbf{u} \rVert^2$은 $[0, T]$에서 연속이므로 그 적분도 모든 $K$에서 그 수 이하이고 $\mathbf{u} \in \mathcal{W}_T$이다. 적분의 연속성에 의해 $\delta \to 0$으로 보낸 등식이 성립한다.

*약한 꼴.* $\varphi \in \mathcal{V}$이고 $t > 0$이라 하자. [[leibniz-integral-rule|라이프니츠 적분 규칙]]에 의해 $\int_\Omega\langle u, \varphi \rangle$의 미분계수는 $\int_\Omega\langle \partial_tu, \varphi \rangle$이다. 방정식을 넣고 부분적분한다. (i)에서는 $\varphi$의 받침이 $\Omega$ 안에 있고 (ii)에서는 모든 함수가 주기적이므로 경계의 항이 없다. $\operatorname{div}\varphi = 0$이므로 압력의 항이 사라지고, $\operatorname{div} u = 0$이므로
$$
\begin{aligned}
&\int_\Omega\langle (u \cdot \nabla)u, \varphi \rangle \\
&\quad = -\sum_{i,j=1}^{n}\int_\Omega u_ju_i\,\partial_j\varphi_i \\
&\quad = b(\mathbf{u}, \mathbf{u}, J_\Omega\varphi)
\end{aligned}
$$
이다. 둘째 등호는 삼중선형 형식의 (6)이다. 그러므로 미분계수는 $\Phi_v(t, \mathbf{u}(t))$($v = J_\Omega\varphi$)이다. $[\delta, t]$에서 적분하고 $\delta \to 0$으로 보낸다.
:::

## 예시와 반례

:::example[느려지는 층밀림 흐름]
주기 상자에서 $u(x, t) = e^{-\nu t}\sin x_2\,\mathbf{e}_1$은 힘이 없는 방정식의 해입니다($\mathbf{e}_1$은 첫째 표준기저벡터이고, $n = 2$로 봅니다). $\lVert u_0 \rVert^2 = \int_Q\sin^2x_2 = 2\pi^2$이고 $\lVert \mathsf{D}u \rVert^2 = 2\pi^2e^{-2\nu t}$이므로
$$
\begin{aligned}
&\tfrac12\lVert u(t) \rVert^2 + \nu\int_0^t\lVert \mathsf{D}u \rVert^2\,ds \\
&\ = \pi^2e^{-2\nu t} + \pi^2(1 - e^{-2\nu t}) = \pi^2
\end{aligned}
$$
입니다. (5)의 말대로 등식입니다.
:::

:::example[처음 속도가 끊어진 흐름]
$n = 2$인 주기 상자에서 $0 < x_2 < \pi$이면 $\mathbf{e}_1$, $\pi < x_2 < 2\pi$이면 $-\mathbf{e}_1$인 속도로 시작한다고 합니다. 두 층이 서로 반대로 미끄러지는 흐름이고, 이 속도는 $H$에 들지만 $V$에는 들지 않습니다. 홀수인 자연수 $m$에 걸친 합
$$
u(x, t) = \sum_{m \text{ 홀수}}\frac{4}{\pi m}e^{-\nu m^2t}\sin mx_2\,\mathbf{e}_1
$$
은 르레–호프 약한 해입니다. 속도가 $(g(x_2, t), 0)$의 꼴이면 $b(u, u, J_Q\varphi) = -\int_Qg^2\,\partial_1\varphi_1 = 0$이어서 비선형항이 사라지고, 남는 식은 계수마다의 방정식 $c_k' = -\nu\lambda_kc_k$이기 때문입니다.
$$
\begin{gathered}
\lVert u_0 \rVert^2 = 4\pi^2, \\
\lVert \mathsf{D}u(t) \rVert^2 = 32\sum_{m \text{ 홀수}}e^{-2\nu m^2t}
\end{gathered}
$$
이고, $t \to 0$이면 둘째 식은 $t^{-1/2}$의 꼴로 무한히 커집니다. 그래도 $0$부터 $\infty$까지의 적분은 $\frac{1}{\nu} \cdot 16 \cdot \frac{\pi^2}{8} = \frac{2\pi^2}{\nu}$으로 유한하고, 점성은 처음 에너지 $\frac12\lVert u_0 \rVert^2 = 2\pi^2$을 모두 씁니다. 정의가 기울기의 제곱을 시각에 대해 적분한 것만 유한하라고 하는 까닭이 이런 흐름에 있습니다.
:::

:::counterexample[한 시각의 값을 바꾼 함수]
앞의 느려지는 층밀림 흐름에서 $t = 1$일 때의 속도만 $0$으로 바꾼 함수를 생각합니다. 적분은 한 시각의 값에 흔들리지 않으므로 에너지 부등식은 모든 $t$에서 성립하고, 약한 해의 등식도 $t \ne 1$에서 성립합니다. 그러나 $t = 1$에서는 등식이 깨지고, 계수가 연속이 아니어서 $\mathcal{W}_T$에도 들지 않습니다. 등식을 거의 모든 시각이 아니라 모든 시각에 요구하므로 시각마다의 속도 $u(t)$가 뜻을 갖습니다.
:::

:::remark[부등식이 시작하는 시각]
르레–호프 약한 해의 정의는 책마다 조금씩 다릅니다. 시각 $0$뿐 아니라 거의 모든 시각 $a$에서 시작하는 에너지 부등식을 정의에 넣기도 합니다. (2)에서 시각을 옮겼을 때 르레–호프라는 말이 빠진 것은, 여기의 정의만으로는 $a$에서 시작하는 부등식을 얻지 못하기 때문입니다.
:::

## 확인 질문

:::check[힘 f 를 f + 𝖣q 로 바꾸면 약한 해는 어떻게 달라지는가? q 는 시각마다 𝐇¹(Ω), 주기 상자에서는 주기적인 𝐇¹ 의 원소이다.]
달라지지 않습니다. 시험장 $v$는 $H$의 원소이므로 공간 $H$와 $V$ 항목의 (3)에 의해 $\langle \mathsf{D}q, v \rangle = 0$입니다. 에너지 부등식의 $\langle \mathsf{D}q, u \rangle$도 $0$입니다. 기울기인 힘은 압력이 받아 낼 뿐 속도를 바꾸지 않습니다.
:::

:::check[약한 해의 시험장으로 u 자신을 쓸 수 없는 까닭은 무엇인가?]
(4)를 쓰려면 시험장이 $V$의 노름으로 연속이고 $H$의 값을 갖는 연속인 도함수가 있어야 합니다. $u \in \mathcal{W}_T$에서 아는 것은 기울기의 제곱이 시각에 대해 적분가능하다는 것과 계수마다 연속이라는 것뿐입니다.
:::

:::check[t → 0 일 때 u(t) 가 강하게 수렴하는 데 에너지 부등식의 어느 부분을 썼는가?]
$\lVert u(t) \rVert$의 상극한이 $\lVert u_0 \rVert$ 이하라는 것입니다. 약하게 연속인 함수가 강하게 수렴하지 못하는 것은 노름이 극한보다 큰 채로 남을 때뿐이고, 부등식이 그것을 막습니다. 정확한 등호는 필요하지 않습니다.
:::
