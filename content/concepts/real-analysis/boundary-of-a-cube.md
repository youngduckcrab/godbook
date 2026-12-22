---
title: 입방체의 경계
title_en: The Boundary of a Cube
aliases: [경계 사슬, 입방체의 면, 끝 면, 시작 면, 사슬의 경계, boundary chain, face of a cube, boundary of a chain]
kind: definition
field: real-analysis
msc: ["58A10", "26B20"]
level: undergrad
summary: "k-입방체의 좌표 하나를 양 끝 값에 묶어 면 2k 개를 얻고, 부호를 붙여 늘어놓은 (k − 1)-입방체 사슬을 그 입방체의 경계로 정한다. 원판, 원기둥, 공, 속이 찬 원환면의 경계에서 어떤 면이 지워지고 어떤 면이 남는지 계산한다."
requires: [set, subset, set-operations, function, function-composition, image-and-preimage, finite-set, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, metric-space-examples, open-set-in-metric-space, interior-and-closure, boundary, continuous-map, standard-basis, euclidean-metric-on-rn, rn-identifications-and-concatenation, continuously-differentiable-map, k-times-continuously-differentiable, closed-box-in-rn, change-of-variables-with-degenerate-boundary, curve-on-a-closed-interval, chain-of-curves, circle-curve, vector-field-and-line-integral, cosine-and-sine, definition-of-pi, differential-form, vector-fields-and-forms, cube-in-rn, integral-of-a-form-over-a-cube, chain-of-cubes, integrals-over-cubes-and-known-integrals, polar-cylindrical-and-spherical-cubes]
proof: full
sources:
  - ref: chen-napkin
    loc: "Integrating differential forms 장, Boundaries 절, tex/diffgeo/stokes.tex:317–426"
    checked: original
    note: "정의역이 [0, 1]ᵏ 인 k-cell 의 경계를 Σ(−1)^{i+1}(c_i^stop − c_i^start) 로 정하고(320–336행), 337–341행의 물음에서 일반의 상자로 넓히게 한다. 이 항목의 정의는 일반의 상자에서 적은 같은 식이다. 1-cell 의 경계가 {c(b)} − {c(a)} 라는 것은 318행에 있다. (5)의 네 변과 (7)의 원판에서 두 변이 지워지고 하나가 점으로 오그라든다는 것은 이 절의 두 예에 있다."
  - ref: hulak-stokes-singular-cubes
    loc: "2.1절 Smooth Singular Cubes, Definition 2.4 (p.5); 2.4절 The Main Theorem (p.7–8); 2.5절 Chain-Level Extension (p.8); 6절 Dimensional Specializations (p.12); 7.1절 Two-Box Additivity and Shared-Face Cancellation (p.13–14)"
    checked: original
    note: "면을 상자의 한 좌표를 묶는 포함 사상과의 합성으로 정하고, 부호를 붙여 더한 것을 경계로 한다. 출처는 좌표의 번호를 0부터 세고 정수 계수만 쓰며, 입방체가 전체 공간에서 매끄럽다고 가정한다. 7.1절은 맞닿은 두 상자의 공통 면이 지워지는 것을 다룬다. 2.4절 끝의 고리 모양 예는 각의 양 끝 변의 적분이 주기성으로 지워진다고 적는데, (6)과 (7)에서 두 면이 지워지는 까닭과 같다. 6절은 직사각형의 경계의 적분을 오른쪽 − 왼쪽 − 위 + 아래로 적으며, (5)의 첫 식과 부호가 같다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$k$, $n$은 자연수이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $r$번 연속미분가능한 $k$-입방체와 $0$-입방체(점), 편도함수 $\partial_qc(t)$는 [[cube-in-rn|k-입방체]], 사슬과 그 합, 실수배, 상, $\psi \circ A$, "적분이 같다", 계수의 합은 [[chain-of-cubes|입방체 사슬]], 퇴화한 입방체는 [[integral-of-a-form-over-a-cube|입방체 위의 적분]]의 (4)의 것이다. $a$와 $b$가 정하는 닫힌 상자와 비퇴화는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]], $te_1 \in \mathbb{R}^1$은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)의 것이다. $T \subseteq \mathbb{R}^k$은 $a$와 $b$가 정하는 비퇴화 닫힌 상자이고 $c : T \to \mathbb{R}^n$은 $k$-입방체이다.

