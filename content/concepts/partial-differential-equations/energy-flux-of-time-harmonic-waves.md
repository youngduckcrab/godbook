---
title: 진동하는 파의 에너지 흐름
title_en: Energy Flux of Time-Harmonic Waves
aliases: [평균 에너지 흐름, 음향 세기, 헬름홀츠 방정식의 유량, mean energy flux, acoustic intensity, time-averaged flux]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35L05", "76Q05"]
level: grad
summary: 한 진동수로 진동하는 소리가 한 주기 동안 평균으로 나르는 에너지를 복소 진폭의 식으로 적는다. 원천이 없는 곳에서 이 흐름이 보존된다는 것과, 세 가지 벽에서의 부호, 평면파와 소멸파와 정상파가 나르는 양을 구한다.
requires: [open-set-in-metric-space, time-harmonic-waves, bounded-domain-with-smooth-boundary, divergence-theorem-on-smooth-domains, fundamental-theorem-for-complex-valued-functions, surface-integral-on-a-smooth-boundary]
proof: full
sources:
  - ref: mansuripur-scattering-tutorial
    loc: "8절 식 (90)–(92) p.21, 부록 L 의 식 (L8) p.42"
    checked: original
    note: "전자기파에서 에너지 흐름의 시간 평균을 두 복소 진폭의 곱의 실수부의 절반으로 적고, 평면파가 나르는 양이 진폭의 제곱을 임피던스의 두 배로 나눈 것이라고 적는다. (1)과 (4)의 (i)은 소리에서 같은 모양의 식이다. 식 (92)는 들어오는 파동과 산란된 파동을 겹쳤을 때 두 흐름의 합에 교차항이 더해진다는 것을 적으며, 반례 '겹친 파동의 흐름은 더하면 안 된다'와 같은 발상이다. 그 아래에서는 닫힌 곡면 위에서 흐름을 적분해 물체가 흡수한 양을 얻고, 평면파의 몫은 적분하면 0 이라고 적는다. (2)의 (ii)도 같은 적분을 본다. 소리의 경우의 계산과 (2), (3)의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수, $\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 [[open-set-in-metric-space|열린집합]]이고 $c, \sigma, \rho_0 > 0$, $k = \frac{\sigma}{c}$이다. 복소 진폭과 벽의 조건은 [[time-harmonic-waves|한 진동수로 진동하는 파]]의 것이다. 복소수값 함수 $u$의 켤레를 $\overline{u}$로 쓴다. 평균이 아니다. 경계 위의 적분의 기호 $d\sigma$는 진동수 $\sigma$와 상관없다. 두 번 연속미분가능한 $u : \Omega \to \mathbb{C}$에 대하여
$$
\operatorname{Flx}_u = \frac{1}{2\sigma\rho_0}\operatorname{Im}\bigl(\overline{u}\operatorname{grad} u\bigr)
$$
로 정한 $\operatorname{Flx}_u : \Omega \to \mathbb{R}^n$을 $u$의 **평균 에너지 흐름**이라 한다. 다음이 성립한다.

1. (**한 주기의 평균**) $V = \dfrac{1}{i\sigma\rho_0}\operatorname{grad} u$라 하고 $p = \operatorname{Re}(u\exp(-i\sigma t))$, $v = \operatorname{Re}(V\exp(-i\sigma t))$로 두면 $\Omega$의 모든 점에서
   $$
   \begin{aligned}
   &\frac{\sigma}{2\pi}\int_0^{2\pi/\sigma}p(x, t)\,v(x, t)\,dt \\
   &\quad = \operatorname{Flx}_u(x)
   \end{aligned}
   $$
   이다. 적분은 성분마다 한다.
