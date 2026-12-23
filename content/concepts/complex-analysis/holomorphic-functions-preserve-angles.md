---
title: 정칙함수와 각
title_en: Holomorphic Functions and Angles
aliases: [등각성, 정칙함수는 각을 보존한다, conformality, angle preservation]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "정칙함수는 미분계수가 0 이 아닌 점에서 그 점을 지나는 곡선들 사이의 각과 도는 방향을 보존한다. 거꾸로 실함수의 뜻으로 미분가능하고 전미분이 가역인 함수가 각과 방향을 보존하면 복소 미분가능하고, 각만 보존하면 그 함수나 그 켤레가 복소 미분가능하다. 정칙함수를 ℝ² 의 사상으로 본 것의 야코비 행렬식은 |f′|² 이다."
requires: [complex-derivative, primitive-and-path-integral, holomorphic-derivatives-and-cauchy-estimates, derivative-of-complex-valued-function, plane-and-complex-plane, angle-and-orthogonal-parametrization, inverse-cosine, total-derivative, jacobian-matrix, partial-derivative, continuously-differentiable-map, invertible-linear-maps, linear-map, matrix-of-a-linear-map, matrix, matrix-product, transpose, determinant, determinant-and-invertibility, homeomorphism, continuity-of-complex-operations, composition-of-continuous-maps, limit-of-complex-function, power-of-a-complex-number, real-function-space, interval, complex-conjugate, modulus-of-complex-number, complex-plane-as-metric-space, open-set-in-metric-space, complex-number, complex-field]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "2.2.3 소절 Inverse function theorem and automorphisms, 전미분과 도함수의 관계 (pp.35–36); Exercise 2.2.21 (p.37); 2.2.4 소절 Conformality, Proposition 2.2.9 와 그 증명, Corollary 2.2.10, Exercise 2.2.22, 2.2.23 (pp.37–39); 2.3.1 소절 The function zⁿ (p.40); 1.1.4 소절 Matrix representation of complex numbers, Exercise 1.1.7 (p.13)"
    checked: original
    note: "출처 Proposition 2.2.9(p.38)는 2 × 2 실행렬이 방향과 각을 보존하는 것이 정확히 0 이 아닌 복소수를 곱하는 것일 때라고 진술하고, Corollary 2.2.10(p.39)이 그것을 전미분에 쓴다. (4)가 그 내용이다. 출처의 증명은 직교하는 두 쌍 (1, 0), (0, 1) 과 (1, 1), (1, −1) 의 상을 쓴다. (5)의 증명이 쓰는 두 쌍도 그것이고, (4)의 증명은 세 방향 1, i, 1 − i 에서의 값을 견준다. (5)는 출처 Exercise 2.2.22(p.39: 각을 보존하고 방향을 뒤집는 것이 정확히 h ↦ ξh̄ 꼴일 때)와 2.2.23(켤레가 정칙인 경우)을 합친 꼴이다. (3)의 αv + βv̄ 꼴은 Exercise 1.1.7(p.13)이 보이게 하고, 출처는 p.39 에서 다시 인용한다. (6)의 야코비 행렬식 |f′(z)|² 은 p.36 에 있다. 출처는 conformal mapping 을 방향과 각을 모두 보존하는, 실함수의 뜻으로 미분가능한 전단사로 정의한다(p.37). (1)의 방향은 출처가 p.39 에서 부호 있는 각을 z w̄/(|z||w|) 로 셈하는 것과 같은 식이고(켤레를 취하는 자리가 다르다), (2)의 곡선 사이의 각은 p.38 에 있다. Exercise 2.2.21(p.37)은 야코비 행렬식이 |∂f/∂z|² − |∂f/∂z̄|² 이고 켤레가 정칙인 함수에서는 0 이하임을 보이게 하며, 앞의 것은 (3)과, 뒤의 것은 반례 '켤레를 취하는 함수는 각만 보존한다'와 겹친다. 반례 '미분계수가 0 인 점'의 z² 은 2.3.1 소절(p.40)이 원점에서 각을 두 배로 한다고 설명하는 함수이다."
  - ref: beck-first-course-complex-analysis
    loc: "Differentiability and Holomorphicity 절, Proposition(dernonzeroconformal)과 그 증명, source/sec_diffholom.ptx:282–327; 연습문제 source/exercises-chap3.ptx:1067–1113, :1114–1139"
    checked: original
    note: "출처는 미분계수가 0 이 아닌 점에서 정칙함수가 그 점을 지나는 두 매끄러운 경로 사이의 각을 보존한다고 진술하고, 경로를 따른 연쇄법칙으로 보인다. (2)의 증명과 같은 길이다. 연습문제 :1067–1113 은 z² 이 원과 반직선을 어디로 보내는지와 원점에서 직각이 보존되는지를 묻고, 반례 '미분계수가 0 인 점'과 겹친다. :1114–1139 는 정사각형의 z² 에 의한 상을 묻고, 예시 '제곱이 옮기는 좌표 직선'과 같은 계산이다."
  - ref: mathlib4-complex-analysis
    loc: "Conformal.lean: isConformalMap_complex_linear, 67–80행; isConformalMap_iff_is_complex_or_conj_linear, 111–129행; DifferentiableAt.conformalAt, 141–145행; conformalAt_iff_differentiableAt_or_differentiableAt_comp_conj, 149–163행"
    checked: original
    note: "f 가 z 에서 복소 미분가능하거나, 켤레를 먼저 취한 합성 w ↦ f(w̄) 가 z̄ 에서 복소 미분가능하고 실함수의 뜻의 미분이 0 이 아닌 것이 conformal 과 같다는 형식 증명이다. (5)는 뒤의 조건을 f 의 켤레가 p 에서 복소 미분가능하다는 말로 적는다. 그 파일의 conformal 은 방향을 따지지 않으므로 (4)가 아니라 (5)에 해당한다. 미분계수가 0 이 아닌 점에서 conformal 이라는 DifferentiableAt.conformalAt 은 (2)에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
