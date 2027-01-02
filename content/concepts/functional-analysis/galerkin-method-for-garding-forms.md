---
title: 고르딩 부등식과 갤러킨 방법
title_en: The Galerkin Method for Forms Satisfying a Gårding Inequality
aliases: [강압적이 아닌 형식의 갤러킨 방법, 갈료르킨 방법, 샤츠 논법, 준최적성, Schatz argument, Aubin–Nitsche duality, quasi-optimality]
kind: theorem
field: functional-analysis
msc: ["65N30", "47A53", "35J25"]
level: grad
summary: "강압적이지는 않지만 콤팩트하게 들어가는 노름의 제곱을 더하면 강압적이 되는 형식에서, 부분공간이 수반 문제의 해를 충분히 잘 어림하면 갤러킨 해가 정확히 하나 있고 가장 좋은 어림의 상수배 안에 든다는 것을 증명한다. 부분공간이 거칠면 갤러킨 해가 없을 수 있다."
requires: [lax-milgram-theorem, compact-operator, hilbert-space, hilbert-space-adjoint, riesz-representation-in-hilbert-space, fredholm-alternative, invertible-operators-and-neumann-series, schauder-theorem-on-adjoints, norms-on-finite-dimensional-spaces, distance-to-a-set, rellich-theorem, sobolev-space-h1, sobolev-space-h1-zero, dirichlet-eigenvalues-of-a-bounded-open-set, linear-finite-elements-on-an-interval, orthonormal-basis-of-a-hilbert-space, finite-sums-in-a-ring, trigonometric-values-and-pi-estimates]
proof: full
sources:
  - ref: zhu-burman-wu-cip-helmholtz
    loc: "정리 6.2의 증명, p.25"
    checked: original
    note: "출처는 k²h 가 작은 경우의 오차를 샤츠의 논법(Schatz argument)이라는 이름으로 다른 문헌에 맡기고 그 논법을 적지 않는다. (2)가 그 논법의 추상적인 꼴이다. 진술과 증명은 이 사이트에서 썼다."
  - ref: diwan-moiola-spence-coercive-formulations
    loc: "2.1.1절, 주의 2.4, 식 (2.8), p.4; 2.1.3절, pp.4–5"
    checked: original
    note: "갤러킨 오차가 가장 좋은 어림의 오차의 상수배라는 것을 준최적성(quasi-optimal)이라 하고, 헬름홀츠 방정식의 일차 유한요소에서는 hk² 이 충분히 작을 때 성립한다고 적는다. 유계와 강압성의 뜻은 이 항목이 인용하는 랙스–밀그램 정리의 것과 같다. 2.1.3절의 식 (2.9)는 강압적인 형식에서의 세아의 보조정리이고, κ = 0 인 경우를 묻는 확인 질문이 이 사이트에서 그것을 말하는 곳이다. (1)–(5)의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbb{K}$는 $\mathbb{R}$ 또는 $\mathbb{C}$이고, $V$와 $H$는 $\mathbb{K}$ 위의 [[hilbert-space|힐베르트 공간]], $\iota : V \to H$는 [[compact-operator|콤팩트 작용소]]이다. 공간의 차원에 대한 가정은 없다. $a$는 $V$ 위의 [[lax-milgram-theorem|반쌍선형 형식]]이고, 실수 $C \ge 0$, $\alpha > 0$, $\kappa \ge 0$이 있어 모든 $u, v \in V$에서
$$
\begin{aligned}
&|a(u, v)| \le C\lVert u \rVert\,\lVert v \rVert, \\
&\operatorname{Re}a(v, v) \\
&\quad \ge \alpha\lVert v \rVert^2 - \kappa\lVert \iota v \rVert^2
\end{aligned}
$$
라 하자. 둘째 부등식을 **고르딩 꼴의 부등식**이라 한다. $\kappa = 0$이면 $a$는 강압적이다.

**두 문제.** $\ell : V \to \mathbb{K}$가 유계인 켤레선형 함수라는 것은 $v$에서의 값이 $\overline{\ell(v)}$인 함수가 $\mathscr{L}(V, \mathbb{K})$의 원소라는 뜻이다. 이때 $\lVert v \rVert \le 1$인 $v$에서의 $|\ell(v)|$의 상한을 $\lVert \ell \rVert$로 쓴다. 본래의 문제에서는 모르는 $u$가 첫째 자리에 있다. 곧 모든 $v \in V$에서
$$
a(u, v) = \ell(v)
$$
인 $u \in V$를 찾는다. **수반 문제**에서는 모르는 $z$가 둘째 자리에 있다. 곧 $g \in H$에 대하여 모든 $v \in V$에서
$$
a(v, z) = \langle \iota v, g \rangle
$$
인 $z \in V$를 찾는다.

