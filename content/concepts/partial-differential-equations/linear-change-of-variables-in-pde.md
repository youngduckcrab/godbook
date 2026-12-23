---
title: 편미분방정식의 일차 변수 바꾸기
title_en: Linear Changes of Variables in Partial Differential Equations
aliases: [편미분방정식의 크기 바꾸기, 열방정식의 크기 바꾸기, 파동방정식의 크기 바꾸기, 특성좌표, linear change of variables, scaling of the heat equation, scaling of the wave equation, characteristic coordinates]
kind: proposition
field: partial-differential-equations
msc: ["35A30", "35K05", "35L05"]
level: undergrad
summary: "u 와 일차 사상 ψ 의 합성 u ∘ ψ 의 일계와 이계 편도함수를 구하고, 이것으로 방정식을 옮긴다. x 를 λ 배, t 를 kλ² 배 하면 계수 1 인 열방정식이 계수 k 인 열방정식으로, x 를 λ 배, t 를 cλ 배 하면 속도 1 인 파동방정식이 속도 c 인 파동방정식으로 바뀌며, 특성좌표에서는 파동방정식이 ∂₁∂₂v = 0 이 된다."
requires: [mathematical-induction, real-number-arithmetic, image-and-preimage, transpose, exponential-function, cosine-and-sine, derivatives-of-cosine-and-sine, matrix-vector-product, sum-over-a-finite-set, euclidean-metric-on-rn, partial-derivative, continuously-differentiable-map, second-partial-derivatives, partial-differential-equation, open-set-in-metric-space, matrix, homeomorphism, harmonic-function-in-rn, continuity-of-maps-into-rn, total-derivative, jacobian-matrix, chain-rule-for-total-derivative, subspace-and-continuity, composition-of-continuous-maps, symmetry-of-mixed-partial-derivatives]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "4.8절 D'Alembert solution of the wave equation, 4.8.1 소절 Change of variables (p.252–253); 4.6절 PDEs, separation of variables, and the heat equation, 4.6.2 소절 Separation of variables (p.235)"
    checked: original
    note: "출처는 파동방정식 y_tt = a²y_xx 에 ξ = x − at, η = x + at 를 넣어 0 = 4a²y_ξη 를 얻고, ξ 와 η 를 characteristic coordinates 라 부른다(p.253). 이 항목의 (5)는 순서가 반대로, 첫째 좌표가 x + ct 이고 둘째가 x − ct 이다. 출처는 이 계산에서 섞인 이계 편도함수의 순서를 바꿀 수 있다는 미적분의 사실을 쓴다고 밝힌다. 이 항목은 그 근거로 u 가 두 번 연속미분가능하다는 가정을 두고, 비동차 방정식에도 쓸 수 있게 오른쪽이 0 이 아닌 등식으로 진술한다. p.235 의 building-block solutions u_n = sin(nπx/L)e^{−n²π²kt/L²} 에서 n = 1 로 두면 예시 '길이가 ℓ 인 구간과 계수 k 로 옮긴 열방정식의 해'의 w 이다."
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in One-Dimension 장, D'Alembert Method 절, Over the Real Line 소절, wave_equ.tex:70–113; Heat Equation 장, Cauchy Problem 절, One Dimensional Heat (Diffusion) Equation 소절, heat.tex:61–77; 같은 장 Addendum 절, heat.tex:1793–1800"
    checked: original
    note: "첫째 자리는 η = x − ct, ξ = x + ct 로 바꾸어 0 = −4c²∂²u/∂η∂ξ 를 얻는다. 둘째 자리는 열방정식의 해 u 에 대하여 u(x − y, t) 와, a > 0 일 때 u(√a x, at) 도 같은 방정식의 해라고 적는다. 이것은 이 항목의 (3)에서 k = 1, λ = √a, x₀ = 0, t₀ = 0 인 경우이다. 셋째 자리는 포물형 방정식이 t 를 −t 로 바꾸는 것에 대하여 불변이 아니라고('is not invariant under the substitution t → −t') 적는다. 확인 질문 '시간을 거꾸로 돌린 u(x, −t) 는 같은 방정식의 해인가?'가 같은 이야기를 한다."
  - ref: trench-differential-equations-bvp
    loc: "12.1절 The Heat Equation, book/chapters/12/12.1.tex:106–109, 473–481"
    checked: original
    note: "길이 L, 계수 a² 의 해 v_n = e^{−n²π²a²t/L²}sin(nπx/L) 를 적고(106–109행), 그래프를 그릴 때 시각을 τ = π²a²t/L² 로 바꾸어 a² 과 L² 에 따르지 않는 꼴로 쓰라고 한다(473–481행). (3)에서 λ = π/L 로 둔 시간의 배율과 같고, n = 1 이면 예시 '길이가 ℓ 인 구간과 계수 k 로 옮긴 열방정식의 해'의 함수이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$m$, $n$은 자연수이고 $\mathbb{R}^m$, $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. 편도함수는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]], 두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]]의 것이다. 번호 열, 편도함수의 목록, 열방정식과 파동방정식의 해는 [[partial-differential-equation|편미분방정식과 고전적 해]]의 것이다. $G$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이고 $u : G \to \mathbb{R}$는 함수이다. 사상 $\psi : \mathbb{R}^m \to \mathbb{R}^n$에 대하여 $\psi^{-1}(G) = \{y \in \mathbb{R}^m : \psi(y) \in G\}$이고, $u \circ \psi : \psi^{-1}(G) \to \mathbb{R}$는 $y$에서의 값이 $u(\psi(y))$인 함수이다. 아래의 $\psi$는 모두 연속이므로 $\psi^{-1}(G)$는 $\mathbb{R}^m$의 열린집합이다.

