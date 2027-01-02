---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[계산이 이상할 때]
다음은 계산에서 본 일이다. 저마다 이 단원의 어느 결과가 그 일을 설명하는지 고르고, 어떻게 고치면 되는지 적어라. 결과를 쓸 수 없으면 까닭을 적어라.

1. 주기 상자를 짝수 개의 칸으로 나누고 속도와 압력을 모두 격자점에 두었다. 압력이 이웃한 점마다 오르내린다.
2. 정사각형을 한 방향의 대각선으로 나누고, 속도는 연속인 조각별 일차식, 압력은 삼각형마다 상수로 두었다. 힘을 아무리 바꾸어도 속도가 $0$이다.
3. 점성이 아주 작은 유체에 기울기인 힘만 주었다. 유체는 멈춰 있어야 하는데 크루제–라비아르 요소로 계산한 속도는 크다.
4. 유한요소의 속도는 발산이 정확히 $0$은 아니다. 대류항을 식 그대로 넣었더니 힘이 없는데 운동에너지가 커진다.
5. 벽으로 둘러싸인 그릇에서 코린의 투영법을 쓰고, 속도의 오차가 시각의 간격 $k$에 비례한다는 정리를 인용하였다.
:::

:::solution
**1.** [[staggered-grid-and-checkerboard-pressure|엇갈린 격자와 바둑판 압력]]의 (1)의 (iii)이다. 격자점의 홀짝만으로 정해지는 압력은 한 점에 모은 격자의 기울기가 $0$이므로 방정식에 나타나지 않고, 답에 얼마든지 섞인다. 속도를 칸의 벽에, 압력을 칸의 가운데에 두면 (1)의 (i)에 의해 그런 압력은 상수뿐이다.

**2.** [[unstable-velocity-pressure-pairs|불안정한 속도–압력 쌍]]의 (2)이다. 발산이 삼각형마다 $0$인 속도가 $0$뿐이므로 계산한 속도는 힘과 관계없이 $0$이다. 속도의 공간을 키워야 한다. 압력은 그대로 두고 속도를 변의 가운데 점에서만 잇는 [[crouzeix-raviart-element-for-stokes|크루제–라비아르 요소]]를 쓰면 그 항목의 (4)에 의해 하한-상한 조건이 성립한다.

**3.** [[error-of-the-crouzeix-raviart-method|크루제–라비아르 방법의 오차]]의 (4)이다. 기울기인 힘이 만드는 거짓 속도는 $\nu^{-1}$에 비례한다. 힘에서 알고 있는 기울기를 미리 빼어 압력에 넣고 계산하거나, 분할을 잘게 한다. (1)에 의해 이 속도의 $\lVert D_hu_h \rVert$는 $h/\nu$의 상수배 이하이다.

**4.** [[skew-symmetric-time-stepping|에너지를 지키는 이산화]]의 (1)이다. $b(a, v, v) = -\frac12\int(\operatorname{div} a)\lvert v \rvert^2$이 $0$이 아니어서 대류항이 에너지를 만든다. $b$를 $\widetilde{b}$로 바꾸면 이 값이 $0$이고, (2)의 방법은 시각의 간격이 무엇이든 에너지가 늘지 않는다.

**5.** [[error-of-the-projection-method|투영법의 오차]]의 (1)은 주기 상자에서만 증명한 것이므로 그릇에 쓸 수 없다. 벽에서는 둘째 단계가 압력의 법선도함수를 $0$으로 만들어, 벽 가까이의 압력을 믿을 수 없다. 오차의 차수를 말하려면 벽이 있는 경우의 정리를 따로 찾거나, 간격을 줄여 가며 재고 그것이 잰 값이라고 적어야 한다.
:::

:::exercise[칸막이 하나를 민 물]
$n = 2$, $N = 2$인 주기 격자를 생각한다. 칸은 $(0, 0)$, $(1, 0)$, $(0, 1)$, $(1, 1)$의 넷이고 $h = \pi$이다. 칸 $(0, 0)$과 $(1, 0)$ 사이의 벽에서만 속도가 있다. 곧 $V_1(0, 0) = 1$이고 나머지 일곱 값은 $0$이다.

1. [[staggered-grid-and-checkerboard-pressure|엇갈린 격자와 바둑판 압력]]의 (3)의 분해 $V = W + \mathsf{G}p$를 구하라.
2. $\mathsf{D}W = 0$을 칸 $(0, 0)$에서 확인하라. $\lVert W \rVert_h^2 / \lVert V \rVert_h^2$은 얼마인가? 나머지는 무엇이 가져갔는가?
3. 같은 여덟 값을 한 점에 모은 격자의 속도로 보고 $\mathsf{D}^{\mathrm{c}}V$를 계산하라. 무엇이 잘못되었는가?
:::

