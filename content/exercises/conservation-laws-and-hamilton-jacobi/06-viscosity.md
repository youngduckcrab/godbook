---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[지수함수 셋에 담긴 두 충격파]
$\nu > 0$이고
$$
\begin{aligned}
\varphi(x, t) &= e^{(t - x)/\nu} + 1 \\
&\quad + e^{(t + x)/\nu}
\end{aligned}
$$
이라 하자. $t$는 모든 실수이다.

1. $\varphi$에서 [[cole-hopf-transformation|콜–호프 변환]]으로 점성 버거스 방정식의 해 $u_\nu$를 구하라.
2. $x \ne 0$, $t \ne 0$이고 $|x| \ne -t$인 점마다 $\nu \to 0$일 때 $u_\nu$의 극한을 구하라.
3. 2의 극한은 버거스 방정식의 어떤 이야기인가? 파의 만남을 따라가는 방법으로 확인하라.
:::

:::solution
**1.** $e^{(t \pm x)/\nu}$은 $t$로 미분하면 $\frac{1}{\nu}$배, $x$로 두 번 미분하면 $\frac{1}{\nu^2}$배가 된다. 상수 $1$은 두 미분이 모두 $0$이다. 따라서 $\partial_2\varphi = \nu\,\partial_1\partial_1\varphi$이고 $\varphi$는 매끄러우며 양수 값을 가진다. 그 항목의 (가)에 의해
$$
\begin{aligned}
u_\nu &= -2\nu\frac{\partial_1\varphi}{\varphi} \\
&= \frac{2e^{(t - x)/\nu} - 2e^{(t + x)/\nu}}{e^{(t - x)/\nu} + 1 + e^{(t + x)/\nu}}
\end{aligned}
$$
이 $\mathbb{R}^2$에서 해이다. 세 값 $2$, $0$, $-2$를 세 지수함수의 무게로 평균한 것이다.

**2.** 세 지수 $t - x$, $0$, $t + x$ 가운데 가장 큰 것이 하나이면, 분자와 분모를 그 지수함수로 나누었을 때 나머지 두 무게가 $0$으로 가므로 극한은 그 지수에 딸린 값이다.

- $t > 0$이면 $0$은 가장 크지 않다. $x < 0$이면 $t - x$가 가장 커서 극한이 $2$, $x > 0$이면 $-2$이다.
- $t < 0$이면, $x < t$일 때 $t - x$만 양수이므로 $2$, $|x| < -t$일 때 두 지수가 모두 음수이므로 $0$, $x > -t$일 때 $-2$이다.

**3.** 시각 $-1$에서 보면 $x < -1$에서 $2$, $-1 < x < 1$에서 $0$, $x > 1$에서 $-2$인 계단이다. [[wave-interactions|파의 만남을 따라가는 방법]]의 (가)를 $a = 2$, $b = 0$, $c = -2$, $p = -1$, $q = 1$로 쓰면 $s_1 = 1$, $s_2 = -1$, $s_3 = 0$이고, 두 충격파는 $1$만큼 뒤, 곧 시각 $0$에 $x = 0$에서 만나 멈춘 충격파 하나가 된다. 2의 극한과 같다. 점성이 있을 때에는 두 충격파가 부딪치는 순간이라 할 시각이 없고, 세 무게가 비슷해지는 동안 매끄럽게 하나가 된다.
:::

:::exercise[정체의 꼬리에서 점성을 재기]
교통 흐름에 작은 점성을 넣은 방정식
$$
\begin{aligned}
&\partial_2\rho + \partial_1\bigl(\rho(1 - \rho)\bigr) \\
&\quad = \nu\,\partial_1\partial_1\rho
\end{aligned}
$$
을 생각한다. $0 \le a < b \le 1$이다.

1. $a$에서 $b$로 가는 점성 충격파 $U$가 있음을 보이고 빠르기를 구하라. $U(0) = \frac{a + b}{2}$인 것을 식으로 구하라.
2. 밀도가 전체 변화의 $10\,\%$를 마친 자리에서 $90\,\%$를 마친 자리까지의 거리를 구하라.
3. 밀도가 $0.2$에서 $0.8$로 바뀌는 정체의 꼬리에서 그 거리가 $40$이었다. $\nu$는 얼마인가? 같은 도로에서 $0.4$에서 $0.6$으로 바뀌는 꼬리라면 거리는 얼마일 것인가?
:::

