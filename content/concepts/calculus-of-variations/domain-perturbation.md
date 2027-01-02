---
title: 영역의 섭동
title_en: Perturbation of a Domain
aliases: [변형장, 모양 범함수, 모양 미분, 영역의 변형, deformation field, shape functional, shape derivative, domain perturbation]
kind: definition
field: calculus-of-variations
msc: ["49Q10", "49Q12"]
level: undergrad
summary: 콤팩트 집합 밖에서 0 인 연속미분가능한 벡터장 V 로 점 x 를 x + tV(x) 로 옮겨 영역을 조금 바꾼다. t 가 작으면 이 사상은 미분동형이고, 옮긴 영역은 경계 위의 V 만으로 정해진다. 영역에 수를 주는 모양 범함수를 t = 0 에서 미분한 것이 모양 미분이다.
requires: [standard-inner-product, norm-in-inner-product-space, triangle-inequality-for-norm, euclidean-metric-on-rn, open-set-in-metric-space, heine-borel-in-rn, continuous-image-of-compact, continuously-differentiable-map, continuously-differentiable-rules, total-derivative, differentiation-rules-in-rn, matrix-of-a-linear-map, operator-norm, operator-norm-properties, continuity-of-maps-into-rn, mean-value-inequality, convex-set, contraction-mapping, banach-fixed-point-theorem, convergence-and-completeness-of-rn, invertible-linear-maps, diffeomorphism-of-open-sets, determinant, homeomorphism, interior-and-closure, boundary, boundary-closure-and-cluster-points, connected-space, limit-of-a-function, derivative, smooth-bump-functions, jordan-measurable-set, integral-in-spherical-coordinates]
sources:
  - ref: laurain-sturm-distributed-shape-derivative
    loc: "Introduction 의 첫 문단 (p.1); §1 The structure theorem revisited, 식 (1.3), (1.4) (p.3), Definition 1.1 (pp.3–4), Theorem 1.2, Corollary 1.3, Theorem 1.4 (p.4)"
    checked: original
    note: "출처는 벡터장 θ 가 정하는 상미분방정식의 흐름 Φ_t 로 영역을 옮겨 Ω_t = Φ_t(Ω) 로 두고, t 가 양수 쪽에서 0 으로 갈 때의 극한을 Eulerian semiderivative 라 하며, 그것이 모든 방향에서 있고 방향에 대하여 선형이고 연속일 때 shape derivative 라 부른다. 이 항목은 흐름 대신 x + tV(x) 로 옮기고, 양쪽에서 t 를 0 으로 보내는 극한을 쓰며, 선형과 연속은 정의에 넣지 않는다. 두 방법이 같은 값을 준다는 것은 보이지 않는다. 출처의 Theorem 1.2 는 θ 가 Ω 안의 콤팩트 집합 밖에서 0 일 때, Corollary 1.3 은 경계가 연속미분가능하고 θ 가 경계에 접할 때 미분이 0 이라는 것이고, Theorem 1.4 는 경계가 매끄러우면 미분이 경계에서의 법선 성분만으로 정해진다는 구조 정리이다. (3)과 (4)는 경계의 매끄러움을 가정하지 않는 대신 두 벡터장이 경계에서 통째로 같다고 가정한 것이고, 증명은 이 사이트가 새로 쓴 것이다. (1)과 (2)의 증명도 고정점 정리로 새로 쓴 것이다. 출처는 흐름 Φ_t 가 전체 영역 D 를 자신으로 옮기고 경계를 경계로, 내부를 내부로 보내는 위상동형이라는 것을 Nagumo 의 정리를 인용해 적는다. '역사와 맥락'의 1907년 이야기는 p.1 을 따랐다."
  - ref: sturm-topological-sensitivities
    loc: "1절 Introduction, 식 (1.1)과 그 뒤 문단 (p.2)"
    checked: original
    note: "출처는 립시츠 벡터장 V 로 Φ_ε = Id + εV 를 만들고 Ω_ε = Φ_ε(Ω), ℓ(ε) = ε 으로 두면 식 (1.1)의 극한이 모양 미분이 된다고 적는다. 흐름이 아니라 x + tV(x) 로 옮기는 점이 이 항목의 T_t 와 같다. 이 항목은 V 를 연속미분가능하다고 하고, ε 을 양수 쪽에서만 보내는 출처와 달리 양쪽에서 t 를 0 으로 보낸다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]의 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$와 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. 열린집합은 [[open-set-in-metric-space]], 콤팩트 부분집합은 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]], 내부와 폐포는 [[interior-and-closure]], 경계 $\partial A$는 [[boundary|경계]]의 것이다. 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]], 연산자 노름 $\lVert \cdot \rVert_{\mathrm{op}}$은 [[operator-norm|선형사상의 연산자 노름]], 야코비 행렬식 $\det\,[DT(x)]$의 행렬은 [[matrix-of-a-linear-map|선형사상의 행렬]], 미분동형은 [[diffeomorphism-of-open-sets|열린집합 사이의 미분동형]]의 것이다.