**갤러킨 해.** $W$가 $V$의 닫힌 부분공간일 때, 모든 $w \in W$에서 $a(u_W, w) = \ell(w)$인 $u_W \in W$를 $W$에서의 **갤러킨 해**라 한다.

다음이 성립한다.

1. (유일하면 있다) 다음 넷은 서로 같은 말이다.
   - (a) 모든 $v \in V$에서 $a(u, v) = 0$인 $u \in V$는 $0$뿐이다.
   - (b) 모든 $v \in V$에서 $a(v, z) = 0$인 $z \in V$는 $0$뿐이다.
   - (c) 유계인 켤레선형 함수 $\ell : V \to \mathbb{K}$마다 본래의 문제의 해가 정확히 하나 있다.
   - (d) $\varphi \in \mathscr{L}(V, \mathbb{K})$마다 모든 $v \in V$에서 $a(v, z) = \varphi(v)$인 $z \in V$가 정확히 하나 있다.

   이 넷이 성립하면 실수 $c_0$이 있어, 모든 $\ell$에서 (c)의 해는 $\lVert u \rVert \le c_0\lVert \ell \rVert$을 만족한다.

(2)와 (3)에서는 (1)의 네 조건이 성립한다고 하자. $g \in H$에 대한 수반 문제의 하나뿐인 해를 $z_g$로 쓰고, 닫힌 부분공간 $W \subseteq V$에 대하여
$$
\begin{aligned}
&\eta(W) \\
&\ = \sup\{\operatorname{dist}(z_g, W) : \lVert g \rVert \le 1\}
\end{aligned}
$$
로 둔다. 이 상한은 유한하다.

2. (**준최적성**) $\kappa C^2\eta(W)^2 \le \frac{\alpha}{2}$라 하자. 그러면 유계인 켤레선형 함수 $\ell$마다 $W$에서의 갤러킨 해 $u_W$가 정확히 하나 있고, 본래의 문제의 해 $u$에 대하여
   $$
   \begin{aligned}
   &\lVert u - u_W \rVert \le \frac{2C}{\alpha}\operatorname{dist}(u, W), \\
   &\lVert \iota(u - u_W) \rVert \\
   &\quad \le C\eta(W)\,\lVert u - u_W \rVert
   \end{aligned}
   $$
   이다.
3. (수렴) $(W_m)$이 $V$의 닫힌 부분공간의 열이고 모든 $v \in V$에서 $\operatorname{dist}(v, W_m) \to 0$이라 하자. 그러면 $\eta(W_m) \to 0$이다. 따라서 어떤 번호부터는 모든 $\ell$에 대하여 갤러킨 해 $u_{W_m}$이 정확히 하나 있고 $u_{W_m} \to u$이다.
4. (거친 부분공간에서는 실패할 수 있다) $V = \mathbf{H}^1_0((0, 1))$, $H = \mathbf{L}^2((0, 1))$이 실수 위의 공간이고 $\iota$가 포함사상이며
   $$
   a(u, v) = \langle \mathsf{D}u, \mathsf{D}v \rangle - 12\langle u, v \rangle
   $$
   라 하자. 그러면 이 항목의 가정과 (1)의 네 조건이 성립한다. 그러나 $0$, $\frac{1}{2}$, $1$에서 값이 $0$, $1$, $0$이고 그 사이에서 일차식인 함수가 주는 $b \in V$와 $W = \operatorname{span}(b)$에 대하여 $a(b, b) = 0$이다. 따라서 $\ell(b) \ne 0$이면 $W$에서의 갤러킨 해는 없고, $\ell(b) = 0$이면 $W$의 원소가 모두 갤러킨 해이다.
5. (연립방정식) $b_1, \dots, b_n$이 $W$의 기저이면 $W$는 닫힌 부분공간이고, $x_1, \dots, x_n \in \mathbb{K}$에 대하여 $\sum_{j=1}^{n}x_jb_j$가 갤러킨 해인 것은 정확히 $1 \le i \le n$인 모든 $i$에서
   $$
   \sum_{j=1}^{n}a(b_j, b_i)\,x_j = \ell(b_i)
   $$
   일 때이다.