:::solution
**1.** $\mathsf{D}V$는 칸 $(0, 0)$에서 $\frac1h$, $(1, 0)$에서 $-\frac1h$, 나머지에서 $0$이다. $p$는 $\mathsf{D}\mathsf{G}p = \mathsf{D}V$를 만족해야 한다. 첫째 좌표를 바꾸면 오른쪽의 부호가 바뀌므로
$$
\begin{aligned}
p(0, 0) &= s, & p(1, 0) &= -s, \\
p(0, 1) &= t, & p(1, 1) &= -t
\end{aligned}
$$
으로 찾는다. $N = 2$이면 $l + e_j$와 $l - e_j$가 같은 칸이므로 그 항목의 (2)의 식은
$$
\begin{aligned}
\frac{2}{h^2}(-2s + t - s) &= \frac1h, \\
\frac{2}{h^2}(-2t + s - t) &= 0
\end{aligned}
$$
이다. $s = 3t$, $t = -\frac{h}{16}$, $s = -\frac{3h}{16}$이다. $W = V - \mathsf{G}p$를 계산하면 다음과 같다.

| 칸 $l$ | $W_1(l)$ | $W_2(l)$ |
|---|---|---|
| $(0, 0)$ | $\frac58$ | $-\frac18$ |
| $(1, 0)$ | $\frac38$ | $\frac18$ |
| $(0, 1)$ | $-\frac18$ | $\frac18$ |
| $(1, 1)$ | $\frac18$ | $-\frac18$ |

**2.** 칸 $(0, 0)$의 오른쪽 벽으로 $\frac58$이 나가고 왼쪽 벽으로 $W_1(1, 0) = \frac38$이 들어온다. 위쪽 벽은 $W_2(0, 0) = -\frac18$, 아래쪽 벽은 $W_2(0, 1) = \frac18$이므로 두 벽으로 $\frac18$씩 들어온다. 합은 $\frac58 - \frac38 - \frac18 - \frac18 = 0$이다.

제곱의 합은 $\frac{25 + 9 + 1 + 1 + 4}{64} = \frac58$이고 $V$에서는 $1$이므로 비는 $\frac58$이다. 나머지 $\frac38$은 $\lVert \mathsf{G}p \rVert_h^2$의 몫으로, 압력이 지운다. 한 칸에서만 밀어도 압력이 그 순간 모든 칸의 물을 움직인다.

**3.** $N = 2$이면 $V_j(l + e_j) = V_j(l - e_j)$이므로 $\mathsf{D}^{\mathrm{c}}V = 0$이다. 한 점에만 속도가 있는데도 이 격자는 발산이 없다고 읽고 아무것도 고치지 않는다. 한 칸 건너 이웃끼리만 견주기 때문에, 이웃한 점 사이의 차이를 보지 못한다.
:::

:::exercise[조금 눌리는 유체로 바꾸어 풀기]
$\Omega$는 [[divergence-and-the-inf-sup-condition|발산의 전사성과 하한-상한 조건]]의 (3)이 상수 $\beta > 0$으로 성립하는 평면의 유계 열린집합이고, $F : \mathbf{H}^1_0(\Omega)^2 \to \mathbb{R}$는 유계인 선형함수이다. $(u, p)$는 스토크스 방정식의 약한 해이다. 곧 $p$의 평균은 $0$이고
$$
\begin{aligned}
\nu\langle \mathsf{D}u, \mathsf{D}v \rangle - \langle p, \operatorname{div} v \rangle &= F(v), \\
\operatorname{div} u &= 0
\end{aligned}
$$
이다. $\varepsilon > 0$일 때 둘째 식을 $\operatorname{div} u_\varepsilon = -\varepsilon p_\varepsilon$으로 바꾼다.

1. $(u_\varepsilon, p_\varepsilon)$이 정확히 하나 있음을 보여라. 압력을 지우고 속도만의 방정식을 풀면 된다.
2. $\varepsilon \le \dfrac{\beta^2}{4\nu}$이면
   $$
   \begin{aligned}
   \lVert \mathsf{D}(u - u_\varepsilon) \rVert &\le \frac{4\varepsilon}{\beta}\lVert p \rVert, \\
   \lVert p - p_\varepsilon \rVert &\le \frac{4\nu\varepsilon}{\beta^2}\lVert p \rVert
   \end{aligned}
   $$
   임을 증명하라. $\beta = 0.4$일 때 속도의 오차를 $0.01\lVert p \rVert/\nu$ 이하로 하려면 $\varepsilon\nu$를 얼마로 하면 되는가?
