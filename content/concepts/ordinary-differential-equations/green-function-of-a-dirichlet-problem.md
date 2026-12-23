---
title: 디리클레 경계값 문제의 그린 함수
title_en: Green Function of a Dirichlet Boundary Value Problem
aliases: [그린 함수, 디리클레 조건, 디리클레 경계조건, 디리클레 경계값 문제, Green function, Green's function, Dirichlet boundary condition]
kind: theorem
field: ordinary-differential-equations
msc: ["34B05", "34B27", "34B24"]
level: undergrad
summary: 양 끝에서 0 인 함수에 대한 2계 방정식 −f″ + qf = g 를 다룬다. 해가 많아야 하나이면 모든 연속함수 g 에 대하여 해가 있고, 그 해를 연속이고 대칭인 함수 G 와 g 의 곱의 적분으로 쓴다. 양 끝에서 0 이라는 조건이 주는 대칭성과, q 의 최솟값 이하인 수를 q 에서 빼면 해가 많아야 하나라는 것도 증명한다.
requires: [normed-space, space-of-bounded-functions-is-banach, normed-space-examples, higher-derivative, oriented-integral, derivative-of-complex-valued-function, integral-of-complex-valued-function, extreme-value-theorem, rules-for-higher-derivatives-of-real-functions, continuity-of-complex-operations, span-and-independence-over-a-field, linear-maps-over-a-field, integration-by-parts, complex-valued-products-and-integration-by-parts, properties-of-integral-of-complex-valued-function, complex-conjugate, fundamental-theorem-of-calculus-first-form, linear-equation-of-order-n, dimension-over-a-field, wronskian, absolute-value, continuous-function-on-a-rectangle, composition-of-continuous-maps, continuity-agrees-with-analysis, linearity-of-the-integral, fundamental-theorem-of-calculus-second-form, hyperbolic-cosine-and-sine, derivatives-of-cosine-and-sine, periodicity-of-trigonometric-functions]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "4.5 Intermezzo: Sturm-Liouville theory, 4.5.1 (pp.110–113), Lemma 4.2, Lemma 4.3 (p.111), Lemma 4.4 (pp.112–113); 4.5.2.1 (pp.113–115), Proposition 4.5, Corollary 4.5 (p.114); 4.5.2.2 (p.115)"
    checked: original
    note: "출처는 α₀y(a) + α₁y′(a) = 0 = β₀y(b) + β₁y′(b) 꼴의 경계조건을 다루고, 이 항목은 그 가운데 α₁ = β₁ = 0 인 경우이다. 출처의 F 와 D 가 이 항목의 C_Dir 과 𝖠_q 이다. Lemma 4.2 가 초깃값과 해의 대응으로 (4)의 바탕이고, Lemma 4.3 은 (2)의 (i)을 적분하기 전의 꼴이며 켤레가 없다. Lemma 4.4 와 Proposition 4.5 가 (6)과 (7)이고, Corollary 4.5 가 전단사라는 말이다. p.113 에 λ 에 속하는 해의 공간의 차원이 1 이하라는 것이 있다. 식 (4.5.8)의 적분에는 f(t) 가 적혀 있지 않다. Lemma 4.4 의 증명은 해를 두 함수로 나누어 따로 두 번 미분하고 그 식에 (uvf)′ 이 나온다. 이 항목은 한 번 미분하면 f 가 든 두 항이 서로 지워진다는 것을 써서 연속함수에 대하여 증명한다. p.113 의 예는 D(y) = −y″ + y 로 적고 D(sin x) = 0 이라 하는데, 이 D 에서는 D(sin x) = 2 sin x 이고 −y″ − y 이면 0 이다. 반례 '단사가 아닌 경우'가 이 뒤의 식이고 같은 구간 [0, π] 이다. 출처는 이어서 y(0) = y(π/2) = 0 이면 단사라고 하고, 예시 'q가 음수여도 단사인 경우'는 뒤의 식을 [0, 1] 에서 본 것이다. p.115 는 q 에서 μ 를 빼서 단사인 경우로 옮기는데, (8)이 그 일을 한다."
  - ref: teschl-ode-dynamical-systems
    loc: "5.4 Regular Sturm–Liouville problems, 식 (5.52)–(5.58) (pp.155–157), 식 (5.59)–(5.62), Lemma 5.9, 식 (5.65), (5.66) (pp.157–158), 식 (5.67)–(5.69) (p.159), 식 (5.73) (p.161), Lemma 5.12 (p.162), Example (pp.163–164)"
    checked: original
    note: "p.156 이 u(a) = 0 을 'Dirichlet boundary condition at a' 라 부르고, p.158 이 식 (5.65)의 G(z, x, t) 를 'Green function of L' 이라 부른다. 식 (5.56)의 Lagrange identity 와 (5.58)이 (2)이고, Lemma 5.9 가 (5)에 해당한다. 출처는 복소수 z 에 대한 L − z 를 다루고 경계조건도 더 일반적이다. 식 (5.62)에서 α = 0 이면 u_a 가 이 항목의 h_a 이다. 식 (5.67)과 (5.68)이 (7)이고, 출처는 뒤의 것을 부분적분으로 계산해 보이며 이 항목은 단사라는 가정에서 끌어낸다. 식 (5.73)과 Lemma 5.12 의 min q ≤ E₀ 이 (2)의 (iii)과 (3)에 해당한다. 이 항목의 부등호는 순부등호이다. 출처의 내적은 첫째 자리에 켤레를 붙인다. pp.163–164 의 Example 은 [0, 1] 에서 q = 0 인 경우의 고유함수를 다루고, 예시 'q = 0'과 같은 L 이다."
  - ref: lebl-diffyqs
    loc: "4.1.1 Boundary value problems, Example 4.1.1 (p.189); 4.1.4 Fredholm alternative, Theorem 4.1.2 (p.194); 5.1.3 Fredholm alternative, Theorem 5.1.3 (p.278)"
    checked: original
    note: "version 6.12 의 PDF 로 확인한 쪽수이다. Theorem 4.1.2 는 x″ + λx = 0, x(a) = x(b) = 0 이 0 이 아닌 해를 갖거나, 모든 연속함수 f 에 대하여 x″ + λx = f 가 같은 조건으로 하나뿐인 해를 갖거나 가운데 정확히 하나가 성립한다는 정리이다. Theorem 5.1.3 은 같은 양자택일을 정칙 스투름–리우빌 문제에서 말한다. (5)와 (7)은 q 가 상수가 아닐 때까지 같은 결론을 준다. 출처는 증명을 적지 않는다. p.194 는 λ 가 고윳값이면 해가 없을 수 있고 있어도 하나가 아니라고 말하며, (9)가 그 경우를 다룬다. Example 4.1.1 은 [0, π] 에서 λ = 1 인 경우로, 반례 '단사가 아닌 경우'와 같은 방정식이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$는 [[normed-space|노름공간]]의 것이다. $a < b$는 실수이고, $C([a, b], \mathbb{K})$는 [[space-of-bounded-functions-is-banach|유계 함수의 공간]]의 것, 그 위의 내적 $\langle f, g \rangle = \int_a^b f(t)\,\overline{g(t)}\,dt$와 노름 $\lVert f \rVert$는 [[normed-space-examples|노름공간의 예]]의 (1)의 (ii)의 것이다. 실함수의 도함수와 적분에 관한 말은 [[higher-derivative|고계 도함수]]와 [[oriented-integral|방향 있는 적분]], 복소수값 함수의 것은 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]과 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이다. $q : [a, b] \to \mathbb{R}$는 연속함수이고, 그 최솟값([[extreme-value-theorem|최대·최소 정리]]의 (2))을 $\min q$로 쓴다. 실수 $\mu$에 대하여 $q - \mu$는 $x$에서의 값이 $q(x) - \mu$인 연속함수이다. 실함수를 $\mathbb{K}$-값 함수가 올 자리에 쓰면 그 값을 스칼라의 약속대로 $\mathbb{K}$의 원소로 읽는다.

**두 번 연속미분가능.** 함수 $f : [a, b] \to \mathbb{K}$가 두 번 연속미분가능하다는 것은, $\mathbb{K} = \mathbb{R}$이면 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 뜻으로 $2$번 연속미분가능하다는 것이고, $\mathbb{K} = \mathbb{C}$이면 $\operatorname{Re} f$와 $\operatorname{Im} f$가 둘 다 그렇다는 것이다. $\mathbb{K} = \mathbb{C}$일 때 $f'' = (\operatorname{Re} f)'' + (\operatorname{Im} f)''\, i$로 쓴다. 어느 경우나 $f$와 $f'$은 연속미분가능하고 $f'' = (f')'$이다.

