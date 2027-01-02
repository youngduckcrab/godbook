---
title: 공 안의 반지름 파동
title_en: Radial Waves in a Ball
aliases: [둥근 방의 파동, 공 안의 구면파, 중심으로 모이는 파동, radial waves in a ball, spherical cavity]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35L20", "35B10"]
level: grad
summary: 벽에서 값이 0 인 3차원의 공 안에서 중심까지의 거리에만 따르는 파동은 양 끝을 붙잡은 줄의 해를 거리로 나눈 것이다. 그래서 이런 파동은 모두 같은 주기로 되풀이된다. 벽의 조건을 노이만으로 바꾸거나 거리에만 따른다는 가정을 빼면 이 주기가 없어진다.
requires: [wave-equation-in-several-dimensions, radial-waves, vibrating-string, energy-method-for-the-wave-equation, bounded-domain-with-smooth-boundary, divergence-theorem-on-smooth-domains, periodicity-of-trigonometric-functions, trigonometric-addition-formulas, intermediate-value-theorem, derivative-and-monotonicity, open-ball]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in Rⁿ 장, Separation of Variables 절, Polar, Cylindrical and Spherical Coordinates 소절의 구면좌표, wave_equ_Rn.tex:1409–1445"
    checked: original
    note: "출처는 구면좌표에서 라플라시안의 식을 적는다. 거리에만 따르는 함수에서는 그 식의 앞 두 항만 남는다. 공 안의 문제의 진술과 증명은 이 사이트에서 썼다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "2.14.6절 Spherical waves, 식 (2.148)–(2.150) (pp.225–226)"
    checked: original
    note: "거리에만 따르는 3차원 파동 u 에 r 을 곱한 v = ru 가 속도가 상수일 때 1차원 파동방정식 (2.150)을 만족하고, r = 0 에서 v = 0 이어야 한다고 적는다. (1)의 식이 기대는 환원이 이것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$c$와 $R$는 양의 실수이고 $\Omega = B(0, R) \subset \mathbb{R}^3$은 [[open-ball|열린 공]], $\overline{\Omega}$는 닫힌 공, $\partial\Omega$는 반지름이 $R$인 구면이며 $r = \lVert x \rVert$이다. 해와 초깃값은 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]], 경계까지 이어지는 해의 집합 $\mathcal{W}_\infty(\Omega)$는 [[energy-method-for-the-wave-equation|파동방정식의 에너지 방법]], 바깥쪽 법선도함수 $\partial_\nu u$는 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]], 홀인 $2R$-주기 연장 $\widetilde{\varphi}$는 [[vibrating-string|양 끝을 붙잡은 줄]]의 것이다. 외력은 모두 $0$이다. $u$가 **반지름 함수**라는 것은 $\lVert x \rVert = \lVert y \rVert$이면 늘 $u(x, t) = u(y, t)$라는 뜻이다.

다음이 성립한다. (1)과 (4)에서 $\varphi, \gamma : [0, R] \to \mathbb{R}$는 차례로 세 번, 두 번 연속미분가능하고 $\varphi$, $\varphi''$, $\gamma$, $\gamma''$은 $0$과 $R$에서 $0$이라 하자.

1. (**해의 식**) $\widetilde{\varphi}$는 세 번, $\widetilde{\gamma}$는 두 번 연속미분가능하고, $r > 0$에서
   $$
   \begin{aligned}
   u(x, t) &= \frac{\widetilde{\varphi}(r + ct) + \widetilde{\varphi}(r - ct)}{2r} \\
   &\quad + \frac{1}{2cr}\int_{r - ct}^{r + ct} \widetilde{\gamma}(s)\,ds
   \end{aligned}
   $$
   인 $\mathbb{R}^3 \times \mathbb{R}$에서의 파동방정식의 해 $u$가 정확히 하나 있다. 그 제한은, $0 < r \le R$에서 초깃값이 $\varphi(r)/r$, $\gamma(r)/r$이고 $\partial\Omega$에서 $0$인 $\mathcal{W}_\infty(\Omega)$의 하나뿐인 원소이다.
2. (**모두 같은 주기로 되풀이된다**) $u \in \mathcal{W}_\infty(\Omega)$가 반지름 함수이고 외력이 $0$이며 $\partial\Omega$에서 $0$이면, 모든 $x \in \overline{\Omega}$와 $t \ge 0$에서
   $$
   u\bigl(x, t + \tfrac{2R}{c}\bigr) = u(x, t)
   $$
   이다. $u(x, t) = v(\lVert x \rVert, t)$로 쓰면 $0 < r < R$에서
   $$
   \begin{aligned}
   &r\,v\bigl(r, t + \tfrac{R}{c}\bigr) \\
   &\quad = -(R - r)\,v(R - r, t)
   \end{aligned}
   $$
   이다.
