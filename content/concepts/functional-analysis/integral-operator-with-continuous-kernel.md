---
title: 연속인 핵이 주는 적분 작용소
title_en: Integral Operators with Continuous Kernels
aliases: [적분 작용소, 적분 연산자, 적분핵, 핵 함수, 프레드홀름 적분방정식, integral operator, integral kernel, Fredholm integral equation]
kind: theorem
field: functional-analysis
msc: ["47G10", "45B05", "45P05", "47B07"]
level: undergrad
summary: 정사각형 위의 연속함수를 적분핵으로 삼아, 연속함수의 공간을 완비화한 힐베르트 공간 위에 작용소를 정한다. 이 작용소는 콤팩트이고 모든 값이 연속함수에서 온다. 수반작용소와 합성의 적분핵을 구하고, 0이 아닌 고윳값의 고유벡터는 모든 점에서 적분방정식을 만족하는 연속함수로 나타남을 보이며, 고유함수의 값에 관한 베셀 부등식을 얻는다. 힐베르트–슈미트 노름의 제곱은 적분핵의 절댓값의 제곱을 두 번 적분한 값이다.
requires: [square-integral-completion, normed-space, normed-space-examples, space-of-bounded-functions-is-banach, hilbert-space, bounded-linear-operator, space-of-bounded-operators, compact-operator, hilbert-space-adjoint, self-adjoint-operator, orthonormal-family, orthonormal-basis-of-a-hilbert-space, orthogonal-decomposition-of-a-hilbert-space, spectral-theorem-for-compact-self-adjoint-operators, hilbert-schmidt-operator, lp-space-on-a-set, continuous-function-on-a-rectangle, continuity-of-parameter-integral, fubini-theorem-on-a-rectangle, continuity-of-complex-operations, integral-of-complex-valued-function, properties-of-integral-of-complex-valued-function, linearity-of-the-integral, monotonicity-of-the-integral, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, eigenvalue-over-a-field, span-and-independence-over-a-field, complex-conjugate, archimedean-property]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "4.4 Compact integral operators, 식 (4.4.1) (p.106); 4.4.1 Integral operators with continuous kernel, Theorem 4.8 과 증명 (p.107); 4.4.2 Hilbert-Schmidt integral operators, 식 (4.4.2), Theorem 4.9 와 증명 (p.108)"
    checked: original
    note: "Theorem 4.8 은 연속인 k 에 대하여 T_k 가 C[a, b] 에서 C[a, b] 로, L^p[a, b] 에서 C[a, b] 로, 1 ≤ p < ∞ 이면 L^p[a, b] 에서 L^p[a, b] 로 콤팩트라고 진술하고 아스콜리–아르첼라 정리로 증명한다. (4)가 p = 2 의 경우에 해당한다. 이 항목은 L² 대신 연속함수의 공간의 완비화를 쓰고, k 가 고르게 연속이라는 같은 사실에서 유한 계수 작용소로 직접 어림한다. (2)의 두 번째 부등식은 Theorem 4.9 의 증명 첫 부분의 어림과 같다. Theorem 4.9 는 이 작용소가 힐베르트–슈미트 작용소라고 진술하고 k 를 두 변수의 정규직교 기저로 전개해 증명한다. (8)은 노름의 값까지 진술하고, k 를 전개하는 대신 k 의 단면을 유한차원 부분공간으로 사영해 증명한다. 출처는 p.106 에서 함수 k 를 'the kernel of the integral operator' 라 부른다."
  - ref: lebl-basic-analysis-2
    loc: "11.6 Equicontinuity and the Arzelà–Ascoli theorem, 적분 작용소를 말하는 문단 (p.176), Exercise 11.6.5 (p.177)"
    checked: original
    note: "연속인 k 가 주는 작용소가 고른 노름을 준 C([0, 1], ℂ) 에서 자신으로 가는 콤팩트 작용소임을 보이라는 문제이다. p.176 의 본문은 같은 꼴의 작용소에서 단위 공의 상의 폐포가 콤팩트라는 것을 아르첼라–아스콜리 정리로 얻는다고 적고 증명은 연습문제로 넘긴다. (4)는 정의역이 완비화인 꼴이다."
  - ref: trench-real-analysis
    loc: "8.3 Continuous Functions on Metric Spaces, Example 8.3.2, trench_real_analysis.tex:39038–39071"
    checked: original
    note: "연속인 h 와 K 에 대하여 |λ| 가 작을 때 u(x) = h(x) + λ∫K(x, y)u(y)dy 의 해가 C[a, b] 에 하나뿐임을 축소 사상으로 보인다. (6)의 (i)의 방정식과 같은 꼴이고, 출처는 이것을 프레드홀름의 적분방정식이라 부른다."
  - ref: teschl-ode-dynamical-systems
    loc: "5.4 Regular Sturm–Liouville problems, Lemma 5.10 과 증명 (pp.159–160), Theorem 5.11 의 증명 (pp.160–161), 식 (5.79) (p.164)"
    checked: original
    note: "Lemma 5.10 은 연속인 그린 함수가 주는 적분 작용소가 콤팩트이고 매개변수가 실수이면 대칭이라는 것이다. (4)와 (5)의 (i)을 특별한 핵에서 말한 것이며, 콤팩트는 핵의 고른 연속과 아르첼라–아스콜리 정리로 보인다. Theorem 5.11 의 증명은 고윳값과 고유함수의 값의 곱의 제곱을 더한 것을 베셀 부등식으로 핵의 제곱의 적분 이하로 어림한다. (7)의 (i)이 같은 어림이다. p.164 는 핵의 제곱의 이중적분이 유한한 적분 작용소를 Hilbert–Schmidt operators 라 부르며, (8)이 연속인 핵에서 그 관계를 말한다. 출처의 적분에는 무게함수 r 가 곱해져 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$는 [[normed-space|노름공간]]의 것이다. $a < b$는 실수이고, 내적 $\langle f, g \rangle = \int_a^b f(t)\,\overline{g(t)}\,dt$와 노름 $\lVert f \rVert$를 준 $C([a, b], \mathbb{K})$는 [[normed-space-examples|노름공간의 예]]의 것, 고른 노름 $\lVert \cdot \rVert_\infty$는 [[space-of-bounded-functions-is-banach|유계 함수의 공간]]의 것이다. 힐베르트 공간 $\mathbf{L}^2([a, b])$와 사상 $J$는 [[square-integral-completion|적분 내적을 준 연속함수의 공간의 완비화]]의 것이다. $\mathbf{L}^2([a, b])$의 원소는 완비화의 벡터이고 함수라고 부르지 않는다. $\mathscr{L}(X, Y)$와 합성은 [[space-of-bounded-operators|유계 작용소의 공간]], $\lVert \cdot \rVert_{\mathrm{op}}$는 [[bounded-linear-operator|유계 작용소와 작용소 노름]], 수반작용소 $T^*$는 [[hilbert-space-adjoint|힐베르트 공간 사이의 수반작용소]], 영사상 $o$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 순서 없는 합과 정규직교 집합은 [[orthonormal-family|정규직교 집합과 순서 없는 합]]의 것이다. 따로 밝히지 않으면 $C([a, b], \mathbb{K})$를 작용소의 공역으로 쓸 때에는 고른 노름을 준다.