**디리클레 조건.** 두 번 연속미분가능하고 $f(a) = f(b) = 0$인 함수 $f : [a, b] \to \mathbb{K}$ 전체의 집합을 $C_{\mathrm{Dir}}([a, b], \mathbb{K})$로 쓴다. 조건 $f(a) = f(b) = 0$을 **디리클레 조건**(Dirichlet boundary condition)이라 한다. 두 번 연속미분가능한 $f : [a, b] \to \mathbb{K}$에 대하여
$$
\mathsf{A}_q f = -f'' + q f
$$
로 두면 $\mathsf{A}_q f \in C([a, b], \mathbb{K})$이다. $g \in C([a, b], \mathbb{K})$가 주어졌을 때 $\mathsf{A}_q f = g$인 $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$를 찾는 것이 **디리클레 경계값 문제**이고, 그런 $f$를 그 **해**라 한다. $\mathsf{A}_q$**가 디리클레 조건에서 단사**라는 것은 정확히 $\mathsf{A}_q f = 0$인 $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$가 $f = 0$뿐일 때이다.

1. (선형성)
   - (i) $C_{\mathrm{Dir}}([a, b], \mathbb{K})$는 $C([a, b], \mathbb{K})$의 부분공간이고, $\mathsf{A}_q$는 이 부분공간에서 $C([a, b], \mathbb{K})$로 가는 선형사상이다. 실수 $\mu$와 두 번 연속미분가능한 $f$에 대하여 $\mathsf{A}_{q - \mu} f = \mathsf{A}_q f - \mu f$이다.
   - (ii) $\mathbb{K} = \mathbb{C}$이고 $f : [a, b] \to \mathbb{C}$가 두 번 연속미분가능하면 $\operatorname{Re}(\mathsf{A}_q f) = \mathsf{A}_q(\operatorname{Re} f)$이고 $\operatorname{Im}(\mathsf{A}_q f) = \mathsf{A}_q(\operatorname{Im} f)$이다.
