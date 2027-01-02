---
title: 매끄러운 곡면의 약한 특이 적분
title_en: Weakly Singular Integrals on a Smooth Surface
aliases: [약한 특이 핵, 약한 특이 핵의 적분작용소, 곡면 위의 특이 적분, weakly singular kernel, weakly singular integral operator, continuous kernel of order one]
kind: theorem
field: real-analysis
msc: ["45E99", "47G10", "31B10"]
level: grad
summary: "경계가 매끄러운 삼차원 영역의 경계면에서, 두 점이 가까워질 때 거리의 역수만큼 커지는 핵의 적분을 잘라 낸 적분의 극한으로 정한다. 그 적분작용소가 연속함수의 공간에서 콤팩트하다는 것과, 핵의 한 점이 곡면 밖에서 곡면으로 다가올 때 적분이 고르게 수렴할 조건을 증명한다."
requires: [surface-integral-on-a-smooth-boundary, bounded-domain-with-smooth-boundary, divergence-theorem-on-smooth-domains, smooth-bump-functions, space-of-bounded-functions-is-banach, separable-normed-space, stone-weierstrass-theorem, compact-operator, invertible-operators-and-neumann-series, riesz-theory-of-compact-operators, continuous-on-compact-is-uniformly-continuous, extreme-value-theorem-for-compact-spaces, uniform-limit-of-continuous-maps, mean-value-inequality, connected-space, distance-to-a-set, spherical-mean-in-rn]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Layer Potentials 절의 Integral Operators 소절, 핵의 정의 potential.tex:1279–1302, 적분의 크기 potential.tex:1498–1509, 연속성 potential.tex:1611–1615, 콤팩트성 potential.tex:1543–1547; 법벡터의 어림 potential.tex:1900–1904, 2985–2999"
    checked: original
    note: "출처는 경계가 C² 인 영역의 경계 위에서 거리의 −α 제곱만큼 커지는 핵을 다루고, 이 항목의 약한 특이 핵은 출처의 n = 3, α = 1 인 연속 핵에 해당한다. 출처는 르베그 적분을 쓰고 제곱적분가능한 함수의 공간에서 콤팩트성을 보인다. 이 항목은 연속함수의 경계 위의 적분만 쓰므로 적분을 잘라 낸 것의 극한으로 정했고, 콤팩트성은 연속함수의 공간에서 보인다. 넓이의 어림을 발산 정리로 얻는 증명과 (4)의 진술은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$D \subseteq \mathbb{R}^3$은 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]], $\nu$는 바깥쪽 단위법벡터, $E = \mathbb{R}^3 - \overline{D}$이고, $R_0 > 0$은 그 항목의 (4)의 수, 곧 모든 $p \in \partial D$에서 $B(p - R_0\nu(p), R_0) \subseteq D$이고 $B(p + R_0\nu(p), R_0) \subseteq E$인 수이다. $D$가 연결이라고는 가정하지 않는다. $C(\partial D)$는 연속함수 $\partial D \to \mathbb{C}$ 전체의 공간이고 [[space-of-bounded-functions-is-banach|고른 노름]] $\lVert \cdot \rVert_\infty$을 준다. $h \in C(\partial D)$의 적분은 [[surface-integral-on-a-smooth-boundary|경계 위의 적분]]을 써서
$$
\begin{aligned}
&\int_{\partial D}h\,d\sigma \\
&\ = \int_{\partial D}\operatorname{Re}h\,d\sigma + i\int_{\partial D}\operatorname{Im}h\,d\sigma
\end{aligned}
$$
로 정한다. $\bigl|\int_{\partial D}h\,d\sigma\bigr| \le \int_{\partial D}|h|\,d\sigma$이다. $d$는 $\partial D$의 두 점 사이의 거리의 최댓값이다.

**자르는 함수.** [[smooth-bump-functions|매끄러운 범프 함수]]의 $\lambda$로
$$
\theta(t) = \frac{\lambda(t - 1)}{\lambda(t - 1) + \lambda(2 - t)}
$$
라 하자. $\theta : \mathbb{R} \to [0, 1]$은 매끄럽고 감소하지 않으며 $t \le 1$에서 $0$, $t \ge 2$에서 $1$이다. $\varepsilon > 0$이면 $\theta_\varepsilon(x, y) = \theta(\lVert x - y \rVert/\varepsilon)$로 쓴다.

**약한 특이 핵.** 연속함수 $K : \{(x, y) \in \partial D \times \partial D : x \ne y\} \to \mathbb{C}$와 실수 $M \ge 0$이 모든 $x \ne y$에서 $|K(x, y)| \le M/\lVert x - y \rVert$를 만족할 때 $K$를 $\partial D$의 **약한 특이 핵**(weakly singular kernel)이라 한다. 곱 $\theta_\varepsilon K$는 $x = y$에서 $0$으로 두면 $\partial D \times \partial D$에서 연속이다. $\varphi \in C(\partial D)$와 $x \in \partial D$에 대하여
$$
\begin{aligned}
&\mathsf{A}_K\varphi(x) = \lim_{\varepsilon \to 0+}\int_{\partial D} \\
&\qquad \theta_\varepsilon(x, y)K(x, y)\varphi(y)\,d\sigma(y)
\end{aligned}
$$
로 정하고 이것을 $\int_{\partial D}K(x, y)\varphi(y)\,d\sigma(y)$로도 쓴다. 경계 위의 적분은 연속함수에만 정해져 있으므로, $y = x$에서 정해지지 않은 피적분함수의 적분은 늘 이 극한을 뜻한다.