:::

:::english
Let $\mathbb{K}$ be $\mathbb{R}$ or $\mathbb{C}$, let $V$ and $H$ be Hilbert spaces over $\mathbb{K}$, and let $\iota : V \to H$ be a compact operator. Nothing is assumed about the dimensions of the spaces. Let $a$ be a sesquilinear form on $V$, linear in the first and conjugate-linear in the second argument, and suppose there are real numbers $C \ge 0$, $\alpha > 0$, $\kappa \ge 0$ such that for all $u, v \in V$
$$
\begin{aligned}
&|a(u, v)| \le C\lVert u \rVert\,\lVert v \rVert, \\
&\operatorname{Re}a(v, v) \\
&\quad \ge \alpha\lVert v \rVert^2 - \kappa\lVert \iota v \rVert^2 .
\end{aligned}
$$
The second inequality is called an **inequality of Gårding type**. If $\kappa = 0$, then $a$ is coercive.

**Two problems.** A function $\ell : V \to \mathbb{K}$ is bounded and conjugate-linear if the function with value $\overline{\ell(v)}$ at $v$ belongs to $\mathscr{L}(V, \mathbb{K})$. We then write $\lVert \ell \rVert$ for the supremum of $|\ell(v)|$ over $\lVert v \rVert \le 1$. In the original problem the unknown $u$ stands in the first argument: we look for $u \in V$ with
$$
a(u, v) = \ell(v)
$$
for all $v \in V$. In the **adjoint problem** the unknown $z$ stands in the second argument: for $g \in H$ we look for $z \in V$ with
$$
a(v, z) = \langle \iota v, g \rangle
$$
for all $v \in V$.

**Galerkin solutions.** For a closed subspace $W$ of $V$, an element $u_W \in W$ with $a(u_W, w) = \ell(w)$ for all $w \in W$ is called a **Galerkin solution** in $W$.

The following hold.

1. (Uniqueness gives existence) The following four are equivalent.
   - (a) The only $u \in V$ with $a(u, v) = 0$ for all $v \in V$ is $0$.
   - (b) The only $z \in V$ with $a(v, z) = 0$ for all $v \in V$ is $0$.
   - (c) For every bounded conjugate-linear $\ell : V \to \mathbb{K}$ the original problem has exactly one solution.
   - (d) For every $\varphi \in \mathscr{L}(V, \mathbb{K})$ there is exactly one $z \in V$ with $a(v, z) = \varphi(v)$ for all $v \in V$.

   If these four hold, there is a real number $c_0$ such that for every $\ell$ the solution in (c) satisfies $\lVert u \rVert \le c_0\lVert \ell \rVert$.

In (2) and (3) assume that the four conditions of (1) hold. Write $z_g$ for the only solution of the adjoint problem for $g \in H$, and for a closed subspace $W \subseteq V$ put
$$
\begin{aligned}
&\eta(W) \\
&\ = \sup\{\operatorname{dist}(z_g, W) : \lVert g \rVert \le 1\} .
\end{aligned}
$$
This supremum is finite.

2. (**Quasi-optimality**) Let $\kappa C^2\eta(W)^2 \le \frac{\alpha}{2}$. Then for every bounded conjugate-linear $\ell$ there is exactly one Galerkin solution $u_W$ in $W$, and for the solution $u$ of the original problem
   $$
   \begin{aligned}
   &\lVert u - u_W \rVert \le \frac{2C}{\alpha}\operatorname{dist}(u, W), \\
   &\lVert \iota(u - u_W) \rVert \\
   &\quad \le C\eta(W)\,\lVert u - u_W \rVert .
   \end{aligned}
   $$
3. (Convergence) Let $(W_m)$ be a sequence of closed subspaces of $V$ with $\operatorname{dist}(v, W_m) \to 0$ for every $v \in V$. Then $\eta(W_m) \to 0$. Hence from some index on there is, for every $\ell$, exactly one Galerkin solution $u_{W_m}$, and $u_{W_m} \to u$.
4. (It can fail in a coarse subspace) Let $V = \mathbf{H}^1_0((0, 1))$ and $H = \mathbf{L}^2((0, 1))$ be the spaces over the reals, $\iota$ the inclusion, and
   $$
   a(u, v) = \langle \mathsf{D}u, \mathsf{D}v \rangle - 12\langle u, v \rangle .
   $$
   Then the assumptions of this entry and the four conditions of (1) hold. However, for the element $b \in V$ given by the function with values $0$, $1$, $0$ at $0$, $\frac{1}{2}$, $1$ that is affine in between, and $W = \operatorname{span}(b)$, we have $a(b, b) = 0$. Hence if $\ell(b) \ne 0$ there is no Galerkin solution in $W$, and if $\ell(b) = 0$ every element of $W$ is a Galerkin solution.
