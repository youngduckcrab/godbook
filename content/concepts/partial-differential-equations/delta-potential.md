---
title: 한 점에 모인 퍼텐셜
title_en: The Delta Potential
aliases: [델타 퍼텐셜, 점 퍼텐셜, 점 상호작용, delta potential, point interaction, delta well]
kind: proposition
field: partial-differential-equations
msc: ["81Q05", "34L40", "81Q10"]
level: grad
summary: 직선의 한 점에만 작용하는 퍼텐셜을 미분계수가 뛰는 조건으로 정하고, 같은 문제를 이차형식으로도 적는다. 끌어당기는 쪽에는 묶인 상태가 꼭 하나 있고, 투과 계수는 밀 때와 당길 때가 같으며, 좁고 깊은 우물의 극한이 이 모형이라는 것을 증명한다.
requires: [scattering-by-a-one-dimensional-potential, finite-square-well, complex-l2-and-sobolev-spaces, sobolev-spaces-on-rn-by-fourier, weak-derivatives-of-classical-functions, sobolev-functions-on-an-interval, hyperbolic-cosine-and-sine, logarithmic-cutoffs-at-a-point]
proof: full
sources:
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[30.3] (p.144), 식 (30.9), (30.10)과 [39.2] (pp.189–190), 식 (39.12)–(39.15), (39.21)"
    checked: original
    note: "출처는 퍼텐셜의 세기를 u 로 적고 반사 진폭 r 와 투과 진폭 t = 1 + r 를 적분방정식으로 구한다. u = −g, v = k 로 두면 (4)의 식이다. 출처의 [39.2]는 두 진폭에 음의 부호를 붙여 산란행렬을 적고, 도함수가 뛰는 조건은 (39.21)에 있다. 점 퍼텐셜이 2차원 이상에서는 산란을 일으키지 않는다는 p.144 의 말은 반례 '평면과 공간의 한 점'과 관련된다. (1)의 부등식과 (2), (5), (6)의 증명은 이 사이트에서 썼다."
  - ref: rosu-elementary-quantum-mechanics
    loc: "2장, Problem 2.1 (pp.36–38), 식 (75)–(85)"
    checked: original
    note: "끌어당기는 점 퍼텐셜에서 도함수가 뛰는 조건으로 하나뿐인 묶인 상태와 반사 계수, 투과 계수를 구한다. 상수를 없애면 이 항목의 (3), (4)와 같다."
  - ref: simon-kato-work-on-quantum-mechanics
    loc: "Section 10, Example 10.9 (p.93), 식 (10.17), (10.18)"
    checked: original
    note: "−d²/dx² 에 점 퍼텐셜을 더한 것을 한 점의 값의 제곱을 더한 이차형식으로 정한다. 이 항목의 형식 a 와 같은 방법이고, 출처에는 ½ 이 없다. 아래로 유계라는 것은 (1)처럼 한 점의 값을 노름으로 누르는 부등식 (10.17)에서 나온다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$g$는 $0$이 아닌 실수이고 $E$는 실수이다. 연속함수 $\psi : \mathbb{R} \to \mathbb{C}$가 $x < 0$과 $x > 0$에서 저마다 두 번 연속미분가능하고 $-\frac12\psi'' = E\psi$를 만족하며, $0$에서의 양쪽 극한 $\psi'(0+)$, $\psi'(0-)$가
$$
\psi'(0+) - \psi'(0-) = -2g\,\psi(0)
$$
을 만족할 때, $\psi$를 세기가 $g$인 **점 퍼텐셜**(delta potential)의 해라 한다. 물리학에서는 퍼텐셜을 $-g\,\delta(x)$로 적는다. $g > 0$이면 끌어당기고 $g < 0$이면 민다.

$\mathbf{H}^1(\mathbb{R}; \mathbb{C})$와 $J = J_{\mathbb{R}}$, $\mathsf{D}$는 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 것이고, $u \in \mathbf{H}^1(\mathbb{R}; \mathbb{C})$를 주는 하나뿐인 [[sobolev-spaces-on-rn-by-fourier|연속함수]]를 $f_u$로 쓴다.
$$
\begin{aligned}
a(v, u) &= \tfrac12\langle \mathsf{D}v, \mathsf{D}u \rangle \\
&\quad - g\,f_v(0)\,\overline{f_u(0)}
\end{aligned}
$$
로 둔다.