3. (정상파) 자연수 $k$마다 $r > 0$에서
   $$
   \frac{1}{r}\sin\frac{k\pi r}{R}\,\cos\frac{k\pi ct}{R}
   $$
   인 함수는 $\mathbb{R}^3 \times \mathbb{R}$에서의 해로 넓혀지고 $\partial\Omega$에서 $0$이다. 거꾸로 $\omega > 0$이고 영함수가 아닌 반지름 함수 $\Phi$에 대하여 $\cos(\omega t)\,\Phi(x)$가 (2)의 $u$이면 $\omega$는 $\pi c/R$의 자연수배이다.
4. (중심) (1)의 $u$는 $u(0, t) = \widetilde{\varphi}'(ct) + \frac{1}{c}\,\widetilde{\gamma}(ct)$이다.
5. (**노이만 벽이면 진동수의 비가 정수가 아니다**) 실수 $\kappa > 0$에 대하여 $v_\kappa(x) = \frac{\sin\kappa r}{r}$($r > 0$), $v_\kappa(0) = \kappa$라 하자. $\cos(c\kappa t)\,v_\kappa(x)$는 $\mathbb{R}^3 \times \mathbb{R}$에서 해이고, $\partial\Omega$에서 $\partial_\nu v_\kappa = 0$인 것은 정확히 $z = \kappa R$가
   $$
   \sin z = z\cos z
   $$
   를 만족할 때이다. 이 방정식의 양의 근은 자연수 $j$마다 열린구간 $(j\pi, j\pi + \frac{\pi}{2})$에 하나씩 있고 그 밖에는 없다. $j$번째 근을 $z_j$라 하면 $\frac43 < z_2/z_1 < \frac52$이고 $z_2/z_1$은 정수가 아니다.
:::

:::english
Let $c, R > 0$, $\Omega = B(0, R) \subset \mathbb{R}^3$, $\partial\Omega$ the sphere of radius $R$ and $r = \lVert x \rVert$. All forcing is $0$, and $\widetilde{\varphi}$ denotes the odd $2R$-periodic extension. We call $u$ **radial** if $u(x, t) = u(y, t)$ whenever $\lVert x \rVert = \lVert y \rVert$.

In (1) and (4) let $\varphi, \gamma : [0, R] \to \mathbb{R}$ be three times and twice continuously differentiable, with $\varphi$, $\varphi''$, $\gamma$, $\gamma''$ equal to $0$ at $0$ and $R$.

1. (**Formula**) $\widetilde{\varphi}$ is three times and $\widetilde{\gamma}$ twice continuously differentiable, and there is exactly one solution $u$ of the wave equation on $\mathbb{R}^3 \times \mathbb{R}$ with $u(x, t) = \frac{\widetilde{\varphi}(r + ct) + \widetilde{\varphi}(r - ct)}{2r} + \frac{1}{2cr}\int_{r - ct}^{r + ct} \widetilde{\gamma}(s)\,ds$ for $r > 0$. Its restriction is the only element of $\mathcal{W}_\infty(\Omega)$ that is $0$ on $\partial\Omega$ and has initial data $\varphi(r)/r$, $\gamma(r)/r$ for $0 < r \le R$.
2. (**All repeat with the same period**) If $u \in \mathcal{W}_\infty(\Omega)$ is radial with forcing $0$ and $u = 0$ on $\partial\Omega$, then $u(x, t + \frac{2R}{c}) = u(x, t)$ for all $x \in \overline{\Omega}$ and $t \ge 0$. Writing $u(x, t) = v(\lVert x \rVert, t)$, we have $r\,v(r, t + \frac{R}{c}) = -(R - r)\,v(R - r, t)$ for $0 < r < R$.
3. (Standing waves) For each natural number $k$ the function $\frac{1}{r}\sin\frac{k\pi r}{R}\,\cos\frac{k\pi ct}{R}$ ($r > 0$) extends to a solution on $\mathbb{R}^3 \times \mathbb{R}$ and is $0$ on $\partial\Omega$. Conversely, if $\omega > 0$ and $\cos(\omega t)\,\Phi(x)$, with $\Phi$ radial and not identically $0$, is a $u$ as in (2), then $\omega$ is a natural multiple of $\pi c/R$.
4. (The centre) The $u$ of (1) satisfies $u(0, t) = \widetilde{\varphi}'(ct) + \frac{1}{c}\,\widetilde{\gamma}(ct)$.
5. (**With a Neumann wall the frequency ratios are not integers**) For $\kappa > 0$ let $v_\kappa(x) = \frac{\sin\kappa r}{r}$ ($r > 0$), $v_\kappa(0) = \kappa$. Then $\cos(c\kappa t)\,v_\kappa(x)$ is a solution on $\mathbb{R}^3 \times \mathbb{R}$, and $\partial_\nu v_\kappa = 0$ on $\partial\Omega$ exactly when $z = \kappa R$ satisfies $\sin z = z\cos z$. The positive roots of this equation lie one in each open interval $(j\pi, j\pi + \frac{\pi}{2})$, $j$ a natural number, and nowhere else. If $z_j$ is the $j$-th root, then $\frac43 < z_2/z_1 < \frac52$ and $z_2/z_1$ is not an integer.
:::

