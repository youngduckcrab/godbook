---
title: 확장된 복소평면
title_en: Extended Complex Plane
aliases: [리만 구, Riemann sphere, 복소사영직선, complex projective line, 현의 거리, chordal metric, ℙ¹(ℂ) 의 무한원점]
kind: definition
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "복소평면에 점 하나를 더한 확장된 복소평면은 복소수 위의 사영직선이다. 단위구면으로 옮기는 함수로 거리를 주면 복소평면은 점 하나를 뺀 열린집합과 위상동형이고, 절댓값이 한없이 커지는 복소수열은 더한 점으로 수렴하며, 전체는 콤팩트하고 연결이다."
requires: [projective-plane-over-a-field, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, standard-complex-inner-product, norm-in-complex-inner-product-space, determinant-over-a-commutative-ring, euclidean-metric-on-rn, unit-sphere-in-rn, complex-plane-as-metric-space, open-set-in-metric-space, homeomorphism, compact-space, connected-space, metric-space, complex-triangle-inequality, standard-inner-product, norm-in-inner-product-space, metric-space-is-hausdorff, continuity-in-metric-spaces, subspace-and-continuity, metric-subspace-topology, subspace-topology, convergence-in-metric-spaces, compact-subsets-of-complex-plane, zero-derivative-on-a-region, continuous-image-of-compact, continuous-image-of-connected, union-of-connected-sets, complex-exponential-function, exponential-function]
sources:
  - ref: lebl-guide-complex-analysis
    loc: "1.3절 The Riemann sphere (pp.18–21), Exercise 1.3.1–1.3.9; 1.4절 Linear fractional transformations 의 ℂℙ¹ (pp.22–23), Exercise 1.4.5"
    checked: original
    note: "출처는 ℂ 에 기호 ∞ 를 더한 집합 ℂ_∞ = ℂ ∪ {∞} 를 'the Riemann sphere' 라 하고, 단위구면의 거리를 입체사영으로 옮겨 거리를 준다(p.19). p.22–23 에서 ℂℙ¹ 을 0 이 아닌 벡터를 상수배로 묶은 것으로 정하고, z 를 [z : 1] 로, ∞ 를 [1 : 0] 으로 보내는 전단사 Ψ 를 준다. 이 항목은 뒤의 것을 정의로 삼는다. 이 항목의 ȷ 는 Ψ 를 ℂ 로 제한한 것이고, 거리는 출처가 드는 ℝ³ 의 유클리드 거리의 절반이다. (4)의 위상의 일치는 Exercise 1.3.3(p.19)의 내용이고, 무한원점으로의 수렴을 절댓값으로 말하는 것은 Exercise 1.3.6(p.20)이 함수의 극한에서 다룬다. (6)의 콤팩트성은 p.20 의 본문에 'the Riemann sphere is compact' 로 있고 증명은 적혀 있지 않다."
  - ref: beck-first-course-complex-analysis
    loc: "Infinity and the Cross Ratio 절, source/sec_riemannspere.ptx:14–56(∞ 가 나오는 극한의 정의), :123–170(확장된 복소평면의 정의)"
    checked: original
    note: "출처는 ℂ ∪ {∞} 에 ∞ + a = ∞ 같은 계산 규칙을 주어 'extended complex plane' 이라 하고, 'Riemann sphere' 와 'complex projective line' 이라고도 부른다고 적는다. 이 항목은 ∞ 를 수처럼 계산하지 않고 동차좌표로 쓴다. (5)의 조건은 :36–43 의 모든 M > 0 에 대하여 N 을 잡는 꼴과 같은 뜻이다."
  - ref: mathlib4-complex-analysis
    loc: "Mathlib/Topology/Compactification/OnePoint/ProjectiveLine.lean:60–97(equivProjectivization 과 그 값)"
    checked: original
    note: "출처는 나눗셈환 K 에 점 하나를 더한 것과 ℙ K (Fin 2 → K) 사이의 전단사를 만들고, 더한 점을 [1, 0] 으로, t 를 [t, 1] 로 보낸다. (3) 앞에서 쓰는 ȷ 와 같은 식이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
