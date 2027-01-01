---
written_by: Claude
status: reviewed
sources:
  - ref: zakamska-special-relativity
    loc: "3절 Problem 3.4 와 풀이 (p.27–28) — 문제 '시계와 막대가 내는 같은 답'의 4와 같은 발상(정해진 시간만 사는 입자가 가는 거리)"
added: 2027-01-01
---

:::exercise[움직이는 관찰자의 측정]
$n = 2$이고 $u$가 속도 $\mathbf{v} = (\frac45, 0)$의 4-속도라 하자. 점은 $x = (7, 2, 8)$이다.

1. 관찰자 $(0, u)$가 재는 $x$의 시각과, $0$에서 $x$까지의 공간 거리를 구하여라.
2. 이 관찰자의 세계선에서 $x$와 빛으로 이어지는 두 점을 구하여라.
3. $0$과 $x$를 동시로 보는 관찰자의 속도 $\mathbf{w}$ 전체를 구하고, 그 가운데 크기가 가장 작은 것을 구하여라.
:::

:::solution
$\mathbf{v}$의 로런츠 인자는 $\frac53$이므로 $u = (\frac53, \frac43, 0)$이다.

**1.** 시각은
$$
t = -\eta(x, u) = \tfrac{35}{3} - \tfrac83 = 9
$$
이다. 공간 부분은 $r = x - 9u = (-8, -10, 8)$이고 $q(r) = -64 + 100 + 64 = 100$이므로 공간 거리는 $10$이다. $q(x) = -49 + 4 + 64 = 19$가 $-9^2 + 10^2$과 같다.

**2.** [[radar-simultaneity|레이더 좌표와 아인슈타인 동시성]]의 (1)에 의해 두 점은 $\tau_- = 9 - 10 = -1$과 $\tau_+ = 9 + 10 = 19$에서의 $\tau u$이다. 곧
$$
\begin{aligned}
-u &= \bigl(-\tfrac53, -\tfrac43, 0\bigr), \\
19u &= \bigl(\tfrac{95}{3}, \tfrac{76}{3}, 0\bigr)
\end{aligned}
$$
이다. 실제로 $x + u = (\frac{26}{3}, \frac{10}{3}, 8)$의 $q$의 값은 $\frac{-676 + 100 + 576}{9} = 0$이고, $x - 19u = (-\frac{74}{3}, -\frac{70}{3}, 8)$의 $q$의 값은 $\frac{-5476 + 4900 + 576}{9} = 0$이다.

**3.** $\lVert \mathbf{w} \rVert < 1$인 $\mathbf{w}$의 4-속도는 $(1, \mathbf{w})$의 양수배이므로, 시간 차가 $0$이라는 것은 $\eta(x, (1, \mathbf{w})) = 0$, 곧 $2w_1 + 8w_2 = 7$이라는 것이다. 따라서 구하는 속도는
$$
\begin{aligned}
\{\mathbf{w} \in \mathbb{R}^2 :\ &2w_1 + 8w_2 = 7, \\
&\lVert \mathbf{w} \rVert < 1\}
\end{aligned}
$$
의 원소이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $7 \le \sqrt{68}\,\lVert \mathbf{w} \rVert$이고 등호는 $\mathbf{w}$가 $(2, 8)$의 실수배일 때, 곧
$$
\mathbf{w} = \tfrac{7}{68}(2, 8) = \bigl(\tfrac{7}{34}, \tfrac{14}{17}\bigr)
$$
일 때 성립한다. 그 크기는 $\frac{7}{\sqrt{68}}$이고 $49 < 68$이므로 $1$보다 작다. 크기가 가장 작은 것은 이것이다.
:::