:::solution
**1.** $F(\rho) = \rho(1 - \rho)$이고 두 점을 잇는 현을 $L$이라 하면 $F - L$은 $a$와 $b$에서 $0$이고 $\rho^2$의 계수가 $-1$인 이차식이므로
$$
F(k) - L(k) = (k - a)(b - k)
$$
이다. $a < k < b$에서 양수이므로 [[viscous-shock-profile|점성 충격파]]의 (1)에 의해 점성 충격파가 있고 빠르기는 $s = \frac{F(b) - F(a)}{b - a} = 1 - a - b$이다.

$U(x - st)$를 방정식에 넣으면 $(F(U) - sU - \nu U')' = 0$이다. 그래서 $\nu U' = (U - a)(b - U)$의 해를 찾으면 된다. $L(U)$와 $sU$의 차는 상수이기 때문이다.
$$
U(\xi) = a + \frac{b - a}{1 + e^{-(b - a)\xi/\nu}}
$$
로 두면 $E = e^{-(b - a)\xi/\nu}$에 대하여
$$
\begin{aligned}
\nu U' &= \frac{(b - a)^2E}{(1 + E)^2} \\
&= (U - a)(b - U)
\end{aligned}
$$
이고, $\xi \to -\infty$일 때 $a$로, $\xi \to \infty$일 때 $b$로 가며 $U(0) = \frac{a + b}{2}$이다. 그 항목의 (2)에 의해 이런 것은 이것 하나뿐이다.

**2.** 변화의 비율 $\frac{U - a}{b - a} = \frac{1}{1 + E}$가 $\frac{1}{10}$이면 $E = 9$, $\frac{9}{10}$이면 $E = \frac{1}{9}$이다. $\xi$는 차례로 $\mp\frac{\nu\ln 9}{b - a}$이므로 거리는
$$
\frac{2\nu\ln 9}{b - a}
$$
이다.

**3.** $b - a = 0.6$이므로 $\nu = \frac{40 \cdot 0.6}{2\ln 9} \approx 5.46$이다. $b - a = 0.2$이면 거리는 세 배인 $120$이다. 두 꼬리는 모두 $a + b = 1$이라 제자리에 서 있지만, 도약이 작은 쪽이 훨씬 넓게 번져 있다.
:::

:::exercise[꺾인 면에서 읽는 올레이닉 조건]
$H : \mathbb{R} \to \mathbb{R}$는 연속이고 $a \ne b$이다. 두 일차함수
$$
\begin{aligned}
&ax - tH(a), \\
&bx - tH(b)
\end{aligned}
$$
가운데 작은 쪽의 값($a > b$일 때), 또는 큰 쪽의 값($a < b$일 때)을 $E_\infty$의 점 $(x, t)$에서의 $w$의 값으로 둔다. 어느 경우에나 $w$의 $x$에 대한 기울기는 꺾인 곳의 왼쪽에서 $a$, 오른쪽에서 $b$이다. $L$은 $H$의 그래프의 두 점 $(a, H(a))$, $(b, H(b))$를 잇는 일차함수이다.

$w$가 $\partial_tw + H(\partial_1w) = 0$의 점성해인 것은 정확히 $a$와 $b$ 사이의 모든 $k$에서, $a > b$이면 $H(k) \le L(k)$이고 $a < b$이면 $H(k) \ge L(k)$일 때임을 보여라.
:::

:::solution
벡터 $A = (a, -H(a))$, $B = (b, -H(b))$와 점 $z = (x, t)$로 쓰면 두 일차함수는 $\langle A, z \rangle$, $\langle B, z \rangle$이다. 꺾인 곳은 둘이 같은 직선 $x = st$이고 $s = \frac{H(a) - H(b)}{a - b}$이다. 이 직선 밖의 점에서는 가까이에서 $w$가 둘 가운데 하나와 같고, 둘은 모두 방정식을 만족하므로 [[viscosity-solution|점성해]]의 (3)에 의해 두 조건이 성립한다. 꺾인 점 $z_0 = (st_0, t_0)$, $t_0 > 0$만 보면 된다.

**$a > b$일 때.** $w = \min\{\langle A, z \rangle, \langle B, z \rangle\}$이다. $\varphi$가 $z_0$에서의 시험함수이고 $q = \operatorname{grad}\varphi(z_0)$라 하자.

(위에서 닿을 때) $w - \varphi$가 $z_0$에서 극대이면, 벡터 $e$와 작은 $\varepsilon > 0$에서 $w(z_0 + \varepsilon e) - w(z_0) \le \varphi(z_0 + \varepsilon e) - \varphi(z_0)$이다. $\langle A, z_0 \rangle = \langle B, z_0 \rangle = w(z_0)$이므로 $\varepsilon$으로 나누고 $\varepsilon \to 0$으로 보내면 모든 $e$에서
$$
\min\{\langle A, e \rangle, \langle B, e \rangle\} \le \langle q, e \rangle
$$
이다. $e$가 $B - A$와 수직이면 $e$와 $-e$에 쓴 두 부등식에서 $\langle q - A, e \rangle = 0$이다. 따라서 어떤 실수 $\mu$에 대하여 $q = A + \mu(B - A)$이다. $e = B - A$를 넣으면 $\mu \ge 0$이고, $e = A - B$를 넣으면 $\mu \le 1$이다. 거꾸로 $0 \le \mu \le 1$인 $q = (1 - \mu)A + \mu B$마다 일차함수 $\varphi(z) = \langle q, z \rangle$는 $w$ 이상이고 $z_0$에서 $w$와 같으므로 위에서 닿는 시험함수이다.

$k = (1 - \mu)a + \mu b$라 하면 $q = (k, -L(k))$이므로 부분해의 조건 $q_2 + H(q_1) \le 0$은 $H(k) \le L(k)$이다. $\mu$가 $0$부터 $1$까지 움직이면 $k$는 $b$와 $a$ 사이를 끝점까지 모두 지나고, 끝점에서는 등호가 저절로 성립한다.

(아래에서 닿을 때) $w - \varphi$가 $z_0$에서 극소이면 같은 계산으로 모든 $e$에서 $\langle q, e \rangle \le \min\{\langle A, e \rangle, \langle B, e \rangle\}$이다. $-e$에도 쓰면 $\langle q, e \rangle \ge \max\{\langle A, e \rangle, \langle B, e \rangle\}$이다. 그러면 모든 $e$에서 $\langle A, e \rangle = \langle B, e \rangle$인데 $A \ne B$이므로 모순이다. 아래에서 닿는 시험함수가 없으므로 초해의 조건은 저절로 성립한다.

**$a < b$일 때.** $-w = \min\{\langle -A, z \rangle, \langle -B, z \rangle\}$이다. $\widetilde{H}(p) = -H(-p)$라 하면 $-A = (-a, -\widetilde{H}(-a))$이고 $-B$도 그렇다. 점성해의 (4)의 (i)에 의해 $w$가 점성해인 것은 정확히 $-w$가 $\widetilde{H}$의 방정식의 점성해일 때이다. $-a > -b$이므로 앞의 경우에 의해 그것은 $-a$와 $-b$ 사이의 $-k$마다 $-H(k) \le -L(k)$, 곧 $H(k) \ge L(k)$일 때이다.

이 조건은 유량함수가 $H$일 때 $a$에서 $b$로 뛰는 [[entropy-condition-for-shocks|충격파의 엔트로피 조건]]의 올레이닉 조건이다. 한 차원에서 점성해의 기울기를 읽으면 엔트로피 조건이 나오고, 어느 쪽에서 닿는지가 어느 부등식인지를 정한다.
:::

:::exercise[고리 모양 판 위의 모래]
안쪽 반지름 $1$, 바깥쪽 반지름 $3$인 고리 모양 판 $\Omega = \{x \in \mathbb{R}^2 : 1 < \lVert x \rVert < 3\}$에 마른 모래를 더는 쌓이지 않을 때까지 붓는다. 모래는 두 가장자리에서 흘러내린다. 모래 더미의 높이 $u : \overline{\Omega} \to [0, \infty)$는 연속이고 가장자리에서 $0$이며, 어디에서도 비탈이 $1$보다 가파를 수 없다. 곧 $\overline{\Omega}$에 포함되는 선분의 두 끝점 $x$, $y$에서 $|u(x) - u(y)| \le \lVert x - y \rVert$이다.

1. 모래가 가장 많이 쌓인 모양을 구하라. 어떤 방법을 쓸지 까닭과 함께 정하라.
2. 그 모래의 부피를 구하라.
3. 원 $\lVert x \rVert = 2$를 따라 골이 파여 높이가 $0$이지만 그 밖에서는 비탈이 모두 $1$인 더미를 생각하자. 비탈이 $1$이라는 방정식은 이 더미를 왜 걸러 내지 못하며, 무엇이 걸러 내는가?
:::

:::solution
**방법을 정한다.** 더 쌓을 수 없다면 비탈이 거의 어디에서나 $1$일 것이므로 $\lVert \operatorname{grad} u \rVert = 1$이 떠오른다. 두 가장자리에서 특성곡선을 쏘면 안쪽과 바깥쪽의 해를 얻지만, 둘이 만나는 곳에서 어느 것을 쓸지는 특성곡선이 말해 주지 않는다. 묻는 것은 가장 큰 함수이므로 상한을 먼저 찾고 그것을 이루는 함수를 댄다. 그 함수는 [[distance-function-and-the-eikonal-equation|거리함수와 아이코날 방정식]]의 $d$이다.

**1.** $x \in \Omega$이고 $a$가 $x$에서 가장 가까운 가장자리의 점이라 하자. 선분 위에서 $a$가 아닌 점은 $x$와의 거리가 $d(x)$보다 작으므로 가장자리의 점이 아니다. $\Omega$ 안에서 출발한 선분이 $\Omega$ 밖으로 나가려면 가장자리를 지나야 하므로 이 선분은 $\overline{\Omega}$에 포함된다. 따라서 $u(x) \le u(a) + \lVert x - a \rVert = d(x)$이다. 한편 그 항목의 (1)에 의해 $d$는 연속이고 $1$-립시츠이며 가장자리에서 $0$이므로 $d$ 자신이 허용된다. 가장 많이 쌓인 모양은 $d$이다. 삼각부등식에서 $x$와 원 $\lVert y \rVert = \rho$ 사이의 거리는 $|\lVert x \rVert - \rho|$이므로
$$
d(x) = \min\{\lVert x \rVert - 1,\ 3 - \lVert x \rVert\}
$$
이다. 능선은 원 $\lVert x \rVert = 2$이고 높이는 $1$이다.

**2.** 부피를 수평으로 잘라 센다. $0 \le s < 1$일 때 높이가 $s$보다 큰 곳은 고리 $1 + s < \lVert x \rVert < 3 - s$이고 그 넓이는
$$
\begin{aligned}
&\pi\bigl((3 - s)^2 - (1 + s)^2\bigr) \\
&\quad = 8\pi(1 - s)
\end{aligned}
$$
이다. 적분 순서를 바꾸면 부피는 $\int_0^1 8\pi(1 - s)\,ds = 4\pi$이다.

**3.** 이 더미는 $v(x) = \min\{d(x), |\lVert x \rVert - 2|\}$이다. 세 원 $\lVert x \rVert = \frac{3}{2}$, $2$, $\frac{5}{2}$ 밖에서 미분가능하고 기울기의 크기가 $1$이며 가장자리에서 $0$이다. 방정식을 미분가능한 점에서만 확인하면 $d$와 구별되지 않는다. 걸러 내는 것은 점성해의 조건이다. $\lVert z \rVert = 2$인 점 $z$에서 상수함수 $\varphi = 0$을 보면 $v - \varphi$는 $z$에서 극소인데
$$
\lVert \operatorname{grad}\varphi(z) \rVert - 1 = -1 < 0
$$
이므로 초해의 조건이 깨진다. 그 항목의 (2)에 의해 가장자리에서 $0$인 점성해는 $d$ 하나뿐이다. 모래로 말하면 골에는 아직 더 부을 수 있다. 초해의 조건은 골이 없다는 것을 말한다.
:::

:::exercise[곳마다 다르게 번지는 불]
들판 $\mathbb{R}^n$에서 불이 번진다. 자리 $x$에서 불길의 빠르기는 $c(x)$이고, 아는 것은 $c : \mathbb{R}^n \to \mathbb{R}$가 립시츠이고 모든 점에서 $1 \le c(x) \le 2$라는 것뿐이다. $u$는
$$
\partial_tu + c(x)\lVert \operatorname{grad}_x u \rVert = 0
$$
의 $E_\infty$ 위의 점성해이고 초깃값이 $g(x) = \lVert x \rVert - 1$이며, 모든 $T' > 0$에서 $u(x, t) - g(x)$는 $\mathbb{R}^n \times [0, T']$에서 유계이다. 시각 $t$에 탄 곳은 $\{x : u(x, t) < 0\}$이다.