다음이 성립한다.

1. (**아래로 유계**) 모든 $u \in \mathbf{H}^1(\mathbb{R}; \mathbb{C})$에서
   $$
   2|g|\,|f_u(0)|^2 \le \lVert \mathsf{D}u \rVert^2 + g^2\lVert u \rVert^2
   $$
   이다. 따라서 $a(u, u) \ge -\dfrac{g^2}{2}\lVert u \rVert^2$이다. $g > 0$이면 등호가 성립하는 것은 정확히 $u$가 $e^{-g|x|}$가 주는 원소의 상수배일 때이다. $g < 0$이면 $a(u, u) \ge 0$이다.
2. (**두 가지로 적은 같은 문제**) $u \in \mathbf{H}^1(\mathbb{R}; \mathbb{C})$가 모든 $v \in \mathbf{H}^1(\mathbb{R}; \mathbb{C})$에서 $a(v, u) = E\langle v, u \rangle$를 만족하는 것은 정확히, $u = J\psi$이고 $\int_{\mathbb{R}}|\psi|^2 < \infty$인 점 퍼텐셜의 해 $\psi$가 있을 때이다.
3. (**묶인 상태**) $g > 0$이면 영함수가 아니고 제곱해서 적분할 수 있는 해가 있는 에너지는 $E = -\dfrac{g^2}{2}$ 하나이고, 그 해는 $\sqrt{g}\,e^{-g|x|}$의 상수배이다. $\int_{\mathbb{R}}|\sqrt{g}\,e^{-g|x|}|^2dx = 1$이다. $g < 0$이면 그런 해가 없다.
4. (**투과와 반사**) $k > 0$, $E = \frac{k^2}{2}$이면 $x < 0$에서 $e^{ikx} + \mathsf{r}e^{-ikx}$이고 $x > 0$에서 $\mathsf{t}e^{ikx}$인 해가 정확히 하나 있고
   $$
   \begin{aligned}
   \mathsf{t} &= \frac{k}{k - ig}, & \mathsf{r} &= \frac{ig}{k - ig}, \\
   |\mathsf{t}|^2 &= \frac{k^2}{k^2 + g^2}, & |\mathsf{r}|^2 &= \frac{g^2}{k^2 + g^2}
   \end{aligned}
   $$
   이다. $|\mathsf{t}|^2$과 $|\mathsf{r}|^2$은 $g$를 $-g$로 바꾸어도 같다.
5. (**좁은 우물의 극한**) $a > 0$에 대하여 $|x| < a$에서 $V_a(x) = -\dfrac{g}{2a}$, $|x| \ge a$에서 $V_a(x) = 0$이라 하자. $a \to 0$일 때 다음이 성립한다.
   - (i) $g > 0$이면, $a$가 충분히 작을 때 $V_a$의 [[finite-square-well|묶인 상태의 에너지]]는 하나뿐이고 그것은 $-\dfrac{g^2}{2}$으로 간다.
   - (ii) $k > 0$을 고정하면 $V_a$의 [[scattering-by-a-one-dimensional-potential|투과 진폭과 반사 진폭]]은 (4)의 $\mathsf{t}$와 $\mathsf{r}$로 간다.
6. (**두 점**) $g > 0$, $b > 0$이라 하자. 연속함수 $\psi$가 $b$와 $-b$를 뺀 곳에서 $-\frac12\psi'' = E\psi$를 만족하고 $c = b$와 $c = -b$에서 $\psi'(c+) - \psi'(c-) = -2g\psi(c)$라 하자. 영함수가 아니고 제곱해서 적분할 수 있는 이런 $\psi$가 있는 에너지는 다음이 전부이다.
   - (i) 짝함수인 상태: $E = -\frac{k'^2}{2}$이고 $k'$은 $k' = g(1 + e^{-2k'b})$의 하나뿐인 양의 근이다. 늘 있고 $E < -\frac{g^2}{2}$이다.
   - (ii) 홀함수인 상태: $E = -\frac{k'^2}{2}$이고 $k'$은 $k' = g(1 - e^{-2k'b})$의 양의 근이다. 이 근은 정확히 $2gb > 1$일 때 있고 하나뿐이며, 그때 $-\frac{g^2}{2} < E < 0$이다.
