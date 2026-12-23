---
title: 힐베르트 공간의 리스 표현 정리
title_en: Riesz Representation Theorem in Hilbert Spaces
aliases: [리스–프레셰 표현 정리, 유계 범함수의 표현, 노름을 지키는 연장, Fréchet–Riesz theorem, norm-preserving extension of functionals]
kind: theorem
field: functional-analysis
msc: ["46C05", "46A22"]
level: undergrad
summary: 힐베르트 공간 위의 유계 범함수는 모두 어떤 벡터 하나와의 내적이고 그 벡터의 노름이 범함수의 노름과 같다. 이 대응이 노름을 지키는 켤레선형 전단사임을 보이고, 부분공간 위의 유계 범함수가 노름을 지키는 연장을 정확히 하나 갖는다는 것을 증명한다.
requires: [normed-space, hilbert-space, orthogonal-decomposition-of-a-hilbert-space, extension-from-a-dense-subspace, bounded-linear-operator, space-of-bounded-operators, norms-on-finite-dimensional-spaces, dimension-over-a-field, riesz-representation-theorem, complex-riesz-representation, compact-unit-ball-and-finite-dimension, riesz-fischer-theorem, inner-product-space, complex-inner-product-space, orthogonal-complement, complex-orthogonal-complement, orthogonal-vectors, orthogonality-in-complex-inner-product-space, cauchy-schwarz-inequality, complex-cauchy-schwarz-inequality, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, injective-surjective-bijective, banach-space, normed-space-examples, properties-of-integral-of-complex-valued-function, additivity-of-the-integral, lp-space-on-a-set, geometric-series, absolutely-summable-scalar-function, interior-and-closure, duals-of-lp-spaces]
proof: full
sources:
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "2절 Hilbert Spaces, 2.0.6 Theorem (p.6)"
    checked: original
    note: "(2)와 (3)의 진술이다. 출처는 증명에 'The standard proofs work verbatim.' 이라고만 적는다. 그 증명이 쓰는 직교분해가 앞 항목의 칸토어 완비에서 나온다."
  - ref: arcozzi-functional-analysis
    loc: "2.1.4 F. Riesz representation in Hilbert spaces, Exercise 2.7, Theorem 2.2 와 증명 (p.44), Exercise 2.8 (p.45); 3장 Exercise 3.1 (p.57)"
    checked: original
    note: "Theorem 2.2 는 'F. Riesz Lemma' 라는 이름으로 (2)의 존재와 유일성을 진술한다. 이 사이트의 리스 보조정리는 다른 정리이다. 출처의 증명도 핵의 직교 여공간에서 단위벡터를 하나 잡아 나타내는 벡터를 식으로 준다. Exercise 2.7 이 (1)의 노름의 등식이다. 출처의 내적은 둘째 자리에 대하여 선형이라 나타내는 벡터가 첫째 자리에 온다. Exercise 2.8 은 범함수를 나타내는 벡터로 보내는 사상이 켤레선형인 등거리라는 것을 보이라는 문제로 (3)과 같다. Exercise 3.1 은 닫힌 부분공간 위의 유계 범함수에 노름이 같은 연장이 있고 하나뿐이라는 것을 보이라는 문제이다. (4)는 닫혀 있지 않은 부분공간에서도 진술한다."
  - ref: mathlib4-functional-analysis
    loc: "Mathlib/Analysis/InnerProductSpace/Dual.lean, toDualMap :66, toDual :135"
    checked: original
    note: "앞의 것은 아무 내적공간에서 벡터를 그 벡터와의 내적으로 보내는 노름을 지키는 켤레선형 사상이고(이 항목의 (1)), 뒤의 것은 완비일 때 그것이 전단사라는 것이다((3))."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$와 $\mathbb{K}$ 위의 내적공간은 [[normed-space|노름공간]]의 것이고, 힐베르트 공간은 [[hilbert-space|힐베르트 공간]]의 것이다. 노름공간 $X$에 대하여 $\mathscr{L}(X, \mathbb{K})$는 [[space-of-bounded-operators|유계 작용소의 공간]]의 것이고, 그 원소는 [[duals-of-lp-spaces|수열공간의 유계 범함수]]에서 이름 붙인 $X$ 위의 유계 범함수이다. $\lVert \cdot \rVert_{\mathrm{op}}$는 [[bounded-linear-operator|유계 작용소와 작용소 노름]]의 것이다. 켤레 $\overline{\alpha}$는 $\mathbb{K} = \mathbb{R}$이면 $\alpha$ 자신이다.