정칙함수와 복소 미분가능, $f'$은 [[complex-derivative|복소 미분]]의 것이고, 구간에서 $\mathbb{C}$로 가는 함수의 미분가능과 미분계수는 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 것이다. $\mathbb{R}^2$를 $\mathbb{C}$로 옮기는 사상 $\varpi$는 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 것이고, 두 벡터 사이의 각 $\angle(x, y)$는 [[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 것이다. 미분가능과 전미분은 [[total-derivative|전미분]], 야코비 행렬은 [[jacobian-matrix|야코비 행렬]], 연속미분가능한 사상은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이다. 켤레 $\overline{z}$는 [[complex-conjugate]], 절댓값은 [[modulus-of-complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 것이다.

**복소수 사이의 각과 방향의 비.** $0$이 아닌 복소수 $v$, $w$에 대하여
$$
\begin{aligned}
\angle(v, w) &= \angle\bigl(\varpi^{-1}(v), \varpi^{-1}(w)\bigr), \\
\operatorname{dir}(v, w) &= \frac{\overline{v}\,w}{|v|\,|w|}
\end{aligned}
$$
로 정한다. 앞의 실수를 $v$와 $w$ **사이의 각**, 뒤의 복소수를 $v$에서 $w$로 가는 **방향의 비**라 한다.

아래에서 $G$는 $(\mathbb{C}, d)$의 열린집합, $p \in G$, $f : G \to \mathbb{C}$는 함수이고, $v$, $w$는 $0$이 아닌 복소수이다. $U = \varpi^{-1}(G) = \{x \in \mathbb{R}^2 : \varpi(x) \in G\}$로 두면 $U$는 $\mathbb{R}^2$의 열린집합이고, $F = \varpi^{-1} \circ f \circ \varpi : U \to \mathbb{R}^2$를 $f$를 $\mathbb{R}^2$로 옮긴 사상이라 하자.

1. (방향의 비) $|\operatorname{dir}(v, w)| = 1$, $\operatorname{Re} \operatorname{dir}(v, w) = \cos \angle(v, w)$이고 $\operatorname{dir}(\overline{v}, \overline{w}) = \overline{\operatorname{dir}(v, w)}$이다. $c$가 $0$이 아닌 복소수이면 $\operatorname{dir}(cv, cw) = \operatorname{dir}(v, w)$이다. $v'$, $w'$도 $0$이 아닌 복소수일 때, $\angle(v, w) = \angle(v', w')$인 것은 정확히 $\operatorname{dir}(v', w')$가 $\operatorname{dir}(v, w)$이거나 $\overline{\operatorname{dir}(v, w)}$일 때이다.
2. (**각의 보존**) $f$가 $p$에서 복소 미분가능하고 $f'(p) \ne 0$이라 하자. $I_1$, $I_2$가 구간이고 $\gamma_1 : I_1 \to G$, $\gamma_2 : I_2 \to G$가 함수이며, $t_1 \in I_1$, $t_2 \in I_2$에서 $\gamma_1(t_1) = \gamma_2(t_2) = p$이고 두 함수가 각각 그 점에서 미분가능하며 $v = \gamma_1'(t_1)$, $w = \gamma_2'(t_2)$가 $0$이 아니라 하자. 그러면 $v' = (f \circ \gamma_1)'(t_1)$과 $w' = (f \circ \gamma_2)'(t_2)$가 있고 $v' = f'(p) v$, $w' = f'(p) w$이며, 둘은 $0$이 아니고
   $$
   \begin{aligned}
   \operatorname{dir}(v', w') &= \operatorname{dir}(v, w), \\
   \angle(v', w') &= \angle(v, w)
   \end{aligned}
   $$
   이다. 또 $|v'| = |f'(p)|\,|v|$이다.