:::

:::english
Let $g \ne 0$ and $E$ be real. A continuous $\psi : \mathbb{R} \to \mathbb{C}$ is a solution for the **delta potential** of strength $g$ if it is twice continuously differentiable with $-\frac12\psi'' = E\psi$ on each side of $0$ and $\psi'(0+) - \psi'(0-) = -2g\psi(0)$; physicists write the potential as $-g\delta(x)$. For $u \in \mathbf{H}^1(\mathbb{R}; \mathbb{C})$ let $f_u$ be its continuous function, and put $a(v, u) = \frac12\langle \mathsf{D}v, \mathsf{D}u \rangle - g f_v(0)\overline{f_u(0)}$.

1. $2|g||f_u(0)|^2 \le \lVert \mathsf{D}u \rVert^2 + g^2\lVert u \rVert^2$, hence $a(u, u) \ge -\frac{g^2}{2}\lVert u \rVert^2$. For $g > 0$ equality holds exactly for the multiples of the element given by $e^{-g|x|}$; for $g < 0$, $a(u, u) \ge 0$.
2. $u \in \mathbf{H}^1(\mathbb{R}; \mathbb{C})$ satisfies $a(v, u) = E\langle v, u \rangle$ for all $v$ exactly when $u = J\psi$ for a square-integrable solution $\psi$.
3. (**Bound state**) For $g > 0$ the only energy with a nonzero square-integrable solution is $-g^2/2$, with the multiples of $\sqrt g\,e^{-g|x|}$, a function of norm $1$. For $g < 0$ there is none.
4. (**Scattering**) For $E = k^2/2$, $k > 0$, exactly one solution is $e^{ikx} + \mathsf{r}e^{-ikx}$ for $x < 0$ and $\mathsf{t}e^{ikx}$ for $x > 0$; $\mathsf{t} = \frac{k}{k - ig}$, $\mathsf{r} = \frac{ig}{k - ig}$, $|\mathsf{t}|^2 = \frac{k^2}{k^2 + g^2}$, $|\mathsf{r}|^2 = \frac{g^2}{k^2 + g^2}$, and the last two do not change when $g$ is replaced by $-g$.
5. (**Limit of narrow wells**) Let $V_a = -\frac{g}{2a}$ for $|x| < a$ and $0$ elsewhere, and let $a \to 0$. (i) If $g > 0$, then for small $a$ there is one bound-state energy of $V_a$ and it tends to $-g^2/2$. (ii) For fixed $k > 0$ the amplitudes of $V_a$ tend to the $\mathsf{t}$ and $\mathsf{r}$ of (4).
6. (**Two points**) Let $g, b > 0$ and impose the jump condition at $b$ and at $-b$. The energies with a nonzero square-integrable solution are: (i) $-k'^2/2$ with $k'$ the only positive root of $k' = g(1 + e^{-2k'b})$, for an even state, which always exists and has energy below $-g^2/2$; (ii) $-k'^2/2$ with $k'$ the positive root of $k' = g(1 - e^{-2k'b})$, for an odd state, which exists exactly when $2gb > 1$, is unique, and has energy strictly between $-g^2/2$ and $0$.
:::

## 직관

팽팽한 줄의 한 점에 작은 추를 달면 줄은 그 점에서 꺾입니다. 꺾이는 정도는 그 점이 얼마나 움직이는지에 비례합니다. 점 퍼텐셜도 그렇습니다. 파동은 그 점에서 이어지지만 꺾이고, 꺾이는 크기는 그 점에서의 값 $\psi(0)$에 $-2g$를 곱한 것입니다.

이 조건은 좁고 깊은 우물에서 나옵니다. 폭이 $2a$이고 깊이가 $\frac{g}{2a}$인 우물을 지나는 동안 $\psi$는 거의 변하지 않지만, $\psi'' = 2(V_a - E)\psi$를 폭만큼 적분하면 $\psi'$은 약 $-2g\psi(0)$만큼 변합니다. 폭을 $0$으로 보내도 이 변화가 남습니다.