:::exercise[시계와 막대가 내는 같은 답]
고유 길이가 $\ell$인 막대가 관찰자 $u$에 대하여 쉬고 있다. 곧 $p$가 시공간의 점이고 $f \in u^{\perp}$, $q(f) = 1$이며 막대의 양 끝의 세계선은 $\{p + \tau u\}$와 $\{p + \ell f + \tau u\}$이다. $0 < v < 1$이고 $\gamma = 1/\sqrt{1 - v^2}$이며 $u' = \gamma(u + vf)$라 하자. 세계선이 $\{p + \tau u'\}$인 시계가 막대를 따라 지나간다.

1. 시계가 막대의 첫째 끝을 떠나 둘째 끝에 이를 때까지 시계의 시각이 늘어난 양 $T'$을 구하여라.
2. 관찰자 $u$가 재는 시간 차와 시간 지연으로 1을 다시 구하여라.
3. 관찰자 $u'$이 재는 막대의 길이와 길이 수축으로 1을 다시 구하여라.
4. 시계가 $T_0 > 0$을 가리킬 때까지만 간다고 하자($p$에서 $0$). 막대의 둘째 끝에 이르기 위한 $v$의 조건을 구하여라. $\ell = 12$, $T_0 = 5$이면 어떻게 되는가? 수는 예로 고른 것이다.
:::

:::solution
$q(u') = \gamma^2(-1 + v^2) = -1$이고 $-\eta(u, u') = \gamma$이므로 $u'$은 4-속도이고 [[time-dilation-and-length-contraction|시간 지연과 길이 수축]]의 $\gamma$가 여기의 $\gamma$이다.

**1.** $p + T'u' = p + \ell f + \tau u$인 $T'$과 $\tau$를 찾는다. 곧
$$
\gamma T'u + \gamma vT'f = \tau u + \ell f
$$
이고 $u$와 $f$가 일차독립이므로
$$
T' = \frac{\ell}{\gamma v}, \quad \tau = \frac{\ell}{v}
$$
이다.

**2.** 관찰자 $u$에게 시계는 거리 $\ell$을 속력 $v$로 간다. 두 끝을 지나는 두 점의 시간 차는 1의 $\tau = \ell/v$이다. 시간 지연과 길이 수축의 (2)에 의해 이것은 시계의 시각이 늘어난 양의 $\gamma$배이므로 $T' = \ell/(\gamma v)$이다.

**3.** $u' - \gamma u = \gamma vf$는 $\ell f$의 실수배이므로 시간 지연과 길이 수축의 (4)에 의해 $u'$이 재는 막대의 길이는 $\ell/\gamma$이다. [[relative-velocity|상대속도]]의 (1)에 의해 $u'$에 대한 $u$의 속력도 $\sqrt{1 - 1/\gamma^2} = v$이다. 길이가 $\ell/\gamma$인 막대가 속력 $v$로 시계 곁을 지나가므로 걸리는 시간은 $\ell/(\gamma v)$이다.

한쪽은 시계가 느리다고 하고 다른 쪽은 막대가 짧다고 하지만 시계가 가리키는 수는 같다.

**4.** 조건은 $T' \le T_0$, 곧 $\gamma v \ge \ell/T_0$이다. 양쪽이 양수이므로 제곱하면
$$
\frac{v^2}{1 - v^2} \ge \frac{\ell^2}{T_0^2}
$$
이고, 정리하면
$$
v \ge \frac{\ell}{\sqrt{\ell^2 + T_0^2}}
$$
이다. 오른쪽은 $1$보다 작으므로 막대가 아무리 길어도 이를 수 있는 $v$가 있다. $\ell = 12$, $T_0 = 5$이면 $v \ge \frac{12}{13}$이다. $v = \frac{12}{13}$이면 $\gamma = \frac{13}{5}$이고 $T' = 12 \cdot \frac{5}{12} = 5$이다.
:::

:::exercise[수직인 두 속도를 잇는 속도]
$\mathbf{v}, \mathbf{s} \in \mathbb{R}^n$이고 $\langle \mathbf{v}, \mathbf{s} \rangle = 0$, $\lVert \mathbf{v} \rVert < 1$, $\lVert \mathbf{s} \rVert < 1$이라 하자.