**적분핵.** $R = [a, b] \times [a, b]$라 하자. 함수 $k : R \to \mathbb{K}$가 연속이라는 것은, $\mathbb{K} = \mathbb{R}$이면 [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]라는 것이고, $\mathbb{K} = \mathbb{C}$이면 $\operatorname{Re} k$와 $\operatorname{Im} k$가 둘 다 그렇다는 것이다. 이 항목에서 $k$와 $l$은 $R$에서 $\mathbb{K}$로 가는 연속함수이다. 작용소를 정하는 데 쓰는 이런 함수를 **적분핵**(integral kernel)이라 한다. 선형사상 $T$의 핵 $\operatorname{Ker} T$와는 다른 말이다. $x \in [a, b]$에 대하여
$$
k_x(t) = \overline{k(x, t)}
$$
로 정한 함수 $k_x : [a, b] \to \mathbb{K}$는 연속이다. $k^*(x, t) = \overline{k(t, x)}$로 정한 함수 $k^* : R \to \mathbb{K}$도 연속이다.

**적분 작용소.** $\xi \in \mathbf{L}^2([a, b])$에 대하여 $[a, b]$ 위의 함수 $\mathsf{Op}^{C}_k \xi$를
$$
(\mathsf{Op}^{C}_k \xi)(x) = \langle \xi, J k_x \rangle
$$
로 정한다. 아래 (1)에 의해 이것은 연속함수이다. 이제
$$
\mathsf{Op}_k \xi = J(\mathsf{Op}^{C}_k \xi)
$$
로 정한 $\mathsf{Op}_k : \mathbf{L}^2([a, b]) \to \mathbf{L}^2([a, b])$를 적분핵 $k$가 주는 **적분 작용소**(integral operator)라 한다. 위첨자 $C$는 값이 $C([a, b], \mathbb{K})$에 든다는 표시이다.