3. 1의 속도만의 방정식을 [[unstable-velocity-pressure-pairs|불안정한 속도–압력 쌍]]의 (1)의 공간 $W_{\mathcal{T}}^2$에서 풀어 $u_{\varepsilon,h}$를 얻는다. 분할을 고정하고 $\varepsilon \to 0$으로 보내면 어떻게 되는가?
:::

:::solution
**1.** $p_\varepsilon = -\varepsilon^{-1}\operatorname{div} u_\varepsilon$을 넣으면 모든 $v$에서
$$
\begin{aligned}
&\nu\langle \mathsf{D}u_\varepsilon, \mathsf{D}v \rangle \\
&\quad + \frac1\varepsilon\langle \operatorname{div} u_\varepsilon, \operatorname{div} v \rangle = F(v)
\end{aligned}
$$
이다. [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 (5)에서 $\lVert \operatorname{div} v \rVert \le \lVert \mathsf{D}v \rVert$이므로 왼쪽의 형식은 내적 $\langle \mathsf{D}u, \mathsf{D}v \rangle$에 대하여 유계이고 상수 $\nu$로 강압적이다. [[lax-milgram-theorem|랙스–밀그램 정리]]의 (3)에 의해 $u_\varepsilon$이 하나 있다. 발산의 평균은 $0$이므로 $p_\varepsilon$의 평균도 $0$이다.

**2.** $e = u - u_\varepsilon$, $r = p - p_\varepsilon$으로 두면 모든 $v$와 평균이 $0$인 모든 $q$에서
$$
\begin{aligned}
\nu\langle \mathsf{D}e, \mathsf{D}v \rangle - \langle r, \operatorname{div} v \rangle &= 0, \\
-\langle q, \operatorname{div} e \rangle &= -\varepsilon\langle p_\varepsilon, q \rangle
\end{aligned}
$$
이다. 이것은 $A = \alpha = \nu$, $b(v, q) = -\langle q, \operatorname{div} v \rangle$인 안장점 문제이고 오른쪽의 크기는 $0$과 $\varepsilon\lVert p_\varepsilon \rVert$이다. [[saddle-point-problem-and-brezzi-theorem|안장점 문제와 브레치의 정리]]의 (2)에서
$$
\begin{aligned}
\lVert \mathsf{D}e \rVert &\le \frac{2\varepsilon}{\beta}\lVert p_\varepsilon \rVert, \\
\lVert r \rVert &\le \frac\nu\beta\lVert \mathsf{D}e \rVert \\
&\le \frac{2\nu\varepsilon}{\beta^2}\lVert p_\varepsilon \rVert
\end{aligned}
$$
이다. $\varepsilon \le \beta^2/(4\nu)$이면 $\lVert r \rVert \le \frac12\lVert p_\varepsilon \rVert$이므로 $\lVert p_\varepsilon \rVert \le \lVert p \rVert + \frac12\lVert p_\varepsilon \rVert$, 곧 $\lVert p_\varepsilon \rVert \le 2\lVert p \rVert$이다. 위의 두 식에 넣는다.

$\beta = 0.4$이면 $4\varepsilon\nu/0.4 \le 0.01$, 곧 $\varepsilon\nu \le 10^{-3}$이면 된다. 이것은 가정 $\varepsilon\nu \le 0.04$도 만족한다.

**3.** 속도가 $0$으로 간다. $v \in W_{\mathcal{T}}^2$의 발산이 $0$이면 삼각형마다 발산의 적분이 $0$이므로 그 항목의 (1)에 의해 $v = 0$이다. 그러므로 유한차원 공간 $W_{\mathcal{T}}^2$에서 $\lVert \operatorname{div} v \rVert$도 노름이고, $\gamma > 0$이 있어 $\lVert \operatorname{div} v \rVert \ge \gamma\lVert \mathsf{D}v \rVert$이다. $\lvert F(v) \rvert \le c\lVert \mathsf{D}v \rVert$라 하고 $v = u_{\varepsilon,h}$를 넣으면
$$
\Bigl(\nu + \frac{\gamma^2}{\varepsilon}\Bigr)\lVert \mathsf{D}u_{\varepsilon,h} \rVert \le c
$$
이다. 압력을 식에서 지웠다고 해서 잠김이 없어지지 않는다. 2의 오차 어림은 참 공간에서 $\beta > 0$이라는 것을 썼고, 이 쌍에서는 그런 상수가 없다.
:::

:::exercise[삼각형 네 개로 그릇을 젓기]
한 변이 $L$인 정사각형의 가운데를 $c$라 하고, 두 대각선으로 나눈 네 삼각형에서 [[crouzeix-raviart-element-for-stokes|크루제–라비아르 요소]]를 쓴다. 안쪽 변은 $c$와 꼭짓점을 잇는 네 선분이고 그 가운데 점을 $m_1, \dots, m_4$라 하자. 힘 $f$의 성분은 일차식이다.

1. 모든 $v \in X_h$에서
   $$
   \begin{aligned}
   &\langle D_hu_h, D_hv \rangle \\
   &\quad = 4\sum_{i=1}^{4}\langle u_h(m_i), v(m_i) \rangle, \\
   &F(v) = \frac{L^2}{6}\sum_{i=1}^{4}\langle f(m_i), v(m_i) \rangle
   \end{aligned}
   $$
   임을 보여라.
2. 젓는 힘 $f(x) = g\,(c_2 - x_2,\ x_1 - c_1)$에서 $u_h$와 $p_h$를 구하라. $L = 1\ \mathrm{cm}$, $\nu = 10^{-3}\ \mathrm{m^2/s}$, $g = 20\ \mathrm{s^{-2}}$이면 $m_i$의 속력은 얼마인가?
3. $f(x) = g(x - c)$에서 $u_h$를 구하라. 벽에서 멈추는 스토크스 방정식의 참해는 무엇인가?
4. 스토크스 방정식을 아주 잔 격자에서 풀어 어림한 값으로는, 2의 참해의 $m_i$의 속력은 약 $0.00617\,gL^3/\nu$이다. 이 분할의 답을 어떻게 평가하겠는가?
:::

:::solution
**1.** 삼각형마다 $c$에서 직각이고, 두 안쪽 변의 길이는 $L/\sqrt2$, 넓이는 $L^2/4$이다. 그 항목의 (2)의 식에서 두 안쪽 변의 법선이 서로 수직이므로 섞인 항은 $0$이고, 같은 변의 항은 $\frac{L^2/2}{L^2/4} = 2$이다. 안쪽 변마다 삼각형이 둘이므로 $4$가 된다.

이차식 $w$의 삼각형 위의 적분은 $\frac{\lvert K \rvert}{3}$에 세 변의 가운데 점의 값의 합을 곱한 것이다. $\int\lambda_i^2 = \frac{\lvert K \rvert}{6}$, $\int\lambda_i\lambda_k = \frac{\lvert K \rvert}{12}$($i \ne k$)에서 확인된다. 삼각형마다 $\langle f, v \rangle$는 이차식이고 정사각형의 변의 가운데 점에서 $v = 0$이므로, $m_i$마다 두 삼각형에서 $\frac{L^2}{12}$씩 나온다.

**2.** 1에서 압력을 $0$으로 두면 $u_h(m_i) = \dfrac{L^2}{24\nu}f(m_i)$이 첫째 식을 만족한다. 이 속도의 발산을 보자. $f(m_i)$는 안쪽 변에 수직이고 크기가 모두 같으며 시계 반대 방향으로 돈다. 삼각형마다 한 안쪽 변으로 들어온 만큼 다른 안쪽 변으로 나가고 바깥 변에서는 $0$이므로 $\operatorname{div}_hu_h = 0$이다. 해는 하나이므로(그 항목의 (5)) 이것이 답이고 $p_h = 0$이다.

$\lvert m_i - c \rvert = \frac{\sqrt2}{4}L$이므로 속력은 $\dfrac{\sqrt2}{96}\cdot\dfrac{gL^3}{\nu} = 0.0147\,gL^3/\nu$이다. 주어진 값에서 $gL^3/\nu = 0.02\ \mathrm{m/s}$이므로 약 $2.9 \times 10^{-4}\ \mathrm{m/s}$, 곧 $0.29\ \mathrm{mm/s}$이다.

**3.** 다시 압력을 $0$으로 두면 $u_h(m_i) = \frac{L^2}{24\nu}g(m_i - c)$이다. 이 벡터는 안쪽 변의 방향이므로 변을 지나는 양이 $0$이고 $\operatorname{div}_hu_h = 0$이다. 그러므로 이것이 답이고, 속력은 2와 똑같이 $0.0147\,gL^3/\nu$이다.

그러나 $f = \operatorname{grad}\frac g2\lvert x - c \rvert^2$은 기울기이므로 참해는 멈춘 유체이고, 힘은 압력이 모두 받는다. 가운데에서 꼭짓점으로 뿜어 나가는 거짓 속도가 생겼다. [[error-of-the-crouzeix-raviart-method|크루제–라비아르 방법의 오차]]의 (4)의 일이 일어난 것이다.

**4.** $0.0147/0.00617 \approx 2.4$이므로 도는 방향은 맞지만 크기는 두 배가 넘게 틀린다. 3에서는 없는 흐름을 2의 답과 같은 크기로 만들어 낸다. 안쪽 변이 넷뿐인 분할은 손으로 방법을 따라가 보는 데만 쓸 수 있다. 오차의 정리가 말하는 것은 $h$를 줄일 때 오차가 $h$의 상수배로 눌린다는 것이고, 분할 하나의 답이 가깝다는 말은 아니다.
:::

:::exercise[에너지가 늘지 않으면 충분한가]
[[skew-symmetric-time-stepping|에너지를 지키는 이산화]]의 $V_h$에서 $f = 0$으로 둔다. $0 \ne e \in V_h$와 $\lambda > 0$이 있어 모든 $v \in V_h$에서 $\langle De, Dv \rangle = \lambda\langle e, v \rangle$라 하고 $u^0 = e$에서 시작한다. 대류항은 생각하지 않는다. 곧 대류항의 첫째 자리에 $0$을 넣는다.

1. 그 항목의 (2)와 (3)의 방법에서 $u^m = \rho^me$임을 보이고 $\rho$를 $z = \nu\lambda k$로 나타내어라. 참값의 인수는 $e^{-z}$이다.
2. 물($\nu = 10^{-6}\ \mathrm{m^2/s}$)의 계산에서 간격이 $k = 100\ \mathrm{s}$이다. 굵은 무늬 $\lambda = 10^3\ \mathrm{m^{-2}}$과 잔 무늬 $\lambda = 10^6\ \mathrm{m^{-2}}$이 $10$걸음 뒤 얼마나 남는지 두 방법과 참값을 견주어라.
3. 두 방법 모두 에너지가 늘지 않는다. 그런데도 (3)의 방법의 어디가 잘못되는가? 어떻게 피할 수 있는가?
:::

:::solution
**1.** $u^m = ce$이면 답을 $c'e$로 찾는다. 두 방법 모두 걸음마다 답이 하나뿐이다. (3)은 그 진술에서 $a = 0$인 경우이고, (2)에서는 답이 둘이면 그 차 $d$가 $\frac1k\lVert d \rVert^2 + \nu\lVert Dd \rVert^2 = 0$을 만족해야 하기 때문이다. 그러므로 식을 만족하는 것을 찾으면 된다. (2)의 방법은 $\frac{c' - c}{k} + \nu\lambda c' = 0$이 되어
$$
\rho = \frac{1}{1 + z}
$$
이고, (3)의 방법은 $\frac{c' - c}{k} + \nu\lambda\frac{c' + c}{2} = 0$이 되어
$$
\rho = \frac{1 - z/2}{1 + z/2}
$$
이다.