$V$는 $\mathbb{K}$ 위의 내적공간, $H$는 $\mathbb{K}$ 위의 힐베르트 공간이다. $u \in V$에 대하여 $x \in V$에서의 값이 $\langle x, u \rangle$인 함수를 $f_u : V \to \mathbb{K}$라 하자.

1. (내적이 주는 범함수) 모든 $u \in V$에서 $f_u \in \mathscr{L}(V, \mathbb{K})$이고 $\lVert f_u \rVert_{\mathrm{op}} = \lVert u \rVert$이다. $u, u' \in V$이고 $\alpha \in \mathbb{K}$이면 $f_{u + u'} = f_u + f_{u'}$, $f_{\alpha u} = \overline{\alpha} f_u$이다. $f_u = f_{u'}$이면 $u = u'$이다.
2. (리스 표현 정리) $\varphi \in \mathscr{L}(H, \mathbb{K})$이면 모든 $x \in H$에서
   $$
   \varphi(x) = \langle x, u \rangle
   $$
   인 $u \in H$가 정확히 하나 있다. 이 $u$를 $\varphi$를 **나타내는 벡터**라 한다. $\lVert u \rVert = \lVert \varphi \rVert_{\mathrm{op}}$이다.
3. (켤레선형 전단사)
   - (i) $u$를 $f_u$로 보내는 사상 $H \to \mathscr{L}(H, \mathbb{K})$는 노름을 지키는 켤레선형 전단사이다. $\mathbb{K} = \mathbb{R}$이면 선형이다.
   - (ii) $\langle f_u, f_v \rangle = \langle v, u \rangle$로 정하면 이것은 $\mathscr{L}(H, \mathbb{K})$ 위의 내적이고, 그것이 정하는 노름은 $\lVert \cdot \rVert_{\mathrm{op}}$이다. 이 내적으로 $\mathscr{L}(H, \mathbb{K})$는 힐베르트 공간이다.
4. (노름을 지키는 연장은 하나) $M$이 $H$의 부분공간이고 $f \in \mathscr{L}(M, \mathbb{K})$라 하자. $M$은 닫힌집합이 아니어도 된다. 그러면 모든 $x \in M$에서 $\varphi(x) = f(x)$이고 $\lVert \varphi \rVert_{\mathrm{op}} = \lVert f \rVert_{\mathrm{op}}$인 $\varphi \in \mathscr{L}(H, \mathbb{K})$가 정확히 하나 있다. 이 $\varphi$를 나타내는 벡터는 $M$의 폐포에 든다.
5. (유한차원에서의 일치) $H$가 유한차원이면 모든 선형사상 $\varphi : H \to \mathbb{K}$는 유계이고, (2)의 나타내는 벡터는 $\mathbb{K} = \mathbb{R}$이면 [[riesz-representation-theorem|리스 표현 정리]], $\mathbb{K} = \mathbb{C}$이면 [[complex-riesz-representation|복소 리스 표현 정리]]의 (1)의 나타내는 벡터와 같은 벡터이다.

이 정리는 [[compact-unit-ball-and-finite-dimension|단위 공이 콤팩트인 노름공간은 유한차원이다]]의 (1)의 리스 보조정리, 그리고 [[riesz-fischer-theorem|리스–피셔 정리 (L¹)]]와 이름이 비슷하지만 다른 정리이다.
:::

