---
title: "적분 작용소의 예: 볼테라 작용소와 유한 계수 적분핵"
title_en: "Examples of Integral Operators: the Volterra Operator and Finite-Rank Kernels"
aliases: [볼테라 작용소, 볼테라 연산자, 볼테라 작용소의 노름, 유한 계수 적분핵, 퇴화 핵, Volterra operator, norm of the Volterra operator, degenerate kernel, separable kernel]
kind: theorem
field: functional-analysis
msc: ["47G10", "45D05", "45B05", "47A10"]
level: undergrad
summary: "연속함수를 그 원시함수로 보내는 볼테라 작용소를 완비화한 힐베르트 공간으로 넓힌다. 이 작용소는 콤팩트이고 고윳값이 없으며 스펙트럼은 0뿐이다. 수반작용소와의 곱의 고윳값을 모두 구해 작용소 노름이 구간의 길이의 2/π배임을 보인다. 이어 한 변수 함수의 곱을 더한 적분핵의 방정식을 연립일차방정식으로 바꾼다."
requires: [integral-operator-with-continuous-kernel, square-integral-completion, normed-space, normed-space-examples, space-of-bounded-functions-is-banach, hilbert-space, bounded-linear-operator, space-of-bounded-operators, compact-operator, finite-rank-approximation-of-compact-operators, fredholm-alternative, eigenvalue-of-a-compact-self-adjoint-operator, hilbert-schmidt-operator, hilbert-space-adjoint, self-adjoint-operator, spectrum-of-an-operator, unitary-and-normal-operators, invertible-operators-and-neumann-series, eigenvalue-over-a-field, matrices-and-linear-maps-over-a-field, invertible-matrix-over-a-field, continuous-function-on-a-rectangle, composition-of-continuous-maps, absolute-value, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, integral-of-complex-valued-function, properties-of-integral-of-complex-valued-function, derivative-of-complex-valued-function, additivity-of-the-integral, integration-by-parts, complex-valued-products-and-integration-by-parts, chain-rule, exponential-function, complex-exponential-function, addition-law-of-complex-exponential, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "4.4.3 The Volterra operator, 식 (4.4.3) (p.108), Theorem 4.10 과 증명, 식 (4.4.4), (4.4.5) (p.109)"
    checked: original
    note: "Theorem 4.10 은 구간 [0, 1] 에서 V 가 콤팩트라는 것과 그 상, 고윳값이 없고 스펙트럼이 {0} 이라는 것, V* 의 식과 V*V 의 적분핵 1 − max(x, y) 를 진술한다. (1)의 (i), (2), (3)이 이에 해당한다. 출처는 V 를 제곱이 적분가능한 불연속 핵이 주는 힐베르트–슈미트 작용소로 보아 콤팩트를 얻고, 핵끼리의 적분으로 V*V 를 구한다. 이 항목은 연속함수에서 정하고 완비화로 넓히며, V*V 의 식은 부분적분으로 구하고 콤팩트는 V*V 에서 얻는다. 고윳값이 없다는 것은 출처처럼 F = λF′, F(0) = 0 으로 본다. 출처가 적은 상의 모양은 싣지 않았다."
  - ref: arcozzi-functional-analysis
    loc: "4.2.2 Fredholm Theorem and its consequences, Theorem 4.4 의 증명, 식 (4.2.2) (pp.96–98)"
    checked: original
    note: "출처는 유한 계수 작용소 g(z) 에 대한 방정식 x − g(z)x = u 를 계수의 연립일차방정식과 행렬식으로 푼다. (6)이 같은 계산을 적분핵에서 한 것이다."
  - ref: lebl-basic-analysis-2
    loc: "11.6 Equicontinuity and the Arzelà–Ascoli theorem, 연습문제 Exercise 11.6.4 (p.177)"
    checked: original
    note: "f 를 0 부터 x 까지의 적분으로 보내는 작용소가 고른 노름을 준 C([0, 1], ℂ) 에서 콤팩트임을 보이라는 문제이다. (3)은 완비화 위의 작용소에 대한 것이다."
  - ref: lebl-diffyqs
    loc: "6.3.3 Volterra integral equation (p.311)"
    checked: original
    note: "출처는 x(t) = f(t) + ∫g(t − τ)x(τ)dτ 꼴의 방정식을 볼테라 적분방정식이라 부르고 라플라스 변환으로 푼다. (5)의 방정식은 g 가 상수함수인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$는 [[normed-space|노름공간]]의 것이다. $a < b$는 실수이고, $C([a, b], \mathbb{K})$의 내적 $\langle f, g \rangle = \int_a^b f(t)\,\overline{g(t)}\,dt$는 [[normed-space-examples|노름공간의 예]]의 (1)의 (ii)의 것이다. $\mathbf{L}^2([a, b])$와 $J$는 [[square-integral-completion|적분 내적을 준 연속함수의 공간의 완비화]], 적분핵과 $\mathsf{Op}^{C}_k$, $\mathsf{Op}_k$는 [[integral-operator-with-continuous-kernel|연속인 핵이 주는 적분 작용소]]의 것이다. $\mathscr{L}(X, Y)$와 합성은 [[space-of-bounded-operators|유계 작용소의 공간]], $\lVert \cdot \rVert_{\mathrm{op}}$는 [[bounded-linear-operator|유계 작용소와 작용소 노름]], 수반작용소 $T^*$는 [[hilbert-space-adjoint|힐베르트 공간 사이의 수반작용소]], 스펙트럼 $\operatorname{Sp}$는 [[spectrum-of-an-operator|작용소의 스펙트럼]], 가역은 [[invertible-operators-and-neumann-series|가역인 작용소와 노이만 급수]]의 것이다. 고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이고, $i$는 [[hilbert-space|힐베르트 공간]] $\mathbf{L}^2([a, b])$의 항등함수([[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]])이다. 작용소의 공역으로 쓰는 $C([a, b], \mathbb{K})$에는 [[space-of-bounded-functions-is-banach|고른 노름]]을 준다. $\exp$는 $\mathbb{K} = \mathbb{R}$이면 [[exponential-function|지수함수]], $\mathbb{K} = \mathbb{C}$이면 [[complex-exponential-function|복소 지수함수]]이다. $\cos$, $\sin$은 [[cosine-and-sine|코사인과 사인]], $\pi$는 [[definition-of-pi|원주율]]의 것이다.

1. (볼테라 작용소)
   - (i) 모든 $f \in C([a, b], \mathbb{K})$와 $x \in [a, b]$에서
     $$
     (\mathsf{V}^{C} Jf)(x) = \int_a^x f(t)\,dt
     $$
     인 $\mathsf{V}^{C} \in \mathscr{L}(\mathbf{L}^2([a, b]), C([a, b], \mathbb{K}))$가 정확히 하나 있다. 모든 $\xi \in \mathbf{L}^2([a, b])$와 $x$에서 $|(\mathsf{V}^{C} \xi)(x)| \le \sqrt{x - a}\; \lVert \xi \rVert$이고, $\lVert \mathsf{V}^{C} \rVert_{\mathrm{op}} = \sqrt{b - a}$이다. $\mathsf{V} = J\,\mathsf{V}^{C} \in \mathscr{L}(\mathbf{L}^2([a, b]))$를 **볼테라 작용소**(Volterra operator)라 한다.
   - (ii) $\mathsf{V} = \mathsf{Op}_k$인 연속인 적분핵 $k$는 없다.
2. (수반작용소) $g \in C([a, b], \mathbb{K})$이면 $\mathsf{V}^* Jg = JG$이다. 여기서 $G$는 $G(x) = \int_x^b g(t)\,dt$인 연속함수이다. 모든 $\xi$에서 $\mathsf{V}\xi + \mathsf{V}^*\xi = \langle \xi, J1 \rangle J1$이다. 또
   $$
   \begin{aligned}
   \mathsf{V}^*\mathsf{V} &= \mathsf{Op}_m, \\
   m(x, t) &= b - \max\{x, t\}, \\
   \mathsf{V}\mathsf{V}^* &= \mathsf{Op}_l, \\
   l(x, t) &= \min\{x, t\} - a
   \end{aligned}
   $$
   이다.
3. (콤팩트, 고윳값, 스펙트럼) $\mathsf{V}$와 $\mathsf{V}^*$는 [[compact-operator|콤팩트 작용소]]이고 단사이다. $\mathsf{V}$와 $\mathsf{V}^*$는 고윳값을 갖지 않고 $\operatorname{Sp}(\mathsf{V}) = \operatorname{Sp}(\mathsf{V}^*) = \{0\}$이다.
4. (작용소 노름) 자연수 $j$에 대하여
   $$
   \begin{aligned}
   \omega_j &= \frac{(2j - 1)\pi}{2(b - a)}, \\
   c_j(x) &= \cos(\omega_j(x - a))
   \end{aligned}
   $$
   라 하자. $\mathsf{V}^*\mathsf{V}$의 고윳값은 정확히 $\omega_j^{-2}$($j \in \mathbb{N}$)이고, $\omega_j^{-2}$에 속하는 고유벡터는 정확히 $Jc_j$의 $0$이 아닌 스칼라배이다. 또
   $$
   \lVert \mathsf{V} \rVert_{\mathrm{op}} = \frac{2(b - a)}{\pi}
   $$
   이고 $\lVert \mathsf{V}Jc_1 \rVert = \lVert \mathsf{V} \rVert_{\mathrm{op}} \lVert Jc_1 \rVert$이다.
5. (볼테라 적분방정식) $\mu \in \mathbb{K}$이면 $i - \mu\mathsf{V}$는 가역이다. $g \in C([a, b], \mathbb{K})$이면 $\xi - \mu\mathsf{V}\xi = Jg$의 해는 $Jf$이다. 여기서
   $$
   \begin{aligned}
   &f(x) = g(x) \\
   &\quad + \mu \int_a^x \exp(\mu(x - t))\,g(t)\,dt
   \end{aligned}
   $$
   이고, 이 연속함수 $f$는 모든 $x \in [a, b]$에서 $f(x) - \mu \int_a^x f(t)\,dt = g(x)$를 만족한다.
6. (유한 계수 적분핵) $n$이 자연수이고 $u_1, \dots, u_n$과 $v_1, \dots, v_n$이 $C([a, b], \mathbb{K})$의 원소의 열이라 하자. 적분핵
   $$
   k(x, t) = \sum_{j=1}^{n} u_j(x)\,\overline{v_j(t)}
   $$
   와, $(p, j)$ 성분이 $\langle u_j, v_p \rangle$인 $n \times n$ 행렬 $M$을 생각한다. $\mu \in \mathbb{K}$이다.
   - (i) 모든 $\xi \in \mathbf{L}^2([a, b])$에서 $\mathsf{Op}_k \xi = \sum_{j=1}^{n} \langle \xi, Jv_j \rangle Ju_j$이다. 따라서 $\mathsf{Op}_k$는 유한 계수 작용소이다.
   - (ii) $\eta \in \mathbf{L}^2([a, b])$이고 $d \in \mathbb{K}^n$의 $p$번째 성분이 $\langle \eta, Jv_p \rangle$라 하자. $\xi - \mu\, \mathsf{Op}_k \xi = \eta$인 $\xi$를 $p$번째 성분이 $\langle \xi, Jv_p \rangle$인 벡터로 보내는 함수는, 이 방정식의 해 전체에서 $(I_n - \mu M)c = d$인 $c \in \mathbb{K}^n$ 전체로 가는 전단사이다. 역함수는 $c = (c_1, \dots, c_n)$을
     $$
     \eta + \mu \sum_{j=1}^{n} c_j\, Ju_j
     $$
     로 보낸다.
   - (iii) $i - \mu\, \mathsf{Op}_k$가 가역인 것은 정확히 행렬 $I_n - \mu M$이 [[invertible-matrix-over-a-field|가역]]일 때이다.
:::

:::english
Let $a < b$ be real. The Hilbert space $\mathbf{L}^2([a, b])$ with the map $J$ is the completion of $C([a, b], \mathbb{K})$ under the integral inner product, and $\mathsf{Op}^{C}_k$, $\mathsf{Op}_k$ are the operators given by a continuous integral kernel $k$. The identity map of $\mathbf{L}^2([a, b])$ is $i$. As a codomain, $C([a, b], \mathbb{K})$ carries the uniform norm. The symbol $\exp$ is the real or the complex exponential function according to $\mathbb{K}$.

1. (The Volterra operator) (i) There is exactly one bounded operator $\mathsf{V}^{C}$ from $\mathbf{L}^2([a, b])$ to $C([a, b], \mathbb{K})$ with $(\mathsf{V}^{C} Jf)(x) = \int_a^x f(t)\,dt$ for all $f \in C([a, b], \mathbb{K})$ and all $x$. For all $\xi$ and $x$ we have $|(\mathsf{V}^{C} \xi)(x)| \le \sqrt{x - a}\,\lVert \xi \rVert$, and $\lVert \mathsf{V}^{C} \rVert_{\mathrm{op}} = \sqrt{b - a}$. The operator $\mathsf{V} = J\,\mathsf{V}^{C}$ on $\mathbf{L}^2([a, b])$ is called the **Volterra operator**. (ii) There is no continuous integral kernel $k$ with $\mathsf{V} = \mathsf{Op}_k$.
2. (Adjoint) If $g \in C([a, b], \mathbb{K})$, then $\mathsf{V}^* Jg = JG$, where $G$ is the continuous function $G(x) = \int_x^b g(t)\,dt$. For every $\xi$ we have $\mathsf{V}\xi + \mathsf{V}^*\xi = \langle \xi, J1 \rangle J1$. Moreover $\mathsf{V}^*\mathsf{V} = \mathsf{Op}_m$ with $m(x, t) = b - \max\{x, t\}$, and $\mathsf{V}\mathsf{V}^* = \mathsf{Op}_l$ with $l(x, t) = \min\{x, t\} - a$.
3. (Compactness, eigenvalues, spectrum) $\mathsf{V}$ and $\mathsf{V}^*$ are compact and injective. They have no eigenvalues, and $\operatorname{Sp}(\mathsf{V}) = \operatorname{Sp}(\mathsf{V}^*) = \{0\}$.
4. (Operator norm) For $j \in \mathbb{N}$ let $\omega_j = \frac{(2j - 1)\pi}{2(b - a)}$ and $c_j(x) = \cos(\omega_j(x - a))$. The eigenvalues of $\mathsf{V}^*\mathsf{V}$ are exactly the numbers $\omega_j^{-2}$ with $j \in \mathbb{N}$, and the eigenvectors for $\omega_j^{-2}$ are exactly the nonzero scalar multiples of $Jc_j$. Moreover $\lVert \mathsf{V} \rVert_{\mathrm{op}} = \frac{2(b - a)}{\pi}$ and $\lVert \mathsf{V}Jc_1 \rVert = \lVert \mathsf{V} \rVert_{\mathrm{op}} \lVert Jc_1 \rVert$.
5. (The Volterra integral equation) If $\mu \in \mathbb{K}$, then $i - \mu\mathsf{V}$ is invertible. If $g \in C([a, b], \mathbb{K})$, then the solution of $\xi - \mu\mathsf{V}\xi = Jg$ is $Jf$, where $f(x) = g(x) + \mu \int_a^x \exp(\mu(x - t))\,g(t)\,dt$. This continuous function $f$ satisfies $f(x) - \mu \int_a^x f(t)\,dt = g(x)$ for all $x \in [a, b]$.
6. (Integral kernels of finite rank) Let $n$ be a positive integer and let $u_1, \dots, u_n$ and $v_1, \dots, v_n$ be lists in $C([a, b], \mathbb{K})$. Consider the integral kernel $k(x, t) = \sum_{j=1}^{n} u_j(x)\,\overline{v_j(t)}$ and the $n \times n$ matrix $M$ whose $(p, j)$ entry is $\langle u_j, v_p \rangle$. Let $\mu \in \mathbb{K}$. (i) For every $\xi$ we have $\mathsf{Op}_k \xi = \sum_{j=1}^{n} \langle \xi, Jv_j \rangle Ju_j$. Hence $\mathsf{Op}_k$ has finite rank. (ii) Let $\eta \in \mathbf{L}^2([a, b])$ and let $d \in \mathbb{K}^n$ have $p$-th entry $\langle \eta, Jv_p \rangle$. Sending a solution $\xi$ of $\xi - \mu\,\mathsf{Op}_k \xi = \eta$ to the vector with $p$-th entry $\langle \xi, Jv_p \rangle$ is a bijection from the set of solutions onto the set of all $c \in \mathbb{K}^n$ with $(I_n - \mu M)c = d$. The inverse sends $c = (c_1, \dots, c_n)$ to $\eta + \mu \sum_{j=1}^{n} c_j\,Ju_j$. (iii) The operator $i - \mu\,\mathsf{Op}_k$ is invertible exactly when the matrix $I_n - \mu M$ is invertible.
:::

## 직관

볼테라 작용소는 $x$보다 왼쪽에 있는 값만 모읍니다. 적분핵으로 쓰면 $t \le x$에서 $1$, $t > x$에서 $0$인 함수인데, 대각선에서 끊어져 있어서 연속인 적분핵이 주는 작용소가 아닙니다. 그래서 연속함수에서 먼저 정하고 완비화로 넓힙니다. 수반작용소와 곱하면 끊어진 곳이 이어져서 $b - \max\{x, t\}$라는 연속인 적분핵이 나옵니다.

왼쪽의 값만 모으는 작용소는 대각성분이 모두 $0$인 삼각행렬과 닮았습니다. 그런 행렬의 고윳값은 $0$뿐이고, $I - \mu A$는 언제나 가역입니다. 볼테라 작용소의 스펙트럼도 $0$뿐이고 (5)의 방정식은 모든 $\mu$에서 풀립니다. 다른 점은 $0$조차 고윳값이 아니라는 것입니다. 원시함수가 $0$인 연속함수는 $0$뿐이고, 이 성질이 완비화에서도 유지됩니다.

스펙트럼만 보아서는 이 작용소의 노름을 알 수 없습니다. 노름을 재려면 $\mathsf{V}^*\mathsf{V}$의 고윳값을 봅니다. 두 번 적분하는 작용소의 고유벡터는 두 번 미분하면 음수배가 되는 함수이고, 양 끝의 조건 $f'(a) = 0$, $f(b) = 0$이 코사인을 골라냅니다. 노름을 이루는 $c_1$은 $a$에서 $1$로 출발해 $b$에서 처음 $0$이 되는 코사인입니다.

(6)의 적분핵은 $x$만의 함수와 $t$만의 함수의 곱을 몇 개 더한 것입니다. 이런 작용소는 $\xi$에 대하여 수 $\langle \xi, Jv_p \rangle$ $n$개만 읽습니다. 그래서 방정식의 미지수도 실제로는 이 $n$개뿐입니다.

## 증명

:::idea
연속함수에서 부분적분으로 $\mathsf{V}^*$와 두 곱을 구하고 조밀성으로 넓힌다. 콤팩트는 연속인 적분핵을 갖는 $\mathsf{V}^*\mathsf{V}$에서 온다. 고유벡터는 연속함수에서 오므로 고윳값 문제가 미분방정식이 된다. $\lVert \mathsf{V} \rVert_{\mathrm{op}}^2 = \lVert \mathsf{V}^*\mathsf{V} \rVert_{\mathrm{op}}$이고, 이 수는 $\mathsf{V}^*\mathsf{V}$의 가장 큰 고윳값이다.
:::

:::hint
(1)의 (ii)에서 $a < x < b$를 고정하고 $x$의 오른쪽에서만 $0$이 아닌 $f$와 왼쪽에서만 $0$이 아닌 $f$를 넣어, $k(x, x)$의 값을 두 가지로 구해 보라.
:::

:::hint
(3)에서 $w(x) = (x - a)(b - x)$이고 $p$가 다항함수이면 $J(wp)$는 $\mathsf{V}$의 상에도 $\mathsf{V}^*$의 상에도 든다.
:::

:::hint
(4)에서 $\mathsf{V}^*\mathsf{V}\xi = \lambda\xi$이면 $\xi = Jf$이고 $f'' = -\lambda^{-1}f$, $f'(a) = 0$, $f(b) = 0$이다.
:::

:::proof
$f \in C([a, b], \mathbb{K})$이고 $F(x) = \int_a^x f$, $G(x) = \int_x^b f$이면 $F$와 $G$는 연속미분가능하고 $F' = f$, $G' = -f$이며 $F(a) = 0$, $G(b) = 0$이다. 실함수에서는 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)와 (5)이고, 복소수값 함수에서는 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (1)에 의해 실수부와 허수부에 그것을 쓴다. 이것을 "원시함수의 미분"이라 부른다. 적분을 $x$에서 나누는 것은 [[additivity-of-the-integral|적분의 구간 덧셈]]의 (1)이고, 복소수값 함수에서는 이것도 실수부와 허수부에 쓴다. 부분적분은 [[integration-by-parts|부분적분]]의 (1), $\mathbb{K} = \mathbb{C}$이면 [[complex-valued-products-and-integration-by-parts|복소수값 함수의 곱과 부분적분]]의 (5)이다. 연속함수에서 확인한 유계 작용소 사이의 등식은 $J$의 상이 조밀하므로 완비화의 (4)의 유일성에 의해 $\mathbf{L}^2([a, b])$ 전체에서 성립한다.