5. (Linear system) If $b_1, \dots, b_n$ is a basis of $W$, then $W$ is a closed subspace, and for $x_1, \dots, x_n \in \mathbb{K}$ the element $\sum_{j=1}^{n}x_jb_j$ is a Galerkin solution exactly when
   $$
   \sum_{j=1}^{n}a(b_j, b_i)\,x_j = \ell(b_i)
   $$
   for all $i$ with $1 \le i \le n$.
:::

## 직관

[[galerkin-method-and-cea-lemma|갤러킨 방법과 세아의 보조정리]]는 강압적인 형식을 다룹니다. 강압적이면 어떤 부분공간을 골라도 갤러킨 해가 있고 오차가 가장 좋은 어림의 상수배 안에 듭니다. 방정식 $-\operatorname{lap}u - k^2u = f$의 형식에는 $-k^2\lVert u \rVert^2$이 있어서 $k$가 크면 강압적이 아닙니다. 그래도 빼는 항은 콤팩트한 포함사상으로 잰 크기이므로 본래의 노름보다 약합니다. 이 항목은 그 약함을 써서 강압적인 경우의 결론을 되찾습니다.

한쪽으로 기운 시소에 비길 수 있습니다. 강압적인 형식은 어디를 눌러도 제자리로 돌아오는 시소입니다. 여기서는 몇 안 되는 방향에서 반대쪽이 더 무겁습니다. 그 방향까지 나타낼 만큼 부분공간이 넉넉하면 저울이 바로 서고, 모자라면 (4)처럼 평형이 깨집니다.

증명의 열쇠는 오차 $e = u - u_W$의 약한 크기 $\lVert \iota e \rVert$가 강한 크기 $\lVert e \rVert$보다 훨씬 작다는 것입니다. $\iota e$를 오른쪽에 둔 수반 문제를 풀면 $\lVert \iota e \rVert^2 = a(e, z)$이고, 갤러킨 해의 뜻에서 $a(e, w) = 0$이므로 $z$를 $z - w$로 바꿀 수 있습니다. 그래서 $W$가 $z$를 잘 어림하는 만큼 작아집니다. 이때 $a(e, \cdot)$의 둘째 자리에 들어갈 것이 필요하므로 수반 문제의 해는 둘째 자리에 있어야 합니다. 본래의 문제의 해와 자리가 바뀐 것입니다.

(2)의 가정은 오른쪽 $\ell$이나 해 $u$가 아니라 형식과 $W$만의 조건입니다. 헬름홀츠 방정식에서는 $\kappa$가 $k^2$의 크기이므로, $k$가 클수록 $W$가 수반 문제의 해를 더 정확히 어림해야 합니다.

## 증명

:::idea
형식에 $\kappa\langle \iota u, \iota v \rangle$를 더하면 강압적이 되므로 $a$의 작용소는 가역인 작용소에서 콤팩트 작용소를 뺀 것이고, (1)은 프레드홀름 양자택일이다. (2)는 오차를 수반 문제에 넣어 약한 노름을 $\eta(W)$로 누르고 고르딩 꼴의 부등식에 넣는 것이다.
:::

:::hint
모든 $x, y \in V$에서 $a(x, y) = \langle x, By \rangle$인 $B$를 잡고 $B + \kappa\iota^*\iota$를 보라. $a(u, \cdot) = 0$은 $B$와 $B^*$ 가운데 어느 쪽의 핵에 관한 말인가?
:::

:::hint
$e = u - u_W$이면 모든 $w \in W$에서 $a(e, w) = 0$이다. $g = \iota e$로 수반 문제를 풀고 $v = e$를 넣어라.
:::

:::hint
갤러킨 해의 존재는 따로 증명하지 않아도 된다. $a$를 $W$에서만 보아도 같은 가정이 성립하므로 (1)을 $W$에 쓴다.
:::