**변형장.** 연속미분가능한 사상 $V : \mathbb{R}^n \to \mathbb{R}^n$이 어떤 콤팩트 집합 $K$의 밖에서 영벡터를 값으로 가지면 $V$를 **변형장**(deformation field)이라 한다. 이때 $x$에서의 값이 $\lVert DV(x) \rVert_{\mathrm{op}}$인 함수와 $\lVert V(x) \rVert$인 함수는 $\mathbb{R}^n$에서 최댓값을 갖는다(아래 증명 첫머리). 앞의 최댓값을 $M_V$로 쓴다. 실수 $t$에 대하여
$$
T_t(x) = x + tV(x)
$$
로 정한 사상 $T_t : \mathbb{R}^n \to \mathbb{R}^n$을 $V$로 만든 **섭동**(perturbation)이라 한다. 어느 변형장의 것인지 밝힐 때는 $T_t^V$로 쓴다. $T_0$은 항등함수이다.

(1)–(3)에서 $V$는 변형장이고 $t$는 $|t|\,M_V < 1$인 실수이다.

1. (미분동형)
   - (i) 모든 $x, y \in \mathbb{R}^n$에서
     $$
     \begin{aligned}
     &(1 - |t| M_V) \lVert x - y \rVert \\
     &\quad \le \lVert T_t(x) - T_t(y) \rVert \\
     &\quad \le (1 + |t| M_V) \lVert x - y \rVert
     \end{aligned}
     $$
     이다.
   - (ii) $T_t$는 $\mathbb{R}^n$에서 $\mathbb{R}^n$으로의 $1$번 연속미분가능한 미분동형이다.
   - (iii) 모든 $x$에서 $[DT_t(x)] = I_n + t[DV(x)]$이고 $\det\,[DT_t(x)] > 0$이다.
2. (집합의 상) $A \subseteq \mathbb{R}^n$이라 하자.
   - (i) $T_t(\overline{A}) = \overline{T_t(A)}$, $T_t(\operatorname{Int} A) = \operatorname{Int} T_t(A)$, $T_t(\partial A) = \partial T_t(A)$이다.
   - (ii) $V(x)$가 영벡터인 점 $x$에서 $T_t(x) = x$이다. $S$가 $\lVert V(x) \rVert$의 최댓값이면 모든 $x$에서 $\lVert T_t(x) - x \rVert \le |t| S$이다.
   - (iii) $A$가 유계인 열린집합이면 $T_t(A)$도 그렇고, $A$가 콤팩트이면 $T_t(A)$도 콤팩트이다.
3. (경계의 값이 정하는 영역) $W$도 변형장이고 $|t|\,M_W < 1$이며 $\Omega \subseteq \mathbb{R}^n$이 열린집합이라 하자. 모든 $x \in \partial\Omega$에서 $V(x) = W(x)$이면 $T_t^V(\Omega) = T_t^W(\Omega)$이다. 특히 $\partial\Omega$의 모든 점에서 $V$가 영벡터이면 $T_t^V(\Omega) = \Omega$이다.

**모양 범함수와 모양 미분.** $\mathcal{A}$가 $\mathbb{R}^n$의 유계인 열린집합을 원소로 하는 집합일 때, 함수 $J : \mathcal{A} \to \mathbb{R}$를 $\mathcal{A}$ 위의 **모양 범함수**(shape functional)라 한다. $\Omega \in \mathcal{A}$이고 $V$가 변형장이며, $|t| < \tau$인 모든 $t$에서 $|t|\,M_V < 1$이고 $T_t(\Omega) \in \mathcal{A}$인 양수 $\tau$가 있다고 하자. 극한
$$
\begin{aligned}
&\mathrm{d}J(\Omega)[V] \\
&\quad = \lim_{t \to 0} \frac{J(T_t(\Omega)) - J(\Omega)}{t}
\end{aligned}
$$
가 실수로 있으면 $J$가 $\Omega$에서 $V$ 방향으로 **모양 미분**(shape derivative)을 갖는다고 하고, 그 값을 $\mathrm{d}J(\Omega)[V]$로 쓴다. $t$는 양수와 음수를 모두 지나 $0$으로 간다. 곧 이 값은 $J(T_t(\Omega))$를 $t$의 함수 $(-\tau, \tau) \to \mathbb{R}$로 본 것의 $0$에서의 [[derivative|미분계수]]이고, $\tau$를 고르는 방법에 따르지 않는다.