다음이 성립한다. $C_D$는 $D$만으로 정해지는 양수이다.

1. (넓이의 크기) $x \in \mathbb{R}^3$이라 하자.
   - (i) $r > 0$이고 $h : \partial D \to [0, 1]$이 연속이며 $B(x, r)$ 밖에서 $0$이면 $\int_{\partial D}h\,d\sigma \le C_Dr^2$이다.
   - (ii) $0 < \varepsilon' < \varepsilon$이면
     $$
     \begin{aligned}
     &\int_{\partial D}\bigl(\theta_{\varepsilon'}(x, y) - \theta_\varepsilon(x, y)\bigr) \\
     &\qquad \cdot \frac{d\sigma(y)}{\lVert x - y \rVert} \le 16C_D\varepsilon
     \end{aligned}
     $$
     이다. $\lVert x - y \rVert \le \varepsilon'$인 $y$에서 피적분함수는 $0$으로 읽는다.
2. (**작용소**) $K$가 위와 같은 약한 특이 핵이라 하자.
   - (i) 극한은 $x$에 대하여 고르고, $\theta_\varepsilon$으로 자른 적분과 극한의 차는 $16C_DM\varepsilon\lVert \varphi \rVert_\infty$ 이하이다. $\mathsf{A}_K\varphi \in C(\partial D)$이고 $\lVert \mathsf{A}_K\varphi \rVert_\infty \le 16C_DMd\lVert \varphi \rVert_\infty$이다. $|K| \le M_0$이면 $\lVert \mathsf{A}_K\varphi \rVert_\infty \le M_0|\partial D|\lVert \varphi \rVert_\infty$이다. $K$가 $\partial D \times \partial D$ 위의 연속함수의 제한이면 $\mathsf{A}_K\varphi(x)$는 보통의 적분이다. $\mathsf{A}_K$는 $K$에 대하여 선형이다.
   - (ii) $\mathsf{A}_K : C(\partial D) \to C(\partial D)$는 [[compact-operator|콤팩트 작용소]]이다. 모든 $\tau > 0$에 대하여 $p_1, \dots, p_m, q_1, \dots, q_m \in C(\partial D)$가 있어, 핵이 $P(x, y) = \sum_{j=1}^mp_j(x)q_j(y)$인 작용소 $\mathsf{A}_P$가 $\lVert \mathsf{A}_K - \mathsf{A}_P \rVert_{\mathrm{op}} \le \tau$를 만족한다.
   - (iii) $K^t(x, y) = K(y, x)$도 약한 특이 핵이고, 모든 $\varphi, \psi \in C(\partial D)$에서
     $$
     \begin{aligned}
     &\int_{\partial D}(\mathsf{A}_K\varphi)\psi\,d\sigma \\
     &\quad = \int_{\partial D}\varphi\,\mathsf{A}_{K^t}\psi\,d\sigma
     \end{aligned}
     $$
     이다.
3. (법벡터의 방향)
   - (i) $x, y \in \partial D$이면 $|\langle x - y, \nu(y) \rangle| \le \dfrac{\lVert x - y \rVert^2}{2R_0}$이다.
   - (ii) 실수 $L$이 있어 모든 $x, y \in \partial D$에서 $\lVert \nu(x) - \nu(y) \rVert \le L\lVert x - y \rVert$이다.
   - (iii) $x \notin \partial D$이고 $h$가 [[distance-to-a-set|거리]] $\operatorname{dist}(x, \partial D)$이면 $z \in \partial D$가 있어, $x \in E$일 때 $x = z + h\nu(z)$이고 $x \in D$일 때 $x = z - h\nu(z)$이다. 거꾸로 $z \in \partial D$이고 $0 < h \le R_0$이면 $z + h\nu(z) \in E$, $z - h\nu(z) \in D$이고 두 점에서 $\partial D$까지의 거리는 $h$이다.
4. (**곡면 가까이의 점**) $z \in \partial D$라 하자.
   - (i) $0 < h \le R_0/2$이고 $x = z + h\nu(z)$이거나 $x = z - h\nu(z)$이면, 모든 $y \in \partial D$에서
     $$
     \begin{aligned}
     &\tfrac{1}{2}(\lVert z - y \rVert + h) \\
     &\quad \le \lVert x - y \rVert \\
     &\quad \le \lVert z - y \rVert + h
     \end{aligned}
     $$
     이다.
   - (ii) 모든 $h > 0$, $\delta > 0$에서
     $$
     \begin{aligned}
     &\int_{\partial D}\frac{h\,d\sigma(y)}{(\lVert z - y \rVert + h)^3} \\
     &\quad \le 36C_D, \\
     &\int_{\partial D}\frac{1 - \theta_\delta(z, y)}{\lVert z - y \rVert + h}\,d\sigma(y) \\
     &\quad \le 16C_D\delta
     \end{aligned}
     $$
     이다. $D$만으로 정해지는 $C'$이 있어 $0 < h \le 1$이면 $\int_{\partial D}(\lVert z - y \rVert + h)^{-2}\,d\sigma(y) \le C'(1 + |\ln h|)$이다.
   - (iii) (**다가가기**) $h_0 > 0$이고, $0 \le h \le h_0$, $z, y \in \partial D$이며 $(y, h) \ne (z, 0)$인 $(z, y, h)$에서 정해진 함수 $\kappa$가 연속이며
     $$
     \begin{aligned}
     &|\kappa(z, y, h)| \\
     &\ \le \frac{M}{\lVert z - y \rVert + h} \\
     &\qquad + \frac{Mh}{(\lVert z - y \rVert + h)^3}
     \end{aligned}
     $$
     를 만족한다고 하자. 그러면 $\kappa(\cdot, \cdot, 0)$은 약한 특이 핵이고, $\varphi \in C(\partial D)$이면 $h \to 0+$일 때
     $$
     \begin{aligned}
     &\int_{\partial D}\kappa(z, y, h) \\
     &\qquad \cdot \bigl(\varphi(y) - \varphi(z)\bigr)\,d\sigma(y)
     \end{aligned}
     $$
     는 $z$에 대하여 고르게 $\int_{\partial D}\kappa(z, y, 0)(\varphi(y) - \varphi(z))\,d\sigma(y)$로 간다. 오른쪽 어림에 둘째 항이 없으면 $\int_{\partial D}\kappa(z, y, h)\varphi(y)\,d\sigma(y)$도 고르게 $\int_{\partial D}\kappa(z, y, 0)\varphi(y)\,d\sigma(y)$로 간다.
5. (단사와 전사) $K$가 약한 특이 핵이고 $\lambda \in \mathbb{C}$, $\lambda \ne 0$이면, $\lambda i_X + \mathsf{A}_K$($i_X$는 $X = C(\partial D)$의 항등함수)가 단사인 것은 정확히 전사일 때이고, 그때 역함수는 유계 작용소이다.
6. (곡면 밖의 매개변수) $O \subseteq \mathbb{R}^m$이 열린집합이고 $\kappa : O \times \partial D \to \mathbb{C}$가 연속이며 $\varphi \in C(\partial D)$라 하자. $F(x) = \int_{\partial D}\kappa(x, y)\varphi(y)\,d\sigma(y)$는 $O$에서 연속이다. $x_j$에 대한 편도함수 $\partial_j\kappa$가 $O \times \partial D$에서 있고 연속이면 $\partial_jF(x) = \int_{\partial D}\partial_j\kappa(x, y)\varphi(y)\,d\sigma(y)$이고 연속이다. 따라서 $x$에 대한 $\kappa$의 모든 차수의 편도함수가 $O \times \partial D$에서 연속이면 $F$는 매끄럽고, 상수 계수의 선형 미분 연산자를 적분 안으로 옮길 수 있다.
:::

:::english
Let $D \subseteq \mathbb{R}^3$ be bounded and open with smooth boundary, not assumed connected, $\nu$ the outward unit normal, $E = \mathbb{R}^3 - \overline{D}$, and $R_0 > 0$ such that $B(p - R_0\nu(p), R_0) \subseteq D$ and $B(p + R_0\nu(p), R_0) \subseteq E$ for all $p \in \partial D$. $C(\partial D)$ is the space of continuous functions $\partial D \to \mathbb{C}$ with the uniform norm; surface integrals of complex functions are taken on real and imaginary parts, and $|\int h\,d\sigma| \le \int|h|\,d\sigma$. Let $d$ be the diameter of $\partial D$.

**Cut-off.** With $\lambda$ as in the entry on bump functions, $\theta(t) = \lambda(t-1)/(\lambda(t-1) + \lambda(2-t))$ is smooth, nondecreasing, $0$ for $t \le 1$ and $1$ for $t \ge 2$; $\theta_\varepsilon(x, y) = \theta(\lVert x - y \rVert/\varepsilon)$.

A continuous $K : \{x \ne y\} \to \mathbb{C}$ on $\partial D \times \partial D$ with $|K(x, y)| \le M/\lVert x - y \rVert$ is called a **weakly singular kernel**. For $\varphi \in C(\partial D)$ put
$$
\begin{aligned}
&\mathsf{A}_K\varphi(x) = \lim_{\varepsilon \to 0+}\int_{\partial D} \\
&\qquad \theta_\varepsilon(x, y)K(x, y)\varphi(y)\,d\sigma(y),
\end{aligned}
$$
also written $\int_{\partial D}K(x, y)\varphi(y)\,d\sigma(y)$. Since surface integrals are defined for continuous functions only, an integral whose integrand is undefined at $y = x$ always means this limit.

The following hold, with $C_D > 0$ depending only on $D$.

1. (Area) Let $x \in \mathbb{R}^3$. (i) If $h : \partial D \to [0, 1]$ is continuous and $0$ outside $B(x, r)$, then $\int_{\partial D}h\,d\sigma \le C_Dr^2$. (ii) For $0 < \varepsilon' < \varepsilon$, $\int_{\partial D}(\theta_{\varepsilon'} - \theta_\varepsilon)(x, y)\lVert x - y \rVert^{-1}d\sigma(y) \le 16C_D\varepsilon$, the integrand being read as $0$ where $\lVert x - y \rVert \le \varepsilon'$.
2. (**The operator**) Let $K$ be as above. (i) The limit is uniform in $x$ with error at most $16C_DM\varepsilon\lVert \varphi \rVert_\infty$; $\mathsf{A}_K\varphi \in C(\partial D)$ and $\lVert \mathsf{A}_K\varphi \rVert_\infty \le 16C_DMd\lVert \varphi \rVert_\infty$. If $|K| \le M_0$, then $\lVert \mathsf{A}_K\varphi \rVert_\infty \le M_0|\partial D|\lVert \varphi \rVert_\infty$. If $K$ is the restriction of a continuous function on $\partial D \times \partial D$, $\mathsf{A}_K\varphi(x)$ is the ordinary integral. $\mathsf{A}_K$ is linear in $K$. (ii) $\mathsf{A}_K$ is a compact operator on $C(\partial D)$; for every $\tau > 0$ there are $p_j, q_j \in C(\partial D)$, $j \le m$, such that the kernel $P(x, y) = \sum_jp_j(x)q_j(y)$ gives $\lVert \mathsf{A}_K - \mathsf{A}_P \rVert_{\mathrm{op}} \le \tau$. (iii) $K^t(x, y) = K(y, x)$ is weakly singular and $\int(\mathsf{A}_K\varphi)\psi\,d\sigma = \int\varphi\,\mathsf{A}_{K^t}\psi\,d\sigma$.
3. (Normals) (i) $|\langle x - y, \nu(y) \rangle| \le \lVert x - y \rVert^2/(2R_0)$ for $x, y \in \partial D$. (ii) $\nu$ is Lipschitz on $\partial D$ with some constant $L$. (iii) If $x \notin \partial D$ and $h = \operatorname{dist}(x, \partial D)$, there is $z \in \partial D$ with $x = z + h\nu(z)$ when $x \in E$ and $x = z - h\nu(z)$ when $x \in D$. Conversely, for $z \in \partial D$ and $0 < h \le R_0$, $z + h\nu(z) \in E$, $z - h\nu(z) \in D$, and both have distance $h$ from $\partial D$.
4. (**Points near the surface**) Let $z \in \partial D$. (i) If $0 < h \le R_0/2$ and $x = z \pm h\nu(z)$, then $\frac{1}{2}(\lVert z - y \rVert + h) \le \lVert x - y \rVert \le \lVert z - y \rVert + h$ for all $y \in \partial D$. (ii) For all $h, \delta > 0$, $\int h(\lVert z - y \rVert + h)^{-3}d\sigma(y) \le 36C_D$ and $\int(1 - \theta_\delta(z, y))(\lVert z - y \rVert + h)^{-1}d\sigma(y) \le 16C_D\delta$; for $0 < h \le 1$, $\int(\lVert z - y \rVert + h)^{-2}d\sigma(y) \le C'(1 + |\ln h|)$ with $C'$ depending only on $D$. (iii) (**Approach**) Let $\kappa(z, y, h)$ be continuous for $z, y \in \partial D$, $0 \le h \le h_0$, $(y, h) \ne (z, 0)$, and $|\kappa| \le M\bigl((\lVert z - y \rVert + h)^{-1} + h(\lVert z - y \rVert + h)^{-3}\bigr)$. Then $\kappa(\cdot, \cdot, 0)$ is weakly singular and, as $h \to 0+$, $\int\kappa(z, y, h)(\varphi(y) - \varphi(z))\,d\sigma(y) \to \int\kappa(z, y, 0)(\varphi(y) - \varphi(z))\,d\sigma(y)$ uniformly in $z$. If the bound holds without the second term, also $\int\kappa(z, y, h)\varphi(y)\,d\sigma(y) \to \int\kappa(z, y, 0)\varphi(y)\,d\sigma(y)$ uniformly.
5. For a weakly singular $K$ and $\lambda \ne 0$ in $\mathbb{C}$, $\lambda i_X + \mathsf{A}_K$ ($i_X$ the identity map of $X = C(\partial D)$) is injective exactly when it is surjective, and then its inverse is bounded.
6. (Parameters off the surface) Let $O \subseteq \mathbb{R}^m$ be open, $\kappa : O \times \partial D \to \mathbb{C}$ continuous and $F(x) = \int_{\partial D}\kappa(x, y)\varphi(y)\,d\sigma(y)$. Then $F$ is continuous. If $\partial_j\kappa$ (in $x_j$) exists and is continuous on $O \times \partial D$, then $\partial_jF(x) = \int\partial_j\kappa(x, y)\varphi(y)\,d\sigma(y)$, and this is continuous. Hence $F$ is smooth if all $x$-derivatives of $\kappa$ are continuous on $O \times \partial D$, and linear differential operators with constant coefficients may be taken under the integral.
:::