3. (**전미분의 복소수 꼴**) $F$가 $a = \varpi^{-1}(p)$에서 미분가능하다고 하고, $T = \varpi \circ DF(a) \circ \varpi^{-1} : \mathbb{C} \to \mathbb{C}$로 두자.
   - (i) 모든 복소수 $z$에서 $T(z) = \alpha z + \beta \overline{z}$인 복소수 $\alpha$, $\beta$가 하나씩 정해진다. 또 $\det [DF(a)] = |\alpha|^2 - |\beta|^2$이다.
   - (ii) $f$가 $p$에서 복소 미분가능한 것은 정확히 $\beta = 0$일 때이고, 그때 $f'(p) = \alpha$이다. $z$에서의 값이 $\overline{f(z)}$인 함수 $\overline{f} : G \to \mathbb{C}$가 $p$에서 복소 미분가능한 것은 정확히 $\alpha = 0$일 때이고, 그때 $(\overline{f})'(p) = \overline{\beta}$이다.

   거꾸로 $f$나 $\overline{f}$가 $p$에서 복소 미분가능하면 $F$는 $a$에서 미분가능하다.
4. (**각과 방향을 보존하는 함수**) (3)의 가정에 더해 $DF(a)$가 가역이라 하자. 그러면 $T$는 $0$이 아닌 복소수를 $0$이 아닌 복소수로 보내고, 다음 둘은 서로 같다.
   - (가) $0$이 아닌 모든 복소수 $v$, $w$에서 $\operatorname{dir}(T(v), T(w)) = \operatorname{dir}(v, w)$이다.
   - (나) $f$는 $p$에서 복소 미분가능하고 $f'(p) \ne 0$이다.
5. (**각만 보존하는 함수**) (4)의 가정에서 다음 둘은 서로 같다.
   - (가) $0$이 아닌 모든 복소수 $v$, $w$에서 $\angle(T(v), T(w)) = \angle(v, w)$이다.
   - (나) $f$와 $\overline{f}$ 가운데 하나가 $p$에서 복소 미분가능하고 그 미분계수가 $0$이 아니다.
6. (**야코비 행렬**) $f$가 정칙함수이면 $F : U \to \mathbb{R}^2$는 연속미분가능한 사상이고, 모든 $x \in U$에서 $z = \varpi(x)$, $A = [DF(x)]$, $\sigma = \operatorname{Re} f'(z)$, $\tau = \operatorname{Im} f'(z)$로 두면
   $$
   \begin{aligned}
   A &= \begin{pmatrix} \sigma & -\tau \\ \tau & \sigma \end{pmatrix}, \\
   A^T A &= |f'(z)|^2 I_2, \\
   \det A &= |f'(z)|^2
   \end{aligned}
   $$
   이다. $DF(x)$가 가역인 것은 정확히 $f'(z) \ne 0$일 때이다.
:::

:::english
Holomorphic functions, complex differentiability and $f'$ are those of the entry on the complex derivative, and differentiability and derivatives of functions from an interval to $\mathbb{C}$ are those of the entry on differentiation of complex-valued functions of a real variable. The map $\varpi$ carrying $\mathbb{R}^2$ to $\mathbb{C}$ is that of the entry on $\mathbb{R}^2$, $\mathbb{C}$ and rotation by a right angle, and the angle $\angle(x, y)$ between two vectors is that of the entry on angles and orthogonal parametrizations. Differentiability and total derivatives are those of the entry on the total derivative, Jacobian matrices those of the entry on Jacobian matrices, and continuously differentiable maps those of the entry of that name. The conjugate $\overline{z}$, the modulus, the operations of the field $\mathbb{C}$ and the convention of writing real numbers in place of complex numbers are those of their entries, and open sets are those of the entry on open sets in metric spaces.

**The angle and the direction ratio between complex numbers.** For nonzero complex numbers $v$, $w$ we put
$$
\begin{aligned}
\angle(v, w) &= \angle\bigl(\varpi^{-1}(v), \varpi^{-1}(w)\bigr), \\
\operatorname{dir}(v, w) &= \frac{\overline{v}\,w}{|v|\,|w|}.
\end{aligned}
$$
The former real number is called the **angle between** $v$ and $w$, and the latter complex number the **direction ratio** from $v$ to $w$.

Below, $G$ is an open set of $(\mathbb{C}, d)$, $p \in G$, $f : G \to \mathbb{C}$ is a function, and $v$, $w$ are nonzero complex numbers. Put $U = \varpi^{-1}(G) = \{x \in \mathbb{R}^2 : \varpi(x) \in G\}$; then $U$ is an open set of $\mathbb{R}^2$. Let $F = \varpi^{-1} \circ f \circ \varpi : U \to \mathbb{R}^2$ be $f$ carried over to $\mathbb{R}^2$.

