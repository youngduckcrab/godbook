---
title: 자기수반작용소의 연속 함수 계산
title_en: The Continuous Functional Calculus for Self-Adjoint Operators
aliases: [연속 함수 계산, 자기수반작용소에 연속함수를 대입하기, 양의 작용소, continuous functional calculus, positive operator]
kind: theorem
field: functional-analysis
msc: ["47A60", "47B15"]
level: grad
summary: 힐베르트 공간의 유계 자기수반작용소에 스펙트럼 위의 연속함수를 대입하는 방법이 꼭 하나 있고, 작용소 노름이 함수의 고른 노름과 같다는 정리. 켤레는 수반작용소로, 음이 아닌 함수는 양의 작용소로 가고, 스펙트럼은 함수의 값으로 옮겨지며, 합성과 불변 부분공간과 정칙 함수 계산에 맞는다.
requires: [normed-space, hilbert-space, space-of-bounded-operators, hilbert-space-adjoint, self-adjoint-operator, spectrum-of-an-operator, space-of-bounded-functions-is-banach, polynomial-of-linear-map-over-a-field, spectrum-of-a-self-adjoint-operator, holomorphic-functional-calculus, factorization-of-real-polynomials, unitary-and-normal-operators, invertible-operators-and-neumann-series, stone-weierstrass-theorem, extension-from-a-dense-subspace, integral-of-a-banach-valued-function, cycle-around-a-compact-set]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "6.1.3절의 Lemma 6.1 (p.139)과 Theorem 6.5 (p.140); 7.9.1절 Bounded operators, continuous calculus, spectrum 의 (ii), (iii) (pp.228–229), (v) (p.229)"
    checked: original
    note: "(2)의 등거리 함수 계산, (5)의 스펙트럼과 고유벡터에 해당한다. 출처는 유계가 아닐 수도 있는 자기수반작용소의 측도를 쓰는 함수 계산에서 이것을 얻는다. 이 항목은 측도를 쓰지 않고 다항식의 노름 등식에서 얻는다. 6.1.3절은 L² 에서 함수를 곱하는 작용소의 노름과 스펙트럼을 구하고, '곱셈 작용소에 대입하기'는 그 공간이 ℓ² 인 경우이다."
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "Mathlib/Analysis/CStarAlgebra/ContinuousFunctionalCalculus/Basic.lean:112 continuousFunctionalCalculus, :117 continuousFunctionalCalculus_map_id, :162, :168 의 등거리 함수 계산"
    checked: original
    note: "출처는 C*-대수의 정규원소에서 겔판트 변환으로 만든다."
  - ref: thill-normed-star-algebras
    loc: "(12.1) (p.38), (12.2) (pp.38–39), (19.18) (p.68)"
    checked: original
    note: "(12.1)은 자기수반 원소의 함수 계산을 다항식의 노름 등식과 바이어슈트라스 정리로 얻는 정리이고, 측도와 곱셈적 범함수를 쓰지 않는다. (1)과 (2)의 길과 같다. (19.18)은 스펙트럼이 음이 아닌 것과 이차식의 값이 음이 아닌 것이 같다는 것으로 (3)의 순서와 겹친다. 출처는 복소수 스칼라의 C*-대수에서, 이 항목은 실수 스칼라까지 작용소에서 다룬다."
  - ref: blackadar-farah-absoluteness-for-analysts
    loc: "2.3.4–2.3.6, 2.3.8 (v) (p.8)"
    checked: original
    note: "다항식의 노름 등식, 자기수반 원소의 함수 계산, 함수의 부호와 작용소의 순서이다. (1), (2), (3)에 해당한다. 출처도 선택 공리가 필요하지 않다고 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라 $\mathbb{K}$는 [[normed-space|노름공간]]의 것이고 $H \ne \{0_H\}$는 $\mathbb{K}$ 위의 [[hilbert-space|힐베르트 공간]]이다. $\mathscr{L}(H)$는 [[space-of-bounded-operators|유계 작용소의 공간]], 수반작용소 $T^*$는 [[hilbert-space-adjoint|힐베르트 공간 사이의 수반작용소]], 자기수반은 [[self-adjoint-operator|자기수반작용소]], 스펙트럼 $\operatorname{Sp}(T)$는 [[spectrum-of-an-operator|작용소의 스펙트럼]]의 것이다. 콤팩트 공간 $K$ 위의 연속함수의 바나흐 공간 $C(K, \mathbb{K})$와 고른 노름 $\lVert \cdot \rVert_\infty$는 [[space-of-bounded-functions-is-banach|유계 함수의 공간은 바나흐 공간이다]]의 것이다. 다항식 $p$에 작용소를 대입한 $p(T)$는 [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 것이다.

