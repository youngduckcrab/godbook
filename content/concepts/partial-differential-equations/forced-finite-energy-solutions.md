---
title: 외력을 받는 유한 에너지 해와 공명
title_en: Forced Finite Energy Solutions, Damping and Resonance
aliases: [외력이 있는 파동방정식, 감쇠 파동방정식의 에너지 감소, 유계인 영역의 공명, forced wave equation, damped wave equation, exponential decay of the energy, resonance]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35L20", "35B40", "35B34"]
level: grad
summary: "유계 열린집합에서 시각에 연속으로 따르는 𝐋² 값의 외력을 받는 파동방정식에는 유한 에너지 해가 정확히 하나 있고, 에너지의 제곱근은 외력의 노름의 적분만큼만 늘 수 있다. 감쇠가 있으면 에너지가 지수적으로 줄고, 외력이 고유진동수로 흔들며 그 고유공간의 성분을 가지면 에너지가 유계가 아니다."
requires: [finite-energy-solutions-of-the-wave-equation, dirichlet-eigenvalues-of-a-bounded-open-set, eigenvalues-of-a-compactly-embedded-form, orthonormal-basis-of-a-hilbert-space, orthogonal-decomposition-of-a-hilbert-space, integral-of-a-banach-valued-function, linear-equation-of-order-n, uniform-convergence-and-integral, uniform-limit-of-continuous-maps, fundamental-theorem-of-calculus-second-form, square-integrable-functions-on-an-open-set, derivative-and-monotonicity, forced-string-and-resonance, oriented-integral, derivative]
proof: full
sources:
  - ref: zuazua-exact-controllability-wave-equation
    loc: "1.2절 The Stabilization Problem, 식 (1.13)–(1.21) (pp.5–6); 5.1절의 식 (5.1)–(5.3) (p.69), 5.2절 Theorem 5.1 (p.70–71), Theorem 5.3 의 (i) (p.74)"
    checked: original
    note: "1.2절은 감쇠항 a(x)y′ 의 계수가 두 양수 사이에 있을 때, 에너지에 ε∫yy′ 을 더한 양을 미분해 에너지가 지수적으로 준다는 것을 보인다. (3)의 (ii)의 증명은 같은 양을 계수마다 쓴다. 5장은 경계가 C² 인 유계 영역에서 감쇠항 g(y′) 이 있는 방정식의 에너지가 줄어드는 비율을 다룬다. Theorem 5.3 의 (i)은 감쇠항이 원점 근처에서 일차함수로 위아래에서 눌리고 먼 곳에서 (5.31), (5.33)의 조건을 만족하는 경우에 에너지가 지수적으로 준다는 것이고, (3)의 감쇠항 2κy′ 이 여기에 든다. (3)의 진술은 줄어드는 비율을 κ 와 첫 고유진동수의 식으로 적으며, 그 상수는 이 사이트에서 계산했다."
  - ref: jakobsen-introduction-to-pdes
    loc: "10.4절, 식 (377)–(379) (p.150); 10.4.1절 Hyperbolic equations, 식 (381)–(388) (pp.151–152)"
    checked: original
    note: "(1)의 계수의 식은 (379)에서 경계의 항을 뺀 것과 같다. 10.4.1절은 고유함수 모양의 외력이 그 고유진동수로 진동하면 해의 진폭이 시각에 비례해 커지는 공명을 계산한다. (4)는 외력의 모양이 일반의 원소인 경우를 에너지로 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$c$, $\Omega$, $(\lambda_k)$, $(e_k)$, $\omega_k = c\sqrt{\lambda_k}$, $I$, $h : I \to \mathbf{L}^2(\Omega)$와 유한 에너지 해, $\dot{u}$, 초깃값, 에너지 $\mathfrak{E}$는 [[finite-energy-solutions-of-the-wave-equation|유한 에너지 해]]의 것이다. 곧 $\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 유계 열린집합이고, $I$는 $0$을 원소로 갖고 점을 둘 이상 갖는 구간이며, $h$는 연속이다. $f \in \mathbf{H}^1_0(\Omega)$, $g \in \mathbf{L}^2(\Omega)$이고
$$
\begin{gathered}
a_k = \langle f, e_k \rangle, \quad b_k = \langle g, e_k \rangle, \\
h_k(t) = \langle h(t), e_k \rangle
\end{gathered}
$$
로 쓴다. 적분은 [[oriented-integral|방향 있는 적분]]이므로 $t < 0$이어도 된다.

