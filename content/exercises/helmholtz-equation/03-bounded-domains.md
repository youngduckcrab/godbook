---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[한끝은 묶고 한끝에는 벽이 있는 관]
$n = 1$이고 $\beta \in \mathbb{C}$, $\operatorname{Re}\beta > 0$이다. 길이가 $1$인 관에서
$$
\begin{aligned}
&-u'' - k^2u = 1, \\
&u(0) = 0, \quad u'(1) = ik\beta u(1)
\end{aligned}
$$
를 만족하는 두 번 연속미분가능한 $u$를 구한다.

1. 모든 $k > 0$에서 해가 정확히 하나임을 계산으로 보이고
   $$
   u(1) = \frac{1 - \cos k}{k^2(\cos k - i\beta\sin k)}
   $$
   임을 확인하라.
2. $k = \frac\pi2$이고 $\beta = 1$, $0.1$, $0.01$일 때 $|u(1)|$을 구하라. $\beta = 0$이면 어떻게 되는가?
3. 실제 관의 길이가 $0.5$ m이고 $c = 340$ m/s이면 $k = \frac\pi2$는 매초 몇 번의 진동인가? $\beta = 0.1$일 때 $|\cos k - i\beta\sin k|$가 이 진동수에서의 값의 $\sqrt2$배가 되는, 이 진동수에 가장 가까운 두 진동수를 구하라.
:::

:::solution
**1.** $u(0) = 0$인 방정식의 해는
$$
u(x) = a\sin kx + \frac{\cos kx - 1}{k^2}
$$
전체이다. $x = 1$의 조건에 넣고 $k$로 나누면
$$
\begin{aligned}
&a(\cos k - i\beta\sin k) \\
&\quad = \frac{\sin k + i\beta(\cos k - 1)}{k^2}
\end{aligned}
$$
이다. 왼쪽의 괄호는 $0$이 아니다. $0$이라면 허수부 $-\operatorname{Re}\beta\sin k$가 $0$이므로 $\sin k = 0$이고, 그러면 괄호는 $\cos k = \pm1$이어서 모순이다. 그러므로 $a$가 하나로 정해진다. $u(1)$에 $a$를 넣고 통분하면 분자는
$$
\begin{aligned}
&\sin^2k + i\beta\sin k(\cos k - 1) \\
&\quad + (\cos k - 1)(\cos k - i\beta\sin k) \\
&= \sin^2k + \cos^2k - \cos k \\
&= 1 - \cos k
\end{aligned}
$$
이다.

**2.** $k = \frac\pi2$이면 $u(1) = \frac{i}{\beta k^2} = \frac{4i}{\pi^2\beta}$이다. 크기는 차례로 $0.4053$, $4.053$, $40.53$이다. 벽이 덜 삼킬수록 그만큼 크게 떨리고, 벽에서의 떨림은 힘보다 $\frac14$ 주기 어긋난다.

$\beta = 0$이면 $k = \frac\pi2$에서 해가 없다. 조건 $u'(1) = 0$은 $ak\cos k - \frac{\sin k}{k} = 0$이고, $\cos k = 0$, $\sin k = 1$이면 어떤 $a$로도 만족할 수 없기 때문이다.

**3.** 길이 $L$인 관에서 이 문제의 $k$는 실제 파수에 $L$을 곱한 것이다. 진동수는 $\frac{ck}{2\pi L}$이므로 $k = \frac\pi2$는 $\frac{340}{4 \cdot 0.5} = 170$번이다.

$\beta = 0.1$이면 $|\cos k - i\beta\sin k|^2 = \cos^2k + \beta^2\sin^2k$이고 $k = \frac\pi2$에서 $\beta^2$이다. 이것이 $2\beta^2$이려면
$$
(1 - \beta^2)\cos^2k = \beta^2
$$
이므로 $|\cos k| = 0.1005$, $k = \frac\pi2 \pm 0.1007$이다. 진동수는 $159.1$번과 $180.9$번이다. 공명의 봉우리는 약 $22$번의 너비를 갖는다. $\beta$가 작으면 이 너비는 $\beta$에 비례하고 봉우리의 높이는 $\frac1\beta$에 비례한다.
:::