탄 곳이 중심이 원점인 어느 공을 품고 어느 공에 들어가는지, $c$를 더 알지 못한 채 말하려 한다. 방법을 까닭과 함께 정하고 답하라.
:::

:::solution
**방법을 정한다.** 해밀토니안 $c(x)\lVert p \rVert$는 $x$에 기대고 초선형도 아니므로 호프–랙스 공식을 쓸 수 없다. $c$를 모르니 특성곡선도 그릴 수 없다. 그러나 묻는 것은 해가 아니라 상한과 하한이다. 빠르기가 상수 $k$인 불은 식으로 풀리므로, 그것을 부분해와 초해로 삼아 [[comparison-principle-for-viscosity-solutions|점성해의 비교 원리]]를 쓴다.

**빠르기가 $k > 0$인 불.** $(x, t)$까지 거리 $kt$ 안에서 $g$의 가장 작은 값을 적으면
$$
v_k(x, t) = \max\{\lVert x \rVert - kt,\ 0\} - 1
$$
이다. 이것이 $\partial_tv + k\lVert \operatorname{grad}_x v \rVert = 0$의 점성해임을 확인한다. $\lVert x \rVert > kt$에서는 연속미분가능하고 $-k + k \cdot 1 = 0$이다. $\lVert x \rVert < kt$에서는 상수이다. $\lVert x_0 \rVert = kt_0$, $t_0 > 0$인 점 $z_0 = (x_0, t_0)$을 보자.