**감쇠가 있는 방정식.** $\kappa \ge 0$이라 하자. 사상 $u : \mathbb{R} \to \mathbf{H}^1_0(\Omega)$가
$$
\partial_t\partial_tu = c^2\operatorname{lap}u - 2\kappa\,\partial_tu
$$
의 유한 에너지 해라는 것은, 유한 에너지 해의 정의에서 $I = \mathbb{R}$로 두고 (다)의 도함수의 식을 $-c^2\langle \mathsf{D}v, \mathsf{D}u(t) \rangle - 2\kappa\langle v, \dot{u}(t) \rangle$로 바꾼 것이 성립한다는 뜻이다. $\kappa = 0$이면 $h = 0$인 앞의 정의와 같다.

다음이 성립한다.

1. (**존재와 유일성**) 초깃값이 $(f, g)$인 $\partial_t\partial_tu = c^2\operatorname{lap}u + h$의 유한 에너지 해 $u : I \to \mathbf{H}^1_0(\Omega)$가 정확히 하나 있다. 그 계수 $y_k(t) = \langle u(t), e_k \rangle$는
   $$
   \begin{aligned}
   &y_k(t) = a_k\cos(\omega_kt) \\
   &\quad + \frac{b_k}{\omega_k}\sin(\omega_kt) \\
   &\quad + \frac{1}{\omega_k}\int_0^t\sin(\omega_k(t - s)) \\
   &\qquad\qquad \cdot h_k(s)\,ds
   \end{aligned}
   $$
   이다.
2. (**에너지**) (1)의 $u$의 에너지 $\mathfrak{E}$는 $I$에서 미분가능하고
   $$
   \mathfrak{E}'(t) = \langle h(t), \dot{u}(t) \rangle
   $$
   이며, 모든 $t \in I$에서
   $$
   \begin{aligned}
   &\sqrt{\mathfrak{E}(t)} \le \sqrt{\mathfrak{E}(0)} \\
   &\qquad + \frac{1}{\sqrt{2}}\Bigl|\int_0^t\lVert h(s) \rVert\,ds\Bigr|
   \end{aligned}
   $$
   이다.
3. (**감쇠**) $\kappa \ge 0$이라 하자.
   - (i) 감쇠가 있는 방정식의 초깃값이 $(f, g)$인 유한 에너지 해 $u$가 정확히 하나 있다. 그 에너지는 미분가능하고 $\mathfrak{E}'(t) = -2\kappa\lVert \dot{u}(t) \rVert^2$이다.
   - (ii) $\kappa > 0$이면
     $$
     \varepsilon = \min\Bigl\{\frac{\omega_1}{2},\ \frac{4\kappa\,\omega_1^2}{3\omega_1^2 + 4\kappa^2}\Bigr\}
     $$
     으로 둘 때 모든 $t \ge 0$에서
     $$
     \mathfrak{E}(t) \le 3\exp\Bigl(-\frac{2\varepsilon t}{3}\Bigr)\mathfrak{E}(0)
     $$
     이다. $\varepsilon > 0$은 $\kappa$와 $\omega_1 = c\sqrt{\lambda_1}$만으로 정해진다.
4. (**공명**) $\omega \ge 0$, $\varphi \in \mathbf{L}^2(\Omega)$이고 $h(t) = \cos(\omega t)\,\varphi$, $I = \mathbb{R}$, $f = g = 0$이라 하자. $\varphi_k = \langle \varphi, e_k \rangle$로 쓴다.
   - (i) $\omega_k \ne \omega$이면
     $$
     \begin{aligned}
     &y_k(t) = \frac{\varphi_k}{\omega_k^2 - \omega^2} \\
     &\quad \cdot \bigl(\cos(\omega t) - \cos(\omega_kt)\bigr)
     \end{aligned}
     $$
     이고, $\omega_k = \omega$이면 $y_k(t) = \frac{\varphi_k}{2\omega}\,t\sin(\omega t)$이다.
   - (ii) $\omega^2 = c^2\lambda$인 디리클레 고윳값 $\lambda$가 있고 $\varphi$의 $E_\lambda(\Omega)$로의 [[orthogonal-decomposition-of-a-hilbert-space|직교사영]] $\varphi_{(\lambda)}$가 $0$이 아니라 하자. 그러면 $u(t)$의 $E_\lambda(\Omega)$로의 직교사영은
     $$
     \frac{t\sin(\omega t)}{2\omega}\,\varphi_{(\lambda)}
     $$
     이고, $\mathfrak{E}$는 $\{t : t \ge 0\}$에서 유계가 아니다.
   - (iii) (ii)의 가정이 성립하지 않는다고 하자. $\varphi = 0$이면 $u = 0$이다. $\varphi \ne 0$이면 $\varphi_k \ne 0$인 $k$ 전체에서 $|\omega_k - \omega|$의 최솟값 $\delta$가 있고 $\delta > 0$이며, 모든 실수 $t$에서
     $$
     \mathfrak{E}(t) \le \frac{5}{2\delta^2}\lVert \varphi \rVert^2
     $$
     이다.
:::

