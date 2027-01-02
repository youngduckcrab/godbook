---
title: 단일층 퍼텐셜
title_en: The Single Layer Potential
aliases: [단층 퍼텐셜, 헬름홀츠 방정식의 단일층 퍼텐셜, 점원을 곡면에 펴 놓은 음장, single layer potential, simple layer potential, acoustic single layer potential]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "31B10", "45A05"]
level: grad
summary: "삼차원의 매끄러운 곡면에 나가는 점원을 연속인 밀도로 펴 놓은 음장을 다룬다. 이 음장이 곡면 밖에서 헬름홀츠 방정식을 만족하고 방사하는 해이며 곡면을 건너 연속이라는 것, 기울기는 거리의 로그만큼까지만 커진다는 것, 파수를 바꿀 때의 변화의 크기를 증명한다."
requires: [fundamental-solution-of-the-helmholtz-equation, radiation-condition, weakly-singular-integrals-on-a-smooth-surface, surface-integral-on-a-smooth-boundary, bounded-domain-with-smooth-boundary, uniform-limit-of-continuous-maps, compact-operator, fundamental-solution-of-the-laplacian, spherical-mean-in-rn]
proof: full
sources:
  - ref: dalla-riva-luzzini-musolino-obstacle-scattering
    loc: "2절 p.5(정의), 정리 2.1 p.6"
    checked: original
    note: "출처의 기본해는 S(k, x) = −e^{ik|x|}/(4π|x|) 이어서 이 항목의 Φ_k 와 부호가 반대이다. 출처는 곡면과 밀도를 횔더 공간에서 잡고, 정리 2.1 을 문헌을 가리키며 증명 없이 적는다. 이 항목은 매끄러운 곡면과 연속인 밀도로 좁히고 모든 진술을 증명한다."
  - ref: dionne-partial-differential-equations
    loc: "Layer Potentials 절의 Single Layer Potential 소절, 정의 potential.tex:2678–2688, 연속성 potential.tex:2764–2768"
    checked: original
    note: "출처는 k = 0 인 라플라스 방정식의 단일층 퍼텐셜을 다루며, 출처의 기본해는 이 항목의 Φ₀ 과 부호가 반대이다."
  - ref: betcke-et-al-combined-potential-operators
    loc: "2.6절 식 (2.30) p.13"
    checked: original
    note: "파수가 0 으로 갈 때 두 층의 작용소가 파수 0 의 것으로 수렴한다는 것을, 기본해의 차와 그 기울기의 어림으로 보인다. (4)의 핵의 차의 어림과 같은 발상이다. 출처의 작용소는 이 사이트의 것의 2 배이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$D \subseteq \mathbb{R}^3$은 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]], $\nu$는 바깥쪽 단위법벡터, $E = \mathbb{R}^3 - \overline{D}$이다. $C(\partial D)$는 연속함수 $\partial D \to \mathbb{C}$ 전체의 공간, $\lVert \cdot \rVert_\infty$은 고른 노름이고, 경계 위의 적분과 상수 $C_D$, $R_0$, [[weakly-singular-integrals-on-a-smooth-surface|약한 특이 핵]] $K$의 작용소 $\mathsf{A}_K$는 그 항목의 것이다. $k \ge 0$에서
$$
\Phi_k(x) = \frac{e^{ik\lVert x \rVert}}{4\pi\lVert x \rVert} \qquad (x \ne 0)
$$
이다. $k > 0$이면 [[fundamental-solution-of-the-helmholtz-equation|헬름홀츠 방정식의 기본해]]이고, $\Phi_0$은 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]] $\mathfrak{v}$의 $-1$배이다. 복소숫값 함수의 기울기는 성분마다 잡고, 복소수 성분의 벡터에도 $\langle v, w \rangle = \sum_jv_jw_j$와 $\lVert v \rVert^2 = \sum_j|v_j|^2$을 쓴다.