1. (일차 사상과의 합성) $A = (a_{i,j})$가 $n \times m$ [[matrix|행렬]], $b \in \mathbb{R}^n$이고 $\psi(y) = Ay + b$라 하자.
   - (i) $u$가 연속미분가능하면 $u \circ \psi$도 연속미분가능하고, $\psi^{-1}(G)$에서 모든 $j \in \{1, \dots, m\}$에 대하여
     $$
     \begin{aligned}
     &\partial_j(u \circ \psi) \\
     &\quad = \sum_{i=1}^{n} a_{i,j}\,(\partial_i u) \circ \psi
     \end{aligned}
     $$
     이다.
   - (ii) $u$가 두 번 연속미분가능하면 $u \circ \psi$도 두 번 연속미분가능하고, $\psi^{-1}(G)$에서 모든 $j, k \in \{1, \dots, m\}$에 대하여
     $$
     \begin{aligned}
     &\partial_k\partial_j(u \circ \psi) \\
     &\quad = \sum_{i=1}^{n}\sum_{l=1}^{n} a_{i,j}\,a_{l,k} \\
     &\qquad\qquad \cdot (\partial_l\partial_i u) \circ \psi
     \end{aligned}
     $$
     이다.
2. (좌표마다 크기 바꾸기와 옮기기) $m = n$이고 $b \in \mathbb{R}^n$, $\lambda_1, \dots, \lambda_n$이 실수이며($0$이어도 된다) $\psi(y)$의 $i$번째 성분이 $b_i + \lambda_iy_i$라 하자. $\mathcal{A}$가 편도함수의 목록이고 $u$가 $G$에서 $\mathcal{A}$의 편도함수를 연속으로 가지면, $u \circ \psi$는 $\psi^{-1}(G)$에서 $\mathcal{A}$의 편도함수를 연속으로 갖고, 모든 $\alpha = (i_1, \dots, i_r) \in \mathcal{A}$에서
   $$
   \partial_\alpha(u \circ \psi) = \lambda_{i_1}\cdots\lambda_{i_r}\,(\partial_\alpha u) \circ \psi
   $$
   이다. 길이가 $0$이면 계수는 $1$이다.