2. (**보존**)
   - (i) $\Omega$에서 $-\operatorname{lap} u - k^2u = f$이면
     $$
     \begin{aligned}
     &\operatorname{div}\operatorname{Im}\bigl(\overline{u}\operatorname{grad} u\bigr) \\
     &\quad = -\operatorname{Im}(\overline{u}f)
     \end{aligned}
     $$
     이다.
   - (ii) $G$가 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]이고, $u : G \to \mathbb{C}$의 실수부와 허수부가 $C^2(G) \cap C^1(\overline{G})$의 원소이며 $-\operatorname{lap} u - k^2u = f$이고 $\operatorname{Im}(\overline{u}f)$가 $G$에서 절대적분가능하다고 하자. $\nu$가 $G$의 바깥쪽 단위법벡터이면
     $$
     \begin{aligned}
     &\int_{\partial G}\operatorname{Im}(\overline{u}\,\partial_\nu u)\,d\sigma \\
     &\quad = -\int_G\operatorname{Im}(\overline{u}f)
     \end{aligned}
     $$
     이다. 특히 $f = 0$이면 왼쪽은 $0$이다.
   - (iii) $0 \le R_1 < R_2 \le \infty$이고 $u$가 $\{x : R_1 < \lVert x \rVert < R_2\}$에서 $\operatorname{lap} u + k^2u = 0$의 해이면
     $$
     \begin{aligned}
     &\int_{\lVert x \rVert = r}\operatorname{Im}(\overline{u}\,\partial_ru)\,d\sigma \\
     &\qquad (R_1 < r < R_2)
     \end{aligned}
     $$
     는 $r$와 상관없이 같다. $\partial_ru(x) = \langle \operatorname{grad} u(x), \frac{x}{\lVert x \rVert} \rangle$이다.
3. (**벽에서**) $u$와 $\operatorname{grad} u$가 경계의 점까지 연속이고 $\nu$가 $\Omega$의 바깥쪽을 향하면, 부드러운 벽과 단단한 벽의 점에서 $\operatorname{Im}(\overline{u}\,\partial_\nu u) = 0$이고 임피던스 조건이 성립하는 점에서
   $$
   \operatorname{Im}(\overline{u}\,\partial_\nu u) = k\operatorname{Re}\beta\,|u|^2 \ge 0
   $$
   이다.
4. (**파동마다 나르는 양**) $a$, $b$는 복소수이다.
   - (i) $u(x) = a\exp(ik\langle x, \xi \rangle)$, $\lVert \xi \rVert = 1$이면 $\operatorname{Flx}_u = \dfrac{|a|^2}{2\rho_0c}\,\xi$이다.
   - (ii) $n = 1$이고 $u(x) = a\exp(ikx) + b\exp(-ikx)$이면 $\operatorname{Flx}_u = \dfrac{|a|^2 - |b|^2}{2\rho_0c}$이다.
   - (iii) $u$가 실수값 함수의 복소수배이면 $\operatorname{Flx}_u = 0$이다.
   - (iv) $n \ge 2$, $s > 1$이고 $u(x) = a\exp\bigl(iksx_1 - k\sqrt{s^2 - 1}\,x_2\bigr)$이면
     $$
     \begin{aligned}
     &\operatorname{Flx}_u(x) = \frac{s|a|^2}{2\rho_0c} \\
     &\quad \cdot \exp\bigl(-2k\sqrt{s^2 - 1}\,x_2\bigr)\,e_1
     \end{aligned}
     $$
     이다. $e_1$은 첫째 표준기저벡터이다.
:::

:::english
Let $n$ be a natural number, $\Omega$ a nonempty open subset of $\mathbb{R}^n$, $c, \sigma, \rho_0 > 0$ and $k = \frac{\sigma}{c}$. Complex amplitudes and wall conditions are those of the entry on time-harmonic waves. The bar in $\overline{u}$ is the complex conjugate, and the $d\sigma$ of surface integrals has nothing to do with the frequency $\sigma$. For twice continuously differentiable $u : \Omega \to \mathbb{C}$ define the **mean energy flux** $\operatorname{Flx}_u : \Omega \to \mathbb{R}^n$ by
$$
\operatorname{Flx}_u = \frac{1}{2\sigma\rho_0}\operatorname{Im}\bigl(\overline{u}\operatorname{grad} u\bigr).
$$

1. (**Average over a period**) With $V = \dfrac{1}{i\sigma\rho_0}\operatorname{grad} u$, $p = \operatorname{Re}(u\exp(-i\sigma t))$ and $v = \operatorname{Re}(V\exp(-i\sigma t))$, at every point of $\Omega$
   $$
   \begin{aligned}
   &\frac{\sigma}{2\pi}\int_0^{2\pi/\sigma}p(x, t)\,v(x, t)\,dt \\
   &\quad = \operatorname{Flx}_u(x),
   \end{aligned}
   $$
   the integral being taken componentwise.