$\varphi \in C(\partial D)$를 **밀도**로 하는 **단일층 퍼텐셜**(single layer potential)은
$$
\begin{aligned}
&\operatorname{SL}_k\varphi(x) \\
&\ = \int_{\partial D}\Phi_k(x - y)\varphi(y)\,d\sigma(y) \\
&\qquad (x \in \mathbb{R}^3)
\end{aligned}
$$
이다. $x \in \partial D$이면 적분은 약한 특이 핵의 적분이고, 이때의 값을 $\operatorname{Sl}_k\varphi(x)$로 쓴다.

다음이 성립한다.

1. (곡면 밖) $\operatorname{SL}_k\varphi$는 $\mathbb{R}^3 - \partial D$에서 매끄럽고 $\operatorname{lap}u + k^2u = 0$을 만족한다.
   - (i) $k > 0$이면 $\operatorname{SL}_k\varphi$는 [[radiation-condition|방사하는 해]]이고, $\xi \in \mathbb{S}^2$에 대하여 고르게 $r \to \infty$일 때
     $$
     \begin{aligned}
     &\operatorname{SL}_k\varphi(r\xi) \\
     &\ = \frac{e^{ikr}}{r}\bigl(A(\xi) + O(1/r)\bigr), \\
     &A(\xi) = \frac{1}{4\pi}\int_{\partial D} \\
     &\qquad e^{-ik\langle \xi, y \rangle}\,\varphi(y)\,d\sigma(y)
     \end{aligned}
     $$
     이다.
   - (ii) $k = 0$이면 $\lVert x \rVert \to \infty$일 때 $\operatorname{SL}_0\varphi(x) = O(1/\lVert x \rVert)$이다.
2. (**곡면을 건너는 연속성**) $\operatorname{SL}_k\varphi$는 $\mathbb{R}^3$ 전체에서 연속이고
   $$
   \begin{aligned}
   &|\operatorname{SL}_k\varphi(x)| \\
   &\quad \le \frac{16C_D + |\partial D|}{4\pi}\lVert \varphi \rVert_\infty
   \end{aligned}
   $$
   이다. $\operatorname{Sl}_k : C(\partial D) \to C(\partial D)$는 [[compact-operator|콤팩트 작용소]]이다.
3. (기울기의 크기) $D$만으로 정해지는 $C$가 있어 $x \notin \partial D$이면
   $$
   \begin{aligned}
   &\lVert \operatorname{grad}\operatorname{SL}_k\varphi(x) \rVert \\
   &\ \le C(1 + k)\lVert \varphi \rVert_\infty \\
   &\qquad \cdot \bigl(1 + |\ln\operatorname{dist}(x, \partial D)|\bigr)
   \end{aligned}
   $$
   이다.