:::english
The convention on scalars $\mathbb{K}$ and inner product spaces over $\mathbb{K}$ are as in the entry on normed spaces, and Hilbert spaces are as in the entry on Hilbert spaces. For a normed space $X$, $\mathscr{L}(X, \mathbb{K})$ is as in the entry on the space of bounded operators, and its elements are the bounded functionals on $X$ named in the entry on bounded functionals on sequence spaces. $\lVert \cdot \rVert_{\mathrm{op}}$ is as in the entry on bounded operators and the operator norm. The conjugate $\overline{\alpha}$ is $\alpha$ itself if $\mathbb{K} = \mathbb{R}$.

$V$ is an inner product space over $\mathbb{K}$ and $H$ is a Hilbert space over $\mathbb{K}$. For $u \in V$ let $f_u : V \to \mathbb{K}$ be the function whose value at $x \in V$ is $\langle x, u \rangle$.

1. (Functionals given by the inner product) For every $u \in V$ we have $f_u \in \mathscr{L}(V, \mathbb{K})$ and $\lVert f_u \rVert_{\mathrm{op}} = \lVert u \rVert$. If $u, u' \in V$ and $\alpha \in \mathbb{K}$, then $f_{u + u'} = f_u + f_{u'}$ and $f_{\alpha u} = \overline{\alpha} f_u$. If $f_u = f_{u'}$, then $u = u'$.
2. (Riesz representation theorem) If $\varphi \in \mathscr{L}(H, \mathbb{K})$, then there is exactly one $u \in H$ with
   $$
   \varphi(x) = \langle x, u \rangle
   $$
   for all $x \in H$. This $u$ is called the **representing vector** of $\varphi$. We have $\lVert u \rVert = \lVert \varphi \rVert_{\mathrm{op}}$.
3. (A conjugate-linear bijection)
   - (i) The map $H \to \mathscr{L}(H, \mathbb{K})$ sending $u$ to $f_u$ is a norm-preserving conjugate-linear bijection. If $\mathbb{K} = \mathbb{R}$, it is linear.
   - (ii) Setting $\langle f_u, f_v \rangle = \langle v, u \rangle$ defines an inner product on $\mathscr{L}(H, \mathbb{K})$, and the norm it determines is $\lVert \cdot \rVert_{\mathrm{op}}$. With this inner product $\mathscr{L}(H, \mathbb{K})$ is a Hilbert space.
4. (There is one norm-preserving extension) Let $M$ be a subspace of $H$ and $f \in \mathscr{L}(M, \mathbb{K})$. $M$ need not be closed. Then there is exactly one $\varphi \in \mathscr{L}(H, \mathbb{K})$ with $\varphi(x) = f(x)$ for all $x \in M$ and $\lVert \varphi \rVert_{\mathrm{op}} = \lVert f \rVert_{\mathrm{op}}$. The representing vector of this $\varphi$ lies in the closure of $M$.
5. (Agreement in finite dimension) If $H$ is finite-dimensional, then every linear map $\varphi : H \to \mathbb{K}$ is bounded, and the representing vector of (2) is the same vector as the representing vector of (1) in the entry on the Riesz representation theorem if $\mathbb{K} = \mathbb{R}$, and in the entry on the complex Riesz representation theorem if $\mathbb{K} = \mathbb{C}$.

This theorem has a similar name to Riesz's lemma in (1) of the entry on normed spaces with compact unit ball, and to the Riesz–Fischer theorem, but it is a different theorem.
:::

## 직관

범함수는 벡터마다 수를 하나 주는 측정입니다. 벡터 $u$ 하나를 정해 두고 다른 벡터와 내적을 하는 것은 가장 단순한 측정입니다. 이 정리는 힐베르트 공간에서 연속이고 선형인 측정은 모두 이런 것뿐이라고 말합니다.

그림으로 보면 이렇습니다. $\varphi$가 $0$이 아니면, 값이 $0$인 벡터 전체는 원점을 지나는 큰 평면입니다. $\varphi$가 유계이면 이 평면은 닫혀 있고, 그래서 평면에 수직인 방향이 있습니다. $\varphi$의 값은 그 방향으로 얼마나 나아갔는지만으로 정해집니다. 나타내는 벡터 $u$는 그 수직 방향을 가리키고 길이가 $\varphi$의 크기입니다.