2. (대칭성) $f, g : [a, b] \to \mathbb{K}$가 두 번 연속미분가능하다고 하자.
   - (i) (경계의 항) $[a, b]$ 위의 함수 $B = f\,\overline{g'} - f'\,\overline{g}$에 대하여
     $$
     \begin{aligned}
     &\langle \mathsf{A}_q f, g \rangle - \langle f, \mathsf{A}_q g \rangle \\
     &\quad = B(b) - B(a)
     \end{aligned}
     $$
     이다.
   - (ii) $f, g \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$이면
     $$
     \begin{aligned}
     &\langle \mathsf{A}_q f, g \rangle = \langle f, \mathsf{A}_q g \rangle \\
     &\quad = \int_a^b \bigl(f'\,\overline{g'} + q f\,\overline{g}\bigr)
     \end{aligned}
     $$
     이다.
   - (iii) $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$이면
     $$
     \begin{aligned}
     &\langle \mathsf{A}_q f, f \rangle \\
     &\quad = \int_a^b \bigl(|f'|^2 + q\,|f|^2\bigr)
     \end{aligned}
     $$
     이고, 이 수는 실수이며 $\min q \cdot \lVert f \rVert^2$ 이상이다. $f \ne 0$이면 $\min q \cdot \lVert f \rVert^2$보다 크다.
3. (단사일 조건)
   - (i) $\lambda \in \mathbb{K}$이고 $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$가 $f \ne 0$, $\mathsf{A}_q f = \lambda f$를 만족하면, $\lambda$는 실수이고 $\min q < \lambda$이다.
   - (ii) $\mu$가 $\mu \le \min q$인 실수이면 $\mathsf{A}_{q - \mu}$는 디리클레 조건에서 단사이다.
4. (한 점의 초깃값)
   - (i) $c \in [a, b]$, $\alpha, \beta \in \mathbb{K}$, $g \in C([a, b], \mathbb{K})$이면, $\mathsf{A}_q f = g$이고 $f(c) = \alpha$, $f'(c) = \beta$인 두 번 연속미분가능한 $f : [a, b] \to \mathbb{K}$가 정확히 하나 있다. 특히 $\mathsf{A}_q f = 0$이고 $f(c) = f'(c) = 0$이면 $f = 0$이다. $\alpha$, $\beta$와 $g$의 값이 모두 실수이면 $f$의 값도 모두 실수이다.
   - (ii) $\lambda \in \mathbb{K}$이면 $\mathsf{A}_q f = \lambda f$인 $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$ 전체는 차원이 $1$ 이하인 부분공간이다. 그 원소 $f$가 $f \ne 0$이면 $f'(a) \ne 0$이고 $f'(b) \ne 0$이다. $0$이 아닌 원소가 있으면 $h'(a) = 1$인 원소 $h$가 정확히 하나 있고, $h$의 값은 모두 실수이다.
5. (양 끝에서 시작한 두 해) (4)의 (i)에 의해 $\mathsf{A}_q h_a = \mathsf{A}_q h_b = 0$이고
   $$
   \begin{aligned}
   h_a(a) &= 0, & h_a'(a) &= 1, \\
   h_b(b) &= 0, & h_b'(b) &= -1
   \end{aligned}
   $$
   인 두 번 연속미분가능한 실함수 $h_a, h_b : [a, b] \to \mathbb{R}$가 하나씩 있다. 모든 $x \in [a, b]$에서
   $$
   \begin{aligned}
   &h_a'(x)\,h_b(x) - h_a(x)\,h_b'(x) \\
   &\quad = h_a(b) = h_b(a)
   \end{aligned}
   $$
   이다. $\mathsf{A}_q$가 디리클레 조건에서 단사인 것은 정확히 $h_a(b) \ne 0$일 때이다. 따라서 이 조건은 $\mathbb{K} = \mathbb{R}$에서나 $\mathbb{K} = \mathbb{C}$에서나 같다.

(6), (7)에서 $\mathsf{A}_q$는 디리클레 조건에서 단사이다. 이때 $x, t \in [a, b]$에서의 값이
$$
\begin{aligned}
&G_q(x, t) = h_a(b)^{-1} \\
&\quad \cdot h_a(\min\{x, t\})\,h_b(\max\{x, t\})
\end{aligned}
$$
인 함수 $G_q : [a, b] \times [a, b] \to \mathbb{R}$를 $q$에 대한 디리클레 경계값 문제의 **그린 함수**(Green function)라 한다.

6. (그린 함수의 성질)
   - (i) $G_q$는 $[a, b] \times [a, b]$ 위의 연속함수이고 값이 실수이며, 모든 $x, t$에서 $G_q(x, t) = G_q(t, x)$이다. $G_q(a, t) = G_q(b, t) = 0$이다.
   - (ii) (도함수의 뜀) $a < t < b$라 하자. $x$에서의 값이 $G_q(x, t)$인 함수를 $[a, t]$로 제한한 것과 $[t, b]$로 제한한 것은 각각 두 번 연속미분가능하고, 그 이계도함수의 $x$에서의 값은 $q(x)\,G_q(x, t)$이다. 뒤의 것의 $t$에서의 미분계수에서 앞의 것의 $t$에서의 미분계수를 뺀 값은 $-1$이다.
7. (해의 식)
   - (i) 모든 $g \in C([a, b], \mathbb{K})$에 대하여 디리클레 경계값 문제 $\mathsf{A}_q f = g$의 해 $f$가 정확히 하나 있고, 모든 $x \in [a, b]$에서
     $$
     f(x) = \int_a^b G_q(x, t)\,g(t)\,dt
     $$
     이다.
   - (ii) 모든 $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$와 $x \in [a, b]$에서
     $$
     \begin{aligned}
     &f(x) \\
     &= \int_a^b G_q(x, t)\,(\mathsf{A}_q f)(t)\,dt
     \end{aligned}
     $$
     이다. 곧 $\mathsf{A}_q : C_{\mathrm{Dir}}([a, b], \mathbb{K}) \to C([a, b], \mathbb{K})$는 전단사이고, 역함수는 $g$를 (i)의 $f$로 보낸다.
8. ($q$를 옮기기) $\mu$가 실수이고 $\mathsf{A}_{q - \mu}$가 디리클레 조건에서 단사라 하자. (3)의 (ii)에 의해 $\mu \le \min q$이면 그렇다. $f \in C([a, b], \mathbb{K})$라 하자.
   - (i) $\lambda \in \mathbb{K}$에 대하여, $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$이고 $\mathsf{A}_q f = \lambda f$인 것은 정확히 모든 $x \in [a, b]$에서
     $$
     \begin{aligned}
     &f(x) = (\lambda - \mu) \\
     &\quad \cdot \int_a^b G_{q - \mu}(x, t)\,f(t)\,dt
     \end{aligned}
     $$
     일 때이다. 이때 $f \ne 0$이면 $\lambda \ne \mu$이다.
   - (ii) $\kappa \in \mathbb{K}$이고 모든 $x \in [a, b]$에서 $\int_a^b G_{q - \mu}(x, t)\,f(t)\,dt = \kappa f(x)$이면, $\kappa = 0$일 때는 $f = 0$이고, $\kappa \ne 0$일 때는 $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$이며 $\mathsf{A}_q f = (\mu + \kappa^{-1}) f$이다.
9. (단사가 아닐 때) $\mathsf{A}_q$가 디리클레 조건에서 단사가 아니라 하자. $g \in C([a, b], \mathbb{K})$에 대하여 $\mathsf{A}_q f = g$의 해가 $C_{\mathrm{Dir}}([a, b], \mathbb{K})$에 있는 것은 정확히 $\int_a^b g\,h_a = 0$일 때이다. 이때 $f$가 해이면 해 전체는 $\{f + \alpha h_a : \alpha \in \mathbb{K}\}$이다.
:::

:::english
The convention on scalars $\mathbb{K}$ is as in the entry on normed spaces. Let $a < b$ be real numbers. $C([a, b], \mathbb{K})$ is as in the entry on spaces of bounded functions, and the inner product $\langle f, g \rangle = \int_a^b f(t)\,\overline{g(t)}\,dt$ on it and the norm $\lVert f \rVert$ are as in part (ii) of (1) of the entry on examples of normed spaces. Terms about derivatives and integrals of real-valued functions are as in the entries on higher derivatives and oriented integrals, and those for complex-valued functions are as in the entries on the derivative and the integral of complex-valued functions of a real variable. $q : [a, b] \to \mathbb{R}$ is a continuous function, and its minimum value (part (2) of the extreme value theorem) is written $\min q$. For a real number $\mu$, $q - \mu$ is the continuous function whose value at $x$ is $q(x) - \mu$. When a real-valued function is used where a $\mathbb{K}$-valued function is expected, its values are read as elements of $\mathbb{K}$ by the convention on scalars.

**Twice continuously differentiable.** A function $f : [a, b] \to \mathbb{K}$ is twice continuously differentiable if, for $\mathbb{K} = \mathbb{R}$, it is $2$ times continuously differentiable in the sense of the entry on rules for higher derivatives of real functions, and, for $\mathbb{K} = \mathbb{C}$, both $\operatorname{Re} f$ and $\operatorname{Im} f$ are. When $\mathbb{K} = \mathbb{C}$ we write $f'' = (\operatorname{Re} f)'' + (\operatorname{Im} f)''\, i$. In either case $f$ and $f'$ are continuously differentiable and $f'' = (f')'$.

**Dirichlet condition.** The set of all twice continuously differentiable functions $f : [a, b] \to \mathbb{K}$ with $f(a) = f(b) = 0$ is written $C_{\mathrm{Dir}}([a, b], \mathbb{K})$. The condition $f(a) = f(b) = 0$ is called the **Dirichlet boundary condition**. For a twice continuously differentiable $f : [a, b] \to \mathbb{K}$ put
$$
\mathsf{A}_q f = -f'' + q f;
$$
then $\mathsf{A}_q f \in C([a, b], \mathbb{K})$. Given $g \in C([a, b], \mathbb{K})$, finding $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$ with $\mathsf{A}_q f = g$ is the **Dirichlet boundary value problem**, and such an $f$ is called a **solution** of it. We say that $\mathsf{A}_q$ **is injective under the Dirichlet condition** exactly when $f = 0$ is the only $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$ with $\mathsf{A}_q f = 0$.

1. (Linearity)
   - (i) $C_{\mathrm{Dir}}([a, b], \mathbb{K})$ is a subspace of $C([a, b], \mathbb{K})$, and $\mathsf{A}_q$ is a linear map from this subspace to $C([a, b], \mathbb{K})$. For a real number $\mu$ and a twice continuously differentiable $f$, $\mathsf{A}_{q - \mu} f = \mathsf{A}_q f - \mu f$.
   - (ii) If $\mathbb{K} = \mathbb{C}$ and $f : [a, b] \to \mathbb{C}$ is twice continuously differentiable, then $\operatorname{Re}(\mathsf{A}_q f) = \mathsf{A}_q(\operatorname{Re} f)$ and $\operatorname{Im}(\mathsf{A}_q f) = \mathsf{A}_q(\operatorname{Im} f)$.
