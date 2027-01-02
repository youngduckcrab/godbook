---
title: 이중층 퍼텐셜
title_en: The Double Layer Potential
aliases: [쌍극자층 퍼텐셜, 헬름홀츠 방정식의 이중층 퍼텐셜, 이중층 퍼텐셜의 점프, 가우스의 적분, double layer potential, dipole layer, jump relation of the double layer potential, Gauss integral]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "31B10", "45A05"]
level: grad
summary: "삼차원의 매끄러운 곡면에 법선 방향의 쌍극자를 연속인 밀도로 펴 놓은 음장을 다룬다. 밀도가 1 이고 파수가 0 일 때의 세 값을 구하고, 음장이 곡면의 양쪽에서 곡면까지 연속으로 늘어나며 두 경계값의 차가 밀도와 같다는 점프 관계를 증명한다."
requires: [fundamental-solution-of-the-helmholtz-equation, radiation-condition, single-layer-potential, weakly-singular-integrals-on-a-smooth-surface, surface-integral-on-a-smooth-boundary, bounded-domain-with-smooth-boundary, divergence-theorem-on-smooth-domains, compact-operator, fundamental-solution-of-the-laplacian, polar-coordinates-in-rn, change-of-variables-on-open-sets, orthogonality-of-spherical-harmonics, addition-theorem-for-spherical-harmonics, legendre-equation-and-generating-function, maximum-principle-in-r3, spherical-mean-in-rn]
proof: full
sources:
  - ref: dalla-riva-luzzini-musolino-obstacle-scattering
    loc: "2절 p.5(정의), 정리 2.2 p.6"
    checked: original
    note: "출처의 기본해는 이 항목의 Φ_k 와 부호가 반대이고 출처의 + 는 영역의 안쪽을 가리킨다. 둘을 모두 바꾸어 읽으면 점프의 식이 (3)과 같다. 출처는 횔더 공간의 밀도로 정리를 적고 문헌을 가리키며 증명하지 않는다. 이 항목은 연속인 밀도에서 경계값의 점프를 증명한다."
  - ref: dionne-partial-differential-equations
    loc: "Layer Potentials 절의 Double Layer Potential 소절, 정의 potential.tex:1827–1841, 밀도 1 의 값 potential.tex:2022–2036, 핵의 절댓값의 적분의 어림 potential.tex:2182–2190, 점프 potential.tex:2496–2522"
    checked: original
    note: "출처는 k = 0 인 경우를 다루고 기본해의 부호가 반대이다. 밀도 1 의 값으로 φ(z) 를 빼고 둘레와 먼 곳을 나누는 점프의 증명은 출처와 같은 생각이다. 곡면 가까이의 핵의 어림은 접하는 두 공과 거리의 식으로 다시 세운 것이고, k > 0 인 경우는 핵의 차로 옮긴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$D \subseteq \mathbb{R}^3$은 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]], $\nu$는 바깥쪽 단위법벡터, $E = \mathbb{R}^3 - \overline{D}$이다. $C(\partial D)$, $C_D$, $R_0$, $d$는 [[weakly-singular-integrals-on-a-smooth-surface|매끄러운 곡면의 약한 특이 적분]]의 것이고, $k \ge 0$에서 $\Phi_k(x) = e^{ik\lVert x \rVert}/(4\pi\lVert x \rVert)$이다([[single-layer-potential|단일층 퍼텐셜]]). $y \in \partial D$, $x \ne y$일 때
$$
\begin{aligned}
&\partial_{\nu(y)}\Phi_k(x - y) \\
&\ = -\langle \nu(y), \operatorname{grad}\Phi_k(x - y) \rangle \\
&\ = \frac{e^{iks}(1 - iks)}{4\pi s^3}\langle x - y, \nu(y) \rangle, \\
&\qquad s = \lVert x - y \rVert
\end{aligned}
$$
로 쓴다. 이것은 $y$의 함수 $\Phi_k(x - y)$의 $\nu(y)$ 방향의 미분계수이다.