4. (**파수를 바꾸기**) $k, k' \ge 0$이고 $x \ne 0$, $r = \lVert x \rVert$이면
   $$
   \begin{aligned}
   &|\Phi_k(x) - \Phi_{k'}(x)| \le \frac{|k - k'|}{4\pi}, \\
   &\lVert \operatorname{grad}(\Phi_k - \Phi_{k'})(x) \rVert \\
   &\quad \le \frac{|k^2 - k'^2|}{8\pi}
   \end{aligned}
   $$
   이고, $\Phi_k - \Phi_{k'}$의 이계 편도함수의 절댓값은 모두
   $$
   \frac{1}{4\pi}\Bigl(\frac{|k^3 - k'^3|}{3} + \frac{|k^2 - k'^2|}{2r}\Bigr)
   $$
   이하이다. 따라서 모든 $x \in \mathbb{R}^3$에서 $|\operatorname{SL}_k\varphi(x) - \operatorname{SL}_{k'}\varphi(x)| \le \frac{|k - k'|}{4\pi}|\partial D|\lVert \varphi \rVert_\infty$이다.
5. (구면, $k = 0$) $D = B(0, a)$이고 $\varphi = 1$이면 $\operatorname{SL}_01(x) = \dfrac{a^2}{\max(a, \lVert x \rVert)}$이다.
6. (먼 곳의 핵) $R > 0$, $k \ge 0$이면 $R$과 $k$만으로 정해지는 $C$가 있어, $\lVert y \rVert \le R$, $\xi \in \mathbb{S}^2$, $r \ge 2R$이고 $x = r\xi$일 때
   $$
   \begin{aligned}
   &\Phi_k(x - y) = \frac{e^{ikr}}{4\pi r}e^{-ik\langle \xi, y \rangle} + \epsilon_0, \\
   &\frac{\partial}{\partial y_j}\Phi_k(x - y) \\
   &\ = \frac{e^{ikr}}{4\pi r}\,\frac{\partial}{\partial y_j}e^{-ik\langle \xi, y \rangle} + \epsilon_j
   \end{aligned}
   $$
   이고 $|\epsilon_0|, |\epsilon_j| \le C/r^2$이다. 또 $\partial_r$가 $r$에 대한 편미분이면, 왼쪽의 두 함수에 $\partial_r - ik$를 쓴 값의 절댓값도 $C/r^2$ 이하이다.
:::

:::english
Let $D \subseteq \mathbb{R}^3$ be bounded and open with smooth boundary, $\nu$ the outward unit normal, $E = \mathbb{R}^3 - \overline{D}$; $C(\partial D)$ (complex-valued, uniform norm), $C_D$, $R_0$ and the operators $\mathsf{A}_K$ of weakly singular kernels are as in the entry on weakly singular integrals. For $k \ge 0$ let $\Phi_k(x) = e^{ik\lVert x \rVert}/(4\pi\lVert x \rVert)$. Gradients of complex functions are taken componentwise, $\langle v, w \rangle = \sum_jv_jw_j$ and $\lVert v \rVert^2 = \sum_j|v_j|^2$.

The **single layer potential** with **density** $\varphi \in C(\partial D)$ is $\operatorname{SL}_k\varphi(x) = \int_{\partial D}\Phi_k(x - y)\varphi(y)\,d\sigma(y)$, $x \in \mathbb{R}^3$; for $x \in \partial D$ it is an integral with a weakly singular kernel and is written $\operatorname{Sl}_k\varphi(x)$.

1. (Off the surface) $\operatorname{SL}_k\varphi$ is smooth on $\mathbb{R}^3 - \partial D$ and solves $\operatorname{lap}u + k^2u = 0$. (i) If $k > 0$ it is outgoing and, uniformly in $\xi \in \mathbb{S}^2$, $\operatorname{SL}_k\varphi(r\xi) = \frac{e^{ikr}}{r}(A(\xi) + O(1/r))$ with $A(\xi) = \frac{1}{4\pi}\int_{\partial D}e^{-ik\langle \xi, y \rangle}\varphi(y)\,d\sigma(y)$. (ii) If $k = 0$, $\operatorname{SL}_0\varphi(x) = O(1/\lVert x \rVert)$.
2. (**Continuity across the surface**) $\operatorname{SL}_k\varphi$ is continuous on $\mathbb{R}^3$ and $|\operatorname{SL}_k\varphi| \le \frac{16C_D + |\partial D|}{4\pi}\lVert \varphi \rVert_\infty$. $\operatorname{Sl}_k$ is a compact operator on $C(\partial D)$.
3. (Gradient) With $C$ depending only on $D$, $\lVert \operatorname{grad}\operatorname{SL}_k\varphi(x) \rVert \le C(1 + k)\lVert \varphi \rVert_\infty(1 + |\ln\operatorname{dist}(x, \partial D)|)$ for $x \notin \partial D$.
4. (**Changing the wave number**) For $k, k' \ge 0$, $x \ne 0$, $r = \lVert x \rVert$: $|\Phi_k - \Phi_{k'}| \le |k - k'|/4\pi$, $\lVert \operatorname{grad}(\Phi_k - \Phi_{k'}) \rVert \le |k^2 - k'^2|/8\pi$, and the second partial derivatives of $\Phi_k - \Phi_{k'}$ are at most $\frac{1}{4\pi}\bigl(\frac{|k^3 - k'^3|}{3} + \frac{|k^2 - k'^2|}{2r}\bigr)$ in absolute value. Hence $|\operatorname{SL}_k\varphi - \operatorname{SL}_{k'}\varphi| \le \frac{|k - k'|}{4\pi}|\partial D|\lVert \varphi \rVert_\infty$ everywhere.
5. (Sphere, $k = 0$) If $D = B(0, a)$, then $\operatorname{SL}_01(x) = a^2/\max(a, \lVert x \rVert)$.
6. (The kernel far away) For $R > 0$ and $k \ge 0$ there is $C$ depending only on $R$ and $k$ such that for $\lVert y \rVert \le R$, $\xi \in \mathbb{S}^2$, $r \ge 2R$, $x = r\xi$, the functions $\Phi_k(x - y)$ and $\partial_{y_j}\Phi_k(x - y)$ differ from $\frac{e^{ikr}}{4\pi r}e^{-ik\langle \xi, y \rangle}$ and $\frac{e^{ikr}}{4\pi r}\partial_{y_j}e^{-ik\langle \xi, y \rangle}$ by at most $C/r^2$, and $\partial_r - ik$ applied to either function is at most $C/r^2$ in absolute value.
:::