## 직관

곡면에 전하를 펴 바르고 곡면 위의 한 점에서 퍼텐셜을 잰다고 합시다. 바로 옆의 전하는 거리 $s$에 대하여 $1/s$만큼 크게 기여합니다. 그래도 합은 유한합니다. 거리가 $s$쯤인 전하가 놓인 고리의 넓이가 $s$에 비례하므로, 고리 하나의 기여는 $s \cdot 1/s$, 곧 고리의 폭만큼이기 때문입니다. 거리가 $\varepsilon$ 이하인 곳을 통째로 버려도 오차는 $\varepsilon$의 상수배입니다. (1)과 (2)는 이 셈을 적은 것입니다.

이 사이트의 경계 위의 적분은 연속함수에만 정해져 있습니다. 그래서 곡면의 조각을 오려 내는 대신 $0$에서 $1$로 부드럽게 올라가는 $\theta_\varepsilon$을 곱합니다. 고리도 두 배씩 작아지는 폭의 부드러운 띠로 바꾸어 셉니다.

$\theta_\varepsilon K$는 연속인 핵이고, 연속인 핵은 $p(x)q(y)$ 꼴의 유한 합으로 고르게 어림됩니다. 그런 핵의 작용소는 상이 유한차원입니다. 그래서 $\mathsf{A}_K$는 유한차원의 작용소로 얼마든지 가깝게 어림되고, 여기서 콤팩트성이 나옵니다. 콤팩트성의 값은 (5)에 있습니다. 적분방정식의 해가 있는지를 묻는 대신 동차방정식의 해가 $0$뿐인지만 확인하면 됩니다.