**2.** $z$는 굵은 무늬에서 $0.1$, 잔 무늬에서 $100$이다. $10$걸음, 곧 $1000\ \mathrm{s}$ 뒤의 $\rho^{10}$은 다음과 같다(반올림).

| | 굵은 무늬 | 잔 무늬 |
|---|---|---|
| 참값 $e^{-10z}$ | $0.3679$ | $e^{-1000}$ |
| (2)의 방법 | $0.3855$ | $9 \times 10^{-21}$ |
| (3)의 방법 | $0.3676$ | $0.67$ |

굵은 무늬에서는 (3)의 방법이 훨씬 정확하다. 잔 무늬는 참값에서는 흔적도 없이 사라지지만 (3)의 방법에서는 $3$분의 $2$가 남는다.

**3.** $z \to \infty$일 때 (3)의 $\rho$는 $-1$로 간다. 잔 무늬는 거의 줄지 않고 걸음마다 부호를 바꾼다. 에너지 등식은 이 일을 막지 못한다. $\overline{u} = \frac{1 + \rho}{2}\rho^me$가 거의 $0$이므로 $2\nu k\lVert D\overline{u} \rVert^2$이 없애는 에너지도 거의 없기 때문이다. (2)의 방법에서는 소산을 새 시각의 속도로 재므로 $\rho$가 $0$으로 간다.