:::english
Let $c$, $\Omega$, $(\lambda_k)$, $(e_k)$, $\omega_k = c\sqrt{\lambda_k}$, $I$, $h : I \to \mathbf{L}^2(\Omega)$, finite energy solutions, $\dot{u}$, initial values and the energy $\mathfrak{E}$ be as in the theorem on finite energy solutions: $\Omega$ is a non-empty bounded open subset of $\mathbb{R}^n$, $I$ is an interval with at least two points that contains $0$, and $h$ is continuous. Let $f \in \mathbf{H}^1_0(\Omega)$, $g \in \mathbf{L}^2(\Omega)$ and
$$
\begin{gathered}
a_k = \langle f, e_k \rangle, \quad b_k = \langle g, e_k \rangle, \\
h_k(t) = \langle h(t), e_k \rangle.
\end{gathered}
$$
Integrals are oriented, so $t < 0$ is allowed.

**The damped equation.** Let $\kappa \ge 0$. A map $u : \mathbb{R} \to \mathbf{H}^1_0(\Omega)$ is a finite energy solution of
$$
\partial_t\partial_tu = c^2\operatorname{lap}u - 2\kappa\,\partial_tu
$$
if it satisfies the definition of a finite energy solution with $I = \mathbb{R}$ and with the derivative in (C) replaced by $-c^2\langle \mathsf{D}v, \mathsf{D}u(t) \rangle - 2\kappa\langle v, \dot{u}(t) \rangle$. For $\kappa = 0$ this is the earlier definition with $h = 0$.

1. (**Existence and uniqueness**) There is exactly one finite energy solution $u : I \to \mathbf{H}^1_0(\Omega)$ of $\partial_t\partial_tu = c^2\operatorname{lap}u + h$ with initial value $(f, g)$. Its coefficients $y_k(t) = \langle u(t), e_k \rangle$ are
   $$
   \begin{aligned}
   &y_k(t) = a_k\cos(\omega_kt) \\
   &\quad + \frac{b_k}{\omega_k}\sin(\omega_kt) \\
   &\quad + \frac{1}{\omega_k}\int_0^t\sin(\omega_k(t - s)) \\
   &\qquad\qquad \cdot h_k(s)\,ds.
   \end{aligned}
   $$
2. (**Energy**) The energy $\mathfrak{E}$ of the $u$ of (1) is differentiable on $I$ with
   $$
   \mathfrak{E}'(t) = \langle h(t), \dot{u}(t) \rangle,
   $$
   and for every $t \in I$
   $$
   \begin{aligned}
   &\sqrt{\mathfrak{E}(t)} \le \sqrt{\mathfrak{E}(0)} \\
   &\qquad + \frac{1}{\sqrt{2}}\Bigl|\int_0^t\lVert h(s) \rVert\,ds\Bigr|.
   \end{aligned}
   $$
3. (**Damping**) Let $\kappa \ge 0$.
   - (i) The damped equation has exactly one finite energy solution $u$ with initial value $(f, g)$. Its energy is differentiable and $\mathfrak{E}'(t) = -2\kappa\lVert \dot{u}(t) \rVert^2$.
   - (ii) If $\kappa > 0$ and
     $$
     \varepsilon = \min\Bigl\{\frac{\omega_1}{2},\ \frac{4\kappa\,\omega_1^2}{3\omega_1^2 + 4\kappa^2}\Bigr\},
     $$
     then for every $t \ge 0$
     $$
     \mathfrak{E}(t) \le 3\exp\Bigl(-\frac{2\varepsilon t}{3}\Bigr)\mathfrak{E}(0).
     $$
     The number $\varepsilon > 0$ is determined by $\kappa$ and $\omega_1 = c\sqrt{\lambda_1}$ alone.
4. (**Resonance**) Let $\omega \ge 0$, $\varphi \in \mathbf{L}^2(\Omega)$, $h(t) = \cos(\omega t)\,\varphi$, $I = \mathbb{R}$ and $f = g = 0$, and write $\varphi_k = \langle \varphi, e_k \rangle$.
   - (i) If $\omega_k \ne \omega$, then
     $$
     \begin{aligned}
     &y_k(t) = \frac{\varphi_k}{\omega_k^2 - \omega^2} \\
     &\quad \cdot \bigl(\cos(\omega t) - \cos(\omega_kt)\bigr),
     \end{aligned}
     $$
     and if $\omega_k = \omega$, then $y_k(t) = \frac{\varphi_k}{2\omega}\,t\sin(\omega t)$.
   - (ii) Suppose that there is a Dirichlet eigenvalue $\lambda$ with $\omega^2 = c^2\lambda$ and that the orthogonal projection $\varphi_{(\lambda)}$ of $\varphi$ onto $E_\lambda(\Omega)$ is not $0$. Then the orthogonal projection of $u(t)$ onto $E_\lambda(\Omega)$ is
     $$
     \frac{t\sin(\omega t)}{2\omega}\,\varphi_{(\lambda)},
     $$
     and $\mathfrak{E}$ is unbounded on $\{t : t \ge 0\}$.
   - (iii) Suppose that the hypothesis of (ii) fails. If $\varphi = 0$, then $u = 0$. If $\varphi \ne 0$, then $|\omega_k - \omega|$ has a minimum $\delta$ over all $k$ with $\varphi_k \ne 0$, $\delta > 0$, and for every real $t$
     $$
     \mathfrak{E}(t) \le \frac{5}{2\delta^2}\lVert \varphi \rVert^2.
     $$
