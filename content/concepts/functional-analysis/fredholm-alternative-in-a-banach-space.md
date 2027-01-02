---
title: 바나흐 공간의 프레드홀름 양자택일
title_en: The Fredholm Alternative in a Banach Space
aliases: [바나흐 공간의 프레드홀름 양자택일 정리, 둘째 종류의 적분방정식, Fredholm alternative in Banach spaces, Fredholm integral equation of the second kind]
kind: theorem
field: functional-analysis
msc: ["47A53", "47B07", "45B05"]
level: grad
summary: 정렬 가분인 바나흐 공간의 콤팩트 작용소 K 와 0 이 아닌 λ 에서, 방정식 λx − Kx = y 와 쌍대방정식은 둘 다 늘 한 가지로 풀리거나, 둘의 동차방정식이 같은 차원의 0 이 아닌 해를 갖는다. 풀리는 조건은 상대쪽 해에서 오른쪽 항이 0 이라는 것이다. 연속인 적분핵의 적분방정식에서는 조건이 적분 몇 개로 적힌다.
requires: [normed-space, banach-space, well-orderably-separable-space, compact-operator, norm-preserving-extension-theorem, adjoint-between-banach-spaces, annihilator-in-the-dual-space, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, quotient-module, dimension-over-a-field, space-of-bounded-functions-is-banach, integral-operator-with-continuous-kernel, riesz-theory-of-compact-operators, closed-range-theorem, separable-normed-space]
proof: full
sources:
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "hasEigenvalue_or_mem_resolventSet (Analysis/Normed/Operator/Compact/FredholmAlternative.lean:166)"
    checked: original
    note: "λ 가 고윳값이거나 λi − K 가 가역이라는 것에 해당하는 형식 진술이다. 쌍대작용소는 그 파일에 나오지 않는다. (1)과 (2)는 이 강의의 닫힌 상 정리와 리스 이론에서 얻는다."
  - ref: arcozzi-functional-analysis
    loc: "Corollary 4.2 (p.98), Theorem 4.8 (i) (pp.106–107), 4.4.3절의 Theorem 4.10 (p.109)"
    checked: original
    note: "가분 힐베르트 공간에서의 양자택일이다. 풀리는 조건과 쌍대방정식은 그 따름정리에 들어 있지 않다. Theorem 4.8 의 (i)은 적분작용소가 콤팩트라는 것으로 (4)의 (i)과 겹친다. Theorem 4.10 은 처음부터 x 까지 적분하는 작용소에 0 이 아닌 고윳값이 없다는 것이고, '늘 한 가지로 풀리는 방정식'의 작용소는 그것을 두 번 합성한 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라 $\mathbb{K}$와 노름공간은 [[normed-space|노름공간]], 바나흐 공간은 [[banach-space|바나흐 공간]], 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]], 콤팩트 작용소는 [[compact-operator|콤팩트 작용소]], 쌍대공간 $X'$은 [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]], 쌍대작용소 $K'$은 [[adjoint-between-banach-spaces|노름공간 사이의 쌍대작용소]], $\operatorname{Ann}_X$와 $\operatorname{Ann}_{X'}$은 [[annihilator-in-the-dual-space|쌍대공간의 소멸 부분공간]]의 것이다. 핵과 상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 항등함수 $i_X$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 몫은 벡터공간의 [[quotient-module|몫]], 차원은 [[dimension-over-a-field|체 위의 차원]]의 것이다.

$X$가 $\mathbb{K}$ 위의 정렬 가분인 바나흐 공간, $K : X \to X$가 콤팩트 작용소, $\lambda \in \mathbb{K}$이고 $\lambda \ne 0$이라 하자. $S = \lambda i_X - K$이면 $S' = \lambda i_{X'} - K'$이다. 다음이 성립한다.