- 가까이에서 $v_k$는 연속미분가능한 두 해 $\lVert x \rVert - kt - 1$과 $-1$의 최댓값이므로 [[viscosity-solution|점성해]]의 (2), (5), (6)에 의해 부분해의 조건이 성립한다.
- $v_k - \varphi$가 $z_0$에서 극소이고 $q = \operatorname{grad}\varphi(z_0)$라 하자. $\lVert x \rVert - kt$의 $z_0$에서의 그래디언트는 $A = \bigl(\frac{x_0}{\lVert x_0 \rVert}, -k\bigr)$이다. 모든 방향 $e$에서 $\langle q, e \rangle \le \max\{\langle A, e \rangle, 0\}$이다. $A$와 수직인 $e$와 $-e$에 쓰면 $\langle q, e \rangle = 0$이므로 $q = \mu A$이고, $e = A$와 $e = -A$에 쓰면 $0 \le \mu \le 1$이다. 그러면 $-\mu k + k\mu = 0$이므로 초해의 조건이 성립한다.

**비교한다.** $k = 1$이면 $v_1$에 아래에서 닿는 시험함수에서 $\partial_t\varphi + \lVert \operatorname{grad}_x\varphi \rVert \ge 0$이고 $c \ge 1$이므로 $\partial_t\varphi + c(x)\lVert \operatorname{grad}_x\varphi \rVert \ge 0$이다. 곧 $v_1$은 불의 방정식의 점성 초해이다. 같은 까닭으로 $c \le 2$이므로 $v_2$는 점성 부분해이다.