$\varphi \in C(\partial D)$를 밀도로 하는 **이중층 퍼텐셜**(double layer potential)은 $x \in \mathbb{R}^3 - \partial D$에서
$$
\begin{aligned}
&\operatorname{DL}_k\varphi(x) \\
&\ = \int_{\partial D}\partial_{\nu(y)}\Phi_k(x - y)\varphi(y)\,d\sigma(y)
\end{aligned}
$$
이다. $x \in \partial D$이면 오른쪽의 핵은 아래 (1)에 의해 약한 특이 핵이고, 그 적분을 $\operatorname{Dl}_k\varphi(x)$로 쓴다. $\operatorname{DL}_k\varphi$는 곡면 밖에서만, $\operatorname{Dl}_k\varphi$는 곡면 위에서만 정한다.

다음이 성립한다.

1. (곡면 밖과 곡면 위) $\operatorname{DL}_k\varphi$는 $\mathbb{R}^3 - \partial D$에서 매끄럽고 $\operatorname{lap}u + k^2u = 0$을 만족한다. $k > 0$이면 [[radiation-condition|방사하는 해]]이고 $\xi \in \mathbb{S}^2$에 대하여 고르게
   $$
   \begin{aligned}
   &\operatorname{DL}_k\varphi(r\xi) \\
   &\ = \frac{e^{ikr}}{r}\bigl(A(\xi) + O(1/r)\bigr), \\
   &A(\xi) = \frac{1}{4\pi}\int_{\partial D} \\
   &\qquad \partial_{\nu(y)}e^{-ik\langle \xi, y \rangle}\,\varphi(y)\,d\sigma(y)
   \end{aligned}
   $$
   이다($r \to \infty$). $k = 0$이면 $\operatorname{DL}_0\varphi(x) = O(1/\lVert x \rVert^2)$이다. $x, y \in \partial D$, $x \ne y$이면
   $$
   |\partial_{\nu(y)}\Phi_k(x - y)| \le \frac{1 + kd}{8\pi R_0\lVert x - y \rVert}
   $$
   이고, $\operatorname{Dl}_k : C(\partial D) \to C(\partial D)$는 [[compact-operator|콤팩트 작용소]]이다.
2. (**가우스의 적분**) $x \in D$이면 $\operatorname{DL}_01(x) = -1$, $x \in \partial D$이면 $\operatorname{Dl}_01(x) = -\frac{1}{2}$, $x \in E$이면 $\operatorname{DL}_01(x) = 0$이다.
3. (**점프 관계**) $h \to 0+$일 때 $z \in \partial D$에 대하여 고르게
   $$
   \begin{aligned}
   &\operatorname{DL}_k\varphi(z + h\nu(z)) \\
   &\quad \to \operatorname{Dl}_k\varphi(z) + \tfrac{1}{2}\varphi(z), \\
   &\operatorname{DL}_k\varphi(z - h\nu(z)) \\
   &\quad \to \operatorname{Dl}_k\varphi(z) - \tfrac{1}{2}\varphi(z)
   \end{aligned}
   $$
   이다. $\partial D$에서의 값을 첫째 극한으로 정하면 $\operatorname{DL}_k\varphi$는 $\overline{E}$에서 연속이고, 둘째 극한으로 정하면 $\overline{D}$에서 연속이다. 두 경계값을 차례로 $(\operatorname{DL}_k\varphi)_+$, $(\operatorname{DL}_k\varphi)_-$로 쓴다. 첨자 $+$는 $E$ 쪽이다. $(\operatorname{DL}_k\varphi)_+ - (\operatorname{DL}_k\varphi)_- = \varphi$이다. 또 $D$와 $k$만으로 정해지는 $C$가 있어 $\partial D$ 밖의 모든 점에서 $|\operatorname{DL}_k\varphi| \le C\lVert \varphi \rVert_\infty$이다.