(4)도 이 그림으로 읽을 수 있습니다. 부분공간 $M$ 위에서만 아는 측정을 전체로 넓힐 때, $M$에 수직인 방향으로 기울기를 조금이라도 주면 $u$가 길어집니다. 크기를 늘리지 않는 연장은 수직 방향을 $0$으로 보내는 것 하나입니다.

## 증명

:::idea
$\varphi$가 $0$이 아니면 핵은 전체가 아닌 닫힌 부분공간이므로 핵에 직교하는 단위벡터 $z$가 있다. $x$에서 $z$의 알맞은 배수를 빼어 핵에 들게 하면 $\varphi(x)$가 $\langle x, z \rangle$의 배수임을 안다. (4)는 $M$의 폐포까지 연장한 뒤 그 힐베르트 공간에서 나타내는 벡터를 찾는다.
:::

:::hint
$\varphi(z) \ne 0$일 때 $\varphi(x - \alpha z) = 0$이 되는 스칼라 $\alpha$는 무엇인가?
:::

:::hint
내적의 둘째 자리로 스칼라를 옮길 때 켤레가 붙는다.
:::

:::hint
(4)의 유일성에서, 연장 둘을 나타내는 벡터의 차는 $M$의 모든 벡터와 직교한다. 그 가운데 하나가 $M$의 폐포에 든다면 피타고라스 정리를 쓸 수 있다.
:::