(3)–(5)에서는 $n = 2$이고 $x$, $t$, $x_0$, $t_0$은 실수, $\lambda$는 $0$이 아닌 실수, $k$와 $c$는 양의 실수이며, $E$는 $G \subseteq E \subseteq \mathbb{R}^2$인 집합, $g : G \to \mathbb{R}$는 함수이다.

3. (열방정식) $\psi(x, t) = (x_0 + \lambda x,\ t_0 + k\lambda^2t)$라 하고 $w = u \circ \psi$라 하자. $\psi : \mathbb{R}^2 \to \mathbb{R}^2$는 [[homeomorphism|위상동형사상]]이다.
   - (i) $u$가 $G$에서 $\{\emptyset, (1), (2), (1, 1)\}$의 편도함수를 연속으로 갖는 것은 정확히 $w$가 $\psi^{-1}(G)$에서 그럴 때이고, 이때 $\psi^{-1}(G)$에서
     $$
     \begin{aligned}
     &\partial_2 w - k\,\partial_1\partial_1 w \\
     &\quad = k\lambda^2\,(\partial_2 u - \partial_1\partial_1 u) \circ \psi
     \end{aligned}
     $$
     이다.
   - (ii) $u$가 $G$에서 $\partial_2 u = \partial_1\partial_1 u + g$의 해인 것은 정확히 $w$가 $\psi^{-1}(G)$에서 $\partial_2 w = k\,\partial_1\partial_1 w + k\lambda^2\,g \circ \psi$의 해일 때이다.
   - (iii) 함수 $U : E \to \mathbb{R}$가 $E$에서 연속인 것은 정확히 $U \circ \psi$가 $\psi^{-1}(E)$에서 연속일 때이다.
4. (파동방정식) $\psi(x, t) = (x_0 + \lambda x,\ t_0 + c\lambda t)$라 하고 $w = u \circ \psi$라 하자. $\psi$는 위상동형사상이고 (3)의 (iii)이 그대로 성립한다. $u$가 두 번 연속미분가능한 것은 정확히 $w$가 그럴 때이고, 이때 $\psi^{-1}(G)$에서
   $$
   \begin{aligned}
   &\partial_2\partial_2 w - c^2\,\partial_1\partial_1 w \\
   &\quad = c^2\lambda^2\,(\partial_2\partial_2 u - \partial_1\partial_1 u) \circ \psi
   \end{aligned}
   $$
   이다. 따라서 $u$가 $G$에서 $\partial_2\partial_2 u = \partial_1\partial_1 u + g$의 해인 것은 정확히 $w$가 $\psi^{-1}(G)$에서 $\partial_2\partial_2 w = c^2\,\partial_1\partial_1 w + c^2\lambda^2\,g \circ \psi$의 해일 때이다.
5. (**특성좌표**) 실수 $\xi$, $\eta$에 대하여
   $$
   \chi(\xi, \eta) = \Bigl(\frac{\xi + \eta}{2},\ \frac{\xi - \eta}{2c}\Bigr)
   $$
   로 정한 $\chi : \mathbb{R}^2 \to \mathbb{R}^2$는 위상동형사상이고, 그 역은 $(x, t)$를 $(x + ct,\ x - ct)$로 보낸다. $x + ct$와 $x - ct$를 $(x, t)$의 속도 $c$에 대한 **특성좌표**(characteristic coordinates)라 한다. $v = u \circ \chi$라 하자. $u$가 두 번 연속미분가능한 것은 정확히 $v$가 그럴 때이고, 이때 $\chi^{-1}(G)$에서
   $$
   \begin{aligned}
   &\partial_1\partial_2 v \\
   &= -\frac{1}{4c^2}\,(\partial_2\partial_2 u - c^2\,\partial_1\partial_1 u) \circ \chi
   \end{aligned}
   $$
   이다. 따라서 $u$가 $G$에서 $\partial_2\partial_2 u = c^2\,\partial_1\partial_1 u + g$의 해인 것은 정확히 $v$가 두 번 연속미분가능하고 $\chi^{-1}(G)$에서 $\partial_1\partial_2 v = -\frac{1}{4c^2}\,g \circ \chi$일 때이다.