## 직관

한 점에서 나가는 구면파가 $\Phi_k(x - y)$입니다. 이런 작은 스피커를 곡면 $\partial D$에 빽빽이 붙이고, 점 $y$의 스피커를 세기와 위상 $\varphi(y)$로 울린 음장이 $\operatorname{SL}_k\varphi$입니다. 스피커마다 헬름홀츠 방정식을 만족하고 바깥으로 나가는 파동을 내므로, 겹친 음장도 곡면 밖에서는 그렇습니다.

먼 곳에서 보면 $y$의 스피커에서 오는 길은 원점에서 오는 길보다 $\langle \xi, y \rangle$만큼 짧습니다. 그래서 위상이 $e^{-ik\langle \xi, y \rangle}$만큼 어긋난 채로 더해지고, (1)의 $A(\xi)$는 그 합입니다.

곡면 위에서는 어떨까요? 스피커 하나의 바로 곁에서는 음압이 끝없이 커지지만, 스피커 하나하나의 세기는 넓이에 비례해 작습니다. 그 결과 음압은 곡면 위에서도 유한하고 곡면을 건너며 이어집니다. 변하는 것은 기울기, 곧 입자의 속도입니다. 얇은 막이 양쪽으로 공기를 밀어 내면 양쪽의 속도는 방향이 반대입니다. (5)의 구면에서 안쪽은 상수이고 바깥쪽은 $a^2/\lVert x \rVert$이므로, 값은 이어지고 반지름 방향의 도함수는 $0$에서 $-1$로 뜁니다.

(4)는 다른 쓸모가 있습니다. $\Phi_k$의 뾰족한 부분은 $k$에 따르지 않으므로 빼면 사라집니다. 파수가 $0$인 경우에 증명한 것을 모든 파수로 옮기는 다리가 됩니다.

## 증명

:::idea
곡면 밖에서는 적분 안에서 미분하고, 먼 곳의 식은 점원 하나의 식을 고르게 더해서 얻습니다. 연속성은 점원의 뾰족한 부분을 잘라 낸 연속함수들의 고른 극한이라는 것에서 나옵니다.
:::

:::hint
$\theta_\varepsilon(x, y)\Phi_k(x - y)$는 $(x, y) \in \mathbb{R}^3 \times \partial D$에 대하여 연속입니다. 잘라 낸 부분의 크기를 $x$가 곡면 위에 있든 없든 똑같이 누르세요.
:::

