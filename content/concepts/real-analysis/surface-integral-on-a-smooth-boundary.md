---
title: 매끄러운 경계 위의 적분
title_en: Surface Integral over a Smooth Boundary
aliases: [경계 적분, 매끄러운 경계의 면적분, 경계의 넓이, 얇은 층의 극한, surface integral over the boundary, surface measure, boundary integral, thin layer limit]
kind: definition
field: real-analysis
msc: ["26B15", "58C35"]
level: grad
summary: "경계가 매끄러운 유계 열린집합의 경계 위에서 연속함수의 적분을 정의한다. 다양체의 넓이 형식으로 매끄러운 함수를 적분한 값에서 시작해, 선형이고 단조인 연장이 하나뿐이라는 것으로 연속함수까지 넓힌다. 경계를 따라 있는 얇은 층에서의 적분의 극한으로 쓸 수 있다는 것, 닮음변환과 영역을 나눌 때의 규칙, 구면과 그래프 위의 식, 얇은 층의 부피의 어림을 증명한다."
requires: [bounded-domain-with-smooth-boundary, abstract-manifold-with-boundary, abstract-oriented-manifold, integral-of-a-form-on-a-manifold, riemannian-volume-form, smooth-map-on-a-subset, smooth-bump-functions, vector-fields-and-forms, integral-on-an-open-set, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, jordan-measurable-set, jordan-measurable-set-operations, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, rn-identifications-and-concatenation, classical-and-weak-solutions, square-integrable-functions-on-an-open-set, stone-weierstrass-theorem, extension-from-a-dense-subspace, space-of-bounded-functions-is-banach, dense-subset, heine-borel-in-rn, compact-space, mean-value-inequality, cauchy-schwarz-inequality, fundamental-theorem-of-calculus-second-form, spherical-mean-in-rn, divergence-theorem-on-balls-in-rn, volume-of-the-n-ball, distance-to-a-set, orthogonal-matrix]
sources:
  - ref: dionne-partial-differential-equations
    loc: "Note on the Integration on Manifolds 소절, potential.tex:989–1075(단위분할), 1077–1103(적분의 정의), 1105–1148(경계의 차트)"
    checked: original
    note: "출처는 콤팩트한 받침을 갖는 연속함수의 면적분을 단위분할과 차트로 정의하고, 적분이 차트와 단위분할에 따르지 않는다는 것을 증명 없이 적는다. 경계의 차트로는 접평면 위의 그래프를 쓴다. 이 항목은 이미 증명한 다양체 위의 적분으로 매끄러운 함수의 적분을 정하고 연속함수로 늘리므로 정의의 길이 다르다. 값을 그래프 위에서 계산하는 식은 (5)이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega \subseteq \mathbb{R}^n$은 경계가 매끄러운 유계 열린집합이고, 정의함수 $G$, 바깥쪽 단위법벡터 $\nu$, $\overline{\Omega}$가 경계가 있는 $n$차원 다양체라는 것은 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]의 것이다. $\overline{\Omega}$에 표준 방향과 표준내적의 [[riemannian-volume-form|리만 계량]]을 주고, $\operatorname{bdry} \overline{\Omega} = \partial\Omega$의 리만 부피형식을 그 항목의 (4)처럼 $dS$로 쓴다. 포함사상은 $j : \partial\Omega \to \overline{\Omega}$이고, 형식의 적분은 [[integral-of-a-form-on-a-manifold|다양체 위의 적분]]의 것이다. 콤팩트 집합 $K$ 위의 연속함수 $K \to \mathbb{R}$ 전체를 $C(K)$로 쓴다. 열린집합 위의 적분은 [[integral-on-an-open-set|그 항목]]의 것이다.

**경계 위의 적분.** 다음을 만족하는 함수 $I : C(\partial\Omega) \to \mathbb{R}$가 정확히 하나 있다.

- $I$는 선형이고, $h_1 \le h_2$이면 $I(h_1) \le I(h_2)$이다.
- $h : \mathbb{R}^n \to \mathbb{R}$가 [[smooth-map-on-a-subset|매끄러우면]] $I(h|_{\partial\Omega}) = \int_{\operatorname{bdry} \overline{\Omega}} (h \circ j)\,dS$이다.

$I(h)$를 $\int_{\partial\Omega} h\,d\sigma$로 쓰고 $h$의 **경계 위의 적분**(surface integral)이라 한다. $|\partial\Omega| = \int_{\partial\Omega} 1\,d\sigma$로 쓴다. $n = 1$이면 $\partial\Omega$는 유한집합이고 $\int_{\partial\Omega} h\,d\sigma$는 경계의 점 $q$마다 $h(q)$를 더한 합이다.

$h \in C(\partial\Omega)$라 하자. 다음이 성립한다.

1. (크기와 양성) $|\partial\Omega| > 0$이고
   $$
   \Bigl|\int_{\partial\Omega} h\,d\sigma\Bigr| \le |\partial\Omega|\max_{\partial\Omega} |h|
   $$
   이다. $h \ge 0$이고 $\int_{\partial\Omega} h\,d\sigma = 0$이면 $h = 0$이다.
2. (얇은 층) $\zeta : \mathbb{R} \to [0, 1]$이 매끄럽고 $t \le \frac12$에서 $\zeta(t) = 0$, $t \ge 1$에서 $\zeta(t) = 1$이라 하자. $\delta > 0$에 대하여 $\zeta_\delta(t) = \zeta(t/\delta)$로 쓴다. $G$가 $\Omega$의 정의함수이고 $F \in C(\overline{\Omega})$이면
   $$
   \begin{aligned}
   &\lim_{\delta \to 0+} \int_\Omega \zeta_\delta'(G)\,\lVert \operatorname{grad} G \rVert\,F \\
   &\quad = \int_{\partial\Omega} F\,d\sigma
   \end{aligned}
   $$
   이다. $\zeta_\delta'(G)$는 $x$에서의 값이 $\zeta_\delta'(G(x))$인 함수이다.