:::

:::english
$m$ and $n$ are natural numbers, $G$ is an open set of $\mathbb{R}^n$ and $u : G \to \mathbb{R}$ is a function. For $\psi : \mathbb{R}^m \to \mathbb{R}^n$ we put $\psi^{-1}(G) = \{y : \psi(y) \in G\}$ and $(u \circ \psi)(y) = u(\psi(y))$ for $y \in \psi^{-1}(G)$. All maps $\psi$ below are continuous, so $\psi^{-1}(G)$ is open in $\mathbb{R}^m$. Lists of partial derivatives and solutions of the heat and wave equations are those of the entry on partial differential equations and classical solutions.

1. (Composition with a map of degree one) Let $A = (a_{i,j})$ be an $n \times m$ matrix, $b \in \mathbb{R}^n$ and $\psi(y) = Ay + b$. (i) If $u$ is continuously differentiable, so is $u \circ \psi$, and $\partial_j(u \circ \psi) = \sum_{i=1}^{n} a_{i,j}\,(\partial_i u) \circ \psi$ on $\psi^{-1}(G)$ for $1 \le j \le m$. (ii) If $u$ is twice continuously differentiable, so is $u \circ \psi$, and $\partial_k\partial_j(u \circ \psi) = \sum_{i=1}^{n}\sum_{l=1}^{n} a_{i,j}\,a_{l,k}\,(\partial_l\partial_i u) \circ \psi$ on $\psi^{-1}(G)$ for $1 \le j, k \le m$.
2. (Scaling and translating each coordinate) Let $m = n$, $b \in \mathbb{R}^n$, let $\lambda_1, \dots, \lambda_n$ be real numbers (possibly $0$), and let the $i$th component of $\psi(y)$ be $b_i + \lambda_iy_i$. If $u$ has the partial derivatives of a list $\mathcal{A}$ continuously on $G$, then so does $u \circ \psi$ on $\psi^{-1}(G)$, and $\partial_\alpha(u \circ \psi) = \lambda_{i_1}\cdots\lambda_{i_r}\,(\partial_\alpha u) \circ \psi$ for all $\alpha = (i_1, \dots, i_r) \in \mathcal{A}$; the coefficient is $1$ for the word of length $0$.

In (3)–(5), $n = 2$, $x, t, x_0, t_0$ are real numbers, $\lambda$ is a nonzero real number, $k$ and $c$ are positive real numbers, $E$ is a set with $G \subseteq E \subseteq \mathbb{R}^2$, and $g : G \to \mathbb{R}$ is a function.