4. (단위구면, $k = 0$) $D = B(0, 1)$이고 $Y \in \mathscr{Y}_n$이 $n$차 [[orthogonality-of-spherical-harmonics|구면조화함수]]이며 $\xi \in \mathbb{S}^2$라 하자.
   $$
   \begin{aligned}
   &\operatorname{SL}_0Y(r\xi) = \tfrac{1}{2n + 1}Y(\xi) \\
   &\quad \cdot
   \begin{cases}
   r^n & (r \le 1), \\
   r^{-n-1} & (r \ge 1),
   \end{cases} \\
   &\operatorname{DL}_0Y(r\xi) = \tfrac{1}{2n + 1}Y(\xi) \\
   &\quad \cdot
   \begin{cases}
   -(n + 1)r^n & (r < 1), \\
   nr^{-n-1} & (r > 1),
   \end{cases} \\
   &\operatorname{Dl}_0Y = -\tfrac{1}{2(2n + 1)}Y
   \end{aligned}
   $$
   이다. $n = 0$, $r = 0$에서 $r^n = 1$이고, $n \ge 1$, $r = 0$에서 값은 $0$이다.
:::

:::english
Let $D \subseteq \mathbb{R}^3$ be bounded and open with smooth boundary, $\nu$ the outward unit normal, $E = \mathbb{R}^3 - \overline{D}$; $C(\partial D)$, $C_D$, $R_0$, $d$ are as in the entry on weakly singular integrals and $\Phi_k(x) = e^{ik\lVert x \rVert}/(4\pi\lVert x \rVert)$, $k \ge 0$. For $y \in \partial D$, $x \ne y$, $s = \lVert x - y \rVert$ put
$$
\begin{aligned}
&\partial_{\nu(y)}\Phi_k(x - y) \\
&\ = \frac{e^{iks}(1 - iks)}{4\pi s^3}\langle x - y, \nu(y) \rangle,
\end{aligned}
$$
the derivative of $y \to \Phi_k(x - y)$ in the direction $\nu(y)$. The **double layer potential** with density $\varphi \in C(\partial D)$ is $\operatorname{DL}_k\varphi(x) = \int_{\partial D}\partial_{\nu(y)}\Phi_k(x - y)\varphi(y)\,d\sigma(y)$ for $x \notin \partial D$. For $x \in \partial D$ the kernel is weakly singular by (1) and the integral is written $\operatorname{Dl}_k\varphi(x)$.