**좌표 끼워 넣기.** $k \ge 2$, $i \in \{1, \dots, k\}$이고 $\sigma$가 실수이면, $s \in \mathbb{R}^{k-1}$에
$$
\begin{aligned}
&j_{i,\sigma}(s) = (s_1, \dots, s_{i-1}, \\
&\qquad\qquad \sigma, s_i, \dots, s_{k-1})
\end{aligned}
$$
을 짝짓는 사상을 $j_{i,\sigma} : \mathbb{R}^{k-1} \to \mathbb{R}^k$으로 쓴다. 곧 $j_{i,\sigma}(s)$의 $q$번째 값은 $q < i$이면 $s_q$, $q = i$이면 $\sigma$, $q > i$이면 $s_{q-1}$이다. $T$에서 $i$번째 변을 뺀 상자를
$$
\begin{aligned}
&T_{\hat{\imath}} = \{s \in \mathbb{R}^{k-1} : \\
&\qquad j_{i,a_i}(s) \in T\}
\end{aligned}
$$
로 쓴다. $T_{\hat{\imath}}$은 $a$와 $b$에서 $i$번째 값을 뺀 두 점이 정하는 $\mathbb{R}^{k-1}$의 비퇴화 닫힌 상자이고, $a_i \le \sigma \le b_i$이면 $j_{i,\sigma}(T_{\hat{\imath}}) \subseteq T$이다.

**면.** $k \ge 2$이면 $s \in T_{\hat{\imath}}$에서의 값이
$$
\begin{aligned}
c_i^+(s) &= c(j_{i,b_i}(s)), \\
c_i^-(s) &= c(j_{i,a_i}(s))
\end{aligned}
$$
인 두 사상 $T_{\hat{\imath}} \to \mathbb{R}^n$을 정하고, $c_i^+$를 $c$의 $i$번째 **끝 면**, $c_i^-$를 $i$번째 **시작 면**이라 한다. $k = 1$이면 $T = \{te_1 : a_1 \le t \le b_1\}$이고, 두 $0$-입방체 $c_1^+ = c(b_1e_1)$, $c_1^- = c(a_1e_1)$을 끝 면과 시작 면이라 한다.

**경계.** $(k - 1)$-입방체 사슬
$$
\begin{aligned}
\partial c = \sum_{i=1}^{k} \bigl(&(-1)^{i-1}c_i^+ \\
&- (-1)^{i-1}c_i^-\bigr)
\end{aligned}
$$
를 $c$의 **경계**(boundary)라 한다. 오른쪽은 수의 합이 아니라, $i = 1, \dots, k$의 순서로 $i$마다 끝 면과 시작 면을 적힌 계수로 늘어놓은 항 $2k$개의 사슬이다. 특히 $k = 1$이면
$$
\partial c = c(b_1e_1) - c(a_1e_1)
$$
이다. $k$-입방체 사슬 $A = m_1c_1 + \cdots + m_rc_r$의 경계는 $\partial A = m_1\partial c_1 + \cdots + m_r\partial c_r$이고, 빈 사슬의 경계는 빈 사슬이다. $0$-입방체 사슬에는 경계를 정하지 않는다.

$\partial$ 뒤에 입방체나 사슬이 오면 이 뜻이고, $\mathbb{R}^k$의 부분집합이 오면 [[boundary|경계]]의 뜻이다. 편도함수의 $\partial_q$에는 늘 번호가 붙는다. 집합 $T$의 경계 $\partial T$와 사슬 $\partial i_T$는 다른 대상이다.

다음이 성립한다. $A$, $B$는 $\mathbb{R}^n$의 $k$-입방체 사슬이다.

