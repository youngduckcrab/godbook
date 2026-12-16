---
title: 곡률의 공식
title_en: Formulas for the Curvature
aliases: [곡률 공식, 평면 곡선의 곡률 공식, curvature formula, curvature in terms of the first and second derivatives]
kind: theorem
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "γ 가 ℝⁿ 의 2번 연속미분가능한 정칙 곡선이면 κ_γ² ‖γ′‖⁶ = ‖γ′‖²‖γ″‖² − ⟨γ′, γ″⟩² 이다. 곡률은 가속도에서 접선 방향 성분을 뺀 것의 노름을 속력의 제곱으로 나눈 값이고, γ″ 은 접선 방향 ‖γ′‖′𝐭_γ 와 그에 수직인 ‖γ′‖𝐭_γ′ 의 합이다. 곡률이 0 인 것은 정확히 γ′, γ″ 이 일차종속일 때이다. n = 2 이면 κ_γ 는 열이 γ′, γ″ 인 행렬의 행렬식의 절댓값을 ‖γ′‖³ 으로 나눈 값이다."
requires: [interval, real-number-arithmetic, absolute-value, power-of-a-real-number, real-power, square-root-exists, cosine-and-sine, derivatives-of-cosine-and-sine, real-function-space, matrix, determinant, linear-independence, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, curves-and-mean-value-inequality, k-times-continuously-differentiable-curve, regular-curve, examples-of-regular-curves, curvature-of-a-curve]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "3 Curvature, C Tangent indicatrix, Exercise 3.5, p.30, curve-curvature-new.tex:86–102; Semisolutions 3.5, p.188, sol-new.tex:410–416; 3 Curvature, E Total curvature, Exercise 3.9, p.31, curve-curvature-new.tex:159–163; Semisolutions 3.9, p.188, sol-new.tex:437–438; 1 Definitions, D Smooth curves, Exercise 1.6, p.13, curves.tex:196–218; 5 Torsion, B Torsion, Exercise 5.1, p.48, torsion-new.tex:76–81; Semisolutions 5.1, p.190, sol-new.tex:683–713"
    checked: original
    note: "출처 Exercise 3.5 는 tangent indicatrix 의 식과 κ = |tan′|/|γ′| 로 smooth 공간 곡선의 곡률이 (a) κ = |w|/|γ′|² (w 는 γ″(t) 를 γ′(t) 에 수직인 평면에 사영한 것), (b) κ = |γ″ × γ′|/|γ′|³ 임을 보이라고 한다. 이 항목의 (2)의 첫 식이 (a)와 같은 식이다(γ″ − ⟨𝐭_γ, γ″⟩𝐭_γ 가 그 사영이다). (b)의 외적은 ℝ³ 에서만 뜻이 있고, 이 항목의 (1)은 외적 없이 아무 n 에서 쓴 식이다. 출처의 풀이 힌트(Semisolutions 3.5)는 γ″ − (γ″)^⊥ = tan·⟨γ″, tan⟩ 와 |γ′| = √⟨γ′, γ′⟩ 을 증명해 쓰라고 한다. 이 항목의 증명이 같은 분해를 쓴다. 반례 '첫 두 성분의 행렬식으로는 나선의 곡률이 나오지 않는다'의 곡선 (cos t, sin t, t) 는 출처 Exercise 3.9(p.31)의 helix γ_{a,b} 에서 a = b = 1 인 곡선이고, 출처의 그 연습문제의 해답 쪽(p.188)은 γ″ ⊥ γ′ 를 보이고 Exercise 3.5(a)를 쓰라고만 적는다. 곡률 1/2 은 Exercise 5.1(p.48)의 해답 쪽(p.190)이 같은 helix 에 적는 κ ≡ a/(a² + b²) 에 a = b = 1 을 넣은 값이다. 예시 '사이클로이드의 곡률'의 곡선은 출처 Exercise 1.6(p.13)의 γ_ℓ(t) = (t + ℓ·sin t, ℓ·cos t) 에서 ℓ = −1 인 곡선 (t − sin t, −cos t) 을 (0, 1) 만큼 평행이동한 것이다(출처는 smooth, regular, simple 인지를 묻는다)."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 경계 경우(k = 2, b = 0)에서 거짓이던 설명 문장 8건과 근거 없던 미분가능성 문장 5곳을 고치고 requires 둘을 보완"
updated: 2026-12-16
---