1. (Direction ratios) $|\operatorname{dir}(v, w)| = 1$, $\operatorname{Re} \operatorname{dir}(v, w) = \cos \angle(v, w)$ and $\operatorname{dir}(\overline{v}, \overline{w}) = \overline{\operatorname{dir}(v, w)}$. If $c$ is a nonzero complex number, then $\operatorname{dir}(cv, cw) = \operatorname{dir}(v, w)$. When $v'$, $w'$ are also nonzero complex numbers, $\angle(v, w) = \angle(v', w')$ exactly when $\operatorname{dir}(v', w')$ is $\operatorname{dir}(v, w)$ or $\overline{\operatorname{dir}(v, w)}$.
2. (**Angles are preserved**) Suppose $f$ is complex differentiable at $p$ and $f'(p) \ne 0$. Let $I_1$, $I_2$ be intervals and $\gamma_1 : I_1 \to G$, $\gamma_2 : I_2 \to G$ functions such that, at $t_1 \in I_1$ and $t_2 \in I_2$, $\gamma_1(t_1) = \gamma_2(t_2) = p$, the two functions are differentiable at those points respectively, and $v = \gamma_1'(t_1)$ and $w = \gamma_2'(t_2)$ are not zero. Then $v' = (f \circ \gamma_1)'(t_1)$ and $w' = (f \circ \gamma_2)'(t_2)$ exist, $v' = f'(p) v$, $w' = f'(p) w$, both are nonzero, and
   $$
   \begin{aligned}
   \operatorname{dir}(v', w') &= \operatorname{dir}(v, w), \\
   \angle(v', w') &= \angle(v, w).
   \end{aligned}
   $$
   Moreover $|v'| = |f'(p)|\,|v|$.
3. (**The total derivative in complex form**) Suppose $F$ is differentiable at $a = \varpi^{-1}(p)$, and put $T = \varpi \circ DF(a) \circ \varpi^{-1} : \mathbb{C} \to \mathbb{C}$.
   - (i) There are uniquely determined complex numbers $\alpha$, $\beta$ with $T(z) = \alpha z + \beta \overline{z}$ for every complex number $z$. Moreover $\det [DF(a)] = |\alpha|^2 - |\beta|^2$.
   - (ii) $f$ is complex differentiable at $p$ exactly when $\beta = 0$, and then $f'(p) = \alpha$. The function $\overline{f} : G \to \mathbb{C}$ whose value at $z$ is $\overline{f(z)}$ is complex differentiable at $p$ exactly when $\alpha = 0$, and then $(\overline{f})'(p) = \overline{\beta}$.

   Conversely, if $f$ or $\overline{f}$ is complex differentiable at $p$, then $F$ is differentiable at $a$.
4. (**Functions preserving angles and direction**) In addition to the hypothesis of (3), suppose $DF(a)$ is invertible. Then $T$ sends nonzero complex numbers to nonzero complex numbers, and the following two are equivalent.
   - (가) $\operatorname{dir}(T(v), T(w)) = \operatorname{dir}(v, w)$ for all nonzero complex numbers $v$, $w$.
   - (나) $f$ is complex differentiable at $p$ and $f'(p) \ne 0$.
5. (**Functions preserving angles only**) Under the hypotheses of (4) the following two are equivalent.
   - (가) $\angle(T(v), T(w)) = \angle(v, w)$ for all nonzero complex numbers $v$, $w$.
   - (나) One of $f$ and $\overline{f}$ is complex differentiable at $p$ with nonzero derivative.
6. (**The Jacobian matrix**) If $f$ is a holomorphic function, then $F : U \to \mathbb{R}^2$ is a continuously differentiable map, and for every $x \in U$, putting $z = \varpi(x)$, $A = [DF(x)]$, $\sigma = \operatorname{Re} f'(z)$ and $\tau = \operatorname{Im} f'(z)$,
   $$
   \begin{aligned}
   A &= \begin{pmatrix} \sigma & -\tau \\ \tau & \sigma \end{pmatrix}, \\
   A^T A &= |f'(z)|^2 I_2, \\
   \det A &= |f'(z)|^2.
   \end{aligned}
   $$
   $DF(x)$ is invertible exactly when $f'(z) \ne 0$.
:::

## 직관

$p$ 가까이에서 $f(p + h)$는 $f(p) + f'(p) h$에 가깝습니다. $0$이 아닌 복소수를 곱하는 일은 평면을 돌리고 크기를 한 배율로 바꾸는 일이므로, $p$를 지나는 모든 곡선의 속도가 같은 각만큼 돌고 같은 비율로 늘어납니다. 두 속도 사이의 각이 그대로인 까닭입니다.

각 $\angle(v, w)$는 $0$과 $\pi$ 사이의 수라 $v$에서 $w$로 왼쪽으로 도는지 오른쪽으로 도는지 구별하지 못합니다. 방향의 비 $\operatorname{dir}(v, w)$는 그것까지 담습니다. $v$를 $\operatorname{dir}(v, w)$로 돌리면 $w$의 방향이 되기 때문입니다. 켤레를 취하면 각은 그대로이지만 도는 방향이 뒤집힙니다. (4)와 (5)의 차이가 여기에 있습니다.

(3)은 실함수의 미분과 복소 미분의 차이를 $\beta$라는 수 하나로 줄입니다. 전미분은 아무 실선형사상이나 될 수 있어서 $\alpha z + \beta \overline{z}$ 꼴이고, 복소 미분가능은 켤레가 든 항이 없다는 뜻입니다.

(6)의 $|f'(z)|^2$은 넓이의 배율로 읽을 수 있습니다. 길이가 모든 방향으로 $|f'(z)|$배가 되므로 작은 넓이는 그 제곱배가 됩니다.

## 증명

