---
title: 층 퍼텐셜의 법선도함수
title_en: Normal Derivatives of Layer Potentials
aliases: [단일층 퍼텐셜의 법선도함수의 점프, 층 퍼텐셜의 점프 관계, 이중층 퍼텐셜의 법선도함수, 수반 이중층 작용소, jump relations of layer potentials, normal derivative of the single layer potential, adjoint double layer operator]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "31B10", "45A05"]
level: grad
summary: "삼차원의 매끄러운 곡면에서 단일층 퍼텐셜의 법선도함수가 밀도만큼 뛴다는 것과, 이중층 퍼텐셜의 법선도함수는 밀도가 연속이기만 하면 극한이 없을 수 있어도 양쪽의 차는 0 으로 간다는 것을 증명한다. 구면에서는 모든 층 퍼텐셜을 구면 베셀 함수로 계산한다."
requires: [single-layer-potential, double-layer-potential, weakly-singular-integrals-on-a-smooth-surface, fundamental-solution-of-the-helmholtz-equation, helmholtz-representation-formula, spherical-hankel-functions, radiation-condition, plane-wave-expansion, orthogonality-of-spherical-harmonics, bounded-domain-with-smooth-boundary, compact-operator]
proof: full
sources:
  - ref: dalla-riva-luzzini-musolino-obstacle-scattering
    loc: "2절 정리 2.1, 정리 2.2 p.6"
    checked: original
    note: "출처의 기본해는 이 항목의 Φ_k 와 부호가 반대이고 출처의 + 는 영역의 안쪽을 가리킨다. 출처는 두 층 퍼텐셜의 법선도함수의 점프를 횔더 공간의 밀도로 적고 문헌을 가리키며 증명하지 않는다. 연속인 밀도에서는 이중층 퍼텐셜의 법선도함수가 따로따로 극한을 갖는다고 말할 수 없어서, 이 항목의 (2)는 양쪽의 차의 극한으로 적었다."
  - ref: dionne-partial-differential-equations
    loc: "Layer Potentials 절의 Single Layer Potential 소절, potential.tex:3079–3106"
    checked: original
    note: "k = 0 인 단일층 퍼텐셜의 법선도함수의 점프이다. 출처의 기본해는 부호가 반대이고, 출처의 법선 쪽 표시 − 는 안쪽, + 는 바깥쪽이다. 단일층의 법선도함수에 이중층 퍼텐셜을 더해 연속으로 만드는 생각은 출처와 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$D \subseteq \mathbb{R}^3$은 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]], $\nu$는 바깥쪽 단위법벡터, $E = \mathbb{R}^3 - \overline{D}$이고 $k \ge 0$, $\varphi \in C(\partial D)$이다. $\Phi_k$, $\operatorname{SL}_k$, $\operatorname{Sl}_k$는 [[single-layer-potential|단일층 퍼텐셜]], $\operatorname{DL}_k$, $\operatorname{Dl}_k$는 [[double-layer-potential|이중층 퍼텐셜]]의 것이다. $\mathbb{R}^3 - \partial D$에서 연속미분가능한 $w$와 $z \in \partial D$에 대하여, 극한이 있을 때
$$
\begin{aligned}
&\partial_\nu^\pm w(z) \\
&\ = \lim_{h \to 0+}\langle \nu(z), \operatorname{grad}w(z \pm h\nu(z)) \rangle
\end{aligned}
$$
로 쓴다. $+$는 $E$ 쪽, $-$는 $D$ 쪽이고, 두 경우에 모두 $\nu$는 $D$에서 나가는 방향이다. $z \in \partial D$에서
$$
\begin{aligned}
&\operatorname{Dl}^\ast_k\varphi(z) = \int_{\partial D} \\
&\quad \langle \nu(z), \operatorname{grad}\Phi_k(z - y) \rangle\varphi(y)\,d\sigma(y)
\end{aligned}
$$
로 둔다. 이 핵은 $\operatorname{Dl}_k$의 핵에서 두 변수를 바꾼 것이고, [[weakly-singular-integrals-on-a-smooth-surface|약한 특이 핵]]이다. 따라서 $\operatorname{Dl}^\ast_k$는 $C(\partial D)$의 [[compact-operator|콤팩트 작용소]]이다.

