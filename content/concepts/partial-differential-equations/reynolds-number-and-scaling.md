---
title: 레이놀즈 수와 닮은 흐름
title_en: The Reynolds Number and Similar Flows
aliases: [레이놀즈 수, 무차원화, 상사 법칙, 닮은 흐름, 나비에–스토크스 방정식의 크기 바꾸기, Reynolds number, nondimensionalization, dynamic similarity, scaling of the Navier–Stokes equations]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "76D05", "35B06"]
level: grad
summary: 길이와 속도의 단위를 흐름에 맞추어 바꾸면 나비에–스토크스 방정식에 남는 수는 레이놀즈 수 하나뿐이다. 레이놀즈 수가 같은 두 흐름은 단위만 다른 같은 흐름이다. 점성을 그대로 둔 채 크기를 바꾸는 대칭과 그때 에너지가 변하는 비율도 구한다.
requires: [incompressible-navier-stokes-equations, linear-change-of-variables-in-pde, change-of-variables-on-open-sets, integral-on-an-open-set]
proof: full
sources:
  - ref: schoeffel-fluid-mechanics
    loc: "§12 (pp.49–51)"
    checked: original
    note: "출처는 레이놀즈 수를 UL/ν 로 두고 물에서 속도 1 m/s, 길이 1 m 이면 약 10⁶ 이라 적은 뒤, 단위를 바꾼 방정식, 변환 v → λv(λx, λ²t), 레이놀즈 수가 같은 흐름이 닮았다는 법칙을 계산 없이 적는다. 레이놀즈 수가 작으면 대류항을 버릴 수 있다는 것은 항의 크기를 견주어 설명한다. 이 항목의 (1), (2), (3), (5)에 해당한다. 힘이 있는 경우와 에너지의 변화 비율은 이 사이트에서 썼다."
  - ref: maekawa-mazzucato-inviscid-limit
    loc: "1절 (p.1)"
    checked: original
    note: "출처는 레이놀즈 수를 특징적인 속도와 길이의 곱을 동점성계수로 나눈 것으로 정한다. 이 항목의 R 와 같다."
  - ref: veysey-goldenfeld-simple-viscous-flows
    loc: "I.A절, 식 (1) (p.4); I.B절, 식 (6) (p.10)"
    checked: original
    note: "출처는 물체의 반지름과 멀리서의 속도로 레이놀즈 수를 정하고, 압력도 점성에 맞춘 단위로 재어 정상 흐름의 방정식을 R(u·∇)u = −∇p + ∇²u 로 적는다. 이 항목의 (5)에서 시각에 따르지 않는 경우이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고, $\Omega$, $I$, 동점성계수 $\nu > 0$, 힘 $f$, 나비에–스토크스 방정식과 그 고전적 해 $(u, p)$는 [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]]의 것이다.

**레이놀즈 수.** 길이 $L > 0$과 속도 $U > 0$을 하나씩 정하자. 보통은 물체의 크기와 멀리서의 속도처럼 흐름을 대표하는 값을 고른다.
$$
R = \frac{UL}{\nu}
$$
을 $L$과 $U$에 대한 **레이놀즈 수**(Reynolds number)라 한다. 흔히 $\mathrm{Re}$로도 쓴다.

다음이 성립한다. $(u, p)$는 힘이 $f$인 나비에–스토크스 방정식의 $\Omega \times I$에서의 고전적 해이다.

1. (**단위를 바꾼 방정식**) $\Omega_* = \{y \in \mathbb{R}^n : Ly \in \Omega\}$, $I_* = \{s \in \mathbb{R} : Ls/U \in I\}$라 하고 $\Omega_* \times I_*$에서
   $$
   \begin{aligned}
   u_*(y, s) &= \frac{1}{U}\,u\Bigl(Ly, \frac{L}{U}s\Bigr), \\
   p_*(y, s) &= \frac{1}{U^2}\,p\Bigl(Ly, \frac{L}{U}s\Bigr), \\
   f_*(y, s) &= \frac{L}{U^2}\,f\Bigl(Ly, \frac{L}{U}s\Bigr)
   \end{aligned}
   $$
   로 두자. $(u_*, p_*)$는 방정식
   $$
   \begin{aligned}
   &\partial_su_* + (u_* \cdot \nabla)u_* \\
   &\ = -\operatorname{grad} p_* + \frac{1}{R}\operatorname{lap} u_* + f_*, \\
   &\operatorname{div} u_* = 0
   \end{aligned}
   $$
   의 고전적 해이다. 거꾸로 이 방정식의 고전적 해 $(u_*, p_*)$에서 위의 식으로 정한 $(u, p)$는 처음 방정식의 고전적 해이다.