피하려면 처음 몇 걸음을 (2)의 방법으로 하여 잔 무늬를 지운 뒤 (3)의 방법으로 바꾸거나, 남길 무늬 가운데 가장 큰 $\lambda$에서도 $\nu\lambda k \le 2$가 되게 $k$를 잡는다. 그러면 $0 \le \rho < 1$이다. 에너지가 늘지 않는다는 것은 답이 터지지 않는다는 말이지, 참해처럼 줄어든다는 말이 아니다.
:::

:::exercise[압력의 개수를 세어 안 되는 쌍 찾기]
평면의 볼록다각형을 삼각형으로 나눈다. 두 삼각형은 만나지 않거나, 꼭짓점 하나나 변 하나 전체에서 만난다. 삼각형이 $T$개, 안쪽에 있는 꼭짓점이 $I$개, 경계에 있는 꼭짓점이 $B$개라 하자.

1. 각을 모두 더하여 $T = 2I + B - 2$임을 보여라.
2. 속도는 성분마다 연속인 조각별 일차식이고 경계에서 $0$이며, 압력은 삼각형마다 상수이고 평균이 $0$이다. 보이지 않는 압력과 $0$으로 된 공간이 적어도 $B - 3$차원임을 보여라.
3. [[unstable-velocity-pressure-pairs|불안정한 속도–압력 쌍]]의 (2)의 분할에서 $B - 3$을 계산하고 견주어라.
4. 크루제–라비아르 요소에서 속도의 차원이 $2T + 2I - 2$임을 보여라. 이것으로 그 쌍이 안정하다고 할 수 있는가?
:::