비교 원리의 가정을 본다. $C$가 $c$의 립시츠 상수이면 $|c(x) - c(y)|\,\lVert p \rVert \le C\lVert p \rVert\,\lVert x - y \rVert$이므로 (H1)이, $c \le 2$이므로 (H2)가 $\delta = \frac{\eta}{2}$로 성립한다. $|v_k - g| \le kt$이므로 $u - v_1$과 $v_2 - u$는 $0 \le t \le T'$에서 유계이고, $v_k$는 $x$에 대하여 $1$-립시츠이다. 시각 $0$에서는 세 함수가 모두 $g$이다. 따라서 (1)에 의해 $E_\infty$에서
$$
v_2 \le u \le v_1
$$
이다.

**읽는다.** $v_1 < 0$인 것은 $\lVert x \rVert < 1 + t$일 때이고, $v_2 \ge 0$인 것은 $\lVert x \rVert \ge 1 + 2t$일 때이다. 그러므로 시각 $t$에 탄 곳은 반지름이 $1 + t$인 열린 공을 품고 반지름이 $1 + 2t$인 열린 공에 들어간다. $c$가 상수 $1$이거나 $2$이면 비교 원리의 (3)에 의해 $u$는 $v_1$이거나 $v_2$이고 탄 곳은 두 공 가운데 하나와 꼭 같으므로, 이 정보만으로 더 나은 답을 할 수 없다.
:::