다음이 성립한다.

1. (**단일층의 법선도함수**) $\partial_\nu^\pm\operatorname{SL}_k\varphi$가 $\partial D$의 모든 점에서 있고
   $$
   \partial_\nu^\pm\operatorname{SL}_k\varphi = \operatorname{Dl}^\ast_k\varphi \mp \tfrac{1}{2}\varphi
   $$
   이며(복부호 같은 순서), 극한은 $z$에 대하여 고르다. 따라서 $\partial_\nu^+\operatorname{SL}_k\varphi - \partial_\nu^-\operatorname{SL}_k\varphi = -\varphi$이다.
2. (**이중층의 법선도함수**) $u = \operatorname{DL}_k\varphi$이면 $h \to 0+$일 때 $z \in \partial D$에 대하여 고르게
   $$
   \begin{aligned}
   &\langle \nu(z), \operatorname{grad}u(z + h\nu(z)) \rangle \\
   &\ - \langle \nu(z), \operatorname{grad}u(z - h\nu(z)) \rangle \\
   &\quad \to 0
   \end{aligned}
   $$
   이다. 두 항이 저마다 극한을 갖는다고는 말하지 않는다.
3. (기울기의 크기) 모든 $\varepsilon > 0$에 대하여 $\delta > 0$이 있어 $0 < \operatorname{dist}(x, \partial D) < \delta$이면
   $$
   \operatorname{dist}(x, \partial D)\,\lVert \operatorname{grad}\operatorname{DL}_k\varphi(x) \rVert < \varepsilon
   $$
   이다.
4. (**구면**) $D = B(0, a)$, $k > 0$이고 $Y \in \mathscr{Y}_n$이 $n$차 [[orthogonality-of-spherical-harmonics|구면조화함수]]라 하자. $\partial D$의 함수로는 $a\xi$에서의 값이 $Y(\xi)$인 것으로 읽는다. $b_n$은 [[plane-wave-expansion|평면파의 르장드르 전개]], $\mathsf{h}_n$은 [[spherical-hankel-functions|구면 한켈 함수]]의 것이다. $\xi \in \mathbb{S}^2$에서
   $$
   \begin{aligned}
   &\operatorname{SL}_kY(r\xi) = ika^2\,Y(\xi) \\
   &\cdot
   \begin{cases}
   \mathsf{h}_n(ka)\,b_n(kr) & (0 < r \le a), \\
   b_n(ka)\,\mathsf{h}_n(kr) & (r \ge a),
   \end{cases} \\
   &\operatorname{DL}_kY(r\xi) = ik^2a^2\,Y(\xi) \\
   &\cdot
   \begin{cases}
   \mathsf{h}_n'(ka)\,b_n(kr) & (0 < r < a), \\
   b_n'(ka)\,\mathsf{h}_n(kr) & (r > a)
   \end{cases}
   \end{aligned}
   $$
   이고
   $$
   \begin{aligned}
   &\operatorname{Sl}_kY = ika^2\,b_n(ka)\mathsf{h}_n(ka)\,Y, \\
   &\operatorname{Dl}_kY = \operatorname{Dl}^\ast_kY \\
   &\quad = \tfrac{1}{2}ik^2a^2\,(b_n\mathsf{h}_n)'(ka)\,Y, \\
   &\tfrac{1}{2}Y + \operatorname{Dl}_kY \\
   &\quad = ik^2a^2\,b_n'(ka)\mathsf{h}_n(ka)\,Y
   \end{aligned}
   $$
   이다.
:::

:::english
Let $D \subseteq \mathbb{R}^3$ be bounded and open with smooth boundary, $\nu$ the outward unit normal, $E = \mathbb{R}^3 - \overline{D}$, $k \ge 0$, $\varphi \in C(\partial D)$; $\Phi_k$, $\operatorname{SL}_k$, $\operatorname{Sl}_k$, $\operatorname{DL}_k$, $\operatorname{Dl}_k$ are as in the entries on the single and double layer potentials. Where the limit exists, $\partial_\nu^\pm w(z) = \lim_{h \to 0+}\langle \nu(z), \operatorname{grad}w(z \pm h\nu(z)) \rangle$; $+$ is the side of $E$ and $\nu$ always points out of $D$. Let $\operatorname{Dl}^\ast_k\varphi(z) = \int_{\partial D}\langle \nu(z), \operatorname{grad}\Phi_k(z - y) \rangle\varphi(y)\,d\sigma(y)$; its kernel is that of $\operatorname{Dl}_k$ with the variables interchanged, so it is weakly singular and $\operatorname{Dl}^\ast_k$ is compact on $C(\partial D)$.