(4)는 곡면에 닿지 않고 다가가는 점을 위한 것입니다. 곡면에서 $h$만큼 떨어진 점에서는 핵이 아무리 커도 $1/h$의 거듭제곱 정도이지만, $h$가 작아지면 그 어림은 쓸모가 없습니다. 거리를 $\lVert z - y \rVert + h$로 재면 $h$에 따르지 않는 상수로 적분이 눌립니다. $h/(\lVert z - y \rVert + h)^3$은 다가가도 작아지지 않는 가장 큰 크기라서, 그 몫은 $\varphi(y) - \varphi(z)$가 $z$ 가까이에서 작다는 것으로 누릅니다.

## 증명

:::idea
넓이의 어림은 $\nu$를 공간 전체로 늘인 벡터장에 발산 정리를 써서 부피의 어림으로 바꿉니다. 나머지 적분은 거리가 두 배씩 달라지는 띠로 나누어 등비급수로 더합니다. 콤팩트성은 잘라 낸 연속 핵을 다항식으로 어림해 얻습니다.
:::

:::hint
$|\partial D|$의 일부를 재는 적분 $\int_{\partial D}h\,d\sigma$를 $\int_{\partial D}\langle hN, \nu \rangle\,d\sigma$로 쓰세요. $N$은 경계에서 $\nu$와 같은 매끄러운 벡터장입니다.
:::