:::idea
전미분을 복소수로 옮긴 $T$를 $\alpha z + \beta \overline{z}$로 쓰고 $\alpha$, $\beta$를 가려낸다. (4)는 $v = 1$과 $w = 1, i, 1 - i$의 방향의 비를 견주어 $\beta = 0$을 얻고, (5)는 직교하는 두 쌍 $1, i$와 $1 + i, 1 - i$의 상이 직교한다는 것에서 $\alpha \overline{\beta} = 0$을 얻는다.
:::

:::hint
(5)에서 $T(1) = \alpha + \beta$이고 $T(i) = i(\alpha - \beta)$이다. $\overline{T(1)}\,T(i)$의 실수부를 셈한다.
:::

:::proof
[[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (3)의 (i)에 의해 $\varpi$는 거리를 보존하는 전단사이고 위상동형사상이다. 따라서 [[homeomorphism|위상동형사상]]의 (2)에 의해 $U$는 열린집합이다.

**(1)** [[modulus-of-complex-number|복소수의 절댓값]]의 (2), (3), (4)에 의해 $|\overline{v} w| = |v|\,|w|$이므로 $|\operatorname{dir}(v, w)| = 1$이다. $x = \varpi^{-1}(v)$, $y = \varpi^{-1}(w)$로 두면 ℝ² 와 ℂ, 직각 회전의 (3)의 (i)과 (4)에 의해 $\lVert x \rVert = |v|$, $\lVert y \rVert = |w|$, $\langle x, y \rangle = \operatorname{Re}(\overline{v} w)$이므로 [[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 (1)의 (i)에 의해 $\operatorname{Re} \operatorname{dir}(v, w) = \cos \angle(v, w)$이다. 켤레의 식은 [[complex-conjugate|켤레복소수]]의 (1)과 (2)에서 나온다. $c \ne 0$이면 $\overline{cv}\,cw = |c|^2\, \overline{v} w$이고 $|cv|\,|cw| = |c|^2 |v|\,|w|$이므로 $\operatorname{dir}(cv, cw) = \operatorname{dir}(v, w)$이다.

$[0, \pi]$ 위에서 $\cos$는 단사이므로([[inverse-cosine|아크코사인]]의 (1)의 (iv)) 두 각이 같은 것은 정확히 $u = \operatorname{dir}(v, w)$와 $u' = \operatorname{dir}(v', w')$의 실수부가 같을 때이다. $|u| = |u'| = 1$이므로 실수부가 같으면 $(\operatorname{Im} u)^2 = (\operatorname{Im} u')^2$이고, 따라서 $u' = u$이거나 $u' = \overline{u}$이다. 거꾸로 이 두 경우에 실수부는 같다.

**(2)** 복소 미분가능한 함수에 [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (1)을 쓰면 $f \circ \gamma_1$은 $t_1$에서, $f \circ \gamma_2$는 $t_2$에서 미분가능하고 $v' = f'(p) v$, $w' = f'(p) w$이다. $f'(p) \ne 0$이므로 둘은 $0$이 아니고, (1)을 $c = f'(p)$로 쓰면 방향의 비가 같다. 실수부가 같으므로 각도 같다. 끝 식은 절댓값의 (3)이다.

**(3)** (i) $DF(a)$는 선형사상이고 $\varpi$와 $\varpi^{-1}$는 합과 실수배를 보존하므로(ℝ² 와 ℂ, 직각 회전의 (2)) $T$도 합과 실수배를 보존한다. 따라서 실수 $x$, $y$에서 $T(x + yi) = x\,T(1) + y\,T(i)$이다.
$$
\begin{aligned}
\alpha &= \tfrac{1}{2}\bigl(T(1) - i\,T(i)\bigr), \\
\beta &= \tfrac{1}{2}\bigl(T(1) + i\,T(i)\bigr)
\end{aligned}
$$
로 두면 $\alpha + \beta = T(1)$이고 $i(\alpha - \beta) = i \cdot (-i\,T(i)) = T(i)$이다. $z = x + yi$이면
$$
\begin{aligned}
\alpha z + \beta \overline{z} &= x(\alpha + \beta) + y\,i(\alpha - \beta) \\
&= T(z)
\end{aligned}
$$
이다. $\alpha$, $\beta$가 진술의 등식을 만족하면 $z = 1$, $i$에서 $\alpha + \beta = T(1)$, $i(\alpha - \beta) = T(i)$이므로 둘은 위의 값으로 정해진다.

$[DF(a)]$의 두 열은 $DF(a)e_1 = \varpi^{-1}(T(1))$과 $DF(a)e_2 = \varpi^{-1}(T(i))$이므로([[matrix-of-a-linear-map|선형사상의 행렬]]), ℝ² 와 ℂ, 직각 회전의 (5)의 (v)에 의해
$$
\begin{aligned}
\det [DF(a)] &= \operatorname{Im}\bigl(\overline{T(1)}\,T(i)\bigr) \\
&= \operatorname{Im}\bigl(i(\overline{\alpha} + \overline{\beta})(\alpha - \beta)\bigr) \\
&= \operatorname{Re}\bigl((\overline{\alpha} + \overline{\beta})(\alpha - \beta)\bigr)
\end{aligned}
$$
이다. 곱을 풀면
$$
\begin{aligned}
&(\overline{\alpha} + \overline{\beta})(\alpha - \beta) \\
&\quad = |\alpha|^2 - |\beta|^2 + (\alpha\overline{\beta} - \overline{\alpha\overline{\beta}})
\end{aligned}
$$
이고(이 등식을 (※)라 하자) 끝 괄호 안의 수는 실수부가 $0$이므로 $\det [DF(a)] = |\alpha|^2 - |\beta|^2$이다.

(ii)와 끝 문장. 먼저 $c$가 복소수일 때 다음 두 말이 같음을 본다. (A) $f$가 $p$에서 복소 미분가능하고 $f'(p) = c$이다. (B) $F$가 $a$에서 미분가능하고 모든 $h \in \mathbb{R}^2$에서 $\varpi(DF(a)h) = c\,\varpi(h)$이다. $h$에서의 값이 $\varpi^{-1}(c\,\varpi(h))$인 함수 $S : \mathbb{R}^2 \to \mathbb{R}^2$는 합과 실수배를 보존하므로 선형사상이다. 복소 미분의 (1)과 [[limit-of-complex-function|복소함수의 극한]]의 정의에 의해 (A)는 "모든 $\varepsilon > 0$에 $\delta > 0$이 있어, $0 < |k| < \delta$이고 $p + k \in G$인 모든 복소수 $k$에서 $|f(p + k) - f(p) - ck| < \varepsilon |k|$"라는 말이다. $k = \varpi(h)$로 두면 $\varpi$가 노름을 절댓값으로 보내고 $F(a + h) - F(a) - Sh = \varpi^{-1}(f(p + k) - f(p) - ck)$이므로, 이 말은 "$S$가 $a$에서 $F$의 미분 조건을 만족한다"의 [[total-derivative|전미분]]의 (2)의 (라) 꼴이다. 전미분의 (1)에 의해 그것은 $F$가 $a$에서 미분가능하고 $DF(a) = S$라는 말, 곧 (B)이다.

$F$가 $a$에서 미분가능하면 (B)는 모든 $z$에서 $T(z) = cz$라는 말이고, (i)의 유일성에 의해 그것은 $\beta = 0$이고 $\alpha = c$라는 말이다. 이것이 $f$에 대한 문장이다. $\overline{f}$에 대해서는 $\overline{F} = \varpi^{-1} \circ \overline{f} \circ \varpi$로 두자. 켤레를 취하는 일은 합과 실수배와 절댓값을 보존하므로, 선형사상 $S$가 $a$에서 $F$의 미분 조건을 만족하는 것은 정확히 $h$에서의 값이 $\varpi^{-1}(\overline{\varpi(Sh)})$인 선형사상이 $a$에서 $\overline{F}$의 미분 조건을 만족할 때이다. 따라서 $\overline{F}$는 $F$와 함께 $a$에서 미분가능하고, 그 전미분을 $\mathbb{C}$로 옮긴 것은 $\overline{T(z)} = \overline{\beta} z + \overline{\alpha}\,\overline{z}$이다. 앞의 결과를 $\overline{f}$에 쓰면 $\overline{f}$가 $p$에서 복소 미분가능한 것은 정확히 $\overline{\alpha} = 0$, 곧 $\alpha = 0$일 때이고 그 미분계수는 $\overline{\beta}$이다. 끝 문장은 (A)이면 (B)라는 것과, $\overline{F}$가 미분가능하면 그 켤레인 $F$도 미분가능하다는 것이다.

**(4)** $DF(a)$가 가역이므로 $z \ne 0$이면 $T(z) \ne 0$이다([[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)). (나)가 성립하면 (3)에 의해 $T(z) = f'(p) z$이고 (1)에 의해 (가)가 성립한다.

(가)가 성립한다고 하자. $T(1) \ne 0$이므로 $\kappa = T(1)/|T(1)|$로 두면 $\overline{\kappa}\kappa = 1$이다. $w \ne 0$에서 $\operatorname{dir}(1, w) = w/|w|$이고 $\operatorname{dir}(T(1), T(w)) = \overline{\kappa}\,T(w)/|T(w)|$이므로 (가)에 의해 $\overline{\kappa}\,T(w)\,|w| = |T(w)|\,w$이다. 양변에 $\overline{w}/|w|$를 곱하면
$$
\overline{\kappa}\,T(w)\,\overline{w} = |T(w)|\,|w|
$$
이고 오른쪽은 실수이다. $A = \overline{\kappa}\alpha$, $B = \overline{\kappa}\beta$로 두면 왼쪽은 $A|w|^2 + B\,\overline{w}^2$이다. $w = 1$, $i$, $1 - i$에서 $|w|^2$은 $1$, $1$, $2$이고 $\overline{w}^2$은 $1$, $-1$, $2i$이므로
$$
A + B, \qquad A - B, \qquad 2A + 2iB
$$
가 모두 실수인 복소수이다. 앞의 둘에서 $A$와 $B$가 실수인 복소수이고, 그러면 셋째에서 $iB$도 실수인 복소수이다. $\operatorname{Im}(iB) = \operatorname{Re} B$이므로 $B = 0$이고, $\kappa \ne 0$이므로 $\beta = 0$이다. (3)의 (ii)에 의해 $f$는 $p$에서 복소 미분가능하고 $f'(p) = \alpha = T(1) \ne 0$이다.

**(5)** (나)가 성립한다고 하자. $f$가 복소 미분가능하면 (4)에 의해 방향의 비가 같고 그 실수부에서 각이 같다. $\overline{f}$가 복소 미분가능하고 $\overline{\beta} = (\overline{f})'(p) \ne 0$이면 (3)에 의해 $T(z) = \beta \overline{z}$이고, (1)에 의해
$$
\begin{aligned}
\operatorname{dir}(\beta \overline{v}, \beta \overline{w}) &= \operatorname{dir}(\overline{v}, \overline{w}) \\
&= \overline{\operatorname{dir}(v, w)}
\end{aligned}
$$
이므로 각이 같다.

(가)가 성립한다고 하자. $\operatorname{dir}(1, i) = i$와 $\operatorname{dir}(1 + i, 1 - i) = -i$의 실수부는 $0$이므로 $\angle(1, i) = \angle(1 + i, 1 - i) = \pi/2$이다. (가)에 의해 $T(1)$, $T(i)$ 사이와 $T(1 + i)$, $T(1 - i)$ 사이의 각도 $\pi/2$이고, (1)에 의해
$$
\begin{aligned}
\operatorname{Re}\bigl(\overline{T(1)}\,T(i)\bigr) &= 0, \\
\operatorname{Re}\bigl(\overline{T(1 + i)}\,T(1 - i)\bigr) &= 0
\end{aligned}
$$
이다. 첫째 식의 왼쪽은 $\operatorname{Re}\bigl(i(\overline{\alpha} + \overline{\beta})(\alpha - \beta)\bigr)$이고, 이것은 $-\operatorname{Im}\bigl((\overline{\alpha} + \overline{\beta})(\alpha - \beta)\bigr)$이므로 (※)에 의해 $-2\operatorname{Im}(\alpha\overline{\beta})$이다. 둘째 식에서는 $T(1 \pm i) = T(1) \pm T(i)$이므로
$$
\begin{aligned}
&\overline{T(1 + i)}\,T(1 - i) \\
&\quad = |T(1)|^2 - |T(i)|^2 \\
&\qquad + \bigl(\overline{T(i)}\,T(1) - \overline{T(1)}\,T(i)\bigr)
\end{aligned}
$$
이고 끝 괄호는 어떤 수의 켤레에서 그 수를 뺀 것이라 실수부가 $0$이다. 그래서 둘째 식의 왼쪽은 $|\alpha + \beta|^2 - |\alpha - \beta|^2 = 4\operatorname{Re}(\alpha\overline{\beta})$이다. 두 식에서 $\alpha\overline{\beta} = 0$이고, 따라서 $\alpha = 0$이거나 $\beta = 0$이다. $T(1) = \alpha + \beta \ne 0$이므로 둘 가운데 하나만 $0$이다. (3)의 (ii)에 의해 (나)가 성립한다.

**(6)** $x \in U$, $z = \varpi(x)$라 하자. (3)에 의해 $F$는 $x$에서 미분가능하고 $\varpi(DF(x)h) = f'(z)\varpi(h)$이다. $A$의 두 열은 $\varpi^{-1}(f'(z))$와 $\varpi^{-1}(i f'(z))$이고, $\operatorname{Re}(i f'(z)) = -\operatorname{Im} f'(z)$, $\operatorname{Im}(i f'(z)) = \operatorname{Re} f'(z)$이므로 $A$는 진술의 행렬이다. $A$의 $(k, j)$ 성분은 $\partial_j F_k(x)$이다([[jacobian-matrix|야코비 행렬]]의 (2)). $f'$은 [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)에 의해 연속이므로 네 함수 $\partial_j F_k = \pm\operatorname{Re} f' \circ \varpi$, $\pm\operatorname{Im} f' \circ \varpi$는 연속이고([[continuity-of-complex-operations|복소수 연산의 연속]]의 (1), [[composition-of-continuous-maps|연속함수의 합성]]의 (1)), [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 $F$는 연속미분가능하다.

[[matrix-product|행렬의 곱]]의 (2)에 의해 $A^T A$의 대각성분은 둘 다 $\sigma^2 + \tau^2$이고 나머지 두 성분은 $-\sigma\tau + \tau\sigma = 0$이며, [[determinant|행렬식]]의 (4)에 의해 $\det A = \sigma \cdot \sigma - \tau \cdot (-\tau) = \sigma^2 + \tau^2$이다. $\sigma^2 + \tau^2 = |f'(z)|^2$이다. $DF(x)$가 가역인 것은 $A$가 가역인 것과 같고([[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)), [[determinant-and-invertibility|행렬식과 가역성]]의 (1)에 의해 그것은 $|f'(z)|^2 \ne 0$, 곧 $f'(z) \ne 0$과 같다.
:::

## 예시와 반례

:::example[제곱이 옮기는 좌표 직선]
$f(z) = z^2$이고 $p = 1 + i$라 합시다. $f'(p) = 2 + 2i \ne 0$입니다. 가로 직선 $\gamma_1(t) = t + i$와 세로 직선 $\gamma_2(t) = 1 + ti$는 $t = 1$에서 $p$를 지나고, 그때의 속도는 $1$과 $i$이므로 방향의 비는 $i$, 각은 $\pi/2$입니다. 상은
$$
\begin{aligned}
f(\gamma_1(t)) &= t^2 - 1 + 2ti, \\
f(\gamma_2(t)) &= 1 - t^2 + 2ti
\end{aligned}
$$
이고 $t = 1$에서의 속도는 $2 + 2i$와 $-2 + 2i$입니다. $\overline{(2 + 2i)}(-2 + 2i) = 8i$이고 두 절댓값의 곱이 $8$이므로 방향의 비는 다시 $i$입니다. 직교하는 두 직선이 직교하는 두 포물선으로 갔습니다.
:::

:::example[넓이의 배율]
위의 $f(z) = z^2$에서 $z = x_1 + x_2 i$로 쓰면 $F(x_1, x_2) = (x_1^2 - x_2^2, 2x_1x_2)$이고
$$
[DF(x)] = \begin{pmatrix} 2x_1 & -2x_2 \\ 2x_2 & 2x_1 \end{pmatrix}
$$
입니다. 행렬식은 $4(x_1^2 + x_2^2) = |2z|^2 = |f'(z)|^2$으로 (6)과 맞습니다. $x = (0, 0)$에서는 $DF(x)$가 가역이 아니고 $f'(0) = 0$입니다.
:::

:::counterexample[미분계수가 0 인 점]
$f(z) = z^2$과 $p = 0$을 봅시다. $\gamma_1(t) = t$와 $\gamma_2(t) = \exp(i\pi/4)\,t$의 속도 사이의 각은 $\pi/4$입니다. 상 $f(\gamma_1(t)) = t^2$과 $f(\gamma_2(t)) = i t^2$은 $t = 0$에서 속도가 $0$이어서 각을 말할 수 없습니다. $0 < t$인 쪽에서 상이 놓인 두 반직선은 방향이 $1$과 $i$이고, 그 사이의 각은 $\pi/2$로 두 배입니다. (2)에서 $f'(p) \ne 0$을 뺄 수 없습니다.
:::

:::counterexample[켤레를 취하는 함수는 각만 보존한다]
$f(z) = \overline{z}$이면 모든 점에서 $T(z) = \overline{z}$, 곧 $\alpha = 0$, $\beta = 1$입니다. 각은 보존하지만 $\operatorname{dir}(T(1), T(i)) = \operatorname{dir}(1, -i) = -i \ne i$이므로 방향의 비는 보존하지 않습니다. 이때 $\overline{f}$는 항등함수이고 (5)의 (나)가 성립합니다. $\det [DF(a)] = -1$입니다.
:::

:::counterexample[직교하는 한 쌍만 보아서는 모자란다]
$x$에서의 값이 $(2x_1, x_2)$인 $F$를 $\mathbb{C}$로 옮기면 $T(1) = 2$, $T(i) = i$이므로 직교하는 쌍 $1$, $i$는 직교하는 쌍으로 갑니다. 그러나 $T(1 + i) = 2 + i$와 $T(1 - i) = 2 - i$는 $\overline{(2 + i)}(2 - i) = 3 - 4i$이므로 직교하지 않습니다. $\alpha = 3/2$, $\beta = 1/2$이고, $f$도 $\overline{f}$도 어느 점에서도 복소 미분가능하지 않습니다.
:::

## 확인 질문

:::check[영역 위에서 각만 보존한다고 하면 f 와 켤레 가운데 하나가 정칙함수인가?]
$G$가 영역이고 $F$가 연속미분가능하며 모든 점에서 전미분이 가역이고 각을 보존하면 그렇습니다. (5)에 의해 점마다 $\alpha = 0$이거나 $\beta = 0$이고, 둘 다 $0$일 수는 없습니다. 점에서의 $\alpha$, $\beta$는 편도함수의 식이므로 연속이고, $\alpha \ne 0$인 점의 집합과 $\beta \ne 0$인 점의 집합은 서로소인 두 열린집합이며 합집합이 $G$입니다. $G$가 연결이므로 하나는 공집합입니다. $G$가 연결이 아니면 한 조각에서는 $z$, 다른 조각에서는 $\overline{z}$인 함수가 있어 둘 다 정칙함수가 아닐 수 있습니다.
:::

:::check[(4)의 조건 (가)를 w = 1 과 w = i 에서만 확인해도 되는가?]
$v = 1$일 때를 말한다면 안 됩니다. 반례 '직교하는 한 쌍만 보아서는 모자란다'의 $T$에서 $\operatorname{dir}(T(1), T(i)) = \operatorname{dir}(2, i) = i = \operatorname{dir}(1, i)$이고 $\operatorname{dir}(T(1), T(1)) = 1$이지만 $T$는 복소수를 곱하는 사상이 아닙니다. 증명에서 $w = 1 - i$까지 넣은 까닭입니다.
:::