묶인 상태가 꼭 하나인 것도 그림으로 보입니다. 바깥에서는 $e^{-k'|x|}$밖에 쓸 수 없으므로 원점에서 꺾이는 정도가 $2k'$으로 정해지고, 그것이 $2g$와 같아야 합니다. 맞출 수가 하나뿐이니 답도 하나입니다.

점이 둘이면 두 봉우리가 서로 이어집니다. 같은 부호로 이으면 가운데가 덜 파여 에너지가 낮아지고, 반대 부호로 이으면 가운데가 $0$을 지나야 해서 높아집니다. 두 원자가 전자 하나를 나누어 가지며 묶이는 모습을 가장 간단하게 흉내 낸 것입니다.

## 증명

:::idea
(1)은 완전제곱이다. $\mathsf{D}u$에 $|g|\operatorname{sgn}(x)u$를 더한 것의 노름을 펼치면 $f_u(0)$의 제곱이 튀어나온다. 나머지는 지수함수의 계수를 맞추는 계산이다.
:::

:::hint
$\varphi \in C_c^\infty(\mathbb{R}; \mathbb{C})$이면 $\int_0^\infty(|\varphi|^2)' = -|\varphi(0)|^2$이고 $\int_{-\infty}^0(|\varphi|^2)' = |\varphi(0)|^2$이다.
:::

:::hint
(5)의 (ii)에서는 $[-a, a]$에서 해가 상수에 가깝다는 것을 먼저 보이고, $\psi''$을 적분하여 $\psi'$의 변화를 구한다.
:::

:::proof
$\mathbf{H}^1$은 $\mathbf{H}^1(\mathbb{R}; \mathbb{C})$를 줄인 것이다. $\sigma(x)$는 $x > 0$에서 $1$, $x < 0$에서 $-1$이고 $\sigma(0) = 0$이다.

**1의 증명.** 모든 $u \in \mathbf{H}^1$에서
$$
2\operatorname{Re}\langle \mathsf{D}u, \mathsf{M}_\sigma u \rangle = -2|f_u(0)|^2 \quad (\dagger)
$$
임을 보이자. $u = J\varphi$, $\varphi \in C_c^\infty(\mathbb{R}; \mathbb{C})$이면 왼쪽은 $\int\sigma(|\varphi|^2)' = -2|\varphi(0)|^2$이다. $|f_u(0)|^2 \le \frac12\lVert u \rVert_{\mathbf{H}^1}^2$이므로([[sobolev-spaces-on-rn-by-fourier|푸리에 변환으로 적는 소볼레프 공간]]의 (4)의 (i)) 양쪽은 $\mathbf{H}^1$에서 $u$의 연속함수이고, 이런 $u$는 조밀하다([[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 (5)의 (ii)). 따라서 $(\dagger)$는 늘 성립한다. $\lVert \mathsf{M}_\sigma u \rVert = \lVert u \rVert$이므로
$$
\begin{aligned}
0 &\le \lVert \mathsf{D}u + |g|\mathsf{M}_\sigma u \rVert^2 \\
&= \lVert \mathsf{D}u \rVert^2 + g^2\lVert u \rVert^2 - 2|g||f_u(0)|^2
\end{aligned}
$$
이다. 이것이 첫 부등식이다. $g > 0$이면 $a(u, u) + \frac{g^2}{2}\lVert u \rVert^2$은 오른쪽의 절반이고, $g < 0$이면 $a(u, u)$의 두 항이 모두 $0$ 이상이다.

$g > 0$일 때의 등호를 보자. $e(x) = e^{-g|x|}$는 연속이고 $0$ 밖에서 연속미분가능하며 $e' = -g\sigma e$이므로 $Je \in \mathbf{H}^1$이고 $\mathsf{D}Je = -g\mathsf{M}_\sigma Je$이다([[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (2)의 (i), (iv)). 따라서 $Je$에서 등호가 성립한다. 거꾸로 $u$에서 등호가 성립하면 $\mathsf{D}u = -g\mathsf{M}_\sigma u$이다. $z = u - f_u(0)Je$도 같은 등식을 만족하고 $f_z(0) = 0$이므로, 위의 식에 $z$를 넣으면 $0 = \lVert \mathsf{D}z \rVert^2 + g^2\lVert z \rVert^2$이고 $z = 0$이다.

**준비.** $\psi$가 점 퍼텐셜의 해이고 $\int|\psi|^2 < \infty$라 하자. $E \ge 0$이면 반직선에서 $-\frac12\psi'' = E\psi$의 해 가운데 제곱해서 적분할 수 있는 것은 $0$뿐이다([[finite-square-well|깊이가 유한한 우물]]의 (7)과 같은 계산이다. $E = 0$이면 $\alpha + \beta x$이고, $E > 0$이면 $\int_0^r|\psi|^2$이 $r$의 상수배처럼 커진다). 따라서 $\psi \ne 0$이면 $E < 0$이고, $k' = \sqrt{-2E}$라 하면 $x > 0$에서 $e^{-k'x}$의, $x < 0$에서 $e^{k'x}$의 상수배이다. $0$에서 연속이므로 $\psi = \psi(0)e^{-k'|x|}$이다.