1. (Off and on the surface) $\operatorname{DL}_k\varphi$ is smooth off $\partial D$ and solves $\operatorname{lap}u + k^2u = 0$. For $k > 0$ it is outgoing and, uniformly in $\xi \in \mathbb{S}^2$, $\operatorname{DL}_k\varphi(r\xi) = \frac{e^{ikr}}{r}(A(\xi) + O(1/r))$ with $A(\xi) = \frac{1}{4\pi}\int_{\partial D}\partial_{\nu(y)}e^{-ik\langle \xi, y \rangle}\varphi(y)\,d\sigma(y)$; for $k = 0$, $\operatorname{DL}_0\varphi(x) = O(\lVert x \rVert^{-2})$. For $x \ne y$ on $\partial D$, $|\partial_{\nu(y)}\Phi_k(x - y)| \le (1 + kd)/(8\pi R_0\lVert x - y \rVert)$, and $\operatorname{Dl}_k$ is a compact operator on $C(\partial D)$.
2. (**Gauss's integral**) $\operatorname{DL}_01 = -1$ in $D$, $\operatorname{Dl}_01 = -\frac{1}{2}$ on $\partial D$, $\operatorname{DL}_01 = 0$ in $E$.
3. (**Jump relations**) As $h \to 0+$, $\operatorname{DL}_k\varphi(z \pm h\nu(z)) \to \operatorname{Dl}_k\varphi(z) \pm \frac{1}{2}\varphi(z)$ uniformly in $z \in \partial D$. With these boundary values, $(\operatorname{DL}_k\varphi)_+$ from $E$ and $(\operatorname{DL}_k\varphi)_-$ from $D$, $\operatorname{DL}_k\varphi$ extends continuously to $\overline{E}$ and to $\overline{D}$, and $(\operatorname{DL}_k\varphi)_+ - (\operatorname{DL}_k\varphi)_- = \varphi$. Moreover $|\operatorname{DL}_k\varphi| \le C\lVert \varphi \rVert_\infty$ off $\partial D$ with $C$ depending only on $D$ and $k$.
4. (Unit sphere, $k = 0$) For $D = B(0, 1)$, $Y \in \mathscr{Y}_n$ and $\xi \in \mathbb{S}^2$: $\operatorname{SL}_0Y(r\xi) = \frac{1}{2n+1}r^nY(\xi)$ for $r \le 1$ and $\frac{1}{2n+1}r^{-n-1}Y(\xi)$ for $r \ge 1$; $\operatorname{DL}_0Y(r\xi) = -\frac{n+1}{2n+1}r^nY(\xi)$ for $r < 1$ and $\frac{n}{2n+1}r^{-n-1}Y(\xi)$ for $r > 1$; $\operatorname{Dl}_0Y = -\frac{1}{2(2n+1)}Y$. At $r = 0$, $r^n$ is $1$ for $n = 0$, and the values are $0$ for $n \ge 1$.
:::

## 직관

세기가 같고 부호가 반대인 두 점원을 아주 가까이 놓으면 쌍극자가 됩니다. 곡면의 점마다 법선 방향으로 쌍극자를 세운 것이 이중층 퍼텐셜입니다. 바깥쪽에 양의 층, 바로 안쪽에 음의 층을 바른 얇은 막으로 생각해도 됩니다.

$k = 0$이고 밀도가 $1$이면 적분에 기하의 뜻이 있습니다. $\partial_{\nu(y)}\Phi_0(x - y)\,d\sigma(y)$는 $x$에서 곡면 조각의 안쪽 면이 보일 때 그 입체각을 $-4\pi$로 나눈 것이고, 바깥쪽 면이 보이면 부호가 바뀝니다. 안에 있는 사람에게는 곡면이 온 방향을 덮으므로 $-1$, 밖에 있는 사람에게는 안쪽 면과 바깥쪽 면의 몫이 지워져 $0$입니다. 곡면 위에 선 사람에게는 접평면의 한쪽만 덮이므로 $-\frac{1}{2}$입니다.

이 세 값이 점프의 모든 것을 담습니다. 곡면의 점 $z$ 가까이에서 연속인 밀도는 거의 상수 $\varphi(z)$입니다. 그래서 $z$를 건널 때의 변화는 밀도가 상수 $\varphi(z)$일 때와 같고, 곡면 위의 값을 가운데 두고 양쪽으로 $\frac{1}{2}\varphi(z)$씩 벌어집니다. 나머지 $\varphi(y) - \varphi(z)$는 $z$ 가까이에서 작아서 점프에 보태는 것이 없습니다.

파수가 양수여도 점프는 같습니다. $\Phi_k - \Phi_0$은 뾰족한 부분이 없어 곡면을 건너며 이어지는 퍼텐셜을 만들기 때문입니다.

## 증명

:::idea
밀도가 $1$인 경우를 발산 정리로 계산합니다. 일반적인 밀도에서는 $\varphi(z)$를 빼서, 곡면으로 다가갈 때의 극한을 적분 안으로 옮길 수 있게 만듭니다.
:::

:::hint
$x \in \partial D$에서는 $y$의 함수 $\theta_\varepsilon(x, y)\Phi_0(x - y)$의 기울기 대신, $\theta_\varepsilon$을 곱한 기울기에 발산 정리를 쓰세요. 남는 것은 $\varepsilon \le \lVert x - y \rVert \le 2\varepsilon$인 $D$의 부분의 적분입니다.
:::

:::hint
접하는 두 공 때문에 작은 공 안에서 $D$는 반공과 $\varepsilon^4$의 상수배 이하의 부피만큼만 다릅니다.
:::

:::hint
$x = z \pm h\nu(z)$이면 $|\langle x - y, \nu(y) \rangle| \le \frac{\lVert z - y \rVert^2}{2R_0} + h$입니다.
:::

:::proof
$C$는 $D$와 $k$만으로 정해지는 상수이고 자리마다 다를 수 있다. "특이 적분의 (4)"처럼 적은 것은 매끄러운 곡면의 약한 특이 적분의 번호이다.

**(1).** 진술의 식은 단일층 퍼텐셜의 증명에 나온 $\operatorname{grad}\Phi_k(w) = \Phi_k(w)(ik - 1/\lVert w \rVert)w/\lVert w \rVert$에서 나온다. $\partial_{\nu(y)}\Phi_k(x - y)$는 $\Phi_k$의 편도함수에 $y$의 연속함수를 곱해 더한 것이고, $x$에 대한 모든 편도함수가 $(\mathbb{R}^3 - \partial D) \times \partial D$에서 연속이며, [[fundamental-solution-of-the-helmholtz-equation|기본해]]의 편도함수도 $0$ 밖에서 같은 방정식을 만족한다. 그래서 특이 적분의 (6)에 의해 $\operatorname{DL}_k\varphi$는 매끄럽고 방정식을 만족한다. 단일층 퍼텐셜의 (6)의 둘째 식에 $\nu_j(y)\varphi(y)$를 곱해 더하고 적분하면 $A$의 식이 나온다. 같은 (6)의 마지막 문장에 의해 $|(\partial_r - ik)\operatorname{DL}_k\varphi(r\xi)| \le C\lVert \varphi \rVert_\infty/r^2$이므로 제곱의 구면 적분이 $0$으로 가고, 방사하는 해이다. $k = 0$이면 핵의 크기가 $\frac{1}{4\pi s^2}$ 이하이다. $x, y \in \partial D$이면 특이 적분의 (3)의 (i)에서 $|\langle x - y, \nu(y) \rangle| \le s^2/(2R_0)$이고 $s \le d$이므로 핵의 어림이 나온다. 핵은 $x \ne y$에서 연속이므로 약한 특이 핵이고, $\operatorname{Dl}_k$는 콤팩트이다.

**(2).** $x \in E$이면 $y$의 함수 $\Phi_0(x - y)$는 $\overline{D}$를 품는 열린집합에서 조화이므로 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리]]에서 $\operatorname{DL}_01(x) = 0$이다. $x \in \overline{D}$이고 $\varepsilon > 0$이라 하자. $y$의 벡터장
$$
\begin{aligned}
&H_\varepsilon(y) \\
&\ = \theta(\lVert x - y \rVert/\varepsilon)\operatorname{grad}_y\Phi_0(x - y)
\end{aligned}
$$
는 $x$의 둘레에서 $0$이므로 매끄럽다. $\Phi_0(x - y)$는 $y \ne x$에서 조화이고 $\operatorname{grad}_y\Phi_0(x - y) = (x - y)/(4\pi s^3)$이므로
$$
\begin{aligned}
\operatorname{div}H_\varepsilon(y) &= -g_\varepsilon(s), \\
g_\varepsilon(s) &= \frac{\theta'(s/\varepsilon)}{4\pi\varepsilon s^2}
\end{aligned}
$$
이다. 발산 정리에 의해
$$
\begin{aligned}
&\int_{\partial D}\theta_\varepsilon(x, y)\,\partial_{\nu(y)}\Phi_0(x - y)\,d\sigma(y) \\
&\quad = -\int_Dg_\varepsilon(\lVert x - y \rVert)\,dy
\end{aligned}
$$
이다. 또 [[polar-coordinates-in-rn|극좌표 적분]]의 (3)에 의해
$$
\begin{aligned}
&\int_{\mathbb{R}^3}g_\varepsilon(\lVert x - y \rVert)\,dy \\
&\quad = \int_0^\infty\frac{\theta'(s/\varepsilon)}{\varepsilon}\,ds = 1
\end{aligned}
$$
이다. $x \in D$이고 $2\varepsilon < \operatorname{dist}(x, \partial D)$이면 왼쪽은 $\operatorname{DL}_01(x)$이고 $g_\varepsilon(\lVert x - y \rVert)$는 $D$ 밖에서 $0$이므로 값은 $-1$이다.

$x \in \partial D$라 하자. $\langle y - x, \nu(x) \rangle < 0$인 $y$의 집합을 $H^-$라 하면, 평면에 대한 반사가 부피와 $x$까지의 거리를 보존하므로([[change-of-variables-on-open-sets|열린집합의 변수변환]]) $H^-$에서의 $g_\varepsilon$의 적분은 $\frac{1}{2}$이다. $s = \lVert y - x \rVert$이고 $\langle y - x, \nu(x) \rangle < -s^2/(2R_0)$이면 $\lVert y - x + R_0\nu(x) \rVert < R_0$이므로 $y \in D$이다. 마찬가지로 $\langle y - x, \nu(x) \rangle > s^2/(2R_0)$이면 $y \in E$이다. 따라서 $s \le 2\varepsilon$인 점 가운데 $D$와 $H^-$의 한쪽에만 드는 것은 모두 $|\langle y - x, \nu(x) \rangle| \le 2\varepsilon^2/R_0$을 만족하고, $x$를 중심으로 하고 모서리의 길이가 $4\varepsilon$, $4\varepsilon$, $4\varepsilon^2/R_0$인 직육면체에 든다. 그 부피는 $64\varepsilon^4/R_0$이다. $g_\varepsilon(s)$는 $s \le \varepsilon$에서 $0$이고 어디서나 $C\varepsilon^{-3}$ 이하이므로 $D$와 $H^-$에서의 적분의 차는 $C\varepsilon$ 이하이다. $\varepsilon \to 0$으로 보내면 $\operatorname{Dl}_01(x) = -\frac{1}{2}$이다.

**(3), 법선을 따라.** $h_0 = \min(1, R_0/2)$라 하고, $0 \le h \le h_0$, $(y, h) \ne (z, 0)$에서
$$
\kappa_\pm(z, y, h) = \partial_{\nu(y)}\Phi_k(z \pm h\nu(z) - y)
$$
라 하자(복부호 같은 순서). $\rho = \lVert z - y \rVert$, $x = z \pm h\nu(z)$라 하자. $s \ge \frac{1}{2}(\rho + h)$이므로(특이 적분의 (4)의 (i)) $\kappa_\pm$는 연속이고
$$
\begin{aligned}
|\kappa_\pm| &\le \frac{1 + k(d + 1)}{4\pi}\cdot\frac{8}{(\rho + h)^3} \\
&\qquad \cdot \Bigl(\frac{\rho^2}{2R_0} + h\Bigr) \\
&\le C\Bigl(\frac{1}{\rho + h} + \frac{h}{(\rho + h)^3}\Bigr)
\end{aligned}
$$
이다. 특이 적분의 (4)의 (iii)에 의해 $h \to 0+$일 때 $z$에 대하여 고르게
$$
\begin{aligned}
&\operatorname{DL}_k\varphi(x) - \varphi(z)\operatorname{DL}_k1(x) \\
&\quad \to \operatorname{Dl}_k\varphi(z) - \varphi(z)\operatorname{Dl}_k1(z)
\end{aligned}
$$
이다. 핵의 차 $\partial_{\nu(y)}(\Phi_k - \Phi_0)(x - y)$의 크기는 단일층 퍼텐셜의 (4)에 의해 $k^2/(8\pi)$ 이하이고, 이것은 $C/(\rho + h)$ 이하이다. 특이 적분의 (4)의 (iii)의 마지막 문장에 의해 고르게
$$
\begin{aligned}
&\operatorname{DL}_k1(x) - \operatorname{DL}_01(x) \\
&\quad \to \operatorname{Dl}_k1(z) - \operatorname{Dl}_01(z)
\end{aligned}
$$
이다. $x = z + h\nu(z) \in E$이면 (2)에서 $\operatorname{DL}_01(x) = 0$이고, $x = z - h\nu(z) \in D$이면 $-1$이며, $\operatorname{Dl}_01(z) = -\frac{1}{2}$이다. 따라서 $\operatorname{DL}_k1(x)$는 $+$에서 $\operatorname{Dl}_k1(z) + \frac{1}{2}$로, $-$에서 $\operatorname{Dl}_k1(z) - \frac{1}{2}$로 간다. $\varphi(z)$를 곱해 더하면 (3)의 두 극한이다.

**(3), 연속인 연장과 크기.** $E$ 쪽을 보자. $g_+ = \operatorname{Dl}_k\varphi + \frac{1}{2}\varphi$는 $\partial D$에서 연속이다. $p \in \partial D$이고 $x \in E$가 $p$로 간다고 하자. $h = \operatorname{dist}(x, \partial D) \le \lVert x - p \rVert$이고 특이 적분의 (3)의 (iii)에 의해 $x = z + h\nu(z)$인 $z \in \partial D$가 있으며 $\lVert z - p \rVert \le 2\lVert x - p \rVert$이다.
$$
\begin{aligned}
&|\operatorname{DL}_k\varphi(x) - g_+(p)| \\
&\ \le |\operatorname{DL}_k\varphi(z + h\nu(z)) - g_+(z)| \\
&\qquad + |g_+(z) - g_+(p)|
\end{aligned}
$$
의 두 항은 고른 극한과 $g_+$의 연속성에 의해 $0$으로 간다. $D$ 쪽도 같다. 크기를 보자. $h = \operatorname{dist}(x, \partial D) \le h_0$이면 $\kappa_\pm$의 어림과 특이 적분의 (4)의 (ii)에서 $\int_{\partial D}|\kappa_\pm|\,d\sigma(y) \le C$이다($\delta = d$이면 $\theta_\delta = 0$이므로 $1/(\rho + h)$의 적분은 $16C_Dd$ 이하이다). $h > h_0$이면 핵의 크기가 $\frac{1}{4\pi}(h_0^{-2} + kh_0^{-1})$ 이하이다.

**(4).** $Y$의 단일층 퍼텐셜부터 구한다. $r < 1$이면 $y \in \mathbb{S}^2$에서 $s^2 = 1 - 2r\langle \xi, y \rangle + r^2$이므로 [[legendre-equation-and-generating-function|르장드르 다항식의 생성함수]]의 (2)에 의해 $1/s = \sum_lr^l\operatorname{Leg}_l(\langle \xi, y \rangle)$이고, $|\operatorname{Leg}_l| \le 1$이므로(같은 항목의 (3)) 급수는 $y$에 대하여 고르게 수렴한다. [[surface-integral-on-a-smooth-boundary|경계 위의 적분]]의 (4)와 [[addition-theorem-for-spherical-harmonics|구면조화함수의 덧셈 정리]]의 (3)에 의해
$$
\begin{aligned}
&\operatorname{SL}_0Y(r\xi) \\
&\ = \sum_{l=0}^\infty r^l\,\mathsf{m}_y\bigl(\operatorname{Leg}_l(\langle \xi, y \rangle)Y(y)\bigr) \\
&\ = \frac{r^nY(\xi)}{2n + 1}
\end{aligned}
$$
이다. $r > 1$이면 $1/s = \sum_lr^{-l-1}\operatorname{Leg}_l(\langle \xi, y \rangle)$이므로 둘째 식이 나오고, $r = 1$은 연속성으로 얻는다. $x, y \in \mathbb{S}^2$이면 $\langle x - y, y \rangle = -s^2/2$이므로 $\operatorname{Dl}_0$의 핵은 $-\frac{1}{8\pi s}$, 곧 $\operatorname{Sl}_0$의 핵의 $-\frac{1}{2}$배이다. 그래서 $\operatorname{Dl}_0Y = -\frac{1}{2(2n + 1)}Y$이다.

(3)에서 $\operatorname{DL}_0Y$의 경계값은 $E$ 쪽에서 $\frac{n}{2n + 1}Y$, $D$ 쪽에서 $-\frac{n + 1}{2n + 1}Y$이다. $r^nY(\xi)$는 구면조화함수의 정의에서 나온 조화 다항식이고, $r > 1$에서 $r^{-n-1}Y(\xi)$는 $\operatorname{SL}_0Y$의 $2n + 1$배이므로 단일층 퍼텐셜의 (1)에 의해 조화이다. 공 안에서는 $\operatorname{DL}_0Y$와 $-\frac{n + 1}{2n + 1}r^nY$가 $\overline{D}$에서 연속이고 $D$에서 조화이며 경계값이 같으므로 [[maximum-principle-in-r3|최대 원리]]의 (3)의 (ii)에 의해 같다. 공 밖에서는 $\operatorname{DL}_0Y$와 $\frac{n}{2n + 1}r^{-n-1}Y$의 차가 $r = 1$에서 $0$이고 $r \to \infty$일 때 $0$으로 간다. $1 \le r \le R$인 집합에 같은 항목의 (3)의 (i)을 쓰고 $R \to \infty$로 보내면 차는 $0$이다.
:::

## 예시와 반례

:::example[단위구면의 상수 밀도와 양의 파수]
$D = B(0, 1)$, $k > 0$이라 합시다. 구면 위의 두 점에서 핵은 $-\frac{(1 - iks)e^{iks}}{8\pi s}$이고, $s$만의 함수를 구면에서 적분하는 것은 $2\pi\int_0^2(\cdot)\,s\,ds$이므로
$$
\begin{aligned}
\operatorname{Dl}_k1 &= -\frac{1}{4}\int_0^2(1 - iks)e^{iks}\,ds \\
&= \frac{1}{2}e^{2ik} - e^{ik}\frac{\sin k}{k}
\end{aligned}
$$
입니다. $k \to 0$이면 $-\frac{1}{2}$로 가서 (2)와 맞습니다. 바깥쪽 경계값은 $\operatorname{Dl}_k1 + \frac{1}{2} = e^{ik}\bigl(\cos k - \frac{\sin k}{k}\bigr)$이고, 안쪽 경계값은 이보다 정확히 $1$ 작습니다. $\tan k = k$이면 바깥쪽 경계값이 $0$이고, 그런 $k$ 가운데 가장 작은 것은 약 $4.4934$입니다.
:::

:::example[일차 구면조화함수]
$D = B(0, 1)$, $k = 0$이고 $\varphi(y) = y_3$이면 $n = 1$이므로 공 안에서 $\operatorname{DL}_0\varphi(x) = -\frac{2}{3}x_3$, 밖에서 $\frac{1}{3}\frac{x_3}{\lVert x \rVert^3}$입니다. 구면에서 두 값의 차는 $\frac{1}{3}x_3 + \frac{2}{3}x_3 = x_3$이고, 평균은 $-\frac{1}{6}x_3 = \operatorname{Dl}_0\varphi$입니다. 반지름 방향의 도함수는 안쪽에서 $-\frac{2}{3}x_3$, 바깥쪽에서 $\frac{1}{3} \cdot (-2)x_3 = -\frac{2}{3}x_3$으로 같습니다. 값은 뛰고 법선도함수는 이어지는 것이 단일층과 반대입니다.
:::

:::counterexample[밀도가 영이 아닌 점에서 곡면 위의 값과 경계값]
$\operatorname{DL}_k\varphi$를 곡면 위에서 $\operatorname{Dl}_k\varphi$로 정해 $\mathbb{R}^3$ 전체의 함수로 만들면, $\varphi(z) \ne 0$인 모든 $z$에서 연속이 아닙니다. $z$에서의 값과 극한의 차가 $E$에서 다가가면 $\frac{1}{2}\varphi(z)$, $D$에서 다가가면 $-\frac{1}{2}\varphi(z)$입니다. 바깥 문제의 경계값을 맞출 때 $\operatorname{Dl}_k\varphi = g$를 풀면 틀리고, $\operatorname{Dl}_k\varphi + \frac{1}{2}\varphi = g$를 풀어야 합니다.
:::

## 확인 질문

:::check[$D$ 가 $1 < \lVert x \rVert < 2$ 인 점의 집합이면 가운데 빈 곳 $\lVert x \rVert < 1$ 에서 $\operatorname{DL}_01$ 은 얼마인가요?]
빈 곳은 $\overline{D}$의 바깥, 곧 $E$의 일부이므로 (2)에 의해 $0$입니다. 입체각으로도 확인됩니다. 바깥 구면은 온 방향을 안쪽 면으로 덮어 $-1$을 주고, 안쪽 구면의 $\nu$는 빈 곳을 향하므로 $+1$을 주어 합이 $0$입니다.
:::

:::check[(3)의 증명에서 $\varphi(z)$ 를 빼지 않고 극한을 적분 안으로 옮기면 어디가 틀리나요?]
$h/(\rho + h)^3$의 적분은 $h \to 0$일 때 $0$으로 가지 않습니다. 이 부분은 $z$에서 거리가 $h$쯤인 곳에 모여서, 아무리 작은 둘레를 잡아도 그 안에 일정한 양이 남습니다. 그 양이 바로 점프 $\pm\frac{1}{2}$입니다. $\varphi(y) - \varphi(z)$를 곱하면 모인 곳에서 작은 수가 곱해져 사라집니다.
:::