:::exercise[둥근 막의 테를 두 쪽에서 당기기]
$n = 2$, $\Omega = B(0, 1)$이고 경계값은 $g = \cos^2\varphi$이다. $\operatorname{lap} u + k^2u = 0$을 푼다.

1. $k = 5$에서 해를 적고 $u(0)$을 구하라. 해는 하나뿐인가?
2. 해가 없는 $k$를 모두 말하고, $0 < k < 6$에 있는 것을 모두 적어라.
3. 2에서 적은 $k$마다, 경계값을 $\cos^2\varphi + \alpha\cos2\varphi$로 바꾸어 해가 있게 할 수 있는지 판단하라. 할 수 있으면 $\alpha$와 해 전체를 구하라.

   $\operatorname{J}_0$의 영점은 $2.4048$, $5.5201$, …, $\operatorname{J}_1$은 $3.8317$, $7.0156$, …, $\operatorname{J}_2$는 $5.1356$, $8.4172$, …이고 $\operatorname{J}_0(5) = -0.17760$, $\operatorname{J}_2(5) = 0.046565$이다. $m \ge 3$인 $\operatorname{J}_m$의 양의 영점은 모두 $6$보다 크다.
:::

:::solution
$\cos^2\varphi = \frac12 + \frac12\cos2\varphi$이므로 $g_0 = \frac12$, $g_{\pm2} = \frac14$이고 나머지 $g_m$은 $0$이다.

**1.** $\operatorname{J}_0(5)$와 $\operatorname{J}_2(5)$가 $0$이 아니므로 [[helmholtz-equation-in-a-disc|원판의 헬름홀츠 방정식]]의 (1)의 (i)에 의해
$$
\begin{aligned}
u &= \frac{\operatorname{J}_0(5r)}{2\operatorname{J}_0(5)} \\
&\quad + \frac{\operatorname{J}_2(5r)}{2\operatorname{J}_2(5)}\cos2\varphi
\end{aligned}
$$
가 해이다. $\operatorname{J}_0(0) = 1$, $\operatorname{J}_2(0) = 0$이므로 $u(0) = \frac{1}{2\operatorname{J}_0(5)} = -2.815$이다. 적힌 영점 가운데 $5$인 것이 없고 $m \ge 3$의 영점은 $6$보다 크므로, 모든 $m$에서 $\operatorname{J}_m(5) \ne 0$이다. 그 (1)의 (iii)에 의해 해는 하나뿐이다.

경계값은 $0$과 $1$ 사이에 있는데 가운데의 값은 $-2.8$이고, 계산으로 본 값으로는 $\varphi = 0$, $r \approx 0.65$에서 $6.1$쯤까지 커진다. $k$가 $\operatorname{J}_2$의 영점 $5.1356$에 가깝기 때문이다.

**2.** 그 (1)의 (i)과 (ii)에 의해 해가 없는 것은 정확히 $\operatorname{J}_0(k) = 0$이거나 $\operatorname{J}_2(k) = 0$일 때이다. $0 < k < 6$에서는 $2.4048$, $5.1356$, $5.5201$이다. $k = 3.8317$도 $k^2$이 디리클레 고윳값이지만, $g_{\pm1} = 0$이므로 해가 있고 하나뿐이지 않다.

**3.** $\alpha\cos2\varphi$는 $g_{\pm2}$만 바꾼다. $k = 2.4048$과 $k = 5.5201$에서 $0$인 나누는 수는 $\operatorname{J}_0(k)$이고 막고 있는 것은 $g_0 = \frac12$이므로, 어떤 $\alpha$로도 해가 생기지 않는다. 이때는 경계값에서 상수 $\frac12$을 빼야 한다.