:::statement
구간은 [[interval]]의 것이고, $n$은 자연수이며, $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 곡선과 그 도함수, 성분 함수 $\gamma_k$는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이고, $k$번 연속미분가능한 곡선과 $\gamma''$은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 것이며, 정칙 곡선, 속력 $\lVert \gamma' \rVert$와 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]]의 것이고, 곡률 $\kappa_\gamma$는 [[curvature-of-a-curve|곡선의 곡률]]의 것이다. 일차종속은 [[linear-independence|일차독립]]의 것이고, $\det$는 [[determinant|행렬식]]이다. 아래에서 $I$는 구간이고 $\gamma : I \to \mathbb{R}^n$은 $2$번 연속미분가능한 정칙 곡선이며, $t \in I$이다.

1. (외적 없는 꼴) 다음이 성립한다.
   $$
   \begin{aligned}
   &\kappa_\gamma(t)^2\,\lVert \gamma'(t) \rVert^6 \\
   &= \lVert \gamma'(t) \rVert^2 \lVert \gamma''(t) \rVert^2 \\
   &\quad - \langle \gamma'(t), \gamma''(t) \rangle^2
   \end{aligned}
   $$
   오른쪽은 $0$ 이상이고, $\kappa_\gamma(t)$는 오른쪽의 [[square-root-exists|제곱근]]을 $\lVert \gamma'(t) \rVert^3$으로 나눈 값이다.
2. (가속도의 분해) 실함수 $\lVert \gamma' \rVert$는 미분가능하고
   $$
   \begin{aligned}
   \gamma''(t) &= \lVert \gamma' \rVert'(t)\,\mathbf{t}_\gamma(t) \\
   &\quad + \lVert \gamma'(t) \rVert\,\mathbf{t}_\gamma'(t)
   \end{aligned}
   $$
   이며, 오른쪽의 두 항은 서로 수직이다. 또
   $$
   \begin{aligned}
   &\kappa_\gamma(t) = \lVert \gamma'(t) \rVert^{-2} \\
   &\quad \cdot \bigl\lVert \gamma''(t) \\
   &\qquad - \langle \mathbf{t}_\gamma(t), \gamma''(t) \rangle\,\mathbf{t}_\gamma(t) \bigr\rVert
   \end{aligned}
   $$
   이고, $\lVert \gamma''(t) \rVert^2 = \bigl(\lVert \gamma' \rVert'(t)\bigr)^2 + \lVert \gamma'(t) \rVert^4 \kappa_\gamma(t)^2$이다.