4. (경계의 값만 쓴다) $\Omega \in \mathcal{A}$이고 $V$, $W$가 변형장이며 모든 $x \in \partial\Omega$에서 $V(x) = W(x)$라 하자. $\mathrm{d}J(\Omega)[V]$가 있으면 $\mathrm{d}J(\Omega)[W]$도 있고 두 값은 같다. 특히 $\partial\Omega$의 모든 점에서 $V$가 영벡터이면 $\mathrm{d}J(\Omega)[V]$가 있고 그 값은 $0$이다.
5. (상수배) $\mathrm{d}J(\Omega)[V]$가 있고 $c$가 실수이면 $\mathrm{d}J(\Omega)[cV]$가 있고 그 값은 $c\,\mathrm{d}J(\Omega)[V]$이다.
:::

:::english
Let $n$ be a natural number, and give $\mathbb{R}^n$ the norm $\lVert \cdot \rVert$ of the standard inner product and the Euclidean metric.

**Deformation fields.** A continuously differentiable map $V : \mathbb{R}^n \to \mathbb{R}^n$ that vanishes outside some compact set $K$ is called a **deformation field**. The functions whose values at $x$ are $\lVert DV(x) \rVert_{\mathrm{op}}$ and $\lVert V(x) \rVert$ then have maxima on $\mathbb{R}^n$; the former maximum is written $M_V$. For real $t$ the map $T_t : \mathbb{R}^n \to \mathbb{R}^n$, $T_t(x) = x + tV(x)$, is called the **perturbation** made from $V$. It is written $T_t^V$ when the field has to be named. $T_0$ is the identity.

In (1)–(3), $V$ is a deformation field and $t$ is a real number with $|t|\,M_V < 1$.

1. (Diffeomorphism)
   - (i) $(1 - |t| M_V) \lVert x - y \rVert \le \lVert T_t(x) - T_t(y) \rVert \le (1 + |t| M_V) \lVert x - y \rVert$ for all $x, y \in \mathbb{R}^n$.
   - (ii) $T_t$ is a once continuously differentiable diffeomorphism of $\mathbb{R}^n$ onto $\mathbb{R}^n$.
   - (iii) $[DT_t(x)] = I_n + t[DV(x)]$ and $\det\,[DT_t(x)] > 0$ for every $x$.
2. (Images of sets) Let $A \subseteq \mathbb{R}^n$.
   - (i) $T_t(\overline{A}) = \overline{T_t(A)}$, $T_t(\operatorname{Int} A) = \operatorname{Int} T_t(A)$, $T_t(\partial A) = \partial T_t(A)$.
   - (ii) $T_t(x) = x$ at every point $x$ where $V(x)$ is the zero vector. If $S$ is the maximum of $\lVert V(x) \rVert$, then $\lVert T_t(x) - x \rVert \le |t| S$ for every $x$.
   - (iii) If $A$ is a bounded open set, so is $T_t(A)$; if $A$ is compact, so is $T_t(A)$.
3. (The boundary values determine the domain) Let $W$ also be a deformation field with $|t|\,M_W < 1$ and let $\Omega \subseteq \mathbb{R}^n$ be open. If $V(x) = W(x)$ for every $x \in \partial\Omega$, then $T_t^V(\Omega) = T_t^W(\Omega)$. In particular, if $V$ is the zero vector at every point of $\partial\Omega$, then $T_t^V(\Omega) = \Omega$.

**Shape functionals and shape derivatives.** Let $\mathcal{A}$ be a set whose elements are bounded open subsets of $\mathbb{R}^n$. A function $J : \mathcal{A} \to \mathbb{R}$ is called a **shape functional** on $\mathcal{A}$. Let $\Omega \in \mathcal{A}$, let $V$ be a deformation field, and suppose there is $\tau > 0$ such that $|t|\,M_V < 1$ and $T_t(\Omega) \in \mathcal{A}$ whenever $|t| < \tau$. If the limit
$$
\mathrm{d}J(\Omega)[V] = \lim_{t \to 0} \frac{J(T_t(\Omega)) - J(\Omega)}{t}
$$
exists as a real number, we say that $J$ has a **shape derivative** at $\Omega$ in the direction $V$, and write $\mathrm{d}J(\Omega)[V]$ for its value. Here $t$ tends to $0$ through both positive and negative values. Thus the value is the derivative at $0$ of $J(T_t(\Omega))$ regarded as a function of $t$ on $(-\tau, \tau)$, and it does not depend on the choice of $\tau$.