:::hint
$\theta_{\varepsilon/2} - \theta_\varepsilon$은 거리가 $\varepsilon/2$와 $2\varepsilon$ 사이인 곳에서만 $0$이 아닙니다.
:::

:::hint
(4)의 (iii)에서는 $\theta_\delta$로 $z$의 둘레와 먼 곳을 나누세요. 먼 곳에서는 핵이 콤팩트 집합 위의 연속함수입니다.
:::

:::proof
**준비.** $\lambda(t) > 0$인 것은 정확히 $t > 0$일 때이므로([[smooth-bump-functions|매끄러운 범프 함수]]의 (1)) $\theta$의 분모는 늘 양수이고, $\theta$는 매끄러우며 $t \le 1$에서 $0$, $t \ge 2$에서 $1$이다. $\lambda(t - 1)$은 감소하지 않고 $\lambda(2 - t)$는 증가하지 않으므로 $\theta$는 감소하지 않는다. 복소수 $\int h\,d\sigma$에 절댓값이 $1$인 $c$를 곱해 $0$ 이상인 실수로 만들면 $|\int h\,d\sigma| = \int\operatorname{Re}(ch)\,d\sigma \le \int|h|\,d\sigma$이다. $\partial D$와 그 곱은 콤팩트이므로 그 위의 연속함수는 고르게 연속이다([[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상]]의 (1)).

**(1)의 (i).** [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]의 (2)의 (iii)에 의해, 콤팩트 집합 밖에서 $0$이고 $\partial D$에서 $N = \nu$인 매끄러운 $N : \mathbb{R}^3 \to \mathbb{R}^3$이 있다. $\lVert N \rVert \le b_0$, $|\operatorname{div}N| \le b_1$, $|\theta'| \le b_2$인 실수를 잡는다. $y \in \mathbb{R}^3$에서 $\eta(y) = 1 - \theta(\lVert x - y \rVert/r)$로 두면 $\eta$는 $B(x, r)$에서 $1$이므로 매끄럽고, $B(x, 2r)$ 밖에서 $0$이며 $\lVert \operatorname{grad}\eta \rVert \le b_2/r$이다. $0 \le h \le \eta$이므로 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리]]의 (1)에 의해
$$
\begin{aligned}
\int_{\partial D}h\,d\sigma &\le \int_{\partial D}\langle \eta N, \nu \rangle\,d\sigma \\
&= \int_D\operatorname{div}(\eta N) \\
&\le \Bigl(b_1 + \frac{b_0b_2}{r}\Bigr)\frac{4\pi}{3}(2r)^3
\end{aligned}
$$
이다. $r \le 1$이면 이것은 $\frac{32\pi}{3}(b_1 + b_0b_2)r^2$ 이하이다. $r > 1$이면 적분은 $|\partial D| \le |\partial D|r^2$ 이하이다. $C_D$를 두 계수 가운데 큰 것으로 잡는다.

**(1)의 (ii).** $j \ge 1$에서 $g_j(y) = \theta_{2^{-j}\varepsilon}(x, y) - \theta_{2^{1-j}\varepsilon}(x, y)$라 하자. $\theta$가 감소하지 않으므로 $0 \le g_j \le 1$이고, $g_j(y) \ne 0$이면 $2^{-j}\varepsilon < \lVert x - y \rVert < 4 \cdot 2^{-j}\varepsilon$이다. 그래서 (i)에 의해
$$
\begin{aligned}
&\int_{\partial D}\frac{g_j(y)}{\lVert x - y \rVert}\,d\sigma(y) \\
&\quad \le \frac{2^j}{\varepsilon}\,C_D\,16 \cdot 4^{-j}\varepsilon^2 \\
&\quad = 16C_D\,2^{-j}\varepsilon
\end{aligned}
$$
이다. $2^{-J}\varepsilon \le \varepsilon'$인 $J$를 잡으면 $0 \le \theta_{\varepsilon'} - \theta_\varepsilon \le g_1 + \dots + g_J$이므로 더해서 (ii)를 얻는다.