## 직관

둥근 방의 한가운데에서 풍선을 터뜨린다고 합시다. 소리는 공 모양으로 퍼져 벽의 모든 점에 같은 순간에 닿고, 되돌아와 다시 한가운데로 모입니다. 3차원에서는 압력에 중심까지의 거리를 곱한 값이 줄 위의 파동처럼 움직입니다. 거리는 중심에서 $0$이므로 줄의 한끝은 저절로 붙잡혀 있고, 벽에서 압력이 $0$이면 다른 끝도 붙잡혀 있습니다. 그래서 길이가 $R$인 줄 하나의 이야기가 됩니다.

줄에서는 어떤 모양으로 시작해도 $2R/c$마다 처음으로 돌아왔습니다. 둥근 방의 이런 소리도 그렇습니다. 네모난 방의 소리에는 모두에게 통하는 주기가 없었던 것과 다릅니다.

이 행운에는 조건이 둘 있습니다. 벽이 단단해서 압력이 아니라 압력의 기울기가 $0$이면, 거리를 곱한 값은 벽에서 $0$도 아니고 기울기가 $0$도 아닌 어중간한 조건을 만족합니다. 소리가 중심에 대해 대칭이 아니어도 거리를 곱하는 요령이 통하지 않습니다.

## 증명

:::idea
$w = r\,v(r, t)$로 두면 구면파의 첫 정리에 의해 $w$는 길이가 $R$인 줄의 방정식을 만족한다. $u$가 중심에서 유계이므로 $w$는 $r = 0$에서 $0$이고, 벽의 조건에서 $r = R$에서도 $0$이다. 그러면 줄에서 증명한 주기와 반 주기의 식을 그대로 옮기면 된다.
:::

:::hint[1]
$r\,v(r, t)$는 $r = 0$과 $r = R$에서 어떤 값을 갖는가?
:::

:::hint[2]
(5)에서는 $F(z) = \sin z - z\cos z$의 도함수를 보고, 구간 $(j\pi, (j + 1)\pi)$에서 부호를 따져 보라.
:::

:::proof
**1의 증명.** 양 끝을 붙잡은 줄의 (2)의 (ii)를 길이 $\ell = R$로 쓰면 $\widetilde{\varphi}$와 $\widetilde{\gamma}$는 두 번 연속미분가능하고 $\widetilde{\varphi}''$은 $\varphi''$의 홀인 $2R$-주기 연장이다. $\varphi''$은 연속미분가능하고 양 끝에서 $0$이므로 그 (2)의 (i)에 의해 $\widetilde{\varphi}''$도 연속미분가능하다. 곧 $\widetilde{\varphi}$는 세 번 연속미분가능하다. 두 함수는 홀함수이므로 [[radial-waves|3차원의 구면파]]의 (2)에 의해 적은 식의 해 $u$가 정확히 하나 있다. $r > 0$에서 식으로 정해지고 원점에서는 연속이므로 다른 해는 없다.