$k = 5.1356$에서는 $\operatorname{J}_2(k) = 0$이므로 $g_{\pm2} = \frac14 + \frac\alpha2$가 $0$이어야 하고, $\alpha = -\frac12$이다. 그러면 경계값은 상수 $\frac12$이다. 두 해의 차는 경계값이 $0$인 해이므로 해 전체는
$$
\begin{aligned}
&\frac{\operatorname{J}_0(kr)}{2\operatorname{J}_0(k)} + \operatorname{J}_2(kr) \\
&\quad \cdot (a\cos2\varphi + b\sin2\varphi)
\end{aligned}
$$
($a$, $b$는 복소수)이다. 다른 모양이 더해지지 않는 것은 [[separation-for-the-helmholtz-equation|헬름홀츠 방정식의 변수분리]]의 (4)의 (ii)에 의해 경계값이 $0$인 해의 번호 $m$의 성분이 $c\operatorname{J}_{|m|}(kr)$이고, $\operatorname{J}_m(k) \ne 0$이면 $c = 0$이기 때문이다. 해가 막힌 까닭을 찾으려면 어느 번호의 나누는 수가 $0$인지부터 보아야 한다.
:::

:::exercise[모양과 벽을 보고 방법 고르기]
다음 문제마다 이 단원의 어느 결과를 쓸지 고르고, 그것으로 해가 있는지, 하나뿐인지, 크기가 어떤지 가운데 알 수 있는 것을 말하라. 쓸 것이 없으면 그렇다고 말하라. 경계 조건이 따로 없으면 경계에서 $0$인 약한 해를 구한다.

- (가) 띠 $0 < x_2 < 1$에 들어 있는 삼각형, $-\operatorname{lap} u - 9u = f$
- (나) 정사각형 $(0, 1)^2$, $-\operatorname{lap} u - 5\pi^2u = 1$
- (다) 고리 $1 < \lVert x \rVert < 2$에서 $k = 4$, 안쪽 원에서 $0$, 바깥쪽 원에서 $e^{3i\varphi}$
- (라) 정사각형에서 $\operatorname{lap} u + 16u = 0$, 아랫변의 왼쪽 반에서는 $u = 0$, 오른쪽 반에서는 $\partial_\nu u = 0$, 윗변에서 $u = \sin\pi x_1$, 나머지 두 변에서 $u = 0$
- (마) 정사각형에서 $\operatorname{lap} u + 16(1 + x_1)u = 0$. 계수가 $16(1 + x_1x_2)$이면 어떤가?
- (바) 경계가 매끄러운 임의의 방에서 벽의 $\beta$가 $1$일 때, $k = 1000$에서 $-\operatorname{lap} u - k^2u = f$
:::

:::solution
**(가)** [[interior-helmholtz-problem-and-resonance|유계 영역의 헬름홀츠 방정식과 공명]]의 (2)이다. $\ell = 1$이고 $k = 3 < \pi$이므로 해가 정확히 하나 있고
$$
\lVert u \rVert \le \frac{\lVert f \rVert}{\pi^2 - 9} \le 1.15\,\lVert f \rVert
$$
이다. 삼각형의 고윳값을 몰라도 된다.