:::exercise[도착이 늦어도 좋은 배]
직선 위의 배를 시각 $0$부터 $T$까지 몬다. 자리는 $X' = \alpha$를 따르고 빠르기 $\alpha$에는 제한이 없다. 연료로 $\frac{1}{2}\int_0^T \alpha^2$이 들고, 끝난 자리에서 항구 $0$까지의 거리 $|X(T)|$만큼 벌금을 낸다. 처음 자리가 $x$일 때 합을 가장 작게 하는 운전과 그 비용을 구하라. 방법을 까닭과 함께 정하라.
:::

:::solution
**방법을 정한다.** 벌금이 이차식이 아니므로 선형 이차 최적제어의 공식을 쓸 수 없다. 제어의 값의 집합이 $\mathbb{R}$로 콤팩트가 아니므로 [[hamilton-jacobi-bellman-equation|가치함수와 해밀턴–야코비–벨만 방정식]]의 표준 가정이 깨져 그 항목의 (3)도 쓸 수 없다. 그러나 (4)의 확인 정리는 표준 가정을 두지 않는다. 연속미분가능한 후보만 있으면 된다. 후보는 호프–랙스 공식에서 얻는다. 남은 시간 $r = T - t$ 동안 $x$에서 $y$로 가는 데는 고른 빠르기가 가장 싸고 비용이 $\frac{(x - y)^2}{2r}$일 것이므로, 비용은 $\frac{(x - y)^2}{2r} + |y|$의 최솟값일 것이다.

**후보.** [[semiconcavity-of-the-hopf-lax-formula|호프–랙스 공식의 반오목성]]의 (4)의 (i)을 $n = 1$로 쓰면 그 최솟값은, $r = T - t > 0$에서
$$
v(x, t) = \begin{cases} |x| - \dfrac{r}{2} & (|x| \ge r) \\[1ex] \dfrac{x^2}{2r} & (|x| \le r) \end{cases}
$$
이다. $v(x, T) = |x|$로 둔다.

**확인.** $|x| \le r$이면 $\frac{x^2}{2r} \le \frac{|x|}{2} \le |x|$이고 $|x| \ge r$이면 $||x| - v| = \frac{r}{2}$이므로 $||x| - v(x, t)| \le r$이고, $v$는 $t = T$에서도 연속이다. $0 < t < T$에서 $x$로 미분하면 $|x| \ge r$일 때 $x$의 부호, $|x| \le r$일 때 $\frac{x}{r}$이고, $t$로 미분하면 차례로 $\frac{1}{2}$, $\frac{x^2}{2r^2}$이다. $|x| = r$에서 두 식이 맞으므로 $v$는 연속미분가능하고 어디에서나 $\partial_tv = \frac{1}{2}(\partial_1v)^2$이다. 모든 실수 $\alpha$에서
$$
\begin{aligned}
&\partial_tv + \alpha\,\partial_1v + \tfrac{1}{2}\alpha^2 \\
&\quad = \tfrac{1}{2}(\alpha + \partial_1v)^2 \ge 0
\end{aligned}
$$
이므로 (4)의 가정이 성립하고, 등호는 $\alpha = -\partial_1v$일 때이다.

**운전.** $t = 0$에서 출발한다.

- $|x| \ge T$이면 빠르기 $1$로 항구 쪽으로 간다. $x > 0$이면 $X(r) = x - r$이고 시각 $r$의 남은 시간은 $T - r \le X(r)$이므로 늘 $\alpha = -1 = -\partial_1v$이다. $x < 0$이면 거꾸로이다.
- $|x| \le T$이면 고른 빠르기 $-\frac{x}{T}$로 간다. $X(r) = x\bigl(1 - \frac{r}{T}\bigr)$이고 $\frac{X(r)}{T - r} = \frac{x}{T}$이므로 늘 $\alpha = -\partial_1v$이며 시각 $T$에 꼭 항구에 닿는다.

(4)의 (ii)에 의해 두 운전은 비용이 가장 작고, 그 비용은 $|x| \ge T$이면 $|x| - \frac{T}{2}$, $|x| \le T$이면 $\frac{x^2}{2T}$이다. 멀리 있는 배는 항구에 닿으려고 서두르지 않는다. 빠르기를 $1$보다 더 올리면 줄어드는 벌금보다 연료가 더 들기 때문이다.
:::