2. (Symmetry) Let $f, g : [a, b] \to \mathbb{K}$ be twice continuously differentiable.
   - (i) (Boundary terms) For the function $B = f\,\overline{g'} - f'\,\overline{g}$ on $[a, b]$,
     $$
     \begin{aligned}
     &\langle \mathsf{A}_q f, g \rangle - \langle f, \mathsf{A}_q g \rangle \\
     &\quad = B(b) - B(a).
     \end{aligned}
     $$
   - (ii) If $f, g \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$, then
     $$
     \begin{aligned}
     &\langle \mathsf{A}_q f, g \rangle = \langle f, \mathsf{A}_q g \rangle \\
     &\quad = \int_a^b \bigl(f'\,\overline{g'} + q f\,\overline{g}\bigr).
     \end{aligned}
     $$
   - (iii) If $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$, then
     $$
     \begin{aligned}
     &\langle \mathsf{A}_q f, f \rangle \\
     &\quad = \int_a^b \bigl(|f'|^2 + q\,|f|^2\bigr),
     \end{aligned}
     $$
     and this number is real and at least $\min q \cdot \lVert f \rVert^2$. If $f \ne 0$, it is greater than $\min q \cdot \lVert f \rVert^2$.
3. (Conditions for injectivity)
   - (i) If $\lambda \in \mathbb{K}$ and $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$ satisfies $f \ne 0$ and $\mathsf{A}_q f = \lambda f$, then $\lambda$ is real and $\min q < \lambda$.
   - (ii) If $\mu$ is a real number with $\mu \le \min q$, then $\mathsf{A}_{q - \mu}$ is injective under the Dirichlet condition.
4. (Initial values at one point)
   - (i) For $c \in [a, b]$, $\alpha, \beta \in \mathbb{K}$ and $g \in C([a, b], \mathbb{K})$, there is exactly one twice continuously differentiable $f : [a, b] \to \mathbb{K}$ with $\mathsf{A}_q f = g$, $f(c) = \alpha$ and $f'(c) = \beta$. In particular, if $\mathsf{A}_q f = 0$ and $f(c) = f'(c) = 0$, then $f = 0$. If $\alpha$, $\beta$ and all values of $g$ are real, then all values of $f$ are real.
   - (ii) For $\lambda \in \mathbb{K}$, the set of all $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$ with $\mathsf{A}_q f = \lambda f$ is a subspace of dimension at most $1$. If an element $f$ of it satisfies $f \ne 0$, then $f'(a) \ne 0$ and $f'(b) \ne 0$. If it has a nonzero element, then it has exactly one element $h$ with $h'(a) = 1$, and all values of $h$ are real.
5. (Two solutions started at the two ends) By part (i) of (4) there is one twice continuously differentiable real-valued function each $h_a, h_b : [a, b] \to \mathbb{R}$ with $\mathsf{A}_q h_a = \mathsf{A}_q h_b = 0$ and
   $$
   \begin{aligned}
   h_a(a) &= 0, & h_a'(a) &= 1, \\
   h_b(b) &= 0, & h_b'(b) &= -1.
   \end{aligned}
   $$
   For every $x \in [a, b]$,
   $$
   \begin{aligned}
   &h_a'(x)\,h_b(x) - h_a(x)\,h_b'(x) \\
   &\quad = h_a(b) = h_b(a).
   \end{aligned}
   $$
   $\mathsf{A}_q$ is injective under the Dirichlet condition exactly when $h_a(b) \ne 0$. Hence this condition is the same for $\mathbb{K} = \mathbb{R}$ and for $\mathbb{K} = \mathbb{C}$.

In (6) and (7), $\mathsf{A}_q$ is injective under the Dirichlet condition. In this case the function $G_q : [a, b] \times [a, b] \to \mathbb{R}$ whose value at $x, t \in [a, b]$ is
$$
\begin{aligned}
&G_q(x, t) = h_a(b)^{-1} \\
&\quad \cdot h_a(\min\{x, t\})\,h_b(\max\{x, t\})
\end{aligned}
$$
is called the **Green function** of the Dirichlet boundary value problem for $q$.

6. (Properties of the Green function)
   - (i) $G_q$ is a continuous function on $[a, b] \times [a, b]$ with real values, and $G_q(x, t) = G_q(t, x)$ for all $x, t$. Also $G_q(a, t) = G_q(b, t) = 0$.
   - (ii) (Jump of the derivative) Let $a < t < b$. The restrictions to $[a, t]$ and to $[t, b]$ of the function whose value at $x$ is $G_q(x, t)$ are each twice continuously differentiable, and the value at $x$ of their second derivative is $q(x)\,G_q(x, t)$. The derivative at $t$ of the latter minus the derivative at $t$ of the former is $-1$.
7. (Formula for the solution)
   - (i) For every $g \in C([a, b], \mathbb{K})$ the Dirichlet boundary value problem $\mathsf{A}_q f = g$ has exactly one solution $f$, and for every $x \in [a, b]$
     $$
     f(x) = \int_a^b G_q(x, t)\,g(t)\,dt.
     $$
   - (ii) For every $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$ and $x \in [a, b]$,
     $$
     \begin{aligned}
     &f(x) \\
     &= \int_a^b G_q(x, t)\,(\mathsf{A}_q f)(t)\,dt.
     \end{aligned}
     $$
     That is, $\mathsf{A}_q : C_{\mathrm{Dir}}([a, b], \mathbb{K}) \to C([a, b], \mathbb{K})$ is a bijection, and its inverse sends $g$ to the $f$ of (i).
8. (Shifting $q$) Let $\mu$ be a real number such that $\mathsf{A}_{q - \mu}$ is injective under the Dirichlet condition. By part (ii) of (3) this is so if $\mu \le \min q$. Let $f \in C([a, b], \mathbb{K})$.
   - (i) For $\lambda \in \mathbb{K}$, we have $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$ and $\mathsf{A}_q f = \lambda f$ exactly when for every $x \in [a, b]$
     $$
     \begin{aligned}
     &f(x) = (\lambda - \mu) \\
     &\quad \cdot \int_a^b G_{q - \mu}(x, t)\,f(t)\,dt.
     \end{aligned}
     $$
     In this case, if $f \ne 0$, then $\lambda \ne \mu$.
   - (ii) If $\kappa \in \mathbb{K}$ and $\int_a^b G_{q - \mu}(x, t)\,f(t)\,dt = \kappa f(x)$ for every $x \in [a, b]$, then $f = 0$ when $\kappa = 0$, and when $\kappa \ne 0$ we have $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$ and $\mathsf{A}_q f = (\mu + \kappa^{-1}) f$.
9. (When it is not injective) Suppose that $\mathsf{A}_q$ is not injective under the Dirichlet condition. For $g \in C([a, b], \mathbb{K})$, the equation $\mathsf{A}_q f = g$ has a solution in $C_{\mathrm{Dir}}([a, b], \mathbb{K})$ exactly when $\int_a^b g\,h_a = 0$. In this case, if $f$ is a solution, the set of all solutions is $\{f + \alpha h_a : \alpha \in \mathbb{K}\}$.
:::

## 직관

2계 방정식의 해는 한 점에서 값과 기울기를 주면 하나로 정해집니다. 여기서는 두 조건을 한 점에 몰아 주지 않고 양 끝에 하나씩 나누어 줍니다. 줄의 양 끝을 못으로 박아 둔 모습입니다. 이렇게 나누어 주면 해가 없을 수도 있고 여럿일 수도 있어서, 언제 하나로 정해지는지를 먼저 물어야 합니다.

판정에는 해 하나면 충분합니다. 방정식 $\mathsf{A}_q f = 0$의 해를 왼쪽 끝에서 값 $0$, 기울기 $1$로 출발시킨 것이 $h_a$입니다. $h_a$가 오른쪽 끝에 닿았을 때 값이 $0$이 아니면, 양 끝에서 $0$이면서 $\mathsf{A}_q f = 0$인 함수는 $0$뿐입니다. 이때는 어떤 연속함수 $g$를 주어도 $\mathsf{A}_q f = g$의 해가 하나씩 있습니다.

그 해를 적는 것이 그린 함수입니다. 점 $t$를 고정하면 $G_q(x, t)$는 $t$의 왼쪽에서는 $h_a$의 상수배, 오른쪽에서는 $h_b$의 상수배이고, $t$에서 이어지되 기울기가 $1$만큼 줄어듭니다. $t$ 한 곳을 크기 $1$로 눌렀을 때 줄이 휘는 모양이라고 생각하면 됩니다. 힘 $g$가 여러 곳에 퍼져 있으면 각 점의 모양에 $g(t)$를 곱해 더하는데, 그 더하기가 (7)의 적분입니다.

가정은 저마다 다른 곳에 쓰입니다. 양 끝에서 $0$이라는 조건은 부분적분에서 나오는 경계의 항을 없앱니다. $q$가 실숫값이라는 것은 $\mathsf{A}_q$를 내적의 다른 자리로 옮길 때 $q$에 켤레가 생기지 않게 합니다. 단사라는 가정은 나누는 수 $h_a(b)$가 $0$이 아니라는 말입니다.

(8)은 미분방정식 $\mathsf{A}_q f = \lambda f$를 적분의 등식으로 바꿉니다. 미분방정식은 두 번 미분할 수 있는 함수에만 뜻이 있지만, 적분의 등식은 연속함수이기만 하면 뜻이 있습니다. 그리고 등식이 성립하면 $f$는 저절로 두 번 연속미분가능합니다. $\mathsf{A}_q$가 단사가 아니어도 $q$에서 작은 수 $\mu$를 빼면 단사가 되므로 이 방법은 언제나 쓸 수 있습니다.

## 증명

:::idea
(2)는 부분적분이고, (3)은 (2)의 (iii)에서 바로 나온다. (4)는 $n$계 선형 방정식의 존재와 유일성을 $n = 2$에서 실수부와 허수부에 쓴 것이다. (7)에서는 적분을 $t = x$에서 둘로 나눈다. 한 번 미분하면 $g$가 든 두 항이 서로 지워지고, 두 번 미분하면 론스키안이 상수라는 것 때문에 $-g$가 남는다.
:::

:::hint
$f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$이고 $\mathsf{A}_q f = \lambda f$이면 $\lambda \lVert f \rVert^2$을 (2)의 (iii)으로 계산해 보라.
:::

:::hint
$\mathsf{A}_q f = 0$이고 $f(a) = 0$인 $f$는 모두 $h_a$의 상수배이다. 상수는 $f'(a)$이다.
:::

:::hint
(9)에서는 $a$에서 값과 미분계수가 모두 $0$인 해를 잡고, 그것과 $h_a$에 (2)의 (i)을 써서 $b$에서의 값을 읽어라.
:::

:::proof
$\mathbb{K} = \mathbb{C}$일 때 함수의 실수부와 허수부, 켤레는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 것이다.

**(1).** 두 번 연속미분가능한 함수의 합과 실수배는 실함수의 고계 도함수의 규칙의 (2)에 의해 두 번 연속미분가능하고, 이계도함수는 고계 도함수의 (6)에 의해 합과 실수배로 간다. $\mathbb{K} = \mathbb{C}$이고 $\alpha = \alpha_1 + \alpha_2 i$($\alpha_1$, $\alpha_2$는 실수)이면 $\alpha f$의 실수부는 $\alpha_1 \operatorname{Re} f - \alpha_2 \operatorname{Im} f$, 허수부는 $\alpha_1 \operatorname{Im} f + \alpha_2 \operatorname{Re} f$이므로 $\alpha f$도 두 번 연속미분가능하고 $(\alpha f)'' = \alpha f''$이다. 양 끝에서 $0$이라는 조건은 합과 스칼라배에서 지켜지고 값이 $0$인 상수함수도 그 조건을 만족한다. 따라서 $C_{\mathrm{Dir}}([a, b], \mathbb{K})$는 [[span-and-independence-over-a-field|부분공간]]이고 $\mathsf{A}_q$는 그 위에서 [[linear-maps-over-a-field|선형사상]]이다. $\mathsf{A}_{q-\mu} f = -f'' + (q - \mu) f = \mathsf{A}_q f - \mu f$이다. (ii)는 $q$의 값이 실수여서 $\operatorname{Re}(qf) = q \operatorname{Re} f$이고 $\operatorname{Im}(qf) = q \operatorname{Im} f$이기 때문이다.

**(2).** $G = f'$과 $H = \overline{g}$는 연속미분가능하고, 켤레는 허수부의 부호만 바꾸므로 $\overline{g}{}' = \overline{g'}$이다. 부분적분([[integration-by-parts|실함수의 부분적분]]의 (1), $\mathbb{K} = \mathbb{C}$이면 [[complex-valued-products-and-integration-by-parts|복소수값 함수의 곱과 부분적분]]의 (5))에 의해
$$
\begin{aligned}
\int_a^b f''\,\overline{g} &= f'(b)\,\overline{g(b)} - f'(a)\,\overline{g(a)} \\
&\quad - \int_a^b f'\,\overline{g'}
\end{aligned}
$$
이다. $Q(f, g) = \int_a^b (f'\,\overline{g'} + qf\,\overline{g})$로 두면
$$
\begin{aligned}
&\langle \mathsf{A}_q f, g \rangle = Q(f, g) \\
&\quad - f'(b)\,\overline{g(b)} + f'(a)\,\overline{g(a)}
\end{aligned}
$$
이다. 이것을 (가)라 부른다. (가)에서 $f$와 $g$를 바꾸고 켤레를 취하자. $q$의 값이 실수이고 적분의 켤레는 켤레의 적분이므로([[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (1)) $\overline{Q(g, f)} = Q(f, g)$이고, $\overline{\langle \mathsf{A}_q g, f \rangle} = \langle f, \mathsf{A}_q g \rangle$이므로
$$
\begin{aligned}
&\langle f, \mathsf{A}_q g \rangle = Q(f, g) \\
&\quad - f(b)\,\overline{g'(b)} + f(a)\,\overline{g'(a)}
\end{aligned}
$$
이다. (가)에서 이 식을 빼면 (i)이다. $f$, $g$가 디리클레 조건을 만족하면 두 식의 경계의 항이 모두 $0$이므로 (ii)이다.

(iii)의 등식은 (ii)에서 $g = f$로 두고 $f'\,\overline{f'} = |f'|^2$, $f\,\overline{f} = |f|^2$을 쓴 것이다([[complex-conjugate|켤레복소수]]의 (5)). 오른쪽은 실함수의 적분이므로 실수이다. $[a, b]$에서 $q\,|f|^2 - \min q \cdot |f|^2$은 $0$ 이상인 연속함수이고 그 적분은 $0$ 이상이다. 따라서
$$
\begin{aligned}
&\langle \mathsf{A}_q f, f \rangle \\
&\quad \ge \int_a^b |f'|^2 + \min q \cdot \lVert f \rVert^2
\end{aligned}
$$
이다. $f \ne 0$이라 하자. $\int_a^b |f'|^2 = 0$이면 $|f'|^2$이 $0$ 이상인 연속함수이므로 복소수값 함수의 적분의 성질의 (5)에 의해 $f' = 0$이고, $f$는 상수함수이다([[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)를 $f$에, $\mathbb{K} = \mathbb{C}$이면 $\operatorname{Re} f$와 $\operatorname{Im} f$에 쓴다). $f(a) = 0$이므로 $f = 0$이 되어 어긋난다. 따라서 $\int_a^b |f'|^2 > 0$이고 부등식은 순부등식이다.

**(3).** (i) $\lambda \lVert f \rVert^2 = \langle \lambda f, f \rangle = \langle \mathsf{A}_q f, f \rangle$이고, $f \ne 0$이므로 $\lVert f \rVert^2 > 0$이다. (2)의 (iii)에 의해 오른쪽은 실수이므로 $\lambda$는 실수이다. 또 오른쪽은 $\min q \cdot \lVert f \rVert^2$보다 크므로 $\min q < \lambda$이다. (ii) $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$이고 $\mathsf{A}_{q-\mu} f = 0$이면 (1)에 의해 $\mathsf{A}_q f = \mu f$이다. $f \ne 0$이면 (i)에 의해 $\min q < \mu$가 되어 $\mu \le \min q$와 어긋난다.

**(4).** (i) 먼저 $\mathbb{K} = \mathbb{R}$이라 하자. $\mathsf{A}_q f = g$는 $f'' - q f = -g$, 곧 계수가 $a_0 = -q$, $a_1 = 0$이고 오른쪽이 $-g$인 $2$계 선형 방정식이다. [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 (3)의 (i)에 의해 $[a, b]$ 위에서 $f(c) = \alpha$, $f'(c) = \beta$인 해가 정확히 하나 있다. 그 항목의 해는 두 번 미분가능한 함수이고, 같은 항목의 (6)에 의해 $f''$은 연속이므로 $f$는 두 번 연속미분가능하다. $\mathbb{K} = \mathbb{C}$이면 (1)의 (ii)에 의해 $f$가 조건을 만족하는 것은 $\operatorname{Re} f$가 $\operatorname{Re} g$, $\operatorname{Re} \alpha$, $\operatorname{Re} \beta$에 대한 조건을, $\operatorname{Im} f$가 $\operatorname{Im} g$, $\operatorname{Im} \alpha$, $\operatorname{Im} \beta$에 대한 조건을 만족하는 것과 같다. 두 실함수가 하나씩 있으므로 $f$도 정확히 하나 있다. $g$, $\alpha$, $\beta$가 모두 실수이면 $\operatorname{Im} f$는 오른쪽과 초깃값이 모두 $0$인 문제의 하나뿐인 해, 곧 $0$이다. $g = 0$, $\alpha = \beta = 0$이면 값이 $0$인 상수함수가 해이므로 $f = 0$이다.

(ii) 이 집합을 $E$라 하자. (1)에 의해 $E$는 부분공간이다. $E = \{0\}$이면 차원은 $0$이다. $E$에 $0$이 아닌 원소가 있다고 하자. (3)의 (i)에 의해 $\lambda$는 실수이고, $E$의 원소는 $\mathsf{A}_{q - \lambda} f = 0$을 만족한다. $f \in E$이고 $f \ne 0$이면, $f(a) = f(b) = 0$이므로 $q - \lambda$에 대한 (i)에 의해 $f'(a) \ne 0$이고 $f'(b) \ne 0$이다. $q - \lambda$에 대한 (i)에 의해 $\mathsf{A}_{q - \lambda} h = 0$, $h(a) = 0$, $h'(a) = 1$인 $h$가 정확히 하나 있고 그 값은 실수이다. $f \in E$이면 $f$와 $f'(a) h$는 $a$에서 값과 미분계수가 같으므로 (i)에 의해 $f = f'(a) h$이다. $f \ne 0$인 $f \in E$에 이것을 쓰면 $f'(a) \ne 0$이므로 $h = f'(a)^{-1} f \in E$이고, $E = \{\alpha h : \alpha \in \mathbb{K}\}$는 [[dimension-over-a-field|차원]]이 $1$이다.

**(5).** $h_a$와 $h_b$는 $f'' - qf = 0$의 해이다. [[wronskian|론스키안]]의 (5)에 의해 왼쪽의 식은 $-\operatorname{Wr}(h_a, h_b)(x)$이고, 이 방정식에서는 $f'$의 계수가 $0$이므로 같은 항목의 (3)의 (iii)에 의해 상수이다. $x = b$에서의 값은 $h_a'(b) \cdot 0 - h_a(b) \cdot (-1) = h_a(b)$이고, $x = a$에서의 값은 $1 \cdot h_b(a) - 0 \cdot h_b'(a) = h_b(a)$이다.

$h_a(b) = 0$이면 $h_a \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$이고 $h_a'(a) = 1$에서 $h_a \ne 0$이므로 $\mathsf{A}_q$는 단사가 아니다. 거꾸로 $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$, $f \ne 0$, $\mathsf{A}_q f = 0$이면 (4)의 (i)에 의해 $f = f'(a) h_a$이고 $f'(a) \ne 0$이므로, $f(b) = 0$에서 $h_a(b) = 0$이다. $h_a$는 $\mathbb{K}$와 관계없이 정한 실함수이므로 마지막 문장이 나온다.

**(6).** $w = h_a(b)$로 두자. (5)에 의해 $w \ne 0$이다.

(i) $\min\{x, t\} = \frac{1}{2}(x + t - |x - t|)$이고 $\max\{x, t\} = \frac{1}{2}(x + t + |x - t|)$이다. $x \le t$이면 $|x - t| = t - x$이고 $t < x$이면 $|x - t| = x - t$이기 때문이다([[absolute-value|절댓값]]의 (1)). [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (2)에 의해 $(x, t)$에서의 값이 $x - t$인 함수는 연속이고, [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 값이 $|x - t|$인 함수도 연속이다. 따라서 값이 $\min\{x, t\}$인 함수와 $\max\{x, t\}$인 함수는 연속이고 값이 $[a, b]$에 든다. $h_a$, $h_b$와 합성하고 곱하면 $G_q$가 연속이다. 실함수의 연속이 위상공간 사이의 연속과 같다는 것은 [[continuity-agrees-with-analysis|두 연속의 일치]]이다. 값이 실수라는 것은 정의에서 나오고, $x$와 $t$를 바꾸어도 최소와 최대는 같으므로 $G_q(x, t) = G_q(t, x)$이다. $\min\{a, t\} = a$이고 $h_a(a) = 0$이므로 $G_q(a, t) = 0$이며, $\max\{b, t\} = b$이고 $h_b(b) = 0$이므로 $G_q(b, t) = 0$이다.

(ii) $x \in [a, t]$이면 $G_q(x, t) = w^{-1} h_b(t)\,h_a(x)$이고 $x \in [t, b]$이면 $G_q(x, t) = w^{-1} h_a(t)\,h_b(x)$이다. $h_a'' = q h_a$이고 $h_b'' = q h_b$이므로 첫째 문장이 나온다(구간으로 제한한 함수의 도함수는 고계 도함수의 (5)에 의해 도함수의 제한이다). 두 미분계수의 차는
$$
\begin{aligned}
&w^{-1}\bigl(h_a(t)\,h_b'(t) - h_a'(t)\,h_b(t)\bigr) \\
&\quad = w^{-1} \cdot (-w) = -1
\end{aligned}
$$
이다. 여기서 (5)의 등식을 썼다.

**(7).** (i) 해가 많아야 하나라는 것은, $f_1$과 $f_2$가 해이면 $f_1 - f_2 \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$이고 $\mathsf{A}_q(f_1 - f_2) = 0$이라는 것과 단사라는 가정에서 나온다. 이제 식으로 정한 $f$가 해임을 보인다. $G_q$의 값이 실수이므로 $\mathbb{K} = \mathbb{C}$이면 $f$의 실수부와 허수부는 $\operatorname{Re} g$와 $\operatorname{Im} g$에 대한 같은 식이고(복소수값 함수의 적분의 (1)), (1)의 (ii)에 의해 두 실함수에 대하여 보이면 충분하다. 그러므로 $g$를 실함수라 하자. $w = h_a(b)$로 두고, $x \in [a, b]$에서
$$
\begin{aligned}
U(x) &= \int_a^x h_a(t)\,g(t)\,dt, \\
V(x) &= \int_x^b h_b(t)\,g(t)\,dt
\end{aligned}
$$
로 두자. 방향 있는 적분의 (2)에 의해 $f(x)$의 적분은 $a$에서 $x$까지와 $x$에서 $b$까지로 나뉜다. 앞에서는 $t \le x$이므로 $G_q(x, t) = w^{-1} h_a(t)\,h_b(x)$이고 뒤에서는 $x \le t$이므로 $G_q(x, t) = w^{-1} h_a(x)\,h_b(t)$이다. [[linearity-of-the-integral|적분의 선형성]]의 (6)에 의해
$$
\begin{aligned}
f(x) &= w^{-1}\bigl(h_b(x)\,U(x) \\
&\quad + h_a(x)\,V(x)\bigr)
\end{aligned}
$$
이다. $x = a$이거나 $x = b$이면 한쪽 적분이 $0$이고 식은 그대로 성립한다. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $U' = h_a g$이고, $V(x) = V(a) - \int_a^x h_b g$이므로 $V' = -h_b g$이다. $f$를 미분하면 $h_b h_a g$와 $-h_a h_b g$가 지워져
$$
f' = w^{-1}\bigl(h_b' U + h_a' V\bigr)
$$
이다. 오른쪽은 다시 미분가능하고
$$
\begin{aligned}
f'' &= w^{-1}\bigl(h_b'' U + h_a'' V \\
&\quad + (h_b' h_a - h_a' h_b)\,g\bigr) \\
&= q\,w^{-1}\bigl(h_b U + h_a V\bigr) - g \\
&= q f - g
\end{aligned}
$$
이다. 둘째 등호에서 $h_a'' = q h_a$, $h_b'' = q h_b$와 (5)의 등식을 썼다. $f''$은 연속이므로 $f$는 두 번 연속미분가능하고 $\mathsf{A}_q f = g$이다. $U(a) = 0$이고 $h_a(a) = 0$이므로 $f(a) = 0$이며, $V(b) = 0$이고 $h_b(b) = 0$이므로 $f(b) = 0$이다.

(ii) $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$이면 $f$는 $g = \mathsf{A}_q f$에 대한 경계값 문제의 해이고, (i)에 의해 해는 하나뿐이며 그 식으로 주어진다. 전단사라는 것은 (i)을 다시 말한 것이다.

**(8).** (i) $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$이고 $\mathsf{A}_q f = \lambda f$이면 $\mathsf{A}_{q-\mu} f = (\lambda - \mu) f$이고, $q - \mu$에 대한 (7)의 (ii)가 적분의 등식을 준다. 거꾸로 등식이 성립하면 $q - \mu$에 대한 (7)의 (i)을 $g = (\lambda - \mu) f$에 써서 $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$이고 $\mathsf{A}_{q-\mu} f = (\lambda - \mu) f$, 곧 $\mathsf{A}_q f = \lambda f$이다. $\lambda = \mu$이면 등식에서 $f = 0$이다.

(ii) $\kappa = 0$이면 $q - \mu$에 대한 (7)의 (i)에 의해 $g = f$에 대한 해가 값이 $0$인 상수함수이므로 $f = \mathsf{A}_{q-\mu} 0 = 0$이다. $\kappa \ne 0$이면 모든 $x$에서 $f(x) = \kappa^{-1} \int_a^b G_{q-\mu}(x, t)\,f(t)\,dt$이므로 (i)을 $\lambda = \mu + \kappa^{-1}$에 쓴다.

**(9).** (5)에 의해 $h_a(b) = 0$이고 $h_a \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$이다. $f$가 해이면 $h_a$의 값이 실수이므로 (2)의 (ii)에 의해 $\int_a^b g\,h_a = \langle \mathsf{A}_q f, h_a \rangle = \langle f, \mathsf{A}_q h_a \rangle = 0$이다.

거꾸로 $\int_a^b g\,h_a = 0$이라 하자. (4)의 (i)에 의해 $\mathsf{A}_q f = g$이고 $f(a) = f'(a) = 0$인 두 번 연속미분가능한 $f$가 있다. (2)의 (i)을 $f$와 $h_a$에 쓰면, $a$에서의 항은 $0$이고 $h_a(b) = 0$이므로
$$
0 = \int_a^b g\,h_a = f(b)\,h_a'(b)
$$
이다. (4)의 (ii)를 $\lambda = 0$에 쓰면 $h_a'(b) \ne 0$이므로 $f(b) = 0$이고, $f$는 해이다.

$f$가 해일 때 $f_1$이 해인 것은 $f_1 - f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$이고 $\mathsf{A}_q(f_1 - f) = 0$인 것과 같다. (4)의 (ii)의 증명에서처럼 그런 함수는 $h_a$의 상수배이고, $h_a$의 상수배는 모두 그런 함수이다.
:::

## 예시와 반례

:::example[$q = 0$]
$q = 0$이면 $\min q = 0$이므로 (3)의 (ii)에서 $\mu = 0$으로 두어 $\mathsf{A}_0$은 디리클레 조건에서 단사입니다. $\mathsf{A}_0 f = -f''$이므로 $h_a(x) = x - a$, $h_b(x) = b - x$이고 $h_a(b) = b - a$입니다. 따라서
$$
\begin{aligned}
&G_0(x, t) = (b - a)^{-1} \\
&\quad \cdot (\min\{x, t\} - a) \\
&\quad \cdot (b - \max\{x, t\})
\end{aligned}
$$
입니다. $[0, 1]$에서는 $G_0(x, t) = \min\{x, t\}\,(1 - \max\{x, t\})$입니다. $t$를 고정하면 그래프는 $x = 0$과 $x = 1$에서 높이가 $0$이고 $x = t$에서 높이가 $t(1 - t)$인 꺾은선입니다. 기울기는 왼쪽에서 $1 - t$, 오른쪽에서 $-t$이고, 그 차는 $-t - (1 - t) = -1$입니다.

$[0, 1]$에서 $g = 1$이면
$$
\begin{aligned}
f(x) &= (1 - x) \int_0^x t\,dt \\
&\quad + x \int_x^1 (1 - t)\,dt \\
&= \tfrac{1}{2}x^2(1 - x) \\
&\quad + \tfrac{1}{2}x(1 - x)^2 \\
&= \tfrac{1}{2}x(1 - x)
\end{aligned}
$$
입니다. 실제로 $-f'' = 1$이고 $f(0) = f(1) = 0$입니다.
:::

:::example[$q$가 양의 상수]
$k > 0$이고 $q = k^2$이라 합시다. [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (4)에 의해 $\sinh'' = \sinh$이므로
$$
\begin{aligned}
h_a(x) &= k^{-1} \sinh(k(x - a)), \\
h_b(x) &= k^{-1} \sinh(k(b - x))
\end{aligned}
$$
입니다. $h_a(b) = k^{-1} \sinh(k(b - a))$는 양수이고, 그린 함수는
$$
\begin{aligned}
&G_q(x, t) = \bigl(k \sinh(k(b - a))\bigr)^{-1} \\
&\quad \cdot \sinh(k(\min\{x, t\} - a)) \\
&\quad \cdot \sinh(k(b - \max\{x, t\}))
\end{aligned}
$$
입니다.
:::

:::example[$q$가 음수여도 단사인 경우]
$[0, 1]$에서 $q = -1$이라 합시다. $\mathsf{A}_q f = -f'' - f$입니다. $\sin'' = -\sin$이므로([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (2)) $h_a(x) = \sin x$, $h_b(x) = \sin(1 - x)$이고, 같은 항목의 (4)의 (iv)에 의해 $h_a(1) = \sin 1 > 0$입니다. (5)에 의해 $\mathsf{A}_q$는 디리클레 조건에서 단사이고
$$
\begin{aligned}
&G_q(x, t) = (\sin 1)^{-1} \sin(\min\{x, t\}) \\
&\quad \cdot \sin(1 - \max\{x, t\})
\end{aligned}
$$
입니다. 여기서 $\min q = -1 < 0$이므로 (3)의 (ii)에 $\mu = 0$을 넣을 수는 없습니다. (3)의 (ii)는 단사이기 위한 충분조건이고, 정확한 판정은 (5)가 줍니다.
:::

:::counterexample[단사가 아닌 경우]
$[0, \pi]$에서 $q = -1$이라 합시다. $h_a(x) = \sin x$이고 $\sin \pi = 0$이므로([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)) (5)에 의해 $\mathsf{A}_q$는 디리클레 조건에서 단사가 아닙니다. 방정식은 앞의 예시와 같고 구간의 길이만 다릅니다.

(9)로 해가 있는지 봅시다. $g = 1$이면 $\int_0^\pi \sin x\,dx = -\cos \pi + \cos 0 = 2$이므로 $-f'' - f = 1$, $f(0) = f(\pi) = 0$인 해가 없습니다. $g(x) = \sin(2x)$이면 $f(x) = \frac{1}{3}\sin(2x)$가 해입니다. $-f''(x) - f(x) = \frac{4}{3}\sin(2x) - \frac{1}{3}\sin(2x) = \sin(2x)$이기 때문입니다. 이때 모든 $\alpha \in \mathbb{K}$에 대하여 $\frac{1}{3}\sin(2x) + \alpha \sin x$도 해입니다.
:::

:::counterexample[양 끝에서 $0$이 아니면 대칭성이 깨지는 예]
$[0, 1]$에서 $q = 0$이라 하고 $f(x) = x$, $g(x) = x^2$이라 합시다. $\mathsf{A}_0 f = 0$이고 $\mathsf{A}_0 g = -2$이므로
$$
\begin{aligned}
\langle \mathsf{A}_0 f, g \rangle &= 0, \\
\langle f, \mathsf{A}_0 g \rangle &= \int_0^1 (-2x)\,dx = -1
\end{aligned}
$$
입니다. 두 값의 차 $1$은 (2)의 (i)의 경계의 항입니다. $B(x) = x \cdot 2x - 1 \cdot x^2 = x^2$이므로 $B(1) - B(0) = 1$입니다. $f$와 $g$는 $1$에서 값이 $0$이 아니어서 $C_{\mathrm{Dir}}([0, 1], \mathbb{K})$의 원소가 아닙니다.
:::

## 확인 질문

:::check[$[0, 1]$에서 $-f''(x) = x$이고 $f(0) = f(1) = 0$인 $f$를 그린 함수로 구하면 무엇입니까?]
$G_0(x, t) = \min\{x, t\}\,(1 - \max\{x, t\})$이므로
$$
\begin{aligned}
f(x) &= (1 - x) \int_0^x t^2\,dt \\
&\quad + x \int_x^1 (1 - t)\,t\,dt \\
&= \tfrac{1}{3}x^3(1 - x) \\
&\quad + x\bigl(\tfrac{1}{6} - \tfrac{1}{2}x^2 + \tfrac{1}{3}x^3\bigr) \\
&= \tfrac{1}{6}(x - x^3)
\end{aligned}
$$
입니다. 두 번 미분하면 $-f''(x) = x$이고 양 끝에서의 값은 $0$입니다.
:::

:::check[$\mu = \min q$일 때도 $\mathsf{A}_{q - \mu}$는 디리클레 조건에서 단사입니까?]
그렇습니다. (3)의 (ii)는 $\mu \le \min q$를 가정하므로 등호인 경우를 포함합니다. 그 까닭은 (2)의 (iii)의 부등식이 $f \ne 0$에서 순부등식이라는 데 있습니다. $f$가 상수함수이면 $\int_a^b |f'|^2 = 0$이지만, 디리클레 조건을 만족하는 상수함수는 $0$뿐입니다. 예를 들어 $q$가 상수 $c$이면 $\mathsf{A}_{q - c} = \mathsf{A}_0$이고, $-f'' = 0$이면 $f$는 일차함수나 상수함수여서 양 끝에서 $0$이면 $f = 0$입니다.
:::