복소수 위의 사영직선 $\mathbb{P}^1(\mathbb{C})$, 점 $[v]$, $[z : w]$와 그 대표는 [[projective-plane-over-a-field|체 위의 사영평면]]에서 $k = \mathbb{C}$로 둔 것이다. 복소수, $\operatorname{Re}$, $\operatorname{Im}$은 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레 $\overline{z}$는 [[complex-conjugate]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{C}^2$에는 [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 [[norm-in-complex-inner-product-space|노름]] $\lVert \cdot \rVert$을 준다. 곧 $v = (v_1, v_2) \in \mathbb{C}^2$이면 $\lVert v \rVert = \sqrt{|v_1|^2 + |v_2|^2}$이다. $v$, $w \in \mathbb{C}^2$이면 첫째 열이 $v$, 둘째 열이 $w$인 행렬의 [[determinant-over-a-commutative-ring|행렬식]]을
$$
\det(v, w) = v_1w_2 - v_2w_1
$$
로 쓴다. $\mathbb{R}^3$에는 [[euclidean-metric-on-rn|유클리드 거리]]를 주고, 단위구면 $\mathbb{S}^2 \subseteq \mathbb{R}^3$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 것이다. $\mathbb{C}$의 거리와 닫힌 공 $C(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]], 열린집합은 [[open-set-in-metric-space]], 위상동형사상은 [[homeomorphism|위상동형사상]], 콤팩트와 연결은 [[compact-space]], [[connected-space]]의 것이다.

**확장된 복소평면.** $\mathbb{P}^1(\mathbb{C})$에 아래의 거리 $d_{\mathbb{P}}$를 준 것을 **확장된 복소평면**(extended complex plane)이라 한다. 점 $[1 : 0]$을 **$\mathbb{P}^1(\mathbb{C})$의 무한원점**이라 한다. $z \in \mathbb{C}$에서의 값이
$$
\jmath(z) = [z : 1]
$$
인 함수를 $\jmath : \mathbb{C} \to \mathbb{P}^1(\mathbb{C})$로 쓴다. 체 위의 사영평면의 (3)의 (iii)에 의해 $\jmath$는 단사이고 그 상은 $\mathbb{P}^1(\mathbb{C}) - \{[1 : 0]\}$이다. $\mathbb{C}$를 $\mathbb{P}^1(\mathbb{C})$의 부분집합으로 보지 않고 이 함수로 옮긴다.

**거리와 구면으로 옮기는 함수.** $P = [v]$, $Q = [w]$가 $\mathbb{P}^1(\mathbb{C})$의 점일 때
$$
\begin{aligned}
&d_{\mathbb{P}}(P, Q) = \frac{|\det(v, w)|}{\lVert v \rVert\, \lVert w \rVert}, \\
&\operatorname{Sph}(P) = \frac{1}{\lVert v \rVert^2}\,\bigl(2\operatorname{Re}(v_1\overline{v_2}), \\
&\qquad 2\operatorname{Im}(v_1\overline{v_2}),\ |v_1|^2 - |v_2|^2\bigr)
\end{aligned}
$$
로 정한다. $d_{\mathbb{P}}(P, Q)$는 실수이고 $\operatorname{Sph}(P)$는 $\mathbb{R}^3$의 원소이다.

다음이 성립한다. 아래에서 $P$, $Q$는 $\mathbb{P}^1(\mathbb{C})$의 점이고 $z$, $w$는 복소수이다.

1. (구면으로 옮기기) $d_{\mathbb{P}}(P, Q)$와 $\operatorname{Sph}(P)$는 대표와 무관하게 정해진다. $\operatorname{Sph}(P) \in \mathbb{S}^2$이고
   $$
   \begin{aligned}
   &\lVert \operatorname{Sph}(P) - \operatorname{Sph}(Q) \rVert \\
   &\quad = 2\, d_{\mathbb{P}}(P, Q)
   \end{aligned}
   $$
   이다.
2. (거리) $d_{\mathbb{P}}$는 $\mathbb{P}^1(\mathbb{C})$ 위의 [[metric-space|거리]]이고 $d_{\mathbb{P}}(P, Q) \le 1$이다. $Q = [w_1 : w_2]$이면, $d_{\mathbb{P}}(P, Q) = 1$인 것은 정확히 $P = [-\overline{w_2} : \overline{w_1}]$일 때이다.
3. (복소수에서의 식)
   $$
   \begin{aligned}
   &d_{\mathbb{P}}(\jmath(z), \jmath(w)) \\
   &\quad = \frac{|z - w|}{\sqrt{1 + |z|^2}\,\sqrt{1 + |w|^2}}, \\
   &d_{\mathbb{P}}(\jmath(z), [1 : 0]) = \frac{1}{\sqrt{1 + |z|^2}}
   \end{aligned}
   $$
   이다. 특히 $d_{\mathbb{P}}(\jmath(z), \jmath(w)) \le |z - w|$이다.
4. (복소평면의 자리) $\mathbb{P}^1(\mathbb{C}) - \{[1 : 0]\}$은 $\mathbb{P}^1(\mathbb{C})$의 열린집합이고, $\jmath$를 $\mathbb{C}$에서 이 집합으로의 함수로 본 것은 위상동형사상이다. 따라서 $G \subseteq \mathbb{C}$가 $\mathbb{C}$의 열린집합인 것은 정확히 $\jmath(G)$가 $\mathbb{P}^1(\mathbb{C})$의 열린집합일 때이다. 또 복소수열 $(z_n)$이 복소수 $z$로 수렴하는 것은 정확히 $(\jmath(z_n))$이 $\jmath(z)$로 수렴할 때이다.
5. (무한원점 가까이)
   - (i) $R \ge 0$인 실수 $R$에 대하여, $d_{\mathbb{P}}(\jmath(z), [1 : 0]) < 1/\sqrt{1 + R^2}$인 것은 정확히 $R < |z|$일 때이다. 따라서 $U$가 $[1 : 0]$을 품는 $\mathbb{P}^1(\mathbb{C})$의 열린집합이면, 어떤 실수 $R \ge 0$이 있어 $R < |z|$인 모든 복소수 $z$에서 $\jmath(z) \in U$이다.
   - (ii) 복소수열 $(z_n)$에 대하여, $(\jmath(z_n))$이 $[1 : 0]$으로 수렴하는 것은 정확히 모든 실수 $M$에 대하여 자연수 $N$이 있어 $n \ge N$인 모든 $n$에서 $M < |z_n|$일 때이다.
6. (콤팩트와 연결) $\mathbb{P}^1(\mathbb{C})$는 콤팩트하고 연결이다.
:::

:::english
The projective line $\mathbb{P}^1(\mathbb{C})$ over the complex numbers, its points $[v]$, $[z : w]$ and their representatives are those of the entry on the projective plane over a field with $k = \mathbb{C}$. Complex numbers, $\operatorname{Re}$ and $\operatorname{Im}$, the operations of the field $\mathbb{C}$ and the convention of writing real numbers in place of complex numbers, the conjugate $\overline{z}$ and the modulus are those of their entries. We give $\mathbb{C}^2$ the norm $\lVert \cdot \rVert$ of the standard inner product; that is, $\lVert v \rVert = \sqrt{|v_1|^2 + |v_2|^2}$ for $v = (v_1, v_2) \in \mathbb{C}^2$. For $v, w \in \mathbb{C}^2$ we write
$$
\det(v, w) = v_1w_2 - v_2w_1
$$
for the determinant of the matrix with first column $v$ and second column $w$. We give $\mathbb{R}^3$ the Euclidean metric, and the unit sphere $\mathbb{S}^2 \subseteq \mathbb{R}^3$ is that of its entry. The metric of $\mathbb{C}$ and the closed balls $C(a, r)$, open sets, homeomorphisms, compactness and connectedness are those of their entries.

**Extended complex plane.** The set $\mathbb{P}^1(\mathbb{C})$ with the metric $d_{\mathbb{P}}$ below is called the **extended complex plane**. The point $[1 : 0]$ is called the **point at infinity of $\mathbb{P}^1(\mathbb{C})$**. We write $\jmath : \mathbb{C} \to \mathbb{P}^1(\mathbb{C})$ for the function whose value at $z \in \mathbb{C}$ is
$$
\jmath(z) = [z : 1].
$$
By (3)(iii) of the entry on the projective plane over a field, $\jmath$ is injective and its image is $\mathbb{P}^1(\mathbb{C}) - \{[1 : 0]\}$. We do not regard $\mathbb{C}$ as a subset of $\mathbb{P}^1(\mathbb{C})$; we transfer it by this function.

**The metric and the function to the sphere.** For points $P = [v]$, $Q = [w]$ of $\mathbb{P}^1(\mathbb{C})$ put
$$
\begin{aligned}
&d_{\mathbb{P}}(P, Q) = \frac{|\det(v, w)|}{\lVert v \rVert\, \lVert w \rVert}, \\
&\operatorname{Sph}(P) = \frac{1}{\lVert v \rVert^2}\,\bigl(2\operatorname{Re}(v_1\overline{v_2}), \\
&\qquad 2\operatorname{Im}(v_1\overline{v_2}),\ |v_1|^2 - |v_2|^2\bigr).
\end{aligned}
$$
Here $d_{\mathbb{P}}(P, Q)$ is a real number and $\operatorname{Sph}(P)$ is an element of $\mathbb{R}^3$.

The following hold. Below, $P$, $Q$ are points of $\mathbb{P}^1(\mathbb{C})$ and $z$, $w$ are complex numbers.

1. (Transfer to the sphere) $d_{\mathbb{P}}(P, Q)$ and $\operatorname{Sph}(P)$ do not depend on the representatives. We have $\operatorname{Sph}(P) \in \mathbb{S}^2$ and
   $$
   \begin{aligned}
   &\lVert \operatorname{Sph}(P) - \operatorname{Sph}(Q) \rVert \\
   &\quad = 2\, d_{\mathbb{P}}(P, Q).
   \end{aligned}
   $$
2. (Metric) $d_{\mathbb{P}}$ is a metric on $\mathbb{P}^1(\mathbb{C})$, and $d_{\mathbb{P}}(P, Q) \le 1$. If $Q = [w_1 : w_2]$, then $d_{\mathbb{P}}(P, Q) = 1$ exactly when $P = [-\overline{w_2} : \overline{w_1}]$.
3. (Formulas for complex numbers)
   $$
   \begin{aligned}
   &d_{\mathbb{P}}(\jmath(z), \jmath(w)) \\
   &\quad = \frac{|z - w|}{\sqrt{1 + |z|^2}\,\sqrt{1 + |w|^2}}, \\
   &d_{\mathbb{P}}(\jmath(z), [1 : 0]) = \frac{1}{\sqrt{1 + |z|^2}}.
   \end{aligned}
   $$
   In particular $d_{\mathbb{P}}(\jmath(z), \jmath(w)) \le |z - w|$.
4. (The place of the complex plane) $\mathbb{P}^1(\mathbb{C}) - \{[1 : 0]\}$ is an open set of $\mathbb{P}^1(\mathbb{C})$, and $\jmath$, viewed as a function from $\mathbb{C}$ to this set, is a homeomorphism. Hence $G \subseteq \mathbb{C}$ is an open set of $\mathbb{C}$ exactly when $\jmath(G)$ is an open set of $\mathbb{P}^1(\mathbb{C})$. Moreover a sequence $(z_n)$ of complex numbers converges to a complex number $z$ exactly when $(\jmath(z_n))$ converges to $\jmath(z)$.
5. (Near the point at infinity)
   - (i) For a real number $R \ge 0$, $d_{\mathbb{P}}(\jmath(z), [1 : 0]) < 1/\sqrt{1 + R^2}$ exactly when $R < |z|$. Hence if $U$ is an open set of $\mathbb{P}^1(\mathbb{C})$ containing $[1 : 0]$, then there is a real number $R \ge 0$ such that $\jmath(z) \in U$ for every complex number $z$ with $R < |z|$.
   - (ii) For a sequence $(z_n)$ of complex numbers, $(\jmath(z_n))$ converges to $[1 : 0]$ exactly when for every real number $M$ there is a natural number $N$ such that $M < |z_n|$ for all $n \ge N$.
6. (Compactness and connectedness) $\mathbb{P}^1(\mathbb{C})$ is compact and connected.
:::

## 직관

복소수열 $1, 2, 3, \dots$과 $i, 2i, 3i, \dots$은 $\mathbb{C}$에서 수렴하지 않습니다. 그런데 역수를 취하면 둘 다 $0$으로 갑니다. 역수에서 $0$이 하는 일을 할 점 하나를 평면에 더하면, 두 수열이 같은 점으로 모인다고 말할 수 있습니다. 실수에서는 오른쪽 끝과 왼쪽 끝을 나누어 말하지만, 평면에서는 어느 쪽으로 멀어지든 같은 점으로 갑니다.

이 점을 새 기호로 더하지 않고 비로 만듭니다. 복소수 $z$를 비 $[z : 1]$로 쓰면 $[1 : 0]$이 저절로 남는 점입니다. $z \ne 0$이면 $[z : 1] = [1 : 1/z]$이므로, $|z|$가 커질 때 비가 $[1 : 0]$에 가까워지는 것이 눈에 보입니다. $[1 : 0]$에 특별한 규칙을 줄 필요가 없습니다. 두 좌표를 바꾸면 $[1 : 0]$과 $[0 : 1] = \jmath(0)$은 자리만 바뀝니다.

거리는 구면에서 가져온 것입니다. $\operatorname{Sph}$는 비 하나를 단위구면의 점 하나로 보내고, $d_{\mathbb{P}}$는 두 점을 공간에서 곧게 잰 길이의 절반입니다. 그래서 전체의 지름은 $1$이고, $\mathbb{C}$에서 멀리 있는 두 점은 $\mathbb{P}^1(\mathbb{C})$에서는 가까울 수 있습니다. (3)의 분모가 그만큼 줄여 줍니다.

(4)는 이렇게 거리를 바꾸어도 $\mathbb{C}$ 안에서는 열린집합과 수렴이 그대로라는 것을, (5)는 새로 생긴 수렴이 무엇인지를 말합니다.

## 증명

:::idea
두 항등식 $|v_1\overline{w_1} + v_2\overline{w_2}|^2 + |\det(v, w)|^2 = \lVert v \rVert^2 \lVert w \rVert^2$과 $\langle h(v), h(w) \rangle = 2|v_1\overline{w_1} + v_2\overline{w_2}|^2 - \lVert v \rVert^2 \lVert w \rVert^2$이 (1)을 준다($h$는 아래 증명에서 정한다). 그러면 삼각부등식은 $\mathbb{R}^3$의 것이다. (6)은 $\mathbb{P}^1(\mathbb{C})$를 닫힌 단위 원판의 상 두 개로 덮어서 얻는다.
:::

:::hint
(4)에서 역함수의 연속은 $|z - w| = d_{\mathbb{P}}(\jmath(z), \jmath(w))\sqrt{1 + |z|^2}\sqrt{1 + |w|^2}$에서 $w$를 고정하고 $\sqrt{1 + |z|^2}$을 위에서 누르면 된다. $\sqrt{1 + |z|^2}$은 $\jmath(z)$에서 $[1 : 0]$까지의 거리의 역수이다.
:::

:::proof
**두 항등식.** $v$, $w \in \mathbb{C}^2$에 대하여 $s = v_1\overline{w_1} + v_2\overline{w_2}$, $D = \det(v, w)$, $\kappa = \operatorname{Re}(v_1\overline{w_1}\,\overline{v_2}w_2)$로 두자($s$, $D$, $\kappa$와 아래의 $h$는 이 증명 안의 이름이다). [[complex-triangle-inequality|복소수의 삼각부등식]]의 (1)과 절댓값의 곱의 규칙에 의해
$$
\begin{aligned}
|s|^2 &= |v_1|^2|w_1|^2 + |v_2|^2|w_2|^2 + 2\kappa, \\
|D|^2 &= |v_1|^2|w_2|^2 + |v_2|^2|w_1|^2 - 2\kappa
\end{aligned}
$$
이고, 더하면
$$
|s|^2 + |D|^2 = \lVert v \rVert^2 \lVert w \rVert^2
$$
이다. 이것을 (가)라 하자. 또 $h(v) = (2\operatorname{Re}(v_1\overline{v_2}), 2\operatorname{Im}(v_1\overline{v_2}), |v_1|^2 - |v_2|^2) \in \mathbb{R}^3$으로 두면, 같은 항목의 (1)의 첫 등식에 의해
$$
\begin{aligned}
&\operatorname{Re}(v_1\overline{v_2})\operatorname{Re}(w_1\overline{w_2}) \\
&\quad + \operatorname{Im}(v_1\overline{v_2})\operatorname{Im}(w_1\overline{w_2}) \\
&= \operatorname{Re}(v_1\overline{v_2}\,\overline{w_1}w_2) = \kappa
\end{aligned}
$$
이므로 $\mathbb{R}^3$의 [[standard-inner-product|표준내적]]은
$$
\begin{aligned}
&\langle h(v), h(w) \rangle \\
&\quad = 4\kappa + (|v_1|^2 - |v_2|^2) \\
&\qquad \cdot (|w_1|^2 - |w_2|^2) \\
&\quad = 2|s|^2 - \lVert v \rVert^2 \lVert w \rVert^2
\end{aligned}
$$
이다. 이것을 (나)라 하자. $w = v$이면 $s = \lVert v \rVert^2$이므로 $\lVert h(v) \rVert^2 = \lVert v \rVert^4$이다.

**(1)** $c \ne 0$이면 $\lVert cv \rVert = |c| \lVert v \rVert$, $|\det(cv, w)| = |c||\det(v, w)|$이고 $cv_1\overline{cv_2} = |c|^2v_1\overline{v_2}$이므로 $h(cv) = |c|^2h(v)$이다. $\det(v, w)$에서 두 자리를 바꾸면 부호만 바뀌므로 $w$를 $c$배 할 때도 같다. 따라서 두 값은 대표와 무관하다. $\lVert h(v) \rVert = \lVert v \rVert^2$이므로 $\operatorname{Sph}(P) = \lVert v \rVert^{-2}h(v)$의 노름은 $1$이다. (나)와 (가), [[norm-in-inner-product-space|내적공간의 노름]]의 (5)에 의해
$$
\begin{aligned}
&\lVert \operatorname{Sph}(P) - \operatorname{Sph}(Q) \rVert^2 \\
&\quad = 2 - 2\left(\frac{2|s|^2}{\lVert v \rVert^2 \lVert w \rVert^2} - 1\right) \\
&\quad = \frac{4|D|^2}{\lVert v \rVert^2 \lVert w \rVert^2} \\
&\quad = 4\, d_{\mathbb{P}}(P, Q)^2
\end{aligned}
$$
이다. 두 수가 모두 $0$ 이상이므로 제곱근을 취한다.

**(2)** $d_{\mathbb{P}}(P, Q) = 0$인 것은 정확히 $v_1w_2 = v_2w_1$일 때이고, 체 위의 사영평면의 (1)의 (ii)에 의해 이것은 정확히 $P = Q$일 때이다. $|\det(v, w)| = |\det(w, v)|$이므로 대칭이다. (1)과 $\mathbb{R}^3$의 거리의 삼각부등식에서 $d_{\mathbb{P}}$의 삼각부등식이 나온다. $0 \le d_{\mathbb{P}}(P, Q)$는 정의에서 분명하므로 $d_{\mathbb{P}}$는 거리이다.

(가)에 의해 $|D|^2 \le \lVert v \rVert^2 \lVert w \rVert^2$이므로 $d_{\mathbb{P}}(P, Q) \le 1$이고, 등호가 성립하는 것은 정확히 $s = 0$일 때이다. $w' = (-\overline{w_2}, \overline{w_1})$은 $0$이 아니고 $\det(v, w') = v_1\overline{w_1} + v_2\overline{w_2} = s$이므로, $s = 0$인 것은 정확히 $d_{\mathbb{P}}([v], [w']) = 0$, 곧 $P = [w']$일 때이다.

**(3)** $\det((z, 1), (w, 1)) = z - w$이고 $\det((z, 1), (1, 0)) = -1$이며 $\lVert (z, 1) \rVert = \sqrt{1 + |z|^2}$, $\lVert (1, 0) \rVert = 1$이다. 두 근호의 값이 $1$ 이상이므로 마지막 부등식이 성립한다.

**(4)** [[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (2)에 의해 $\{[1 : 0]\}$은 닫힌집합이므로 $U_0 = \mathbb{P}^1(\mathbb{C}) - \{[1 : 0]\}$은 열린집합이다. (3)의 부등식과 [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (2)에 의해 $\jmath : \mathbb{C} \to \mathbb{P}^1(\mathbb{C})$는 연속이고, 공역을 $U_0$으로 줄여도 연속이다([[subspace-and-continuity|부분공간 위상과 연속]]의 (3)). $U_0$에는 부분공간 거리를 주며, 이 거리가 정하는 위상은 [[metric-subspace-topology]]의 (1)에 의해 부분공간 위상이다. $\jmath : \mathbb{C} \to U_0$은 전단사이다.

역함수가 $\jmath(a)$에서 연속임을 보이자. $A = \sqrt{1 + |a|^2}$이고 $\delta = d_{\mathbb{P}}(\jmath(z), \jmath(a)) \le 1/(2A)$라 하자. (3)과 삼각부등식에 의해
$$
\begin{aligned}
\frac{1}{\sqrt{1 + |z|^2}} &= d_{\mathbb{P}}(\jmath(z), [1 : 0]) \\
&\ge d_{\mathbb{P}}(\jmath(a), [1 : 0]) - \delta \\
&\ge \frac{1}{A} - \frac{1}{2A} = \frac{1}{2A}
\end{aligned}
$$
이므로 $\sqrt{1 + |z|^2} \le 2A$이고, (3)에 의해 $|z - a| = \delta A\sqrt{1 + |z|^2} \le 2A^2\delta$이다. 따라서 $\varepsilon > 0$에 대하여 $\delta < \varepsilon/(2A^2)$이고 $\delta \le 1/(2A)$이면 $|z - a| < \varepsilon$이다. 그러므로 역함수는 연속이고 $\jmath : \mathbb{C} \to U_0$은 위상동형사상이다.

위상동형사상의 (2)의 (i)에 의해 $G$가 열린집합인 것은 정확히 $\jmath(G)$가 $U_0$에서 열려 있을 때이고, $U_0$이 열린집합이므로 [[subspace-topology]]의 (3)의 (ii)에 의해 이것은 $\mathbb{P}^1(\mathbb{C})$에서 열려 있는 것과 같다. 수열에 관한 문장은 [[convergence-in-metric-spaces|거리공간의 수렴과 해석학 입문의 수렴]]의 (1)의 꼴로 읽으면, 한쪽은 (3)의 부등식에서, 다른 쪽은 $a = z$로 둔 바로 앞의 어림에서 나온다.

**(5)** (i) $0 \le R$이고 $0 \le |z|$이므로 $1/\sqrt{1 + |z|^2} < 1/\sqrt{1 + R^2}$인 것은 정확히 $R < |z|$일 때이다. $U$가 $[1 : 0]$을 품는 열린집합이면 $\varepsilon > 0$이 있어 $d_{\mathbb{P}}(P, [1 : 0]) < \varepsilon$인 모든 점 $P$가 $U$에 든다. $R = 1/\varepsilon$로 두면 $1/\sqrt{1 + R^2} < 1/R = \varepsilon$이므로 앞의 동치에서 구하는 것이 나온다.

(ii) $(\jmath(z_n))$이 $[1 : 0]$으로 수렴한다고 하고 $M$을 실수라 하자. $R$을 $M$과 $0$ 가운데 작지 않은 것으로 두고 $\varepsilon = 1/\sqrt{1 + R^2}$로 잡으면, 어떤 번호부터 (i)에 의해 $M \le R < |z_n|$이다. 거꾸로 $\varepsilon > 0$이면 $M = 1/\varepsilon$에 대한 $N$이 있고, $n \ge N$이면 (i)에 의해 $d_{\mathbb{P}}(\jmath(z_n), [1 : 0]) < 1/\sqrt{1 + M^2} < \varepsilon$이다.

**(6)** $K = C(0, 1) \subseteq \mathbb{C}$로 두자. $K$는 [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (2)에 의해 콤팩트하고, $z \in K$와 $0 \le t \le 1$에서 $tz \in K$이므로 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (1)의 (i)에 의해 연결이다. $w$에서의 값이 $[1 : w]$인 함수 $\jmath_1 : \mathbb{C} \to \mathbb{P}^1(\mathbb{C})$를 생각하자($\jmath_1$은 이 증명 안의 이름이다). $|\det((1, z), (1, w))| = |w - z|$이므로 $d_{\mathbb{P}}(\jmath_1(z), \jmath_1(w)) \le |z - w|$이고 $\jmath_1$도 연속이다. [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)과 [[continuous-image-of-connected|연결공간의 연속 상]]의 (2)에 의해 $\jmath(K)$와 $\jmath_1(K)$는 콤팩트하고 연결이다.

$[a : b]$가 $\mathbb{P}^1(\mathbb{C})$의 점이라 하자. $|a| \le |b|$이면 $b \ne 0$이고 $[a : b] = \jmath(a/b) \in \jmath(K)$이다. $|b| < |a|$이면 $[a : b] = \jmath_1(b/a) \in \jmath_1(K)$이다. 따라서 $\mathbb{P}^1(\mathbb{C}) = \jmath(K) \cup \jmath_1(K)$이고, 두 집합은 $[1 : 1]$을 함께 품는다. [[compact-space]]의 (6)과 [[union-of-connected-sets|연결집합의 합집합과 폐포]]의 (2)에 의해 $\mathbb{P}^1(\mathbb{C})$는 콤팩트하고 연결이다.
:::

## 예시와 반례

:::example[거리가 1 인 두 점]
$\jmath(0) = [0 : 1]$에서 거리가 $1$인 점은 (2)에 의해 $[-1 : 0] = [1 : 0]$, 곧 무한원점입니다. $\jmath(2)$에서 거리가 $1$인 점은 $[-1 : 2] = \jmath(-1/2)$입니다. (3)으로 확인하면
$$
\begin{aligned}
&d_{\mathbb{P}}(\jmath(2), \jmath(-1/2)) \\
&\quad = \frac{5/2}{\sqrt{5}\,\sqrt{5/4}} = 1
\end{aligned}
$$
입니다. 이런 두 점은 $\operatorname{Sph}$로 옮기면 구면에서 마주 보는 두 점이 됩니다.
:::

:::example[간격이 1 인 수열]
$z_n = n$이면 (5)의 (ii)에 의해 $(\jmath(n))$은 $[1 : 0]$으로 수렴합니다. $\mathbb{C}$에서 이웃한 항의 거리는 늘 $1$이지만
$$
\begin{aligned}
&d_{\mathbb{P}}(\jmath(n), \jmath(n + 1)) \\
&\quad = \frac{1}{\sqrt{1 + n^2}\,\sqrt{1 + (n + 1)^2}}
\end{aligned}
$$
은 $0$으로 갑니다. 그래서 (4)의 함수는 위상동형사상이지만 거리를 지키지는 않습니다. $\jmath$는 거리를 늘리지 않지만, 역함수는 가까운 두 점을 멀리 떼어 놓을 수 있습니다.
:::

:::counterexample[유계가 아니지만 무한원점으로 가지 않는 수열]
$n$이 홀수이면 $z_n = 0$, 짝수이면 $z_n = n$이라 합시다. $(z_n)$은 유계가 아니지만, $M = 1$일 때 $1 < |z_n|$이 어떤 번호부터 계속 성립하지는 않습니다. 따라서 $(\jmath(z_n))$은 $[1 : 0]$으로 수렴하지 않습니다. 홀수 번째 항은 모두 $\jmath(0)$이고 짝수 번째 항은 $[1 : 0]$으로 다가가므로 다른 점으로 수렴하지도 않습니다. (5)의 (ii)의 조건은 "유계가 아니다"보다 강합니다.
:::

:::counterexample[무한원점까지 연속이게 넓힐 수 없는 지수함수]
$F(\jmath(z)) = \jmath(\exp(z))$인 연속함수 $F : \mathbb{P}^1(\mathbb{C}) \to \mathbb{P}^1(\mathbb{C})$는 없습니다. $(\jmath(n))$과 $(\jmath(-n))$은 모두 $[1 : 0]$으로 수렴합니다. [[complex-exponential-function|복소 지수함수]]의 (2)와 [[exponential-function|지수함수]]의 (4)에 의해 $|\exp(n)|$은 한없이 커지고 $\exp(-n)$은 $0$으로 가므로, $(\jmath(\exp(n)))$은 $[1 : 0]$으로, $(\jmath(\exp(-n)))$은 $\jmath(0)$으로 수렴합니다. $F$가 연속이면 두 극한이 모두 $F([1 : 0])$이어야 합니다.
:::

:::remark[이름과 기호]
책에서는 $\mathbb{C}$에 기호 $\infty$를 더한 집합을 확장된 복소평면이나 리만 구라 부르고, 그 $\infty$가 여기의 $[1 : 0]$입니다. 여기서는 $\infty$를 점의 이름으로 쓰지 않습니다. 또 "무한원점"은 사영평면 $\mathbb{P}^2(k)$에서는 셋째 좌표가 $0$인 점 여럿을 가리키고, 타원곡선에서는 곡선에 더한 대상 $\mathbf{o}$를 가리킵니다. 그래서 $[1 : 0]$은 늘 $\mathbb{P}^1(\mathbb{C})$의 무한원점이라고 밝혀 부릅니다.
:::

## 확인 질문

:::check[$[2i : 4]$와 $[3 : 0]$은 어떤 점입니까?]
$[2i : 4] = [i/2 : 1] = \jmath(i/2)$이고 $[3 : 0] = [1 : 0]$은 무한원점입니다. 둘째 좌표가 $0$이 아니면 그것으로 나누어 $\jmath$의 값으로 쓸 수 있고, $0$이면 언제나 무한원점입니다.
:::

:::check[$\{\jmath(z) : 0 < \operatorname{Re} z\} \cup \{[1 : 0]\}$은 열린집합입니까?]
아닙니다. 이 집합이 열린집합이면 (5)의 (i)에 의해 어떤 $R \ge 0$이 있어 $R < |z|$인 모든 $z$에서 $\jmath(z)$가 이 집합에 들어야 합니다. 그런데 $z = -(R + 1)$은 $R < |z|$이고 $\operatorname{Re} z < 0$입니다. 무한원점을 품는 열린집합은 모든 방향의 먼 점을 품어야 합니다. $[1 : 0]$을 빼면 (4)에 의해 열린집합입니다.
:::