:::

## 직관

그네를 밀 때를 생각합시다. 그네의 박자에 맞추어 밀면 조금씩 밀어도 점점 높이 올라가고, 박자가 어긋나면 어느 높이를 넘지 못합니다. 유계인 영역의 파동은 박자가 저마다 다른 그네 $e_1, e_2, \dots$가 셀 수 있게 많이 모인 것입니다. 외력 $h$는 모든 그네를 한꺼번에 밀지만, $k$번째 그네가 받는 힘은 $h$의 $k$번째 계수뿐입니다.

그래서 (4)에서 에너지가 끝없이 커지려면 두 가지가 모두 필요합니다. 외력의 박자 $\omega$가 어떤 $\omega_k$와 같아야 하고, 외력이 그 그네를 실제로 밀어야 합니다. 그네가 아무리 많아도 $\omega_k$는 무한히 커지므로 $\omega$ 가까이에는 유한 개뿐입니다. 박자가 어긋난 그네들과의 거리 $\delta$가 양수로 남는 까닭입니다.

(2)는 일과 에너지의 관계입니다. 외력이 단위 시간에 하는 일은 힘과 속도의 내적이고, 속도는 에너지의 제곱근으로 눌립니다. 그래서 에너지 자체가 아니라 그 제곱근이 힘의 크기를 더한 만큼만 늘어납니다.

감쇠에서는 에너지의 도함수 $-2\kappa\lVert \dot{u} \rVert^2$이 속도가 $0$인 순간에 $0$이 됩니다. 이 식만으로는 에너지가 일정한 비율로 준다고 말할 수 없습니다. 모양과 속도의 곱을 조금 섞은 양을 쓰면 그 순간에도 줄어듭니다.

## 증명