:::hint
(4)에서는 $e^{ikr} - e^{ik'r}$을 파수에 대한 적분으로 쓰면 분모의 $r$이 지워집니다.
:::

:::proof
$C$는 진술에 적은 것만으로 정해지는 상수이고 자리마다 다를 수 있다.

**(6).** $s = \lVert x - y \rVert$, $\hat{w} = (x - y)/s$라 하자. $s \ge r - R \ge r/2$이고 $\alpha = r - \langle \xi, y \rangle \ge r/2$이다. $s^2 = \alpha^2 + \lVert y \rVert^2 - \langle \xi, y \rangle^2$이므로
$$
0 \le s - \alpha \le \frac{\lVert y \rVert^2}{s + \alpha} \le \frac{R^2}{r}
$$
이다. 따라서 $e^{iks}$와 $e^{ikr}e^{-ik\langle \xi, y \rangle}$의 차는 $kR^2/r$ 이하이고, $|1/s - 1/r| \le R/(rs) \le 2R/r^2$이므로 첫 식이 나온다. 또
$$
\begin{aligned}
\lVert \hat{w} - \xi \rVert &\le \frac{\lVert y \rVert}{r} + s\Bigl|\frac{1}{s} - \frac{1}{r}\Bigr| \\
&\le \frac{2R}{r}
\end{aligned}
$$
이다. $z \ne 0$에서
$$
\operatorname{grad}\Phi_k(z) = \Phi_k(z)\Bigl(ik - \frac{1}{\lVert z \rVert}\Bigr)\frac{z}{\lVert z \rVert}
$$
이므로 $\frac{\partial}{\partial y_j}\Phi_k(x - y) = \Phi_k(x - y)(-ik + 1/s)\hat{w}_j$이고, 이것은 $\frac{e^{ikr}}{4\pi r}e^{-ik\langle \xi, y \rangle}(-ik\xi_j)$와 $C/r^2$ 이하만큼 다르다. 이것이 둘째 식이다.

$x = r\xi$에서 $\partial_rs = \langle \xi, \hat{w} \rangle$이고 $1 - \langle \xi, \hat{w} \rangle = \frac{1}{2}\lVert \hat{w} - \xi \rVert^2 \le 2R^2/r^2$이다. 따라서
$$
\begin{aligned}
&(\partial_r - ik)\Phi_k(x - y) \\
&\ = \Phi_k(x - y)\Bigl(ik(\langle \xi, \hat{w} \rangle - 1) \\
&\qquad\quad - \frac{\langle \xi, \hat{w} \rangle}{s}\Bigr)
\end{aligned}
$$
의 절댓값은 $C/r^2$ 이하이다. $f_j = \Phi_k(x - y)(-ik + 1/s)\hat{w}_j$에서는 $\hat{w}_j$와 $1/s$을 미분한 항의 크기가 $|\partial_r\hat{w}_j| \le 2/s$와 $|\partial_r(1/s)| \le 1/s^2$에 의해 $C/r^2$ 이하이고, 남는 항은 $(\partial_r - ik)\Phi_k(x - y)$에 유계인 수를 곱한 것이므로 $(\partial_r - ik)f_j$의 크기도 $C/r^2$ 이하이다.

**(1).** $\Phi_k(x - y)$의 $x$에 대한 모든 편도함수는 $(\mathbb{R}^3 - \partial D) \times \partial D$에서 연속이고 $\Phi_k$는 $0$ 밖에서 방정식을 만족하므로(헬름홀츠 방정식의 기본해의 (1), $k = 0$이면 라플라시안의 기본해의 (1)), 매끄러운 곡면의 약한 특이 적분의 (6)에 의해 $\operatorname{SL}_k\varphi$는 매끄럽고 방정식을 만족한다. $\overline{D} \subseteq C(0, R)$인 $R > 0$을 잡는다. (6)의 첫 식에 $\varphi(y)$를 곱해 적분하면 $A$의 식과 (ii)가 나온다. 또 적분 안에서 미분하면 $|(\partial_r - ik)\operatorname{SL}_k\varphi(r\xi)| \le C|\partial D|\lVert \varphi \rVert_\infty/r^2$이므로 제곱을 반지름이 $r$인 구면에서 적분한 것은 $r^{-2}$의 상수배 이하이고 $0$으로 간다. 이것이 방사하는 해의 정의이다.

**(2).** $x \in \mathbb{R}^3$, $0 < \varepsilon \le 1$에서
$$
\begin{aligned}
&F_\varepsilon(x) = \int_{\partial D} \\
&\qquad \theta_\varepsilon(x, y)\Phi_k(x - y)\varphi(y)\,d\sigma(y)
\end{aligned}
$$
라 하자. 피적분함수는 $\lVert x - y \rVert < \varepsilon$에서 $0$이므로 $\mathbb{R}^3 \times \partial D$에서 연속이고, $F_\varepsilon$은 $\mathbb{R}^3$에서 연속이다(같은 항목의 (6)). $x \in \partial D$이면 같은 항목의 (2)의 (i)에서 $|F_\varepsilon(x) - \operatorname{SL}_k\varphi(x)| \le \frac{4}{\pi}C_D\varepsilon\lVert \varphi \rVert_\infty$이다. $x \notin \partial D$이면 $2\varepsilon' < \operatorname{dist}(x, \partial D)$인 $\varepsilon' < \varepsilon$에서 $\theta_{\varepsilon'}(x, \cdot) = 1$이므로, (1)의 (ii)에서 같은 어림이 나온다. 그래서 $\operatorname{SL}_k\varphi$는 연속함수의 고른 극한이고 [[uniform-limit-of-continuous-maps|연속]]이다. $\varepsilon = 1$일 때 $|F_1(x)| \le \frac{1}{4\pi}|\partial D|\lVert \varphi \rVert_\infty$이므로 크기의 어림이 나온다. $\Phi_k(x - y)$를 $\partial D$의 두 점에 제한한 것은 $M = 1/(4\pi)$인 약한 특이 핵이므로 $\operatorname{Sl}_k$는 콤팩트이다.

**(3).** $h = \operatorname{dist}(x, \partial D)$, $h_1 = \min(1, R_0/2)$라 하자. $s = \lVert x - y \rVert \ge h$에서 $\lVert \operatorname{grad}\Phi_k(x - y) \rVert \le \frac{1}{4\pi}(k/s + 1/s^2)$이고, (2)의 증명에서 $\int_{\partial D}s^{-1}d\sigma(y) \le 16C_D + |\partial D|$이다. $h \ge h_1$이면 $s^{-2} \le h_1^{-1}s^{-1}$이므로 기울기는 $C(1 + k)\lVert \varphi \rVert_\infty$ 이하이다. $h < h_1$이면 약한 특이 적분의 (3)의 (iii)에 의해 $x = z + h\nu(z)$이거나 $x = z - h\nu(z)$인 $z \in \partial D$가 있고, 그 항목의 (4)의 (i)과 (ii)에서 $s^{-2} \le 4(\lVert z - y \rVert + h)^{-2}$의 적분이 $C(1 + |\ln h|)$ 이하이다.

**(4).** $r > 0$에서
$$
\begin{aligned}
&\Phi_k(x) - \Phi_{k'}(x) \\
&\quad = \frac{e^{ikr} - e^{ik'r}}{4\pi r} = \frac{i}{4\pi}\int_{k'}^ke^{itr}\,dt
\end{aligned}
$$
이다. 피적분함수의 $x$에 대한 기울기는 $ite^{itr}x/r$이고, 이계 편도함수는
$$
-t^2e^{itr}\frac{x_jx_l}{r^2} + \frac{ite^{itr}}{r}\Bigl(\delta_{jl} - \frac{x_jx_l}{r^2}\Bigr)
$$
이다($\delta_{jl}$은 $j = l$이면 $1$, 아니면 $0$). $|x_jx_l|/r^2 \le 1$이고 괄호의 절댓값도 $1$ 이하이므로 크기는 차례로 $t$와 $t^2 + t/r$ 이하이다. 적분하면 세 어림이 나온다. $x \notin \partial D$에서 첫 어림을 적분하면 마지막 어림이 나오고, $x \in \partial D$에서는 연속성으로 얻는다.

**(5).** $\lVert x \rVert \ne a$이면 [[surface-integral-on-a-smooth-boundary|경계 위의 적분]]의 (4)와 라플라시안의 기본해의 (5)의 (i)에 의해, [[spherical-mean-in-rn|구면 위의 평균]] $\mathsf{m}$으로
$$
\begin{aligned}
\operatorname{SL}_01(x) &= -4\pi a^2\,\mathsf{m}_\omega\bigl(\mathfrak{v}(x - a\omega)\bigr) \\
&= \frac{4\pi a^2}{4\pi\max(a, \lVert x \rVert)}
\end{aligned}
$$
이다. $\lVert x \rVert = a$에서는 (2)의 연속성으로 같은 식이 성립한다.
:::

## 예시와 반례

:::example[단위구면에 고르게 붙인 스피커]
$D = B(0, 1)$, $\varphi = 1$, $k > 0$이라 합시다. $r = \lVert x \rVert > 0$, $r \ne 1$이고 $y \in \mathbb{S}^2$이면 $s^2 = 1 + r^2 - 2\langle x, y \rangle$입니다. $u = \langle x/r, y \rangle$로 평균을 구간의 적분으로 바꾸면 $s\,ds = -r\,du$이므로
$$
\begin{aligned}
\operatorname{SL}_k1(x) &= 2\pi\int_{-1}^1\frac{e^{iks}}{4\pi s}\,du \\
&= \frac{1}{2r}\int_{|1 - r|}^{1 + r}e^{iks}\,ds
\end{aligned}
$$
입니다. 적분하면
$$
\operatorname{SL}_k1(x) =
\begin{cases}
e^{ik}\,\dfrac{\sin kr}{kr} & (r < 1), \\[2ex]
\dfrac{\sin k}{k}\,\dfrac{e^{ikr}}{r} & (r > 1)
\end{cases}
$$
입니다. $r = 1$에서 두 식은 모두 $e^{ik}\frac{\sin k}{k}$이므로 (2)와 맞습니다. 바깥의 음장은 원점에 놓인 점원 하나의 음장과 모양이 같고, $A = \frac{\sin k}{k}$는 (1)의 식에서도 나옵니다.
:::

:::example[바깥에서 들리지 않는 스피커]
앞의 예시에서 $k = \pi$이면 $\sin k = 0$이므로 $r \ge 1$에서 $\operatorname{SL}_\pi1 = 0$입니다. 구면의 스피커가 모두 같은 세기로 울리는데 바깥에서는 어디서도 소리가 없습니다. 안쪽의 음장은 $-\frac{\sin\pi r}{\pi r}$이고, 구면에서 $0$인 정상파입니다. 밀도 $\varphi = 1$은 영함수가 아니지만 $\operatorname{Sl}_\pi\varphi = 0$이므로 $\operatorname{Sl}_\pi$는 단사가 아닙니다.
:::

:::counterexample[곡면을 건너는 기울기]
(2)의 연속성은 기울기로 넓어지지 않습니다. $D = B(0, 1)$, $k = 0$, $\varphi = 1$이면 (5)에 의해 $r < 1$에서 기울기는 $0$이고, $r > 1$에서는 크기가 $r^{-2}$이고 원점을 향합니다. $r \to 1$일 때 바깥쪽 기울기의 반지름 성분은 $-1$로 가므로, 기울기는 구면의 어느 점에서도 연속으로 이어지지 않습니다.
:::

## 확인 질문

:::check[$D = B(0, 1)$ 이고 $\varphi = 1$ 일 때 (4)의 마지막 어림에서 $k' = 0$ 으로 두고 원점에서의 값을 비교하면 얼마나 정확한가요?]
원점에서 $s = 1$이므로 $\operatorname{SL}_k1(0) = e^{ik}$, $\operatorname{SL}_01(0) = 1$입니다. 어림의 오른쪽은 $\frac{k}{4\pi} \cdot 4\pi = k$이고, 실제 차는 $|e^{ik} - 1| = 2|\sin(k/2)|$입니다. $k \to 0$일 때 두 수의 비는 $1$로 가므로 상수를 더 줄일 수 없습니다.
:::

:::check[$\Phi_k$ 대신 그 켤레를 핵으로 쓰면 (1)과 (2) 가운데 무엇이 바뀌나요?]
그 퍼텐셜은 $\operatorname{SL}_k\overline{\varphi}$의 켤레입니다. 방정식은 계수가 실수라서 그대로 성립하고 (2)의 연속성과 크기의 어림도 그대로입니다. 바뀌는 것은 방사 조건입니다. 먼 곳에서 $e^{-ikr}/r$에 비례하는 들어오는 파동이 되므로, 영함수가 아닌 $A$를 가지면 방사하는 해가 아닙니다.
:::