3. (Heat equation) Let $\psi(x, t) = (x_0 + \lambda x, t_0 + k\lambda^2t)$ and $w = u \circ \psi$. The map $\psi$ is a homeomorphism of $\mathbb{R}^2$. (i) $u$ has the partial derivatives of $\{\emptyset, (1), (2), (1,1)\}$ continuously on $G$ exactly when $w$ does on $\psi^{-1}(G)$, and then $\partial_2 w - k\,\partial_1\partial_1 w = k\lambda^2\,(\partial_2 u - \partial_1\partial_1 u) \circ \psi$ on $\psi^{-1}(G)$. (ii) $u$ is a solution of $\partial_2 u = \partial_1\partial_1 u + g$ on $G$ exactly when $w$ is a solution of $\partial_2 w = k\,\partial_1\partial_1 w + k\lambda^2\,g \circ \psi$ on $\psi^{-1}(G)$. (iii) A function $U : E \to \mathbb{R}$ is continuous on $E$ exactly when $U \circ \psi$ is continuous on $\psi^{-1}(E)$.
4. (Wave equation) Let $\psi(x, t) = (x_0 + \lambda x, t_0 + c\lambda t)$ and $w = u \circ \psi$. The map $\psi$ is a homeomorphism, and (iii) of (3) holds as it stands. $u$ is twice continuously differentiable exactly when $w$ is, and then $\partial_2\partial_2 w - c^2\,\partial_1\partial_1 w = c^2\lambda^2\,(\partial_2\partial_2 u - \partial_1\partial_1 u) \circ \psi$ on $\psi^{-1}(G)$. Hence $u$ is a solution of $\partial_2\partial_2 u = \partial_1\partial_1 u + g$ on $G$ exactly when $w$ is a solution of $\partial_2\partial_2 w = c^2\,\partial_1\partial_1 w + c^2\lambda^2\,g \circ \psi$ on $\psi^{-1}(G)$.
5. (**Characteristic coordinates**) The map $\chi : \mathbb{R}^2 \to \mathbb{R}^2$, $\chi(\xi, \eta) = \bigl(\frac{\xi + \eta}{2}, \frac{\xi - \eta}{2c}\bigr)$, is a homeomorphism whose inverse sends $(x, t)$ to $(x + ct, x - ct)$. The numbers $x + ct$ and $x - ct$ are the **characteristic coordinates** of $(x, t)$ for the speed $c$. Let $v = u \circ \chi$. Then $u$ is twice continuously differentiable exactly when $v$ is, and then $\partial_1\partial_2 v = -\frac{1}{4c^2}\,(\partial_2\partial_2 u - c^2\,\partial_1\partial_1 u) \circ \chi$ on $\chi^{-1}(G)$. Hence $u$ is a solution of $\partial_2\partial_2 u = c^2\,\partial_1\partial_1 u + g$ on $G$ exactly when $v$ is twice continuously differentiable and $\partial_1\partial_2 v = -\frac{1}{4c^2}\,g \circ \chi$ on $\chi^{-1}(G)$.
:::

## 직관

막대의 길이를 센티미터로 재든 미터로 재든 온도가 퍼지는 현상은 같습니다. 단위를 바꾸면 방정식의 계수만 달라집니다. 이 항목은 그 바뀌는 방식을 적은 것입니다. $u$를 한 번 편미분할 때마다 그 변수의 배율이 하나씩 곱해집니다((2)). 열방정식에서는 $t$로 한 번, $x$로 두 번 편미분하므로 시간의 배율이 길이의 배율의 **제곱**에 비례해야 식이 맞습니다. 길이가 두 배인 막대에서 같은 일이 일어나는 데는 네 배의 시간이 걸립니다. 파동방정식은 두 변수로 똑같이 두 번씩 편미분하므로 시간과 길이의 배율이 비례합니다.

그래서 한 가지 구간과 한 가지 계수에서만 문제를 풀면 됩니다. 길이가 $\ell$인 구간 $[0, \ell]$의 문제는 $x_0 = 0$, $\lambda = \pi/\ell$로 두어 $[0, \pi]$의 문제로 옮깁니다. (3)의 (iii)이 있으므로 초기조건과 경계조건도 함께 옮겨집니다.

(5)는 파동방정식에 알맞은 좌표입니다. 속도 $c$로 왼쪽으로 가는 사람에게는 $x + ct$가, 오른쪽으로 가는 사람에게는 $x - ct$가 변하지 않습니다. 이 두 수를 좌표로 쓰면 파동방정식이 $\partial_1\partial_2 v = 0$이라는 짧은 식이 되고, 이 식은 한 번씩 적분해서 풀 수 있습니다.

라플라스 방정식은 두 변수가 같은 구실을 하므로 같은 배율을 써야 합니다. 이때는 회전까지 함께 쓸 수 있고, 그 진술은 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (3)의 (ii)에 있습니다.