2. (**닮은 흐름**) $f = 0$이라 하자. $L', U', \nu'$이 양수이고 $U'L'/\nu' = UL/\nu$이면
   $$
   \begin{aligned}
   u'(x, t) &= \frac{U'}{U}\,u\Bigl(\frac{L}{L'}x, \frac{LU'}{L'U}t\Bigr), \\
   p'(x, t) &= \frac{U'^2}{U^2}\,p\Bigl(\frac{L}{L'}x, \frac{LU'}{L'U}t\Bigr)
   \end{aligned}
   $$
   는 동점성계수가 $\nu'$이고 힘이 $0$인 나비에–스토크스 방정식의 고전적 해이다. 정의역은 $(Lx/L', LU't/(L'U)) \in \Omega \times I$인 $(x, t)$ 전체이다.
3. (**점성을 그대로 두는 크기 바꾸기**) $\lambda > 0$이면
   $$
   \begin{aligned}
   u_\lambda(x, t) &= \lambda\,u(\lambda x, \lambda^2t), \\
   p_\lambda(x, t) &= \lambda^2p(\lambda x, \lambda^2t)
   \end{aligned}
   $$
   는 동점성계수가 같은 $\nu$이고 힘이 $\lambda^3f(\lambda x, \lambda^2t)$인 나비에–스토크스 방정식의 고전적 해이다.
4. (**에너지가 변하는 비율**) $\Omega = \mathbb{R}^n$이고 (3)의 $u_\lambda$에 대하여, 시각 $\lambda^2t$의 $|u|^2$이 $\mathbb{R}^n$에서 [[integral-on-an-open-set|절대적분가능]]하다고 하자. 그러면
   $$
   \begin{aligned}
   &\int_{\mathbb{R}^n} |u_\lambda(x, t)|^2\,dx \\
   &\ = \lambda^{2 - n}\int_{\mathbb{R}^n} |u(x, \lambda^2t)|^2\,dx
   \end{aligned}
   $$
   이다.
5. (**작은 레이놀즈 수**) (1)에서 $f = 0$이라 하고 $\widetilde{p} = Rp_*$로 두면
   $$
   \begin{aligned}
   &R\bigl(\partial_su_* + (u_* \cdot \nabla)u_*\bigr) \\
   &\quad = -\operatorname{grad} \widetilde{p} + \operatorname{lap} u_*
   \end{aligned}
   $$
   이다. 왼쪽에 $0$을 놓은 식은 $\operatorname{div} u_* = 0$과 함께 시각에 따르지 않는 스토크스 방정식이다.
:::

:::english
Let $n$ be a natural number. The set $\Omega$, the interval $I$, the kinematic viscosity $\nu > 0$, the force $f$, the Navier–Stokes equations and their classical solutions $(u, p)$ are those of the entry on the incompressible Navier–Stokes equations.

**The Reynolds number.** Fix a length $L > 0$ and a speed $U > 0$. Usually one takes values typical of the flow, such as the size of a body and the speed far away. The number $R = UL/\nu$ is called the **Reynolds number** with respect to $L$ and $U$. It is often written $\mathrm{Re}$.

The following hold. Here $(u, p)$ is a classical solution of the Navier–Stokes equations with force $f$ on $\Omega \times I$.

1. (The equations in changed units) Let $\Omega_* = \{y \in \mathbb{R}^n : Ly \in \Omega\}$ and $I_* = \{s \in \mathbb{R} : Ls/U \in I\}$, and on $\Omega_* \times I_*$ put $u_*(y, s) = \frac{1}{U}u(Ly, \frac{L}{U}s)$, $p_*(y, s) = \frac{1}{U^2}p(Ly, \frac{L}{U}s)$ and $f_*(y, s) = \frac{L}{U^2}f(Ly, \frac{L}{U}s)$. Then $(u_*, p_*)$ is a classical solution of
   $$
   \begin{aligned}
   &\partial_su_* + (u_* \cdot \nabla)u_* \\
   &\ = -\operatorname{grad} p_* + \frac{1}{R}\operatorname{lap} u_* + f_*, \\
   &\operatorname{div} u_* = 0.
   \end{aligned}
   $$
   Conversely, for every classical solution $(u_*, p_*)$ of these equations the pair $(u, p)$ given by the formulas above is a classical solution of the original equations.
2. (Similar flows) Let $f = 0$. If $L', U', \nu'$ are positive and $U'L'/\nu' = UL/\nu$, then $u'(x, t) = \frac{U'}{U}u\bigl(\frac{L}{L'}x, \frac{LU'}{L'U}t\bigr)$ and $p'(x, t) = \frac{U'^2}{U^2}p\bigl(\frac{L}{L'}x, \frac{LU'}{L'U}t\bigr)$ form a classical solution of the Navier–Stokes equations with kinematic viscosity $\nu'$ and no force. The domain consists of all $(x, t)$ with $(Lx/L', LU't/(L'U)) \in \Omega \times I$.
3. (The scaling that keeps the viscosity) For $\lambda > 0$, $u_\lambda(x, t) = \lambda\,u(\lambda x, \lambda^2t)$ and $p_\lambda(x, t) = \lambda^2p(\lambda x, \lambda^2t)$ form a classical solution of the Navier–Stokes equations with the same kinematic viscosity $\nu$ and force $\lambda^3f(\lambda x, \lambda^2t)$.
4. (How the energy changes) Let $\Omega = \mathbb{R}^n$ and, for $u_\lambda$ as in (3), let $|u|^2$ at time $\lambda^2t$ be absolutely integrable on $\mathbb{R}^n$. Then $\int_{\mathbb{R}^n} |u_\lambda(x, t)|^2\,dx = \lambda^{2 - n}\int_{\mathbb{R}^n} |u(x, \lambda^2t)|^2\,dx$.
5. (Small Reynolds numbers) In (1) let $f = 0$ and put $\widetilde{p} = Rp_*$. Then $R\bigl(\partial_su_* + (u_* \cdot \nabla)u_*\bigr) = -\operatorname{grad} \widetilde{p} + \operatorname{lap} u_*$. With $0$ in place of the left side, and together with $\operatorname{div} u_* = 0$, these are the Stokes equations without time dependence.
:::