**양의 작용소.** $A \in \mathscr{L}(H)$가 자기수반이고 모든 $x \in H$에서 $\langle Ax, x \rangle \ge 0$일 때 $A$를 **양의 작용소**(positive operator)라 하고 $A \ge o$로 쓴다. 자기수반작용소 $A$, $B$에서 $B - A \ge o$를 $A \le B$로 쓴다. 이 두 말은 $H = \{0_H\}$에서도 쓴다.

$T \in \mathscr{L}(H)$는 자기수반이고 $K = \operatorname{Sp}(T)$라 하자. [[spectrum-of-a-self-adjoint-operator|자기수반작용소의 스펙트럼]]의 (2)와 (3)에 의해 $K$는 공집합이 아니고 실수로 이루어진 콤팩트 집합이다. 다음이 성립한다.

1. (다항식의 노름) $p \in \mathbb{K}[X]$이면 $\lVert p(T) \rVert_{\mathrm{op}} = \max\{|p(\lambda)| : \lambda \in K\}$이다.
2. (**연속 함수 계산**, continuous functional calculus) 다음을 만족하는 함수 $\Phi : C(K, \mathbb{K}) \to \mathscr{L}(H)$가 정확히 하나 있다. $\Phi$는 연속이고 선형이며, 모든 $f$, $g$에서 $\Phi(fg) = \Phi(f)\Phi(g)$이고, $\Phi(1) = i_H$이고, $\lambda$를 $\lambda$로 보내는 함수를 $T$로 보낸다. $\Phi(f)$를 $f(T)$로 쓴다. 모든 $f$에서 $\lVert f(T) \rVert_{\mathrm{op}} = \lVert f \rVert_\infty$이고, 다항식의 함수에서는 $p(T)$와 같다.
3. (수반과 순서) $f(T)^* = \overline{f}(T)$이다. 따라서 $f(T)$는 정규이고, $f(T)$가 자기수반인 것은 정확히 $f$가 실수값일 때이다. $f(T) \ge o$인 것은 정확히 모든 $\lambda \in K$에서 $f(\lambda) \ge 0$일 때이다.
4. (교환과 불변 부분공간) $f \in C(K, \mathbb{K})$라 하자.
   - (i) 양의 실수 $\varepsilon$마다 $\lVert f(T) - p(T) \rVert_{\mathrm{op}} < \varepsilon$인 $p \in \mathbb{K}[X]$가 있다. $R \in \mathscr{L}(H)$가 $T$와 교환하면 $R$는 $f(T)$와 교환한다.
   - (ii) $M \ne \{0_H\}$이 $H$의 $T$-불변인 닫힌 부분공간이면 $M$은 $f(T)$-불변이고, $\operatorname{Sp}(T|_M) \subseteq K$이며 $f(T)|_M = f(T|_M)$이다.
5. (스펙트럼과 고유벡터) $\operatorname{Sp}(f(T)) = f(K)$이다. $x \in H$이고 $Tx = \lambda x$, $x \ne 0_H$이면 $\lambda \in K$이고 $f(T)x = f(\lambda)x$이다.
6. (합성) $f \in C(K, \mathbb{K})$가 실수값이고 $g \in C(f(K), \mathbb{K})$이면 $(g \circ f)(T) = g(f(T))$이다.
7. (정칙 함수 계산과의 일치) $\mathbb{K} = \mathbb{C}$이고 $U$가 $K$를 포함하는 $\mathbb{C}$의 열린집합이며 $f : U \to \mathbb{C}$가 정칙이면, $f$의 $K$로의 제한에 (2)로 $T$를 대입한 것은 [[holomorphic-functional-calculus|정칙 함수 계산]]의 $f(T)$와 같다.
:::

:::english
Scalars $\mathbb{K}$, Hilbert spaces, $\mathscr{L}(H)$, adjoints, self-adjoint operators, the spectrum $\operatorname{Sp}(T)$, the Banach space $C(K, \mathbb{K})$ with the uniform norm, and $p(T)$ for a polynomial $p$ are as in their entries; $H \ne \{0_H\}$.