3. (옮기기와 나누기)
   - (i) $c > 0$이고 $A$가 $n$차 [[orthogonal-matrix|직교행렬]], $b \in \mathbb{R}^n$이며 $T(x) = cAx + b$이면, $k \in C(\partial T(\Omega))$에서
     $$
     \begin{aligned}
     &\int_{\partial T(\Omega)} k\,d\sigma \\
     &\quad = c^{n-1}\int_{\partial\Omega} (k \circ T)\,d\sigma
     \end{aligned}
     $$
     이다. 바깥쪽 단위법벡터는 $T(p)$에서 $A\nu(p)$이다.
   - (ii) $\Omega_1$, $\Omega_2$의 경계가 매끄럽고 $\overline{\Omega_1} \cap \overline{\Omega_2} = \emptyset$이면 $\partial(\Omega_1 \cup \Omega_2)$ 위의 적분은 $\partial\Omega_1$ 위의 적분과 $\partial\Omega_2$ 위의 적분의 합이다.
   - (iii) $\Omega'$의 경계가 매끄럽고 $\overline{\Omega'} \subseteq \Omega$이면 $\partial(\Omega - \overline{\Omega'})$ 위의 적분은 $\partial\Omega$ 위의 적분과 $\partial\Omega'$ 위의 적분의 합이다.
4. (구면) $\Omega = B(p, r)$이면
   $$
   \int_{\partial\Omega} h\,d\sigma = n\kappa_nr^{n-1}\,\mathsf{m}(h_{p,r})
   $$
   이다. $h_{p,r}$는 단위구면의 점 $\omega$에서의 값이 $h(p + r\omega)$인 함수이고, $\mathsf{m}$은 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]], $\kappa_n$은 [[volume-of-the-n-ball|n차원 공의 부피]]의 것이다. 특히 $|\partial B(p, r)| = n\kappa_nr^{n-1}$이다.