## 직관

방정식에는 길이와 시간의 단위가 들어 있지만 자연은 우리가 미터를 쓰는지 모릅니다. 물체의 크기를 길이의 단위로, 멀리서의 속도를 속도의 단위로 쓰면 방정식에 남는 수는 $1/R$ 하나입니다. 그래서 크기도 빠르기도 유체도 다른 두 흐름이 단위만 바꾼 같은 흐름일 수 있습니다. 작은 모형을 풍동에 넣어 큰 비행기를 연구하는 근거가 (2)입니다.

$R$는 두 힘을 견준 수로 읽습니다. 대류항의 크기는 $U^2/L$쯤이고 점성의 항은 $\nu U/L^2$쯤이어서 그 비가 $R$입니다. 다만 이것은 흐름이 길이 $L$에 걸쳐 고르게 변할 때의 짐작입니다. $R$가 커도 벽 가까이에서는 속도가 훨씬 짧은 거리에서 변하므로 점성의 항을 버릴 수 없습니다.

$R$가 아주 작으면 (5)의 왼쪽이 작아 보입니다. 이것을 $0$으로 놓아 스토크스 방정식을 얻는 것은 형식적인 계산입니다. 해가 정말로 스토크스 방정식의 해에 가까워지는지는 영역과 경계 조건에 따라 따로 증명해야 하는 말이고, (5)는 그것을 주장하지 않습니다.