4. (Only the boundary values matter) Let $\Omega \in \mathcal{A}$ and let $V$, $W$ be deformation fields with $V(x) = W(x)$ for every $x \in \partial\Omega$. If $\mathrm{d}J(\Omega)[V]$ exists, then $\mathrm{d}J(\Omega)[W]$ exists and the two values are equal. In particular, if $V$ is the zero vector at every point of $\partial\Omega$, then $\mathrm{d}J(\Omega)[V]$ exists and equals $0$.
5. (Multiples) If $\mathrm{d}J(\Omega)[V]$ exists and $c$ is a real number, then $\mathrm{d}J(\Omega)[cV]$ exists and equals $c\,\mathrm{d}J(\Omega)[V]$.
:::

## 직관

함수를 미분할 때는 변수를 조금 움직이고 값이 얼마나 바뀌는지 봅니다. 영역 $\Omega$에 수 $J(\Omega)$를 주는 함수를 미분하려면 먼저 영역을 조금 움직이는 방법이 있어야 합니다. 영역끼리는 더하거나 상수를 곱할 수 없기 때문입니다. 그래서 점마다 움직일 방향과 빠르기를 벡터 $V(x)$로 주고, 시간 $t$만큼 곧게 밀어 $x + tV(x)$로 보냅니다. 영역의 모든 점을 이렇게 민 것이 $T_t(\Omega)$입니다. 이제 $J(T_t(\Omega))$는 실수 $t$의 함수이므로 보통의 미분을 할 수 있습니다.

$|t|\,M_V < 1$은 이웃한 점들이 서로 엇갈리지 않을 만큼만 민다는 조건입니다. 두 점 $x$, $y$를 미는 벡터의 차는 $|t|\,M_V \lVert x - y \rVert$ 이하이므로, 두 점의 거리보다 작습니다($x \ne y$일 때). 그래서 두 점이 겹치지 않습니다.

(3)은 경계의 점을 옮기는 방법이 같으면 안쪽의 점을 어떻게 섞어도 옮긴 영역은 같은 집합이라는 것입니다. $J$의 값은 옮긴 집합 $T_t(\Omega)$만으로 정해지므로, 모양 미분도 경계 위의 $V$만 봅니다. 그래서 $\Omega$의 안쪽에서는 셈하기 편한 $V$를 골라도 됩니다.

## 증명

:::idea
$T_t$가 전사라는 것은 $x + tV(x) = y$를 $x = y - tV(x)$로 고쳐 쓰고 축소 사상의 고정점을 찾으면 나옵니다. (3)은 $V$에서 $W$로 곧게 바꾸어 가는 동안 안쪽 점의 상이 경계의 상을 건너지 못한다는 것을 씁니다.
:::

:::hint
(3)에서 $0 \le \lambda \le 1$마다 변형장 $V + \lambda(W - V)$를 생각해 보십시오. 경계의 점은 $\lambda$가 바뀌어도 같은 곳으로 갑니다. $\Omega$의 점 $x$의 상이 어떤 $\lambda$에서 경계의 상과 만나면 어느 성질에 어긋납니까?
:::