**(1).** (i) $x > a$이면 노름공간의 예의 (1)의 (iii)을 $[a, x]$에 써서
$$
\begin{aligned}
\Bigl| \int_a^x f \Bigr| &\le \int_a^x |f| \\
&\le \sqrt{x - a}\, \Bigl( \int_a^x |f|^2 \Bigr)^{1/2} \\
&\le \sqrt{x - a}\; \lVert f \rVert
\end{aligned}
$$
이고, $x = a$이면 왼쪽이 $0$이다. $f$를 $F$로 보내는 사상은 선형이고 $\lVert F \rVert_\infty \le \sqrt{b - a}\, \lVert f \rVert$이므로 완비화의 (4)에 의해 $\mathsf{V}^{C}$가 정확히 하나 있고 $\lVert \mathsf{V}^{C} \rVert_{\mathrm{op}} \le \sqrt{b - a}$이다. $x$를 고정하면 $|(\mathsf{V}^{C} \xi)(x)|$와 $\sqrt{x - a}\, \lVert \xi \rVert$는 $\xi$에 대하여 연속이고 조밀한 $J$의 상에서 부등식이 성립하므로 모든 $\xi$에서 성립한다. $f = 1$이면 $\lVert f \rVert = \sqrt{b - a}$이고 $F(b) = b - a$이므로 $\lVert \mathsf{V}^{C} \rVert_{\mathrm{op}} \ge \sqrt{b - a}$이다.