(3)은 단위를 바꾸면서도 $R$를 그대로 두는 변환입니다. 길이를 $1/\lambda$배로 줄이면 속도는 $\lambda$배가 됩니다. (4)에 의하면 이때 에너지는 $n = 2$에서 변하지 않고 $n = 3$에서는 $1/\lambda$배가 됩니다. 3차원에서는 작은 곳에 모인 빠른 흐름이 에너지를 적게 씁니다. 그래서 에너지가 유한하다는 것만으로는 아주 작은 크기에서 일어나는 일을 다스리기 어렵습니다. 3차원에서 매끄러운 처음 속도의 해가 언제까지나 매끄러운지는 아직 풀리지 않은 문제이고, 이 비율은 그 어려움을 설명할 때 흔히 드는 것입니다.

## 증명

:::idea
좌표마다 수를 곱하는 변수 바꾸기이다. 항마다 앞에 나오는 인수를 견준다.
:::

:::hint
$\partial_su_*$, $(u_* \cdot \nabla)u_*$, $\operatorname{grad} p_*$에는 모두 같은 인수 $L/U^2$이 나온다. $\operatorname{lap} u_*$에는 무엇이 나오는가?
:::

:::proof
먼저 일반의 계산을 한다. $\alpha$, $\beta$, $\gamma$가 양수이고
$$
\begin{aligned}
v(x, t) &= \alpha\,u(\beta x, \gamma t), \\
q(x, t) &= \alpha^2p(\beta x, \gamma t)
\end{aligned}
$$
라 하자. [[linear-change-of-variables-in-pde|편미분방정식의 일차 변수 바꾸기]]의 (2)와 같은 계산으로($t$가 끝점이면 한쪽 미분계수에 한 변수의 연쇄법칙을 쓴다) $v$와 $q$의 편도함수는 있고 연속이며, 오른쪽의 값을 $(\beta x, \gamma t)$에서 계산할 때
$$
\begin{aligned}
\partial_tv &= \alpha\gamma\,\partial_tu, \\
(v \cdot \nabla)v &= \alpha^2\beta\,(u \cdot \nabla)u, \\
\operatorname{grad} q &= \alpha^2\beta\operatorname{grad} p, \\
\operatorname{lap} v &= \alpha\beta^2\operatorname{lap} u, \\
\operatorname{div} v &= \alpha\beta\operatorname{div} u = 0
\end{aligned}
$$
이다. $\gamma = \alpha\beta$이면 앞의 세 인수는 모두 $\alpha^2\beta$이고, $u$의 방정식에 $\alpha^2\beta$를 곱하면
$$
\begin{aligned}
&\partial_tv + (v \cdot \nabla)v \\
&\ = -\operatorname{grad} q + \frac{\alpha\nu}{\beta}\operatorname{lap} v \\
&\quad + \alpha^2\beta f(\beta x, \gamma t) \qquad (*)
\end{aligned}
$$
이다.

**1의 증명.** $\alpha = 1/U$, $\beta = L$, $\gamma = L/U$로 둔다. $\gamma = \alpha\beta$이고 $\alpha\nu/\beta = \nu/(UL) = 1/R$, $\alpha^2\beta = L/U^2$이다. 거꾸로는 $(u_*, p_*)$에 $\alpha = U$, $\beta = 1/L$, $\gamma = U/L$로 같은 계산을 한다.

**2의 증명.** $\alpha = U'/U$, $\beta = L/L'$, $\gamma = LU'/(L'U)$로 둔다. $\gamma = \alpha\beta$이고 가정에 의해
$$
\frac{\alpha\nu}{\beta} = \frac{U'L'}{UL}\,\nu = \nu'
$$
이다.

**3의 증명.** $\alpha = \beta = \lambda$, $\gamma = \lambda^2$으로 둔다. $\alpha\nu/\beta = \nu$이고 $\alpha^2\beta = \lambda^3$이다.