1. $\mathbf{v} \oplus \mathbf{w} = \mathbf{s}$이고 $\lVert \mathbf{w} \rVert < 1$인 $\mathbf{w}$가 꼭 하나 있음을 보이고 그것을 구하여라.
2. 그 $\mathbf{w}$에서 $\lVert \mathbf{w} \rVert^2 = \lVert \mathbf{v} \rVert^2 + \lVert \mathbf{s} \rVert^2 - \lVert \mathbf{v} \rVert^2\lVert \mathbf{s} \rVert^2$임을 보여라.
3. $n = 2$, $\mathbf{v} = (\frac35, 0)$, $\mathbf{s} = (0, \frac45)$일 때 $\mathbf{w}$와 $\lVert \mathbf{w} \rVert^2$을 구하여라.
:::

:::solution
$\gamma$를 $\mathbf{v}$의 로런츠 인자라 하자. $-\mathbf{v}$의 로런츠 인자도 $\gamma$이다.

**1.** $\mathbf{v} \oplus \mathbf{w} = \mathbf{s}$이면 [[velocity-addition|속도의 합]]의 (5)에 의해 $\mathbf{w} = (-\mathbf{v}) \oplus (\mathbf{v} \oplus \mathbf{w}) = (-\mathbf{v}) \oplus \mathbf{s}$이다. 곧 $\mathbf{w}$는 많아야 하나이다. 거꾸로 $\mathbf{w} = (-\mathbf{v}) \oplus \mathbf{s}$로 두면 같은 항목의 (2)에 의해 $\lVert \mathbf{w} \rVert < 1$이고, (5)에서 $\mathbf{v}$의 자리에 $-\mathbf{v}$를 넣어
$$
\mathbf{v} \oplus \bigl((-\mathbf{v}) \oplus \mathbf{s}\bigr) = \mathbf{s}
$$
이다. $\langle -\mathbf{v}, \mathbf{s} \rangle = 0$이므로 (4)에 의해
$$
\mathbf{w} = -\mathbf{v} + \frac1\gamma\,\mathbf{s}
$$
이다.

**2.** $\mathbf{v}$와 $\mathbf{s}$가 직교하고 $1/\gamma^2 = 1 - \lVert \mathbf{v} \rVert^2$이므로
$$
\lVert \mathbf{w} \rVert^2 = \lVert \mathbf{v} \rVert^2 + \bigl(1 - \lVert \mathbf{v} \rVert^2\bigr)\lVert \mathbf{s} \rVert^2
$$
이고, 펼치면 구하는 식이다.

**3.** $1/\gamma = \frac45$이므로
$$
\mathbf{w} = \bigl(-\tfrac35, \tfrac{16}{25}\bigr)
$$
이고 $\lVert \mathbf{w} \rVert^2 = \frac{9}{25} + \frac{16}{25} - \frac{144}{625} = \frac{481}{625}$이다.

속도의 차 $\mathbf{s} - \mathbf{v} = (-\frac35, \frac45)$의 크기는 $1$이다. 4-속도가 $U(\mathbf{v})$인 관찰자에게는 수직 성분이 $\frac45$배로 줄어 크기가 $1$보다 작아진다. 2의 식은 $\mathbf{v}$와 $\mathbf{s}$를 맞바꾸어도 같으므로 상대속력은 누가 누구를 재어도 같다는 것과 맞는다.
:::

:::exercise[같은 속도를 거듭 더하기]
$\mathbf{e} \in \mathbb{R}^n$이 단위벡터이고 $0 < v < 1$이라 하자. $\mathbf{v}_1 = v\mathbf{e}$, $\mathbf{v}_{m+1} = v\mathbf{e} \oplus \mathbf{v}_m$으로 둔다.

1. $\mathbf{v}_m = v_m\mathbf{e}$, $0 < v_m < 1$이고
   $$
   \frac{1 + v_m}{1 - v_m} = \Bigl(\frac{1 + v}{1 - v}\Bigr)^m
   $$
   임을 보여라.