(ii) $\mathsf{V} = \mathsf{Op}_k$인 연속인 $k$가 있다고 하자. $J$가 단사이므로 모든 연속함수 $f$와 모든 $x$에서 $\int_a^b k(x, t) f(t)\,dt = \int_a^x f(t)\,dt$이다. $a < x < b$인 $x$를 고정한다. $t \le x$에서 $0$이고 $t \ge x$에서 $(t - x)\,\overline{k(x, t)}$인 연속함수 $f$를 넣으면
$$
\int_x^b (t - x)\,|k(x, t)|^2\,dt = 0
$$
이다. 피적분함수가 연속이고 $0$ 이상이므로 [[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (5)에 의해 $x < t \le b$에서 $k(x, t) = 0$이고, 연속이므로 $k(x, x) = 0$이다. 이번에는 $t \ge x$에서 $0$이고 $t \le x$에서 $(x - t)\,\overline{(k(x, t) - 1)}$인 연속함수를 넣고 양변의 차를 보면
$$
\int_a^x (x - t)\,|k(x, t) - 1|^2\,dt = 0
$$
이다. 같은 까닭으로 $k(x, x) = 1$이 되어 어긋난다.

**(2).** $f, g \in C([a, b], \mathbb{K})$, $F(x) = \int_a^x f$, $G(x) = \int_x^b g$라 하자. $\overline{G}{}' = -\overline{g}$이고 $F(a) = 0$, $G(b) = 0$이므로 부분적분에 의해
$$
\begin{aligned}
&\langle \mathsf{V}Jf, Jg \rangle = \int_a^b F\,\overline{g} \\
&\quad = \int_a^b f\,\overline{G} = \langle Jf, JG \rangle
\end{aligned}
$$
이다. $g$를 고정하면 첫 식과 끝 식은 $Jf$ 자리의 벡터에 대하여 연속이므로 모든 $\xi$에서 $\langle \mathsf{V}\xi, Jg \rangle = \langle \xi, JG \rangle$이다. 왼쪽은 $\langle \xi, \mathsf{V}^*Jg \rangle$이므로 $\mathsf{V}^*Jg = JG$이다.

$\mathsf{V}Jf + \mathsf{V}^*Jf$는 값이 $\int_a^b f = \langle Jf, J1 \rangle$인 상수함수의 상이므로 둘째 등식이 연속함수에서, 따라서 모든 $\xi$에서 성립한다.

$\max\{x, t\} = \frac{1}{2}(x + t + |x - t|)$이고 $\min\{x, t\} = \frac{1}{2}(x + t - |x - t|)$이다. [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (2)와 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $m$과 $l$은 연속이다. [[absolute-value|절댓값]]은 $\bigl||s| - |s'|\bigr| \le |s - s'|$이므로 연속이다. $x < b$이면 $[x, b]$에서 부분적분하여
$$
\begin{aligned}
&\int_x^b F(s)\,ds \\
&\quad = (b - x)F(x) \\
&\qquad + \int_x^b (b - s)f(s)\,ds \\
&\quad = \int_a^b (b - \max\{x, t\})\,f(t)\,dt
\end{aligned}
$$
를 얻는다. $x = b$이면 양쪽이 $0$이다. 왼쪽은 앞에서 구한 $\mathsf{V}^*$에 의해 $\mathsf{V}^*\mathsf{V}Jf = \mathsf{V}^*JF$를 주는 함수의 값이고, 오른쪽은 $(\mathsf{Op}^{C}_m Jf)(x)$이다. 따라서 $\mathsf{V}^*\mathsf{V} = \mathsf{Op}_m$이다. 마찬가지로 $x > a$이면
$$
\begin{aligned}
&\int_a^x G(s)\,ds \\
&\quad = (x - a)G(x) \\
&\qquad + \int_a^x (s - a)g(s)\,ds \\
&\quad = \int_a^b (\min\{x, t\} - a)\,g(t)\,dt
\end{aligned}
$$
이고 $x = a$이면 양쪽이 $0$이므로 $\mathsf{V}\mathsf{V}^* = \mathsf{Op}_l$이다.

**(3).** 연속인 핵이 주는 적분 작용소의 (4)에 의해 $\mathsf{V}^*\mathsf{V} = \mathsf{Op}_m$은 콤팩트이다. [[finite-rank-approximation-of-compact-operators|콤팩트 작용소의 유한 계수 어림]]의 (4)에 의해 $\mathsf{V}$와 $\mathsf{V}^*$도 콤팩트이다.

$w(x) = (x - a)(b - x)$, $p$가 다항함수, $h = wp$라 하자. $h$는 연속미분가능하고 $h(a) = h(b) = 0$이므로 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해($\mathbb{K} = \mathbb{C}$이면 실수부와 허수부에 쓴다) $h(x) = \int_a^x h' = \int_x^b (-h')$이다. 곧 $Jh = \mathsf{V}Jh' = \mathsf{V}^*J(-h')$이다. 수반작용소의 (4)의 (i)에 의해 $\operatorname{Ker} \mathsf{V}$의 원소 $\xi$는 $\mathsf{V}^*$의 상과 직교하므로 모든 다항함수 $p$에서 $\langle \xi, J(wp) \rangle = 0$이고, 완비화의 (6)에 의해 $\xi = 0$이다. $\operatorname{Ker} \mathsf{V}^*$의 원소도 $\mathsf{V}$의 상과 직교하므로 $0$이다. 따라서 두 작용소는 단사이고 $0$은 고윳값이 아니다.

$\lambda \ne 0$이고 $\mathsf{V}\xi = \lambda\xi$라 하자. $f = \lambda^{-1}\mathsf{V}^{C}\xi$로 두면 $Jf = \lambda^{-1}\mathsf{V}\xi = \xi$이므로 $f = \lambda^{-1}\mathsf{V}^{C}Jf$이다. 곧 모든 $x$에서 $f(x) = \lambda^{-1}\int_a^x f$이다. 원시함수의 미분에 의해 $f$는 연속미분가능하고 $f' = \lambda^{-1}f$, $f(a) = 0$이다. $f$를 복소수값 함수로 보고 $q(x) = \exp(-\lambda^{-1}x)f(x)$로 두면 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (5)와 (8)에 의해
$$
\begin{aligned}
&q'(x) \\
&\quad = \exp(-\lambda^{-1}x) \\
&\qquad \cdot \bigl(f'(x) - \lambda^{-1}f(x)\bigr) = 0
\end{aligned}
$$
이다. 그 항목의 (7)에 의해 $q$는 상수함수이고 $q(a) = 0$이므로 $q = 0$이다. $\exp$의 값은 $0$이 아니므로 $f = 0$이고 $\xi = 0$이다. 따라서 $\mathsf{V}$는 고윳값을 갖지 않는다.

$\mathbf{L}^2([a, b])$는 무한차원이므로 [[fredholm-alternative|프레드홀름 양자택일]]의 (3)에 의해 $\operatorname{Sp}(\mathsf{V}) = \{0\}$이다. 작용소의 스펙트럼의 (7)에 의해 $\operatorname{Sp}(\mathsf{V}^*) = \{0\}$이다. 고윳값은 스펙트럼에 들고 $\mathsf{V}^*$는 단사이므로 $\mathsf{V}^*$도 고윳값을 갖지 않는다.

**(4).** $\lambda$가 $\mathsf{V}^*\mathsf{V}$의 고윳값이고 $\xi$가 그 고유벡터라 하자.
$$
\begin{aligned}
\lambda \lVert \xi \rVert^2 &= \langle \mathsf{V}^*\mathsf{V}\xi, \xi \rangle \\
&= \lVert \mathsf{V}\xi \rVert^2 > 0
\end{aligned}
$$
이므로 $\lambda$는 양수이다. 부등식에는 $\mathsf{V}$가 단사라는 것을 썼다. (2)와 연속인 핵이 주는 적분 작용소의 (6)의 (ii)에 의해 $\xi = Jf$이고, (2)의 계산에 의해 모든 $x$에서
$$
\begin{aligned}
\lambda f(x) &= \int_x^b F(s)\,ds, \\
F(s) &= \int_a^s f(t)\,dt
\end{aligned}
$$
인 연속함수 $f$가 있다. 원시함수의 미분에 의해 $f$와 $f'$은 연속미분가능하고 $\lambda f' = -F$, $\lambda f'' = -f$, $f'(a) = 0$, $f(b) = 0$이다. $\omega = \lambda^{-1/2}$이라 하고 $h(x) = f(x) - f(a)\cos(\omega(x - a))$로 둔다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)과 [[chain-rule|연쇄 법칙]]에 의해 $h'' = -\omega^2 h$이고 $h(a) = h'(a) = 0$이다. $\mathbb{K} = \mathbb{C}$이면 실수부와 허수부도 같은 조건을 만족한다. 이 조건을 만족하는 실함수 $r$에서
$$
\begin{aligned}
&\bigl((r')^2 + \omega^2 r^2\bigr)' \\
&\quad = 2r'(r'' + \omega^2 r) = 0
\end{aligned}
$$
이고 $a$에서의 값이 $0$이므로 (실변수 복소수값 함수의 미분의 (7)) $\omega^2 r^2 \le (r')^2 + \omega^2 r^2 = 0$이고 $r = 0$이다. 따라서 $h = 0$이고 $f(x) = f(a)\cos(\omega(x - a))$이다. $f \ne 0$이므로 $f(a) \ne 0$이고, $f(b) = 0$이므로 $\cos(\omega(b - a)) = 0$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)에 의해 $\omega(b - a) = \frac{\pi}{2} + \pi q$인 정수 $q$가 있다. $\omega(b - a) > 0$이므로 $q \ge 0$이고, $j = q + 1$로 두면 $\omega = \omega_j$, $\lambda = \omega_j^{-2}$, $f = f(a)c_j$이다.

거꾸로 $j \in \mathbb{N}$이라 하고 $\omega = \omega_j$로 쓴다. 미적분의 기본정리 (첫째 꼴)의 (2)에 의해
$$
\begin{aligned}
&\int_a^s c_j = \omega^{-1}\sin(\omega(s - a)), \\
&\int_x^b \omega^{-1}\sin(\omega(s - a))\,ds \\
&\quad = \omega^{-2}\bigl(c_j(x) - c_j(b)\bigr) \\
&\quad = \omega^{-2}c_j(x)
\end{aligned}
$$
이다. $c_j(b) = \cos\frac{(2j - 1)\pi}{2} = 0$이기 때문이다. 따라서 $\mathsf{V}^*\mathsf{V}Jc_j = \omega_j^{-2}Jc_j$이다. $c_j(a) = 1$이므로 $Jc_j \ne 0$이다.

$T = \mathsf{V}^*\mathsf{V}$는 콤팩트이고 [[self-adjoint-operator|자기수반작용소]]의 (3)에 의해 자기수반이며 $T \ne o$이다. [[eigenvalue-of-a-compact-self-adjoint-operator|콤팩트 자기수반작용소의 고윳값]]의 (1)에 의해 $\lVert T \rVert_{\mathrm{op}}$나 $-\lVert T \rVert_{\mathrm{op}}$가 $T$의 고윳값인데, 고윳값은 모두 양수이므로 $\lVert T \rVert_{\mathrm{op}}$가 고윳값이다. 작용소의 스펙트럼의 (1)과 (3)의 (i)에 의해 고윳값의 절댓값은 $\lVert T \rVert_{\mathrm{op}}$ 이하이므로 이것은 가장 큰 고윳값 $\omega_1^{-2}$이다. 수반작용소의 (3)에 의해
$$
\begin{aligned}
\lVert \mathsf{V} \rVert_{\mathrm{op}}^2 &= \lVert \mathsf{V}^*\mathsf{V} \rVert_{\mathrm{op}} \\
&= \omega_1^{-2} = \frac{4(b - a)^2}{\pi^2}
\end{aligned}
$$
이다. $\lVert \mathsf{V}Jc_1 \rVert^2 = \langle TJc_1, Jc_1 \rangle = \omega_1^{-2}\lVert Jc_1 \rVert^2$이므로 마지막 등식도 성립한다.

**(5).** $\xi = \mu\mathsf{V}\xi$라 하자. $\mu = 0$이면 $\xi = 0$이고, $\mu \ne 0$이면 $\mathsf{V}\xi = \mu^{-1}\xi$이므로 (3)에 의해 $\xi = 0$이다. 프레드홀름 양자택일의 (6)에 의해 $i - \mu\mathsf{V}$는 가역이다. $g \in C([a, b], \mathbb{K})$에 대하여
$$
\begin{aligned}
h(x) &= \int_a^x \exp(\mu(x - t))\,g(t)\,dt \\
&= \exp(\mu x) \\
&\quad \cdot \int_a^x \exp(-\mu t)\,g(t)\,dt
\end{aligned}
$$
로 둔다. 둘째 등호는 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1)이다. 실수의 지수함수는 복소 지수함수의 (2)에 의해 실수에서의 그 값이므로 $\mathbb{K} = \mathbb{R}$이어도 같다. 실변수 복소수값 함수의 미분의 (5)와 (8), 원시함수의 미분에 의해 $h$는 연속미분가능하고 $h' = \mu h + g$, $h(a) = 0$이다. $f = g + \mu h$로 두면 $f = h'$이므로 $\int_a^x f = h(x)$이고
$$
f(x) - \mu\int_a^x f(t)\,dt = g(x)
$$
이다. $J$를 적용하면 $Jf - \mu\mathsf{V}Jf = Jg$이고, 가역이므로 해는 $Jf$ 하나이다.

**(6).** (i) $k_x = \sum_{j=1}^{n} \overline{u_j(x)}\,v_j$이므로 $(\mathsf{Op}^{C}_k \xi)(x) = \langle \xi, Jk_x \rangle = \sum_{j=1}^{n} \langle \xi, Jv_j \rangle u_j(x)$이다. $J$를 적용한다. 콤팩트 작용소의 유한 계수 어림의 (3)에 의해 유한 계수 작용소이다.

(ii) $\xi$가 해이고 $c_p = \langle \xi, Jv_p \rangle$라 하자. (i)에 의해 $\xi = \eta + \mu\sum_{j=1}^{n} c_j Ju_j$이다. 양변과 $Jv_p$의 내적을 취하면 $c_p = d_p + \mu\sum_{j=1}^{n} \langle u_j, v_p \rangle c_j$, 곧 $(I_n - \mu M)c = d$이다. 거꾸로 $c$가 이 등식을 만족하고 $\xi = \eta + \mu\sum_{j=1}^{n} c_j Ju_j$이면, 같은 계산에 의해 $\langle \xi, Jv_p \rangle = d_p + \mu\sum_{j=1}^{n} \langle u_j, v_p \rangle c_j = c_p$이다. 따라서 (i)에 의해 $\xi = \eta + \mu\, \mathsf{Op}_k \xi$이다. 두 대응은 서로 역이다.

(iii) 프레드홀름 양자택일의 (6)에 의해 $i - \mu\, \mathsf{Op}_k$가 가역인 것은 $\eta = 0$일 때의 해가 $0$뿐이라는 것이다. (ii)의 대응은 $\xi = 0$을 $c = 0$으로 보내는 전단사이므로, 이것은 $(I_n - \mu M)c = 0$인 $c$가 $0$뿐이라는 것과 같다. 체 위의 가역행렬의 (4)에 의해 이것은 $I_n - \mu M$이 가역이라는 것이다.
:::

## 예시와 반례

:::example[상수인 적분핵과 양자택일]
$[0, 1]$에서 $k = 1$이라 합시다. (6)에서 $n = 1$, $u_1 = v_1 = 1$, $M = (1)$입니다. $g \in C([0, 1], \mathbb{K})$에 대하여 방정식 $f(x) - \mu\int_0^1 f(t)\,dt = g(x)$를 풉니다. $\mu \ne 1$이면 $(1 - \mu)c = \int_0^1 g$에서 $c$가 하나로 정해지고
$$
f(x) = g(x) + \frac{\mu}{1 - \mu}\int_0^1 g(t)\,dt
$$
입니다. $\mu = 1$이면 $0 \cdot c = \int_0^1 g$이므로, 해가 있는 것은 정확히 $\int_0^1 g = 0$일 때이고 그때의 해는 $g$에 아무 상수함수나 더한 것입니다. 이 조건은 프레드홀름 양자택일의 (5)가 말하는 대로 $g$가 $\mathsf{Op}_k\xi = \xi$의 해, 곧 상수함수와 직교한다는 것입니다.
:::

:::example[작은 매개변수에서의 노이만 급수]
앞의 예에서 $T = \mathsf{Op}_k$는 $T^2 = T$이고 $\lVert T \rVert_{\mathrm{op}} = 1$입니다. $|\mu| < 1$이면 $\lVert \mu T \rVert_{\mathrm{op}} < 1$이므로 [[invertible-operators-and-neumann-series|노이만 급수]]의 (3)의 (ii)에 의해
$$
\begin{aligned}
(i - \mu T)^{-1} &= i + \sum_{q=1}^{\infty} \mu^q T \\
&= i + \frac{\mu}{1 - \mu}\,T
\end{aligned}
$$
입니다. 앞의 예의 식과 같습니다. 오른쪽 끝의 식은 $\mu \ne 1$이면 언제나 역을 주지만, 급수는 $|\mu| \ge 1$이면 수렴하지 않습니다. 노이만 급수는 작은 $\mu$에서만 쓸 수 있고, 양자택일은 모든 $\mu$에서 답을 줍니다.
:::

:::example[두 변수의 합을 적분핵으로 쓰기]
$[0, 1]$에서 $k(x, t) = x + t$라 합시다. $u_1(x) = x$, $u_2 = 1$, $v_1 = 1$, $v_2(t) = t$로 두면
$$
M = \begin{pmatrix} \frac{1}{2} & 1 \\ \frac{1}{3} & \frac{1}{2} \end{pmatrix}
$$
입니다. $\lambda \ne 0$이 $\mathsf{Op}_k$의 고윳값인 것은 $I_2 - \lambda^{-1}M$이 가역이 아니라는 것이고, 이것은 $(\lambda - \frac{1}{2})^2 = \frac{1}{3}$과 같습니다. 그래서 $0$이 아닌 고윳값은 $\frac{1}{2} + \frac{1}{\sqrt{3}}$과 $\frac{1}{2} - \frac{1}{\sqrt{3}}$입니다. $k$는 대칭이고 실숫값이므로 $\mathsf{Op}_k$는 자기수반이고, 콤팩트 자기수반작용소의 고윳값의 (1)에 의해 작용소 노름은 절댓값이 큰 쪽인 $\frac{1}{2} + \frac{1}{\sqrt{3}}$입니다. 두 고윳값의 제곱의 합은 $\frac{7}{6}$이고, 이것은 연속인 핵이 주는 적분 작용소의 (8)의 (ii)가 말하는 대로 $\int_0^1 \bigl( \int_0^1 (x + t)^2\,dt \bigr)\,dx$와 같습니다.

$\mu = 1$, $g = 1$인 방정식 $f(x) - \int_0^1 (x + t)f(t)\,dt = 1$을 풀어 봅시다. $d = (1, \frac{1}{2})$이고 $(I_2 - M)c = d$의 해는 $c = (-12, -7)$이므로 $f(x) = 1 - 12x - 7 = -12x - 6$입니다. 실제로 $\int_0^1 (x + t)(-12t - 6)\,dt = -12x - 7$입니다.
:::

:::example[고윳값의 제곱의 합으로 급수의 합 구하기]
$[0, 1]$에서 $T = \mathsf{V}^*\mathsf{V}$라 합시다. (4)에 의해 $T$의 고윳값은 $\omega_j^{-2} = \frac{4}{(2j - 1)^2\pi^2}$이고 고유공간은 모두 $1$차원입니다. 적분핵은 $m(x, t) = 1 - \max\{x, t\}$이므로 $T$의 [[hilbert-schmidt-operator|힐베르트–슈미트 노름]]의 제곱을 두 가지로 셀 수 있습니다. 연속인 핵이 주는 적분 작용소의 (8)의 (ii)에 의해
$$
\begin{aligned}
&\sum_{j=1}^{\infty} \frac{16}{(2j - 1)^4\pi^4} \\
&\quad = \int_0^1 \Bigl( \int_0^1 m(x, t)^2\,dt \Bigr) dx \\
&\quad = \frac{1}{6}
\end{aligned}
$$
입니다. 안쪽 적분은 $x(1 - x)^2 + \frac{1}{3}(1 - x)^3$입니다. 따라서 홀수의 네제곱의 역수를 모두 더하면
$$
\sum_{j=1}^{\infty} \frac{1}{(2j - 1)^4} = \frac{\pi^4}{96}
$$
입니다.
:::

:::counterexample[스칼라에 따라 고윳값이 달라지는 적분 작용소]
$[0, 1]$에서 $k(x, t) = x - t$라 합시다. $u_1(x) = x$, $u_2 = -1$, $v_1 = 1$, $v_2(t) = t$로 두면 $M = \begin{pmatrix} \frac{1}{2} & -1 \\ \frac{1}{3} & -\frac{1}{2} \end{pmatrix}$이고, $\lambda \ne 0$이 고윳값인 것은 $\lambda^2 = -\frac{1}{12}$이라는 것입니다. $\mathbb{K} = \mathbb{R}$이면 $0$이 아닌 고윳값이 없고, $\mathbb{K} = \mathbb{C}$이면 $0$이 아닌 고윳값은 순허수 두 개입니다. 적분핵이 대칭이 아니어서 자기수반이 아닌 작용소이므로 고윳값이 실수일 까닭도 없습니다.
:::

:::counterexample[스펙트럼으로 노름을 잴 수 없는 작용소]
영사상이 아닌 자기수반 콤팩트 작용소의 노름은 고윳값의 절댓값 가운데 가장 큰 것입니다. $\mathsf{V}$에서는 스펙트럼이 $\{0\}$인데 노름은 $\frac{2(b - a)}{\pi}$입니다. $\mathsf{V}$는 자기수반이 아닐 뿐 아니라 [[unitary-and-normal-operators|정규작용소]]도 아닙니다. (2)의 $m$과 $l$이 다른 함수이고, 연속인 적분핵은 작용소로 정해지므로 $\mathsf{V}^*\mathsf{V} \ne \mathsf{V}\mathsf{V}^*$입니다.
:::

## 확인 질문

:::check[(5)에서 $g = 1$이면 해 $f$는 무엇인가?]
$f(x) = \exp(\mu(x - a))$입니다. $\mu \ne 0$이면 $\mu\int_a^x \exp(\mu(x - t))\,dt = \exp(\mu(x - a)) - 1$이고, $\mu = 0$이면 $f = 1$입니다. 이 $f$는 $f' = \mu f$, $f(a) = 1$의 해이고, 방정식 $f(x) = 1 + \mu\int_a^x f$는 이 초깃값 문제를 적분으로 쓴 것입니다.
:::

:::check[$\mathsf{V}$는 전사인가? 상은 조밀한가?]
전사가 아닙니다. $\mathsf{V} = J\,\mathsf{V}^{C}$이므로 상은 $J$의 상에 포함되는데, 완비화의 (1)에 의해 $J$는 전사가 아닙니다. 상은 조밀합니다. (3)에 의해 $\mathsf{V}^*$가 단사이고, 이것은 수반작용소의 (4)의 (ii)에 의해 $\mathsf{V}$의 상이 조밀하다는 것과 같은 말입니다.
:::

:::check[(6)에서 $\mu = 0$이거나 모든 $u_j$가 $0$이면 어떻게 되는가?]
$\mu = 0$이면 방정식은 $\xi = \eta$이고 $I_n - \mu M = I_n$이므로 해는 $\eta$ 하나, $c = d$입니다. 모든 $u_j$가 $0$이면 $k = 0$이고 $M$은 영행렬이므로 역시 해는 $\eta$ 하나입니다. $u_1, \dots, u_n$이 일차독립이 아니어도 (6)은 그대로 성립합니다. 증명에서 $u_j$의 계수를 비교하지 않고 $Jv_p$와의 내적만 비교했기 때문입니다.
:::
