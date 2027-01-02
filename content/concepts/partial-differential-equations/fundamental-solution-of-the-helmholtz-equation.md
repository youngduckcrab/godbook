---
title: 헬름홀츠 방정식의 기본해
title_en: Fundamental Solution of the Helmholtz Equation
aliases: [나가는 기본해, 헬름홀츠 방정식의 그린 함수, outgoing fundamental solution, "free-space Green's function of the Helmholtz equation"]
kind: definition
field: partial-differential-equations
msc: ["35J05", "35A08", "35B40"]
level: grad
summary: 한 점에서 진동하는 원천이 만드는 나가는 파동을 1, 2, 3차원에서 정한다. 원점에서의 유량과 적분 표현을 증명하고, 라플라시안의 기본해와의 차, 멀리에서의 모습을 상수가 있는 부등식으로 어림한다.
requires: [complex-number, hankel-functions, spherical-hankel-functions, fundamental-solution-of-the-laplacian, derivative-of-complex-valued-function, harmonic-function-in-rn, polar-coordinates-in-rn, complex-valued-integrals-over-open-sets, divergence-theorem-on-smooth-domains, fundamental-theorem-for-complex-valued-functions, parameter-integrals-over-open-sets, mean-value-property-for-the-helmholtz-equation]
proof: full
sources:
  - ref: mansuripur-scattering-tutorial
    loc: "3절 식 (15)–(20) p.3; 4절 Example p.5; 6절 식 (50) p.12"
    checked: original
    note: "출처는 3차원에서 exp(ik₀r)/r 을 쓰고 (∇² + k₀²)G = −4πδ 라고 적는다. 이 항목의 Φ_k 는 그것을 4π 로 나눈 것이므로 부호가 맞는다. 출처는 √(r² + ε) 로 특이점을 없앤 함수의 극한으로 설명하고, 이 항목은 작은 공을 떼어 내고 그린 항등식을 쓴다. 4절의 Example 은 작은 구면에서 법선도함수의 적분이 4π 로 간다는 것을 계산하며 (2)의 (i)과 같은 발상이다. 식 (50)은 관측점이 멀 때의 근사로, 4π 로 나누면 (5)의 (ii)의 첫 식의 주된 항과 같고, 오차는 적지 않는다."
  - ref: dalla-riva-luzzini-musolino-obstacle-scattering
    loc: "2절 p.5"
    checked: original
    note: "3차원에서 라플라시안과 k² 을 더한 연산자의 기본해를 S(k, x) = −exp(ik|x|)/(4π|x|) 로 둔다. 이 항목의 Φ_k 와 부호가 반대이다."
  - ref: liu-sun-zhang-generalized-rellich
    loc: "2절 p.3"
    checked: original
    note: "평면에서 기본해를 (i/4)H₀⁽¹⁾(k|x − y|) 로 두며 이 항목의 n = 2 인 것과 같다."
  - ref: jakobsen-introduction-to-pdes
    loc: "11.1.1절 식 (585)–(586) pp.184–185, 식 (589) p.185, 식 (596) p.187"
    checked: original
    note: "한 차원에서 나가는 파동을 고르는 조건으로 (i/2k)exp(ik|x − ξ|) 를 얻는다. 그 앞에서는 i 의 부호가 다른 두 해 (589)가 모두 방정식을 만족한다고 적으며, (6)과 반례 '나가는 기본해만 기본해인 것은 아니다'와 같은 발상이다. 식 (585)의 exp(−k|x − y|)/(2k) 는 k² 의 부호가 바뀐 방정식의 기본해로, 마지막 확인 질문의 한 차원 꼴이다."
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[26.6] Solving the Helmholtz equation in 1D/2D/3D 절, 식 (26.25)–(26.33) pp.127–128"
    checked: original
    note: "점 하나의 원천이 있는 헬름홀츠 방정식의 나가는 해를 3, 1, 2 차원에서 적는다. 출처의 q 를 1 로 두면 세 식이 모두 이 항목의 Φ_k 와 같다. 먼저 실수값인 해 cos(kr)/(4πr) 을 적고 동차방정식의 해를 더할 수 있다고 말한 뒤 나가는 조건으로 고르는 것은 반례 '나가는 기본해만 기본해인 것은 아니다'와 같은 대상이다. 1 차원에서 도함수가 뛰는 크기는 첫째 확인 질문과 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 $1$, $2$, $3$ 가운데 하나이다. $n = 3$이면 $k$는 $\operatorname{Im} k \ge 0$인 [[complex-number|복소수]]이고, $n = 1, 2$이면 $k$는 양수이다. $x \in \mathbb{R}^n$, $x \ne 0$에서 $\hat{x} = \lVert x \rVert^{-1}x$로 쓴다.