**Positive operators.** A self-adjoint $A \in \mathscr{L}(H)$ with $\langle Ax, x \rangle \ge 0$ for all $x$ is called positive, written $A \ge o$; for self-adjoint $A$, $B$, $A \le B$ means $B - A \ge o$. Both are used for $H = \{0_H\}$ as well.

Let $T \in \mathscr{L}(H)$ be self-adjoint and $K = \operatorname{Sp}(T)$, a nonempty compact set of real numbers.

1. (Norms of polynomials) $\lVert p(T) \rVert_{\mathrm{op}} = \max\{|p(\lambda)| : \lambda \in K\}$ for $p \in \mathbb{K}[X]$.
2. (Continuous functional calculus) There is exactly one continuous linear map $\Phi : C(K, \mathbb{K}) \to \mathscr{L}(H)$ that is multiplicative, sends $1$ to $i_H$ and the function $\lambda$ to $T$. Writing $f(T)$ for $\Phi(f)$, we have $\lVert f(T) \rVert_{\mathrm{op}} = \lVert f \rVert_\infty$ for every $f$, and for polynomial functions this is $p(T)$.
3. (Adjoints and order) $f(T)^* = \overline{f}(T)$. Hence $f(T)$ is normal, it is self-adjoint exactly when $f$ is real-valued, and $f(T) \ge o$ exactly when $f \ge 0$ on $K$.
4. (Commutation and invariant subspaces) (i) For every $\varepsilon > 0$ there is $p \in \mathbb{K}[X]$ with $\lVert f(T) - p(T) \rVert_{\mathrm{op}} < \varepsilon$; an operator commuting with $T$ commutes with $f(T)$. (ii) If $M \ne \{0_H\}$ is a closed $T$-invariant subspace, it is $f(T)$-invariant, $\operatorname{Sp}(T|_M) \subseteq K$ and $f(T)|_M = f(T|_M)$.
5. (Spectrum and eigenvectors) $\operatorname{Sp}(f(T)) = f(K)$. If $Tx = \lambda x$ with $x \ne 0_H$, then $\lambda \in K$ and $f(T)x = f(\lambda)x$.
6. (Composition) If $f \in C(K, \mathbb{K})$ is real-valued and $g \in C(f(K), \mathbb{K})$, then $(g \circ f)(T) = g(f(T))$.
7. (Agreement with the holomorphic calculus) If $\mathbb{K} = \mathbb{C}$ and $f$ is holomorphic on an open $U \supseteq K$, then substituting $T$ into the restriction of $f$ to $K$ by (2) gives the operator $f(T)$ of the holomorphic functional calculus.
:::

## 직관

대각행렬에 함수를 대입하는 가장 자연스러운 방법은 대각성분마다 함수의 값을 넣는 것입니다. 이때 쓰이는 것은 고윳값에서의 함수의 값뿐입니다. 함수가 미분가능할 필요도, 고윳값 밖에서 정해져 있을 필요도 없습니다. 자기수반작용소는 대각화되지 않더라도 이 점에서 대각행렬과 같습니다.

이유는 (1)의 등식입니다. 일반 작용소에서는 다항식 $p$가 스펙트럼 위에서 작더라도 $p(T)$가 클 수 있습니다. 자기수반작용소에서는 $p(T)$의 크기가 스펙트럼 위의 $|p|$의 최댓값과 정확히 같습니다. 그래서 스펙트럼 위에서 서로 가까운 다항식은 서로 가까운 작용소를 주고, 다항식의 극한인 연속함수에도 값을 줄 수 있습니다.

이렇게 얻은 대응은 사전과 같습니다. 함수에 관한 등식과 부등식을 작용소에 관한 것으로 옮깁니다. $t = \max(t, 0) - \max(-t, 0)$은 $T$를 두 양의 작용소의 차로 쓰는 식이 되고, 음이 아닌 함수의 제곱근은 양의 작용소의 제곱근이 됩니다.

## 증명

:::idea
실계수 다항식 $q$에서 $\operatorname{Sp}(q(T)) = q(K)$를 먼저 보인다. 실수 스칼라에서도 통하도록, 실근이 없는 이차식 $(X - a)^2 + b^2$에 $T$를 대입한 것이 가역이라는 것을 쓴다. $\lVert p(T) \rVert_{\mathrm{op}}^2 = \lVert p(T)^*p(T) \rVert_{\mathrm{op}}$이므로 (1)이 나온다. 나머지는 다항식이 조밀하다는 것으로 얻는다.
:::