2. (**Conservation**)
   - (i) If $-\operatorname{lap} u - k^2u = f$ in $\Omega$, then
     $$
     \begin{aligned}
     &\operatorname{div}\operatorname{Im}\bigl(\overline{u}\operatorname{grad} u\bigr) \\
     &\quad = -\operatorname{Im}(\overline{u}f).
     \end{aligned}
     $$
   - (ii) Let $G$ be a bounded open set with smooth boundary and outward unit normal $\nu$, let the real and imaginary parts of $u : G \to \mathbb{C}$ lie in $C^2(G) \cap C^1(\overline{G})$, let $-\operatorname{lap} u - k^2u = f$, and let $\operatorname{Im}(\overline{u}f)$ be absolutely integrable on $G$. Then
     $$
     \begin{aligned}
     &\int_{\partial G}\operatorname{Im}(\overline{u}\,\partial_\nu u)\,d\sigma \\
     &\quad = -\int_G\operatorname{Im}(\overline{u}f).
     \end{aligned}
     $$
     In particular the left side is $0$ when $f = 0$.
   - (iii) If $0 \le R_1 < R_2 \le \infty$ and $u$ solves $\operatorname{lap} u + k^2u = 0$ for $R_1 < \lVert x \rVert < R_2$, then
     $$
     \begin{aligned}
     &\int_{\lVert x \rVert = r}\operatorname{Im}(\overline{u}\,\partial_ru)\,d\sigma \\
     &\qquad (R_1 < r < R_2)
     \end{aligned}
     $$
     does not depend on $r$. Here $\partial_ru(x) = \langle \operatorname{grad} u(x), \frac{x}{\lVert x \rVert} \rangle$.
3. (**At a wall**) Let $u$ and $\operatorname{grad} u$ be continuous up to a boundary point and let $\nu$ point out of $\Omega$. At a sound-soft or sound-hard point $\operatorname{Im}(\overline{u}\,\partial_\nu u) = 0$, and where the impedance condition holds
   $$
   \operatorname{Im}(\overline{u}\,\partial_\nu u) = k\operatorname{Re}\beta\,|u|^2 \ge 0 .
   $$
4. (**What each wave carries**) Let $a$, $b$ be complex numbers.
   - (i) If $u(x) = a\exp(ik\langle x, \xi \rangle)$ with $\lVert \xi \rVert = 1$, then $\operatorname{Flx}_u = \dfrac{|a|^2}{2\rho_0c}\,\xi$.
   - (ii) If $n = 1$ and $u(x) = a\exp(ikx) + b\exp(-ikx)$, then $\operatorname{Flx}_u = \dfrac{|a|^2 - |b|^2}{2\rho_0c}$.
   - (iii) If $u$ is a complex multiple of a real-valued function, then $\operatorname{Flx}_u = 0$.
   - (iv) If $n \ge 2$, $s > 1$ and $u(x) = a\exp\bigl(iksx_1 - k\sqrt{s^2 - 1}\,x_2\bigr)$, then
     $$
     \begin{aligned}
     &\operatorname{Flx}_u(x) = \frac{s|a|^2}{2\rho_0c} \\
     &\quad \cdot \exp\bigl(-2k\sqrt{s^2 - 1}\,x_2\bigr)\,e_1,
     \end{aligned}
     $$
     where $e_1$ is the first standard basis vector.
:::

## 직관

소리가 벽을 밀 때 단위 시간에 단위 넓이에서 하는 일은 압력에 속도를 곱한 것입니다. 두 양이 모두 진동하므로 이 곱은 양수와 음수를 오갈 수 있고, 오래 보면 평균만 남습니다. 압력과 속도가 같은 박자로 떨면 평균이 크고, 박자가 주기의 $\frac{1}{4}$만큼 어긋나면 밀었다가 되밀려 평균이 $0$입니다. $\operatorname{Im}(\overline{u}\operatorname{grad} u)$는 이 박자의 어긋남을 셈한 것입니다.

$u = |u|\exp(i\theta)$로 적을 수 있는 곳에서는 $\operatorname{Im}(\overline{u}\operatorname{grad} u) = |u|^2\operatorname{grad}\theta$입니다. 에너지는 위상이 늘어나는 쪽으로 흐릅니다. 제자리에서 오르내리는 정상파는 위상이 곳에 따라 흐르지 않으므로 아무리 세게 떨어도 에너지를 나르지 않습니다.

원천이 없으면 흘러 들어온 만큼 흘러 나갑니다. 그래서 물체를 둘러싼 구면을 지나는 양은 구면을 키워도 같습니다. 이 보존이 바깥 문제의 유일성과 산란 단면적의 계산에서 중심이 되는 사실입니다. (3)의 부호는 임피던스 조건에서 $\operatorname{Re}\beta \ge 0$을 요구한 까닭입니다. 벽은 에너지를 받기만 하고 내지는 않습니다.

## 증명