:::proof
**작용소로 옮기기.** [[lax-milgram-theorem|랙스–밀그램 정리]]의 (1)에 의해 모든 $x, y \in V$에서 $a(x, y) = \langle x, By \rangle$인 $B \in \mathscr{L}(V)$가 하나 있다. 콤팩트 작용소는 유계이므로([[compact-operator|콤팩트 작용소]]의 (2)) $\iota$의 [[hilbert-space-adjoint|수반작용소]] $\iota^* : H \to V$가 있다. $A = B + \kappa\iota^*\iota$로 두면
$$
\begin{aligned}
&\langle x, Ay \rangle \\
&\quad = a(x, y) + \kappa\langle \iota x, \iota y \rangle
\end{aligned}
$$
이다. 오른쪽은 $(x, y)$의 유계인 반쌍선형 형식이고
$$
\begin{aligned}
|\langle v, Av \rangle| &\ge \operatorname{Re}a(v, v) + \kappa\lVert \iota v \rVert^2 \\
&\ge \alpha\lVert v \rVert^2
\end{aligned}
$$
이므로 상수 $\alpha$로 강압적이다. 랙스–밀그램 정리의 (2)에 의해 $A$는 가역이다. $K = \kappa A^{-1}\iota^*\iota$로 두면 콤팩트 작용소 항목의 (3)에 의해 $K$는 콤팩트이고
$$
B = A(i_V - K)
$$
이다.

**(1).** $D = i_V - K$로 두자. 수반작용소 항목의 (2)에 의해 $B^* = D^*A^*$이고, $A^*$는 가역이다([[invertible-operators-and-neumann-series|가역인 작용소와 노이만 급수]]의 (2)의 (iii)). $A$와 $A^*$가 전단사이므로 $B$가 단사인 것은 $D$가 단사인 것과 같고, $B^*$가 단사인 것은 $D^*$가 단사인 것과 같다. [[fredholm-alternative|프레드홀름 양자택일]]의 (1)에 의해 $D$가 단사인 것, $D^*$가 단사인 것, $D$가 가역인 것은 같은 말이다. $B$가 가역인 것은 $D = A^{-1}B$가 가역인 것과 같고, 또 $B^*$가 가역인 것과 같다. 따라서 다음 넷이 서로 같은 말이다: $B$가 단사이다, $B^*$가 단사이다, $B$가 가역이다, $B^*$가 가역이다.

모든 $v$에서 $a(u, v) = \langle u, Bv \rangle = \langle B^*u, v \rangle$이므로 (a)는 $B^*$가 단사라는 말이다. $a(v, z) = \langle v, Bz \rangle$이므로 (b)는 $B$가 단사라는 말이다.

$\ell$이 유계인 켤레선형 함수이면 [[riesz-representation-in-hilbert-space|리스 표현 정리]]의 (2)를 켤레를 취한 함수에 써서, 모든 $v$에서 $\ell(v) = \langle f, v \rangle$이고 $\lVert f \rVert = \lVert \ell \rVert$인 $f \in V$를 하나 얻는다. 거꾸로 $f \in V$마다 이 식은 유계인 켤레선형 함수를 정한다. 본래의 문제는 $B^*u = f$이므로 (c)는 $B^*$가 전단사라는 말이다. 마찬가지로 $\varphi \in \mathscr{L}(V, \mathbb{K})$를 나타내는 벡터를 $y$라 하면 (d)의 식은 $Bz = y$이고, (d)는 $B$가 전단사라는 말이다. $B$나 $B^*$가 전단사이면 단사이므로 위의 넷이 모두 성립하고, 가역이면 전단사이다. 따라서 (a)–(d)는 서로 같은 말이다. 이때 $u = (B^*)^{-1}f$이므로 $c_0 = \lVert (B^*)^{-1} \rVert_{\mathrm{op}}$로 둘 수 있다.

**수반 문제의 해.** (1)의 조건이 성립한다고 하자. 모든 $v$에서 $\langle \iota v, g \rangle = \langle v, \iota^*g \rangle$이므로 $z_g = B^{-1}\iota^*g$이다. $T = B^{-1}\iota^* : H \to V$는 유계 작용소이고, $\lVert g \rVert \le 1$이면 [[distance-to-a-set|점과 집합 사이의 거리]]의 (1)에 의해 $\operatorname{dist}(z_g, W) \le \lVert Tg - 0 \rVert \le \lVert T \rVert_{\mathrm{op}}$이다. 따라서 $\eta(W)$는 유한하다. $T$가 선형이므로 $g \ne 0$이면 $z_g = \lVert g \rVert\,z_{g/\lVert g \rVert}$이고, 모든 $g \in H$에서 $\operatorname{dist}(z_g, W) \le \eta(W)\lVert g \rVert$이다.