2. $v_m$이 $1$로 수렴함을 보여라.
3. $v = \frac35$일 때 $v_m > 0.999$인 가장 작은 $m$을 구하여라.
:::

:::solution
**1.** $m = 1$이면 분명하다. $m$에서 성립한다고 하자. [[velocity-addition|속도의 합]]의 (4)에 의해
$$
\mathbf{v}_{m+1} = v_{m+1}\mathbf{e}, \quad v_{m+1} = \frac{v + v_m}{1 + vv_m}
$$
이다. $v$와 $v_m$이 양수이므로 $v_{m+1} > 0$이다.
$$
\begin{aligned}
1 + v_{m+1} &= \frac{(1 + v)(1 + v_m)}{1 + vv_m}, \\
1 - v_{m+1} &= \frac{(1 - v)(1 - v_m)}{1 + vv_m}
\end{aligned}
$$
이므로 둘째 식에서 $v_{m+1} < 1$이고, 둘을 나누면
$$
\begin{aligned}
\frac{1 + v_{m+1}}{1 - v_{m+1}} &= \frac{1 + v}{1 - v} \cdot \frac{1 + v_m}{1 - v_m} \\
&= \Bigl(\frac{1 + v}{1 - v}\Bigr)^{m+1}
\end{aligned}
$$
이다.

**2.** $k = (1 + v)/(1 - v)$로 두면 $k > 1$이고 1의 식을 $v_m$에 대하여 풀면
$$
v_m = \frac{k^m - 1}{k^m + 1} = 1 - \frac{2}{k^m + 1}
$$
이다. $m$이 커지면 $k^m$은 한없이 커지므로 $v_m$은 $1$로 수렴한다.

**3.** $k = \frac{8/5}{2/5} = 4$이다. $v_m > 0.999$는 $2/(4^m + 1) < 0.001$, 곧 $4^m > 1999$라는 것이다. $4^5 = 1024$이고 $4^6 = 4096$이므로 가장 작은 $m$은 $6$이다. $v_5 = \frac{1023}{1025}$은 약 $0.9980$이고 $v_6 = \frac{4095}{4097}$은 약 $0.9995$이다.
:::

:::exercise[움직이는 거울에서 돌아온 빛]
$u$, $u'$이 4-속도이고 $k$가 미래 빛꼴 벡터라 하자. 관찰자 $u'$은 빛을 온 쪽으로 되돌려 보내는 거울을 들고 있다. 곧 $u'$이 재는 $k$의 진동수가 $\nu'$, 진행 방향이 $w'$이면 되돌아가는 빛 $k'$은 $u'$이 재는 진동수가 $\nu'$이고 진행 방향이 $-w'$이다.

1. $k' = 2\nu'u' - k$임을 보여라.
2. $u = e_0$, $k = \nu(1, \mathbf{e})$($\mathbf{e}$는 단위벡터, $\nu > 0$)이고 $u' = \gamma(1, v\mathbf{e})$($-1 < v < 1$, $\gamma$는 로런츠 인자)라 하자. 관찰자 $u$가 재는 $k'$의 진동수를 구하여라.
3. 보낸 빛의 진동수에 대한 돌아온 빛의 진동수의 비가 $\rho$일 때 $v$를 $\rho$로 나타내어라. $\rho = \frac14$이면 거울은 어떻게 움직이는가?
:::

:::solution
**1.** [[doppler-effect-and-aberration|도플러 효과와 광행차]]의 정의에 의해 $k = \nu'(u' + w')$이고 $k' = \nu'(u' - w')$이다. 더하면 $k + k' = 2\nu'u'$이다.