**(2)의 (i).** $K_\varepsilon = \theta_\varepsilon K$는 $\lVert x - y \rVert < \varepsilon$에서 $0$이므로 $\partial D \times \partial D$에서 연속이다. 고른 연속성에 의해 $A_\varepsilon\varphi(x) = \int_{\partial D}K_\varepsilon(x, y)\varphi(y)\,d\sigma(y)$는 $x$에 대하여 연속이다. $0 < \varepsilon' < \varepsilon$이면 $|K_{\varepsilon'} - K_\varepsilon| \le M(\theta_{\varepsilon'} - \theta_\varepsilon)/\lVert x - y \rVert$이므로 (1)의 (ii)에 의해
$$
\begin{aligned}
&|A_{\varepsilon'}\varphi(x) - A_\varepsilon\varphi(x)| \\
&\quad \le 16C_DM\varepsilon\lVert \varphi \rVert_\infty
\end{aligned}
$$
이다. 따라서 극한이 있고 $\varepsilon' \to 0$으로 보내면 차의 어림이 나온다. 연속함수의 고른 극한이므로 $\mathsf{A}_K\varphi$는 연속이다([[uniform-limit-of-continuous-maps|연속 사상의 고른 극한]]). $\varepsilon = d$이면 $K_\varepsilon = 0$이므로 노름의 어림도 나온다. $|K| \le M_0$이면 모든 $\varepsilon$에서 $|A_\varepsilon\varphi| \le M_0|\partial D|\lVert \varphi \rVert_\infty$이다. $K$가 연속함수의 제한이고 $|K| \le M_0$이면 보통의 적분과 $A_\varepsilon\varphi(x)$의 차는 (1)의 (i)에 의해 $M_0\lVert \varphi \rVert_\infty C_D(2\varepsilon)^2$ 이하이다. 선형성은 극한의 선형성이다.

**(2)의 (ii)와 (iii).** $\partial D \times \partial D$를 $\mathbb{R}^6$의 콤팩트 집합으로 보자. [[stone-weierstrass-theorem|스톤–바이어슈트라스 정리]]의 (6)에 의해, $\varepsilon > 0$과 $\tau > 0$마다 다항식 $p_i$, $q_i$의 유한 합 $P(x, y) = \sum_ip_i(x)q_i(y)$가 있어 $|K_\varepsilon - P| \le \tau$이다. $P$를 핵으로 하는 작용소는 $\varphi$를 $\sum_ip_i\int q_i\varphi\,d\sigma$로 보내므로 유계이고 상이 유한차원이다. 이것과 $\mathsf{A}_K$의 차의 작용소 노름은 $\tau|\partial D| + 16C_DM\varepsilon$ 이하이고, $\varepsilon$과 $\tau$를 줄이면 얼마든지 작아진다. [[compact-operator|콤팩트 작용소]]의 (5)와 (6)에 의해 $\mathsf{A}_K$는 콤팩트이다.

핵이 $P$이면 (iii)의 두 변은 모두 $\sum_i\int p_i\psi\,d\sigma\int q_i\varphi\,d\sigma$이다. $\tau \to 0$으로 보내면 핵이 $K_\varepsilon$일 때도 등식이 성립한다. $(K^t)_\varepsilon = (K_\varepsilon)^t$이므로 $\varepsilon \to 0$으로 보내면 (i)의 고른 수렴에 의해 (iii)이다.

**(3).** (i) $x$는 $D$의 점도 $E$의 점도 아니므로 $\lVert x - y \mp R_0\nu(y) \rVert \ge R_0$이다. 제곱하면 $\lVert x - y \rVert^2 \mp 2R_0\langle x - y, \nu(y) \rangle \ge 0$이다. (ii) 위의 $N$은 매끄럽고 콤팩트 집합 밖에서 $0$이므로 도함수가 유계이고, [[mean-value-inequality|평균값 부등식]]에 의해 립시츠이다.

(iii) $\partial D$가 콤팩트이므로 거리를 주는 $z$가 있다([[extreme-value-theorem-for-compact-spaces|최댓값과 최솟값]]의 (2)). $B(x, h)$는 $\partial D$와 만나지 않고 [[connected-space|연결]]이므로 $D$와 $E$ 가운데 $x$가 든 쪽에 포함된다. $e = (x - z)/h$라 하자. $x \in E$이고 $e \ne \nu(z)$라고 가정하자. $v = e - \nu(z)$이면 $\langle v, e \rangle = 1 - \langle e, \nu(z) \rangle > 0$이고 $\langle v, \nu(z) \rangle = -\langle v, e \rangle < 0$이다. $t > 0$이 작으면 $\lVert z + tv - x \rVert^2 = h^2 - 2th\langle v, e \rangle + t^2\lVert v \rVert^2 < h^2$이므로 $z + tv \in E$인데, 경계가 매끄러운 유계 열린집합의 (2)의 (ii)에 의해 $z + tv \in D$이므로 모순이다. $x \in D$이고 $e \ne -\nu(z)$이면 $v = e + \nu(z)$로 같은 논증을 한다. $\langle v, e \rangle$와 $\langle v, \nu(z) \rangle$가 모두 양수이므로 작은 $t > 0$에서 $z + tv$는 $B(x, h) \subseteq D$의 점이면서 $\overline{D}$의 점이 아니어서 모순이다.

거꾸로 $0 < h \le R_0$이면 $B(z + h\nu(z), h) \subseteq B(z + R_0\nu(z), R_0) \subseteq E$이고 $B(z - h\nu(z), h) \subseteq B(z - R_0\nu(z), R_0) \subseteq D$이다. 이 공들은 $\partial D$와 만나지 않고 $z$까지의 거리가 $h$이므로 거리는 $h$이다.

**(4)의 (i).** $\rho = \lVert z - y \rVert$라 하자. (3)의 (i)에 의해 $|\langle \nu(z), z - y \rangle| \le \rho^2/(2R_0)$이므로
$$
\begin{aligned}
&\lVert x - y \rVert^2 \\
&\ = \rho^2 + h^2 \pm 2h\langle \nu(z), z - y \rangle \\
&\ \ge \rho^2 + h^2 - \frac{h\rho^2}{R_0} \\
&\ \ge \frac{\rho^2 + h^2}{2} \ge \frac{(\rho + h)^2}{4}
\end{aligned}
$$
이다. 위쪽 어림은 삼각부등식이다.

**(4)의 (ii).** $g_0 = 1 - \theta_h(z, \cdot)$, $j \ge 1$에서 $g_j = \theta_{2^{j-1}h}(z, \cdot) - \theta_{2^jh}(z, \cdot)$라 하자. $2^Jh \ge d$이면 $\theta_{2^Jh}(z, \cdot) = 0$이 $\partial D$에서 성립하므로 $g_0 + \dots + g_J = 1$이다. $g_0$은 $B(z, 2h)$ 밖에서 $0$이고, $g_j$는 $2^{j-1}h < \rho < 2^{j+1}h$일 때에만 $0$이 아니다. (1)의 (i)에 의해
$$
\begin{aligned}
&\int_{\partial D}\frac{h\,d\sigma(y)}{(\rho + h)^3} \\
&\ \le \frac{4C_Dh^2}{h^2} + \sum_{j \ge 1}\frac{h \cdot 4^{j+1}C_Dh^2}{8^{j-1}h^3} \\
&\ = 4C_D + 32C_D\sum_{j \ge 1}2^{-j} = 36C_D
\end{aligned}
$$
이다. 지수가 $2$이면 $g_0$의 몫은 $4C_D$ 이하, $g_j$의 몫은 $16C_D$ 이하이고, $g_j$가 $\partial D$에서 $0$이 아닌 $j \ge 1$은 $2^{j-1}h < d$인 것뿐이다. 그 개수는 $h \le 1$일 때 $C''(1 + |\ln h|)$ 이하이므로 셋째 어림이 나온다. 둘째 어림에서는 $0 < \varepsilon' < \delta$일 때
$$
\frac{1 - \theta_\delta}{\rho + h} \le \frac{\theta_{\varepsilon'} - \theta_\delta}{\rho} + \frac{1 - \theta_{\varepsilon'}}{h}
$$
이므로 (1)에 의해 적분이 $16C_D\delta + 4C_D\varepsilon'^2/h$ 이하이고, $\varepsilon' \to 0$으로 보낸다.

**(4)의 (iii).** $h = 0$에서 $|\kappa(z, y, 0)| \le M/\rho$이므로 약한 특이 핵이다. $\omega(s)$를 $\lVert y - y' \rVert \le s$인 $y, y' \in \partial D$에서의 $|\varphi(y) - \varphi(y')|$의 최댓값이라 하면 $s \to 0$일 때 $\omega(s) \to 0$이다. $0 < \delta \le d$라 하고 $1 = (1 - \theta_\delta) + \theta_\delta$로 나눈다. $1 - \theta_\delta(z, y) \ne 0$이면 $\rho < 2\delta$이므로, $h > 0$일 때 $1 - \theta_\delta$를 곱한 적분의 크기는 (ii)에 의해
$$
\omega(2\delta)M(16C_Dd + 36C_D)
$$
이하이다. $1/(\rho + h)$의 적분은 (ii)의 둘째 어림에서 $\theta_d = 0$을 쓴 것이다. $h = 0$일 때도 (2)의 (i)에 의해 같은 수 이하이다. $\theta_\delta(z, y)\kappa(z, y, h)(\varphi(y) - \varphi(z))$는 $\rho \le \delta$에서 $0$이므로 콤팩트 집합 $\partial D \times \partial D \times [0, h_0]$에서 연속이고, 고르게 연속이다. 따라서 그 적분은 $h \to 0+$일 때 $z$에 대하여 고르게 $h = 0$에서의 값으로 간다. $\delta$를 먼저 작게 잡고 $h$를 작게 하면 첫 주장이 나온다. 둘째 항이 없을 때는 $1 - \theta_\delta$를 곱한 $\kappa\varphi$의 적분의 크기가 $h > 0$에서도 $h = 0$에서도 $16C_DM\delta\lVert \varphi \rVert_\infty$ 이하이므로(뒤의 경우는 (2)의 (i)의 증명에서처럼 (1)의 (ii)를 쓴다) 같은 논증이 된다.

**(5).** $C(\partial D)$는 바나흐 공간이다(유계 함수의 공간은 바나흐 공간이다의 (4)). 세 변수의 단항식은 수열로 늘어놓을 수 있고 그 일차결합은 $C(\partial D)$에서 조밀하므로(스톤–바이어슈트라스 정리의 (6)) [[separable-normed-space|가분 거리공간과 가분 노름공간]]의 (7)에 의해 $C(\partial D)$는 가분이다. $\lambda i_X + \mathsf{A}_K = \lambda i_X - (-\mathsf{A}_K)$이고 $-\mathsf{A}_K$는 콤팩트이므로 [[riesz-theory-of-compact-operators|콤팩트 작용소의 리스 이론]]의 (5)와 (7)에서 단사, 전사, 가역이 서로 같다. 가역의 뜻은 [[invertible-operators-and-neumann-series|가역인 작용소와 노이만 급수]]의 (1)의 (i)이다.

**(6).** $p \in O$이고 $C(p, r) \subseteq O$라 하자. $\kappa$는 콤팩트 집합 $C(p, r) \times \partial D$에서 고르게 연속이므로 $F$는 $p$에서 연속이다. $\partial_j\kappa$가 연속이면 $0 < |t| \le r$에서
$$
\begin{aligned}
&\frac{\kappa(p + te_j, y) - \kappa(p, y)}{t} - \partial_j\kappa(p, y) \\
&\ = \int_0^1\bigl(\partial_j\kappa(p + ste_j, y) \\
&\qquad\qquad - \partial_j\kappa(p, y)\bigr)\,ds
\end{aligned}
$$
이고, 오른쪽은 $t \to 0$일 때 $y$에 대하여 고르게 $0$으로 간다. $\varphi$를 곱해 적분하면 편도함수의 식이고, 그 연속성은 앞의 것을 $\partial_j\kappa$에 쓴 것이다. 되풀이하면 모든 차수의 편도함수를 얻는다.
:::

## 예시와 반례

:::example[단위구면에서 거리만의 함수]
$D = B(0, 1)$이고 $x \in \mathbb{S}^2$라 합시다. $\lVert x - y \rVert^2 = 2 - 2\langle x, y \rangle$이므로 경계 위의 적분의 (4)와 [[spherical-mean-in-rn|구면 위의 평균]]의 (7)에서 $u = \langle x, y \rangle$, $s = \sqrt{2 - 2u}$로 바꾸면, 연속함수 $f : [0, 2] \to \mathbb{R}$에서
$$
\begin{aligned}
&\int_{\mathbb{S}^2}f(\lVert x - y \rVert)\,d\sigma(y) \\
&\quad = 2\pi\int_0^2f(s)\,s\,ds
\end{aligned}
$$
입니다. 거리가 $r \le 2$보다 작은 부분의 넓이는 $\pi r^2$인 셈이고, 평평한 원판의 넓이와 같습니다.

$K(x, y) = 1/\lVert x - y \rVert$이면 $\mathsf{A}_K1 = \lim 2\pi\int_0^2\theta(s/\varepsilon)\,ds = 4\pi$입니다. $\theta(t) + \theta(3 - t) = 1$이므로 $\int_0^2(1 - \theta(t))\,dt = \frac{3}{2}$이고, $\varepsilon \le 1$에서 $\theta_\varepsilon$으로 자른 적분은 정확히 $4\pi - 3\pi\varepsilon$입니다. (2)의 (i)이 말하는 대로 오차가 $\varepsilon$에 비례합니다.
:::

:::example[구면에서 법벡터의 어림은 등식이다]
$D = B(0, a)$이면 $\nu(y) = y/a$이고, $\lVert x \rVert = \lVert y \rVert = a$에서
$$
\begin{aligned}
\langle x - y, \nu(y) \rangle &= \frac{\langle x, y \rangle - a^2}{a} \\
&= -\frac{\lVert x - y \rVert^2}{2a}
\end{aligned}
$$
입니다. (3)의 (i)에서 $R_0 = a$로 잡을 수 있으므로 등호가 성립합니다. 거리의 제곱이 나오는 까닭은 가까운 두 점을 잇는 벡터가 거의 접평면에 놓이기 때문입니다.
:::

:::counterexample[단위구면에서 거리의 제곱에 반비례하는 핵]
$K(x, y) = \lVert x - y \rVert^{-2}$이면 $0 < \varepsilon \le 1$에서
$$
\begin{aligned}
&\int_{\mathbb{S}^2}\frac{\theta_\varepsilon(x, y)}{\lVert x - y \rVert^2}\,d\sigma(y) \\
&\quad = 2\pi\int_0^2\theta(s/\varepsilon)\frac{ds}{s} \\
&\quad \ge 2\pi\int_{2\varepsilon}^2\frac{ds}{s} = 2\pi\ln\frac{1}{\varepsilon}
\end{aligned}
$$
이므로 $\varepsilon \to 0$일 때 극한이 없습니다. 고리의 기여가 폭이 아니라 폭을 거리로 나눈 것이 되어, 두 배씩 작아지는 띠가 모두 같은 양을 보탭니다. (4)의 (ii)에서 지수가 $2$일 때 로그가 나오는 것도 이 때문입니다.
:::

## 확인 질문

:::check[핵이 상수 $K = 1$ 일 때 $\lambda i_X + \mathsf{A}_K$ 가 단사가 아닌 $\lambda \ne 0$ 은 무엇이고, 그때 어떤 $g$ 가 상에 드나요?]
$\mathsf{A}_K\varphi$는 상수 $\int_{\partial D}\varphi\,d\sigma$입니다. $\lambda\varphi + \int\varphi\,d\sigma = 0$이면 $\varphi$는 상수이고 $(\lambda + |\partial D|)\varphi = 0$이므로, 단사가 아닌 것은 $\lambda = -|\partial D|$일 때뿐입니다. 그때 $g = \lambda\varphi + \int\varphi\,d\sigma$를 적분하면 $\int g\,d\sigma = 0$입니다. 거꾸로 $\int g\,d\sigma = 0$이면 $\varphi = g/\lambda$가 해입니다. 단사가 아닌 $\lambda$에서는 전사도 아니라는 (5)와 맞습니다.
:::

:::check[두 점이 서로 다른 연결 성분의 경계에 있을 때도 (3)의 (i)이 성립하나요?]
성립합니다. 증명은 $x$가 $y$에 닿은 두 공 어느 쪽에도 들지 않는다는 것만 씁니다. 바깥쪽에 닿은 공 $B(y + R_0\nu(y), R_0)$은 $\overline{D}$ 전체와 만나지 않으므로, $x$가 다른 성분의 경계점이어도 그 공에 들지 않습니다.
:::