1. (면은 입방체이다) $k \ge 2$이고 $c$가 $r$번 연속미분가능하면 $c_i^+$와 $c_i^-$는 $r$번 연속미분가능한 $(k - 1)$-입방체이다. $c_i^+$이면 $\sigma = b_i$, $c_i^-$이면 $\sigma = a_i$라 할 때 $s \in T_{\hat{\imath}}$에서 그 $q$번째 편도함수는 $q < i$이면 $\partial_qc(j_{i,\sigma}(s))$이고 $q \ge i$이면 $\partial_{q+1}c(j_{i,\sigma}(s))$이다. 따라서 $A$가 $r$번 연속미분가능한 사슬이면 $\partial A$도 그렇다($k = 1$이어도 그렇다).
2. (뒤에 합성) $W$가 $A$의 상을 포함하는 열린집합이고 $\psi : W \to \mathbb{R}^l$이 연속미분가능하면($l$은 자연수) $\partial(\psi \circ A) = \psi \circ \partial A$이다. 두 사슬은 열로서 같다.
3. (상) $\partial c$의 상은 $c(\partial T)$이다. 따라서 $\partial A$의 상은 $A$의 상에 포함된다.
4. (사슬의 연산) $m$이 실수이면 $\partial(A + B) = \partial A + \partial B$이고 $\partial(mA) = m\,\partial A$이다. 모든 $k$-입방체 $c'$에서 $A$와 $B$의 $c'$의 계수의 합이 같으면, 모든 $(k - 1)$-입방체에서 $\partial A$와 $\partial B$의 계수의 합이 같다.
5. ($k = 2$와 네 변) $k = 2$이면
   $$
   \partial c = c_1^+ - c_1^- - c_2^+ + c_2^-
   $$
   이다. $t \in [a_1, b_1]$에서 $\alpha_1(t) = c((t, a_2))$, $\alpha_3(t) = c((t, b_2))$이고 $t \in [a_2, b_2]$에서 $\alpha_2(t) = c((b_1, t))$, $\alpha_4(t) = c((a_1, t))$인 네 연속미분가능한 곡선에 대하여 $\Gamma = (\alpha_1, \alpha_2, \alpha_3^-, \alpha_4^-)$은 닫힌 [[chain-of-curves|곡선열]]이고, $\Gamma$를 옮긴 사슬 $\overline{\Gamma}$([[integrals-over-cubes-and-known-integrals|입방체 위의 적분과 이미 아는 적분]]의 (3))와 $\partial c$의 적분이 같다. $c(T)$를 포함하는 열린집합 위의 벡터장 $F$에서 $\int_{\partial c} {\operatorname{wk}_F} = \int_\Gamma F$이다. $c = i_T$이면 $\Gamma$는 직사각형 $T$의 네 변을 $a$에서 시작해 아래, 오른쪽, 위, 왼쪽의 순서로 돈다.
6. (지워지는 면) $P \subseteq \{1, \dots, k\}$이고 모든 $i \in P$에서 $c_i^+ = c_i^-$이면, $\partial c$에서 $i \in P$인 항 $2|P|$개를 뺀 사슬과 $\partial c$의 적분이 같다. $k \ge 2$이면 거기서 퇴화한 면의 항을 더 빼도 적분이 같다. $c$가 상수 입방체이면 $\partial c$와 빈 사슬의 적분이 같다.
7. (둥근 입방체의 경계) [[polar-cylindrical-and-spherical-cubes|원판, 원기둥, 공, 원환면의 입방체]]에 대하여 다음 두 사슬의 적분이 같다.
   - (i) $\partial q_{p,r}$과 $(q_{p,r})_1^+$. 뒤의 것은 [[circle-curve|원 곡선]] $c_{p,r}$를 옮긴 $1$-입방체이다.
   - (ii) $\partial z_{p,r,h}$와 $(z_{p,r,h})_1^+ + (z_{p,r,h})_3^+ - (z_{p,r,h})_3^-$. 여기서
     $$
     \begin{aligned}
     &(z_{p,r,h})_1^+(s) \\
     &= p + (r\cos s_1, r\sin s_1, s_2), \\
     &(z_{p,r,h})_3^+(s) \\
     &= p + (s_1\cos s_2, \\
     &\qquad\quad s_1\sin s_2, h), \\
     &(z_{p,r,h})_3^-(s) \\
     &= p + (s_1\cos s_2, \\
     &\qquad\quad s_1\sin s_2, 0)
     \end{aligned}
     $$
     이고 차례로 옆면, 윗면, 아랫면이다.
   - (iii) $\partial b_{p,r}$과 $(b_{p,r})_1^+$. 뒤의 것의 $s$에서의 값은
     $$
     \begin{aligned}
     p + r(&\cos s_2\cos s_1, \\
     &\cos s_2\sin s_1,\ \sin s_2)
     \end{aligned}
     $$
     이고 $0 \le s_1 \le 2\pi$, $-\pi/2 \le s_2 \le \pi/2$이다.
   - (iv) $0 < r < R$일 때 $\partial v_{R,r}$과 $(v_{R,r})_1^+$. 뒤의 것의 $s$에서의 값은
     $$
     \begin{aligned}
     (&(R + r\cos s_2)\cos s_1, \\
     &(R + r\cos s_2)\sin s_1, \\
     &r\sin s_2)
     \end{aligned}
     $$
     이고 $0 \le s_1 \le 2\pi$, $0 \le s_2 \le 2\pi$이다.
   - (v) (iii)의 $2$-입방체 $(b_{p,r})_1^+$의 경계와 빈 사슬, (iv)의 $2$-입방체 $(v_{R,r})_1^+$의 경계와 빈 사슬.