**2.** 같은 항목의 (3)에서 $\nu' = \gamma(1 - v)\nu$이다. 1에 의해 $u$가 재는 $k'$의 진동수는
$$
\begin{aligned}
-\eta(k', u) &= -2\nu'\eta(u', u) + \eta(k, u) \\
&= 2\gamma\nu' - \nu \\
&= \bigl(2\gamma^2(1 - v) - 1\bigr)\nu
\end{aligned}
$$
이다. $\gamma^2(1 - v) = 1/(1 + v)$이므로 이것은
$$
\Bigl(\frac{2}{1 + v} - 1\Bigr)\nu = \frac{1 - v}{1 + v}\,\nu
$$
이다. 도플러 효과의 비 $\sqrt{(1 - v)/(1 + v)}$가 갈 때와 올 때 한 번씩 곱해진 셈이다.

**3.** $\rho(1 + v) = 1 - v$이므로
$$
v = \frac{1 - \rho}{1 + \rho}
$$
이다. $\rho > 0$이므로 $-1 < v < 1$이다. $\rho = \frac14$이면 $v = \frac35$이다. 거울은 빛이 나아가는 쪽으로, 곧 관찰자 $u$에게서 멀어지는 쪽으로 속력 $\frac35$로 움직인다. $\rho = 1$이면 거울은 $u$에 대하여 쉬고 있고, $\rho > 1$이면 다가온다.
:::

:::exercise[두 관찰자의 한가운데에 있는 관찰자]
$u$, $u'$이 서로 다른 4-속도이고 $\gamma = -\eta(u, u')$이라 하자. 4-속도 $m$이 $u$와 $u'$의 한가운데에 있다는 것을 상대속도에 대하여 $v_m(u') = -v_m(u)$인 것으로 정한다.