:::hint
$p$의 계수를 켤레로 바꾼 것을 $\overline{p}$라 하면 $\overline{p}p$는 실계수 다항식이고 실수에서의 값이 $|p|^2$이다.
:::

:::hint
(5)에서 $\lambda \in K$이면 $\lVert Tx - \lambda x \rVert$가 아주 작은 단위벡터 $x$가 있다. 이 $x$에서 $f(T)x$와 $f(\lambda)x$를 견주라.
:::

:::proof
**실계수 다항식의 스펙트럼.** $q \in \mathbb{R}[X]$의 차수가 $1$ 이상이면 $\operatorname{Sp}(q(T)) = q(K)$임을 보인다. $q(T)$는 자기수반이므로 두 쪽 모두 실수로 이루어진다. $\mu$를 실수라 하자. [[factorization-of-real-polynomials|실계수 다항식의 인수분해]]의 (3)에 의해 $q - \mu$는 $0$이 아닌 상수와, $X - r$ 꼴이거나 $(X - a)^2 + b^2$($b > 0$) 꼴인 유한 개의 인수의 곱이다. 둘째 꼴에 $T$를 대입한 $B = (T - ai_H)^2 + b^2i_H$는 자기수반이고
$$
\langle Bx, x \rangle = \lVert Tx - ax \rVert^2 + b^2\lVert x \rVert^2
$$
이므로 $\lVert Bx \rVert \ge b^2\lVert x \rVert$이다. [[unitary-and-normal-operators|유니터리 사상의 수반과 정규작용소]]의 (8)에 의해 $B$는 가역이다. 인수에 대입한 작용소는 서로 교환하므로 [[invertible-operators-and-neumann-series|가역인 작용소와 노이만 급수]]의 (2)에 의해 $q(T) - \mu i_H$가 가역인 것은 정확히 모든 인수가 가역일 때이다. 따라서 $\mu \in \operatorname{Sp}(q(T))$인 것은 정확히 인수 $X - r$ 가운데 $r \in K$인 것이 있을 때, 곧 $q(r) = \mu$인 $r \in K$가 있을 때이다.

**(1).** $p$의 계수를 켤레로 바꾼 다항식을 $\overline{p}$라 하고 $q = \overline{p}p$라 하자. 힐베르트 공간 사이의 수반작용소의 (2)에 의해 $p(T)^* = \overline{p}(T)$이므로 $p(T)^*p(T) = q(T)$이다. $q$의 계수는 실수이다. 실수 $\lambda$마다 $q(\lambda) = |p(\lambda)|^2$이 실수이기 때문이다. 같은 항목의 (3)과 자기수반작용소의 스펙트럼의 (4)에 의해
$$
\begin{aligned}
&\lVert p(T) \rVert_{\mathrm{op}}^2 = \lVert q(T) \rVert_{\mathrm{op}} \\
&\quad = \max\{|\mu| : \mu \in \operatorname{Sp}(q(T))\} \\
&\quad = \max\{|p(\lambda)|^2 : \lambda \in K\}
\end{aligned}
$$
이다. $q$가 상수이면 $p$도 상수이고 등식은 분명하다.