:::idea
(1)은 $\operatorname{Re} A\operatorname{Re} B = \frac{1}{2}\operatorname{Re}(A\overline{B}) + \frac{1}{2}\operatorname{Re}(AB)$에서 둘째 항이 한 주기 평균에서 사라지는 것이다. (2)는 발산을 계산해 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]을 쓴다.
:::

:::hint
$\operatorname{div}(\overline{u}\operatorname{grad} u) = \lVert \operatorname{grad}\operatorname{Re} u \rVert^2 + \lVert \operatorname{grad}\operatorname{Im} u \rVert^2 + \overline{u}\operatorname{lap} u$의 앞의 두 항은 실수이다.
:::

:::proof
**(1).** $A = u(x)$, $B$를 $V(x)$의 한 성분이라 하자. $\operatorname{Re} z\operatorname{Re} z' = \frac{1}{2}\operatorname{Re}(z\overline{z'}) + \frac{1}{2}\operatorname{Re}(zz')$이므로
$$
\begin{aligned}
&\operatorname{Re}(A\exp(-i\sigma t))\operatorname{Re}(B\exp(-i\sigma t)) \\
&\ = \frac{1}{2}\operatorname{Re}(A\overline{B}) \\
&\qquad + \frac{1}{2}\operatorname{Re}\bigl(AB\exp(-2i\sigma t)\bigr)
\end{aligned}
$$
이다. 둘째 항을 한 주기에서 적분하면 $0$이다([[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (4)의 (i)). 따라서 평균은 $\frac{1}{2}\operatorname{Re}(u\overline{V})$이다. $\frac{1}{\overline{i\sigma\rho_0}} = \frac{i}{\sigma\rho_0}$이고 $\operatorname{Re}(iz) = -\operatorname{Im} z = \operatorname{Im}\overline{z}$이므로
$$
\begin{aligned}
\frac{1}{2}\operatorname{Re}(u\overline{V}) &= \frac{1}{2\sigma\rho_0}\operatorname{Re}\bigl(iu\,\overline{\operatorname{grad} u}\bigr) \\
&= \frac{1}{2\sigma\rho_0}\operatorname{Im}\bigl(\overline{u}\operatorname{grad} u\bigr)
\end{aligned}
$$
이다.

**(2).** $u_1 = \operatorname{Re} u$, $u_2 = \operatorname{Im} u$로 쓰면
$$
\begin{aligned}
&\operatorname{div}(\overline{u}\operatorname{grad} u) \\
&\ = \sum_{j=1}^{n}\partial_j\overline{u}\,\partial_ju + \overline{u}\operatorname{lap} u \\
&\ = \lVert \operatorname{grad} u_1 \rVert^2 + \lVert \operatorname{grad} u_2 \rVert^2 \\
&\qquad - k^2|u|^2 - \overline{u}f
\end{aligned}
$$
이고 허수부를 취하면 (i)이다. (ii)의 가정에서 $X = \operatorname{Im}(\overline{u}\operatorname{grad} u) = u_1\operatorname{grad} u_2 - u_2\operatorname{grad} u_1$은 $\overline{G}$에서 연속이고 $G$에서 연속미분가능하며 $\langle X, \nu \rangle = \operatorname{Im}(\overline{u}\,\partial_\nu u)$이다. 발산 정리의 (1)을 쓰면 (ii)이다.

(iii)에서 $R_1 < r < r' < R_2$이면 $G = B(0, r') - C(0, r)$은 경계가 매끄러운 유계 열린집합이고 바깥쪽 단위법벡터는 $\lVert x \rVert = r'$에서 $\frac{x}{\lVert x \rVert}$, $\lVert x \rVert = r$에서 $-\frac{x}{\lVert x \rVert}$이다([[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]의 (5)). 경계 위의 적분은 두 구면 위의 적분의 합이므로([[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 (3)의 (iii)) (ii)에 의해 두 구면에서의 값은 같다.

**(3).** $u = 0$이거나 $\partial_\nu u = 0$이면 분명하다. $\partial_\nu u = ik\beta u$이면 $\overline{u}\,\partial_\nu u = ik\beta|u|^2$이고 그 허수부는 $k\operatorname{Re}\beta\,|u|^2$이다.

**(4).** (i)에서 $\overline{u}\operatorname{grad} u = ik|a|^2\xi$이고 $\frac{k}{2\sigma\rho_0} = \frac{1}{2\rho_0c}$이다. (ii)에서
$$
\begin{aligned}
\overline{u}u' &= ik\bigl(|a|^2 - |b|^2 \\
&\quad + a\overline{b}\exp(2ikx) \\
&\quad - \overline{a\overline{b}\exp(2ikx)}\bigr)
\end{aligned}
$$
이고 뒤의 두 항의 차는 순허수이므로 $ik$를 곱하면 실수이다. 따라서 허수부는 $k(|a|^2 - |b|^2)$이다. (iii)에서 $u = zg$이고 $g$가 실수값이면 $\overline{u}\operatorname{grad} u = |z|^2g\operatorname{grad} g$는 실수이다. (iv)에서 $|u|^2 = |a|^2\exp(-2k\sqrt{s^2 - 1}\,x_2)$이고 $\operatorname{grad} u = u\,(iks\,e_1 - k\sqrt{s^2 - 1}\,e_2)$이므로 $\operatorname{Im}(\overline{u}\operatorname{grad} u) = ks|u|^2e_1$이다.
:::

## 예시와 반례

:::example[귀에 들리는 소리가 나르는 에너지]
공기에서 $\rho_0 = 1.2$ kg/m³, $c = 340$ m/s로 잡으면 $\rho_0c = 408$입니다. 압력의 진폭이 $|a| = 1$ Pa인 평면파는 (4)의 (i)에 의해 $1$ m²마다 매초 $\frac{1}{2 \cdot 408} \approx 0.00123$ J을 나릅니다. 꽤 시끄러운 소리이지만 전구 하나의 에너지에 견주면 아주 작습니다. 진폭이 절반이면 나르는 에너지는 $\frac{1}{4}$입니다.
:::

:::example[한 점에서 퍼지는 파동]
$n = 3$이고 $u(x) = \frac{\exp(ikr)}{4\pi r}$($r = \lVert x \rVert > 0$)이라 합시다. $\partial_ru = \bigl(ik - \frac{1}{r}\bigr)u$이므로 $\operatorname{Im}(\overline{u}\,\partial_ru) = k|u|^2 = \frac{k}{16\pi^2r^2}$이고, 구면의 넓이 $4\pi r^2$을 곱하면 어느 $r$에서나 $\frac{k}{4\pi}$입니다. (2)의 (iii)이 말한 대로 반지름과 상관없고, 양수이므로 에너지는 바깥으로 나갑니다. 켤레를 쓰면 $-\frac{k}{4\pi}$가 됩니다.
:::

:::counterexample[크게 떨어도 나르는 것이 없을 수 있다]
$n = 1$이고 $u(x) = 100\sin(kx)$이면 $a = -50i$, $b = 50i$이므로 (4)의 (ii)에 의해 $\operatorname{Flx}_u = 0$입니다. 압력은 크게 오르내리지만 오른쪽으로 가는 파동과 왼쪽으로 가는 파동이 나르는 양이 같아 서로 지워집니다. 진폭의 크기만으로 에너지의 흐름을 알 수는 없습니다.
:::

:::counterexample[겹친 파동의 흐름은 더하면 안 된다]
평면에서 $u = \exp(ikx_1) + \exp(ikx_2)$라 하면 두 파동의 흐름의 합은 $\frac{1}{2\rho_0c}(e_1 + e_2)$입니다. 그러나 원점에서 $\overline{u} = 2$, $\operatorname{grad} u = ik(e_1 + e_2)$이므로 $\operatorname{Flx}_u(0) = \frac{1}{\rho_0c}(e_1 + e_2)$로 두 배이고, $x = \bigl(\frac{\pi}{k}, 0\bigr)$에서는 $u = 0$이므로 $0$입니다. 흐름은 $u$의 제곱의 꼴이라 겹친 파동 사이의 간섭이 나타납니다. (4)의 (ii)에서 단순히 뺄 수 있었던 것은 간섭하는 항이 실수였기 때문입니다.
:::

## 확인 질문

:::check[(2)의 (ii)에서 $f$가 실수값이고 $u$도 실수값이면 경계를 지나는 양은 얼마인가요?]
$\operatorname{Im}(\overline{u}f) = 0$이므로 $0$입니다. (4)의 (iii)과도 맞습니다. 원천이 있어도 정상파만 만들면 평균으로 내보내는 에너지가 없습니다.
:::

:::check[소멸파는 줄어드는 쪽으로 에너지를 나르나요?]
아닙니다. (4)의 (iv)에서 흐름은 $e_1$ 방향뿐이고 $x_2$ 방향의 성분은 $0$입니다. 줄어드는 것은 에너지가 그쪽으로 새기 때문이 아닙니다.
:::