**(2)의 어림.** $u$가 본래의 문제의 해이고 $u_W \in W$가 갤러킨 해라 하자. $e = u - u_W$로 두면 모든 $w \in W$에서 $a(e, w) = \ell(w) - \ell(w) = 0$이다. $g = \iota e$로 수반 문제를 풀면 모든 $w \in W$에서
$$
\begin{aligned}
\lVert \iota e \rVert^2 &= \langle \iota e, g \rangle = a(e, z_g) \\
&= a(e, z_g - w) \\
&\le C\lVert e \rVert\,\lVert z_g - w \rVert
\end{aligned}
$$
이다. $w$에 대한 하한을 취하면 오른쪽은 $C\lVert e \rVert\,\eta(W)\lVert \iota e \rVert$ 이하가 되므로
$$
\lVert \iota e \rVert \le C\eta(W)\lVert e \rVert
$$
이다($\iota e = 0$이면 분명하다). 둘째 부등식을 얻었다.

$w \in W$이면 $u_W - w \in W$이므로 $a(e, e) = a(e, u - w) - a(e, u_W - w) = a(e, u - w)$이다. 고르딩 꼴의 부등식과 가정에 의해
$$
\begin{aligned}
\alpha\lVert e \rVert^2 &\le \operatorname{Re}a(e, e) + \kappa\lVert \iota e \rVert^2 \\
&\le C\lVert e \rVert\,\lVert u - w \rVert \\
&\quad + \kappa C^2\eta(W)^2\lVert e \rVert^2 \\
&\le C\lVert e \rVert\,\lVert u - w \rVert + \frac{\alpha}{2}\lVert e \rVert^2
\end{aligned}
$$
이다. 따라서 $\lVert e \rVert \le \frac{2C}{\alpha}\lVert u - w \rVert$이고, $w$에 대한 하한을 취하면 첫째 부등식이다.

**(2)의 존재와 유일성.** $W$는 내적을 제한하여 힐베르트 공간이고([[hilbert-space|힐베르트 공간]]의 (2)의 (i)), $\iota$를 $W$로 제한한 것은 콤팩트이며(콤팩트 작용소 항목의 (4)), $a$를 $W$로 제한한 것은 같은 $C$, $\alpha$, $\kappa$로 두 부등식을 만족한다. 따라서 $W$에서도 (1)을 쓸 수 있다. 모든 $w \in W$에서 $a(d, w) = 0$인 $d \in W$는 $\ell = 0$일 때의 갤러킨 해이고, 이때 본래의 문제의 해는 $0$이다. 앞의 어림에 의해 $\lVert 0 - d \rVert \le \frac{2C}{\alpha}\operatorname{dist}(0, W) = 0$이므로 $d = 0$이다. 곧 $W$에서 (a)가 성립하므로 (c)가 성립하고, $\ell$을 $W$로 제한한 것에 대한 해가 정확히 하나 있다. 그것이 $u_W$이다.

**(3).** [[schauder-theorem-on-adjoints|샤우더 정리]]의 (4)에 의해 $\iota^*$는 콤팩트이고, 따라서 $T = B^{-1}\iota^*$도 콤팩트이다. $\varepsilon > 0$이라 하자. 콤팩트 작용소 항목의 (1)의 (c)에 의해 $H$의 닫힌 단위 공의 유한 부분집합 $G$가 있어, $\lVert g \rVert \le 1$인 모든 $g$에 대하여 $\lVert Tg - Tg' \rVert < \varepsilon$인 $g' \in G$가 있다. $G$가 유한하므로 어떤 번호부터는 모든 $g' \in G$에서 $\operatorname{dist}(Tg', W_m) < \varepsilon$이다. 점과 집합 사이의 거리 항목의 (3)에 의해
$$
\begin{aligned}
&\operatorname{dist}(Tg, W_m) \\
&\quad \le \lVert Tg - Tg' \rVert + \operatorname{dist}(Tg', W_m) \\
&\quad < 2\varepsilon
\end{aligned}
$$
이므로 $\eta(W_m) \le 2\varepsilon$이다. 곧 $\eta(W_m) \to 0$이다. 어떤 번호부터 (2)의 가정이 성립하고, $\lVert u - u_{W_m} \rVert \le \frac{2C}{\alpha}\operatorname{dist}(u, W_m) \to 0$이다.