**기본해.** 함수 $\Phi_k : \mathbb{R}^n - \{0\} \to \mathbb{C}$를
$$
\begin{aligned}
\Phi_k(x) &= \frac{\exp(ik\lVert x \rVert)}{4\pi\lVert x \rVert} \quad (n = 3), \\
\Phi_k(x) &= \frac{i}{4}\operatorname{Hk}_0(k\lVert x \rVert) \quad (n = 2), \\
\Phi_k(x) &= \frac{i}{2k}\exp(ik|x|) \quad (n = 1)
\end{aligned}
$$
로 정하고 헬름홀츠 방정식의 (나가는) **기본해**(outgoing fundamental solution)라 한다. $\operatorname{Hk}_0$은 [[hankel-functions|한켈 함수]]이다. $\Phi_k(-x) = \Phi_k(x)$이고 $\Phi_k(x)$는 $\lVert x \rVert$만으로 정해진다. $\partial_r\Phi_k(x) = \langle \operatorname{grad}\Phi_k(x), \hat{x} \rangle$으로 쓴다. 다음이 성립한다.

1. (**방정식**) $\Phi_k$는 $\mathbb{R}^n - \{0\}$에서 매끄럽고
   $$
   \operatorname{lap}\Phi_k + k^2\Phi_k = 0
   $$
   이다. $n = 3$이고 $k > 0$이면 $\Phi_k(x) = \dfrac{ik}{4\pi}\mathsf{h}_0(k\lVert x \rVert)$이다. $\mathsf{h}_0$은 [[spherical-hankel-functions|구면 한켈 함수]]이다.
2. (**원점에서의 크기와 유량**)
   - (i) $\varepsilon \to 0+$일 때 $\displaystyle\int_{\lVert x \rVert = \varepsilon}\partial_r\Phi_k\,d\sigma \to -1$이다.
   - (ii) $n = 2, 3$이면 $\varepsilon \to 0+$일 때 $\displaystyle\int_{\lVert x \rVert = \varepsilon}|\Phi_k|\,d\sigma \to 0$이다.
   - (iii) $\Phi_k$는 원점을 중심으로 하는 모든 공에서 절대적분가능하다.
3. (**적분 표현**) $\varphi : \mathbb{R}^n \to \mathbb{C}$가 두 번 연속미분가능하고 어떤 콤팩트 집합 밖에서 $0$이면 모든 $x \in \mathbb{R}^n$에서
   $$
   \begin{aligned}
   &-\int_{\mathbb{R}^n}\Phi_k(x - y) \\
   &\qquad \cdot \bigl(\operatorname{lap}\varphi + k^2\varphi\bigr)(y)\,dy \\
   &\quad = \varphi(x)
   \end{aligned}
   $$
   이다.
4. (**라플라시안의 기본해와의 차**) $n = 3$이라 하자. $\Phi_0(x) = \dfrac{1}{4\pi\lVert x \rVert}$은 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]] $\mathfrak{v}$의 $-1$배이다. $x \ne 0$이면
   $$
   \begin{aligned}
   |\Phi_k(x) - \Phi_0(x)| &\le \frac{|k|}{4\pi}, \\
   |\partial_j(\Phi_k - \Phi_0)(x)| &\le \frac{|k|^2}{8\pi}, \\
   |\partial_i\partial_j(\Phi_k - \Phi_0)(x)| &\le \frac{|k|^3}{12\pi} \\
   &\quad + \frac{|k|^2}{8\pi\lVert x \rVert}
   \end{aligned}
   $$
   이다($i, j = 1, 2, 3$).