**4의 증명.** $x$를 $\lambda x$로 보내는 사상의 야코비 행렬식은 $\lambda^n$이다. [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (3)에 의해
$$
\begin{aligned}
&\int_{\mathbb{R}^n} |u(x, \lambda^2t)|^2\,dx \\
&\ = \lambda^n\int_{\mathbb{R}^n} |u(\lambda x, \lambda^2t)|^2\,dx
\end{aligned}
$$
이고 $|u_\lambda(x, t)|^2 = \lambda^2|u(\lambda x, \lambda^2t)|^2$이다.

**5의 증명.** (1)의 방정식에 $R$를 곱한다. 왼쪽을 $0$으로 놓으면 $-\operatorname{lap} u_* + \operatorname{grad} \widetilde{p} = 0$이고, 이것은 $\nu = 1$이고 힘이 $0$이며 시각에 따르지 않는 스토크스 방정식이다.
:::

## 예시와 반례

:::example[자동차와 작은 모형]
길이 $4\ \mathrm{m}$인 자동차가 공기 속을 $20\ \mathrm{m/s}$로 달립니다. 공기의 동점성계수를 $1.5 \times 10^{-5}\ \mathrm{m^2/s}$로 잡으면 $R = 80/(1.5 \times 10^{-5}) \approx 5.3 \times 10^6$입니다. 길이 $1\ \mathrm{m}$인 모형으로 같은 $R$를 얻으려면 공기에서는 $80\ \mathrm{m/s}$의 바람이 필요합니다. 동점성계수가 $10^{-6}\ \mathrm{m^2/s}$인 물에서는 약 $5.3\ \mathrm{m/s}$면 됩니다. 물이 공기보다 잘 흐르지 않을 것 같지만 $\nu$로 견주면 물이 더 작습니다.

닮은 흐름에서 압력은 그대로가 아니라 $U'^2/U^2$배입니다((2)). 모형에서 잰 압력은 이 비율로 고쳐 읽습니다. 여기의 압력은 밀도로 나눈 것이므로 유체가 다르면 밀도의 비도 곱해야 합니다.
:::

:::example[헤엄치는 세균과 사람]
물속에서 몸길이 $10^{-6}\ \mathrm{m}$인 세균이 $3 \times 10^{-5}\ \mathrm{m/s}$로 헤엄치면 $R = 3 \times 10^{-5}$입니다. 몸길이 $2\ \mathrm{m}$인 사람이 $1\ \mathrm{m/s}$로 헤엄치면 $R = 2 \times 10^6$입니다. 같은 물이지만 세균에게는 점성의 항이, 사람에게는 대류항이 방정식의 큰 몫을 차지합니다.
:::

:::counterexample[중력까지 닮게 만들 수 없는 경우]
힘이 있으면 $R$만 맞추어서는 닮은 흐름이 되지 않습니다. 크기가 $g_0$인 중력에서 (1)의 $f_*$의 크기는 $g_0L/U^2$입니다. 같은 유체로 길이를 $1/10$로 줄인 모형에서 $R$를 맞추려면 속도는 $10$배여야 하고, 그러면 $g_0L/U^2$은 $1/1000$배가 됩니다. 물결처럼 중력이 압력에 흡수되지 않는 흐름의 모형 실험에서는 두 수를 한꺼번에 맞출 수 없습니다. 벽으로 막힌 흐름에서는 중력이 압력에 흡수되므로 이 문제가 없습니다.
:::

:::counterexample[길이를 달리 고른 두 레이놀즈 수]
관 속의 흐름에서 어떤 책은 $L$을 지름으로, 어떤 책은 반지름으로 잡습니다. 같은 흐름의 $R$가 두 배 차이 납니다. $R$의 값을 견줄 때는 $L$과 $U$를 무엇으로 골랐는지 함께 보아야 합니다.
:::

## 확인 질문

:::check[같은 물에서 길이를 두 배로 하면서 닮은 흐름을 만들려면 속도는 몇 배여야 하는가?]
절반이어야 합니다. $\nu$가 같으므로 $UL$이 같아야 합니다. 이때 시간의 단위 $L/U$는 네 배가 되어 같은 일이 네 배 천천히 일어납니다. (3)에서 $\lambda = 1/2$로 둔 것과 같습니다.
:::

:::check[나비에–스토크스 방정식의 해의 속도에 2를 곱한 것은 해인가?]
점성을 그대로 두면 대개 아닙니다. $2u$의 대류항은 네 배가 되지만 점성의 항은 두 배가 됩니다. 시간을 함께 바꾸어 $2u(x, 2t)$와 $4p(x, 2t)$로 두면 $(*)$에서 $\alpha = 2$, $\beta = 1$이므로 동점성계수가 $2\nu$인 방정식의 해입니다.
:::