1. (연속함수에서의 값)
   - (i) 양의 실수 $\varepsilon$마다 양의 실수 $\delta$가 있어, $|x - x'| < \delta$인 모든 $x, x' \in [a, b]$에서 $\lVert k_x - k_{x'} \rVert_\infty < \varepsilon$이다. 모든 $\xi \in \mathbf{L}^2([a, b])$에서 $\mathsf{Op}^{C}_k \xi \in C([a, b], \mathbb{K})$이다.
   - (ii) $f \in C([a, b], \mathbb{K})$이면 모든 $x \in [a, b]$에서
     $$
     \begin{aligned}
     &(\mathsf{Op}^{C}_k Jf)(x) \\
     &\quad = \int_a^b k(x, t)\,f(t)\,dt
     \end{aligned}
     $$
     이다. $\mathsf{Op}_k$는 모든 $f \in C([a, b], \mathbb{K})$에서 이 함수의 $J$에 의한 상을 $Jf$의 값으로 갖는 하나뿐인 $\mathscr{L}(\mathbf{L}^2([a, b]))$의 원소이다.
2. (유계와 노름) $x$에서의 값이 $\lVert k_x \rVert^2 = \int_a^b |k(x, t)|^2\,dt$인 함수는 $[a, b]$ 위의 연속함수이다. $\mathsf{Op}^{C}_k \in \mathscr{L}(\mathbf{L}^2([a, b]), C([a, b], \mathbb{K}))$이고 $\mathsf{Op}_k \in \mathscr{L}(\mathbf{L}^2([a, b]))$이다. $M$이 $R$에서 $|k(x, t)| \le M$인 실수이면
   $$
   \begin{aligned}
   \lVert \mathsf{Op}^{C}_k \rVert_{\mathrm{op}} &= \max_{x \in [a, b]} \lVert k_x \rVert \\
   &\le \sqrt{b - a}\; M, \\
   \lVert \mathsf{Op}_k \rVert_{\mathrm{op}} &\le \Bigl( \int_a^b \lVert k_x \rVert^2\,dx \Bigr)^{1/2} \\
   &\le (b - a)\, M
   \end{aligned}
   $$
   이다.
3. (적분핵은 하나로 정해진다) $\alpha \in \mathbb{K}$이면 $\mathsf{Op}_{\alpha k + l} = \alpha\, \mathsf{Op}_k + \mathsf{Op}_l$이다. $\mathsf{Op}_k = \mathsf{Op}_l$인 것은 정확히 $k = l$일 때이다.
4. (콤팩트) $\mathsf{Op}^{C}_k$와 $\mathsf{Op}_k$는 [[compact-operator|콤팩트 작용소]]이다.
5. (수반작용소와 합성)
   - (i) $\mathsf{Op}_k^* = \mathsf{Op}_{k^*}$이다. 따라서 $\mathsf{Op}_k$가 [[self-adjoint-operator|자기수반]]인 것은 정확히 모든 $x, t \in [a, b]$에서 $k(x, t) = \overline{k(t, x)}$일 때이다.
   - (ii) $R$ 위의 함수 $m(x, t) = \int_a^b k(x, s)\,l(s, t)\,ds$는 연속이고 $\mathsf{Op}_k \mathsf{Op}_l = \mathsf{Op}_m$이다.
6. (적분방정식의 해는 연속함수에서 온다)
   - (i) $\mu \in \mathbb{K}$, $g \in C([a, b], \mathbb{K})$, $\xi \in \mathbf{L}^2([a, b])$라 하자. $\xi - \mu\, \mathsf{Op}_k \xi = Jg$인 것은 정확히, $\xi = Jf$이고 모든 $x \in [a, b]$에서
     $$
     \begin{aligned}
     &f(x) - \mu \int_a^b k(x, t)\,f(t)\,dt \\
     &\quad = g(x)
     \end{aligned}
     $$
     인 $f \in C([a, b], \mathbb{K})$가 있을 때이다. 이때 $f$는 $g + \mu\, \mathsf{Op}^{C}_k \xi$ 하나이다.
   - (ii) (고유벡터) $\lambda \in \mathbb{K}$, $\lambda \ne 0$이고 $\xi \in \mathbf{L}^2([a, b])$라 하자. $\mathsf{Op}_k \xi = \lambda \xi$인 것은 정확히, $\xi = Jf$이고 모든 $x \in [a, b]$에서
     $$
     \int_a^b k(x, t)\,f(t)\,dt = \lambda f(x)
     $$
     인 $f \in C([a, b], \mathbb{K})$가 있을 때이다. 이때 $f$는 $\lambda^{-1}\, \mathsf{Op}^{C}_k \xi$ 하나이다.
7. (고유함수의 값) $E$가 내적공간 $C([a, b], \mathbb{K})$의 정규직교 집합이고, $e \in E$마다 $\lambda_e \in \mathbb{K}$가 있어 모든 $x \in [a, b]$에서 $\int_a^b k(x, t)\,e(t)\,dt = \lambda_e e(x)$라 하자. $\lambda_e = 0$이어도 된다.
   - (i) 모든 $x \in [a, b]$와 $e \in E$에서 $\lambda_e e(x) = \langle Je, Jk_x \rangle$이고
     $$
     \begin{aligned}
     &\sum_{e \in E} |\lambda_e e(x)|^2 \\
     &\quad \le \int_a^b |k(x, t)|^2\,dt
     \end{aligned}
     $$
     이다.
   - (ii) 다음이 성립한다.
     $$
     \begin{aligned}
     &\sum_{e \in E} |\lambda_e|^2 \\
     &\ \le \int_a^b \Bigl( \int_a^b |k(x, t)|^2\,dt \Bigr) dx
     \end{aligned}
     $$
   - (iii) (고른 수렴) $c \in \ell^2(E)$이고 $\xi = \sum_{e \in E} c(e)\,Je$라 하자. 그러면 $\mathsf{Op}^{C}_k \xi$는 $e$에서의 값이 $c(e)\lambda_e e$인 함수의, 고른 노름을 준 $C([a, b], \mathbb{K})$에서의 순서 없는 합이다. 또 $E$의 모든 유한 부분집합 $F$와 모든 $x \in [a, b]$에서
     $$
     \begin{aligned}
     &\sum_{e \in F} |c(e)\lambda_e e(x)| \\
     &\quad \le \lVert k_x \rVert \Bigl( \sum_{e \in F} |c(e)|^2 \Bigr)^{1/2}
     \end{aligned}
     $$
     이다.
8. (힐베르트–슈미트 노름)
   - (i) $\mathsf{Op}_k$는 [[hilbert-schmidt-operator|힐베르트–슈미트 작용소]]이고
     $$
     \begin{aligned}
     &\lVert \mathsf{Op}_k \rVert_{\mathrm{HS}}^2 \\
     &\ = \int_a^b \Bigl( \int_a^b |k(x, t)|^2\,dt \Bigr) dx
     \end{aligned}
     $$
     이다.
   - (ii) (켤레대칭인 적분핵) 모든 $x, t \in [a, b]$에서 $k(x, t) = \overline{k(t, x)}$라 하자. [[spectral-theorem-for-compact-self-adjoint-operators|콤팩트 자기수반작용소의 스펙트럼 정리]]에서처럼 $\Lambda$를 $\mathsf{Op}_k$의 $0$이 아닌 고윳값 전체의 집합, $V_\lambda$를 $\lambda$에 대한 고유공간이라 하면
     $$
     \begin{aligned}
     &\sum_{\lambda \in \Lambda} \lambda^2 \dim_{\mathbb{K}} V_\lambda \\
     &\ = \int_a^b \Bigl( \int_a^b |k(x, t)|^2\,dt \Bigr) dx
     \end{aligned}
     $$
     이다.
   - (iii) (7)에서 $\{Je : e \in E\}$가 $\mathbf{L}^2([a, b])$의 [[orthonormal-basis-of-a-hilbert-space|정규직교 기저]]이면 (7)의 (ii)는 등식이다.
:::

:::english
Let $a < b$ be real, let $R = [a, b] \times [a, b]$, and let $k, l : R \to \mathbb{K}$ be continuous; for $\mathbb{K} = \mathbb{C}$ this means that the real and imaginary parts are continuous. Such a function used to define an operator is called an **integral kernel**; this is unrelated to the kernel $\operatorname{Ker} T$ of a linear map. Put $k_x(t) = \overline{k(x, t)}$ and $k^*(x, t) = \overline{k(t, x)}$; these are continuous. Here $\mathbf{L}^2([a, b])$, with the map $J$, is the completion of $C([a, b], \mathbb{K})$ under the integral inner product, and its elements are not called functions. For $\xi \in \mathbf{L}^2([a, b])$ put $(\mathsf{Op}^{C}_k \xi)(x) = \langle \xi, Jk_x \rangle$ and $\mathsf{Op}_k \xi = J(\mathsf{Op}^{C}_k \xi)$. The map $\mathsf{Op}_k$ is the **integral operator** with integral kernel $k$. As a codomain, $C([a, b], \mathbb{K})$ carries the uniform norm unless stated otherwise.

1. (Values at continuous functions) (i) For every $\varepsilon > 0$ there is $\delta > 0$ such that $\lVert k_x - k_{x'} \rVert_\infty < \varepsilon$ whenever $x, x' \in [a, b]$ and $|x - x'| < \delta$. For every $\xi$ the function $\mathsf{Op}^{C}_k \xi$ is continuous. (ii) If $f \in C([a, b], \mathbb{K})$, then $(\mathsf{Op}^{C}_k Jf)(x) = \int_a^b k(x, t) f(t)\,dt$ for all $x$. The operator $\mathsf{Op}_k$ is the only element of $\mathscr{L}(\mathbf{L}^2([a, b]))$ which, for every such $f$, sends $Jf$ to the image under $J$ of this function.
2. (Boundedness and norms) The function whose value at $x$ is $\lVert k_x \rVert^2 = \int_a^b |k(x, t)|^2\,dt$ is continuous on $[a, b]$. The operator $\mathsf{Op}^{C}_k$ is bounded from $\mathbf{L}^2([a, b])$ to $C([a, b], \mathbb{K})$, and $\mathsf{Op}_k$ is bounded on $\mathbf{L}^2([a, b])$. If $|k(x, t)| \le M$ on $R$, then $\lVert \mathsf{Op}^{C}_k \rVert_{\mathrm{op}} = \max_x \lVert k_x \rVert \le \sqrt{b - a}\,M$ and $\lVert \mathsf{Op}_k \rVert_{\mathrm{op}} \le \bigl( \int_a^b \lVert k_x \rVert^2\,dx \bigr)^{1/2} \le (b - a) M$.
3. (The integral kernel is determined) If $\alpha \in \mathbb{K}$, then $\mathsf{Op}_{\alpha k + l} = \alpha\,\mathsf{Op}_k + \mathsf{Op}_l$. We have $\mathsf{Op}_k = \mathsf{Op}_l$ exactly when $k = l$.
4. (Compactness) $\mathsf{Op}^{C}_k$ and $\mathsf{Op}_k$ are compact operators.
5. (Adjoint and composition) (i) $\mathsf{Op}_k^* = \mathsf{Op}_{k^*}$. Hence $\mathsf{Op}_k$ is self-adjoint exactly when $k(x, t) = \overline{k(t, x)}$ for all $x, t$. (ii) The function $m(x, t) = \int_a^b k(x, s)\,l(s, t)\,ds$ is continuous on $R$ and $\mathsf{Op}_k \mathsf{Op}_l = \mathsf{Op}_m$.
6. (Solutions of integral equations come from continuous functions) (i) Let $\mu \in \mathbb{K}$, $g \in C([a, b], \mathbb{K})$ and $\xi \in \mathbf{L}^2([a, b])$. Then $\xi - \mu\,\mathsf{Op}_k \xi = Jg$ exactly when there is $f \in C([a, b], \mathbb{K})$ with $\xi = Jf$ and $f(x) - \mu \int_a^b k(x, t) f(t)\,dt = g(x)$ for all $x$. In that case $f = g + \mu\,\mathsf{Op}^{C}_k \xi$ is the only such function. (ii) (Eigenvectors) Let $\lambda \in \mathbb{K}$, $\lambda \ne 0$ and $\xi \in \mathbf{L}^2([a, b])$. Then $\mathsf{Op}_k \xi = \lambda \xi$ exactly when there is $f \in C([a, b], \mathbb{K})$ with $\xi = Jf$ and $\int_a^b k(x, t) f(t)\,dt = \lambda f(x)$ for all $x$. In that case $f = \lambda^{-1}\,\mathsf{Op}^{C}_k \xi$ is the only such function.
7. (Values of eigenfunctions) Let $E$ be an orthonormal set in the inner product space $C([a, b], \mathbb{K})$, and for each $e \in E$ let $\lambda_e \in \mathbb{K}$ satisfy $\int_a^b k(x, t) e(t)\,dt = \lambda_e e(x)$ for all $x$; $\lambda_e = 0$ is allowed. (i) For all $x$ and $e$ we have $\lambda_e e(x) = \langle Je, Jk_x \rangle$, and $\sum_{e \in E} |\lambda_e e(x)|^2 \le \int_a^b |k(x, t)|^2\,dt$. (ii) $\sum_{e \in E} |\lambda_e|^2 \le \int_a^b \bigl( \int_a^b |k(x, t)|^2\,dt \bigr)\,dx$. (iii) (Uniform convergence) Let $c \in \ell^2(E)$ and $\xi = \sum_{e \in E} c(e)\,Je$. Then $\mathsf{Op}^{C}_k \xi$ is the unordered sum, in $C([a, b], \mathbb{K})$ with the uniform norm, of the function whose value at $e$ is $c(e) \lambda_e e$. Moreover, for every finite $F \subseteq E$ and every $x$ we have $\sum_{e \in F} |c(e) \lambda_e e(x)| \le \lVert k_x \rVert \bigl( \sum_{e \in F} |c(e)|^2 \bigr)^{1/2}$.
8. (Hilbert–Schmidt norm) (i) $\mathsf{Op}_k$ is a Hilbert–Schmidt operator and $\lVert \mathsf{Op}_k \rVert_{\mathrm{HS}}^2 = \int_a^b \bigl( \int_a^b |k(x, t)|^2\,dt \bigr)\,dx$. (ii) (Conjugate-symmetric integral kernels) Suppose $k(x, t) = \overline{k(t, x)}$ for all $x, t$. As in the spectral theorem for compact self-adjoint operators, let $\Lambda$ be the set of all nonzero eigenvalues of $\mathsf{Op}_k$ and $V_\lambda$ the eigenspace for $\lambda$. Then $\sum_{\lambda \in \Lambda} \lambda^2 \dim_{\mathbb{K}} V_\lambda = \int_a^b \bigl( \int_a^b |k(x, t)|^2\,dt \bigr)\,dx$. (iii) If, in (7), the set $\{Je : e \in E\}$ is an orthonormal basis of $\mathbf{L}^2([a, b])$, then (7)(ii) is an equality.
:::

## 직관

행렬 $A$가 벡터 $v$를 옮길 때 $j$번째 성분은 $\sum_i A_{j,i} v_i$입니다. 적분 작용소는 번호 $j$와 $i$를 구간의 점 $x$와 $t$로, 합을 적분으로 바꾼 것입니다. 적분핵 $k(x, t)$가 행렬의 성분 노릇을 합니다. (5)에서 수반작용소의 적분핵은 두 변수를 바꾸고 켤레를 취한 함수이고, 합성의 적분핵은 행렬의 곱과 같은 모양의 식입니다.

$\mathbf{L}^2([a, b])$의 원소에는 "점 $x$에서의 값"이 없습니다. 그런데 적분핵이 연속이면 작용소를 거친 뒤에는 값이 생깁니다. $x$에서의 값을 $k_x$와의 내적으로 읽을 수 있기 때문입니다. $x$가 조금 움직이면 $k_x$도 조금 움직이므로 그 값은 $x$에 대하여 연속입니다. $\mathsf{Op}^{C}_k$는 이렇게 얻은 연속함수를 그대로 내놓고, $\mathsf{Op}_k$는 그것을 다시 완비화 안의 벡터로 봅니다.

(6)은 이 성질을 방정식에 씁니다. $\lambda \xi = \mathsf{Op}_k \xi$이고 $\lambda \ne 0$이면 $\xi$ 자신이 작용소의 값이므로 연속함수에서 옵니다. 완비화에서 추상적으로 찾은 고유벡터가 모든 점에서 등식을 만족하는 보통의 함수가 됩니다. 고윳값이 $0$일 때에는 $\xi$를 작용소의 값으로 쓸 수 없어서 이 논법이 통하지 않습니다.

(4)에서 콤팩트인 까닭은 $k_x$들이 고르게 연속으로 변한다는 데 있습니다. $x$를 촘촘한 유한 개의 점으로 바꾸어도 $k_x$가 거의 그대로이므로, 작용소는 유한 개의 내적만 재는 작용소와 거의 같습니다.

(8)은 행렬의 성분의 제곱을 모두 더하는 일을 적분으로 옮긴 것입니다. 힐베르트–슈미트 노름은 정규직교 기저로 정의했지만, 적분 작용소에서는 기저를 고르지 않고 적분핵만으로 계산할 수 있습니다.

## 증명

:::idea
$x$에서의 값을 $Jk_x$와의 내적으로 쓴다. 연속은 $k$의 고른 연속에서, 노름은 내적으로 재는 노름에서, 콤팩트는 $x$를 유한 개의 점으로 바꾼 작용소에서 나온다. 수반작용소와 합성은 연속함수에서 적분의 순서를 바꾸어 구하고 조밀성으로 넓힌다. (6)은 $\mathsf{Op}_k$의 값이 $J$의 상에 든다는 것, (7)은 $k_x$에 대한 베셀 부등식이다.
:::

:::hint
(4)에서 $[a, b]$를 짧은 구간으로 나누고, $x$를 그 구간의 왼쪽 끝점 $p(x)$로 바꾼 $\langle \xi, Jk_{p(x)} \rangle$를 보라. 이 함수는 연속이 아닐 수 있으므로 유계 함수의 공간에서 비교한다.
:::

:::hint
(6)의 (i)에서 $f = g + \mu\, \mathsf{Op}^{C}_k \xi$로 두고 $Jf$를 계산하라.
:::

:::hint
(7)의 (i)에서 $\langle Je, Jk_x \rangle$을 적분으로 써 보라.
:::

:::proof
$\mathbb{K} = \mathbb{C}$일 때 복소수값 함수의 합, 곱, 켤레, 절댓값이 연속이라는 것은 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)이고, 연속이면 적분가능하다는 것은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (3)이다. 정사각형 위의 함수에서도 실수부와 허수부를 나누어 닫힌 직사각형 위의 연속함수의 (2)를 쓰면 연속함수의 합, 곱, 켤레와 한 변수만의 연속함수는 연속이다. $k^*$의 연속은 두 변수를 바꾸는 사상이 최대 거리를 보존한다는 데서 나온다. $k_x$의 연속은 [[continuity-of-parameter-integral|매개변수 적분의 연속]]의 (2)이다. $J$가 내적을 보존하므로 $\langle Jf, Jg \rangle = \langle f, g \rangle$이다.

**(1).** (i) $\varepsilon > 0$이라 하자. 매개변수 적분의 연속의 (1)을 $\mathbb{K} = \mathbb{R}$이면 $k$에, $\mathbb{K} = \mathbb{C}$이면 $\operatorname{Re} k$와 $\operatorname{Im} k$에 $\frac{\varepsilon}{4}$로 쓰고 얻은 양수 가운데 작은 것을 $\delta$라 하면, $|x - x'| < \delta$이면 모든 $t$에서 $|k(x, t) - k(x', t)| \le \frac{\varepsilon}{2}$이다. 따라서 $\lVert k_x - k_{x'} \rVert_\infty \le \frac{\varepsilon}{2} < \varepsilon$이다. $\xi \in \mathbf{L}^2([a, b])$이면 [[hilbert-space|힐베르트 공간]]의 (6)과 완비화의 (1)에 의해
$$
\begin{aligned}
&|(\mathsf{Op}^{C}_k \xi)(x) - (\mathsf{Op}^{C}_k \xi)(x')| \\
&\quad = |\langle \xi, J(k_x - k_{x'}) \rangle| \\
&\quad \le \sqrt{b - a}\; \lVert \xi \rVert\, \lVert k_x - k_{x'} \rVert_\infty
\end{aligned}
$$
이므로 $\mathsf{Op}^{C}_k \xi$는 연속이다.

(ii) $\langle Jf, Jk_x \rangle = \int_a^b f(t)\,\overline{k_x(t)}\,dt$이고 $\overline{k_x(t)} = k(x, t)$이다. $\mathsf{Op}_k$가 유계 작용소라는 것은 (2)에서 보인다. 유일성은 $J$의 상이 조밀하다는 것과 완비화의 (4)에서 나온다. 이 식으로 정한 선형사상 $C([a, b], \mathbb{K}) \to \mathbf{L}^2([a, b])$는 (2)에 의해 그 항목의 가정을 만족하기 때문이다.

**(2).** $|k|^2$은 $(\operatorname{Re} k)^2 + (\operatorname{Im} k)^2$, 또는 $k^2$이므로 $R$ 위의 연속함수이다. 매개변수 적분의 연속의 (4)에 의해 $\lVert k_x \rVert^2$은 $x$의 연속함수이다. 유계 함수의 공간의 (5)의 (i)에 의해 이 함수가 최댓값을 갖는 점 $x_0$이 있고, $\lVert k_{x_0} \rVert$는 $\lVert k_x \rVert$ 가운데 최댓값이다. 내적이 첫째 자리에 대하여 선형이므로 $\mathsf{Op}^{C}_k$는 [[linear-maps-over-a-field|선형사상]]이고, $J$도 선형이므로 $\mathsf{Op}_k$도 그렇다. 모든 $x$에서
$$
|(\mathsf{Op}^{C}_k \xi)(x)| \le \lVert \xi \rVert\, \lVert k_x \rVert
$$
이므로 $\lVert \mathsf{Op}^{C}_k \rVert_{\mathrm{op}} \le \lVert k_{x_0} \rVert$이다. 거꾸로 힐베르트 공간의 (6)에 의해 $\lVert \xi \rVert \le 1$이고 $|\langle \xi, Jk_{x_0} \rangle| = \lVert k_{x_0} \rVert$인 $\xi$가 있고, 이 $\xi$에서 $\lVert \mathsf{Op}^{C}_k \xi \rVert_\infty \ge \lVert k_{x_0} \rVert$이다. $\lVert k_x \rVert \le \sqrt{b - a}\; \lVert k_x \rVert_\infty \le \sqrt{b - a}\; M$이다.

위의 부등식을 제곱해 적분하면 [[monotonicity-of-the-integral|적분의 단조성]]의 (3)과 [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해
$$
\begin{aligned}
\lVert \mathsf{Op}_k \xi \rVert^2 &= \int_a^b |(\mathsf{Op}^{C}_k \xi)(x)|^2\,dx \\
&\le \lVert \xi \rVert^2 \int_a^b \lVert k_x \rVert^2\,dx
\end{aligned}
$$
이다. $\lVert k_x \rVert^2 \le (b - a)M^2$이므로 오른쪽의 적분은 $(b - a)^2 M^2$ 이하이다.

**(3).** $(\alpha k + l)_x = \overline{\alpha}\, k_x + l_x$이고 내적은 둘째 자리에서 스칼라의 켤레를 내놓으므로 첫 등식이 성립한다. $\mathsf{Op}_k = \mathsf{Op}_l$이라 하고 $h = k - l$로 두면 $\mathsf{Op}_h = o$이다. $J$는 단사이므로 모든 $\xi$와 $x$에서 $\langle \xi, Jh_x \rangle = 0$이다. $\xi = Jh_x$로 두면 $Jh_x = 0$이고, 다시 $J$가 단사이므로 $h_x = 0$이다. 곧 $h = 0$이다.

**(4).** $\varepsilon > 0$이라 하고 (1)의 (i)의 $\delta$를 잡는다. [[archimedean-property|아르키메데스 성질]]에 의해 $r = \frac{b - a}{n} < \delta$인 자연수 $n$이 있다. $a_j = a + (j - 1)r$로 두고, $1 \le j < n$이면 $I_j = \{x : a_j \le x < a_j + r\}$, $I_n = \{x : a_n \le x \le b\}$라 하자. $[a, b]$의 점은 꼭 하나의 $I_j$에 든다. $x \in I_j$이면 $p(x) = a_j$로 둔다. $|x - p(x)| \le r < \delta$이다. $\mathbf{L}^2([a, b])$에서 유계 함수의 공간 $\operatorname{Bd}([a, b], \mathbb{K})$로 가는 사상 $S$를
$$
(S\xi)(x) = \langle \xi, Jk_{p(x)} \rangle
$$
로 정한다. $|(S\xi)(x)| \le \lVert \xi \rVert \max_y \lVert k_y \rVert$이므로 $S$는 유계 작용소이다. $\chi_j$가 $I_j$에서 $1$이고 그 밖에서 $0$인 함수이면 $S\xi = \sum_{j=1}^{n} \langle \xi, Jk_{a_j} \rangle \chi_j$이므로 $S$의 상은 $\chi_1, \dots, \chi_n$의 [[span-and-independence-over-a-field|생성]]에 포함된다. 따라서 $S$는 유한 계수 작용소이고 콤팩트 작용소의 (6)에 의해 콤팩트이다. 또
$$
\begin{aligned}
&|(\mathsf{Op}^{C}_k \xi)(x) - (S\xi)(x)| \\
&\quad \le \lVert \xi \rVert\, \lVert k_x - k_{p(x)} \rVert \\
&\quad \le \sqrt{b - a}\; \varepsilon\, \lVert \xi \rVert
\end{aligned}
$$
이다. $\varepsilon$은 임의의 양수이므로 콤팩트 작용소의 (5)에 의해 $\mathsf{Op}^{C}_k$는 $\operatorname{Bd}([a, b], \mathbb{K})$로의 사상으로서 콤팩트이다. 상이 부분공간 $C([a, b], \mathbb{K})$에 포함되므로 그 항목의 (4)에 의해 $C([a, b], \mathbb{K})$로의 사상으로서도 콤팩트이다. 완비화의 (1)에 의해 $J$는 고른 노름을 준 $C([a, b], \mathbb{K})$에서 유계 작용소이므로, 콤팩트 작용소의 (3)에 의해 $\mathsf{Op}_k = J\,\mathsf{Op}^{C}_k$도 콤팩트이다.

**(5).** 먼저 적분의 순서에 관한 사실을 적는다. $F : R \to \mathbb{K}$가 연속이면
$$
\begin{aligned}
&\int_a^b \Bigl( \int_a^b F(x, t)\,dt \Bigr)\,dx \\
&\quad = \int_a^b \Bigl( \int_a^b F(x, t)\,dx \Bigr)\,dt
\end{aligned}
$$
이다. $\mathbb{K} = \mathbb{R}$이면 [[fubini-theorem-on-a-rectangle|직사각형 위의 푸비니 정리]]의 (5)이고, $\mathbb{K} = \mathbb{C}$이면 복소수값 함수의 적분의 (1)에 의해 $\operatorname{Re} F$와 $\operatorname{Im} F$에 그것을 쓰면 된다.

(i) $f, g \in C([a, b], \mathbb{K})$라 하자. $F(x, t) = k(x, t)\,f(t)\,\overline{g(x)}$는 $R$에서 연속이다. 적분의 선형성([[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (1))으로 상수를 넣고 빼면
$$
\begin{aligned}
&\langle \mathsf{Op}_k Jf, Jg \rangle \\
&\quad = \int_a^b \Bigl( \int_a^b F(x, t)\,dt \Bigr)\,dx \\
&\quad = \int_a^b f(t)\, \overline{\int_a^b \overline{k(x, t)}\,g(x)\,dx}\;dt \\
&\quad = \langle Jf, \mathsf{Op}_{k^*} Jg \rangle
\end{aligned}
$$
이다. $k^*(t, x) = \overline{k(x, t)}$이기 때문이다. $\eta = Jg$를 고정하면 $\langle \mathsf{Op}_k \xi, \eta \rangle$와 $\langle \xi, \mathsf{Op}_{k^*} \eta \rangle$는 $\xi$에 대하여 연속이고 조밀한 부분집합에서 같으므로 모든 $\xi$에서 같다. 이제 $\xi$를 고정하고 $\eta$에 대하여 같은 말을 하면 모든 $\xi, \eta$에서 같다. 내적의 연속은 힐베르트 공간의 (5)이다. 수반작용소의 (1)의 유일성에 의해 $\mathsf{Op}_k^* = \mathsf{Op}_{k^*}$이다. $\mathsf{Op}_k$가 자기수반인 것은 $\mathsf{Op}_{k^*} = \mathsf{Op}_k$라는 것이고, (3)에 의해 $k^* = k$라는 것이다.

(ii) $t \in [a, b]$에 대하여 $l^t(s) = l(s, t)$로 두면 $m(x, t) = \langle l^t, k_x \rangle$이다. $l^t = (l^*)_t$이므로 (1)의 (i)을 $l^*$에 쓰면 $l^t$도 $t$에 대하여 고른 노름으로 고르게 연속으로 변한다. $P$가 $k$와 $l$의 절댓값의 상계인 실수이면 힐베르트 공간의 (5)와 완비화의 (1)에 의해
$$
\begin{aligned}
&|m(x, t) - m(x', t')| \\
&\quad \le (b - a)P\, \lVert l^t - l^{t'} \rVert_\infty \\
&\qquad + (b - a)P\, \lVert k_x - k_{x'} \rVert_\infty
\end{aligned}
$$
이므로 $m$은 연속이다. $f \in C([a, b], \mathbb{K})$이고 $x \in [a, b]$이면, $(s, t)$에서의 값이 $k(x, s)\,l(s, t)\,f(t)$인 함수는 $R$에서 연속이므로 순서를 바꾸어
$$
\begin{aligned}
&\int_a^b k(x, s) \Bigl( \int_a^b l(s, t) f(t)\,dt \Bigr)\,ds \\
&\quad = \int_a^b m(x, t)\,f(t)\,dt
\end{aligned}
$$
를 얻는다. (1)의 (ii)에 의해 왼쪽은 $(\mathsf{Op}^{C}_k\, \mathsf{Op}_l\, Jf)(x)$이고 오른쪽은 $(\mathsf{Op}^{C}_m Jf)(x)$이다. 따라서 $\mathsf{Op}_k \mathsf{Op}_l Jf = \mathsf{Op}_m Jf$이고, (1)의 (ii)의 유일성에 의해 $\mathsf{Op}_k \mathsf{Op}_l = \mathsf{Op}_m$이다.

**(6).** (i) $\xi - \mu\, \mathsf{Op}_k \xi = Jg$라 하고 $f = g + \mu\, \mathsf{Op}^{C}_k \xi$로 둔다. $f$는 연속이고 $Jf = Jg + \mu\, \mathsf{Op}_k \xi = \xi$이다. 따라서 $\mathsf{Op}^{C}_k \xi = \mathsf{Op}^{C}_k Jf$이고 (1)의 (ii)에 의해 $f$는 모든 $x$에서 진술의 등식을 만족한다. 거꾸로 그런 $f$가 있으면 등식의 양변은 $[a, b]$ 위의 같은 연속함수이므로 $J$를 적용해 $Jf - \mu\, \mathsf{Op}_k Jf = Jg$를 얻는다. $J$가 단사이므로 $\xi = Jf$인 $f$는 많아야 하나이다.

(ii) (i)에서 $\mu = \lambda^{-1}$, $g = 0$으로 두고 등식에 $\lambda$를 곱한 것이다.

**(7).** (i) $\langle Je, Jk_x \rangle = \int_a^b e(t)\,k(x, t)\,dt = \lambda_e e(x)$이다. $J$가 내적을 보존하므로 $\{Je : e \in E\}$는 $\mathbf{L}^2([a, b])$의 정규직교 집합이고, $J$가 단사이므로 이 집합 위의 합은 $E$ 위의 합으로 쓸 수 있다(정규직교 집합과 순서 없는 합의 (1)의 (iii)). 그 항목의 (3)의 (ii)의 베셀 부등식을 $Jk_x$에 쓴다. [[complex-conjugate|켤레]]를 취해도 절댓값이 같으므로 $|\langle Jk_x, Je \rangle| = |\lambda_e e(x)|$이고, $\lVert Jk_x \rVert^2 = \int_a^b |k(x, t)|^2\,dt$이다.

(ii) $F$가 $E$의 유한 부분집합이면 (i)에 의해 모든 $x$에서 $\sum_{e \in F} |\lambda_e|^2 |e(x)|^2 \le \lVert k_x \rVert^2$이다. 양변을 적분하면 $\int_a^b |e(x)|^2\,dx = 1$이므로
$$
\sum_{e \in F} |\lambda_e|^2 \le \int_a^b \lVert k_x \rVert^2\,dx
$$
이다. $F$는 임의의 유한 부분집합이므로 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 (4)의 (iii)에 의해 전체 합도 이 수 이하이다.

(iii) 정규직교 집합과 순서 없는 합의 (4)의 (i)에 의해 $\xi$가 있다. (2)에 의해 $\mathsf{Op}^{C}_k$는 $C([a, b], \mathbb{K})$로 가는 유계 작용소이므로 그 항목의 (1)의 (ii)에 의해 $\mathsf{Op}^{C}_k \xi$는 값이 $c(e)\,\mathsf{Op}^{C}_k Je$인 함수의 순서 없는 합이다. (1)의 (ii)에 의해 $\mathsf{Op}^{C}_k Je = \lambda_e e$이다. 마지막 부등식은 유한집합 $F$ 위에서 ℓᵖ 공간의 (2)의 횔더 부등식을 $p = q = 2$로 쓰고 (i)을 쓴 것이다.

**(8).** (i) 완비화의 (3)에 의해 $\mathbf{L}^2([a, b])$에는 정규직교 기저 $B$가 있다. $F$가 $B$의 유한 부분집합이면 $M_F$를 $F$의 생성이라 하고
$$
\varphi_F(x) = \lVert Jk_x - \operatorname{proj}_{M_F} Jk_x \rVert^2
$$
로 둔다. $\operatorname{proj}$는 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 직교사영이다. 정규직교 집합과 순서 없는 합의 (5)와 $|\langle Jk_x, u \rangle| = |(\mathsf{Op}^{C}_k u)(x)|$에 의해
$$
\varphi_F(x) = \lVert k_x \rVert^2 - \sum_{u \in F} |(\mathsf{Op}^{C}_k u)(x)|^2
$$
이므로 $\varphi_F$는 연속이고 $0$ 이상이다. 적분하면
$$
\begin{aligned}
&\int_a^b \lVert k_x \rVert^2\,dx - \sum_{u \in F} \lVert \mathsf{Op}_k u \rVert^2 \\
&\quad = \int_a^b \varphi_F(x)\,dx \ge 0
\end{aligned}
$$
이다. 모든 유한 부분집합 $F$에서 그러하므로 $B$ 위의 합 $\sum_{u \in B} \lVert \mathsf{Op}_k u \rVert^2$은 $\int_a^b \lVert k_x \rVert^2\,dx$ 이하이고, $\mathsf{Op}_k$는 힐베르트–슈미트 작용소이다.

등식을 보인다. $\varepsilon > 0$이라 하고 (4)의 증명의 점 $a_1, \dots, a_n$과 $p(x)$를 쓴다. 힐베르트 공간의 정규직교 기저의 (1)의 (e)에 의해 $j$마다 $\varphi_{F_j}(a_j) < \varepsilon^2$인 유한집합 $F_j \subseteq B$가 있다. $F = F_1 \cup \cdots \cup F_n$이라 하면 모든 $j$에서 $\varphi_F(a_j) < \varepsilon^2$이다. $P = \operatorname{proj}_{M_F}$라 하자. $\lVert \eta - P\eta \rVert \le \lVert \eta \rVert$이므로 모든 $x$에서
$$
\begin{aligned}
&\lVert Jk_x - PJk_x \rVert \\
&\quad \le \lVert k_x - k_{p(x)} \rVert \\
&\qquad + \lVert Jk_{p(x)} - PJk_{p(x)} \rVert \\
&\quad \le (\sqrt{b - a} + 1)\,\varepsilon
\end{aligned}
$$
이다. 따라서 $\int_a^b \varphi_F \le (b - a)(\sqrt{b - a} + 1)^2 \varepsilon^2$이고, $B$ 위의 합은 $\int_a^b \lVert k_x \rVert^2\,dx$에서 이 수를 뺀 것 이상이다. $\varepsilon$은 임의의 양수이므로 두 수는 같다.

(ii) (4)와 (5)의 (i)에 의해 $\mathsf{Op}_k$는 콤팩트 작용소이고 자기수반이다. 힐베르트–슈미트 작용소의 (7)과 (i)에서 나온다.

(iii) (1)의 (ii)에 의해 $\mathsf{Op}_k Je = \lambda_e Je$이므로 $\lVert \mathsf{Op}_k Je \rVert^2 = |\lambda_e|^2$이다. 기저 $\{Je : e \in E\}$로 (i)의 노름을 재면 된다.
:::

## 예시와 반례

:::example[두 점의 차를 적분핵으로 쓰기]
$[0, 1]$에서 $k(x, t) = x - t$라 합시다. $k^* = -k$이고 $k \ne 0$이므로 (5)와 (3)에 의해 $\mathsf{Op}_k^* = -\mathsf{Op}_k$이고 $\mathsf{Op}_k$는 자기수반이 아닙니다. $\mathbb{K} = \mathbb{C}$이면 $ik$는 $(ik)^* = ik$를 만족하므로 $\mathsf{Op}_{ik}$는 자기수반작용소입니다. 값이 실수가 아닌 적분핵에서는 두 변수를 바꾸는 것과 함께 켤레를 취해야 자기수반이 됩니다.
:::

:::example[지수함수의 곱으로 된 적분핵]
$\mathbb{K} = \mathbb{C}$이고 $[0, 1]$에서 $e(x) = \exp(2\pi i x)$, $k(x, t) = e(x)\,\overline{e(t)}$라 합시다. $|e(x)| = 1$이므로 $\lVert k_x \rVert = 1$이고 $\int_0^1 k(x, t)\,e(t)\,dt = e(x)$입니다. $E = \{e\}$는 정규직교 집합이고 $\lambda_e = 1$입니다. (7)의 (i)과 (ii)에서 양변이 모두 $1$이므로 두 부등식은 등식이 될 수 있습니다. (2)에서도 두 작용소 노름이 모두 $1$이고 $M = 1$로 둔 어림과 같습니다.
:::

:::counterexample[0이 고윳값인 경우의 고유벡터]
$k = 0$이면 $\mathsf{Op}_k = o$이고, $\mathbf{L}^2([a, b])$의 $0$이 아닌 원소는 모두 고윳값 $0$에 속하는 고유벡터입니다. [[square-integral-completion|완비화]]의 (1)에 의해 $J$는 전사가 아니므로 그 가운데에는 어떤 연속함수 $f$로도 $Jf$로 쓰이지 않는 것이 있습니다. (6)의 (ii)에서 $\lambda \ne 0$이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[0이 아닌 고윳값이 없는 적분 작용소]
$[0, 1]$에서 $k(x, t) = t - \frac{1}{2}$라 합시다. $\mathsf{Op}^{C}_k \xi$는 늘 상수함수입니다. 상수함수 $1$에 대하여 $\int_0^1 (t - \frac{1}{2})\,dt = 0$이므로 $\mathsf{Op}_k^2 = o$입니다. $\mathsf{Op}_k \xi = \lambda \xi$이면 $\lambda^2 \xi = 0$이므로 $0$이 아닌 고윳값은 없습니다. 그런데 $k \ne 0$이므로 $\mathsf{Op}_k \ne o$입니다. 콤팩트 작용소에 $0$이 아닌 [[eigenvalue-over-a-field|고윳값]]이 있다고 말하려면 자기수반 같은 가정이 더 있어야 합니다.
:::

## 확인 질문

:::check[$k$가 $1$인 상수함수이면 $\mathsf{Op}_k$는 어떤 작용소인가? (2)의 부등식은 등식이 되는가?]
$k_x = 1$이므로 $\mathsf{Op}^{C}_k \xi$는 값이 $\langle \xi, J1 \rangle$인 상수함수이고 $\mathsf{Op}_k \xi = \langle \xi, J1 \rangle J1$입니다. $\lVert J1 \rVert^2 = b - a$이므로 $\lVert \mathsf{Op}_k \rVert_{\mathrm{op}} = b - a$이고 $\lVert \mathsf{Op}^{C}_k \rVert_{\mathrm{op}} = \sqrt{b - a}$입니다. $M = 1$로 두면 (2)의 부등식은 모두 등식입니다.
:::

:::check[(6)의 (i)에서 $\mu = 0$이면 무엇을 말하는가?]
$\xi = Jg$인 것이 정확히 $\xi = Jf$이고 $f = g$인 연속함수 $f$가 있을 때라는 당연한 말입니다. (i)의 증명은 $\mu$로 나누지 않으므로 $\mu = 0$을 빼지 않아도 됩니다.
:::

:::check[(7)의 (iii)에서 모든 $\lambda_e$가 $1$이고 $E$가 무한집합일 수 있는가?]
없습니다. (ii)에 의해 $\sum_{e \in E} |\lambda_e|^2$은 유한한 수이므로, $|\lambda_e| \ge 1$인 $e$는 유한 개입니다. (iii)의 고른 수렴은 $|c(e)|^2$의 합이 유한하다는 것과 (i)의 합이 $x$와 상관없는 수 이하라는 것을 함께 써서 얻습니다.
:::