5. (**멀리에서의 모습**) $n = 2, 3$이고 $k > 0$, $R > 0$이라 하자.
   $$
   \begin{aligned}
   a_3 &= \frac{1}{4\pi}, \quad a_2 = \frac{\exp(i\pi/4)}{\sqrt{8\pi k}}, \\
   \mathsf{e}(x) &= a_n\,\frac{\exp(ik\lVert x \rVert)}{\lVert x \rVert^{(n-1)/2}}
   \end{aligned}
   $$
   로 둔다. $n$, $k$, $R$로 정해지는 실수 $C$가 있어 다음이 성립한다.
   - (i) $\lVert z \rVert \ge R$이면 $i, j = 1, \dots, n$에서
     $$
     \begin{aligned}
     &|\partial_j\Phi_k(z) - ik\hat{z}_j\Phi_k(z)| \\
     &\qquad \le C\lVert z \rVert^{-(n+1)/2}, \\
     &|\partial_i\partial_j\Phi_k(z) + k^2\hat{z}_i\hat{z}_j\Phi_k(z)| \\
     &\qquad \le C\lVert z \rVert^{-(n+1)/2}
     \end{aligned}
     $$
     이다.
   - (ii) $\lVert y \rVert \le R$이고 $r = \lVert x \rVert \ge 2R$이면
     $$
     \begin{aligned}
     &|\Phi_k(x - y) \\
     &\ - \mathsf{e}(x) \\
     &\qquad \cdot \exp(-ik\langle \hat{x}, y \rangle)| \\
     &\quad \le Cr^{-(n+1)/2}, \\
     &|(\partial_j\Phi_k)(x - y) \\
     &\ - ik\hat{x}_j\,\mathsf{e}(x) \\
     &\qquad \cdot \exp(-ik\langle \hat{x}, y \rangle)| \\
     &\quad \le Cr^{-(n+1)/2}
     \end{aligned}
     $$
     이다.
6. (**켤레**) $k > 0$이면 $\overline{\Phi_k}$도 (1)의 방정식과 (2), (3)을 만족한다. 차 $\Phi_k - \overline{\Phi_k}$의 $x$에서의 값은 $n = 3$이면 $\dfrac{i\sin(k\lVert x \rVert)}{2\pi\lVert x \rVert}$, $n = 2$이면 $\dfrac{i}{2}\operatorname{J}_0(k\lVert x \rVert)$, $n = 1$이면 $\dfrac{i}{k}\cos(kx)$이고, 이 함수는 원점까지 넓혀져 $\mathbb{R}^n$ 전체에서 헬름홀츠 방정식의 매끄러운 해가 된다.
:::

:::english
Let $n$ be $1$, $2$ or $3$. For $n = 3$ let $k$ be a complex number with $\operatorname{Im} k \ge 0$; for $n = 1, 2$ let $k > 0$. For $x \ne 0$ in $\mathbb{R}^n$ write $\hat{x} = \lVert x \rVert^{-1}x$.

**Fundamental solution.** The function $\Phi_k : \mathbb{R}^n - \{0\} \to \mathbb{C}$,
$$
\begin{aligned}
\Phi_k(x) &= \frac{\exp(ik\lVert x \rVert)}{4\pi\lVert x \rVert} \quad (n = 3), \\
\Phi_k(x) &= \frac{i}{4}\operatorname{Hk}_0(k\lVert x \rVert) \quad (n = 2), \\
\Phi_k(x) &= \frac{i}{2k}\exp(ik|x|) \quad (n = 1),
\end{aligned}
$$
is called the **outgoing fundamental solution** of the Helmholtz equation, $\operatorname{Hk}_0$ being the Hankel function. It is even and depends only on $\lVert x \rVert$. Write $\partial_r\Phi_k(x) = \langle \operatorname{grad}\Phi_k(x), \hat{x} \rangle$.

1. (**Equation**) $\Phi_k$ is smooth on $\mathbb{R}^n - \{0\}$ and $\operatorname{lap}\Phi_k + k^2\Phi_k = 0$ there. For $n = 3$ and $k > 0$, $\Phi_k(x) = \dfrac{ik}{4\pi}\mathsf{h}_0(k\lVert x \rVert)$ with the spherical Hankel function $\mathsf{h}_0$.
2. (**Size and flux at the origin**)
   - (i) $\displaystyle\int_{\lVert x \rVert = \varepsilon}\partial_r\Phi_k\,d\sigma \to -1$ as $\varepsilon \to 0+$.
   - (ii) For $n = 2, 3$, $\displaystyle\int_{\lVert x \rVert = \varepsilon}|\Phi_k|\,d\sigma \to 0$ as $\varepsilon \to 0+$.
   - (iii) $\Phi_k$ is absolutely integrable on every ball about the origin.