8. (경계에서 같은 입방체) $c' : T \to \mathbb{R}^n$도 $k$-입방체이고 $\partial T$의 모든 점에서 $c'(t) = c(t)$이면 $\partial c' = \partial c$이다.
:::

:::english
$T \subseteq \mathbb{R}^k$ is the nondegenerate closed box determined by $a$ and $b$, and $c : T \to \mathbb{R}^n$ is a $k$-cube. For $k \ge 2$, $i \in \{1, \dots, k\}$ and real $\sigma$ let $j_{i,\sigma} : \mathbb{R}^{k-1} \to \mathbb{R}^k$ insert $\sigma$ as the $i$-th coordinate, and let $T_{\hat{\imath}} = \{s : j_{i,a_i}(s) \in T\}$ be the box $T$ without its $i$-th side. The $i$-th **end face** $c_i^+$ and **start face** $c_i^-$ are the maps on $T_{\hat{\imath}}$ with values $c(j_{i,b_i}(s))$ and $c(j_{i,a_i}(s))$; for $k = 1$ they are the $0$-cubes $c(b_1e_1)$ and $c(a_1e_1)$. The **boundary** of $c$ is the chain of $2k$ terms $\partial c = \sum_{i=1}^{k} ((-1)^{i-1}c_i^+ - (-1)^{i-1}c_i^-)$; so $\partial c = c(b_1e_1) - c(a_1e_1)$ if $k = 1$. For a chain $A = m_1c_1 + \cdots + m_rc_r$ put $\partial A = m_1\partial c_1 + \cdots + m_r\partial c_r$; the boundary of the empty chain is empty, and no boundary is defined for chains of $0$-cubes. Before a subset of $\mathbb{R}^k$, the symbol $\partial$ means the topological boundary.