1. (**Single layer**) $\partial_\nu^\pm\operatorname{SL}_k\varphi = \operatorname{Dl}^\ast_k\varphi \mp \frac{1}{2}\varphi$, the limits being uniform in $z$.
2. (**Double layer**) For $u = \operatorname{DL}_k\varphi$, $\langle \nu(z), \operatorname{grad}u(z + h\nu(z)) \rangle - \langle \nu(z), \operatorname{grad}u(z - h\nu(z)) \rangle \to 0$ uniformly in $z$ as $h \to 0+$. Existence of the separate limits is not claimed.
3. (Size of the gradient) $\operatorname{dist}(x, \partial D)\,\lVert \operatorname{grad}\operatorname{DL}_k\varphi(x) \rVert \to 0$ uniformly as $\operatorname{dist}(x, \partial D) \to 0$.
4. (**Sphere**) Let $D = B(0, a)$, $k > 0$, $Y \in \mathscr{Y}_n$, regarded on $\partial D$ as the function with value $Y(\xi)$ at $a\xi$. Then, for $\xi \in \mathbb{S}^2$, $\operatorname{SL}_kY(r\xi) = ika^2\mathsf{h}_n(ka)b_n(kr)Y(\xi)$ for $0 < r \le a$ and $ika^2b_n(ka)\mathsf{h}_n(kr)Y(\xi)$ for $r \ge a$; $\operatorname{DL}_kY(r\xi) = ik^2a^2\mathsf{h}_n'(ka)b_n(kr)Y(\xi)$ for $0 < r < a$ and $ik^2a^2b_n'(ka)\mathsf{h}_n(kr)Y(\xi)$ for $r > a$. Moreover $\operatorname{Sl}_kY = ika^2b_n(ka)\mathsf{h}_n(ka)Y$, $\operatorname{Dl}_kY = \operatorname{Dl}^\ast_kY = \frac{1}{2}ik^2a^2(b_n\mathsf{h}_n)'(ka)Y$ and $\frac{1}{2}Y + \operatorname{Dl}_kY = ik^2a^2b_n'(ka)\mathsf{h}_n(ka)Y$.
:::

## 직관

곡면의 얇은 막이 점 $z$의 둘레에서 세기 $\varphi(z)$로 공기를 밀어 낸다고 합시다. 막의 작은 조각에서 나오는 흐름은 양쪽으로 반씩 나뉩니다. 바깥쪽에서 $-\operatorname{grad}u$는 $\nu$ 방향으로 $\frac{1}{2}\varphi(z)$만큼, 안쪽에서는 $-\nu$ 방향으로 $\frac{1}{2}\varphi(z)$만큼입니다. 막의 나머지 부분이 만드는 기울기는 $z$를 건너며 이어지고, 그 법선 성분이 $\operatorname{Dl}^\ast_k\varphi(z)$입니다. 부호까지 맞추면 (1)의 $\mp\frac{1}{2}$입니다.

이중층에서는 역할이 바뀝니다. 값이 $\varphi$만큼 뛰고 법선도함수는 이어집니다. 그런데 이어진다는 말에는 조심할 것이 있습니다. 쌍극자를 한 번 더 미분한 핵은 $1/s^3$만큼 커서, 밀도가 연속이기만 하면 곡면으로 다가갈 때 법선도함수가 수렴하지 않을 수 있습니다. 그래도 같은 거리 $h$만큼 떨어진 양쪽의 값은 거의 같은 만큼 커지고, 차는 $0$으로 갑니다. 곡면 둘레가 거의 평면이고, 평면에서는 양쪽이 정확히 대칭이기 때문입니다.

(3)은 그 커지는 정도가 $1/h$보다 느리다는 말입니다. 밀도가 상수이면 $k = 0$에서 기울기가 $0$이므로, $1/h$만큼 커지게 하는 몫은 밀도가 상수에서 벗어난 만큼뿐입니다.

