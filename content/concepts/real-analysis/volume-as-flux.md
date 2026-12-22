---
title: 부피는 유량
title_en: Volume as Flux
aliases: [위치 벡터장의 유량, 원뿔의 부피, 아르키메데스의 원리, volume as flux, volume of a cone, Archimedes' principle]
kind: proposition
field: real-analysis
msc: ["26B20", "26B15"]
level: undergrad
summary: "발산이 상수인 벡터장에 발산 정리를 써서 영역의 부피를 경계 위의 적분으로 나타낸다. 경계와 적분이 같은 사슬은 그 영역을 비켜 갈 수 없다는 것이 따라 나오고, 공과 원환면과 포물면으로 덮인 영역과 아무 밑면을 갖는 원뿔의 부피를 겉면에서 계산한다."
requires: [injective-surjective-bijective, real-number-arithmetic, order-properties-of-reals, riemann-integral, standard-basis, standard-inner-product, determinant, determinant-of-transpose, cofactor-expansion, compact-space, compact-metric-closed-and-bounded, continuous-map, distance-to-a-set, euclidean-metric-on-rn, rn-identifications-and-concatenation, closed-box-in-rn, riemann-integral-on-a-box, iterated-integrals-on-a-box, jordan-measurable-set, integral-over-a-jordan-measurable-set, rules-for-k-times-continuously-differentiable-maps, cosine-and-sine, definition-of-pi, forms-on-r3-and-cross-product, vector-fields-and-forms, cube-in-rn, integral-of-a-form-over-a-cube, chain-of-cubes, polar-cylindrical-and-spherical-cubes, integral-in-spherical-coordinates, areas-of-closed-surfaces, boundary-of-a-cube, parametrized-region, divergence-theorem, divergence-theorem-on-familiar-regions]
proof: full
sources:
  - ref: guichard-calculus-online
    loc: "16.9 The Divergence Theorem, Exercises 16.9.8, 16.9.11, 16.9.12; 16.7 Surface Integrals, Exercise 16.7.7"
    checked: original
    note: "(1)의 (ii)의 n = 3 인 경우가 Exercise 16.9.12 이고, (1)의 (iii)의 상수 벡터장의 유량이 Exercise 16.9.11 이다. Exercise 16.9.8 은 원뿔 모양 영역의 겉면 위의 유량을 구한다. 예시 '포물면으로 덮인 영역의 부피'의 포물면은 Exercise 16.7.7 의 것과 같고 벡터장이 다르다."
  - ref: sadun-differential-forms
    loc: "1. Forms on Rn, 6절 Integration on oriented manifolds, Exercise 11 (p.11); 2. Stokes' Theorem, 2절 뒤의 Exercise 2 (p.16)"
    checked: original
    note: "단위구면 위에서 위치 벡터장의 유량 형식을 매개화로 직접 적분하는 연습문제가 있다. (4)의 앞 식에서 r = 1, p = 0 인 경우이다. 2-형식의 적분이 유량이라는 것은 둘째 연습문제이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이고 $c : T \to \mathbb{R}^n$은 $G$를 매개하는 입방체([[parametrized-region|입방체가 매개하는 영역]])이다. $x_j$는 좌표함수, ${\operatorname{fl}_x}$는 $x$에서의 값이 $x$인 벡터장의 유량 형식, ${\operatorname{fl}_{e_i}}$는 값이 늘 [[standard-basis|표준기저]]의 원소 $e_i$인 벡터장의 유량 형식([[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]])이다. $\partial c$는 [[boundary-of-a-cube|입방체의 경계]], 사슬과 그 상과 "적분이 같다"는 [[chain-of-cubes|입방체 사슬]], $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이다. $\pi$는 [[definition-of-pi|원주율]], 이어 붙인 벡터 $y \frown \zeta e_1$은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 것이다.

1. (부피는 유량)
   - (i) $i, j \in \{1, \dots, n\}$이면 $\int_{\partial c} x_j\,{\operatorname{fl}_{e_i}}$는 $i = j$일 때 $\operatorname{vol}(G)$이고 $i \ne j$일 때 $0$이다.
   - (ii)
     $$
     \begin{aligned}
     \operatorname{vol}(G) &= \frac{1}{n}\int_{\partial c} {\operatorname{fl}_x} \\
     &= \int_{\partial c} x_1\,{\operatorname{fl}_{e_1}}
     \end{aligned}
     $$
     이다. $n \ge 2$이면 ${\operatorname{fl}_{e_1}} = dx_2 \wedge \cdots \wedge dx_n$이다.
   - (iii) $a \in \mathbb{R}^n$이면 $\int_{\partial c} {\operatorname{fl}_a} = 0$이다.
2. (다른 사슬로) $A$가 $\partial c$와 적분이 같은 $(n - 1)$-입방체 사슬이면 (1)의 등식은 $\partial c$를 $A$로 바꾸어도 성립한다.
3. (경계와 적분이 같은 사슬은 영역을 비켜 가지 못한다) $A$가 (2)의 것이면 $A$의 상과 $G$는 공통인 점을 갖는다. 특히 $A$는 빈 사슬이 아니다.
4. (알려진 부피) $0 < r$, $p \in \mathbb{R}^3$이면 $\int_{s_{p,r}} {\operatorname{fl}_x} = 4\pi r^3 = 3\operatorname{vol}(C(p, r))$이다. $0 < r < R$이고 $V$가 [[polar-cylindrical-and-spherical-cubes|원판, 원기둥, 공, 원환면의 입방체]]의 속이 찬 원환면이면 $\int_{w_{R,r}} {\operatorname{fl}_x} = 6\pi^2Rr^2 = 3\operatorname{vol}(V)$이다. 여기서 $s_{p,r}$, $w_{R,r}$은 [[areas-of-closed-surfaces|구면과 원환면의 넓이]]의 것이다.
5. (원뿔) $n \ge 2$이고 $e : S \to \mathbb{R}^{n-1}$이 $D \subseteq \mathbb{R}^{n-1}$을 매개하는 입방체, $q \in \mathbb{R}^n$, $h > 0$이라 하자. $s \in S$, $0 \le \lambda \le 1$에서
   $$
   \begin{aligned}
   &k(s \frown \lambda e_1) \\
   &\quad = q + \lambda\,(e(s) \frown he_1)
   \end{aligned}
   $$
   로 정한 $k$는
   $$
   \begin{aligned}
   K = \{&q + \lambda\,(y \frown he_1) : \\
   &y \in D,\ 0 \le \lambda \le 1\}
   \end{aligned}
   $$
   를 매개하고, 그 행렬식은 $h\lambda^{n-1}\det\,[De(s)]$이며
   $$
   \operatorname{vol}(K) = \frac{h}{n}\operatorname{vol}(D)
   $$
   이다. $x$에서의 값이 $x - q$인 벡터장 $F$의 유량은 $i < n$인 면 $k_i^+$, $k_i^-$에서 모두 $0$이고, $k_n^-$는 값이 늘 $q$인 입방체이며, $\int_{\partial k} {\operatorname{fl}_F} = (-1)^{n-1}\int_{k_n^+} {\operatorname{fl}_F} = h\operatorname{vol}(D)$이다.
:::

:::english
Let $c : T \to \mathbb{R}^n$ be a cube that parametrizes $G$. Let ${\operatorname{fl}_x}$ be the flux form of the vector field whose value at $x$ is $x$, and ${\operatorname{fl}_{e_i}}$ that of the constant field $e_i$.

1. (Volume as flux) (i) $\int_{\partial c} x_j\,{\operatorname{fl}_{e_i}}$ is $\operatorname{vol}(G)$ if $i = j$ and $0$ if $i \ne j$. (ii) $\operatorname{vol}(G) = \frac{1}{n}\int_{\partial c} {\operatorname{fl}_x} = \int_{\partial c} x_1\,{\operatorname{fl}_{e_1}}$; for $n \ge 2$, ${\operatorname{fl}_{e_1}} = dx_2 \wedge \cdots \wedge dx_n$. (iii) $\int_{\partial c} {\operatorname{fl}_a} = 0$ for $a \in \mathbb{R}^n$.
2. (Another chain) If $A$ is a chain of $(n-1)$-cubes with the same integrals as $\partial c$, the equations in (1) hold with $A$ in place of $\partial c$.
3. (Such a chain cannot avoid the region) If $A$ is as in (2), the image of $A$ and $G$ have a common point. In particular $A$ is not the empty chain.
4. (Known volumes) For $0 < r$ and $p \in \mathbb{R}^3$, $\int_{s_{p,r}} {\operatorname{fl}_x} = 4\pi r^3 = 3\operatorname{vol}(C(p, r))$. For $0 < r < R$ and the solid torus $V$, $\int_{w_{R,r}} {\operatorname{fl}_x} = 6\pi^2Rr^2 = 3\operatorname{vol}(V)$.
5. (Cones) Let $n \ge 2$, let $e : S \to \mathbb{R}^{n-1}$ parametrize $D \subseteq \mathbb{R}^{n-1}$, $q \in \mathbb{R}^n$ and $h > 0$. The map $k(s \frown \lambda e_1) = q + \lambda\,(e(s) \frown he_1)$, $s \in S$, $0 \le \lambda \le 1$, parametrizes $K = \{q + \lambda\,(y \frown he_1) : y \in D,\ 0 \le \lambda \le 1\}$ with determinant $h\lambda^{n-1}\det\,[De(s)]$, and $\operatorname{vol}(K) = \frac{h}{n}\operatorname{vol}(D)$. The flux of the field $F$ with value $x - q$ at $x$ is $0$ through each face $k_i^+$, $k_i^-$ with $i < n$, the cube $k_n^-$ has constant value $q$, and $\int_{\partial k} {\operatorname{fl}_F} = (-1)^{n-1}\int_{k_n^+} {\operatorname{fl}_F} = h\operatorname{vol}(D)$.
:::

## 직관

원점에서 사방으로 뻗어 나가는 흐름 $F(x) = x$를 생각해 봅시다. 이 흐름은 어디서나 똑같은 정도로 불어납니다. 발산이 어디서나 $n$이기 때문입니다. 그러면 도형 밖으로 나가는 양은 도형의 부피에 비례하므로, 겉면에서 유량만 재면 속을 들여다보지 않고도 부피를 알 수 있습니다.

원뿔에서는 이 방법이 특히 잘 맞습니다. 꼭짓점에서 뻗어 나가는 흐름은 옆면을 따라 미끄러질 뿐 뚫고 나가지 않습니다. 그래서 유량은 모두 밑면으로 나갑니다. 밑면에서 흐름의 수직 성분은 높이 $h$이므로 유량은 $h$와 밑면의 부피의 곱이고, $n$으로 나누면 원뿔의 부피입니다. 삼각형에서 나누는 수가 $2$이고 뿔에서 $3$인 까닭이 차원입니다.

(3)은 경계를 다른 사슬로 바꾸는 데에 한계가 있다는 말입니다. $\partial c$를 적분이 같은 사슬로 바꿀 때 그 상이 $G$를 벗어나도 되지만, $G$에서 완전히 떨어질 수는 없습니다. 떨어질 수 있다면 $G$ 가까이에서만 흐르는 흐름으로 두 사슬을 가려낼 수 있습니다.

## 증명

:::idea
$x_je_i$의 발산은 $i = j$일 때 $1$, 아니면 $0$이다. (3)은 $G$에서 $1$이고 $A$의 상에서 $0$인 연속함수를 ${\operatorname{fl}_x}$에 곱해 두 적분을 견준다.
:::

:::hint
- (3): "적분이 같다"는 미분가능하지 않은 연속인 형식에서도 성립한다. 두 집합까지의 거리로 함수를 만든다.
- (5): 마지막 매개변수에 대한 편도함수는 $x - q$와 어떤 관계인가?
:::

:::proof
**1의 증명.** [[divergence-theorem|발산 정리]]의 (3)의 (i)에서 $u = x_j$로 두면 $\partial_ix_j$는 $i = j$이면 $1$, 아니면 $0$이므로 (i)이다. $x = x_1e_1 + \cdots + x_ne_n$이므로 ${\operatorname{fl}_x}$는 $x_i\,{\operatorname{fl}_{e_i}}$를 $i = 1, \dots, n$에서 더한 것이고(벡터장과 형식: 그래디언트, 컬, 발산의 (1)의 (iii)), (i)을 더하면 $\int_{\partial c} {\operatorname{fl}_x} = n\operatorname{vol}(G)$이다. 상수 벡터장의 발산은 $0$이므로 발산 정리의 (1)에서 (iii)이 나온다.

**2의 증명.** (1)의 형식은 모두 $\mathbb{R}^n$ 위의 연속인 형식이므로 적분이 같다는 것의 정의이다.

**3의 증명.** $A$의 상을 $L$이라 하자. $L$은 콤팩트이다([[chain-of-cubes|입방체 사슬]]의 (1)의 (i)). $L \cap G = \emptyset$이라 가정한다. $L = \emptyset$이면 $A$는 빈 사슬이고 $\int_A {\operatorname{fl}_x} = 0$인데, (2)와 (1)의 (ii)에 의해 이 값은 $n\operatorname{vol}(G)$이고 입방체가 매개하는 영역의 (1)의 (i)에 의해 양수이므로 모순이다. $L \ne \emptyset$이라 하자. $L$과 $G$는 닫힌집합이고([[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합은 닫혀 있고 유계이다]]의 (3)) 서로소이므로 [[distance-to-a-set|점과 집합 사이의 거리]]의 (3)과 (5)에 의해
$$
g(x) = \frac{\operatorname{dist}(x, L)}{\operatorname{dist}(x, L) + \operatorname{dist}(x, G)}
$$
는 분모가 늘 양수인 $\mathbb{R}^n$ 위의 연속함수이고, $L$에서 $0$, $G$에서 $1$이다. $g\,{\operatorname{fl}_x}$는 연속인 형식이므로 두 사슬 위의 적분이 같다. 입방체 위의 적분은 상 위의 값에만 따르므로([[integral-of-a-form-over-a-cube|입방체 위의 적분]]의 (1)의 (ii)) $A$ 위에서는 $0$이고, $\partial c$ 위에서는 상이 $G$에 포함되어 $\int_{\partial c} {\operatorname{fl}_x} = n\operatorname{vol}(G) > 0$이다. 모순이다.

**4의 증명.** [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (3)의 (ii)에 의해 $s_{p,r}$과 $\partial b_{p,r}$의 적분이 같고, 같은 항목의 (5)에 의해 $w_{R,r}$과 $\partial v_{R,r}$의 적분이 같다. (2)에 의해 두 유량은 부피의 $3$배이고, 부피는 원판, 원기둥, 공, 원환면의 입방체의 (3)과 (4)의 $\frac{4}{3}\pi r^3$과 $2\pi^2Rr^2$이다.

**5의 증명.** $k$는 $e$의 확장과 $\lambda$의 곱과 합이므로 두 번 연속미분가능하고([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2), (4), (5)) 상은 $K$이다. 안쪽에서 $0 < \lambda < 1$이고, $k(s \frown \lambda e_1) - q$의 마지막 값 $\lambda h$가 $\lambda$를 정하며, 처음 $n - 1$개의 값을 $\lambda$로 나누면 $e(s)$이다. $e$가 안쪽에서 단사이므로 $k$도 그렇다. $j < n$이면 $\partial_jk = \lambda\,\partial_je(s) \frown 0e_1$이고 $\partial_nk = e(s) \frown he_1$이다. 마지막 행으로 전개하면([[cofactor-expansion|여인수 전개]]의 (2)) 행렬식은 $h$와 $\lambda[De(s)]$의 행렬식의 곱, 곧 $h\lambda^{n-1}\det\,[De(s)]$이고 안쪽에서 양수이다. 그래서 $k$는 $K$를 매개한다. 입방체가 매개하는 영역의 (2)와 [[iterated-integrals-on-a-box|상자 위의 반복 적분]]에 의해
$$
\begin{aligned}
&\operatorname{vol}(K) \\
&\ = \int_0^1 h\lambda^{n-1}\,d\lambda \cdot \int_S \det\,[De(s)]\,ds \\
&\ = \frac{h}{n}\operatorname{vol}(D)
\end{aligned}
$$
이다. $x = k(s \frown \lambda e_1)$이면 $F(x) = x - q = \lambda\,\partial_nk(s \frown \lambda e_1)$이다. 입방체가 매개하는 영역의 (4)의 (i)에 의해 $i < n$이면 $\langle \partial_nk, N^k_i \rangle = 0$이고, 같은 (4)의 (iii)에 의해 $k_i^+$와 $k_i^-$ 위의 유량은 $0$이다. $\lambda = 0$이면 $k = q$이고 $F = 0$이므로 $k_n^-$ 위의 유량도 $0$이다. $\lambda = 1$이면 $\langle F(x), N^k_n \rangle = \langle \partial_nk, N^k_n \rangle = \det\,[Dk] = h\det\,[De(s)]$이고, $S$에서 적분하면 $h\operatorname{vol}(D)$이다.
:::

## 예시와 반례

:::example[포물면으로 덮인 영역의 부피]
$K = \{x \in \mathbb{R}^3 : 0 \le x_3 \le 1 - x_1^2 - x_2^2\}$은 단위원판 위에서 두 그래프 $u = 0$과 $v(y) = 1 - y_1^2 - y_2^2$ 사이에 있고, 원 위에서 $u = v$입니다. $F(x) = x$를 [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (6)의 (iv)에 넣으면 아랫면에서 $x_3 = 0$이라 $\Psi_u = 0$이고
$$
\begin{aligned}
\Psi_v &= \int_D \bigl(1 - \lVert y \rVert^2 + 2\lVert y \rVert^2\bigr)\,dy \\
&= 2\pi\int_0^1 (\rho + \rho^3)\,d\rho = \frac{3}{2}\pi
\end{aligned}
$$
입니다. $3$으로 나누면 $\operatorname{vol}(K) = \frac{\pi}{2}$입니다.
:::

:::example[물에 잠긴 물체가 받는 힘]
수면이 $x_3 = 0$이고 $G \subseteq \mathbb{R}^3$이 수면 아래에 있다고 합시다. 깊이 $-x_3$에서 압력을 $-x_3$이라 두면(물의 무게를 $1$로 하는 단위), 겉면이 받는 힘의 $i$번째 성분은 안쪽을 향하는 압력을 모은 $-\int_{\partial c} (-x_3)\,{\operatorname{fl}_{e_i}} = \int_{\partial c} x_3\,{\operatorname{fl}_{e_i}}$입니다. (1)의 (i)에 의해 $i = 1, 2$이면 $0$이고 $i = 3$이면 $\operatorname{vol}(G)$입니다. 옆으로 미는 힘은 없고, 위로 미는 힘의 크기는 밀어낸 물의 무게입니다.
:::

:::counterexample[부피가 0 인 정사각형에서는 (3)과 같은 결론이 나오지 않는다]
$c : T \to \mathbb{R}^2$이 단위 정사각형 $T$에서 $c(t) = (t_1, 0)$인 $2$-입방체라 합시다. 상은 선분이고 행렬식이 $0$이라 $c$는 상을 매개하는 입방체가 아닙니다. $c_1^+$와 $c_1^-$는 $t_2$에 따르지 않아 퇴화하고, $c_2^+ = c_2^-$라 두 면이 지워집니다. 그래서 $\partial c$는 빈 사슬과 적분이 같고, 빈 사슬의 상은 선분과 만나지 않습니다.
:::

## 확인 질문

:::check[n = 1 일 때 (1)의 (ii)는 무슨 말인가?]
$G = \{te_1 : \alpha \le t \le \beta\}$이고 ${\operatorname{fl}_x}$는 함수 $x_1$입니다. $\partial c$ 위의 적분은 오른쪽 끝에서의 값에서 왼쪽 끝에서의 값을 뺀 $\beta - \alpha$이고, 이것은 길이입니다. ${\operatorname{fl}_{e_1}}$은 값이 $1$인 상수함수라 (iii)은 $1 - 1 = 0$이라는 말이 됩니다.
:::

:::check[원뿔의 꼭짓점 q 가 밑면의 한가운데 위에 있어야 하는가?]
아닙니다. (5)에서 $D$는 $\mathbb{R}^{n-1}$의 어디에 있어도 됩니다. $D$를 옆으로 옮기면 기울어진 뿔이 되지만 $\operatorname{vol}(D)$와 $h$가 그대로이므로 부피도 그대로입니다. 밑변과 높이가 같은 삼각형의 넓이가 같다는 사실이 $n = 2$인 경우입니다.
:::