1. (Faces are cubes) If $k \ge 2$ and $c$ is $r$ times continuously differentiable, so are its faces; with $\sigma = b_i$ for $c_i^+$ and $\sigma = a_i$ for $c_i^-$, the $q$-th partial derivative at $s$ is $\partial_qc(j_{i,\sigma}(s))$ if $q < i$ and $\partial_{q+1}c(j_{i,\sigma}(s))$ if $q \ge i$. Hence $\partial A$ is $r$ times continuously differentiable if $A$ is (also for $k = 1$).
2. (Composition) If $\psi : W \to \mathbb{R}^l$ is continuously differentiable on an open $W$ containing the image of $A$, then $\partial(\psi \circ A) = \psi \circ \partial A$ as chains.
3. (Image) The image of $\partial c$ is $c(\partial T)$; hence the image of $\partial A$ is contained in that of $A$.
4. (Operations) $\partial(A + B) = \partial A + \partial B$ and $\partial(mA) = m\,\partial A$. If for every $k$-cube the sums of its coefficients in $A$ and $B$ agree, then for every $(k-1)$-cube the sums of its coefficients in $\partial A$ and $\partial B$ agree.
5. (Four sides for $k = 2$) If $k = 2$, then $\partial c = c_1^+ - c_1^- - c_2^+ + c_2^-$. With the curves $\alpha_1(t) = c((t, a_2))$, $\alpha_3(t) = c((t, b_2))$ on $[a_1, b_1]$ and $\alpha_2(t) = c((b_1, t))$, $\alpha_4(t) = c((a_1, t))$ on $[a_2, b_2]$, $\Gamma = (\alpha_1, \alpha_2, \alpha_3^-, \alpha_4^-)$ is a closed chain of curves, and $\partial c$ and $\overline{\Gamma}$ have the same integrals. For a vector field $F$ on an open set containing $c(T)$, $\int_{\partial c} {\operatorname{wk}_F} = \int_\Gamma F$. If $c = i_T$, then $\Gamma$ runs from $a$ along the bottom, right, top and left sides of $T$ in this order.
6. (Cancelling faces) If $c_i^+ = c_i^-$ for all $i$ in $P \subseteq \{1, \dots, k\}$, then dropping the $2|P|$ terms with $i \in P$ from $\partial c$ does not change integrals. If $k \ge 2$, degenerate faces may be dropped as well. If $c$ is constant, $\partial c$ has the same integrals as the empty chain.
7. (Round cubes) The following have the same integrals: (i) $\partial q_{p,r}$ and $(q_{p,r})_1^+$, which is the $1$-cube of the circle curve $c_{p,r}$; (ii) $\partial z_{p,r,h}$ and $(z_{p,r,h})_1^+ + (z_{p,r,h})_3^+ - (z_{p,r,h})_3^-$, that is, side plus top minus bottom, with the displayed formulas; (iii) $\partial b_{p,r}$ and $(b_{p,r})_1^+$, the displayed sphere with longitude $s_1$ and latitude $s_2$; (iv) for $0 < r < R$, $\partial v_{R,r}$ and $(v_{R,r})_1^+$, the displayed torus; (v) the boundary of each of the $2$-cubes $(b_{p,r})_1^+$ and $(v_{R,r})_1^+$, and the empty chain.
8. (Cubes that agree on the boundary) If $c' : T \to \mathbb{R}^n$ is also a $k$-cube and $c' = c$ on $\partial T$, then $\partial c' = \partial c$.
:::

## 직관

구간의 경계는 두 끝점이고, 미적분의 기본정리에서 오른쪽 끝에는 $+$, 왼쪽 끝에는 $-$가 붙습니다. 상자의 경계도 같은 생각으로 정합니다. 좌표마다 구간이 하나씩 있으므로 좌표마다 끝 면과 시작 면이 하나씩 나오고, 끝 면에는 시작 면과 반대의 부호를 붙입니다.

여기에 $(-1)^{i-1}$이 더 붙는 까닭은 면마다 좌표의 순서가 다르기 때문입니다. 정사각형으로 확인해 봅시다. 네 변을 모두 좌표가 커지는 쪽으로 지나가면 한 바퀴가 되지 않습니다. 아래 변을 오른쪽으로, 오른쪽 변을 위로 지난 뒤에는 위 변을 왼쪽으로, 왼쪽 변을 아래로 지나야 합니다. 뒤의 두 변에 $-$가 붙은 것이 (5)의 식이고, 정의의 부호가 바로 이것을 줍니다.

원판의 입방체는 직사각형의 네 변을 원판에 옮깁니다. $t_2 = 0$인 변과 $t_2 = 2\pi$인 변은 같은 반지름으로 가는데 부호가 반대라 지워지고, $t_1 = 0$인 변은 중심으로 오그라듭니다. 남는 것은 둘레의 원뿐입니다. (7)은 네 입방체에서 이 일이 똑같이 일어나, 눈에 보이는 겉면만 적분에 남는다고 말합니다. 사슬 $\partial q_{p,r}$ 자체에는 네 항이 그대로 있습니다. 없어지는 것은 항이 아니라 적분의 몫입니다.

## 증명

:::idea
좌표 끼워 넣기는 아핀 사상이므로 면은 입방체와 아핀 입방체의 합성이다. 나머지는 정의를 풀고, 같은 두 면이 반대 부호로 나오는 것과 한 좌표에 따르지 않는 면을 찾는 일이다.
:::