**2의 증명.** 모든 $v$에서 $a(v, u) = E\langle v, u \rangle$라 하자. $0$의 둘레에서 $0$인 실수값 $\varphi \in C_c^\infty(\mathbb{R})$를 $v = J\varphi$로 넣으면 $\langle \mathsf{D}u, J\varphi' \rangle = -\langle -2Eu, J\varphi \rangle$이다($a(v, u)$의 켤레를 취했다). 따라서 $0$을 품지 않는 유계 열린구간 $I$마다 $\operatorname{res}_I\mathsf{D}u$는 약한 도함수 $-2E\operatorname{res}_Iu$를 갖는다. [[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (2), (5)를 실수부와 허수부에 쓰면, $\mathsf{D}u$는 $I$에서 연속미분가능한 함수 $h$로 읽히고 $h' = -2Ef_u$, $f_u' = h$이다. 곧 $\psi = f_u$는 $0$ 밖에서 두 번 연속미분가능하고 $-\frac12\psi'' = E\psi$를 만족한다. 이런 함수는 반직선마다 지수함수나 일차함수이므로 $\psi'(0\pm)$가 있다. 이제 $\varphi(0) = 1$인 실수값 $\varphi \in C_c^\infty(\mathbb{R})$를 잡고 양쪽 반직선에서 부분적분하면
$$
\begin{aligned}
\tfrac12\int\varphi'\,\overline{\psi'} &= \tfrac12\bigl(\overline{\psi'(0-)} - \overline{\psi'(0+)}\bigr) \\
&\quad + E\int\varphi\overline{\psi} \quad (\ddagger)
\end{aligned}
$$
이다. $a(J\varphi, u) = E\langle J\varphi, u \rangle$와 견주면 $\frac12\bigl(\overline{\psi'(0-)} - \overline{\psi'(0+)}\bigr) = g\overline{\psi(0)}$이고, 이것이 뛰는 조건이다.