모든 실수 $s$에서 $\widetilde{\varphi}(R + s) = -\widetilde{\varphi}(-R - s) = -\widetilde{\varphi}(R - s)$이고 $\widetilde{\gamma}$도 그렇다. 그러므로 $r = R$이면 첫 줄의 분자가 $0$이고, $R$에 대해 홀인 함수를 $R - ct$에서 $R + ct$까지 적분한 둘째 줄도 $0$이다. $u$는 $\mathbb{R}^3 \times \mathbb{R}$에서 두 번 연속미분가능하므로 제한은 $\mathcal{W}_\infty(\Omega)$의 원소이다. 공의 경계는 매끄러우므로([[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]의 (5)의 (i)) 파동방정식의 에너지 방법의 (2)의 (v)에 의해 그런 원소는 하나뿐이다.

**2의 증명.** $0 < r < R$, $t > 0$에서 $v(r, t) = u(re_1, t)$이다. 3차원의 구면파의 (1)의 (i)에 의해 $w(r, t) = r\,v(r, t)$는 $(0, R) \times (0, \infty)$에서 $\partial_t\partial_tw = c^2\,\partial_r\partial_rw$의 해이다. $w(r, t) = r\,u(re_1, t)$는 $[0, R] \times [0, \infty)$에서 연속이고 $w(0, t) = 0$, $w(R, t) = R\,u(Re_1, t) = 0$이다. 마지막 등식은 $t = 0$에서도 연속성에 의해 성립한다. 따라서 $w$는 길이가 $R$인 줄의 해이고, 양 끝을 붙잡은 줄의 (4)에 의해 $w(r, t + 2R/c) = w(r, t)$, $w(r, t + R/c) = -w(R - r, t)$이다. $r > 0$으로 나누면 $x \ne 0$에서 결론을 얻고, $x = 0$에서는 $u$의 연속성에서 나온다.

**3의 증명.** $\varphi(r) = \sin(k\pi r/R)$, $\gamma = 0$은 (1)의 조건을 만족하고 $\widetilde{\varphi}(s) = \sin(k\pi s/R)$이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]에 의해 $\widetilde{\varphi}(r + ct) + \widetilde{\varphi}(r - ct) = 2\sin(k\pi r/R)\cos(k\pi ct/R)$이므로 (1)의 해가 적은 함수이다.

거꾸로 $\cos(\omega t)\,\Phi(x)$가 (2)의 $u$이고 $\Phi(x_0) \ne 0$이면, (2)에 의해 모든 $t \ge 0$에서 $\cos(\omega(t + 2R/c)) = \cos\omega t$이다. $t = 0$을 넣으면 $\cos(2R\omega/c) = 1$이므로 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해 $2R\omega/c = 2\pi k$인 정수 $k$가 있고, $\omega > 0$이므로 $k \ge 1$이다.

**4의 증명.** 3차원의 구면파의 (2)의 $u(0, t)$의 식이다.

**5의 증명.** $\varphi(s) = \sin\kappa s$, $\gamma = 0$은 $\mathbb{R}$에서 매끄러운 홀함수이므로 3차원의 구면파의 (2)에 의해, $r > 0$에서 $\frac{\sin\kappa(r + ct) + \sin\kappa(r - ct)}{2r} = \cos(c\kappa t)\,v_\kappa(x)$이고 원점에서 $\kappa\cos(c\kappa t)$인 함수는 해이다. 구면에서 바깥쪽 법선은 $x/R$이므로
$$
\begin{aligned}
\partial_\nu v_\kappa &= \frac{\kappa R\cos\kappa R - \sin\kappa R}{R^2}
\end{aligned}
$$
이고, 이것이 $0$인 것은 정확히 $\sin z = z\cos z$일 때이다.

$F(z) = \sin z - z\cos z$라 하자. $F(0) = 0$이고 $F'(z) = z\sin z$이다. $(0, \pi)$에서 $F' > 0$이므로 $(0, \pi]$에서 $F > 0$이고 근이 없다. $j \ge 1$이면 $(j\pi, (j + 1)\pi)$에서 $F'$의 부호가 $(-1)^j$으로 일정하므로 $F$는 $[j\pi, (j + 1)\pi]$에서 순증가하거나 순감소한다([[derivative-and-monotonicity|도함수와 증가·감소]]). $F(j\pi) = -(-1)^jj\pi$와 $F(j\pi + \frac{\pi}{2}) = (-1)^j$은 부호가 반대이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 $(j\pi, j\pi + \frac{\pi}{2})$에 근이 있고, 이 구간 $[j\pi, (j + 1)\pi]$의 근은 그것뿐이다.

따라서 $\pi < z_1 < \frac{3\pi}{2}$, $2\pi < z_2 < \frac{5\pi}{2}$이고 $\frac43 < z_2/z_1 < \frac52$이다. 이 범위의 정수는 $2$뿐이다. $z_2 = 2z$, $z = z_1$이라 하자. $\sin z = z\cos z$이고 $\cos z \ne 0$이며
$$
\begin{aligned}
\sin 2z &= 2\sin z\cos z = 2z(\cos z)^2, \\
\cos 2z &= (\cos z)^2 - (\sin z)^2 \\
&= (1 - z^2)(\cos z)^2
\end{aligned}
$$
이다. $\sin 2z = 2z\cos 2z$에서 $1 = 1 - z^2$이 되어 $z > 0$에 어긋난다. 여기서 $\cos z = 0$이면 $\sin z = 0$이 되어야 하므로 $\cos z \ne 0$이다.
:::