**(4).** [[sobolev-space-h1|𝐇¹의 내적]]에서 $\lVert v \rVert^2_{\mathbf{H}^1} = \lVert v \rVert^2 + \lVert \mathsf{D}v \rVert^2$이므로 $|a(u, v)| \le 12\lVert u \rVert_{\mathbf{H}^1}\lVert v \rVert_{\mathbf{H}^1}$이고 $a(v, v) = \lVert v \rVert^2_{\mathbf{H}^1} - 13\lVert v \rVert^2$이다. 포함사상은 [[rellich-theorem|렐리히 정리]]의 (1)에 의해 콤팩트이다. 따라서 $C = 12$, $\alpha = 1$, $\kappa = 13$으로 가정이 성립한다.

[[dirichlet-eigenvalues-of-a-bounded-open-set|디리클레 고윳값]]의 (5)의 (iii)에 의해 $(0, 1)$의 디리클레 고윳값은 자연수 $m$에 대한 $\pi^2m^2$이다. $3 < \pi < \frac{16}{5}$이므로([[trigonometric-values-and-pi-estimates|π의 어림]]의 (3)) $\pi^2 < 10.24 < 12 < 36 < 4\pi^2$이고 $12$는 고윳값이 아니다. 그 항목의 (7)의 (i)를 $f = 0$으로 쓰면 (b)가 성립한다.

$b$를 주는 함수의 기울기는 $2$와 $-2$이므로 $\lVert \mathsf{D}b \rVert^2 = 4$이고
$$
\lVert b \rVert^2 = 2\int_0^{1/2}(2x)^2\,dx = \frac{1}{3}
$$
이다. 따라서 $a(b, b) = 4 - \frac{12}{3} = 0$이다. $W$의 원소 $sb$, $s'b$에서 $a(sb, s'b) = 0$이므로 $sb$가 갤러킨 해인 것은 모든 실수 $s'$에서 $\ell(s'b) = 0$인 것, 곧 $\ell(b) = 0$인 것과 같다.