3. (**Integral representation**) If $\varphi : \mathbb{R}^n \to \mathbb{C}$ is twice continuously differentiable and vanishes outside a compact set, then for all $x \in \mathbb{R}^n$
   $$
   \begin{aligned}
   &-\int_{\mathbb{R}^n}\Phi_k(x - y) \\
   &\qquad \cdot \bigl(\operatorname{lap}\varphi + k^2\varphi\bigr)(y)\,dy \\
   &\quad = \varphi(x).
   \end{aligned}
   $$
4. (**Difference from the Laplacian case**) Let $n = 3$. Then $\Phi_0(x) = \dfrac{1}{4\pi\lVert x \rVert}$ is $-1$ times the fundamental solution $\mathfrak{v}$ of the Laplacian, and for $x \ne 0$, $i, j = 1, 2, 3$,
   $$
   \begin{aligned}
   |\Phi_k(x) - \Phi_0(x)| &\le \frac{|k|}{4\pi}, \\
   |\partial_j(\Phi_k - \Phi_0)(x)| &\le \frac{|k|^2}{8\pi}, \\
   |\partial_i\partial_j(\Phi_k - \Phi_0)(x)| &\le \frac{|k|^3}{12\pi} \\
   &\quad + \frac{|k|^2}{8\pi\lVert x \rVert} .
   \end{aligned}
   $$
5. (**Behaviour far away**) Let $n = 2, 3$, $k > 0$, $R > 0$ and
   $$
   \begin{aligned}
   a_3 &= \frac{1}{4\pi}, \quad a_2 = \frac{\exp(i\pi/4)}{\sqrt{8\pi k}}, \\
   \mathsf{e}(x) &= a_n\,\frac{\exp(ik\lVert x \rVert)}{\lVert x \rVert^{(n-1)/2}} .
   \end{aligned}
   $$
   There is a real $C$, determined by $n$, $k$, $R$, such that:
   - (i) if $\lVert z \rVert \ge R$, then for $i, j = 1, \dots, n$
     $$
     \begin{aligned}
     &|\partial_j\Phi_k(z) - ik\hat{z}_j\Phi_k(z)| \\
     &\qquad \le C\lVert z \rVert^{-(n+1)/2}, \\
     &|\partial_i\partial_j\Phi_k(z) + k^2\hat{z}_i\hat{z}_j\Phi_k(z)| \\
     &\qquad \le C\lVert z \rVert^{-(n+1)/2};
     \end{aligned}
     $$
   - (ii) if $\lVert y \rVert \le R$ and $r = \lVert x \rVert \ge 2R$, then
     $$
     \begin{aligned}
     &|\Phi_k(x - y) \\
     &\ - \mathsf{e}(x) \\
     &\qquad \cdot \exp(-ik\langle \hat{x}, y \rangle)| \\
     &\quad \le Cr^{-(n+1)/2}, \\
     &|(\partial_j\Phi_k)(x - y) \\
     &\ - ik\hat{x}_j\,\mathsf{e}(x) \\
     &\qquad \cdot \exp(-ik\langle \hat{x}, y \rangle)| \\
     &\quad \le Cr^{-(n+1)/2} .
     \end{aligned}
     $$
6. (**Conjugate**) For $k > 0$, $\overline{\Phi_k}$ also satisfies the equation of (1) and the statements (2), (3). The value of $\Phi_k - \overline{\Phi_k}$ at $x$ is $\dfrac{i\sin(k\lVert x \rVert)}{2\pi\lVert x \rVert}$ for $n = 3$, $\dfrac{i}{2}\operatorname{J}_0(k\lVert x \rVert)$ for $n = 2$ and $\dfrac{i}{k}\cos(kx)$ for $n = 1$, and this function extends over the origin to a smooth solution of the Helmholtz equation on all of $\mathbb{R}^n$.
:::

## 직관

한 점에서 공기를 일정한 진동수로 밀었다 당겼다 하면 둥근 파동이 퍼져 나갑니다. $3$차원에서 퍼지는 에너지는 넓이가 $4\pi r^2$인 구면에 나뉘므로 진폭은 $\frac{1}{r}$로 줄고, 평면에서는 둘레가 $2\pi r$이므로 $\frac{1}{\sqrt{r}}$로 줍니다. 한 차원에서는 줄지 않습니다. 세 식이 다르게 보여도 멀리에서는 (진폭)·$\exp(ikr)$이라는 같은 모양입니다.