## 예시와 반례

:::example[껍질 모양으로 두드린 공기]
$R = c = 1$이고 $\varphi = 0$, $s_+ = \max(s, 0)$에 대하여 $\gamma(r) = \bigl(1 - 16(r - \frac12)^2\bigr)_+^3$이라 합시다. $\gamma$는 두 번 연속미분가능하고 $\frac14 < r < \frac34$에서만 $0$이 아니므로 (1)의 조건을 만족합니다. 처음에 공기는 반지름 $\frac14$과 $\frac34$ 사이의 껍질에서만 속도를 갖습니다.

(4)에 의해 중심의 압력은 $u(0, t) = \widetilde{\gamma}(t)$입니다.

- $t = \frac12$에서 $u(0, t) = 1$입니다. 안쪽으로 온 파동이 모였습니다.
- $\frac34 \le t \le \frac54$에서는 $0$입니다.
- $t = \frac32$에서 $u(0, t) = \widetilde{\gamma}(\frac32) = -\gamma(\frac12) = -1$입니다. 바깥쪽으로 간 파동이 벽에서 부호를 바꿔 돌아왔습니다.
- $t = \frac52$에서 다시 $1$입니다. 주기 $2$가 보입니다.
:::

:::example[노이만 벽의 처음 몇 진동수]
$\sin z = z\cos z$의 근은 $z_1 = 4.4934\ldots$, $z_2 = 7.7253\ldots$이고 비는 약 $1.72$입니다. 디리클레 벽의 처음 두 반지름 정상파의 비가 정확히 $2$인 것과 다릅니다. 두 정상파를 섞은 $\cos(cz_1t/R)\,v_{z_1/R} + \cos(cz_2t/R)\,v_{z_2/R}$은 $t = 2\pi R/(cz_1)$에 첫째는 처음으로 돌아오지만 둘째는 돌아오지 않습니다.
:::

:::counterexample[거리에만 따르지 않으면 주기가 다르다]
$z_1$이 (5)의 첫째 근이고 $\kappa = z_1/R$라 합시다. $v_\kappa$는 $r^2$의 수렴하는 멱급수이므로 $\mathbb{R}^3$에서 매끄럽고 $-\operatorname{lap} v_\kappa = \kappa^2v_\kappa$이므로 $\partial_1v_\kappa$도 같은 방정식을 만족합니다. $r > 0$에서 $\partial_1v_\kappa(x) = \frac{x_1}{r}\cdot\frac{\kappa r\cos\kappa r - \sin\kappa r}{r^2}$이므로 구면에서 $0$입니다. 따라서
$$
u(x, t) = \cos(c\kappa t)\,\partial_1v_\kappa(x)
$$
는 디리클레 벽의 해입니다. 그런데 시각이 $2R/c$ 지나면 위상이 $2z_1$만큼 늘고, $2\pi < 2z_1 < 3\pi$이므로 $\cos(2z_1) \ne 1$입니다. 곧 $u$는 $2R/c$를 주기로 갖지 않습니다. (2)에서 반지름 함수라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[(2)에서 $t$가 $R/c$만큼 지나면 벽 근처에 있던 파동은 어디로 갑니까?]
$r\,v(r, t + R/c) = -(R - r)\,v(R - r, t)$이므로 벽에서 거리가 $d$인 곳의 값이 중심에서 거리가 $d$인 곳으로 가고 부호가 바뀝니다. 게다가 크기가 $\frac{R - d}{d}$배가 됩니다. $d$가 작으면 아주 큰 값이 되는데, 벽의 넓은 구면에 퍼져 있던 것이 좁은 곳에 모이기 때문입니다.
:::

:::check[평면의 원판에서도 반지름만의 파동이 모두 같은 주기를 갖습니까?]
그렇지 않습니다. 원형 북의 반지름 정상파의 진동수는 $\operatorname{J}_0$의 영점에 비례하고 처음 둘의 비가 $2.28$과 $2.31$ 사이라 정수가 아닙니다. 첫째 정상파의 주기가 모두의 주기라면 이 비가 정수여야 합니다. 둘 다의 주기가 되는 다른 수가 있는지는 이 비가 유리수인지에 달려 있고, 여기서는 다루지 않습니다.
:::