## 증명

:::idea
단일층에서는 $\nu(z)$를 $\nu(y)$로 바꾸면 이중층의 핵이 되고, 바꿀 때 생기는 차는 한 번 덜 커집니다. 이중층에서는 양쪽의 핵을 직접 빼서 분모의 거듭제곱이 얼마나 줄어드는지 봅니다. 구면에서는 안쪽의 해와 바깥쪽의 해를 저마다 표현 공식에 넣어 두 퍼텐셜의 연립방정식을 얻습니다.
:::

:::hint
$\langle \nu(y), \operatorname{grad}\Phi_k(x - y) \rangle = -\partial_{\nu(y)}\Phi_k(x - y)$이고 $\lVert \nu(z) - \nu(y) \rVert \le L\lVert z - y \rVert$입니다.
:::

:::hint
$k = 0$이면 밀도 $1$의 이중층 퍼텐셜은 곡면의 양쪽에서 상수입니다. 그러므로 기울기를 계산할 때는 $\varphi(y)$를 $\varphi(y) - \varphi(z)$로 바꾸어도 됩니다.
:::

:::hint
(4)에서 $b_n(kr)Y$는 공의 둘레까지 매끄러운 해이고 $\mathsf{h}_n(kr)Y$는 방사하는 해입니다. [[helmholtz-representation-formula|표현 공식]]은 같은 점 $x$에서 두 개의 식을 줍니다.
:::

:::proof
$C$는 $D$와 $k$만으로 정해지는 상수이고 자리마다 다를 수 있다. "특이 적분의 (4)"처럼 적은 것은 매끄러운 곡면의 약한 특이 적분의 번호이다. $z \in \partial D$, $0 < h \le h_0 = \min(1, R_0/2)$에서 $x_\pm = z \pm h\nu(z)$, $w_\pm = x_\pm - y$, $s_\pm = \lVert w_\pm \rVert$, $\rho = \lVert z - y \rVert$로 쓴다. 특이 적분의 (4)의 (i)에 의해 $\frac{1}{2}(\rho + h) \le s_\pm \le \rho + h$이다.

**$\operatorname{Dl}^\ast_k$의 핵.** $\operatorname{Dl}_k$의 핵은 $K(x, y) = -\langle \nu(y), \operatorname{grad}\Phi_k(x - y) \rangle$이고 $\operatorname{grad}\Phi_k$는 홀함수이므로 $K(y, x) = \langle \nu(x), \operatorname{grad}\Phi_k(x - y) \rangle$이다. 특이 적분의 (2)에 의해 약한 특이 핵이고 작용소는 콤팩트이다.

**(1).** 적분 안에서 미분하면(특이 적분의 (6))
$$
\begin{aligned}
&\langle \nu(z), \operatorname{grad}\operatorname{SL}_k\varphi(x_\pm) \rangle \\
&\ = \int_{\partial D}q_\pm(z, y, h)\varphi(y)\,d\sigma(y) \\
&\qquad - \operatorname{DL}_k\varphi(x_\pm), \\
&q_\pm(z, y, h) \\
&\ = \langle \nu(z) - \nu(y), \operatorname{grad}\Phi_k(w_\pm) \rangle
\end{aligned}
$$
이다. 특이 적분의 (3)의 (ii)와 $\lVert \operatorname{grad}\Phi_k(w) \rVert \le \frac{1}{4\pi}(k/\lVert w \rVert + 1/\lVert w \rVert^2)$에서
$$
|q_\pm| \le \frac{C\rho}{(\rho + h)^2} \le \frac{C}{\rho + h}
$$
이고, $q_\pm$는 $(y, h) \ne (z, 0)$에서 연속이다. 특이 적분의 (4)의 (iii)의 마지막 문장과 이중층 퍼텐셜의 (3)에 의해 오른쪽은 $z$에 대하여 고르게
$$
\begin{aligned}
&\int_{\partial D}q(z, y)\varphi(y)\,d\sigma(y) \\
&\qquad - \operatorname{Dl}_k\varphi(z) \mp \tfrac{1}{2}\varphi(z), \\
&q(z, y) \\
&\ = \langle \nu(z) - \nu(y), \operatorname{grad}\Phi_k(z - y) \rangle
\end{aligned}
$$
로 간다. $q$는 $\operatorname{Dl}^\ast_k$의 핵과 $\operatorname{Dl}_k$의 핵의 합이므로 첫 적분은 $\operatorname{Dl}^\ast_k\varphi(z) + \operatorname{Dl}_k\varphi(z)$이고, (1)을 얻는다.