원점 가까이에서는 파장보다 훨씬 작은 곳을 보게 되므로 진동이 보이지 않고 정전기의 퍼텐셜과 거의 같습니다. (4)가 그 차가 유계라는 것을 말합니다. 그래서 특이점에 관한 일은 라플라시안에서 한 계산을 그대로 가져오면 되고, 새로 볼 것은 멀리에서의 일입니다.

(5)에서 $\exp(-ik\langle \hat{x}, y \rangle)$는 원천의 자리가 원점에서 $y$로 옮겨졌을 때 방향 $\hat{x}$에서 본 길이의 차를 위상으로 적은 것입니다. $y$가 $\hat{x}$ 쪽으로 나와 있으면 그만큼 길이 짧아져 위상이 덜 돕니다.

부호는 책마다 다릅니다. 이 강의는 $-\operatorname{lap} u - k^2u = f$의 오른쪽에 점 하나의 원천을 둔 해를 $\Phi_k$로 씁니다. $n = 3$에서 $k = 0$이면 양수인 $\frac{1}{4\pi r}$입니다.

## 증명

:::idea
원점 둘레의 작은 공을 떼어 내고 그린의 둘째 항등식을 쓴다. 떼어 낸 공의 경계에서 남는 것은 $\partial_r\Phi_k$의 유량 $-1$이다.
:::

:::hint
(4)는 $\frac{\exp(ikr) - 1}{r} = ik\int_0^1\exp(ikrs)\,ds$로 쓰고 $|\exp(ikrs)| \le 1$을 쓴다.
:::

:::hint
(5)의 (ii)에서 $s = \lVert x - y \rVert$이면 $s^2 - (r - \langle \hat{x}, y \rangle)^2 = \lVert y \rVert^2 - \langle \hat{x}, y \rangle^2$이다.
:::