:::proof
**최댓값.** $V$가 콤팩트 집합 $K$의 밖에서 영벡터라 하자. 하이네–보렐 정리의 (3)에 의해 $K$는 닫힌집합이므로 $\mathbb{R}^n - K$는 열린집합이고, 그 위에서 $V$는 상수 사상이므로 [[total-derivative|전미분]]의 (4)와 (3)에 의해 $x \notin K$이면 $DV(x)$는 영사상이다. $DV$가 연속이므로 [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (5)의 (ii)에 의해 $x$에서의 값이 $\lVert DV(x) \rVert_{\mathrm{op}}$인 함수는 연속이고, [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3)에 의해 $x$에서의 값이 $\lVert V(x) \rVert$인 함수도 연속이다. 두 함수는 $0$ 이상이고 $K$의 밖에서 $0$이다. $K = \emptyset$이면 둘 다 값이 $0$인 상수함수이고, $K \ne \emptyset$이면 하이네–보렐 정리의 (4)에 의해 $K$에서 최댓값을 갖는데, 그 값은 $0$ 이상이므로 $\mathbb{R}^n$에서의 최댓값이다.

아래 (1)–(3)의 증명에서 $q = |t|\,M_V$로 쓴다. $0 \le q < 1$이다.

**1의 증명.** (i) $\mathbb{R}^n$은 볼록이고 모든 점에서 $\lVert DV(x) \rVert_{\mathrm{op}} \le M_V$이므로, [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (1)에 의해 모든 $x$, $y$에서 $\lVert V(x) - V(y) \rVert \le M_V \lVert x - y \rVert$이다. $T_t(x) - T_t(y) = (x - y) + t(V(x) - V(y))$이므로 [[triangle-inequality-for-norm|노름의 삼각부등식]]에 의해 이 벡터의 노름은 $\lVert x - y \rVert - q\lVert x - y \rVert$ 이상이고 $\lVert x - y \rVert + q\lVert x - y \rVert$ 이하이다.

(ii) *단사.* $T_t(x) = T_t(y)$이면 (i)에 의해 $(1 - q)\lVert x - y \rVert \le 0$이고 $1 - q > 0$이므로 $x = y$이다.

*전사.* $y \in \mathbb{R}^n$이라 하고 $x$에서의 값이 $y - tV(x)$인 사상을 $\theta : \mathbb{R}^n \to \mathbb{R}^n$이라 하자. (i)의 증명에 의해 $\lVert \theta(x) - \theta(x') \rVert \le q\lVert x - x' \rVert$이므로 $\theta$는 [[contraction-mapping|축소 사상]]이다. [[convergence-and-completeness-of-rn|ℝⁿ 의 성분별 수렴과 완비성]]의 (4)에 의해 $\mathbb{R}^n$은 완비이므로, [[banach-fixed-point-theorem|바나흐 고정점 정리]]의 (2)에 의해 $\theta(x) = x$인 $x$가 있다. 이 $x$에서 $T_t(x) = x + tV(x) = y$이다.

*전미분.* [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1)과 (3)에 의해 $T_t$는 연속미분가능하고, [[differentiation-rules-in-rn|전미분의 규칙]]의 (1)에 의해 $DT_t(x) = i_{\mathbb{R}^n} + t\,DV(x)$이다. 연산자 노름의 성질의 (2)에 의해
$$
\begin{aligned}
&\lVert i_{\mathbb{R}^n} - DT_t(x) \rVert_{\mathrm{op}} \\
&\quad = |t|\,\lVert DV(x) \rVert_{\mathrm{op}} \le q < 1
\end{aligned}
$$
이다. $\lVert i_{\mathbb{R}^n} \rVert_{\mathrm{op}} = 1$([[operator-norm|선형사상의 연산자 노름]]의 (4))이므로 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (3)에 의해 $DT_t(x)$는 가역이다. $T_t$는 전단사이고 연속미분가능하며 전미분이 모든 점에서 가역이므로, [[diffeomorphism-of-open-sets|열린집합 사이의 미분동형]]의 (2)의 (ii)에 의해 (ii)가 성립한다.

(iii) 첫 등식은 $DT_t(x) = i_{\mathbb{R}^n} + t\,DV(x)$와 [[matrix-of-a-linear-map|선형사상의 행렬]]의 (4), (5)에서 나온다. $\mathbb{R}^n$은 볼록이므로 [[convex-set|볼록집합]]의 (5)에 의해 연결이다. 미분동형 항목의 (5)에 의해 $\det\,[DT_t(x)]$는 모든 $x$에서 양수이거나 모든 $x$에서 음수이다. $K$는 유계이므로 $K$에 들지 않는 점 $x_0$이 있고, 그 점에서 $[DT_t(x_0)] = I_n$이므로 행렬식은 $1$이다([[determinant|행렬식]]의 (1)의 (iii)). 따라서 모든 점에서 양수이다.

**2의 증명.** (i) (1)의 (ii)에 의해 $T_t$와 그 역함수는 연속이므로([[continuously-differentiable-map|연속미분가능한 사상]]의 (3)) $T_t$는 [[homeomorphism|위상동형사상]]이다. 그 항목의 (2)의 (i)에 의해 $T_t(\overline{A})$는 닫힌집합이고 $T_t(A)$를 포함하므로, [[interior-and-closure|내부와 폐포]]의 (2)에 의해 $\overline{T_t(A)} \subseteq T_t(\overline{A})$이다. 같은 것을 위상동형사상 $T_t^{-1}$과 집합 $T_t(A)$에 쓰면 $\overline{A} \subseteq T_t^{-1}(\overline{T_t(A)})$이고, 양쪽에 $T_t$를 쓰면 반대 포함이 나온다. 내부도 같다. $T_t(\operatorname{Int} A)$는 $T_t(A)$에 포함된 열린집합이므로 $T_t(\operatorname{Int} A) \subseteq \operatorname{Int} T_t(A)$이고, $T_t^{-1}$에 쓰면 반대 포함이 나온다. [[boundary-closure-and-cluster-points|경계·폐포·집적점의 관계]]의 (3)에 의해 경계는 폐포에서 내부를 뺀 집합이고, 단사인 사상의 상은 차집합을 차집합으로 보내므로 $T_t(\partial A) = \partial T_t(A)$이다.

(ii) $T_t(x) - x = tV(x)$에서 바로 나온다.

(iii) $A$가 열린집합이면 (i)에 의해 $T_t(A) = \operatorname{Int} T_t(A)$는 열린집합이다. $A$의 모든 점에서 $\lVert x \rVert \le \rho$이면 (ii)에 의해 $\lVert T_t(x) \rVert \le \rho + |t| S$이므로 $T_t(A)$는 유계이다. $A$가 콤팩트이면 $T_t$가 연속이므로 [[continuous-image-of-compact|콤팩트 공간의 연속 상]]의 (1)에 의해 $T_t(A)$는 콤팩트이다.

**3의 증명.** $0 \le \lambda \le 1$인 $\lambda$마다 $V_\lambda = (1 - \lambda)V + \lambda W$로 쓴다. $V_\lambda$는 연속미분가능하고, $V$와 $W$에 딸린 두 콤팩트 집합의 합집합 밖에서 영벡터이므로 변형장이다. 연산자 노름의 성질의 (2)에 의해 모든 $x$에서
$$
\begin{aligned}
&\lVert DV_\lambda(x) \rVert_{\mathrm{op}} \\
&\quad \le (1 - \lambda) M_V + \lambda M_W
\end{aligned}
$$
이므로 $|t|\,M_{V_\lambda} < 1$이고, $V_\lambda$의 섭동에 (1)과 (2)를 쓸 수 있다. 또
$$
\begin{aligned}
T_t^{V_\lambda}(x) &= (1 - \lambda)\,T_t^V(x) \\
&\quad + \lambda\,T_t^W(x)
\end{aligned}
$$
이다.

$\Omega' = T_t^V(\Omega)$라 하자. (2)에 의해 $\Omega'$은 열린집합이고 $\partial\Omega' = T_t^V(\partial\Omega)$이다. $z \in \partial\Omega$이면 $V_\lambda(z) = V(z)$이므로 $T_t^{V_\lambda}(z) = T_t^V(z)$이고, 따라서 모든 $\lambda$에서 $T_t^{V_\lambda}(\partial\Omega) = \partial\Omega'$이다.

$x \in \Omega$라 하고 $L = \{T_t^{V_\lambda}(x) : 0 \le \lambda \le 1\}$이라 하자. $L$은 $T_t^V(x)$와 $T_t^W(x)$를 잇는 선분이다. $L$이 $\partial\Omega'$의 점을 가지면 어떤 $\lambda$와 $z \in \partial\Omega$에서 $T_t^{V_\lambda}(x) = T_t^{V_\lambda}(z)$이고, $T_t^{V_\lambda}$가 단사이므로 $x = z \in \partial\Omega$이다. 그런데 $\Omega$는 열린집합이므로 경계와 폐포 항목의 (6)에 의해 $\Omega \cap \partial\Omega = \emptyset$이어서 어긋난다. 따라서 $L \cap \partial\Omega' = \emptyset$이다.

경계와 폐포 항목의 (1)에 의해 $L$은 두 열린집합 $\Omega' = \operatorname{Int}\Omega'$과 $\operatorname{Int}(\mathbb{R}^n - \Omega')$의 합집합에 포함되고, 이 두 집합은 서로 만나지 않는다. $L$은 선분이어서 볼록이므로 볼록집합 항목의 (5)에 의해 연결이다. [[connected-space|연결공간]]의 (4)의 (i)에 의해 $L$은 두 열린집합 가운데 하나에 포함된다. $\lambda = 0$의 점 $T_t^V(x)$가 $\Omega'$에 들므로 $L \subseteq \Omega'$이고, $\lambda = 1$의 점 $T_t^W(x)$도 $\Omega'$에 든다. 그래서 $T_t^W(\Omega) \subseteq T_t^V(\Omega)$이다. $V$와 $W$의 자리를 바꾸면 반대 포함이 나온다. 마지막 문장은 $W$가 모든 점에서 영벡터인 변형장일 때이다. 이때 $M_W = 0$이고 $T_t^W$는 항등함수이다.

**모양 미분이 $\tau$에 따르지 않는 것.** [[limit-of-a-function|함수의 극한]]은 $0$에 가까운 $t$에서의 값만으로 정해지므로, 조건을 만족하는 $\tau$ 둘 가운데 작은 쪽의 구간에서 보아도 극한의 존재와 값이 같다.

**4의 증명.** $V$에 대한 $\tau$를 잡고, $\tau' \le \tau$이며 $\tau' M_W < 1$인 양수 $\tau'$을 잡는다. $|t| < \tau'$이면 (3)에 의해 $T_t^W(\Omega) = T_t^V(\Omega)$이고 이것은 $\mathcal{A}$의 원소이다. 그래서 $|t| < \tau'$에서 $J(T_t^W(\Omega)) = J(T_t^V(\Omega))$이고 두 극한은 존재와 값이 같다. $V$가 $\partial\Omega$에서 영벡터이면 모든 점에서 영벡터인 변형장과 견준다. 그 변형장에서는 모든 $t$에서 $T_t(\Omega) = \Omega$이므로 몫이 늘 $0$이다.

**5의 증명.** $cV$는 변형장이고 $M_{cV} = |c|\,M_V$이며 $T_t^{cV} = T_{ct}^V$이다. $c = 0$이면 (4)의 특별한 경우이다. $c \ne 0$이면 $|ct| < \tau$인 $t \ne 0$에서
$$
\begin{aligned}
&\frac{J(T_t^{cV}(\Omega)) - J(\Omega)}{t} \\
&\quad = c\,\frac{J(T_{ct}^V(\Omega)) - J(\Omega)}{ct}
\end{aligned}
$$
이고, $t$가 $0$으로 가면 $ct$도 $0$이 아닌 값을 지나 $0$으로 가므로 오른쪽은 $c\,\mathrm{d}J(\Omega)[V]$로 수렴한다.
:::

## 예시와 반례

:::example[경계를 그대로 두고 안쪽만 섞는 변형장]
$\mathbb{R}^2$에서 $\lVert x \rVert \le 1$이면 $\varphi(x) = (1 - \lVert x \rVert^2)^2$, $\lVert x \rVert > 1$이면 $\varphi(x) = 0$으로 두고 $V(x) = \varphi(x)e_1$이라 합시다. $\lVert x \rVert < 1$에서 $\operatorname{grad}\varphi(x) = -4(1 - \lVert x \rVert^2)x$이고, 이 벡터는 $\lVert x \rVert$가 $1$로 가면 영벡터로 가므로 $V$는 연속미분가능합니다. $V$는 원판 $C(0, 1)$ 밖에서 영벡터이므로 변형장입니다.

$DV(x)h = \langle \operatorname{grad}\varphi(x), h \rangle e_1$이므로 $\lVert DV(x) \rVert_{\mathrm{op}} = \lVert \operatorname{grad}\varphi(x) \rVert$이고, $r = \lVert x \rVert \le 1$에서 이 값은 $4r(1 - r^2)$입니다. 이 식은 $r = 1/\sqrt{3}$에서 가장 크므로 $M_V = 8/(3\sqrt{3})$이고 이 값은 약 $1.54$입니다.

$\Omega = B(0, 1)$의 경계에서 $V$는 영벡터입니다. 그래서 $|t| < 3\sqrt{3}/8$이면 (3)에 의해 $T_t(\Omega) = \Omega$입니다. 원점은 $te_1$로 옮겨 가지만 집합 $\Omega$는 그대로입니다. 그래서 (4)에 의해, $\Omega$를 정의역의 원소로 갖는 모양 범함수는 모두 $\Omega$에서 이 $V$ 방향의 모양 미분이 $0$입니다.
:::

:::counterexample[너무 멀리 밀면 겹치는 섭동]
앞 예시의 $V$에서 $t = 1$로 둡시다. $1 \cdot M_V > 1$이므로 (1)을 쓸 수 없습니다. 실제로 $V(0) = e_1$이고 $V(e_1)$은 영벡터이므로 $T_1(0) = e_1 = T_1(e_1)$이 되어 $T_1$은 단사가 아닙니다. 또 $x = e_1/2$에서 $\varphi(x) = (3/4)^2 = 9/16$이므로 $T_1(x) = (17/16)e_1$입니다. $V$는 경계에서 영벡터인데도 $\Omega = B(0, 1)$의 점이 $\Omega$ 밖으로 나갔으므로 $T_1(\Omega) \ne \Omega$입니다. (1)과 (3)에서 $|t|\,M_V < 1$을 빼면 안 됩니다.
:::

:::counterexample[한쪽 극한만 있고 모양 미분은 없는 범함수]
$\mathbb{R}^2$의 [[jordan-measurable-set|조르당 가측]]이고 유계인 열린집합 전체를 $\mathcal{A}$라 하고 $J(\Omega) = |\operatorname{vol}(\Omega) - \pi|$로 둡시다. $\Omega = B(0, 1)$이고, $V(x) = \beta(x)x$라 합시다. $\beta$는 $C(0, 1)$에서 $1$이고 $B(0, 2)$ 밖에서 $0$인 [[smooth-bump-functions|범프 함수]]입니다. $\Omega$의 점에서 $T_t(x) = (1 + t)x$이므로 $|t|\,M_V < 1$이고 $|t| < 1$이면 $T_t(\Omega) = B(0, 1 + t)$이고 그 부피는 $\pi(1 + t)^2$입니다([[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)). 그래서
$$
\frac{J(T_t(\Omega)) - J(\Omega)}{t} = \frac{\pi\,|2t + t^2|}{t}
$$
입니다. 이 값은 $t$가 양수 쪽에서 $0$으로 가면 $2\pi$로, 음수 쪽에서 가면 $-2\pi$로 갑니다. 두 값이 다르므로 $\mathrm{d}J(\Omega)[V]$는 없습니다.
:::

## 역사와 맥락

영역을 조금 바꿀 때 생기는 변화를 셈하는 일은 아다마르가 1907년에 탄성판을 연구하면서 했습니다. 아다마르는 매끄러운 영역의 경계를 법선 방향으로 밀었고, 졸레지오가 뒤에 이 결과를 구조 정리로 엄밀하게 만들었습니다(Laurain–Sturm, p.1). 구조 정리에 따르면 모양 미분이 벡터장에 대하여 선형이고 어떤 차수까지의 도함수로 어림되며 경계가 그만큼 매끄러울 때, 모양 미분은 경계 위의 벡터장 가운데 법선 성분만으로 정해집니다. 이 항목의 (4)는 두 벡터장이 경계에서 통째로 같다고 가정하는 대신 경계의 매끄러움을 쓰지 않습니다.

## 확인 질문

:::check[구멍이 없는 원판을 섭동으로 구멍이 뚫린 원판으로 바꿀 수 있는가?]
없습니다. $\mathbb{R}^2$에서 $\Omega = B(0, 1)$이고 $0 < \varepsilon < 1$일 때 $\Omega_\varepsilon = B(0, 1) - C(0, \varepsilon)$이라 합시다. $T_t(\Omega) = \Omega_\varepsilon$이라면 $T_t$가 전단사이므로 여집합끼리도 $T_t(\mathbb{R}^2 - \Omega) = \mathbb{R}^2 - \Omega_\varepsilon$입니다. $\mathbb{R}^2 - \Omega = \{x : \lVert x \rVert \ge 1\}$은 연결입니다. 두 점을 반지름 방향으로 단위원까지 옮기고 원을 따라 이으면 되기 때문입니다. 그러나 $\mathbb{R}^2 - \Omega_\varepsilon$은 서로 떨어진 두 닫힌집합 $C(0, \varepsilon)$과 $\{x : \lVert x \rVert \ge 1\}$의 합집합이어서 연결이 아닙니다. 위상동형사상은 연결집합을 연결집합으로 보내므로([[connected-space|연결공간]]의 (7)) 어긋납니다. 영역에 구멍을 내는 변화는 $T_t$로는 나오지 않습니다.
:::

:::check[원점이 영역에 들면 1, 들지 않으면 0 을 주는 범함수의 모양 미분은 언제 있는가?]
원점이 $\partial\Omega$의 점이 아니면 모든 변형장 $V$에서 있고 값은 $0$입니다. 원점이 $\Omega$의 점이면 $B(0, r) \subseteq \Omega$인 양수 $r$이 있습니다. $T_t(x) = 0$인 $x$는 (2)의 (ii)에 의해 $\lVert x \rVert \le |t| S$이므로, $|t| S < r$이면 $x \in \Omega$이고 원점은 $T_t(\Omega)$에 듭니다. 원점이 $\overline{\Omega}$의 밖이면 같은 방법으로 $t$가 $0$에 가까울 때 원점은 $T_t(\Omega)$에 들지 않습니다. 두 경우 모두 $J(T_t(\Omega))$는 $0$ 근처에서 상수입니다.

원점이 $\partial\Omega$의 점이면 $V$에 따라 다릅니다. $V(0)$이 영벡터이면 모든 $t$에서 $T_t(0) = 0$이므로 $0$은 $T_t(\Omega)$에 들지 않고 미분은 $0$입니다. 한편 $\Omega = B(e_1, 1)$이고 $V$가 $C(e_1, 1)$에서 $e_1$이면 $T_t(\Omega) = B((1 + t)e_1, 1)$입니다. 원점은 $-1 < t < 0$이면 이 집합에 들고 $t \ge 0$이면 들지 않습니다. 그래서 몫 $J(T_t(\Omega))/t$는 $t$가 음수 쪽에서 $0$으로 갈 때 수렴하지 않고, 모양 미분은 없습니다.
:::