1. 한가운데에 있는 4-속도는
   $$
   m = \frac{1}{\sqrt{2(1 + \gamma)}}\,(u + u')
   $$
   하나뿐임을 보여라.
2. 신속도에 대하여 $\chi(u, m) = \chi(m, u') = \frac12\chi(u, u')$임을 보여라.
3. $u$와 $u'$의 상대속력이 $\frac{24}{25}$이면 $m$과 $u$의 상대속력은 얼마인가?
:::

:::solution
**1.** $u + u'$은 미래 벡터이고
$$
q(u + u') = -2 - 2\gamma
$$
이므로 식으로 준 $m$은 4-속도이다. 또
$$
\begin{aligned}
-\eta(m, u) &= \frac{1 + \gamma}{\sqrt{2(1 + \gamma)}} \\
&= \sqrt{\frac{1 + \gamma}{2}}
\end{aligned}
$$
이고 $-\eta(m, u')$도 같다. 이 값을 $\beta$라 하면 [[relative-velocity|상대속도]]의 정의에서
$$
\begin{aligned}
&v_m(u) + v_m(u') \\
&\quad = \frac{1}{\beta}(u + u') - 2m \\
&\quad = \Bigl(\frac{\sqrt{2(1 + \gamma)}}{\beta} - 2\Bigr)m
\end{aligned}
$$
이고 괄호 안은 $2 - 2 = 0$이다. 곧 $m$은 한가운데에 있다.

거꾸로 4-속도 $m'$이 한가운데에 있다 하고 $\beta_1 = -\eta(m', u)$, $\beta_2 = -\eta(m', u')$으로 두자. $v_{m'}(u)$와 $v_{m'}(u')$은 부호만 다르므로 $q$의 값이 같고, 상대속도의 (1)에 의해 $1 - 1/\beta_1^2 = 1 - 1/\beta_2^2$이다. 두 수가 양수이므로 $\beta_1 = \beta_2$이다. 두 상대속도의 합이 $0$이라는 것은
$$
\frac{1}{\beta_1}(u + u') = 2m'
$$
이라는 것이므로 $m'$은 $u + u'$의 양수배이다. $q(m') = -1$인 양수배는 하나뿐이므로 $m' = m$이다.

**2.** $\chi = \chi(u, u')$으로 두면 $\gamma = \cosh\chi$이다. $\cosh\chi = 2\bigl(\cosh\frac{\chi}{2}\bigr)^2 - 1$이므로([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (2), (5))
$$
\beta = \sqrt{\frac{1 + \cosh\chi}{2}} = \cosh\frac{\chi}{2}
$$
이다. $\frac{\chi}{2} \ge 0$이므로 [[rapidity|신속도]]의 정의에 의해 $\chi(u, m) = \chi(m, u') = \frac{\chi}{2}$이다.

**3.** 신속도의 (1)에 의해
$$
\exp(\chi) = \sqrt{\frac{1 + 24/25}{1 - 24/25}} = \sqrt{49} = 7
$$
이다. $m$과 $u$의 상대속력을 $s$라 하면 2에 의해
$$
\frac{1 + s}{1 - s} = \exp\Bigl(2 \cdot \frac{\chi}{2}\Bigr) = 7
$$
이므로 $s = \frac{6}{8} = \frac34$이다. $\frac{24}{25}$의 절반인 $\frac{12}{25}$보다 크다.
:::

:::exercise[모든 점을 동시로 보는 관찰자]
$m$이 자연수이고 $p_0, p_1, \dots, p_m \in \mathbb{R}^{1+n}$이라 하자.
$$
W = \operatorname{span}(p_1 - p_0, \dots, p_m - p_0)
$$
으로 둔다.

1. 이 점들이 모두 동시인 관찰자가 있는 것은 정확히 $W$가 공간꼴일 때임을 보여라.
2. $n = 2$이고 세 점이 $0$, $(1, 3, 0)$, $(1, 0, 3)$일 때 그런 관찰자의 속도를 구하여라.
3. $n = 2$이고 세 점이 $0$, $(2, 3, 0)$, $(2, -3, 0)$일 때, 둘씩은 모두 동시로 볼 수 있지만 셋을 함께 동시로 보는 관찰자는 없음을 보여라.
:::

:::solution
**1.** 관찰자의 4-속도를 $u$라 하자. 모든 점이 동시라는 것은 모든 $j$에서 $\eta(p_j - p_0, u) = 0$이라는 것이고, 이것은 $u \in W^{\perp}$이라는 것이다.

그런 $u$가 있으면 $W^{\perp}$은 시간꼴 벡터를 품으므로 시간꼴 부분공간이다. 거꾸로 $W^{\perp}$이 시간꼴이면 그 안에 시간꼴 벡터 $y$가 있고, $y$나 $-y$를 $\sqrt{-q(y)}$로 나누어 $W^{\perp}$에 있는 4-속도를 얻는다. [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]]의 (1)과 (2)에 의해 $W^{\perp}$이 시간꼴인 것은 정확히 $(W^{\perp})^{\perp} = W$가 공간꼴일 때이다. 모든 점이 같아서 $W = \{0\}$인 경우도 이 말에 들어 있다.

**2.** $y = (y_0, y_1, y_2)$가 두 벡터와 직교한다는 것은 $y_0 = 3y_1 = 3y_2$라는 것이다. $y = (3, 1, 1)$의 $q$의 값은 $-7$이므로 이것은 미래 시간꼴이고, $W^{\perp}$은 이 벡터가 생성하는 직선이므로 관찰자의 4-속도는 그 양수배 하나뿐이다. 속도는 $(\frac13, \frac13)$이다.

**3.** 두 점의 차는 $(2, 3, 0)$, $(2, -3, 0)$, $(0, 6, 0)$이고 $q$의 값은 $5$, $5$, $36$이다. 모두 공간꼴이므로 [[relativity-of-simultaneity|동시의 상대성]]의 (1)에 의해 어느 두 점이든 동시로 보는 관찰자가 있다. 그런데 $W$에는 $(2, 3, 0) + (2, -3, 0) = (4, 0, 0)$이 있고 이것은 시간꼴이다. $W$가 공간꼴이 아니므로 1에 의해 셋이 모두 동시인 관찰자는 없다.
:::