**핵의 나누기.** (2)와 (3)에서 $\operatorname{DL}_k\varphi = \operatorname{DL}_0\varphi + v$로 나눈다. $v$는 $\partial_{\nu(y)}(\Phi_k - \Phi_0)(x - y)$를 핵으로 하는 적분이다. 단일층 퍼텐셜의 (4)에서 $k' = 0$으로 두면, 이 핵의 $x$에 대한 일계 편도함수는 크기가 $C(1 + 1/s) \le C/(\rho + h)$ 이하이고 $(y, h) \ne (z, 0)$에서 연속이다.

**(2).** $v$의 몫을 보자. $\langle \nu(z), \operatorname{grad}v(x_+) \rangle$와 $\langle \nu(z), \operatorname{grad}v(x_-) \rangle$는 특이 적분의 (4)의 (iii)의 마지막 문장에 의해 고르게 수렴하고, 극한은 둘 다 $h = 0$인 핵의 적분이다. 따라서 차는 고르게 $0$으로 간다.

$k = 0$인 몫을 보자. $\partial_{\nu(y)}\Phi_0(w) = \langle w, \nu(y) \rangle/(4\pi\lVert w \rVert^3)$을 $w$에 대하여 $\nu(z)$ 방향으로 미분하면 $w = w_\pm$에서
$$
\begin{aligned}
M_\pm &= \frac{1}{4\pi}\Bigl(\frac{\tau}{s_\pm^3} - \frac{3P_\pm}{s_\pm^5}\Bigr), \\
\tau &= \langle \nu(z), \nu(y) \rangle, \\
P_\pm &= \langle w_\pm, \nu(z) \rangle\langle w_\pm, \nu(y) \rangle
\end{aligned}
$$
이다. $c = \langle z - y, \nu(z) \rangle$, $c' = \langle z - y, \nu(y) \rangle$라 하면 특이 적분의 (3)의 (i)에 의해 $|c|, |c'| \le \rho^2/(2R_0)$이고
$$
\begin{aligned}
s_\pm^2 &= \rho^2 + h^2 \pm 2hc, \\
P_\pm &= (c \pm h)(c' \pm h\tau)
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
|s_+^2 - s_-^2| &= 4h|c| \le \frac{2h\rho^2}{R_0}, \\
|P_+ - P_-| &= 2h|c\tau + c'| \le \frac{2h\rho^2}{R_0}, \\
|P_\pm| &\le (\rho + h)^2
\end{aligned}
$$
이다. $s_\pm^2 \ge \frac{1}{4}(\rho + h)^2$이므로 $t^{-3/2}$와 $t^{-5/2}$에 평균값 정리를 쓰면
$$
\begin{aligned}
|s_+^{-3} - s_-^{-3}| &\le \frac{Ch\rho^2}{(\rho + h)^5}, \\
|s_+^{-5} - s_-^{-5}| &\le \frac{Ch\rho^2}{(\rho + h)^7}
\end{aligned}
$$
이고, 모으면
$$
|M_+ - M_-| \le \frac{Ch\rho^2}{(\rho + h)^5} \le \frac{Ch}{(\rho + h)^3}
$$
이다. 이중층 퍼텐셜의 (2)에 의해 $\operatorname{DL}_01$은 $D$와 $E$에서 상수이므로 $\int_{\partial D}M_\pm\,d\sigma(y) = 0$이다. 그래서 $u_0 = \operatorname{DL}_0\varphi$에서
$$
\begin{aligned}
&\langle \nu(z), \operatorname{grad}u_0(x_+) - \operatorname{grad}u_0(x_-) \rangle \\
&\ = \int_{\partial D}(M_+ - M_-) \\
&\qquad\quad \cdot (\varphi(y) - \varphi(z))\,d\sigma(y)
\end{aligned}
$$
이다. $M_+ - M_-$는 $h = 0$, $y \ne z$에서 $0$으로 연속이고 위의 어림을 만족하므로 특이 적분의 (4)의 (iii)에 의해 오른쪽은 $z$에 대하여 고르게 $0$으로 간다.

**(3).** $x \notin \partial D$이고 $h = \operatorname{dist}(x, \partial D) \le h_0$이면 특이 적분의 (3)의 (iii)에 의해 $x = x_+$이거나 $x = x_-$인 $z$가 있다. 핵의 나누기에서 본 어림과 특이 적분의 (4)의 (ii)에 의해 $h\lVert \operatorname{grad}v(x) \rVert \le Ch\lVert \varphi \rVert_\infty$이다. 또 $\int_{\partial D}\partial_{x_j}\partial_{\nu(y)}\Phi_0(x - y)\,d\sigma(y) = 0$이므로
$$
\begin{aligned}
&h\,\partial_ju_0(x) \\
&\ = \int_{\partial D}h\,\partial_{x_j}\partial_{\nu(y)}\Phi_0(x - y) \\
&\qquad\quad \cdot (\varphi(y) - \varphi(z))\,d\sigma(y)
\end{aligned}
$$
이다. 이 핵은 크기가 $Ch/(\rho + h)^3$ 이하이고 $h = 0$, $y \ne z$에서 $0$이므로, 특이 적분의 (4)의 (iii)에 의해 $z$에 대하여 고르게 $0$으로 간다.

**(4).** $U(r\xi) = b_n(kr)Y(\xi)$와 $V(r\xi) = \mathsf{h}_n(kr)Y(\xi)$라 하자. 평면파의 르장드르 전개의 (4)에 의해 $U$는 $i^{-n}\mathsf{m}_w(e^{ik\langle x, w \rangle}Y(w))$이므로 $\mathbb{R}^3$에서 매끄러운 헬름홀츠 방정식의 해로 늘어난다. $V$는 [[radiation-condition|방사 조건]]의 (2)에 의해 $0$ 밖에서 방사하는 해이다. 표현 공식의 (1)을 $U$에, (2)를 $V$에 쓰고, $r = a$에서 $U = b_n(ka)Y$, $\partial_\nu U = kb_n'(ka)Y$, $V = \mathsf{h}_n(ka)Y$, $\partial_\nu V = k\mathsf{h}_n'(ka)Y$를 넣는다. $b$, $\mathsf{h}$, $b'$, $\mathsf{h}'$을 $ka$에서의 값이라 하고 $S = \operatorname{SL}_kY$, $T = \operatorname{DL}_kY$로 줄여 쓰면
$$
\begin{aligned}
kb'S - bT &=
\begin{cases}
U & (D\text{에서}), \\
0 & (E\text{에서}),
\end{cases} \\
\mathsf{h}T - k\mathsf{h}'S &=
\begin{cases}
0 & (D\text{에서}), \\
V & (E\text{에서})
\end{cases}
\end{aligned}
$$
이다. 구면 한켈 함수의 (2)에서 $b'\mathsf{h} - b\mathsf{h}' = -i/(k^2a^2)$이다. 첫 식의 $\mathsf{h}$배와 둘째 식의 $b$배를 더하면 $T$가 지워져 $D$에서 $-\frac{i}{ka^2}S = \mathsf{h}U$, $E$에서 $-\frac{i}{ka^2}S = bV$이다. 첫 식의 $\mathsf{h}'$배와 둘째 식의 $b'$배를 더하면 $S$가 지워져 $D$에서 $-\frac{i}{k^2a^2}T = \mathsf{h}'U$, $E$에서 $-\frac{i}{k^2a^2}T = b'V$이다. 이것이 앞의 두 식이고, $r = a$에서의 $\operatorname{SL}_k$의 값은 연속성으로 얻는다.

$\operatorname{DL}_kY$의 두 경계값의 평균이 $\operatorname{Dl}_kY$이고 $E$ 쪽 경계값이 $\frac{1}{2}Y + \operatorname{Dl}_kY$이므로(이중층 퍼텐셜의 (3)) 나머지 식이 나온다. 구면에서 $\operatorname{Dl}_k$의 핵은 $\langle x - y, \nu(y) \rangle = -\lVert x - y \rVert^2/(2a)$에 의해 $\lVert x - y \rVert$만의 함수이므로 두 변수를 바꾸어도 같고, $\operatorname{Dl}^\ast_k = \operatorname{Dl}_k$이다.
:::

## 예시와 반례

:::example[단위구면의 상수 밀도로 부호를 확인하기]
$D = B(0, 1)$, $\varphi = 1$, $k > 0$이면 단일층 퍼텐셜은 안쪽에서 $e^{ik}\frac{\sin kr}{kr}$, 바깥쪽에서 $\frac{\sin k}{k}\frac{e^{ikr}}{r}$입니다. $r = 1$에서 $r$로 미분하면
$$
\begin{aligned}
\partial_\nu^-\operatorname{SL}_k1 &= e^{ik}\Bigl(\cos k - \frac{\sin k}{k}\Bigr), \\
\partial_\nu^+\operatorname{SL}_k1 &= e^{ik}\Bigl(i\sin k - \frac{\sin k}{k}\Bigr)
\end{aligned}
$$
입니다. 차 $\partial_\nu^+ - \partial_\nu^-$는 $e^{ik}(i\sin k - \cos k) = -1$이므로 (1)과 맞습니다. $n = 0$인 (4)에서도 $ika^2\mathsf{h}_0(ka)b_0(kr)$은 $a = 1$일 때 $ik \cdot \frac{-ie^{ik}}{k} \cdot \frac{\sin kr}{kr}$로 같은 식입니다.
:::

:::example[단위구면의 이중층의 법선도함수]
$D = B(0, 1)$, $k > 0$이고 밀도가 $Y \in \mathscr{Y}_n$이면 (4)에서 $\operatorname{DL}_kY$의 법선도함수는 양쪽에서 모두 $ik^3b_n'(k)\mathsf{h}_n'(k)Y$입니다. 이 밀도에서는 저마다 극한이 있고 둘이 같습니다. 반면에 값은 안쪽에서 $ik^2b_n(k)\mathsf{h}_n'(k)Y$, 바깥쪽에서 $ik^2b_n'(k)\mathsf{h}_n(k)Y$이고, 그 차는 $ik^2 \cdot \bigl(-\frac{i}{k^2}\bigr)Y = Y$입니다.
:::

:::counterexample[곡면의 점에서 기울기를 적분 안으로 옮기기]
$\nu(z)$ 방향의 미분을 적분 안으로 옮겨 $z$를 그대로 넣으면 $\operatorname{Dl}^\ast_k\varphi(z)$만 나오고 $\mp\frac{1}{2}\varphi(z)$를 잃습니다. 단위구면에서 $k = 0$, $\varphi = 1$이면 $\operatorname{Dl}^\ast_01 = -\frac{1}{2}$인데, 안쪽의 법선도함수는 $0$이고 바깥쪽은 $-1$입니다. 잃은 항을 더해야 두 값이 모두 맞습니다.
:::

## 확인 질문

:::check[법벡터를 $E$ 의 바깥쪽, 곧 $D$ 를 향하게 잡는 책에서는 (1)의 부호가 어떻게 되나요?]
$E$의 바깥쪽 법벡터는 $-\nu$입니다. $\nu' = -\nu$로 쓰면 $\operatorname{Dl}^\ast_k$의 핵의 부호도 바뀌어 $E$ 쪽의 도함수는 $\partial_{\nu'}\operatorname{SL}_k\varphi = \operatorname{Dl}^{\ast\prime}_k\varphi + \frac{1}{2}\varphi$입니다. 여기서 $\operatorname{Dl}^{\ast\prime}_k$는 $\nu'$으로 만든 작용소입니다. 식을 옮겨 쓸 때는 법벡터의 방향과 기본해의 부호를 함께 확인해야 합니다.
:::

:::check[(2)에서 $z$ 에 대하여 고르다는 것과 양쪽의 거리가 같다는 것 가운데, 한쪽만 먼저 곡면으로 보내면 무엇이 문제인가요?]
한쪽의 항만의 극한이 있어야 하는데 그것은 보장되지 않습니다. 증명은 $|M_+ - M_-|$가 작다는 것만 쓰고, 이때 $s_+$와 $s_-$가 거의 같다는 것을 씁니다. 거리가 다르면 $s_+^{-3} - s_-^{-3}$이 $h^{-3}$만큼 클 수 있어 이 논증이 무너집니다.
:::