5. (그래프) $n \ge 2$이고 $O \subseteq \mathbb{R}^{n-1}$이 열린집합, $J \subseteq \mathbb{R}$가 열린구간, $\psi : O \to J$가 매끄럽다고 하자. $O \times J$를 $\{x \in \mathbb{R}^n : (x_1, \dots, x_{n-1}) \in O,\ x_n \in J\}$로, $x$를 $(x', x_n)$으로 쓴다.
   $$
   \begin{aligned}
   &\Omega \cap (O \times J) \\
   &\quad = \{x \in O \times J : x_n < \psi(x')\}
   \end{aligned}
   $$
   이고 $h$가 $O \times J$에 포함되는 어떤 콤팩트 집합 밖에서 $0$이면
   $$
   \begin{aligned}
   &\int_{\partial\Omega} h\,d\sigma \\
   &\quad = \int_O h(x', \psi(x'))\,w(x')\,dx', \\
   &w(x') = \sqrt{1 + \lVert \operatorname{grad} \psi(x') \rVert^2}
   \end{aligned}
   $$
   이다. 부등호를 $x_n > \psi(x')$로 바꾸어도 같다.
6. (층의 부피) $G$가 정의함수이면 실수 $C > 0$과 $s_0 > 0$이 있어 $0 < s \le s_0$인 모든 $s$에서
   $$
   \begin{gathered}
   \int_{\{x \in \Omega \,:\, G(x) < s\}} 1 \le Cs, \\
   \int_{\{x \in \Omega \,:\, \operatorname{dist}(x, \partial\Omega) < s\}} 1 \le Cs
   \end{gathered}
   $$
   이다. $\operatorname{dist}$는 [[distance-to-a-set|점과 집합 사이의 거리]]의 것이다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^n$ be a bounded open set with smooth boundary, $G$ a defining function and $\nu$ the outward unit normal; $\overline{\Omega}$ is an $n$-dimensional smooth manifold with boundary $\partial\Omega$. Give $\overline{\Omega}$ the standard orientation and the Riemannian metric of the standard inner product, and let $dS$ be the induced Riemannian volume form on $\operatorname{bdry} \overline{\Omega} = \partial\Omega$. Write $j : \partial\Omega \to \overline{\Omega}$ for the inclusion and $C(K)$ for the set of continuous functions $K \to \mathbb{R}$ on a compact set $K$. Integrals over open sets are those of this site (limits of Riemann integrals along exhaustions).

**Integration over the boundary.** There is exactly one function $I : C(\partial\Omega) \to \mathbb{R}$ such that

- $I$ is linear, and $h_1 \le h_2$ implies $I(h_1) \le I(h_2)$;
- if $h : \mathbb{R}^n \to \mathbb{R}$ is smooth, then $I(h|_{\partial\Omega}) = \int_{\operatorname{bdry} \overline{\Omega}} (h \circ j)\,dS$.

We write $I(h) = \int_{\partial\Omega} h\,d\sigma$ and call it the **surface integral** of $h$. We put $|\partial\Omega| = \int_{\partial\Omega} 1\,d\sigma$. If $n = 1$, then $\partial\Omega$ is finite and $\int_{\partial\Omega} h\,d\sigma$ is the sum of the values $h(q)$ over the boundary points $q$.

Let $h \in C(\partial\Omega)$. The following hold.

1. (Size and positivity) $|\partial\Omega| > 0$ and
   $$
   \Bigl|\int_{\partial\Omega} h\,d\sigma\Bigr| \le |\partial\Omega|\max_{\partial\Omega} |h|.
   $$
   If $h \ge 0$ and $\int_{\partial\Omega} h\,d\sigma = 0$, then $h = 0$.
2. (Thin layers) Let $\zeta : \mathbb{R} \to [0, 1]$ be smooth with $\zeta(t) = 0$ for $t \le \frac12$ and $\zeta(t) = 1$ for $t \ge 1$, and write $\zeta_\delta(t) = \zeta(t/\delta)$ for $\delta > 0$. If $G$ is a defining function of $\Omega$ and $F \in C(\overline{\Omega})$, then
   $$
   \begin{aligned}
   &\lim_{\delta \to 0+} \int_\Omega \zeta_\delta'(G)\,\lVert \operatorname{grad} G \rVert\,F \\
   &\quad = \int_{\partial\Omega} F\,d\sigma,
   \end{aligned}
   $$
   where $\zeta_\delta'(G)$ is the function with value $\zeta_\delta'(G(x))$ at $x$.
3. (Moving and splitting)
   - (i) Let $c > 0$, let $A$ be an orthogonal $n \times n$ matrix, $b \in \mathbb{R}^n$ and $T(x) = cAx + b$. For $k \in C(\partial T(\Omega))$,
     $$
     \begin{aligned}
     &\int_{\partial T(\Omega)} k\,d\sigma \\
     &\quad = c^{n-1}\int_{\partial\Omega} (k \circ T)\,d\sigma.
     \end{aligned}
     $$
     The outward unit normal at $T(p)$ is $A\nu(p)$.
   - (ii) If $\Omega_1$ and $\Omega_2$ have smooth boundary and $\overline{\Omega_1} \cap \overline{\Omega_2} = \emptyset$, the integral over $\partial(\Omega_1 \cup \Omega_2)$ is the sum of the integrals over $\partial\Omega_1$ and $\partial\Omega_2$.
   - (iii) If $\Omega'$ has smooth boundary and $\overline{\Omega'} \subseteq \Omega$, the integral over $\partial(\Omega - \overline{\Omega'})$ is the sum of the integrals over $\partial\Omega$ and $\partial\Omega'$.
4. (Spheres) If $\Omega = B(p, r)$, then
   $$
   \int_{\partial\Omega} h\,d\sigma = n\kappa_nr^{n-1}\,\mathsf{m}(h_{p,r}),
   $$
   where $h_{p,r}$ is the function with value $h(p + r\omega)$ at the point $\omega$ of the unit sphere, $\mathsf{m}$ is the mean over the unit sphere and $\kappa_n$ is the volume of the unit ball. In particular $|\partial B(p, r)| = n\kappa_nr^{n-1}$.
5. (Graphs) Let $n \ge 2$, let $O \subseteq \mathbb{R}^{n-1}$ be open, $J \subseteq \mathbb{R}$ an open interval and $\psi : O \to J$ smooth. Write $O \times J$ for $\{x \in \mathbb{R}^n : (x_1, \dots, x_{n-1}) \in O,\ x_n \in J\}$ and $x = (x', x_n)$. If
   $$
   \begin{aligned}
   &\Omega \cap (O \times J) \\
   &\quad = \{x \in O \times J : x_n < \psi(x')\}
   \end{aligned}
   $$
   and $h$ vanishes outside some compact set contained in $O \times J$, then
   $$
   \begin{aligned}
   &\int_{\partial\Omega} h\,d\sigma \\
   &\quad = \int_O h(x', \psi(x'))\,w(x')\,dx', \\
   &w(x') = \sqrt{1 + \lVert \operatorname{grad} \psi(x') \rVert^2}.
   \end{aligned}
   $$
   The same holds with the inequality $x_n > \psi(x')$.
6. (Volume of layers) If $G$ is a defining function, there are real numbers $C > 0$ and $s_0 > 0$ such that for all $s$ with $0 < s \le s_0$
   $$
   \begin{gathered}
   \int_{\{x \in \Omega \,:\, G(x) < s\}} 1 \le Cs, \\
   \int_{\{x \in \Omega \,:\, \operatorname{dist}(x, \partial\Omega) < s\}} 1 \le Cs.
   \end{gathered}
   $$
:::

## 직관

담장의 넓이를 재고 싶은데 부피를 재는 도구밖에 없다면 어떻게 할까요? 담장에 페인트를 고르게 두께 $\delta$로 칠하고, 쓴 페인트의 부피를 $\delta$로 나누면 됩니다. (2)가 이 방법입니다. 높이 $G$가 $0$과 $\delta$ 사이인 층에서 $G$가 $\delta$만큼 오르는 데 필요한 거리는 대략 $\delta/\lVert \operatorname{grad} G \rVert$입니다. 기울기가 가파른 곳의 층은 그만큼 얇으므로 $\lVert \operatorname{grad} G \rVert$를 곱해 두께를 맞춥니다. $\zeta_\delta'(G)$는 층 안에서만 $0$이 아니고, 층을 가로질러 적분하면 $1$이 되는 무게입니다.

정의 자체는 다른 길로 갑니다. 매끄러운 함수의 적분은 다양체의 이론이 이미 줍니다. 그런데 미분방정식의 경계값은 연속이기만 한 경우가 많습니다. 연속함수는 매끄러운 함수로 고르게 어림할 수 있고, 단조인 선형 범함수의 값은 고른 어림의 오차만큼만 변합니다. 그래서 매끄러운 함수에서의 값이 연속함수에서의 값까지 정합니다. 유일성은 증명의 도구로도 쓸모가 있습니다. 어떤 식이 선형이고 단조라면, 경계 위의 적분과 같은지를 매끄러운 함수에서만 확인하면 됩니다. (3)과 (4)를 이 방법으로 증명합니다.

이 적분에는 방향이 없습니다. 고리의 안쪽 원은 영역에서 보면 법벡터가 뒤집혀 있지만, 그 위의 적분은 원판의 경계로 볼 때와 같습니다. 법벡터의 방향은 적분하는 함수 쪽에 $\langle X, \nu \rangle$의 꼴로 나타납니다.

## 증명

:::idea
매끄러운 벡터장 $Y$에서는 다양체의 발산 정리가 $\int_\Omega \operatorname{div} Y = \int_{\partial\Omega} \langle Y, \nu \rangle\,d\sigma$를 준다. 법벡터를 늘인 $N$으로 $Y = hN$을 만들면 경계 위의 적분이 영역 위의 적분으로 바뀌고, 나머지 성질은 영역 위의 적분의 성질에서 나온다.
:::

:::hint
선형이고 단조인 $I$는 $|I(h)| \le I(1)\max|h|$를 만족합니다. 다항식은 $C(\partial\Omega)$에서 조밀합니다.
:::

:::hint
층의 부피를 어림하려면 $\Theta(G)\operatorname{grad} G$에 발산 정리를 씁니다. $\Theta$를 유계이면서 $0$ 가까이에서 가파르게 잡습니다.
:::

:::proof
$C(\partial\Omega)$에는 고른 노름 $\lVert h \rVert_\infty = \max_{\partial\Omega} |h|$를 준다. $\partial\Omega \ne \emptyset$이다. 벡터장 $N$은 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]의 (2)의 (iii)의 것이다.

**매끄러운 함수의 적분.** $M = \overline{\Omega}$로 쓴다. 포함사상 $M \to \mathbb{R}^n$의 미분은 동형사상이므로 $T_pM$을 $\mathbb{R}^n$으로 본다. $dx_1 \wedge \dots \wedge dx_n$을 $M$으로 제한한 형식은 양의 정규직교기저에 $1$을 주므로 리만 부피형식 $dV_g$와 같다. $p \in \partial\Omega$에서 $T_p\operatorname{bdry} M$은 $\{G = 0\}$의 접공간이므로 $\operatorname{grad} G(p)$와 수직인 벡터의 공간이고, $v$가 바깥쪽인 것은 [[abstract-manifold-with-boundary|차트로 정의한 경계가 있는 다양체]]의 (6)에 의해 $\langle \operatorname{grad} G(p), v \rangle < 0$일 때이다. 따라서 [[riemannian-volume-form|리만 부피형식과 발산 정리]]의 (4)의 $\nu_p$는 $\nu(p)$이다.

매끄러운 $h : \mathbb{R}^n \to \mathbb{R}$마다 $S(h) = \int_{\operatorname{bdry} M} (h \circ j)\,dS$로 두자. $S(h)$는 $h|_{\partial\Omega}$만으로 정해지고 $h$에 대하여 선형이다. $h|_{\partial\Omega} \ge 0$이면 $(h \circ j)\,dS$는 양의 기저에 $0$ 이상의 값을 주므로 [[integral-of-a-form-on-a-manifold|다양체 위의 적분]]의 (2)의 (iv)에 의해 $S(h) \ge 0$이고, 등호는 정확히 $h|_{\partial\Omega} = 0$일 때 성립한다. $\pm h \le \lVert h|_{\partial\Omega} \rVert_\infty$이므로 $|S(h)| \le S(1)\lVert h|_{\partial\Omega} \rVert_\infty$이다.

매끄러운 $Y : \mathbb{R}^n \to \mathbb{R}^n$에 대하여
$$
\int_\Omega \operatorname{div} Y = S(\langle Y, N \rangle) \qquad (*)
$$
이다. $Y$를 $M$의 벡터장으로 보면 (4)의 발산 정리의 오른쪽은 $\int_{\operatorname{bdry} M} \langle Y, \nu \rangle\,dS = S(\langle Y, N \rangle)$이다. 리만 부피형식과 발산 정리의 (3)의 발산은 $\Omega$의 점에서 표준좌표로 계산하면 $\operatorname{div} Y = \sum_i \partial_iY_i$이고, 두 함수는 $M$에서 연속이며 $\Omega$는 $M$에서 조밀하므로 $M$에서 같다. 그러므로 왼쪽은 다양체 위의 적분의 (3)의 (ii)에 의해 조르당 가측 집합 $\overline{\Omega}$ 위의 적분 $\int_{\overline{\Omega}} \operatorname{div} Y$이다. $\partial\Omega$의 부피가 $0$이므로 [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (6)의 (ii)와 [[integral-on-an-open-set|열린집합 위의 적분]]의 (8)의 (i)에 의해 $\int_\Omega \operatorname{div} Y$와 같다.

**존재와 유일성.** 매끄러운 함수 $\mathbb{R}^n \to \mathbb{R}$를 $\partial\Omega$로 제한한 것 전체 $\mathcal{P}$는 $C(\partial\Omega)$의 부분공간이고 다항식의 제한을 모두 포함하므로, [[stone-weierstrass-theorem|스톤–바이어슈트라스 정리]]의 (6)의 (i)에 의해 [[dense-subset|조밀하다]]. $S$는 $\mathcal{P}$ 위의 유계인 선형 범함수이므로 [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (4)에 의해 연속인 선형 연장 $I : C(\partial\Omega) \to \mathbb{R}$가 있다. $h \ge 0$이고 $\varepsilon > 0$이면 $\lVert h - P \rVert_\infty \le \varepsilon$인 $P \in \mathcal{P}$가 있고 $P + \varepsilon \ge 0$이므로
$$
\begin{aligned}
I(h) &= S(P + \varepsilon) + I(h - P - \varepsilon) \\
&\ge -2\varepsilon S(1)
\end{aligned}
$$
이다. $\varepsilon$은 아무 양수이므로 $I(h) \ge 0$이다. $I$는 선형이므로 단조이다.

$I'$도 두 조건을 만족한다고 하자. $\pm h \le \lVert h \rVert_\infty$에서 $|I'(h)| \le I'(1)\lVert h \rVert_\infty$이므로 $I'$은 연속이고, 조밀한 $\mathcal{P}$에서 $I$와 같으므로 $I' = I$이다. 아래에서 이 논증을 **유일성**으로 인용한다. 곧 $C(\partial\Omega)$ 위의 선형이고 단조인 함수가 매끄러운 함수의 제한에서 $S$와 같으면 경계 위의 적분이다.

$n = 1$이면 $\operatorname{bdry} M$은 콤팩트한 $0$차원 다양체이므로 유한집합이고 $dS(p) = o_p$이므로 $S(h) = \sum_p o_p^2h(p) = \sum_p h(p)$이다. 유한집합 위의 합은 $C(\partial\Omega)$에서 선형이고 단조이므로 유일성에 의해 경계 위의 적분이다.

이제부터 $S(h)$를 $\int_{\partial\Omega} h\,d\sigma$로 쓴다. 매끄러운 $h$에 대하여 $Y = hN$으로 두면 $(*)$는
$$
\int_\Omega \operatorname{div}(hN) = \int_{\partial\Omega} h\,d\sigma \qquad (**)
$$
이다.

**(1).** $S(1) > 0$은 위에서 본 등호의 조건이고, 부등식은 단조성에서 나온다. $h \ge 0$이고 $h(p) > 0$인 $p \in \partial\Omega$가 있다고 하자. $c = h(p)/2$로 두면 $\partial\Omega \cap B(p, r)$에서 $h \ge c$인 $r > 0$이 있다. $C(p, r/2)$와 $B(p, r)$의 [[smooth-bump-functions|범프 함수]] $\beta$에 대하여 $\partial\Omega$에서 $h \ge c\beta$이고 $\beta(p) = 1$이므로 $\int_{\partial\Omega} h\,d\sigma \ge cS(\beta) > 0$이다.

**(6).** $m = \min_{\partial\Omega} \lVert \operatorname{grad} G \rVert > 0$으로 둔다. $s_1 > 0$이 있어 $x \in \overline{\Omega}$이고 $G(x) \le s_1$이면 $\lVert \operatorname{grad} G(x) \rVert \ge m/2$이다. 실제로 콤팩트 집합 $\{x \in \overline{\Omega} : \lVert \operatorname{grad} G(x) \rVert \le m/2\}$는 $\partial\Omega$와 만나지 않으므로 그 위에서 $G > 0$이다. 이 집합이 공집합이면 $s_1 = 1$로, 아니면 $s_1$을 이 집합에서 $G$의 최솟값의 절반으로 잡는다.

$0 < s \le s_1$이라 하고 $\Theta(t) = -e\exp(-t/s)$로 둔다. 모든 $t$에서 $\Theta'(t) = (e/s)\exp(-t/s) > 0$이고, $t \le s$이면 $\Theta'(t) \ge 1/s$이며, $t \ge 0$이면 $|\Theta(t)| \le e$이다. $(*)$를 $Y = \Theta(G)\operatorname{grad} G$에 쓴다. $\partial\Omega$에서 $G = 0$이고 $\langle \operatorname{grad} G, \nu \rangle = -\lVert \operatorname{grad} G \rVert$이므로
$$
\begin{aligned}
&\int_\Omega \Theta'(G)\lVert \operatorname{grad} G \rVert^2 \\
&\ = e\int_{\partial\Omega} \lVert \operatorname{grad} G \rVert\,d\sigma - \int_\Omega \Theta(G)\operatorname{lap} G
\end{aligned}
$$
이다. 오른쪽은 $s$에 따르지 않는 수
$$
\begin{aligned}
D = {}&e|\partial\Omega|\max_{\partial\Omega} \lVert \operatorname{grad} G \rVert \\
&+ e\operatorname{vol}(\Omega)\max_{\overline{\Omega}} |{\operatorname{lap} G}|
\end{aligned}
$$
이하이다. 왼쪽은 열린집합 $\{x \in \Omega : G(x) < s\}$ 위의 적분 이상이고 거기서 피적분함수는 $m^2/(4s)$ 이상이므로, 그 집합 위의 $1$의 적분은 $(4D/m^2)s$ 이하이다.

둘째 부등식을 보자. $\overline{\Omega} \subseteq C(0, \rho)$인 $\rho$를 잡고 $L = \max_{C(0, \rho)} \lVert \operatorname{grad} G \rVert \ge m$으로 둔다. $x \in \Omega$이고 $\operatorname{dist}(x, \partial\Omega) < s$이면 $\lVert x - q \rVert < s$인 $q \in \partial\Omega$가 있고, 두 점을 잇는 선분은 $C(0, \rho)$에 들므로 [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (3)과 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $G(x) = G(x) - G(q) \le L\lVert x - q \rVert < Ls$이다. 따라서 $Ls \le s_1$이면 그 집합 위의 $1$의 적분은 $(4D/m^2)Ls$ 이하이다. $C = (4D/m^2)\max\{1, L\} + 1$, $s_0 = \min\{s_1, s_1/L\}$로 둔다.

**(2).** $\zeta'$은 $[\frac12, 1]$ 밖에서 $0$이므로 $|\zeta'| \le Z$인 실수 $Z$가 있고 $|\zeta_\delta'| \le Z/\delta$이다. $\zeta_\delta'(G)\lVert \operatorname{grad} G \rVert F$는 $\Omega$에서 유계이고 연속이며 $G > \delta$인 점에서 $0$이다. $\Omega$는 조르당 가측이므로 이 함수는 절대적분가능하다.

먼저 $F$가 매끄러운 함수 $\mathbb{R}^n \to \mathbb{R}$의 제한이라 하자. $Y = -FN$으로 둔다. $N = -\operatorname{grad} G/\lVert \operatorname{grad} G \rVert$인 열린집합 $O_1 \supseteq \partial\Omega$를 잡으면, (6)의 $s_1$을 정한 논증과 같이 $\overline{\Omega} - O_1$에서 $G$는 양수인 최솟값을 가지거나 이 집합이 공집합이므로, 작은 $\delta$에서 $\{x \in \overline{\Omega} : G(x) \le \delta\} \subseteq O_1$이다. 그런 $\delta \le s_0$만 본다. $\varphi = \zeta_\delta(G)$는 $\Omega$에서 매끄럽고, $\Omega$에 포함되는 콤팩트 집합 $\{x \in \overline{\Omega} : G(x) \ge \delta/2\}$ 밖에서 $0$이다. [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (4)에 의해
$$
\begin{aligned}
\int_\Omega \zeta_\delta(G)\operatorname{div} Y &= -\int_\Omega \zeta_\delta'(G)\langle \operatorname{grad} G, Y \rangle \\
&= -\int_\Omega \zeta_\delta'(G)\lVert \operatorname{grad} G \rVert F
\end{aligned}
$$
이다. 둘째 등호는 $\zeta_\delta'(G) \ne 0$인 점이 $O_1$에 들고 거기서 $\langle \operatorname{grad} G, N \rangle = -\lVert \operatorname{grad} G \rVert$이기 때문이다. $1 - \zeta_\delta(G)$는 $0$ 이상 $1$ 이하이고 $G \ge \delta$에서 $0$이므로 (6)에 의해
$$
\begin{aligned}
&\Bigl|\int_\Omega \bigl(1 - \zeta_\delta(G)\bigr)\operatorname{div} Y\Bigr| \\
&\quad \le C\delta\max_{\overline{\Omega}} |{\operatorname{div} Y}|
\end{aligned}
$$
이고 이것은 $\delta \to 0+$일 때 $0$으로 간다. 그러므로 구하는 극한은 $-\int_\Omega \operatorname{div} Y = \int_\Omega \operatorname{div}(FN)$이고, $(**)$에 의해 $\int_{\partial\Omega} F\,d\sigma$이다.

$F \in C(\overline{\Omega})$이고 $\varepsilon > 0$이면 스톤–바이어슈트라스 정리에 의해 $\overline{\Omega}$에서 $|F - P| \le \varepsilon$인 다항식 $P$가 있다. $\delta \le s_0$이면 (6)에 의해
$$
\begin{aligned}
&\Bigl|\int_\Omega \zeta_\delta'(G)\lVert \operatorname{grad} G \rVert(F - P)\Bigr| \\
&\quad \le \varepsilon\,\frac{Z}{\delta}\,\max_{\overline{\Omega}} \lVert \operatorname{grad} G \rVert\cdot C\delta
\end{aligned}
$$
이다. $\{G \le \delta\}$가 아니라 $\{G < \delta\}$ 위의 적분만 세어도 되는 것은 $G = \delta$에서 $\zeta_\delta'(G) = 0$이기 때문이다. 또 $|\int_{\partial\Omega} (F - P)\,d\sigma| \le \varepsilon|\partial\Omega|$이다. $P$에서는 극한의 식이 성립하므로, $\delta$가 충분히 작으면 $F$에서의 두 값의 차는 $\varepsilon(CZ\max_{\overline{\Omega}} \lVert \operatorname{grad} G \rVert + |\partial\Omega| + 1)$ 이하이다. $\varepsilon$은 아무 양수이므로 (2)가 성립한다.

**(3)의 (i).** $T$는 매끄러운 미분동형이므로 $T(\Omega)$의 경계는 매끄럽고 $G \circ T^{-1}$이 정의함수이다. $T(p)$에서의 그 그래디언트는 $c^{-1}A\operatorname{grad} G(p)$이므로 법벡터는 $A\nu(p)$이다. $k$가 매끄럽다고 하고, $T(\Omega)$에서 만든 벡터장 $N$을 $\widetilde{N}$, $Y = k\widetilde{N}$, $X(x) = A^TY(T(x))$라 하자. $DX(x) = A^TDY(T(x))\,cA$의 대각합은 $c\operatorname{div} Y(T(x))$이므로, $(**)$와 [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (3), (5)와 $(*)$에서
$$
\begin{aligned}
\int_{\partial T(\Omega)} k\,d\sigma &= \int_{T(\Omega)} \operatorname{div} Y \\
&= c^n\int_\Omega (\operatorname{div} Y)(T(x))\,dx \\
&= c^{n-1}\int_\Omega \operatorname{div} X \\
&= c^{n-1}\int_{\partial\Omega} \langle X, \nu \rangle\,d\sigma
\end{aligned}
$$
이다. $p \in \partial\Omega$에서 $\langle X(p), \nu(p) \rangle = \langle Y(T(p)), A\nu(p) \rangle = k(T(p))$이므로 매끄러운 $k$에서 식이 성립한다. 오른쪽은 $C(\partial T(\Omega))$에서 선형이고 단조이므로 유일성에 의해 모든 연속함수에서 성립한다.

**(ii).** $U = \Omega_1 \cup \Omega_2$라 하고 $U$에서 만든 벡터장을 $N$이라 하자. 매끄러운 $h$에서 $(**)$, 열린집합 위의 적분의 (5)의 (iii), $(*)$를 차례로 쓰면
$$
\begin{aligned}
\int_{\partial U} h\,d\sigma &= \int_{\Omega_1} \operatorname{div}(hN) + \int_{\Omega_2} \operatorname{div}(hN) \\
&= \int_{\partial\Omega_1} h\,d\sigma + \int_{\partial\Omega_2} h\,d\sigma
\end{aligned}
$$
이다. $\partial\Omega_i$에서 $N$이 $\Omega_i$의 법벡터와 같기 때문이다. 오른쪽은 $C(\partial U)$에서 선형이고 단조이므로 유일성을 쓴다.

**(iii).** $U = \Omega - \overline{\Omega'}$에서 만든 벡터장을 $N$이라 하자. $N$은 $\partial\Omega$에서 $\Omega$의 법벡터이고 $\partial\Omega'$에서는 $\Omega'$의 법벡터 $\nu'$의 $-1$배이다. $\partial\Omega'$의 부피가 $0$이므로 열린집합 위의 적분의 (6)의 (ii)와 (5)의 (iii)에 의해 $\Omega$ 위의 적분은 $U$와 $\Omega'$ 위의 적분의 합이다. 매끄러운 $h$에서
$$
\begin{aligned}
\int_{\partial U} h\,d\sigma &= \int_\Omega \operatorname{div}(hN) - \int_{\Omega'} \operatorname{div}(hN) \\
&= \int_{\partial\Omega} h\,d\sigma - \int_{\partial\Omega'} h\langle N, \nu' \rangle\,d\sigma \\
&= \int_{\partial\Omega} h\,d\sigma + \int_{\partial\Omega'} h\,d\sigma
\end{aligned}
$$
이고, 다시 유일성을 쓴다.

**(4).** $h : \mathbb{R}^n \to \mathbb{R}$가 매끄럽다고 하고 $Y(x) = h(x)(x - p)/r$로 두자. $\partial B(p, r)$에서 $\langle Y, \nu \rangle = h$이므로 $(*)$의 오른쪽은 $\int_{\partial\Omega} h\,d\sigma$이다. 왼쪽은 [[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (1)에 의해 $n\kappa_nr^{n-1}$에 $\omega$에서의 값이 $\langle Y(p + r\omega), \omega \rangle = h(p + r\omega)$인 함수의 평균을 곱한 것이다. $h$에 $n\kappa_nr^{n-1}\mathsf{m}(h_{p,r})$를 주는 함수는 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (1)에 의해 선형이고 단조이므로 유일성을 쓴다. $h = 1$이면 평균은 $1$이다.

**(5).** $V = O \times J$는 열린집합이다. $x \in V$에서 $x_n > \psi(x')$이면 $x$의 어떤 근방이 $\Omega$와 만나지 않고, $x_n = \psi(x')$이면 $V$에서 $g(x) = \psi(x') - x_n$이 $\Omega \cap V = \{g > 0\}$, $\operatorname{grad} g \ne 0$을 만족하므로 $x \in \partial\Omega$이다. 따라서 $\partial\Omega \cap V$는 $\psi$의 그래프이고, 그 위에서 $\nu$의 $n$번째 성분은 $1/w(x')$이다.

**보조 사실.** $U$, $V'$이 $\mathbb{R}^n$의 열린집합이고 $f : U \to \mathbb{R}$가 유계인 연속함수이며 콤팩트 집합 $K \subseteq V'$ 밖에서 $0$이면, $f$는 $U$와 $U \cap V'$에서 절대적분가능하고 $\int_U f = \int_{U \cap V'} f$이다. $f^+$와 $f^-$로 나누어 $f \ge 0$이라 해도 된다. 열린집합 위의 적분의 (1)에 의해 $K \subseteq K' \subseteq V'$인 콤팩트 조르당 가측 집합 $K'$이 있다. $E \subseteq U$가 콤팩트 조르당 가측이면 $E \cap K'$도 그렇고 $E - K'$에서 $f = 0$이므로
$$
\begin{aligned}
\int_E f &= \int_{E \cap K'} f \\
&\le \min\Bigl\{\int_{U \cap V'} f,\ \sup |f| \operatorname{vol}(K')\Bigr\}
\end{aligned}
$$
이다. $E$에 대한 상한을 잡으면 $\int_U f \le \int_{U \cap V'} f$이고 이 값은 유한하다. 거꾸로의 부등식은 열린집합 위의 적분의 (5)의 (i)이다.

먼저 $h$가 매끄러운 함수 $\mathbb{R}^n \to \mathbb{R}$이고 콤팩트 집합 $K \subseteq V$ 밖에서 $0$이라 하자. $V$에서 $Y(x) = h(x)w(x')e_n$, $V$ 밖에서 $Y = 0$으로 두면 $Y$는 $\mathbb{R}^n$에서 매끄럽다. $(*)$의 오른쪽은 $\int_{\partial\Omega} h\,d\sigma$이다. $\operatorname{div} Y$는 $V$에서 $w(x')\partial_nh(x)$이고 $K$ 밖에서 $0$이다. $\Omega^* = \{x : x' \in O,\ x_n < \psi(x')\}$에서 $f(x) = w(x')\partial_nh(x)$로 두자. $\Omega^* \cap V = \Omega \cap V$이므로 보조 사실을 두 번 쓰면 $\int_\Omega \operatorname{div} Y = \int_{\Omega^*} f$이다.

$(x', s)$를 $(x', \psi(x') + s)$로 보내는 사상은 $O \times (-\infty, 0)$에서 $\Omega^*$로 가는 매끄러운 미분동형이고 야코비 행렬식이 $1$이므로, 열린집합 위의 변수 바꾸기의 (3)에 의해
$$
\begin{aligned}
&\int_{\Omega^*} f = \int_{O \times (-\infty, 0)} k(x', s)\,d(x', s), \\
&k(x', s) = w(x')\,\partial_nh(x', \psi(x') + s)
\end{aligned}
$$
이다. 이 피적분함수는 연속이고 절대적분가능하다. $K \subseteq C(0, \rho)$라 하자. $B \subseteq O$가 닫힌 상자이면 $B$에서 $w$와 $\psi$는 유계이므로, $B$에서 $|\psi| \le a$이면 $x' \in B$인 점에서 피적분함수는 $|s| \le \rho + a$인 $s$에서만 $0$이 아니고 그 크기에 $B$에만 따르는 상한이 있다. 따라서 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (3)에 의해 단면 조건이 성립하고, (2)의 (ii)와 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리]]에서
$$
\begin{aligned}
\int_{\Omega^*} f &= \int_O \Bigl(\int_{-\infty}^0 k(x', s)\,ds\Bigr)dx' \\
&= \int_O w(x')h(x', \psi(x'))\,dx'
\end{aligned}
$$
이다. $s < -\rho - |\psi(x')|$이면 $h(x', \psi(x') + s) = 0$이기 때문이다.

이제 $h \in C(\partial\Omega)$가 콤팩트 집합 $K \subseteq V$ 밖에서 $0$이라 하자. 매끄러운 범프 함수와 유한 단위분할의 (4)에 의해 $K$에서 $1$이고 $V$에 포함된 콤팩트 집합 밖에서 $0$인 매끄러운 $\chi : \mathbb{R}^n \to [0, 1]$이 있다. $\varepsilon > 0$에 대하여 $\partial\Omega$에서 $|h - P| \le \varepsilon$인 다항식 $P$를 잡으면, $\partial\Omega$에서 $h = \chi h$이므로 $|h - \chi P| \le \varepsilon\chi$이다. 이미 보인 식은 $\chi P$와 $\chi$에 쓸 수 있다. $x'$에서의 값이 $h(x', \psi(x'))w(x')$인 함수는 연속이고 $K$의 점들의 $x'$의 집합 밖에서 $0$이므로 $O$에서 절대적분가능하고,
$$
\begin{aligned}
&\Bigl|\int_O (h - \chi P)(x', \psi(x'))w(x')\,dx'\Bigr| \\
&\quad \le \varepsilon\int_O \chi(x', \psi(x'))w(x')\,dx' \\
&\quad = \varepsilon\int_{\partial\Omega} \chi\,d\sigma \le \varepsilon|\partial\Omega|
\end{aligned}
$$
이다. $|\int_{\partial\Omega} (h - \chi P)\,d\sigma| \le \varepsilon|\partial\Omega|$이므로 $h$에서의 양쪽의 차는 $2\varepsilon|\partial\Omega|$ 이하이고, $\varepsilon$은 아무 양수이므로 둘은 같다.

부등호가 $x_n > \psi(x')$이면 $A$를 마지막 좌표의 부호를 바꾸는 직교행렬로 두고 $A\Omega$, $-J = \{-t : t \in J\}$, $-\psi$에 위의 결과를 쓴 뒤 (3)의 (i)으로 되돌린다.
:::

## 예시와 반례

:::example[원과 구면]
평면에서 $\Omega = B(0, R)$이면 (4)와 $\mathsf{m}$의 식에서
$$
\begin{aligned}
&\int_{\partial\Omega} h\,d\sigma \\
&\quad = R\int_0^{2\pi} h(R\cos\theta, R\sin\theta)\,d\theta
\end{aligned}
$$
이고 $|\partial\Omega| = 2\pi R$입니다. 원주를 따라 길이로 적분한 값과 같습니다. $n = 3$이면 $|\partial B(0, R)| = 3\kappa_3R^2 = 4\pi R^2$입니다. $n = 1$이면 $|\partial B(0, R)| = 2$이고 반지름에 따르지 않습니다.

두 원 사이 $\{x : r < \lVert x \rVert < R\}$의 경계의 길이는 (3)의 (iii)에 의해 $2\pi R + 2\pi r$입니다. 빼지 않고 더합니다.
:::

:::example[얇은 층으로 원주 재기]
평면의 단위 원판에서 정의함수 $G(x) = 1 - \lVert x \rVert^2$과 $F = 1$로 (2)를 계산합시다. $\lVert \operatorname{grad} G \rVert = 2\lVert x \rVert$이므로 극좌표에서
$$
\begin{aligned}
&\int_\Omega \zeta_\delta'(G)\lVert \operatorname{grad} G \rVert \\
&\quad = 2\pi\int_0^1 \zeta_\delta'(1 - r^2)\,2r^2\,dr
\end{aligned}
$$
입니다. $t = 1 - r^2$으로 바꾸면 $2\pi\int_0^1 \zeta_\delta'(t)\sqrt{1 - t}\,dt$가 됩니다. $\delta < 1$이면 $\zeta_\delta'$은 $[\delta/2, \delta]$ 밖에서 $0$이고 적분이 $1$입니다. $\zeta$가 단조증가이면 이 값은 $2\pi\sqrt{1 - \delta}$와 $2\pi$ 사이에 있으므로 $2\pi$로 갑니다. 무게 $\lVert \operatorname{grad} G \rVert$를 빼면 극한은 $\pi$가 됩니다. 정의함수를 $2G$로 바꾸면 이 잘못된 값은 $\pi/2$로 달라지지만, 무게를 곱한 값의 극한은 그대로 $2\pi$입니다.
:::

:::counterexample[미분동형으로 옮기면 상수배가 아닐 수 있다]
(3)의 (i)의 식은 닮음변환에 대한 것이고, 일반의 미분동형에서는 깨질 수 있습니다. $T(x) = (2x_1, x_2)$는 단위 원판을 긴반지름이 $2$이고 짧은반지름이 $1$인 타원의 내부로 보냅니다. 점 $(1, 0)$ 둘레의 작은 호는 세로로 서 있어 길이가 거의 그대로이고, $(0, 1)$ 둘레의 작은 호는 가로로 누워 있어 길이가 거의 두 배가 됩니다. 그래서 $\int_{\partial T(\Omega)} k\,d\sigma$는 $\int_{\partial\Omega} (k \circ T)\,d\sigma$의 상수배가 아니고, 늘어나는 비율이 점마다 다릅니다. 부피의 적분에서는 야코비 행렬식이 모든 점에서 $2$인 것과 대비됩니다.
:::

## 확인 질문

:::check[공간의 위쪽 반구면을 그래프 $\psi(x') = \sqrt{1 - \lVert x' \rVert^2}$으로 나타낼 때 (5)의 식에 나오는 무게 $\sqrt{1 + \lVert \operatorname{grad} \psi \rVert^2}$은 무엇입니까?]
$\operatorname{grad} \psi(x') = -x'/\sqrt{1 - \lVert x' \rVert^2}$이므로 무게는 $1/\sqrt{1 - \lVert x' \rVert^2}$입니다. 이것은 법벡터의 마지막 성분의 역수이고, 적도에 가까워질수록 커집니다. $h$가 적도 가까이에서 $0$이어야 (5)를 그대로 쓸 수 있습니다. 적도에서는 경계가 이 좌표의 그래프가 아니기 때문입니다.
:::

:::check[$X$가 $\overline{\Omega}$에서 연속인 벡터장이고 $\partial\Omega$에서 $\langle X, \nu \rangle \ge 0$이며 $\int_{\partial\Omega} \langle X, \nu \rangle\,d\sigma = 0$이면 무엇을 말할 수 있습니까?]
$\langle X, \nu \rangle$는 $\partial\Omega$에서 연속이므로 (1)에 의해 $\partial\Omega$의 모든 점에서 $\langle X, \nu \rangle = 0$입니다. 곧 $X$는 경계에 접합니다. $X = 0$이라고는 할 수 없습니다. 평면의 원판에서 $X(x) = (-x_2, x_1)$이 그런 예입니다.
:::