**(나)** 정사각형의 고윳값은 $(m_1^2 + m_2^2)\pi^2$이므로 공명이다. [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (7)의 (ii)에서 $f = 1$이 고유공간과 직교하는지 본다. 고유공간은 $\sin\pi x_1\sin2\pi x_2$와 $\sin2\pi x_1\sin\pi x_2$가 생성하고($1 + 4 = 5$인 것은 이 둘뿐이다), $\int_0^1\sin2\pi s\,ds = 0$이므로 둘의 적분은 $0$이다. 해가 있고, 두 함수의 일차결합을 더한 것도 해이므로 하나뿐이지 않다.

**(다)** [[helmholtz-equation-in-a-disc|원판의 헬름홀츠 방정식]]의 (3)의 (i)이다. 나누는 수는
$$
\begin{aligned}
D_3(2) &= \operatorname{J}_3(8)\operatorname{Y}_3(4) \\
&\quad - \operatorname{J}_3(4)\operatorname{Y}_3(8)
\end{aligned}
$$
이고 계산으로 본 값은 $0.0416$이다. $0$이 아니므로 $\frac{D_3(r)}{D_3(2)}e^{3i\varphi}$가 해이다. 하나뿐인지는 모든 번호의 $D_m(2)$가 $0$이 아닌지를 따로 보아야 안다.

**(라)** 쓸 것이 없다. 한 변에서 조건의 종류가 바뀌므로 [[separation-for-the-helmholtz-equation|헬름홀츠 방정식의 변수분리]]의 "안 되는 때"이다. $\sin m\pi x_1$마다 나누어도 아랫변에서 성분들이 서로 얽힌다. 벽 전체가 한 종류인 다른 결과도 쓸 수 없다.

**(마)** 계수가 $x_1$만의 함수이므로 $x_2$를 나눈다. 아랫변과 윗변에서 $0$이면 $u = U(x_1)\sin m\pi x_2$로 두어
$$
\begin{aligned}
&U'' + \bigl(16(1 + x_1) \\
&\quad - m^2\pi^2\bigr)U = 0
\end{aligned}
$$
를 얻는다. $x_1$ 쪽의 답은 사인이 아니므로 변수를 잘못 고르면 시작할 수 없다. $16(1 + x_1x_2)$는 한 변수의 함수가 아니어서 나뉘지 않는다.

**(바)** [[interior-impedance-problem|임피던스 경계 조건의 문제]]의 (1)에 의해 해가 정확히 하나 있다. $k$가 얼마이든 그렇다. 크기를 $k$에 따르지 않는 수로 누르려면 [[wavenumber-explicit-bounds|파수를 드러낸 어림]]의 (2)를 써야 하는데, 벽의 모든 점에서 $\langle x - x_0, \nu \rangle \ge \gamma > 0$인 $x_0$이 있어야 한다. 임의의 방이라고만 했으므로 크기는 말할 수 없다.
:::

:::exercise[스피커와 마이크의 자리 바꾸기]
$\Omega$, $k$, $\beta$는 [[interior-impedance-problem|임피던스 경계 조건의 문제]]의 것이다. $\beta$는 벽의 자리마다 달라도 된다. $f_1, f_2 \in \mathbf{L}^2(\Omega; \mathbb{C})$이고 $u_1$, $u_2$는 자료가 각각 $f_1$, $f_2$이고 $g = 0$인 약한 해이다.

1. $\langle f_1, \overline{u_2} \rangle = \langle f_2, \overline{u_1} \rangle$임을 보여라.
2. $B_1$, $B_2 \subseteq \Omega$가 반지름이 같은 두 공이고 $f_i$가 $B_i$에서 $1$, 그 밖에서 $0$이라 하자. 1은 무엇을 말하는가? $u_1$이 $B_1$과 $B_2$에서 같은 크기라는 말인가?
3. 벽이 모두 부드러우면(경계에서 $0$) 1은 어떻게 되는가? 공명인 $k$에서 $f_2 = 0$으로 두면 무엇을 얻는가?
:::

:::solution
**1.** 약한 해의 정의에서 $u_1$의 식에 $v = \overline{u_2}$를 넣으면 $a(u_1, \overline{u_2}) = \langle f_1, \overline{u_2} \rangle$이고, $u_2$의 식에 $v = \overline{u_1}$을 넣으면 $a(u_2, \overline{u_1}) = \langle f_2, \overline{u_1} \rangle$이다. 그 항목의 (5)에서 $v = u_1$, $z = \overline{u_2}$로 두면
$$
a(u_1, \overline{u_2}) = a(u_2, \overline{u_1})
$$
이다. 함수로 적으면 $\int_\Omega f_1u_2 = \int_\Omega f_2u_1$이고, 켤레가 없다.

**2.** $\int_{B_1}u_2 = \int_{B_2}u_1$이므로 두 공의 부피로 나누면
$$
\begin{aligned}
&u_2\text{의 } B_1 \text{에서의 평균} \\
&\quad = u_1\text{의 } B_2 \text{에서의 평균}
\end{aligned}
$$
이다. 스피커를 첫째 자리에 놓고 둘째 자리에서 듣는 소리는, 스피커와 듣는 자리를 바꾼 것과 크기도 위상도 같다. 방의 모양이 어떻고 벽의 어디에 커튼이 있든 그렇다.

$u_1$ 하나의 두 자리의 값을 견주는 말이 아니다. 예를 들어 $u_1$은 스피커가 있는 $B_1$에서 크고 $B_2$에서 작을 수 있다. 바꾸기 전과 후의 서로 다른 두 해를 견준다.

**3.** [[interior-helmholtz-problem-and-resonance|유계 영역의 헬름홀츠 방정식과 공명]]의 (D)에 $u = u_1$, $v = \overline{u_2}$를 넣은 왼쪽은
$$
\begin{aligned}
&\langle \mathsf{D}u_1, \mathsf{D}\overline{u_2} \rangle \\
&\quad - k^2\langle u_1, \overline{u_2} \rangle
\end{aligned}
$$
이다. $\langle z, \overline{w} \rangle = \langle w, \overline{z} \rangle$이므로 $u_1$과 $u_2$를 바꾸어도 같고, 두 약한 해가 있기만 하면 1의 등식이 성립한다.

$k^2$이 고윳값이고 $e$가 실수인 고유벡터이면 $u_2 = e$는 $f_2 = 0$의 약한 해이다. 그러므로 $f_1$의 약한 해가 있으면
$$
\langle f_1, e \rangle = \langle 0, \overline{u_1} \rangle = 0
$$
이다. 공명에서 풀리기 위한 조건이 반드시 필요하다는 것을 자리 바꾸기만으로 얻었다. 충분하다는 것은 이 논법으로 나오지 않는다.
:::

:::exercise[공명을 비켜 가는 원천]
$n = 3$, $\Omega = B(0, 1)$, $r = \lVert x \rVert$이고 $k = \pi$이다. $c$는 실수이고 원천은 $f(x) = 1 + cr$이다. $-\operatorname{lap} u - \pi^2u = f$이고 경계에서 $0$인 $u$를 찾는다. $u$는 $r$만의 함수이고 $\overline{\Omega}$에서 연속, $\Omega$에서 두 번 연속미분가능하다.

1. $w(r) = r\,u$의 문제로 바꾸고, 이런 $u$가 있으려면 $c$가 얼마여야 하는지 구하라.
2. 그 $c$에서 $w$를 구하고, $u$가 원점에서도 두 번 연속미분가능함을 확인하라. $u(0)$은 얼마인가?
3. $c = 0$일 때 해가 없는 것을 에너지의 말로 설명하라.
:::

:::solution
**1.** $r > 0$에서 $r$만의 함수의 라플라시안은 $\frac1r(ru)''$이므로
$$
\begin{aligned}
&-w'' - \pi^2w = r + cr^2, \\
&w(0) = w(1) = 0
\end{aligned}
$$
이다. $w$는 $[0, 1]$에서 연속이고 $(0, 1)$에서 $w'' = -\pi^2w - r - cr^2$이 $[0, 1]$까지 연속으로 넓혀지므로, $w$는 $[0, 1]$에서 두 번 연속미분가능하다. [[helmholtz-equation-on-an-interval|구간의 헬름홀츠 방정식]]의 (1)의 (ii)에 의해 $w$가 있는 것은 정확히
$$
\int_0^1(s + cs^2)\sin\pi s\,ds = 0
$$
일 때이다. 부분적분으로 $\int_0^1s\sin\pi s\,ds = \frac1\pi$, $\int_0^1s^2\sin\pi s\,ds = \frac1\pi - \frac{4}{\pi^3}$이므로
$$
\begin{aligned}
c &= -\frac{1}{1 - 4/\pi^2} \\
&= -1.6815
\end{aligned}
$$
이다. 원천은 $r = 0.595$의 안쪽에서 밀고 바깥쪽에서 당긴다.

**2.** 다항식인 한 해는 $-\frac{1}{\pi^2}\bigl(r + cr^2 - \frac{2c}{\pi^2}\bigr)$이다. $w(0) = 0$이 되도록 $\cos\pi r$의 상수배를 더하면
$$
\begin{aligned}
w(r) &= b\cos\pi r \\
&\quad - \frac{1}{\pi^2}\Bigl(r + cr^2 - \frac{2c}{\pi^2}\Bigr), \\
b &= -\frac{2c}{\pi^4} = 0.03452
\end{aligned}
$$
이다. $w(1) = \frac{1}{\pi^2}\bigl(\frac{4c}{\pi^2} - 1 - c\bigr)$이고 1의 $c$에서 이것은 $0$이다. $\sin\pi r$의 상수배를 더한 것도 $w$이다.

$u = \frac wr$에서
$$
\begin{aligned}
u &= b\,\frac{\cos\pi r - 1}{r} - \frac{1 + cr}{\pi^2} \\
&= -\frac{1}{\pi^2} + b\Bigl(\frac{\pi^4r^3}{24} - \frac{\pi^6r^5}{720} \\
&\quad + \cdots\Bigr)
\end{aligned}
$$
이다. $r$의 항은 $-\frac{b\pi^2}{2} - \frac{c}{\pi^2} = 0$이어서 사라졌다. 괄호는 $r^3$에 $r^2$의 멱급수를 곱한 것이고, $r^3$은 $\mathbb{R}^3$에서 두 번 연속미분가능하며 $r^2$은 다항식이므로 $u$도 그렇다. 방정식은 $r > 0$에서 성립하고 양쪽이 연속이므로 원점에서도 성립한다. 더할 수 있는 $\frac{\sin\pi r}{r}$도 $r^2$의 멱급수이다. 이것을 더하지 않은 해에서 $u(0) = -\frac{1}{\pi^2} = -0.1013$이다.

$r$의 항이 남았다면 $r$은 원점에서 미분가능하지 않으므로 해가 아니었을 것이다. 원천에 $cr$이 있어 $f$가 원점에서 미분가능하지 않은데도 $u$는 두 번 연속미분가능하다.

**3.** $k = \pi$는 반지름이 $1$인 공이 $\frac{\sin\pi r}{r}$의 모양으로 울리는 박자이다. 이 모양은 공의 안에서 양수이다. $c = 0$인 고른 원천은 공의 모든 곳에서 이 떨림을 같은 쪽으로 밀어 한 주기마다 에너지를 넣고, 빠져나갈 곳이 없으므로 한 박자로 진동하는 상태가 있을 수 없다. 1의 조건은 안쪽에서 넣는 일과 바깥쪽에서 빼는 일이 같다는 말이다.
:::

:::exercise[타원 모양 방의 상수]
$n = 2$이고 $\Omega$는 $\frac{x_1^2}{4} + x_2^2 < 1$인 타원이다. 벽에서 $\beta = 1$이고 $k \ge 1$이다. $u \in C^2(\Omega) \cap C^1(\overline{\Omega})$는 $f = -\operatorname{lap}u - k^2u \in \mathcal{R}^2(\Omega; \mathbb{C})$이고 벽에서 $\partial_\nu u = iku$이다.

1. 벽에서 $\langle x, \nu(x) \rangle$의 최솟값을 구하고, [[wavenumber-explicit-bounds|파수를 드러낸 어림]]의 (2)로 $k\lVert u \rVert \le C\lVert f \rVert$인 수 $C$를 구하라.
2. 원점 대신 $x_0 = (1, 0)$을 기준으로 삼으면 $C$는 얼마인가?
3. 타원에서 작은 닫힌 원판 $\overline{D} \subset \Omega$를 파낸 방의 벽이 모두 $\beta = 1$이라 하자. 기준점을 어디에 잡아도 이 정리를 쓸 수 없음을 보여라. 그러면 이런 방에서는 파수에 따르지 않는 상수가 없다고 말할 수 있는가?
:::

:::solution
**1.** 벽의 점을 $(2\cos t, \sin t)$로 쓰면 $\nu$는 $\bigl(\frac{x_1}{4}, x_2\bigr)$ 방향이고 $\frac{x_1^2}{4} + x_2^2 = 1$이므로
$$
\begin{aligned}
\langle x, \nu \rangle &= \frac{1}{\sqrt{\frac{x_1^2}{16} + x_2^2}} \\
&= \frac{1}{\sqrt{1 - \frac34\cos^2t}} \ge 1
\end{aligned}
$$
이다. 등호는 $(0, \pm1)$에서 성립하므로 $\gamma = 1$이다. $R = 2$, $n = 2$, $k \ge 1$을 넣으면
$$
C_1 \le 16 + 16 + 4 = 36
$$
이고 $g = 0$이므로 $k\lVert u \rVert \le 36\lVert f \rVert$이다. $k$가 커지면 $32$에 가까운 수를 쓸 수 있다.

**2.** $x_0$을 원점으로 옮기면 $R = 3$(가장 먼 점은 $(-2, 0)$)이고, $s = \cos t$로 쓰면
$$
\begin{aligned}
\langle x - x_0, \nu \rangle &= \frac{1 - \frac s2}{\sqrt{1 - \frac34s^2}}
\end{aligned}
$$
이다. 제곱의 로그를 미분하면
$$
-\frac{1}{1 - \frac s2} + \frac{\frac32s}{1 - \frac34s^2}
$$
이고, 이것은 $\frac32s - 1$과 부호가 같으므로 $s = \frac23$에서 최소이다. 최솟값의 제곱은 $\frac{4/9}{2/3} = \frac23$이므로 $\gamma = 0.8165$이다. 따라서
$$
C_1 \le 24 + \frac{36}{0.8165} + 4 = 72.1
$$
이다. 같은 방, 같은 $u$인데 상수가 두 배이다. 이 정리의 상수는 방의 성질만이 아니라 기준점을 고른 솜씨도 담고 있으므로, 여러 $x_0$ 가운데 좋은 것을 고른다.

**3.** $\partial D$에서 방의 바깥쪽 법선 $\nu$는 $D$의 안쪽을 향한다. $D$의 바깥쪽 단위법벡터를 $\mu = -\nu$라 하면 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 발산 정리에 의해 모든 $x_0$에서
$$
\begin{aligned}
&\int_{\partial D}\langle x - x_0, \nu \rangle\,d\sigma \\
&\quad = -\int_D\operatorname{div}(x - x_0)\,dx \\
&\quad = -2\operatorname{vol}(D) < 0
\end{aligned}
$$
이다. 그러므로 $\partial D$의 어떤 점에서 $\langle x - x_0, \nu \rangle < 0$이고 $\gamma > 0$인 수는 없다.

말할 수 없다. 정리의 가정이 성립하지 않는다는 것은 이 증명으로는 상수를 얻지 못한다는 뜻일 뿐이다. 해가 하나 있다는 것은 [[interior-impedance-problem|임피던스 경계 조건의 문제]]의 (1)에서 여전히 알지만, 크기가 $k$에 따라 어떻게 되는지는 이 단원의 결과로 정해지지 않는다.
:::

:::exercise[에너지를 가장 작게 하여 풀기]
$\Omega \subset \mathbb{R}^n$은 공집합이 아닌 유계 열린집합이고, $f \in \mathbf{L}^2(\Omega)$는 실수인 원소이다. $(\lambda_j)$, $(e_j)$는 [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 목록과 고유벡터이다. 실수인 $v \in \mathbf{H}^1_0(\Omega)$에서
$$
\begin{aligned}
J(v) &= \tfrac12\lVert \mathsf{D}v \rVert^2 - \tfrac{k^2}{2}\lVert v \rVert^2 \\
&\quad - \langle f, v \rangle
\end{aligned}
$$
라 하자. 어떤 사람이 $J$를 가장 작게 하는 $v$를 찾아 $-\operatorname{lap}u - k^2u = f$, 경계에서 $0$인 문제를 풀려고 한다.

1. $k^2 < \lambda_1$이면 약한 해 $u$가 $J$를 가장 작게 하는 단 하나의 원소임을 보여라.
2. $k^2 > \lambda_1$이면 $J$에 최솟값이 없음을 보여라.
3. $\lambda_1 < k^2 < \lambda_2$일 때 이 방법을 고쳐라.
4. $\Omega = (0, 1)$, $k = 4$, $f = 1$에서 3을 확인하라. $u$의 가운데 값과 $J(u)$를 구하고 $J(0)$과 견주어라.
:::

:::solution
$q(v) = \lVert \mathsf{D}v \rVert^2 - k^2\lVert v \rVert^2$으로 쓴다. 디리클레 고윳값의 (1)의 (i)에 의해 $v_j = \langle v, e_j \rangle$이면
$$
q(v) = \sum_{j=1}^\infty(\lambda_j - k^2)v_j^2
$$
이다.

**1.** $k^2 < \lambda_1$이면 약한 해 $u$가 정확히 하나 있다(그 (7)의 (i)). $v \in \mathbf{H}^1_0(\Omega)$에 대하여 $u$의 식을 쓰면 일차인 항이 지워져
$$
J(u + v) = J(u) + \tfrac12q(v)
$$
이다. $v \ne 0$이면 모든 $\lambda_j - k^2 > 0$이므로 $q(v) > 0$이다.

**2.** $J(te_1) = \frac{t^2}{2}(\lambda_1 - k^2) - t\langle f, e_1 \rangle$이고 $\lambda_1 - k^2 < 0$이므로 $t \to \infty$일 때 $-\infty$로 간다. 아래로 유계가 아니다. $k^2$이 고윳값이 아니면 해는 여전히 정확히 하나 있다. 없는 것은 해가 아니라 최솟값이다.

**3.** $e_1$의 방향만 따로 푼다. 약한 해의 식에 $v = e_1$을 넣으면 그 계수는
$$
u_1 = \frac{\langle f, e_1 \rangle}{\lambda_1 - k^2}
$$
이다. 나머지는 $V = \{v \in \mathbf{H}^1_0(\Omega) : \langle v, e_1 \rangle = 0\}$에서 $J$를 가장 작게 하여 구한다. $u$가 약한 해이고 $w = u - u_1e_1$이라 하자. $w \in V$이고, $v \in V$이면 $\langle \mathsf{D}e_1, \mathsf{D}v \rangle = \lambda_1\langle e_1, v \rangle = 0$이므로
$$
\begin{aligned}
&\langle \mathsf{D}w, \mathsf{D}v \rangle - k^2\langle w, v \rangle \\
&\quad = \langle f, v \rangle
\end{aligned}
$$
이다. 따라서 $J(w + v) = J(w) + \frac12q(v)$이고, $v_1 = 0$이므로 $v \ne 0$이면 $q(v) = \sum_{j \ge 2}(\lambda_j - k^2)v_j^2 > 0$이다. 곧 $w$는 $V$에서 $J$를 가장 작게 하는 단 하나의 원소이고 $u = u_1e_1 + w$이다.

**4.** $\lambda_1 = \pi^2 = 9.870 < 16 < 4\pi^2 = 39.48 = \lambda_2$이다. $e_1 = \sqrt2\sin\pi x$, $\langle f, e_1 \rangle = \frac{2\sqrt2}{\pi} = 0.9003$이므로
$$
u_1 = \frac{0.9003}{-6.130} = -0.1469
$$
이다. 가운데에서 $u_1e_1$의 값은 $-0.2077$이다. 정확한 해는 [[helmholtz-equation-on-an-interval|구간의 헬름홀츠 방정식]]의 (2)에서
$$
\begin{aligned}
u(\tfrac12) &= \frac{1}{16}\Bigl(\frac{1}{\cos2} - 1\Bigr) \\
&= -0.2127
\end{aligned}
$$
이므로 $w$의 몫은 $-0.0050$뿐이다.

약한 해의 식에 $v = u$를 넣으면 $q(u) = \langle f, u \rangle$이므로 $J(u) = -\frac12\int_0^1u$이다. 같은 (2)의 식을 적분하면
$$
\begin{aligned}
\int_0^1u &= \frac{1}{16}\Bigl(\frac{\tan2}{2} - 1\Bigr) \\
&= -0.1308
\end{aligned}
$$
이고 $J(u) = 0.0654$이다. $J(0) = 0$보다 크다. 아무것도 하지 않는 $v = 0$이 참인 해보다 $J$가 작으므로, $J$를 줄여 가는 방법은 해에서 멀어진다.
:::