1. (풀리는 조건) $\operatorname{Ran} S = \operatorname{Ann}_X(\operatorname{Ker} S')$이고 $\operatorname{Ran} S' = \operatorname{Ann}_{X'}(\operatorname{Ker} S)$이다. 곧 다음이 성립한다.
   - (i) $y \in X$에 대하여 $\lambda x - Kx = y$인 $x \in X$가 있는 것은 정확히, $K'\psi = \lambda\psi$인 모든 $\psi \in X'$에서 $\psi(y) = 0$일 때이다.
   - (ii) $\varphi \in X'$에 대하여 $\lambda\psi - K'\psi = \varphi$인 $\psi \in X'$이 있는 것은 정확히, $Kx = \lambda x$인 모든 $x \in X$에서 $\varphi(x) = 0$일 때이다.
2. (네 차원) 네 공간 $\operatorname{Ker} S$, $\operatorname{Ker} S'$, $X/\operatorname{Ran} S$, $X'/\operatorname{Ran} S'$은 모두 유한차원이고 차원이 같다.
3. (**양자택일**) 다음 둘 가운데 정확히 하나가 성립한다.
   - (i) 모든 $y \in X$에 대하여 $\lambda x - Kx = y$인 $x \in X$가 정확히 하나 있고, 모든 $\varphi \in X'$에 대하여 $\lambda\psi - K'\psi = \varphi$인 $\psi \in X'$이 정확히 하나 있다.
   - (ii) $Kx = \lambda x$인 $x \ne 0_X$와 $K'\psi = \lambda\psi$인 $\psi \ne o$가 있다.
4. (적분방정식) $a < b$가 실수이고 $X = C([a, b], \mathbb{K})$에 [[space-of-bounded-functions-is-banach|고른 노름]]을 주며, $k : [a, b] \times [a, b] \to \mathbb{K}$가 [[integral-operator-with-continuous-kernel|연속인 적분핵]]이라 하자.
   - (i) 모든 $f \in X$와 $x \in [a, b]$에서 $(T_k f)(x) = \int_a^b k(x, t)\,f(t)\,dt$인 콤팩트 작용소 $T_k : X \to X$가 있다.
   - (ii) 모든 $t \in [a, b]$에서
     $$
     \lambda h(t) = \int_a^b k(x, t)\,h(x)\,dx
     $$
     인 $h \in X$ 전체의 공간을 $E$라 하자. $E$와 $\operatorname{Ker}(\lambda i_X - T_k)$는 유한차원이고 차원이 같다.
   - (iii) $g \in X$에 대하여, 모든 $x \in [a, b]$에서
     $$
     \begin{aligned}
     &\lambda f(x) - \int_a^b k(x, t)\,f(t)\,dt \\
     &\quad = g(x)
     \end{aligned}
     $$
     인 $f \in X$가 있는 것은 정확히 모든 $h \in E$에서 $\int_a^b g(x)\,h(x)\,dx = 0$일 때이다.
5. (가분인 경우) $X$가 가분 바나흐 공간이면 (1)–(3)이 다른 가정 없이 성립한다.
:::

:::english
The scalars $\mathbb{K}$, normed spaces, Banach spaces, well-orderable separability, compact operators, the dual space $X'$, the adjoint $K'$, the annihilators $\operatorname{Ann}_X$ and $\operatorname{Ann}_{X'}$, kernels and ranges, the identity $i_X$, quotients of vector spaces, and dimension are as in the corresponding entries.

Let $X$ be a well-orderably separable Banach space over $\mathbb{K}$, $K : X \to X$ a compact operator, $\lambda \in \mathbb{K}$, and $\lambda \ne 0$. If $S = \lambda i_X - K$, then $S' = \lambda i_{X'} - K'$. The following hold.

1. (Solvability) $\operatorname{Ran} S = \operatorname{Ann}_X(\operatorname{Ker} S')$ and $\operatorname{Ran} S' = \operatorname{Ann}_{X'}(\operatorname{Ker} S)$. That is, the following hold.
   - (i) For $y \in X$ there is $x \in X$ with $\lambda x - Kx = y$ if and only if $\psi(y) = 0$ for every $\psi \in X'$ with $K'\psi = \lambda\psi$.
   - (ii) For $\varphi \in X'$ there is $\psi \in X'$ with $\lambda\psi - K'\psi = \varphi$ if and only if $\varphi(x) = 0$ for every $x \in X$ with $Kx = \lambda x$.
2. (Four dimensions) The four spaces $\operatorname{Ker} S$, $\operatorname{Ker} S'$, $X/\operatorname{Ran} S$, $X'/\operatorname{Ran} S'$ are all finite-dimensional and have the same dimension.
3. (**The alternative**) Exactly one of the following holds.
   - (i) For every $y \in X$ there is exactly one $x \in X$ with $\lambda x - Kx = y$, and for every $\varphi \in X'$ there is exactly one $\psi \in X'$ with $\lambda\psi - K'\psi = \varphi$.
   - (ii) There are $x \ne 0_X$ with $Kx = \lambda x$ and $\psi \ne o$ with $K'\psi = \lambda\psi$.
4. (Integral equations) Let $a < b$ be real numbers, give $X = C([a, b], \mathbb{K})$ the uniform norm, and let $k : [a, b] \times [a, b] \to \mathbb{K}$ be a continuous integral kernel.
   - (i) There is a compact operator $T_k : X \to X$ with $(T_k f)(x) = \int_a^b k(x, t)\,f(t)\,dt$ for all $f \in X$ and $x \in [a, b]$.
   - (ii) Let $E$ be the space of all $h \in X$ such that for all $t \in [a, b]$
     $$
     \lambda h(t) = \int_a^b k(x, t)\,h(x)\,dx.
     $$
     Then $E$ and $\operatorname{Ker}(\lambda i_X - T_k)$ are finite-dimensional and have the same dimension.
   - (iii) For $g \in X$ there is $f \in X$ such that for all $x \in [a, b]$
     $$
     \begin{aligned}
     &\lambda f(x) - \int_a^b k(x, t)\,f(t)\,dt \\
     &\quad = g(x)
     \end{aligned}
     $$
     if and only if $\int_a^b g(x)\,h(x)\,dx = 0$ for all $h \in E$.
5. (The separable case) If $X$ is a separable Banach space, then (1)–(3) hold without further assumptions.
:::

## 직관

미지수와 방정식의 개수가 같은 연립일차방정식은 두 경우로 나뉩니다. 오른쪽에 무엇을 놓아도 해가 하나씩 있거나, 오른쪽이 $0$일 때 $0$이 아닌 해가 있습니다. 둘째 경우에 오른쪽이 만족해야 하는 조건은 전치행렬의 동차방정식의 해로 적습니다. 이 항목은 같은 일이 $\lambda x - Kx = y$에서 일어난다고 말합니다. 전치행렬의 자리에는 쌍대작용소가 옵니다.

[[fredholm-alternative|프레드홀름 양자택일]]은 힐베르트 공간의 판입니다. 거기서는 조건이 수반작용소의 해와의 내적이었고, 복소수에서는 $\overline{\lambda}$가 나왔습니다. 여기서는 조건이 범함수의 값이므로 켤레가 나오지 않습니다. 새로 얻는 것은 내적이 없는 공간에서도 된다는 것입니다. (4)가 그 예입니다. 연속함수의 공간에 고른 노름을 주면 오차를 모든 점에서 한꺼번에 재는데, 이 노름은 내적에서 오지 않습니다.

(4)에서는 한 가지를 더 확인해야 합니다. $C([a, b], \mathbb{K})$의 유계 범함수는 연속함수를 곱해 적분하는 것보다 훨씬 많습니다. 그런데 $K'\psi = \lambda\psi$의 해는 모두 연속함수 $h$로 $\int fh$ 꼴로 적힙니다. 범함수의 꼴을 모두 알아낼 필요는 없습니다. 그런 꼴의 해만으로도 차원이 이미 다 차기 때문입니다.

## 증명

:::idea
$S$의 상이 닫혀 있으므로 닫힌 상 정리를 쓴다. 핵의 차원과 상의 여차원이 같다는 리스 이론이 네 차원을 하나로 묶는다. (4)에서는 전치한 적분핵의 해로 쌍대방정식의 해를 만들고, 차원을 양쪽에서 비교한다.
:::

:::hint
$\operatorname{Ran} S$가 닫혀 있으면 $\dim (X/\operatorname{Ran} S)$와 $\dim \operatorname{Ker} S'$은 어떤 관계인가?
:::

:::hint
$h \in E$이면 $f$를 $\int_a^b f(x)h(x)\,dx$로 보내는 범함수는 $K'\psi = \lambda\psi$의 해이다. $k(x, t)$와 $k(t, x)$의 역할을 바꾸어 반대쪽 부등식을 얻어라.
:::

:::proof
쌍대작용소의 (1)의 (ii)와 (2)의 (i)에 의해 $S' = \lambda i_{X'} - K'$이다.

**(1).** [[riesz-theory-of-compact-operators|콤팩트 작용소의 리스 이론]]의 (2)에 의해 $\operatorname{Ran} S$는 닫힌집합이다. [[closed-range-theorem|닫힌 상 정리]]의 (1)에 의해 두 등식이 성립한다. $\operatorname{Ker} S'$은 $K'\psi = \lambda\psi$인 $\psi$ 전체이고 $\operatorname{Ker} S$는 $Kx = \lambda x$인 $x$ 전체이므로 (i)와 (ii)는 두 등식을 풀어 쓴 것이다.

**(2).** 리스 이론의 (1)과 (6)에 의해 $\operatorname{Ker} S$와 $X/\operatorname{Ran} S$는 유한차원이고 차원이 같다. 닫힌 상 정리의 (2)의 (iii)에 의해 $\operatorname{Ker} S'$은 유한차원이고 차원이 $X/\operatorname{Ran} S$와 같으며, $X'/\operatorname{Ran} S'$은 유한차원이고 차원이 $\operatorname{Ker} S$와 같다.

**(3).** (2)의 차원을 $d$라 하자. $d = 0$이면 $S$와 $S'$은 단사이고 전사이므로 (i)가 성립하고 (ii)는 성립하지 않는다. $d \ge 1$이면 $\operatorname{Ker} S$와 $\operatorname{Ker} S'$에 영벡터가 아닌 원소가 있으므로 (ii)가 성립하고, $S$가 단사가 아니므로 (i)는 성립하지 않는다.

**(4).** (i) 연속인 핵이 주는 적분 작용소의 (4)에 의해 $\mathsf{Op}^{C}_k$는 콤팩트 작용소이다. $f \in X$를 완비화의 벡터 $Jf$로 보내는 사상 $J$는
$$
\begin{aligned}
\lVert Jf \rVert &= \Bigl( \int_a^b |f(t)|^2\,dt \Bigr)^{1/2} \\
&\le \sqrt{b - a}\; \lVert f \rVert_\infty
\end{aligned}
$$
이므로 고른 노름을 준 $X$에서 유계 작용소이다. $T_k = \mathsf{Op}^{C}_k J$라 하면 콤팩트 작용소의 (3)에 의해 $T_k$는 콤팩트 작용소이고, 그 값은 연속인 핵이 주는 적분 작용소의 (1)의 (ii)에 의해 진술의 적분이다.

(ii) [[separable-normed-space|가분 거리공간과 가분 노름공간]]의 (8)의 (ii)에 의해 $X$는 가분이고, 고른 노름으로 바나흐 공간이다. 따라서 (1)과 (2)를 $K = T_k$에 쓸 수 있다. $k^{\mathrm{t}}(x, t) = k(t, x)$라 하면 $k^{\mathrm{t}}$도 연속인 적분핵이고, 정의에 의해 $E = \operatorname{Ker}(\lambda i_X - T_{k^{\mathrm{t}}})$이다. 콤팩트 작용소의 (8)에 의해 $E$는 유한차원이다.

$f, h \in X$이면
$$
\begin{aligned}
&\int_a^b (T_k f)(x)\,h(x)\,dx \\
&\quad = \int_a^b f(t)\,(T_{k^{\mathrm{t}}} h)(t)\,dt
\end{aligned}
$$
이다. 실제로 왼쪽은 $\langle \mathsf{Op}_k Jf, J\overline{h} \rangle$이다. 연속인 핵이 주는 적분 작용소의 (5)의 (i)에 의해 이것은 $\langle Jf, \mathsf{Op}_{k^*} J\overline{h} \rangle$이고, $k^*(t, x) = \overline{k(x, t)}$이므로 (1)의 (ii)에 의해 $\mathsf{Op}_{k^*} J\overline{h}$는 $t$에서의 값이
$$
\begin{aligned}
&\int_a^b \overline{k(x, t)}\,\overline{h(x)}\,dx \\
&\quad = \overline{(T_{k^{\mathrm{t}}} h)(t)}
\end{aligned}
$$
인 연속함수의 $J$에 의한 상이다.

$h \in X$마다 $\psi_h(f) = \int_a^b f(x)\,h(x)\,dx$라 하자. $|\psi_h(f)| \le (b - a)\, \lVert h \rVert_\infty \lVert f \rVert_\infty$이므로 $\psi_h \in X'$이다. $h$를 $\psi_h$로 보내는 사상은 선형이고, $\psi_h = o$이면 $\int_a^b |h(x)|^2\,dx = \psi_h(\overline{h}) = 0$이고, 연속함수의 공간의 내적은 양의 정부호이므로 $h$는 영함수이다. 곧 이 사상은 단사이다. 위의 등식에 의해 $T_k' \psi_h = \psi_{T_{k^{\mathrm{t}}} h}$이므로, $h \in E$이면 $\psi_h \in \operatorname{Ker}(\lambda i_{X'} - T_k')$이다. 따라서 (2)에 의해
$$
\begin{aligned}
&\dim_{\mathbb{K}} E \\
&\quad \le \dim_{\mathbb{K}} \operatorname{Ker}(\lambda i_{X'} - T_k') \\
&\quad = \dim_{\mathbb{K}} \operatorname{Ker}(\lambda i_X - T_k)
\end{aligned}
$$
이다. 이 부등식은 모든 연속인 적분핵에서 성립한다. $k$ 대신 $k^{\mathrm{t}}$를 쓰면 $(k^{\mathrm{t}})^{\mathrm{t}} = k$이므로 $\dim_{\mathbb{K}} \operatorname{Ker}(\lambda i_X - T_k) \le \dim_{\mathbb{K}} E$이다. 두 차원은 같다.

(iii) (ii)에서 세 차원이 모두 같으므로 $E$에서 $\operatorname{Ker}(\lambda i_{X'} - T_k')$으로 가는 단사인 선형사상, 곧 $h$를 $\psi_h$로 보내는 사상은 전사이다. 곧 $T_k'\psi = \lambda\psi$인 $\psi \in X'$은 정확히 $h \in E$에 대한 $\psi_h$ 전체이다. (1)의 (i)에 의해 방정식이 풀리는 것은 정확히 모든 $h \in E$에서 $\psi_h(g) = 0$일 때이다.

**(5).** 정렬 가분 공간의 (1)의 (i)에 의해 가분인 공간은 정렬 가분이다.
:::

## 예시와 반례

:::example[적분핵이 상수인 방정식]
$[a, b] = [0, 1]$이고 $k$의 값이 모두 $1$이라 합시다. $T_k f$는 값이 $\int_0^1 f(t)\,dt$인 상수함수입니다. $\lambda = 1$이면 $\operatorname{Ker}(i_X - T_k)$와 $E$는 모두 상수함수 전체이고 $1$차원입니다. 방정식 $f(x) - \int_0^1 f(t)\,dt = g(x)$가 풀리는 것은 정확히 $\int_0^1 g(x)\,dx = 0$일 때입니다. 그때 $f = g$가 해이고, 여기에 아무 상수를 더해도 해입니다. $\lambda$가 $0$도 $1$도 아니면 해는
$$
f(x) = \frac{g(x)}{\lambda} + \frac{1}{\lambda(\lambda - 1)} \int_0^1 g(t)\,dt
$$
하나입니다.
:::

:::example[늘 한 가지로 풀리는 방정식]
$[a, b] = [0, 1]$에서 $t \le x$이면 $k(x, t) = x - t$, $t > x$이면 $k(x, t) = 0$이라 합시다. $k$는 연속입니다. $|(T_k f)(x)| \le \lVert f \rVert_\infty\, x^2/2$이고, 거듭하면 $|(T_k^n f)(x)| \le \lVert f \rVert_\infty\, x^{2n}/(2n)!$입니다. $T_k f = \lambda f$이고 $\lambda \ne 0$이면 $|\lambda|^n \lVert f \rVert_\infty \le \lVert f \rVert_\infty/(2n)!$이 모든 $n$에서 성립하므로 $f$는 영함수입니다. 따라서 $0$이 아닌 모든 $\lambda$에서 (3)의 (i)이 성립합니다.
:::

:::counterexample[$\lambda = 0$이면 둘 다 아닐 수 있다]
$\ell^2(\mathbb{N})$에서 $n$번째 좌표에 $1/n$을 곱하는 콤팩트 작용소를 $K$라 합시다. $Kx = 0$의 해는 $0$뿐이지만 $n$번째 좌표가 $1/n$인 벡터 $y$에서는 $-Kx = y$가 풀리지 않습니다. 해의 좌표가 모두 $-1$이어야 하기 때문입니다. $\lambda = 0$이면 양자택일이 성립하지 않습니다.
:::

## 확인 질문

:::check[$K$가 영사상이면 어느 쪽인가?]
$S = \lambda i_X$는 전단사이므로 (i)입니다. 해는 $x = \lambda^{-1}y$와 $\psi = \lambda^{-1}\varphi$입니다. 네 차원은 모두 $0$입니다.
:::

:::check[(4)의 (iii)의 조건에는 왜 $h$의 켤레가 나오지 않는가?]
쌍대작용소를 범함수의 합성으로 정했기 때문입니다. $\psi_h(f) = \int fh$는 $h$에 대하여 선형이고, $T_k'$의 방정식에는 $k(x, t)$가 그대로 나옵니다. 내적으로 적으면 $h$의 켤레가 $\overline{k(x, t)}$와 $\overline{\lambda}$를 쓰는 방정식을 풀고, 조건은 같은 것이 됩니다.
:::