**(2).** 다항식의 함수를 $K$로 제한한 것 전체를 $\mathcal{P}$라 하자. [[stone-weierstrass-theorem|스톤–바이어슈트라스 정리]]의 (6)의 (i)에 의해 $\mathcal{P}$는 $C(K, \mathbb{K})$에서 조밀하다. (1)을 두 다항식의 차에 쓰면, $K$에서 같은 값을 갖는 다항식은 같은 작용소를 준다. 그래서 $p|_K$를 $p(T)$로 보내는 선형사상 $\mathcal{P} \to \mathscr{L}(H)$가 정해지고 노름을 보존한다. [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (4)에 의해 이것은 노름을 보존하는 선형사상 $\Phi$로 연장된다. $\mathcal{P}$에서 곱을 보존하고 양쪽의 곱이 연속이므로 $\Phi$도 곱을 보존한다. 조건을 만족하는 함수는 $\mathcal{P}$에서 $p(T)$를 값으로 가져야 하고 연속이므로 하나뿐이다.

**(3).** $p(T)^* = \overline{p}(T)$이고 양쪽이 연속이므로 $f(T)^* = \overline{f}(T)$이다. $\Phi$는 곱을 보존하므로 $f(T)$는 $f(T)^*$와 교환한다. $\Phi$가 단사이므로 $f(T)$가 자기수반인 것은 정확히 $\overline{f} = f$일 때이다. 마지막 문장은 (5)를 증명한 뒤에 보인다.

**(4).** (i) 앞부분은 $\mathcal{P}$가 조밀하다는 것이고, $R$가 $p(T)$와 교환하므로 극한인 $f(T)$와도 교환한다. (ii) $M$은 $p(T)$-불변이고 닫혀 있으므로 $f(T)$-불변이다. 자기수반작용소의 (7)의 (iii)에 의해 $T|_M$은 자기수반이고 그 스펙트럼은 실수로 이루어진다. $\lambda \notin K$가 실수이면 $\lVert \lambda x - Tx \rVert \ge c\lVert x \rVert$인 $c > 0$이 있고 이 부등식은 $M$에서도 성립하므로, 유니터리 사상의 수반과 정규작용소의 (8)에 의해 $\lambda \notin \operatorname{Sp}(T|_M)$이다. $p(T)|_M = p(T|_M)$이고 $p$가 $K$에서 $f$로 고르게 가까워지면 $\operatorname{Sp}(T|_M)$에서도 그러므로 $f(T)|_M = f(T|_M)$이다.

**(5).** $\mu \notin f(K)$이면 $g = 1/(\mu - f)$는 $K$에서 연속이고 $g(T)$는 $\mu i_H - f(T)$의 역이다. 거꾸로 $\lambda \in K$이고 $\varepsilon > 0$이라 하자. $\lVert f - p \rVert_\infty < \varepsilon$인 다항식 $p$를 잡고 $p - p(\lambda) = s \cdot (X - \lambda)$라 쓰자. 자기수반작용소의 스펙트럼의 (1)에 의해 단위벡터 $x$로서 $\lVert s(T) \rVert_{\mathrm{op}} \lVert Tx - \lambda x \rVert < \varepsilon$인 것이 있다. 그러면
$$
\begin{aligned}
&\lVert f(T)x - f(\lambda)x \rVert \\
&\quad \le \lVert f(T)x - p(T)x \rVert \\
&\qquad + \lVert s(T)(T - \lambda i_H)x \rVert \\
&\qquad + |p(\lambda) - f(\lambda)| < 3\varepsilon
\end{aligned}
$$
이다. $\varepsilon$은 아무 양수이므로 같은 항목의 (1)에 의해 $f(\lambda) \in \operatorname{Sp}(f(T))$이다. $Tx = \lambda x$이고 $x \ne 0_H$이면 $\lambda \in K$이고, $p(T)x = p(\lambda)x$에서 극한으로 가면 $f(T)x = f(\lambda)x$이다.

(3)의 마지막 문장을 보인다. $f(T) \ge o$이면 $f(T)$는 자기수반이므로 $f$는 실수값이다. $f$가 실수값일 때, 자기수반작용소의 스펙트럼의 (5)에 의해 모든 $x$에서 $\langle f(T)x, x \rangle \ge 0$인 것은 정확히 $\operatorname{Sp}(f(T)) = f(K)$가 음수를 원소로 갖지 않을 때이다.

**(6).** $f(T)$는 자기수반이고 스펙트럼이 $f(K)$이므로 오른쪽이 정해진다. $g$가 다항식의 함수이면 (2)에 의해 등식이 성립한다. $g$를 $f(K)$에서 다항식 $q$로 $\varepsilon$보다 가깝게 근사하면 $q \circ f$는 $g \circ f$에 $K$에서 $\varepsilon$보다 가까우므로, 두 쪽의 차의 노름은 $2\varepsilon$보다 작다.

**(7).** $\boldsymbol{\Gamma}$가 $U$ 안에서 $K$를 한 번 감는다고 하자. 그 상의 점 $\zeta$마다 $r_\zeta(\lambda) = (\zeta - \lambda)^{-1}$으로 정한 $r_\zeta \in C(K, \mathbb{C})$는 $\zeta$에 대하여 연속이고, (2)에 의해 $r_\zeta(T) = (\zeta i_H - T)^{-1}$이다. $\Phi$는 유계 작용소이므로 [[integral-of-a-banach-valued-function|바나흐 공간값 함수의 적분]]의 (4)의 (i)에 의해
$$
\begin{aligned}
&\frac{1}{2\pi i}\int_{\boldsymbol{\Gamma}} f(\zeta)(\zeta i_H - T)^{-1}\,d\zeta \\
&\quad = \Phi\Bigl(\frac{1}{2\pi i}\int_{\boldsymbol{\Gamma}} f(\zeta)\,r_\zeta\,d\zeta\Bigr)
\end{aligned}
$$
이다. $\lambda \in K$에서의 값을 구하는 범함수를 같은 번호에 쓰면 괄호 안의 함수의 $\lambda$에서의 값은 $\frac{1}{2\pi i}\int_{\boldsymbol{\Gamma}} \frac{f(\zeta)}{\zeta - \lambda}d\zeta$이고, 이것은 [[cycle-around-a-compact-set|콤팩트 집합을 한 번 감는 닫힌 경로열]]의 (3)에 의해 $f(\lambda)$이다.
:::

## 예시와 반례

:::example[행렬의 절댓값]
$\mathbb{R}^2$에서 $T(x_1, x_2) = (x_2, x_1)$의 스펙트럼은 $\{-1, 1\}$입니다. $f(t) = |t|$는 이 집합에서 상수함수 $1$과 같으므로 $|t|$에 $T$를 대입하면 $i$입니다. $T$의 성분에 절댓값을 씌운 행렬은 $T$ 자신이므로 둘은 다릅니다.
:::

:::example[곱셈 작용소에 대입하기]
$I$가 공집합이 아닌 집합이고 $a : I \to \mathbb{R}$가 유계라 합시다. $\ell^2(I)$에서 $T = \mathsf{M}_a$는 $x(s)$를 $a(s)x(s)$로 바꾸는 작용소이고 스펙트럼은 $a$의 값 전체의 폐포입니다. $p(T) = \mathsf{M}_{p \circ a}$이고 극한으로 가면 $f(T) = \mathsf{M}_{f \circ a}$입니다. $a$가 고윳값을 적은 목록이고, 함수는 목록의 수마다 따로 대입됩니다.
:::

:::counterexample[자기수반이 아니면 스펙트럼 위의 값만으로 정해지지 않는다]
$\mathbb{C}^2$에서 $T(x_1, x_2) = (x_2, 0)$이라 합시다. 스펙트럼은 $\{0\}$이고 다항식 $X$는 거기서 $0$이지만 $T \ne o$입니다. (1)의 등식은 $\lVert T \rVert_{\mathrm{op}} = 1$과 $0$이 되어 깨집니다.
:::

:::counterexample[양의 작용소의 순서는 곱과 맞지 않는다]
$\mathbb{R}^2$에서 $A(x_1, x_2) = (x_1, 0)$이고 $B(x_1, x_2) = (2x_1 + x_2, x_1 + x_2)$라 합시다. $B - A$의 이차식은 $x_1^2 + 2x_1x_2 + x_2^2 = (x_1 + x_2)^2$이므로 $o \le A \le B$입니다. $A^2 = A$이고 $B^2(x_1, x_2) = (5x_1 + 3x_2, 3x_1 + 2x_2)$입니다. $B^2 - A^2$의 이차식은 $4x_1^2 + 6x_1x_2 + 2x_2^2$이고 $(1, -\frac{3}{2})$에서 $4 - 9 + \frac{9}{2} = -\frac{1}{2}$입니다. 그래서 $A^2 \le B^2$이 아닙니다. 같은 작용소에 대입할 때만 함수의 부등식이 그대로 옮겨집니다.
:::

## 확인 질문

:::check[$T$가 자기수반이고 $\operatorname{Sp}(T) \subseteq \{0, 1\}$이면 $T$는 어떤 작용소인가?]
함수 $\lambda^2$과 $\lambda$가 스펙트럼에서 같으므로 $T^2 = T$입니다. 자기수반이므로 $T$는 닫힌 부분공간으로의 직교사영입니다. $\{0\}$이면 $o$, $\{1\}$이면 $i_H$입니다.
:::

:::check[$f(T)$가 가역인 것은 언제인가?]
$f$가 $\operatorname{Sp}(T)$에서 $0$을 값으로 갖지 않을 때입니다. (5)에 의해 $0 \in \operatorname{Sp}(f(T))$인 것은 정확히 $0 \in f(\operatorname{Sp}(T))$일 때이기 때문입니다.
:::