:::proof
$\Phi_k(x) = \phi(\lVert x \rVert)$인 함수 $\phi : (0, \infty) \to \mathbb{C}$를 쓴다. $\phi$는 매끄럽다([[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8), $n = 2$이면 베셀 방정식).

**(1).** $x \ne 0$에서 $\lVert x \rVert$는 매끄러우므로 $\Phi_k$도 그렇다. [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)를 실수부와 허수부에 쓰면 $\operatorname{lap}\Phi_k(x) = \phi''(r) + \frac{n-1}{r}\phi'(r)$이다($r = \lVert x \rVert$). $n = 3$이면 이것은 $\frac{1}{r}(r\phi)''$이고 $r\phi = \frac{1}{4\pi}\exp(ikr)$이므로 $-k^2\phi$이다. $n = 2$이면 $\operatorname{Hk}_0$의 방정식 $y'' + \frac{1}{x}y' + y = 0$에서 $x = kr$로 두어 얻는다. $n = 1$이면 $\phi'' = -k^2\phi$이다. 마지막 말은 $\mathsf{h}_0(x) = -\frac{i\exp(ix)}{x}$를 넣은 것이다.

**(2).** $\lVert x \rVert = \varepsilon$에서 $\partial_r\Phi_k = \phi'(\varepsilon)$이다. 구면의 넓이는 $n = 3$이면 $4\pi\varepsilon^2$, $n = 2$이면 $2\pi\varepsilon$, $n = 1$이면 점의 개수 $2$이다. $n = 3$이면 $4\pi\varepsilon^2\phi'(\varepsilon) = (ik\varepsilon - 1)\exp(ik\varepsilon) \to -1$이고, $n = 1$이면 $2\phi'(\varepsilon) = -\exp(ik\varepsilon) \to -1$이다. $n = 2$이면
$$
\begin{aligned}
2\pi\varepsilon\phi'(\varepsilon) &= \frac{i\pi}{2}\,k\varepsilon\operatorname{Hk}_0'(k\varepsilon) \\
&\to \frac{i\pi}{2} \cdot \frac{2i}{\pi} = -1
\end{aligned}
$$
이다([[hankel-functions|한켈 함수]]의 (5)의 (i)). $n = 3$이면 $4\pi\varepsilon^2|\phi(\varepsilon)| \le \varepsilon$이고, $n = 2$이면 같은 (5)의 (i)에 의해 $0 < r \le 1$에서 $|\phi(r)| \le C_0(1 + |\ln r|)$인 실수 $C_0$이 있으므로 (ii)가 성립한다. (iii)은 $n = 1$이면 $|\Phi_k| = \frac{1}{2k}$에서, $n = 2, 3$이면 $r^{n-1}|\phi(r)|$이 $0 < r \le 1$에서 유계라는 것과 [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (3)에서 나온다.

**(3).** $\psi(z) = \varphi(x - z)$로 두면 $\operatorname{lap}\psi(z) = (\operatorname{lap}\varphi)(x - z)$이고, $z = x - y$로 바꾸면([[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]의 (3)의 (i)) 왼쪽은 $-\int\Phi_k(z)(\operatorname{lap}\psi + k^2\psi)(z)\,dz$이다. $\lVert z \rVert \ge R_0$에서 $\psi = 0$인 $R_0 > 0$을 잡고 $0 < \varepsilon < R_0$에서 $G_\varepsilon = \{z : \varepsilon < \lVert z \rVert < 2R_0\}$이라 하자. [[divergence-theorem-on-smooth-domains|그린의 둘째 항등식]]((4))을 실수부와 허수부로 나누어 쓰면, 바깥쪽 구면 둘레에서 $\psi = 0$이고 안쪽 구면에서 바깥쪽 법선은 $-\hat{z}$이므로
$$
\begin{aligned}
&\int_{G_\varepsilon}\Phi_k(\operatorname{lap}\psi + k^2\psi) \\
&\ = \int_{G_\varepsilon}(\Phi_k\operatorname{lap}\psi - \psi\operatorname{lap}\Phi_k) \\
&\ = -\int_{\lVert z \rVert = \varepsilon}\Phi_k\,\partial_r\psi\,d\sigma \\
&\qquad + \int_{\lVert z \rVert = \varepsilon}\psi\,\partial_r\Phi_k\,d\sigma
\end{aligned}
$$
이다. $\varepsilon \to 0+$일 때 첫 항은 $n = 2, 3$이면 (2)의 (ii)에 의해, $n = 1$이면 그 값이 $-\phi(\varepsilon)\bigl(\psi'(\varepsilon) - \psi'(-\varepsilon)\bigr)$이므로 $0$으로 간다. 둘째 항은 $\phi'(\varepsilon)$과 $\psi$의 적분의 곱이고, (2)의 (i)과 $\psi$의 연속성에 의해 $-\psi(0)$으로 간다. $\varepsilon \le 1$이면 극좌표 적분의 (3)에 의해 $\int_{\lVert z \rVert < \varepsilon}|\Phi_k|$는 $\varepsilon$의 상수배 이하이므로 왼쪽은 $\int\Phi_k(\operatorname{lap}\psi + k^2\psi)$로 간다. 따라서 이 적분은 $-\psi(0) = -\varphi(x)$이다.

**(4).** $4\pi(\Phi_k - \Phi_0)(x) = g(r)$, $g(r) = \frac{\exp(ikr) - 1}{r}$이다. $k = 0$이면 분명하다. $k \ne 0$이면 [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (4)의 (i)에 의해 $g(r) = ik\int_0^1\exp(ikrs)\,ds$이다. 적분 안을 $r$로 미분한 것은 $(r, s)$의 연속함수이고 아래의 어림에 의해 유계이므로, [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (4)를 두 번 쓰면
$$
\begin{aligned}
g'(r) &= (ik)^2\int_0^1s\exp(ikrs)\,ds, \\
g''(r) &= (ik)^3\int_0^1s^2\exp(ikrs)\,ds
\end{aligned}
$$
이다. $\operatorname{Im} k \ge 0$이므로 $|\exp(ikrs)| \le 1$이고, $|g| \le |k|$, $|g'| \le \frac{|k|^2}{2}$, $|g''| \le \frac{|k|^3}{3}$이다. $\partial_jg(\lVert x \rVert) = g'(r)\hat{x}_j$이고
$$
\begin{aligned}
\partial_i\partial_jg(\lVert x \rVert) &= g''(r)\hat{x}_i\hat{x}_j \\
&\quad + \frac{g'(r)}{r}(\delta_{ij} - \hat{x}_i\hat{x}_j)
\end{aligned}
$$
이며 $|\hat{x}_i\hat{x}_j| \le 1$, $|\delta_{ij} - \hat{x}_i\hat{x}_j| \le 1$이다. $4\pi$로 나누면 세 부등식이 나온다. $n = 3$에서 $\mathfrak{v}(x) = -\frac{1}{4\pi\lVert x \rVert}$이다.

**(5)의 (i).** 아래에서 $C_1, C_2, \dots$은 $n$, $k$, $R$로 정해지는 실수이다. $p = \frac{n-1}{2}$로 쓰자. 먼저 $s \ge R$인 모든 $s$에서
$$
\begin{aligned}
&|\phi(s) - a_ns^{-p}\exp(iks)| \le C_1s^{-p-1}, \\
&|\phi'(s) - ik\phi(s)| \le C_1s^{-p-1}
\end{aligned}
$$
임을 보인다. 이것을 식 1이라 부른다. $n = 3$이면 첫째 왼쪽은 $0$이고 둘째 왼쪽은 $\frac{1}{4\pi s^2}$이다. $n = 2$이고 $ks \ge 1$이면 한켈 함수의 (2)의 (i)에서 $x = ks$로 둔다. $\frac{i}{4}\sqrt{\frac{2}{\pi ks}}\exp\bigl(iks - \frac{i\pi}{4}\bigr) = a_2s^{-1/2}\exp(iks)$이고 $\phi' - ik\phi = \frac{ik}{4}\bigl(\operatorname{Hk}_0'(ks) - i\operatorname{Hk}_0(ks)\bigr)$이므로 성립한다. $R \le s \le \frac{1}{k}$인 $s$가 있으면 거기서는 왼쪽이 연속이라 유계이고 $s^{-p-1}$이 양의 상수보다 크므로 $C_1$을 키우면 된다.

식 1에서 $s \ge R$일 때 $|\phi(s)| \le C_2s^{-p}$이고 $|\phi'(s)| \le C_2s^{-p}$이다. $r = \lVert z \rVert$로 쓰면 $\partial_j\Phi_k(z) = \phi'(r)\hat{z}_j$이므로 첫 부등식이 나온다. 방정식에서 $\phi'' = -k^2\phi - \frac{n-1}{r}\phi'$이므로
$$
\begin{aligned}
&\partial_i\partial_j\Phi_k(z) + k^2\hat{z}_i\hat{z}_j\Phi_k(z) \\
&\ = \frac{\phi'(r)}{r}\bigl(\delta_{ij} - n\hat{z}_i\hat{z}_j\bigr)
\end{aligned}
$$
이고 둘째 부등식이 나온다.

**(5)의 (ii).** $z = x - y$, $s = \lVert z \rVert$, $b = \langle \hat{x}, y \rangle$로 쓰자. $s \ge r - R \ge \frac{r}{2} \ge R$이고 $r - b \ge \frac{r}{2}$이며 $|b| \le R$이다. $s^2 - (r - b)^2 = \lVert y \rVert^2 - b^2$은 $0$ 이상 $R^2$ 이하이고 $s + (r - b) \ge r$이므로
$$
0 \le s - (r - b) \le \frac{R^2}{r}
$$
이다. 실수 $t$에서 $|\exp(it) - 1| \le |t|$이므로 $|\exp(iks) - \exp(ik(r - b))| \le \frac{kR^2}{r}$이다. 또 $|s - r| \le R$이고 $s \ge \frac{r}{2}$이므로 $|s^{-p} - r^{-p}| \le C_3r^{-p-1}$이다. 실제로 $p = 1$이면 왼쪽은 $\frac{|r - s|}{rs} \le \frac{2R}{r^2}$이고, $p = \frac{1}{2}$이면 $\frac{|r - s|}{\sqrt{rs}(\sqrt{r} + \sqrt{s})} \le \frac{\sqrt{2}R}{r^{3/2}}$이다. 이것과 식 1에서
$$
\begin{aligned}
&|\phi(s) - a_nr^{-p}\exp(ik(r - b))| \\
&\ \le C_4r^{-p-1}
\end{aligned}
$$
이고, 이것이 첫 부등식이다. $\hat{z} - \hat{x} = \frac{z - x}{r} + \bigl(\frac{1}{s} - \frac{1}{r}\bigr)z$이므로 $\lVert \hat{z} - \hat{x} \rVert \le \frac{2R}{r}$이다. $(\partial_j\Phi_k)(z)$를 $ik\hat{z}_j\Phi_k(z)$로, $\hat{z}_j$를 $\hat{x}_j$로, $\Phi_k(z)$를 $\mathsf{e}(x)\exp(-ikb)$로 차례로 바꿀 때마다 오차가 $r^{-p-1}$의 상수배 이하이므로 둘째 부등식이 나온다.

**(6).** $k$가 실수이므로 (1)과 (2)에 켤레를 취하면 되고, (3)은 $\overline{\varphi}$에 쓴 뒤 켤레를 취한다. $\Phi_k - \overline{\Phi_k} = 2i\operatorname{Im}\Phi_k$에 식을 넣으면 세 값이 나온다($n = 2$에서는 $\operatorname{Re}\operatorname{Hk}_0 = \operatorname{J}_0$). $n = 1$이면 $\cos(kx)$는 매끄러운 해이고, $n = 2, 3$이면 [[mean-value-property-for-the-helmholtz-equation|헬름홀츠 방정식의 평균값 성질]]의 (3)의 함수의 상수배이다.
:::

## 예시와 반례

:::example[수로 본 $3$차원의 기본해]
$k = 8.13$(매초 $440$번 진동하는 소리, 단위 1/m)이고 $r = 0.01$ m이면 $\Phi_0 = \frac{1}{4\pi r} \approx 7.958$이고 $\Phi_k \approx 7.931 + 0.646\,i$입니다. 차의 크기는 약 $0.647$로 (4)의 한계 $\frac{k}{4\pi} \approx 0.647$에 가깝습니다. 기본해의 $8\%$쯤입니다. $r = 1$ m이면 $\Phi_0 \approx 0.0796$이고 $\Phi_k \approx -0.0217 + 0.0766\,i$여서 크기만 같고 방향은 전혀 다릅니다.
:::

:::example[두 원천이 만드는 무늬]
$n = 3$에서 $y = \pm de_1$에 같은 원천을 두면 (5)의 (ii)에 의해 멀리에서 진폭은
$$
\begin{aligned}
&\mathsf{e}(x)\bigl(\exp(-ikd\hat{x}_1) + \exp(ikd\hat{x}_1)\bigr) \\
&\quad = 2\,\mathsf{e}(x)\cos(kd\hat{x}_1)
\end{aligned}
$$
에 가깝습니다. $d$가 파장의 $\frac{1}{4}$이면 $kd = \frac{\pi}{2}$이므로 $\hat{x} = \pm e_1$ 방향에서는 $0$, 그것과 수직인 방향에서는 두 배입니다. 나란히 놓은 두 스피커의 소리가 방향에 따라 크게 달라지는 까닭입니다.
:::

:::counterexample[$n = 2$에서는 $k = 0$을 넣을 수 없다]
$\operatorname{Hk}_0$은 $0$에서 정해지지 않고, $x \ne 0$을 고정하고 $k \to 0+$으로 보내면 $|\Phi_k(x)|$는 $\infty$로 발산합니다. 평면에서는 $\Phi_k$가 라플라시안의 기본해의 $-1$배 $-\frac{1}{2\pi}\ln\lVert x \rVert$로 가지 않습니다. 두 함수의 차에서 $k$에 따라 발산하는 상수를 빼야 극한이 있습니다.
:::

:::counterexample[나가는 기본해만 기본해인 것은 아니다]
$\overline{\Phi_k}$도 (3)을 만족하므로 점 하나의 원천이 만드는 해라는 조건만으로는 $\Phi_k$가 정해지지 않습니다. $\frac{1}{2}(\Phi_k + \overline{\Phi_k})$는 $n = 3$에서 실수값 $\frac{\cos(kr)}{4\pi r}$이고 역시 (3)을 만족하지만, 나가는 파동과 들어오는 파동이 반씩 섞인 것입니다.
:::

## 확인 질문

:::check[$n = 1$일 때 $u = \Phi_k$는 원점에서 어떤 조건을 만족하나요?]
$u$는 원점까지 연속이고 $u'(0+) - u'(0-) = -1$입니다. $u'(0+) = -\frac{1}{2}$, $u'(0-) = \frac{1}{2}$이기 때문입니다. $-u'' - k^2u$의 오른쪽에 점 하나의 원천이 있다는 것이 이 꺾임으로 나타납니다.
:::

:::check[$n = 3$이고 $k = i\eta$, $\eta > 0$이면 $\Phi_k$는 무엇이고 어떤 방정식의 기본해인가요?]
$\Phi_k(x) = \frac{\exp(-\eta r)}{4\pi r}$이고 $-\operatorname{lap} u + \eta^2u = f$의 기본해입니다. $k$의 허수부가 양수이면 멀리에서 지수함수로 줄어듭니다.
:::