:::idea
계수마다 상미분방정식을 풀고 꼬리가 콤팩트인 시간 구간에서 고르게 작다는 것을 보입니다. 외력의 꼬리가 고르게 작은 것은 $h$가 콤팩트 구간에서 고르게 연속이기 때문입니다. 감쇠에서는 $\frac{1}{2}(y'^2 + \omega_k^2y^2) + \varepsilon yy'$이 모든 $k$에서 같은 비율로 주는 $\varepsilon$을 고릅니다.
:::

:::hint
구간 $[0, t]$를 잘게 나누어 나누는 점 $\tau_1, \dots, \tau_q$에서만 꼬리를 작게 만드십시오. 나머지 시각의 $h$는 이 가운데 하나와 가깝습니다.
:::

:::hint
(3)의 (ii)에서 $2\kappa\varepsilon|yy'| \le \frac{\varepsilon}{2}\omega^2y^2 + \frac{2\kappa^2\varepsilon}{\omega^2}y'^2$을 쓰십시오.
:::

:::proof
유한 에너지 해의 항목의 (1)의 (i)을 "계수의 방정식"이라 하고, [[eigenvalues-of-a-compactly-embedded-form|콤팩트하게 들어가는 공간의 고윳값]]을 [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (1)로 $\mathbf{H}^1_0(\Omega)$에 쓴 것을 "고윳값 정리"라 한다.

**고른 꼬리와 급수로 만든 해.** 다음을 먼저 보인다. $T \subseteq \mathbb{R}$가 점을 둘 이상 갖는 구간이고, $z_k : T \to \mathbb{R}$가 연속미분가능하며, $T$에 포함되는 모든 닫힌구간 $S$에서
$$
r_N(S) = \sup_{t \in S}\sum_{k>N}\bigl(\omega_k^2z_k(t)^2 + z_k'(t)^2\bigr)
$$
이 모든 $N \ge 0$에서 유한하고 $N$이 커지면 $0$으로 수렴한다고 하자. 그러면

- (A) $z(t) = \sum_kz_k(t)e_k$는 $\mathbf{H}^1$의 노름으로, $p(t) = \sum_kz_k'(t)e_k$는 $\mathbf{L}^2$의 노름으로 수렴하고, $z$는 유한 에너지 해의 정의의 (가)와 (나)를 $\dot{z} = p$로 만족한다.
- (B) $\mathfrak{E}_N(t) = \frac{1}{2}\sum_{k \le N}(\omega_k^2z_k(t)^2 + z_k'(t)^2)$은 $S$에서 $z$의 에너지로 고르게 수렴한다.

(A)의 수렴은 고윳값 정리의 (4)의 (i)과 [[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]]의 (3)이다. $N$번째까지의 부분합을 $z_N$, $p_N$이라 하면 고윳값 정리의 (3)에 의해 $S$에서 $c^2\lVert \mathsf{D}(z - z_N) \rVert^2 \le r_N(S)$이고 $\lVert p - p_N \rVert^2 \le r_N(S)$이다. $z_N$과 $p_N$은 연속이므로 [[uniform-limit-of-continuous-maps|연속 사상의 고른 극한]]에 의해 $z$와 $p$도 $S$에서 연속이다. [[integral-of-a-banach-valued-function|바나흐 공간 값 함수의 적분]]의 (3)의 (ii)에 의해 $s < t$인 $s, t \in S$에서 $z_N(t) - z_N(s) = \int_s^tp_N$이고, 극한을 취하면 그 항목의 (2)의 (ii)에 의해 $z(t) - z(s) = \int_s^tp$이며, (3)의 (i)에 의해 (나)가 성립한다. (B)는 $0 \le \mathfrak{E} - \mathfrak{E}_N \le \frac{1}{2}r_N(S)$에서 나온다.

**외력의 고른 꼬리.** $S \subseteq I$가 닫힌구간이면 $\rho_N(S) = \sup_{s \in S}\bigl(\sum_{k>N}h_k(s)^2\bigr)^{1/2}$은 $N$이 커지면 $0$으로 수렴한다. $\eta > 0$이라 하자. $h$는 콤팩트인 $S$에서 고르게 연속이므로, $S$의 점 $\tau_1, \dots, \tau_q$가 있어 모든 $s \in S$에서 $\lVert h(s) - h(\tau_i) \rVert < \eta$인 $i$가 있다. $\sum_kh_k(\tau_i)^2 = \lVert h(\tau_i) \rVert^2 < \infty$이므로 $N_0$이 있어 $N \ge N_0$이면 모든 $i$에서 $(\sum_{k>N}h_k(\tau_i)^2)^{1/2} < \eta$이다. 삼각부등식과 베셀 부등식에 의해 $\rho_N(S) \le 2\eta$이다.

**1의 증명.** 유일성은 유한 에너지 해의 항목의 (1)의 (ii)이다. 존재를 보인다. 같은 항목의 (1)의 (iii)의 해를 $I$로 제한한 것은 $h = 0$이고 초깃값이 $(f, g)$인 해이므로, 초깃값이 $(0, 0)$이고 외력이 $h$인 해 $z$를 만들어 더하면 된다. 사인의 덧셈정리에 의해
$$
\begin{aligned}
&z_k(t) \\
&= \frac{1}{\omega_k}\int_0^t\sin(\omega_k(t - s))\,h_k(s)\,ds \\
&= \frac{\sin(\omega_kt)}{\omega_k}\int_0^t\cos(\omega_ks)\,h_k(s)\,ds \\
&\ \ - \frac{\cos(\omega_kt)}{\omega_k}\int_0^t\sin(\omega_ks)\,h_k(s)\,ds
\end{aligned}
$$
이다. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)로 미분하면 적분의 도함수에서 나온 두 항이 지워져
$$
z_k'(t) = \int_0^t\cos(\omega_k(t - s))\,h_k(s)\,ds
$$
이고, 같은 방법으로 $z_k'' = -\omega_k^2z_k + h_k$이다. $z_k(0) = z_k'(0) = 0$이다.

$S \subseteq I$를 $0$을 원소로 갖는 길이 $d$인 닫힌구간이라 하자. $I$에 포함되는 닫힌구간은 모두 이런 $S$에 포함된다. $t \in S$이면 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (1)의 부등식을 $0$과 $t$ 사이의 열린구간에 쓰면 $\omega_k^2z_k(t)^2$과 $z_k'(t)^2$은 둘 다 $|t|\,|\int_0^th_k(s)^2\,ds|$ 이하이다. 따라서 $N < M$이면
$$
\begin{aligned}
&\sum_{N<k\le M}\bigl(\omega_k^2z_k(t)^2 + z_k'(t)^2\bigr) \\
&\quad \le 2|t|\,\Bigl|\int_0^t\sum_{N<k\le M}h_k(s)^2\,ds\Bigr| \\
&\quad \le 2d^2\rho_N(S)^2
\end{aligned}
$$
이고, $r_N(S) \le 2d^2\rho_N(S)^2$이다. 그러므로 (A)에 의해 $z$는 (가)와 (나)를 만족하고 $z(0) = 0$, $\dot{z}(0) = 0$이다.

(다)를 보인다. $v \in \mathbf{H}^1_0(\Omega)$, $v_k = \langle v, e_k \rangle$라 하면 $t \in S$에서
$$
\begin{aligned}
&\sum_{k \le N}v_kz_k'(t) \\
&\quad = \int_0^t\sum_{k \le N}\bigl(-\omega_k^2v_kz_k(s) \\
&\qquad\qquad + v_kh_k(s)\bigr)\,ds
\end{aligned}
\qquad (\ast)
$$
이다. 코시–슈바르츠 부등식에 의해 $S$에서
$$
\begin{aligned}
&\Bigl|\sum_{k>N}\omega_k^2v_kz_k\Bigr| \le c\,\lVert \mathsf{D}v \rVert\,r_N(S)^{1/2}, \\
&\Bigl|\sum_{k>N}v_kh_k\Bigr| \le \lVert v \rVert\,\rho_N(S)
\end{aligned}
$$
이므로, 적분 안의 합은 $S$에서 $\Theta(s) = -c^2\langle \mathsf{D}v, \mathsf{D}z(s) \rangle + \langle v, h(s) \rangle$로 고르게 수렴한다. $(\ast)$에서 극한을 취하면 [[uniform-convergence-and-integral|고른 수렴과 적분]]에 의해 $\langle v, \dot{z}(t) \rangle = \int_0^t\Theta$이고, $\Theta$가 연속이므로 (다)가 성립한다.

**2의 증명.** 계수의 방정식에 의해 $\mathfrak{E}_N = \frac{1}{2}\sum_{k \le N}(y_k'^2 + \omega_k^2y_k^2)$의 도함수는 $\sum_{k \le N}h_ky_k'$이다. $S \subseteq I$가 $0$을 원소로 갖는 닫힌구간이면 $S$에서
$$
\begin{aligned}
&\Bigl|\langle h, \dot{u} \rangle - \sum_{k \le N}h_ky_k'\Bigr| \\
&\quad \le \rho_N(S)\sup_S\lVert \dot{u} \rVert
\end{aligned}
$$
이므로 도함수는 $S$에서 연속함수 $\langle h, \dot{u} \rangle$로 고르게 수렴한다. 모든 $t$에서 $\mathfrak{E}_N(t)$는 $\mathfrak{E}(t)$로 수렴하므로 $\mathfrak{E}_N(t) - \mathfrak{E}_N(0) = \int_0^t\sum_{k \le N}h_ky_k'$에서 극한을 취하면 $\mathfrak{E}(t) - \mathfrak{E}(0) = \int_0^t\langle h, \dot{u} \rangle$이다. 따라서 $\mathfrak{E}' = \langle h, \dot{u} \rangle$이다.

$\eta > 0$이라 하고 $\theta(t) = \sqrt{\mathfrak{E}(t) + \eta}$로 두자. $\lVert \dot{u} \rVert \le \sqrt{2\mathfrak{E}} \le \sqrt{2}\,\theta$이므로
$$
\begin{aligned}
|\theta'(t)| &= \frac{|\langle h(t), \dot{u}(t) \rangle|}{2\theta(t)} \\
&\le \frac{1}{\sqrt{2}}\lVert h(t) \rVert
\end{aligned}
$$
이다. $0$과 $t$ 사이에서 적분하면 $\theta(t) \le \theta(0) + 2^{-1/2}|\int_0^t\lVert h \rVert|$이고, $\eta$를 $0$으로 보내면 부등식을 얻는다.

**3의 증명.** (i) $v = e_k$로 (다)를 쓰면 해의 계수는
$$
y_k'' + 2\kappa y_k' + \omega_k^2y_k = 0 \qquad (\ast\ast)
$$
을 만족하고 $y_k(0) = a_k$, $y_k'(0) = b_k$이다. [[linear-equation-of-order-n|n계 선형 방정식]]의 (3)의 (i)에 의해 이런 $y_k : \mathbb{R} \to \mathbb{R}$는 정확히 하나 있으므로 해는 많아야 하나이다.

존재를 보인다. $y_k$를 이 함수라 하고 $q_k = \frac{1}{2}(y_k'^2 + \omega_k^2y_k^2)$로 두면 $q_k' = -2\kappa y_k'^2$이므로
$$
-4\kappa q_k \le q_k' \le 0
$$
이다. 따라서 $t \ge 0$이면 $q_k(t) \le q_k(0)$이고, $t \le 0$이면 $\exp(4\kappa t)q_k(t)$가 단조증가이므로 $q_k(t) \le \exp(4\kappa|t|)q_k(0)$이다. $\sum_kq_k(0) = \mathfrak{E}(0) < \infty$이므로 모든 닫힌구간 $S$에서 $r_N(S)$는 $0$으로 수렴한다. (A)에 의해 $u = \sum_ky_ke_k$는 (가)와 (나)를 만족하고, $u(0) = f$, $\dot{u}(0) = g$이다. $v \in \mathbf{H}^1_0(\Omega)$이면 $\sum_{k \le N}v_ky_k'(t)$의 도함수는 $-\sum_{k \le N}(\omega_k^2v_ky_k + 2\kappa v_ky_k')$이고, (1)의 증명과 같은 어림으로 $S$에서 $-c^2\langle \mathsf{D}v, \mathsf{D}u \rangle - 2\kappa\langle v, \dot{u} \rangle$로 고르게 수렴하므로 바뀐 (다)가 성립한다. 에너지의 도함수도 같다. $\mathfrak{E}_N' = -2\kappa\sum_{k \le N}y_k'^2$이 $S$에서 $-2\kappa\lVert \dot{u} \rVert^2$으로 고르게 수렴하기 때문이다.

(ii) $k$를 고정하고 $y = y_k$, $\nu = \omega_k$, $q = q_k$로 쓴다. $\nu \ge \omega_1$이다. $F = q + \varepsilon yy'$으로 두자. $\varepsilon|yy'| \le \frac{\varepsilon}{2\nu}(y'^2 + \nu^2y^2) = \frac{\varepsilon}{\nu}q$이고 $\varepsilon \le \frac{\omega_1}{2} \le \frac{\nu}{2}$이므로
$$
\frac{1}{2}q \le F \le \frac{3}{2}q
$$
이다. $(\ast\ast)$를 쓰면
$$
\begin{aligned}
F' &= -(2\kappa - \varepsilon)y'^2 - \varepsilon\nu^2y^2 \\
&\quad - 2\kappa\varepsilon yy'
\end{aligned}
$$
이고, $2\kappa\varepsilon|yy'| \le \frac{\varepsilon}{2}\nu^2y^2 + \frac{2\kappa^2\varepsilon}{\nu^2}y'^2$이므로
$$
\begin{aligned}
F' &\le -\Bigl(2\kappa - \varepsilon - \frac{2\kappa^2\varepsilon}{\nu^2}\Bigr)y'^2 \\
&\quad - \frac{\varepsilon}{2}\nu^2y^2
\end{aligned}
$$
이다. $\nu \ge \omega_1$이고 $\varepsilon \le \frac{4\kappa\omega_1^2}{3\omega_1^2 + 4\kappa^2}$이므로
$$
\begin{aligned}
&\varepsilon\Bigl(\frac{3}{2} + \frac{2\kappa^2}{\nu^2}\Bigr) \\
&\quad \le \varepsilon\cdot\frac{3\omega_1^2 + 4\kappa^2}{2\omega_1^2} \le 2\kappa
\end{aligned}
$$
이고, 이것은 괄호 안이 $\frac{\varepsilon}{2}$ 이상이라는 말이다. 그러므로 $F' \le -\varepsilon q \le -\frac{2\varepsilon}{3}F$이다. $\exp(\frac{2\varepsilon t}{3})F(t)$는 단조감소이므로 $t \ge 0$에서
$$
\begin{aligned}
q(t) &\le 2F(t) \\
&\le 2\exp\Bigl(-\frac{2\varepsilon t}{3}\Bigr)F(0) \\
&\le 3\exp\Bigl(-\frac{2\varepsilon t}{3}\Bigr)q(0)
\end{aligned}
$$
이다. $\varepsilon$은 $k$에 따르지 않으므로 $k$에 대하여 더하면 된다.

**4의 증명.** (i) 계수의 방정식에 의해 $y_k'' + \omega_k^2y_k = \varphi_k\cos(\omega t)$이고 $y_k(0) = y_k'(0) = 0$이다. [[forced-string-and-resonance|외력을 받는 줄과 공명]]의 (3)을 $m = 1$, $c = \omega_k$, $A = \varphi_k$로 쓴다.

(ii) $\lambda > 0$이므로 $\omega > 0$이다. 고윳값 정리의 (2)에 의해 $\lambda_k = \lambda$인 $k$는 유한 개이고 그 $e_k$들은 $E_\lambda(\Omega)$의 정규직교인 기저이다. 그런 $k$에서는 $\omega_k = \omega$이므로 사영의 계수는 (i)의 둘째 식이다. $\omega_k = \omega$이므로
$$
\begin{aligned}
\mathfrak{E}(t) &\ge \frac{1}{2}\sum_{\lambda_k = \lambda}\omega^2y_k(t)^2 \\
&= \frac{t^2\sin^2(\omega t)}{8}\lVert \varphi_{(\lambda)} \rVert^2
\end{aligned}
$$
이고, 자연수 $j$마다 $t = (\frac{\pi}{2} + 2\pi j)/\omega$로 두면 오른쪽은 $\frac{t^2}{8}\lVert \varphi_{(\lambda)} \rVert^2$이다.

(iii) $\varphi = 0$이면 모든 $y_k$가 $0$이다. $\varphi \ne 0$이라 하자. (ii)의 가정이 성립하지 않으므로 $\varphi_k \ne 0$이면 $\omega_k \ne \omega$이다. $(\omega_k)$가 무한히 커지므로 실수 $r$마다 $|\omega_k - \omega| \le r$인 $k$는 유한 개이다. 따라서 $\varphi_k \ne 0$인 $k$ 전체에서 $|\omega_k - \omega|$의 최솟값 $\delta$가 있고, 이것은 $0$이 아니므로 양수이다. $\varphi_k \ne 0$이면 (i)에 의해
$$
\begin{aligned}
&|\omega_ky_k(t)| \\
&\quad \le \frac{2|\varphi_k|\,\omega_k}{|\omega_k - \omega|(\omega_k + \omega)} \le \frac{2|\varphi_k|}{\delta}, \\
&|y_k'(t)| \\
&\quad \le \frac{|\varphi_k|(\omega + \omega_k)}{|\omega_k - \omega|(\omega_k + \omega)} \le \frac{|\varphi_k|}{\delta}
\end{aligned}
$$
이다. 제곱하여 더하고 $\frac{1}{2}$을 곱하면 $\mathfrak{E}(t) \le \frac{5}{2\delta^2}\sum_k\varphi_k^2 = \frac{5}{2\delta^2}\lVert \varphi \rVert^2$이다.
:::

## 예시와 반례

:::example[일정한 힘으로 누른 줄]
$\Omega = (0, \pi)$, $c = 1$이고 $\omega = 0$, 곧 $h(t) = \varphi$가 시각에 따르지 않는다고 합시다. $\omega_k = k$이고 (4)의 (i)에 의해 $y_k(t) = \varphi_k\frac{1 - \cos(kt)}{k^2}$입니다. $\omega = 0$은 어떤 $\omega_k$와도 같지 않으므로 에너지는 유계입니다. 해는 정지한 모양 $\sum_k\frac{\varphi_k}{k^2}e_k$를 가운데에 두고 진동합니다. 이 정지한 모양은 $-\operatorname{lap}v = \varphi$의 약한 해입니다.
:::

:::example[감쇠의 비율]
$\omega_1 = 1$이라 합시다. $\kappa = \frac{1}{2}$이면 $\frac{4\kappa\omega_1^2}{3\omega_1^2 + 4\kappa^2} = \frac{2}{4} = \frac{1}{2}$이므로 $\varepsilon = \frac{1}{2}$이고 $\mathfrak{E}(t) \le 3\exp(-\frac{t}{3})\mathfrak{E}(0)$입니다. $\kappa = 10$이면 $\varepsilon = \frac{40}{403}$으로 오히려 작아집니다. 감쇠가 크면 더 빨리 멈출 것 같지만, 첫째 계수의 방정식 $y'' + 20y' + y = 0$의 해에는 $\exp(r_1t)$, $r_1 = -10 + \sqrt{99} \approx -0.05$가 들어 있어 실제로도 느리게 줄어듭니다.
:::

:::counterexample[고유진동수로 밀어도 공명하지 않는 외력]
$\Omega = (0, \pi)$, $c = 1$, $\omega = 2$이고 $\varphi$는 상수 $1$이 주는 원소라 합시다. $\omega = \omega_2$이지만 $\sin(2x)$의 $(0, \pi)$에서의 적분이 $0$이므로 $\varphi_2 = 0$이고, (4)의 (iii)에 의해 에너지는 유계입니다. 홀수 번째 계수만 $0$이 아니므로 $\delta = |1 - 2| = 1$이고 $\mathfrak{E}(t) \le \frac{5\pi}{2}$입니다. 줄을 고르게 밀면 왼쪽 절반과 오른쪽 절반이 서로 반대로 움직이는 모양에는 일을 하지 못합니다.
:::

## 확인 질문

:::check[(2)에서 $h = 0$이면 무엇이 됩니까?]
$\mathfrak{E}' = 0$이므로 에너지 보존입니다. 부등식은 모든 $t$에서 $\sqrt{\mathfrak{E}(t)} \le \sqrt{\mathfrak{E}(0)}$이 되는데, 시각을 바꾸어 쓰면 반대쪽 부등식도 얻습니다.
:::

:::check[(3)의 (ii)에서 상수 $3$을 $1$로 바꿀 수 있습니까?]
어떤 양수 $\gamma$로도 모든 해에서 $\mathfrak{E}(t) \le \exp(-\gamma t)\mathfrak{E}(0)$일 수는 없습니다. 처음 속도가 $0$인 해에서는 $\mathfrak{E}'(0) = -2\kappa\lVert \dot{u}(0) \rVert^2 = 0$인데, 이 부등식이 성립하고 $\mathfrak{E}(0) > 0$이면 $\mathfrak{E}'(0) \le -\gamma\mathfrak{E}(0) < 0$이어야 하기 때문입니다.
:::