:::solution
**1.** 삼각형의 각을 모두 더하면 $\pi T$이다. 안쪽 꼭짓점 하나에 모인 각의 합은 $2\pi$이다. 경계의 꼭짓점 $B$개는 볼록다각형의 둘레에 차례로 놓이고, 변의 도중에 있는 점에서는 각이 $\pi$이다. 이런 점도 꼭짓점으로 세면 $B$각형의 안쪽 각의 합은 $(B - 2)\pi$이다. 그러므로 $\pi T = 2\pi I + (B - 2)\pi$이다.

**2.** 경계에서 $0$인 조각별 일차식은 안쪽 꼭짓점의 값으로 정해지므로 속도의 공간 $X_h$는 $2I$차원이다. 압력의 공간 $M_h$는 $T - 1$차원이다. 보이지 않는다는 조건 $\langle q, \operatorname{div} v \rangle = 0$은 $X_h$의 기저마다 하나씩, $q$에 대한 동차 일차식 $2I$개이다. 그러므로 그런 $q$의 공간은 적어도
$$
(T - 1) - 2I = B - 3
$$
차원이다. 경계의 꼭짓점이 넷 이상이면 어떻게 나누어도 이 쌍은 [[saddle-point-problem-and-brezzi-theorem|안장점 문제와 브레치의 정리]]의 (5)에 의해 하한-상한 조건을 만족하지 못한다.

**3.** 한 변을 $N$등분한 정사각형의 둘레에는 꼭짓점이 $4N$개 있다. $B - 3 = 4N - 3$이고, 그 항목의 (2)가 말하는 차원과 같다. 그러므로 이 분할에서는 $2I$개의 조건이 서로 독립이다. 이것은 속도가 $0$으로 잠긴다는 것과 같은 말이다.

**4.** 삼각형마다 변이 셋이고, 안쪽 변은 두 번, 경계의 변은 한 번 센다. 경계의 변은 $B$개이므로 안쪽 변은 $\frac12(3T - B)$개이고, 크루제–라비아르 요소의 (2)에 의해 속도의 차원은
$$
\begin{aligned}
3T - B &= 3T - (T - 2I + 2) \\
&= 2T + 2I - 2
\end{aligned}
$$
이다. $T \ge 2$이면 압력의 $T - 1$차원보다 크므로 세는 것만으로는 안 되는 쌍이라고 할 수 없다. 그렇다고 안정하다는 증거도 아니다. 조건의 개수가 충분해도 서로 독립이 아닐 수 있다. 안정성은 [[crouzeix-raviart-element-for-stokes|크루제–라비아르 요소]]의 (4)에서 따로 증명한 것이다.
:::