**(5).** $W$는 유한차원이므로 닫힌집합이다([[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (3)). $u_W = \sum_{j=1}^{n}x_jb_j$이면 $a(u_W, b_i) = \sum_{j=1}^{n}x_ja(b_j, b_i)$이므로 적은 식은 $a(u_W, b_i) = \ell(b_i)$이다. $w = \sum_{i=1}^{n}y_ib_i$이면 두 쪽이 모두 켤레선형이므로 $a(u_W, w) - \ell(w) = \sum_{i=1}^{n}\overline{y_i}\,\bigl(a(u_W, b_i) - \ell(b_i)\bigr)$이다. 따라서 모든 $b_i$에서 같은 것과 모든 $w \in W$에서 같은 것은 같은 말이다.
:::

## 예시와 반례

:::example[구간에서 조건을 수로 확인하기]
실수 위의 $V = \mathbf{H}^1_0((0, 1))$과 $a(u, v) = \langle \mathsf{D}u, \mathsf{D}v \rangle - 25\langle u, v \rangle$를 봅니다. 방정식 $-u'' - k^2u = f$에서 $k = 5$인 경우입니다. $V$의 내적을 $\langle \mathsf{D}u, \mathsf{D}v \rangle + 25\langle u, v \rangle$로 바꾸면 노름은 본래의 것과 동치이고 $C = 1$, $\alpha = 1$, $\kappa = 50$입니다.

$\eta(W)$를 어림합니다. $\lVert g \rVert \le 1$이면 $z = z_g$는 $-\operatorname{lap}z = F$, $F = g + 25z$의 약한 해입니다. 디리클레 고윳값 항목의 (1)의 (iii)의 정규직교 기저 $e_m$(고윳값 $\pi^2m^2$)으로 계수를 비교하면
$$
\langle F, e_m \rangle = \frac{\pi^2m^2}{\pi^2m^2 - 25}\langle g, e_m \rangle
$$
입니다. 배수의 절댓값은 $m = 1, 2, 3$에서 $0.65$, $2.73$, $1.39$이고 그 뒤로는 $1$에 가까워지며 줄어듭니다. [[orthonormal-basis-of-a-hilbert-space|파스발 항등식]]에 의해 $\lVert F \rVert \le 2.73$입니다. 간격이 $h$인 일차 유한요소의 공간을 $W$라 하면 [[linear-finite-elements-on-an-interval|구간의 일차 유한요소]]의 (3)에 의해
$$
\eta(W) \le 2.73\,\frac{h}{\pi}\sqrt{1 + \frac{25h^2}{\pi^2}}
$$
입니다. (2)의 가정은 $50\,\eta(W)^2 \le \frac{1}{2}$, 곧 $\eta(W) \le 0.1$입니다. $h = \frac{1}{10}$이면 오른쪽이 $0.088$이므로 조건이 성립합니다. 따라서 칸이 $10$개이면 $f$가 무엇이든 갤러킨 해가 하나 있고 오차는 가장 좋은 어림의 $2$배 이하입니다. $f = 1$일 때 실제 배수는 $1.011$입니다.
:::

:::counterexample[칸이 둘이면 풀리지 않고 넷이면 풀리는 방정식]
(4)의 형식에 $\ell(v) = \int_0^1 v$를 주면 본래의 문제는 $-u'' - 12u = 1$, $u(0) = u(1) = 0$이고 해의 가운데 값은 $u(\tfrac{1}{2}) = -0.6024$입니다. 일차 유한요소로 구한 가운데 값은 다음과 같습니다.

| 칸의 수 | 가운데 값 |
|---|---|
| $2$ | 없음 |
| $4$ | $-0.8333$ |
| $8$ | $-0.6484$ |
| $16$ | $-0.6133$ |
| $32$ | $-0.6051$ |

칸이 둘이면 $\ell(b) = \frac{1}{2} \ne 0$이므로 갤러킨 해가 없습니다. 본래의 문제에는 아무 이상이 없습니다. 칸을 늘리면 (3)대로 해에 가까워집니다. 강압적인 형식에서는 이런 일이 생기지 않습니다.
:::

:::counterexample[수반 문제의 자리를 바꾸면 안 된다]
$V = H = \mathbb{C}$, $\iota$가 항등함수이고 $a(u, v) = (1 + i)u\overline{v}$라 합시다. $g \in \mathbb{C}$에 대하여 $a(v, z) = v\overline{g}$의 해는 $(1 + i)\overline{z} = \overline{g}$에서 $z = \frac{g}{1 - i}$입니다. 모르는 것을 첫째 자리에 둔 $a(z', v) = g\overline{v}$의 해는 $z' = \frac{g}{1 + i}$입니다. $g = 1$이면 $z = \frac{1 + i}{2}$이고 $z' = \frac{1 - i}{2}$로 서로 다릅니다. (2)의 증명에서 $\lVert \iota e \rVert^2 = a(e, z)$가 되는 것은 앞의 것입니다.
:::

## 확인 질문

:::check[$\kappa = 0$이면 (2)는 무엇을 말하는가?]
가정 $\kappa C^2\eta(W)^2 \le \frac{\alpha}{2}$가 모든 닫힌 부분공간 $W$에서 성립합니다. 따라서 갤러킨 해가 언제나 하나 있습니다. 증명에서 $\kappa\lVert \iota e \rVert^2$이 없으므로 상수는 $\frac{2C}{\alpha}$ 대신 $\frac{C}{\alpha}$로 줄어들고, 이것이 세아의 보조정리의 상수입니다.
:::

:::check[방정식에 디리클레 고윳값 $k^2$이 들어가면 $W$를 잘 골라 (2)를 쓸 수 있는가?]
쓸 수 없습니다. $a(u, v) = \langle \mathsf{D}u, \mathsf{D}v \rangle - k^2\langle u, v \rangle$에서 $k^2$이 고윳값이면 고유벡터 $u \ne 0$이 모든 $v$에서 $a(u, v) = 0$을 만족합니다. (1)의 (a)가 거짓이므로 $z_g$가 정해지지 않고 $\eta(W)$도 뜻이 없습니다. 본래의 문제부터 해가 없거나 여럿입니다.
:::

:::check[$a(b_j, b_i)$ 대신 $a(b_i, b_j)$로 행렬을 만들면 언제 잘못되는가?]
두 수가 다를 때입니다. (5)의 $i$번째 줄은 시험하는 벡터 $b_i$를 둘째 자리에 두고 모르는 벡터의 기저 $b_j$를 첫째 자리에 둔 것입니다. 모든 $u, v$에서 $a(u, v) = a(v, u)$이면 차이가 없습니다. 일차항 $\langle \mathsf{D}u, v \rangle$가 들어간 형식은 실수 위에서도 두 수가 다를 수 있습니다. 그때 자리를 바꾼 행렬은 실수 위에서 수반 문제의 행렬입니다.
:::