## 증명

:::idea
(1)은 전미분의 연쇄법칙이고, (2)는 좌표축 방향의 선 위에서 한 변수로 보는 것입니다. (3)–(5)는 이 식들에 수를 넣은 것이며, 거꾸로 가는 방향은 역사상이 같은 꼴이라는 것으로 얻습니다.
:::

:::hint
$\psi(y + \tau e_j) = \psi(y) + \tau\lambda_je_j$입니다. $\lambda_je_j$ 방향의 미분계수는 $\partial_j$의 $\lambda_j$배입니다.
:::

:::proof
"편도 ($n$)"은 [[partial-derivative|편도함수와 방향 미분계수]]의 번호이다. $\psi(y) = Ay + b$ 꼴의 사상은 연속이다([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)과 (iii)). (2)–(5)의 사상도 모두 이 꼴이다. 연속 사상에 의한 열린집합의 역상은 열린집합이다.

**1의 증명.** (i) $y \in \psi^{-1}(G)$라 하자. $\psi$는 $y$에서 미분가능하고 전미분은 $h$를 $Ah$로 보내는 선형사상이다([[total-derivative|전미분]]의 (3)). $u$는 $\psi(y)$에서 미분가능하고 그 벡터의 $i$번째 성분은 $\partial_i u(\psi(y))$이다([[jacobian-matrix|야코비 행렬]]의 (4)). [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (5)에 의해 $u \circ \psi$는 $y$에서 미분가능하고 그 벡터는 $A^T$와 이 벡터의 곱이다. 그 $j$번째 성분은 $\sum_{i=1}^{n} a_{i,j}\,\partial_i u(\psi(y))$이고, 다시 [[jacobian-matrix|야코비 행렬]]의 (4)에 의해 이것이 $\partial_j(u \circ \psi)(y)$이다. 이 식은 $y$의 연속함수이므로 $u \circ \psi$는 연속미분가능하다([[continuously-differentiable-map|연속미분가능한 사상]]의 (1)).

(ii) $u$가 두 번 연속미분가능하면 $u$와 모든 $\partial_i u$는 연속미분가능하다. (i)을 $u$에 쓴 다음, 합의 각 항에서 $\partial_i u$에 (i)을 쓰면 원하는 식을 얻는다. 오른쪽은 연속이므로 $u \circ \psi$는 두 번 연속미분가능하다.

**2의 증명.** 먼저 한 걸음을 보인다. $f : G \to \mathbb{R}$이고 $G$의 모든 점에서 $\partial_j f$가 있으면, $\psi^{-1}(G)$에서 $\partial_j(f \circ \psi) = \lambda_j\,(\partial_j f) \circ \psi$이다. $y \in \psi^{-1}(G)$이고 $|\tau|$가 작으면 $f(\psi(y + \tau e_j)) = f(\psi(y) + \tau\lambda_je_j)$이다. $f$는 $\psi(y)$에서 $\lambda_je_j$ 방향으로 미분가능하고 그 미분계수는 $\lambda_j\,\partial_j f(\psi(y))$이다($\lambda_j = 0$이면 편도 (4)의 (i), 아니면 (4)의 (ii)). 이것이 한 걸음의 식이다.

$\alpha \in \mathcal{A}$의 길이 $r$에 대한 귀납으로 원하는 식을 보인다. $r = 0$이면 분명하다. $r \ge 1$이면 꼬리 $\alpha' = (i_2, \dots, i_r)$도 $\mathcal{A}$의 원소이고, 귀납 가정에 의해 $\partial_{\alpha'}(u \circ \psi) = \lambda_{i_2}\cdots\lambda_{i_r}\,(\partial_{\alpha'} u) \circ \psi$이다. $f = \partial_{\alpha'} u$와 $j = i_1$에 한 걸음을 쓰고 상수배의 편도함수(편도 (5))를 쓰면 $\alpha$에서의 식을 얻는다. 오른쪽은 연속함수의 합성의 상수배이므로 연속이다.

**3의 증명.** $\psi$의 역은 $(x', t')$을 $(\lambda^{-1}(x' - x_0),\ k^{-1}\lambda^{-2}(t' - t_0))$으로 보내는 사상이고 (2)의 꼴이므로, $\psi$와 $\psi^{-1}$은 모두 연속이다. $u = w \circ \psi^{-1}$이므로 (i)의 앞부분은 (2)를 $\psi$와 $\psi^{-1}$에 쓴 것이다. (2)에 의해
$$
\begin{aligned}
\partial_2 w &= k\lambda^2\,(\partial_2 u) \circ \psi, \\
\partial_1\partial_1 w &= \lambda^2\,(\partial_1\partial_1 u) \circ \psi
\end{aligned}
$$
이므로 (i)의 식을 얻는다. $\psi$는 $\psi^{-1}(G)$를 $G$ 위로 보내고 $k\lambda^2 \ne 0$이므로, $G$에서 $\partial_2 u - \partial_1\partial_1 u = g$인 것은 정확히 $\psi^{-1}(G)$에서 $\partial_2 w - k\,\partial_1\partial_1 w = k\lambda^2\,g \circ \psi$일 때이다. (iii) $U \circ \psi$는 $\psi$의 제한과 $U$의 합성이고, $U$는 $\psi^{-1}$의 제한과 $U \circ \psi$의 합성이다. 연속 사상의 제한과 합성은 연속이다([[subspace-and-continuity|부분공간 위상과 연속]]의 (2), [[composition-of-continuous-maps|연속함수의 합성]]의 (2)).

**4의 증명.** $c\lambda \ne 0$이므로 $\psi$의 역도 (2)의 꼴이다. 두 번 연속미분가능하다는 것은 목록 $\mathcal{A}^{\le 2}$의 편도함수를 연속으로 갖는다는 것과 같으므로([[partial-differential-equation|편미분방정식과 고전적 해]]의 (1)의 (iii)) (2)를 $\psi$와 $\psi^{-1}$에 쓸 수 있고,
$$
\begin{aligned}
\partial_2\partial_2 w &= c^2\lambda^2\,(\partial_2\partial_2 u) \circ \psi, \\
\partial_1\partial_1 w &= \lambda^2\,(\partial_1\partial_1 u) \circ \psi
\end{aligned}
$$
이다. 나머지는 (3)과 같다.

**5의 증명.** $\frac{1}{2}\bigl((x + ct) + (x - ct)\bigr) = x$이고 $\frac{1}{2c}\bigl((x + ct) - (x - ct)\bigr) = t$이며, $\chi(\xi, \eta) = (x, t)$이면 $x + ct = \xi$, $x - ct = \eta$이므로 역은 말한 사상이고 둘 다 연속이다. 두 사상이 모두 (1)의 꼴이므로 (1)의 (ii)에 의해 $u$가 두 번 연속미분가능한 것은 정확히 $v$가 그럴 때이다. 이때 (1)의 (i)에 의해
$$
\partial_2 v = \frac{1}{2}(\partial_1 u) \circ \chi - \frac{1}{2c}(\partial_2 u) \circ \chi
$$
이고, 두 항에 (1)의 (i)을 $j = 1$로 쓰면
$$
\begin{aligned}
&\partial_1\partial_2 v \\
&= \Bigl(\frac{1}{4}\partial_1\partial_1 u + \frac{1}{4c}\partial_2\partial_1 u\Bigr) \circ \chi \\
&\quad - \Bigl(\frac{1}{4c}\partial_1\partial_2 u \\
&\qquad\quad + \frac{1}{4c^2}\partial_2\partial_2 u\Bigr) \circ \chi
\end{aligned}
$$
이다. [[symmetry-of-mixed-partial-derivatives]]의 (2)에 의해 $\partial_2\partial_1 u = \partial_1\partial_2 u$이므로 가운데 두 항이 지워지고 원하는 식이 남는다. 마지막 문장은 $\chi$가 $\chi^{-1}(G)$를 $G$ 위로 보내므로 성립한다.
:::

## 예시와 반례

:::example[길이가 ℓ 인 구간과 계수 k 로 옮긴 열방정식의 해]
$\ell > 0$, $k > 0$이라 합시다. $u(x, t) = \exp(-t)\sin x$는 $\mathbb{R}^2$에서 $\partial_2 u = \partial_1\partial_1 u$의 해이고 $u(0, t) = u(\pi, t) = 0$입니다. (3)에서 $x_0 = t_0 = 0$, $\lambda = \pi/\ell$로 두면
$$
w(x, t) = \exp\Bigl(-\frac{k\pi^2t}{\ell^2}\Bigr)\sin\frac{\pi x}{\ell}
$$
는 $\partial_2 w = k\,\partial_1\partial_1 w$의 해이고 $w(0, t) = w(\ell, t) = 0$입니다. $\ell$이 두 배가 되면 지수의 계수가 $1/4$이 되어, 같은 비율로 식는 데 네 배의 시간이 걸립니다.
:::

:::example[특성좌표로 본 파동방정식의 해]
$c > 0$이고 $u(x, t) = x^2 + c^2t^2$이라 합시다. $\partial_2\partial_2 u = 2c^2 = c^2\,\partial_1\partial_1 u$이므로 $u$는 파동방정식의 해입니다. (5)의 $v$는
$$
\begin{aligned}
v(\xi, \eta) &= \frac{(\xi + \eta)^2}{4} + \frac{(\xi - \eta)^2}{4} \\
&= \frac{\xi^2 + \eta^2}{2}
\end{aligned}
$$
이고 $\partial_1\partial_2 v = 0$입니다. $\xi$만의 함수와 $\eta$만의 함수의 합이 되었습니다.
:::

:::counterexample[시간과 길이를 같은 배율로 바꾼 열방정식의 해]
$u(x, t) = x^2 + 2t$는 $\partial_2 u = \partial_1\partial_1 u$의 해입니다. $w(x, t) = u(2x, 2t) = 4x^2 + 4t$이면 $\partial_2 w = 4$이고 $\partial_1\partial_1 w = 8$이므로 $w$는 같은 방정식의 해가 아닙니다. (3)처럼 시간의 배율을 $4$로 잡은 $u(2x, 4t) = 4x^2 + 8t$는 해입니다.
:::

## 확인 질문

:::check[시간을 거꾸로 돌린 u(x, −t) 는 같은 방정식의 해인가?]
파동방정식에서는 그렇습니다. (2)에서 $\lambda_1 = 1$, $\lambda_2 = -1$로 두면 $\partial_2\partial_2$에는 $(-1)^2 = 1$이 곱해지기 때문입니다. 열방정식에서는 $\partial_2$에 $-1$이 곱해져 $\partial_2 w = -\partial_1\partial_1 w$가 되므로 일반적으로 아닙니다. 예를 들어 $u(x, t) = x^2 + 2t$이면 $w(x, t) = x^2 - 2t$이고 $\partial_2 w = -2$, $\partial_1\partial_1 w = 2$입니다.
:::

:::check[(3) 에서 λ = 0 을 뺀 까닭은 무엇인가?]
$\lambda = 0$이면 $\psi$의 값은 모두 $(x_0, t_0)$이고, $(x_0, t_0) \in G$일 때 $w$는 상수함수입니다. (2)는 여전히 성립하고 $w$는 $\partial_2 w = k\,\partial_1\partial_1 w$의 해입니다. 그러나 $\psi$가 전단사가 아니어서 $w$로부터 $u$를 되찾을 수 없습니다. $u$가 해가 아니어도 $w$는 해이므로 (3)의 "정확히"가 깨집니다.
:::