:::hint
- (3)에서 $T$의 점이 $\partial T$에 드는 것은 어떤 좌표가 끝 값일 때인가?
- (7)은 앞 항목의 (6)에 적힌 변과 면의 식을 하나씩 읽으면 된다.
:::

:::proof
**정의의 확인.** $k \ge 2$라 하자. $j_{i,a_i}(s) \in T$인 것은 정확히 $q < i$에서 $a_q \le s_q \le b_q$이고 $q > i$에서 $a_q \le s_{q-1} \le b_q$일 때이므로, $T_{\hat{\imath}}$은 $a$와 $b$에서 $i$번째 값을 뺀 두 점이 정하는 닫힌 상자이고 변의 길이가 모두 양수라 비퇴화이다. 이 조건에는 $\sigma$가 나오지 않으므로 $a_i \le \sigma \le b_i$이면 $j_{i,\sigma}(T_{\hat{\imath}}) \subseteq T$이다.

**1의 증명.** $j_{i,\sigma}(s) = Js + \sigma e_i$이고, $J$는 $q < i$에서 $e_q$를 $e_q$로, $q \ge i$에서 $e_q$를 $e_{q+1}$로 보내는 선형사상이다. [[cube-in-rn|k-입방체]]의 (5)에 의해 $j_{i,\sigma}|_{T_{\hat{\imath}}}$는 모든 $r$에서 $r$번 연속미분가능한 입방체이고, 그 항목의 (4)의 (ii)에 의해 $c$와의 합성도 $r$번 연속미분가능하며 $q$번째 편도함수는 $Dc(j_{i,\sigma}(s))Je_q$이다. $k = 1$이면 면은 $0$-입방체이고, $0$-입방체는 모든 $r$에서 $r$번 연속미분가능하다.

**2의 증명.** $(\psi \circ c)_i^+$와 $\psi \circ (c_i^+)$는 정의역이 같고 $s$에서의 값이 모두 $\psi(c(j_{i,b_i}(s)))$이다($k = 1$이면 두 점이 모두 $\psi(c(b_1e_1))$이다). 시작 면도 같으므로 $\partial(\psi \circ c) = \psi \circ \partial c$이고, 사슬에서는 항마다 같다.