거꾸로 $\psi$가 제곱해서 적분할 수 있는 해라 하자. $\psi = 0$이면 분명하다. 아니면 준비에 의해 $\psi = \psi(0)e^{-k'|x|}$이므로 $J\psi \in \mathbf{H}^1$이다. 부분적분 $(\ddagger)$는 $\varphi(0)$을 곱한 꼴로 모든 $\varphi \in C_c^\infty(\mathbb{R}; \mathbb{C})$에서 성립하고, 뛰는 조건을 넣으면 $a(J\varphi, J\psi) = E\langle J\varphi, J\psi \rangle$이다. 양쪽은 $v$에 대하여 $\mathbf{H}^1$에서 연속이므로 모든 $v$에서 성립한다.

**3의 증명.** 준비에 의해 그런 해는 $\psi(0)e^{-k'|x|}$, $\psi(0) \ne 0$이고, 뛰는 조건은 $-2k' = -2g$이다. $k' > 0$이므로 $g > 0$이고 $k' = g$이다. $\int g e^{-2g|x|}dx = 1$이다.

**4의 증명.** $0$에서의 연속과 뛰는 조건은
$$
\begin{aligned}
1 + \mathsf{r} &= \mathsf{t}, \\
ik\mathsf{t} - ik(1 - \mathsf{r}) &= -2g\mathsf{t}
\end{aligned}
$$
이다. $\mathsf{r} = \mathsf{t} - 1$을 넣으면 $2ik(\mathsf{t} - 1) = -2g\mathsf{t}$, 곧 $\mathsf{t}(k - ig) = k$이다. $k - ig \ne 0$이므로 해는 하나이다.

**5의 증명.** (i) 우물의 깊이는 $V_0 = \frac{g}{2a}$이므로 $Z = a\sqrt{2V_0} = \sqrt{ga}$이다. $ga \le \frac{\pi^2}{4}$이면 [[finite-square-well|깊이가 유한한 우물]]의 (2)에 의해 에너지가 하나이고, (1), (4)에 의해 그 $z = ka$는 $0 < z < Z$이고 $k'a = z\tan z$, $z^2 + (k'a)^2 = ga$이다. $a \to 0$이면 $z \to 0$이므로 $z^2(1 + (\tan z)^2) = ga$에서 $\frac{z^2}{ga} \to 1$이고
$$
k' = \frac{z\tan z}{a} = g\cdot\frac{z^2}{ga}\cdot\frac{\tan z}{z} \to g
$$
이다. 에너지는 $-\frac{k'^2}{2}$이다.

(ii) $x \ge a$에서 $e^{ikx}$인 $V_a$의 해를 $\chi$라 하고, $\lambda = 2(V_a - E) = -\frac ga - k^2$($|x| < a$에서의 값)이라 하자. $|\lambda|(2a)^2 \to 0$이므로, $y'' = \lambda y$의 해 가운데 $0$에서의 값과 미분계수가 $(1, 0)$인 것과 $(0, 1)$인 것은 $[0, 2a]$에서 고르게 각각 $1$과 $0$으로 간다(삼각함수나 쌍곡함수로 적힌다). $\chi(a) = e^{ika}$, $\chi'(a) = ike^{ika}$이므로 $\chi$는 $[-a, a]$에서 고르게 $1$로 가고
$$
\begin{aligned}
\chi'(-a) &= ike^{ika} - \int_{-a}^a\lambda\chi \\
&\to ik + 2g
\end{aligned}
$$
이다. $x \le -a$에서 $\chi = \alpha e^{ikx} + \beta e^{-ikx}$라 하면
$$
\begin{aligned}
\alpha &= \tfrac12e^{ika}\Bigl(\chi(-a) + \frac{\chi'(-a)}{ik}\Bigr) \\
&\to 1 - \frac{ig}{k}, \\
\beta &= \tfrac12e^{-ika}\Bigl(\chi(-a) - \frac{\chi'(-a)}{ik}\Bigr) \\
&\to \frac{ig}{k}
\end{aligned}
$$
이다. $V_a$의 투과 진폭은 $1/\alpha$, 반사 진폭은 $\beta/\alpha$이므로 적은 극한으로 간다.

**6의 증명.** $b$의 오른쪽과 $-b$의 왼쪽에서 준비의 논법을 쓰면 $E < 0$이고 $|x| \ge b$에서 $\psi$는 $e^{-k'|x|}$의 상수배(양쪽의 상수는 다를 수 있다)이다. $E \ge 0$이면 바깥에서 $0$이고, 연속과 뛰는 조건에 의해 $b$의 왼쪽에서도 값과 미분계수가 $0$이 되어 $\psi = 0$이다. 같은 까닭으로 해는 오른쪽 바깥의 상수로 정해지므로 에너지마다 상수배를 빼면 하나이고, $\psi(-x)$도 해이므로 짝함수이거나 홀함수이다.

짝함수이면 $|x| \le b$에서 [[hyperbolic-cosine-and-sine|쌍곡코사인]]의 꼴 $A\cosh(k'x)$이고 $x \ge b$에서 $A\cosh(k'b)e^{-k'(x - b)}$이다. $b$에서의 조건은
$$
\begin{aligned}
&-k'\cosh(k'b) - k'\sinh(k'b) \\
&\quad = -2g\cosh(k'b)
\end{aligned}
$$
이다. 왼쪽은 $-k'e^{k'b}$이므로 $e^{k'b}$로 나누면 $k' = g(1 + e^{-2k'b})$이다. 왼쪽에서 오른쪽을 뺀 함수는 순증가하고 $k' = 0$에서 $-2g$이며 $k' \to \infty$이면 $\infty$로 가므로 양의 근이 꼭 하나이고, 근은 $g$보다 크다.

홀함수이면 $\cosh$와 $\sinh$가 바뀌어 $k'e^{k'b} = 2g\sinh(k'b)$, 곧 $k' = g(1 - e^{-2k'b})$이다. $p(s) = g(1 - e^{-2sb}) - s$는 $p(0) = 0$, $p'(s) = 2gbe^{-2sb} - 1$이다. $2gb \le 1$이면 $s > 0$에서 $p' < 0$이므로 양의 근이 없다. $2gb > 1$이면 $p$는 늘다가 줄고 $-\infty$로 가므로 양의 근이 꼭 하나이며, 근은 $g$보다 작다.
:::

## 예시와 반례

:::example[두 점의 거리에 따른 에너지]
$g = 1$이라 합시다. 점이 하나이면 $E = -0.5$입니다. $b = 2$이면 두 에너지는 약 $-0.5173$과 $-0.4804$로 거의 같습니다. $b = 0.8$이면 약 $-0.6694$와 $-0.2061$로 벌어지고, $b = 0.3$이면 $2gb = 0.6$이므로 홀함수인 상태는 사라지고 짝함수인 상태의 에너지는 약 $-1.0156$입니다. $b \to 0$이면 세기가 $2$인 점 하나가 되어 $-2$로 갑니다.
:::

:::example[좁은 우물과 견주기]
$g = 1$이고 폭이 $2a$인 우물의 묶인 상태의 에너지는 $a = 0.1$에서 약 $-0.4421$, $a = 0.01$에서 $-0.4934$, $a = 0.001$에서 $-0.4993$입니다. $k = 1$일 때 투과 진폭은 $a = 0.01$에서 약 $0.5033 + 0.5000i$이고, (4)의 값은 $0.5 + 0.5i$입니다.
:::

:::counterexample[미는 점을 넘는 데 터널링이 필요한가]
$g < 0$이어도 (4)의 투과 계수는 $0$이 아닙니다. 높이가 얼마든지 높은 장벽의 극한인데도 그렇습니다. 폭이 함께 $0$으로 가기 때문입니다. 폭을 그대로 두고 높이만 키우면 투과 계수는 $0$으로 갑니다.
:::

:::counterexample[평면과 공간의 한 점]
$n \ge 2$이면 (1)과 같은 부등식이 없습니다. $\mathbf{H}^1$의 크기로는 한 점에서의 값을 누를 수 없기 때문입니다([[logarithmic-cutoffs-at-a-point|한 점을 지우는 잘라내기]]의 (3)). 그래서 평면이나 공간에서는 $g|f_u(0)|^2$을 빼는 이차형식으로 점 퍼텐셜을 정할 수 없습니다.
:::

## 확인 질문

:::check[끌어당기는 점과 미는 점은 투과 계수로 구별할 수 있습니까?]
$|\mathsf{t}|^2$은 $g^2$에만 따르므로 구별할 수 없습니다. 그러나 $\mathsf{t}$의 편각은 $\arctan\frac gk$이어서 부호가 다릅니다.
:::

:::check[(4)의 투과 진폭에서 묶인 상태를 읽을 수 있습니까?]
$\mathsf{t} = \frac{k}{k - ig}$의 분모는 $k = ig$에서 $0$이 됩니다. $g > 0$이면 이 $k$에서 $\frac{k^2}{2} = -\frac{g^2}{2}$으로 (3)의 에너지가 나옵니다. $g < 0$이면 $0$이 되는 점이 아래 반평면에 있고, $e^{ikx}$는 $x \to \infty$에서 커지므로 묶인 상태가 아닙니다.
:::