3. (곡률이 $0$인 점) $\kappa_\gamma(t) = 0$인 것은 정확히 길이 $2$인 열 $\gamma'(t), \gamma''(t)$가 일차종속일 때이다.
4. (평면 곡선) $n = 2$라 하자. $M_\gamma(t)$를 첫째 열이 $\gamma'(t)$, 둘째 열이 $\gamma''(t)$인 $2 \times 2$ [[matrix|행렬]]이라 하면
   $$
   \begin{aligned}
   \det M_\gamma(t) &= \gamma_1'(t)\,\gamma_2''(t) \\
   &\quad - \gamma_2'(t)\,\gamma_1''(t)
   \end{aligned}
   $$
   이고
   $$
   \kappa_\gamma(t) = \frac{\bigl|\det M_\gamma(t)\bigr|}{\lVert \gamma'(t) \rVert^3}
   $$
   이다. 기호 $M_\gamma(t)$는 이 번호에서 정한 행렬이다.
:::

:::english
Let $\gamma : I \to \mathbb{R}^n$ be a twice continuously differentiable regular curve and $t \in I$.

1. (Without cross products) $\kappa_\gamma^2 \lVert \gamma' \rVert^6 = \lVert \gamma' \rVert^2 \lVert \gamma'' \rVert^2 - \langle \gamma', \gamma'' \rangle^2$, the right side is nonnegative, and $\kappa_\gamma$ is its square root divided by $\lVert \gamma' \rVert^3$.
2. (Decomposition of the acceleration) $\gamma'' = \lVert \gamma' \rVert' \mathbf{t}_\gamma + \lVert \gamma' \rVert \mathbf{t}_\gamma'$ with perpendicular summands; $\kappa_\gamma = \lVert \gamma'' - \langle \mathbf{t}_\gamma, \gamma'' \rangle \mathbf{t}_\gamma \rVert / \lVert \gamma' \rVert^2$, and $\lVert \gamma'' \rVert^2 = (\lVert \gamma' \rVert')^2 + \lVert \gamma' \rVert^4 \kappa_\gamma^2$.
3. (Zero curvature) $\kappa_\gamma(t) = 0$ if and only if $\gamma'(t), \gamma''(t)$ are linearly dependent.
4. (Plane curves) If $n = 2$ and $M_\gamma(t)$ is the $2 \times 2$ matrix with columns $\gamma'(t), \gamma''(t)$, then $\det M_\gamma(t) = \gamma_1'\gamma_2'' - \gamma_2'\gamma_1''$ and $\kappa_\gamma = |\det M_\gamma| / \lVert \gamma' \rVert^3$.
:::

## 직관

곡률의 정의에는 단위 접벡터의 도함수가 들어 있어서, 계산하려면 속력으로 나눈 곡선을 한 번 더 미분해야 합니다. 이 정리는 그 미분을 미리 해 두어 $\gamma'$과 $\gamma''$만으로 곡률을 계산하게 합니다.

가속도 $\gamma''$은 진행 방향의 성분과 그에 수직인 성분으로 나뉩니다((2)). 진행 방향의 성분은 속력이 바뀌는 정도 $\lVert \gamma' \rVert'$이고 휘는 것과 상관이 없습니다. 휘는 것은 수직 성분이 말하고, 그 크기가 속력의 제곱 곱하기 곡률입니다. 같은 길을 두 배 빠르게 달리면 같은 곡률에서 옆으로 받는 가속도는 네 배가 된다는, 원운동의 구심 가속도 $v^2/r$와 같은 꼴입니다. (1)은 수직 성분의 크기를 피타고라스 정리로 적은 것이고, 오른쪽이 $0$ 이상이라는 것이 코시–슈바르츠 부등식입니다. (1)의 오른쪽의 제곱근은 밑변 $\lVert \gamma' \rVert$에 $\gamma''$의 수직 성분의 크기를 곱한 것, 곧 $\gamma'$과 $\gamma''$이 만드는 평행사변형의 넓이이고, 평면에서는 그것이 행렬식의 절댓값입니다((4)).

## 증명

:::idea
[[regular-curve|정칙 곡선과 단위 접벡터]]의 (2)의 (ii)의 식 $\lVert \gamma' \rVert\,\mathbf{t}_\gamma' = \gamma'' - \langle \mathbf{t}_\gamma, \gamma'' \rangle \mathbf{t}_\gamma$에서 시작한다. 오른쪽의 노름의 제곱을 내적으로 전개하면 (1)과 (2)가 나오고, (3)은 코시–슈바르츠 부등식의 등호 조건이며, (4)는 $n = 2$에서 (1)의 오른쪽을 성분으로 정리한 것이다.
:::

:::hint
$\mathbf{t} = \mathbf{t}_\gamma(t)$, $a = \gamma''(t)$, $c = \langle \mathbf{t}, a \rangle$로 두면 $\lVert a - c\mathbf{t} \rVert^2 = \lVert a \rVert^2 - c^2$이다.
:::

:::proof
"정칙 (n)"은 [[regular-curve|정칙 곡선과 단위 접벡터]]의 번호이고, "곡률 (n)"은 [[curvature-of-a-curve|곡선의 곡률]]의 번호이다. 이 증명에서 $t$를 고정하고 $v = \lVert \gamma'(t) \rVert$, $\mathbf{t} = \mathbf{t}_\gamma(t)$, $a = \gamma''(t)$, $c = \langle \mathbf{t}, a \rangle$로 쓴다(이 증명 안에서만 쓰는 글자이다). 정칙 (1)의 (i)에 의해 $0 < v$, $\lVert \mathbf{t} \rVert = 1$, $\gamma'(t) = v\mathbf{t}$이다.

**(2).** 정칙 (2)의 (i)에 의해 $\lVert \gamma' \rVert$는 $1$번 연속미분가능하므로 미분가능하고, 정칙 (2)의 (ii)에 의해 $\lVert \gamma' \rVert'(t) = c$이며 $\mathbf{t}_\gamma'(t) = v^{-1}(a - c\mathbf{t})$이다. 양변에 $v$를 곱하면 $v\,\mathbf{t}_\gamma'(t) = a - c\mathbf{t}$이므로 $a = c\mathbf{t} + v\,\mathbf{t}_\gamma'(t)$이고, 이것이 첫 식이다. 정칙 (2)의 (ii)에 의해 $\langle \mathbf{t}, \mathbf{t}_\gamma'(t) \rangle = 0$이므로 두 항은 수직이다. [[norm-in-inner-product-space|노름]]의 (3)과 곡률의 정의에 의해
$$
\lVert a - c\mathbf{t} \rVert = v\,\lVert \mathbf{t}_\gamma'(t) \rVert = v^2 \kappa_\gamma(t)
$$
이고, $0 < v^2$으로 나누면 둘째 식이다($\lVert \gamma'(t) \rVert^{-2} = v^{-2}$). 노름의 (5)와 수직 조건에 의해 $\lVert a \rVert^2 = \lVert c\mathbf{t} \rVert^2 + \lVert v\,\mathbf{t}_\gamma'(t) \rVert^2 = c^2 + v^4\kappa_\gamma(t)^2$이고(노름의 (3)과 $\lVert \mathbf{t} \rVert = 1$), 이것이 마지막 식이다.

**(1).** (2)의 마지막 식에서 $v^4\kappa_\gamma(t)^2 = \lVert a \rVert^2 - c^2$이다. $c = \langle \mathbf{t}, a \rangle = v^{-1}\langle \gamma'(t), a \rangle$이므로 양변에 $v^2$을 곱하면
$$
v^6\kappa_\gamma(t)^2 = v^2\lVert a \rVert^2 - \langle \gamma'(t), a \rangle^2
$$
이고, 이것이 첫 식이다. 왼쪽은 실수의 제곱의 곱이므로 $0$ 이상이다. 이것은 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (1)이 $\gamma'(t)$, $a$에 대해 말하는 것이기도 하다. 곡률 (1)의 (i)에 의해 $0 \le \kappa_\gamma(t)$이고 $0 < v^3$이므로 $0 \le v^3\kappa_\gamma(t)$이며, 그 제곱이 오른쪽이다. [[square-root-exists|제곱근의 존재]]의 유일성에 의해 $v^3\kappa_\gamma(t)$는 오른쪽의 제곱근이고, $v^3$으로 나누면 둘째 문장이다.

**(3).** $v^6 \ne 0$이므로 (1)에 의해 $\kappa_\gamma(t) = 0$인 것은 정확히 $\langle \gamma'(t), a \rangle^2 = \langle \gamma'(t), \gamma'(t) \rangle\langle a, a \rangle$일 때이다([[norm-in-inner-product-space|노름]]의 (2)). [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (3)에 의해 이것은 정확히 길이 $2$인 열 $\gamma'(t), a$가 일차종속일 때이다.

**(4).** [[determinant|행렬식]]의 (4)에 의해 $2 \times 2$ 행렬의 행렬식은 $a_{1,1}a_{2,2} - a_{2,1}a_{1,2}$이고, $M_\gamma(t)$에서는 $a_{1,1} = \gamma_1'(t)$, $a_{2,1} = \gamma_2'(t)$, $a_{1,2} = \gamma_1''(t)$, $a_{2,2} = \gamma_2''(t)$이므로 첫 식이다. 성분을 $p = \gamma_1'(t)$, $q = \gamma_2'(t)$, $r = \gamma_1''(t)$, $s = \gamma_2''(t)$로 쓰면 [[norm-in-inner-product-space|노름]]의 (8)과 표준내적에 의해
$$
\begin{aligned}
&\lVert \gamma'(t) \rVert^2 \lVert \gamma''(t) \rVert^2 - \langle \gamma'(t), \gamma''(t) \rangle^2 \\
&= (p^2 + q^2)(r^2 + s^2) - (pr + qs)^2 \\
&= p^2s^2 + q^2r^2 - 2pqrs = (ps - qr)^2
\end{aligned}
$$
이다(실수의 계산 법칙으로 전개한 것이다). $ps - qr = \det M_\gamma(t)$이므로 (1)에 의해 $v^6\kappa_\gamma(t)^2 = (\det M_\gamma(t))^2$이다. $0 \le v^3\kappa_\gamma(t)$이고 $0 \le |\det M_\gamma(t)|$이며 두 수의 제곱이 같으므로, 제곱근의 유일성에 의해 $v^3\kappa_\gamma(t) = |\det M_\gamma(t)|$이다. $v^3$으로 나누면 둘째 식이다. $\blacksquare$
:::

## 예시와 반례

:::example[사이클로이드의 곡률]
[[examples-of-regular-curves|원, 나선, 사이클로이드와 삼차 포물선]]의 (3)의 사이클로이드 $\gamma(t) = (t - \sin t, 1 - \cos t)$를 열린구간 $(0, 2\pi)$로 제한한 곡선 $\gamma_0$을 보자. 같은 항목의 (3)의 (iii)을 $m = 0$으로 쓰면 $\gamma_0$은 $2$번 연속미분가능한 정칙 곡선이고, 같은 항목의 (3)의 (i)과 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (1)의 (iv)에 의해 $\gamma_0'(t) = (1 - \cos t, \sin t)$이며, 성분마다 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]로 한 번 더 미분하면 $\gamma_0''(t) = (\sin t, \cos t)$이다. (4)의 행렬식은
$$
\begin{aligned}
&(1 - \cos t)\cos t - \sin t \cdot \sin t \\
&= \cos t - (\cos^2 t + \sin^2 t) \\
&= \cos t - 1
\end{aligned}
$$
이다. 같은 항목의 (3)의 (i)에 의해 $\lVert \gamma_0'(t) \rVert^2 = 2 - 2\cos t = 2(1 - \cos t)$이므로
$$
\begin{aligned}
\kappa_{\gamma_0}(t) &= \frac{1 - \cos t}{\bigl(2(1 - \cos t)\bigr)^{3/2}} \\
&= \frac{1}{2\lVert \gamma_0'(t) \rVert}
\end{aligned}
$$
이다. [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $-1 \le \cos t$이므로 $\lVert \gamma_0'(t) \rVert^2 \le 4$이고 곡률은 늘 $1/4$ 이상이며, $t$가 $0$이나 $2\pi$에 가까워져 속력이 $0$에 가까워지면 한없이 커진다.
:::

:::counterexample[첫 두 성분의 행렬식으로는 나선의 곡률이 나오지 않는다]
$\gamma(t) = (\cos t, \sin t, t)$ ($t \in \mathbb{R}$)는 [[examples-of-regular-curves|원, 나선, 사이클로이드와 삼차 포물선]]의 나선 $\mathfrak{h}_{1,1}$이고, 같은 항목의 (2)의 (i)에 의해 $\mathbb{R}^3$의 $2$번 연속미분가능한 정칙 곡선이며 $\gamma'(t) = (-\sin t, \cos t, 1)$, $\gamma''(t) = (-\cos t, -\sin t, 0)$이다. 첫 두 성분만 보고 $(-\sin t)(-\sin t) - \cos t\,(-\cos t) = 1$을 (4)처럼 $\lVert \gamma'(t) \rVert^3 = 2^{3/2}$으로 나누면 $2^{-3/2}$이 나오지만, (1)로 계산하면 $\lVert \gamma'(t) \rVert^2 = 2$, $\lVert \gamma''(t) \rVert^2 = 1$, $\langle \gamma'(t), \gamma''(t) \rangle = 0$이므로 $\kappa_\gamma(t)^2 \cdot 2^3 = 2$이고 $\kappa_\gamma(t) = 1/2$이다. (4)는 $n = 2$일 때의 식이다.
:::

## 확인 질문

:::check[(1)의 오른쪽에서 $\gamma''$을 $\gamma'' + \lambda\gamma'$로 바꾸면 값이 달라지는가?]
달라지지 않는다. $\lambda$를 실수라 하고 $x = \gamma'(t)$, $y = \gamma''(t)$로 쓰면 $\lVert y + \lambda x \rVert^2 = \lVert y \rVert^2 + 2\lambda\langle x, y \rangle + \lambda^2\lVert x \rVert^2$, $\langle x, y + \lambda x \rangle = \langle x, y \rangle + \lambda\lVert x \rVert^2$이고, $\lVert x \rVert^2\lVert y + \lambda x \rVert^2 - \langle x, y + \lambda x \rangle^2$을 전개하면 $\lambda$가 든 항이 모두 지워져 $\lVert x \rVert^2\lVert y \rVert^2 - \langle x, y \rangle^2$이 남는다. 가속도의 접선 방향 성분은 곡률에 들어가지 않는다는 것을 식으로 본 것이다.
:::

:::check[단위 속력 곡선에서 (2)의 분해는 어떻게 되는가?]
속력이 늘 $1$이면 $\lVert \gamma' \rVert$는 상수함수이므로 $\lVert \gamma' \rVert' = 0$이고, (2)는 $\gamma'' = \mathbf{t}_\gamma'$, $\lVert \gamma'' \rVert = \kappa_\gamma$가 된다. [[curvature-of-a-curve|곡선의 곡률]]의 (2)와 같다.
:::