**3의 증명.** [[change-of-variables-with-degenerate-boundary|안쪽에서만 단사인 변수 바꾸기]]의 (4)의 (i)에 의해 $\partial T = T - \operatorname{Int} T$이고, [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (5)에 의해 $t \in T$가 $\partial T$의 원소인 것은 정확히 $t_i = a_i$이거나 $t_i = b_i$인 $i$가 있을 때이다. $k \ge 2$이면 그런 $t$ 전체는 $j_{i,a_i}(T_{\hat{\imath}})$와 $j_{i,b_i}(T_{\hat{\imath}})$들의 합집합이고, $k = 1$이면 $\{a_1e_1, b_1e_1\}$이다. $c$로 옮기면 $2k$개의 면의 상의 합집합이다.

**4의 증명.** 첫 문장은 정의에서 두 사슬의 항과 계수를 차례로 견주면 나온다. 둘째 문장을 보이자. $A$나 $B$에 나오는 입방체 전체의 유한집합을 $M$이라 하고, $c' \in M$의 $A$에서의 계수의 합을 $\mu(c')$, $(k - 1)$-입방체 $e$의 $\partial c'$에서의 계수의 합을 $\nu(c')$이라 하자. $\partial A$에서 $e$의 계수의 합은, $A$의 항 $m_ic_i$마다 $m_i\nu(c_i)$를 더한 것이고, 같은 입방체끼리 모으면([[sum-over-a-finite-set|유한집합 위의 합]]의 (6)) $\sum_{c' \in M} \mu(c')\nu(c')$이다. $B$에서도 같은 식이고 $\mu$는 가정에 의해 $B$에서의 계수의 합이기도 하므로 두 값은 같다.

**5의 증명.** 첫 식은 정의에서 $(-1)^0 = 1$, $(-1)^1 = -1$을 넣은 것이다. $te_1$에서 $c_2^-$의 값은 $c((t, a_2)) = \alpha_1(t)$이므로, [[integrals-over-cubes-and-known-integrals|입방체 위의 적분과 이미 아는 적분]]의 (1)의 (ii)에 의해 $\alpha_1$은 연속미분가능한 곡선이고 $c_2^- = \overline{\alpha_1}$이다. 같은 까닭으로 $c_1^+ = \overline{\alpha_2}$, $c_2^+ = \overline{\alpha_3}$, $c_1^- = \overline{\alpha_4}$이다. 네 꼭짓점의 값을 견주면
$$
\begin{aligned}
\alpha_1(b_1) &= c((b_1, a_2)) = \alpha_2(a_2), \\
\alpha_2(b_2) &= c((b_1, b_2)) = \alpha_3(b_1), \\
\alpha_3(a_1) &= c((a_1, b_2)) = \alpha_4(b_2), \\
\alpha_4(a_2) &= c((a_1, a_2)) = \alpha_1(a_1)
\end{aligned}
$$
이므로 $\Gamma$는 닫힌 곡선열이다. 같은 항목의 (3)의 (ii)에 의해 $\overline{\Gamma}$의 적분은 사슬 $\overline{\alpha_1} + \overline{\alpha_2} - \overline{\alpha_3} - \overline{\alpha_4}$의 적분과 같고, 이것은 $\partial c$의 항을 다른 순서로 늘어놓은 것이므로 [[chain-of-cubes|입방체 사슬]]의 (4)의 (i)에 의해 $\partial c$의 적분과 같다. 따라서 $F$가 $c(T)$를 포함하는 열린집합 위의 벡터장이면 입방체 사슬의 (5)에 의해 $\int_{\partial c} {\operatorname{wk}_F} = \int_{\overline{\Gamma}} {\operatorname{wk}_F}$이고, 오른쪽은 입방체 위의 적분과 이미 아는 적분의 (3)의 (i)에 의해 $\int_\Gamma F$이다.

**6의 증명.** $i \in P$의 두 항은 같은 입방체에 반대 부호의 계수가 붙은 것이므로, 모든 입방체에서 계수의 합이 그대로이다. 입방체 사슬의 (4)의 (i)과, $k - 1 \ge 1$일 때 그 (ii)를 쓴다. $c$가 상수이면 모든 $i$에서 $c_i^+ = c_i^-$이다.

**7의 증명.** 앞 항목의 (6)의 등식을 쓴다. 한 좌표에 따르지 않는 입방체는 퇴화하므로([[integral-of-a-form-over-a-cube|입방체 위의 적분]]의 (4)의 (iii)) (6)에 의해 다음만 확인하면 된다.

(i) $q = q_{p,r}$에서 $q_2^+ = q_2^-$이고 $q_1^-$은 값이 $p$인 상수 입방체이다. $q_1^+$의 $te_1$에서의 값은 $p + r(\cos t, \sin t) = c_{p,r}(t)$이고, $q_1^+$의 계수는 $1$이다.

(ii) $z = z_{p,r,h}$에서 $z_2^+ = z_2^-$이고, $z_1^-(s) = p + s_2e_3$은 $s_1$에 따르지 않는다. 남는 것은 계수가 $(-1)^0 = 1$인 $z_1^+$, $(-1)^2 = 1$인 $z_3^+$, $-1$인 $z_3^-$이다.

(iii) $b = b_{p,r}$에서 $b_2^+ = b_2^-$이고, $b_1^-$은 상수이며, $b_3^+(s) = p + s_1e_3$과 $b_3^-(s) = p - s_1e_3$은 $s_2$에 따르지 않는다. $b_1^+$만 남고 계수는 $1$이다.

(iv) $v = v_{R,r}$에서 $v_2^+ = v_2^-$, $v_3^+ = v_3^-$이고, $v_1^-(s) = (R\cos s_1, R\sin s_1, 0)$은 $s_2$에 따르지 않는다. $v_1^+$만 남는다.

(v) $\beta = b_1^+$이라 하면 $\beta(0, s_2) = \beta(2\pi, s_2)$이므로 $\beta_1^+ = \beta_1^-$이고, $\beta_2^+$와 $\beta_2^-$는 값이 $p + re_3$과 $p - re_3$인 상수 입방체이다. $v_1^+$에서는 두 쌍의 면이 모두 같다. (6)을 쓰면 된다.

**8의 증명.** (3)의 증명에서 본 대로 $k \ge 2$이면 모든 $s \in T_{\hat{\imath}}$에서 $j_{i,a_i}(s)$와 $j_{i,b_i}(s)$가 $\partial T$의 원소이므로, $c$와 $c'$의 면은 정의역과 값이 모두 같다. $k = 1$이면 $a_1e_1$, $b_1e_1 \in \partial T$에서 나온다.
:::

## 예시와 반례

:::example[상자 [0, 1] × [0, 2] × [0, 3] 의 여섯 면]
$T = \{t \in \mathbb{R}^3 : 0 \le t_1 \le 1,\ 0 \le t_2 \le 2,\ 0 \le t_3 \le 3\}$이고 $c = i_T$라 합시다. 끝 면은
$$
\begin{aligned}
c_1^+(s) &= (1, s_1, s_2), \\
c_2^+(s) &= (s_1, 2, s_2), \\
c_3^+(s) &= (s_1, s_2, 3)
\end{aligned}
$$
이고 $\partial c = c_1^+ - c_1^- - c_2^+ + c_2^- + c_3^+ - c_3^-$입니다. $c_2^+$의 정의역은 $\{s : 0 \le s_1 \le 1,\ 0 \le s_2 \le 3\}$입니다. $c_2^+$에 붙은 $-$는 $\partial_1c_2^+ = e_1$, $\partial_2c_2^+ = e_3$의 외적이 $e_1 \times e_3 = -e_2$로 상자의 안쪽을 향하는 것을 바로잡습니다.
:::

:::example[원기둥 옆면의 경계]
(7)의 옆면 $\ell = (z_{p,r,h})_1^+$에서 $p = 0_{\mathbb{R}^3}$이라 하면 $\ell(s) = (r\cos s_1, r\sin s_1, s_2)$입니다. $\ell_1^+ = \ell_1^-$이므로 $\partial\ell$은 $\ell_2^- - \ell_2^+$와 적분이 같습니다. 곧 아래쪽 원은 반시계 방향으로 돌고, 위쪽 원은 시계 방향으로 돕니다.
:::

:::counterexample[경계의 상이 상의 위상적인 경계와 다른 입방체]
$q = q_{p,r}$은 원판의 입방체입니다. (3)에 의해 $\partial q$의 상은 $q(\partial T)$이고, 여기에는 둘레의 원뿐 아니라 중심 $p$와 $p$에서 $p + re_1$까지의 반지름이 들어 있습니다. 원판 $C(p, r)$의 [[boundary|경계]]는 원뿐입니다. 적분이 같다는 관계로 줄이면 원만 남지만, 상은 사슬을 줄이기 전과 후가 다릅니다.
:::

## 확인 질문

:::check[(4)의 둘째 문장에서 "계수의 합이 같으면"을 "적분이 같으면"으로 바꾸어도 증명이 그대로 되는가?]
되지 않습니다. 적분이 같은 두 사슬에 나오는 입방체는 서로 전혀 다를 수 있습니다. 예를 들어 퇴화한 $2$-입방체 $c(t) = (t_1, 0)$은 빈 사슬과 적분이 같지만, $\partial c$에는 계수의 합이 $0$이 아닌 $1$-입방체가 있습니다. $0 \le t_1, t_2 \le 1$이면 $c_1^+$는 값이 $(1, 0)$인 상수, $c_1^-$는 값이 $(0, 0)$인 상수이고 두 입방체는 다릅니다. 증명은 같은 입방체끼리 모으는 것이므로 이 경우를 다루지 못합니다.
:::

:::check[k = 1 에서 닫힌 곡선을 옮긴 입방체의 경계는 무엇인가?]
$\gamma(a) = \gamma(b)$이면 $\partial\overline{\gamma} = \gamma(b) - \gamma(a)$는 같은 점에 계수 $1$과 $-1$이 붙은 두 항의 사슬입니다. 점의 계수의 합이 $0$이므로 적분은 늘 $0$입니다. 항이 두 개 남아 있으므로 빈 사슬과 열로서 같지는 않습니다.
:::