:::proof
**(1).** 내적이 첫째 자리에 대하여 선형이므로 $f_u$는 선형이다. 코시–슈바르츠 부등식에 의해 $|f_u(x)| \le \lVert u \rVert\, \lVert x \rVert$이므로 $f_u$는 유계이고 $\lVert f_u \rVert_{\mathrm{op}} \le \lVert u \rVert$이다. 거꾸로 모든 $x \in V$에서 $|\langle x, u \rangle| \le \lVert f_u \rVert_{\mathrm{op}} \lVert x \rVert$이므로 힐베르트 공간의 (6)에 의해 $\lVert u \rVert \le \lVert f_u \rVert_{\mathrm{op}}$이다. 두 등식은 둘째 자리의 성질([[inner-product-space|내적과 내적공간]]의 (1), [[complex-inner-product-space|복소 내적과 복소 내적공간]]의 (1))이다. $f_u = f_{u'}$이면 $f_{u - u'} = f_u - f_{u'}$은 영사상이므로 $\lVert u - u' \rVert = 0$이다.

**(2).** 유일성과 노름의 등식은 (1)이다. 존재를 보인다. $\varphi$가 영사상이면 $u = 0_H$로 둔다. $\varphi$가 영사상이 아니라 하자. $N = \operatorname{Ker} \varphi$는 유계 작용소와 작용소 노름의 (5)에 의해 $H$의 닫힌 부분공간이고 $N \ne H$이다. [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (5)에 의해 $N^\perp \ne \{0_H\}$이므로, $N^\perp$에 단위벡터 $z$가 있다. $N \cap N^\perp = \{0_H\}$이므로 $z \notin N$이고 $\varphi(z) \ne 0$이다.

$x \in H$라 하자. $\varphi\bigl(x - \varphi(x)\varphi(z)^{-1} z\bigr) = 0$이므로 괄호 안의 벡터는 $N$에 들고 $z$와 직교한다. $\langle z, z \rangle = 1$이므로
$$
\langle x, z \rangle = \varphi(x)\, \varphi(z)^{-1}
$$
이다. 따라서
$$
\begin{aligned}
\varphi(x) &= \varphi(z) \langle x, z \rangle \\
&= \langle x, \overline{\varphi(z)}\, z \rangle
\end{aligned}
$$
이고, $u = \overline{\varphi(z)}\, z$가 구하는 벡터이다.

**(3).** (i)은 (1)과 (2)를 모은 것이다. $\mathbb{K} = \mathbb{R}$이면 $\overline{\alpha} = \alpha$이다.

(ii) (i)에 의해 $\mathscr{L}(H, \mathbb{K})$의 원소마다 그것을 $f_u$로 쓰는 $u$가 정확히 하나 있으므로 식은 뜻이 있다. $\alpha f_u + f_{u'} = f_{\overline{\alpha} u + u'}$이므로
$$
\begin{aligned}
\langle \alpha f_u + f_{u'}, f_v \rangle &= \langle v, \overline{\alpha} u + u' \rangle \\
&= \alpha \langle v, u \rangle + \langle v, u' \rangle
\end{aligned}
$$
이고, 첫째 자리에 대하여 선형이다. 자리를 바꾸면 켤레가 되는 것은 $H$의 내적에서 온다. $\langle f_u, f_u \rangle = \langle u, u \rangle = \lVert u \rVert^2 = \lVert f_u \rVert_{\mathrm{op}}^2$이므로 이것은 내적이고 그것이 정하는 노름은 $\lVert \cdot \rVert_{\mathrm{op}}$이다. 이 노름으로 $\mathscr{L}(H, \mathbb{K})$는 유계 작용소의 공간의 (5)에 의해 바나흐 공간이다.

**(4).** $M$의 폐포를 $N$이라 하자. [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (5)에 의해 $f$를 연장하는 $g \in \mathscr{L}(N, \mathbb{K})$가 있고 $\lVert g \rVert_{\mathrm{op}} = \lVert f \rVert_{\mathrm{op}}$이다. $N$은 닫힌 부분공간이므로 힐베르트 공간이다. (2)를 $N$에 쓰면 모든 $x \in N$에서 $g(x) = \langle x, v \rangle$이고 $\lVert v \rVert = \lVert g \rVert_{\mathrm{op}}$인 $v \in N$이 있다. $\varphi = f_v \in \mathscr{L}(H, \mathbb{K})$로 두면 $\varphi$는 $f$를 연장하고 $\lVert \varphi \rVert_{\mathrm{op}} = \lVert v \rVert = \lVert f \rVert_{\mathrm{op}}$이다.

$\psi \in \mathscr{L}(H, \mathbb{K})$도 $f$를 연장하고 $u$가 $\psi$를 나타내는 벡터라 하자. 모든 $x \in M$에서 $\langle x, u - v \rangle = f(x) - f(x) = 0$이므로 $u - v \in M^\perp$이고, 힐베르트 공간의 직교분해의 (1)의 (ii)에 의해 $M^\perp = N^\perp$이다. $v \in N$이므로 $v \perp u - v$이고 피타고라스 정리([[orthogonal-vectors|직교]]의 (5), [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]]의 (5))에 의해
$$
\lVert u \rVert^2 = \lVert v \rVert^2 + \lVert u - v \rVert^2
$$
이다. $\lVert \psi \rVert_{\mathrm{op}} = \lVert f \rVert_{\mathrm{op}}$이면 $\lVert u \rVert = \lVert v \rVert$이므로 $u = v$이고 $\psi = \varphi$이다.

**(5).** $H$가 유한차원이면 [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (4)에 의해 모든 선형사상 $H \to \mathbb{K}$가 유계이다. 두 벡터는 "모든 $x \in H$에서 $\varphi(x) = \langle x, u \rangle$"라는 같은 조건으로 정해지고, 그런 $u$는 하나뿐이다.
:::

## 예시와 반례

:::example[좌표의 가중합]
$\ell^2(\mathbb{N})$에서 $\varphi(x) = \sum_{n=1}^{\infty} 2^{-n} x(n)$은 $u(n) = 2^{-n}$과의 내적입니다. 따라서 유계 범함수이고, 노름은
$$
\begin{aligned}
\lVert \varphi \rVert_{\mathrm{op}} &= \lVert u \rVert \\
&= \Bigl(\sum_{n=1}^{\infty} 4^{-n}\Bigr)^{1/2} = \frac{1}{\sqrt{3}}
\end{aligned}
$$
입니다. $\lVert x \rVert \le 1$인 $x$ 가운데 $|\varphi(x)|$가 이 값이 되는 것으로 $x = \sqrt{3}\, u$가 있습니다.
:::

:::counterexample[완비가 아닌 공간의 구간 적분]
$V = C([0, 1], \mathbb{K})$에 내적 $\langle f, g \rangle = \int_0^1 f(t)\, \overline{g(t)}\, dt$를 주고 $\varphi(f) = \int_0^{1/2} f(t)\, dt$로 둡시다. $|\varphi(f)| \le \int_0^1 |f(t)|\, dt \le \lVert f \rVert$이므로 $\varphi$는 유계 범함수입니다. 연속함수 $u$가 $\varphi$를 나타낸다고 합시다. $f(t) = \max\{t - \frac{1}{2}, 0\}\, u(t)$를 넣으면
$$
\int_{1/2}^{1} \bigl(t - \tfrac{1}{2}\bigr) |u(t)|^2\, dt = 0
$$
이므로 $\frac{1}{2} < t \le 1$에서 $u(t) = 0$입니다. $f(t) = \max\{\frac{1}{2} - t, 0\}\, (u(t) - 1)$을 넣고 $\langle f, u \rangle$에서 $\varphi(f)$를 빼면
$$
\int_0^{1/2} \bigl(\tfrac{1}{2} - t\bigr) |u(t) - 1|^2\, dt = 0
$$
이므로 $0 \le t < \frac{1}{2}$에서 $u(t) = 1$입니다. 이런 $u$는 $\frac{1}{2}$에서 연속일 수 없습니다. (2)에서 완비를 빼면 나타내는 벡터가 없을 수 있습니다.
:::

:::counterexample[내적에서 오지 않는 노름에서의 여러 연장]
$\mathbb{R}^2$에 노름 $\lVert x \rVert_X = |x_1| + |x_2|$를 주고, 부분공간 $M = \{(s, 0) : s \in \mathbb{R}\}$ 위에서 $f(s, 0) = s$라 합시다. $f$의 노름은 $1$입니다. $c$가 $|c| \le 1$인 실수이면 $\varphi_c(x) = x_1 + c x_2$는 $f$를 연장하고 $|\varphi_c(x)| \le \lVert x \rVert_X$이므로 노름이 $1$입니다. 노름을 지키는 연장이 무한히 많습니다. 같은 $f$를 표준내적의 노름으로 재면 $\varphi_c$의 노름은 $\sqrt{1 + c^2}$이고 $c = 0$만 남습니다.
:::

## 확인 질문

:::check[$H$가 힐베르트 공간이고 $\varphi \in \mathscr{L}(H, \mathbb{K})$가 영사상이 아니면 $\operatorname{Ker} \varphi$의 직교 여공간은 몇 차원인가?]
$1$차원입니다. $u$가 $\varphi$를 나타내는 벡터이면 $\operatorname{Ker} \varphi = \{u\}^\perp$이고, 그 직교 여공간은 힐베르트 공간의 직교분해의 (4)에 의해 $\operatorname{span}_{\mathbb{K}} \{u\}$의 폐포입니다. 유한차원 부분공간은 닫혀 있으므로 폐포는 자신이고, $u \ne 0_H$이므로 $1$차원입니다.
:::

:::check[$H$가 힐베르트 공간이고 $\varphi \in \mathscr{L}(H, \mathbb{K})$가 영사상이 아닐 때, $x \in H$에서 $\operatorname{Ker} \varphi$까지의 거리는 얼마인가?]
$|\varphi(x)| / \lVert \varphi \rVert_{\mathrm{op}}$입니다. 나타내는 벡터를 $u$라 하면 $x$에서 $\operatorname{Ker} \varphi$로의 직교사영을 뺀 것은 $x$의 $\operatorname{span}_{\mathbb{K}} \{u\}$로의 직교사영 $\langle x, u \rangle \lVert u \rVert^{-2} u$입니다. 그 노름은 $|\langle x, u \rangle| / \lVert u \rVert$이고 $\lVert u \rVert = \lVert \varphi \rVert_{\mathrm{op}}$입니다.
:::
