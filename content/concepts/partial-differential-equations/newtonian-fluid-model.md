---
title: 뉴턴 유체의 모형과 방정식의 유도
title_en: The Newtonian Fluid and the Derivation of the Equations
aliases: [뉴턴 유체, 응력텐서, 변형률 속도, 점성계수, 나비에–스토크스 방정식의 유도, 등방 선형사상, Newtonian fluid, stress tensor, rate of strain, dynamic viscosity, derivation of the Navier–Stokes equations]
kind: definition
field: partial-differential-equations
msc: ["76A05", "35Q30"]
level: grad
summary: 밀도가 일정하고 부피가 보존되며, 힘이 겉면의 응력과 부피의 힘으로 나뉘고, 응력이 압력과 변형률 속도의 선형식이라는 것을 가정으로 둔다. 그러면 공마다 적은 운동량의 장부는 정확히 나비에–스토크스 방정식이 된다. 방향을 가리지 않는 선형 법칙에 계수가 둘뿐이라는 것도 증명한다.
requires: [incompressible-navier-stokes-equations, reynolds-transport-theorem, heat-conduction-model, vector-fields-and-forms, divergence-theorem-on-balls-in-rn, surface-integral-on-a-smooth-boundary, bounded-domain-with-smooth-boundary, integral-on-an-open-set, properties-of-integral-over-jordan-sets, bounded-convex-set-is-jordan-measurable, image-of-jordan-measurable-set, k-times-differentiable-inverse-function-theorem, symmetry-of-mixed-partial-derivatives, self-adjoint-map, spectral-theorem, orthogonal-matrix, transpose, trace, matrix, linear-map, open-ball]
sources:
  - ref: schoeffel-fluid-mechanics
    loc: "§10 (pp.41–43), 식 (6) (p.42); 운동량의 흐름 Π_ik 와 벽이 받는 힘 (pp.48–49)"
    checked: original
    note: "출처는 이상 유체의 운동량의 흐름 Π_ik 에 점성의 몫을 더하고, 그것이 속도의 편도함수의 일차결합이라는 것을 'As a first approximation' 으로 둔 뒤 식 (6)을 적는다. 뒤에서는 점성의 몫을 −η(∂v_i/∂x_k + ∂v_k/∂x_i) 로 쓴다. 이 항목의 응력 T 는 그 Π_ik 에서 ρv_iv_k 를 뺀 것의 부호를 바꾼 것이고, η 를 μ 로 쓴다. 출처는 점성계수가 일반으로 압력과 온도에 따라 변한다고 적고 물, 공기, 글리세린의 20도에서의 동점성계수를 준다(p.43). 확인 질문 '물과 공기 가운데 어느 쪽의 동점성계수가 큰가?'에 적은 두 값과 같다. 공마다 적은 장부와 방정식이 같다는 것, 등방 선형사상의 꼴은 이 사이트에서 증명을 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고, $X : U \times I \to \mathbb{R}^n$, $W$, 속도 $u : W \to \mathbb{R}^n$은 [[reynolds-transport-theorem|흐름을 따라가는 미분과 레이놀즈 수송 정리]]의 흐름이다. $W$는 $\mathbb{R}^{n+1}$의 열린집합이다. $Du$, $(u \cdot \nabla)u$, 행렬을 값으로 갖는 함수의 $\operatorname{div}$는 [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]]의 것이고, $\operatorname{grad}$, $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식]]의 것이다. 모두 $x$에 대한 것이다. 대칭행렬은 [[self-adjoint-map|자기수반사상과 대칭행렬]], 직교행렬은 [[orthogonal-matrix|직교행렬]], $S^T$와 $\operatorname{tr} S$는 [[transpose|전치행렬]]과 [[trace|대각합]], $I_n$은 [[matrix|단위행렬]]이다. 열린 공 $B(q, r)$와 닫힌 공 $C(q, r)$는 [[open-ball|열린 공]]의 것이다.

**물질과 힘.** 다음이 주어졌다고 하자.

- 밀도 $\rho$.
- 연속함수 $F : W \to \mathbb{R}^n$. 단위 질량에 주는 힘이다. 중력이 보기이다.
- $n \times n$ 행렬을 값으로 갖는 $T : W \to M_{n \times n}$. 성분 $T_{ij}$는 연속이고 $\partial_jT_{ij}$가 있으며 연속이다. $T$를 **응력텐서**(stress tensor)라 한다. 단위법벡터가 $\hat{n}$인 면을 지나, $\hat{n}$이 가리키는 쪽의 유체가 반대쪽의 유체에 단위 넓이마다 주는 힘이 $T\hat{n}$이다.

**네 가정.** 유체에 대한 다음 말을 이 항목의 모형의 가정으로 둔다. 수학의 정리가 아니다.

- (**비압축**) $\rho$는 양의 상수이고, 흐름은 부피를 보존한다. 곧 $\operatorname{div} u = 0$이다.
- (**운동량의 장부**) $t \in I$이고, $C(q, r)$의 모든 점 $x$에서 $(x, t) \in W$라 하자. 시각 $t$에 $C(q, r)$를 채우는 입자의 이름표 전체를 $K$라 하고 $K_s = \{X(a, s) : a \in K\}$로 쓰면
  $$
  \begin{aligned}
  &\frac{d}{ds}\int_{K_s} \rho\,u(x, s)\,dx\,\Big|_{s = t} \\
  &\ = \int_{\partial B(q, r)} T(x, t)\,\hat{n}\,d\sigma \\
  &\quad + \int_{B(q, r)} \rho F(x, t)\,dx
  \end{aligned}
  $$
  이다. $\hat{n}$은 공의 바깥쪽 단위법벡터이고, 적분은 성분마다 한다. 첫 항은 [[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]이다.
- (**대칭**) $T$의 값은 대칭행렬이다. 다음 가정이 성립하면 저절로 성립한다.
- (**뉴턴 유체**) $\mu > 0$인 상수와 함수 $P : W \to \mathbb{R}$가 있어
  $$
  \begin{gathered}
  T = -P\,I_n + 2\mu\,e(u), \\
  e(u) = \tfrac12\bigl(Du + (Du)^T\bigr)
  \end{gathered}
  $$
  이다. $P$는 유체의 압력, $\mu$는 **점성계수**(dynamic viscosity)이고, $e(u)$를 **변형률 속도**(rate of strain)라 한다.

다음이 성립한다.

1. (**장부와 방정식은 같은 말이다**) 비압축을 가정하자. 운동량의 장부가 위와 같은 모든 $t$, $q$, $r$에서 성립하는 것은 정확히 $W$의 모든 점에서
   $$
   \begin{aligned}
   &\rho\bigl(\partial_tu + (u \cdot \nabla)u\bigr) \\
   &\quad = \operatorname{div} T + \rho F
   \end{aligned}
   $$
   일 때이다.
2. (**나비에–스토크스 방정식**) 비압축과 뉴턴 유체를 가정하고, $\partial_i\partial_ju$와 $\partial_jP$가 모두 있고 연속이라 하자. 그러면 $\operatorname{div} T = -\operatorname{grad} P + \mu\operatorname{lap} u$이고, (1)의 방정식은
   $$
   \begin{gathered}
   \partial_tu + (u \cdot \nabla)u \\
   = -\operatorname{grad} p + \nu\operatorname{lap} u + F, \\
   p = \frac{P}{\rho}, \quad \nu = \frac{\mu}{\rho}
   \end{gathered}
   $$
   이다.
3. (**방향을 가리지 않는 선형 법칙**) $L$이 $n \times n$ 대칭행렬의 공간에서 그 자신으로 가는 [[linear-map|선형사상]]이고, 모든 직교행렬 $O$와 대칭행렬 $S$에서
   $$
   L(OSO^T) = O\,L(S)\,O^T
   $$
   라 하자. 그러면 실수 $\lambda$, $\mu$가 있어 모든 대칭행렬 $S$에서
   $$
   L(S) = \lambda(\operatorname{tr} S)\,I_n + 2\mu S
   $$
   이다. $n \ge 2$이면 $\lambda$와 $\mu$는 하나씩뿐이다. $\operatorname{div} u = 0$이면 $\operatorname{tr} e(u) = 0$이므로 $L(e(u)) = 2\mu\,e(u)$이다.
:::

:::english
Let $n$ be a natural number and let $X : U \times I \to \mathbb{R}^n$, $W$ and the velocity $u : W \to \mathbb{R}^n$ be a flow as in the entry on the Reynolds transport theorem. The set $W$ is open in $\mathbb{R}^{n+1}$. The notations $Du$, $(u \cdot \nabla)u$ and the divergence of a matrix-valued function are those of the entry on the incompressible Navier–Stokes equations, and $\operatorname{grad}$ and $\operatorname{lap}$ those of the entry on vector fields and forms. All of them act in $x$. Symmetric matrices, orthogonal matrices, the transpose $S^T$, the trace $\operatorname{tr} S$, the identity matrix $I_n$, open balls $B(q, r)$ and closed balls $C(q, r)$ are those of their entries.

**The material and the forces.** Suppose the following are given.

- The density $\rho$.
- A continuous function $F : W \to \mathbb{R}^n$, the force per unit mass, for instance gravity.
- A matrix-valued $T : W \to M_{n \times n}$ whose entries $T_{ij}$ are continuous and have continuous derivatives $\partial_jT_{ij}$. It is called the **stress tensor**. Across a surface with unit normal $\hat{n}$, the fluid on the side to which $\hat{n}$ points exerts the force $T\hat{n}$ per unit area on the fluid on the other side.

**Four assumptions.** The following statements about the fluid are assumptions of the model in this entry. They are not theorems of mathematics.

- (Incompressibility) $\rho$ is a positive constant and the flow preserves volume, that is, $\operatorname{div} u = 0$.
- (The balance of momentum) Let $t \in I$ and let $(x, t) \in W$ for every $x \in C(q, r)$. Let $K$ be the set of labels of the particles filling $C(q, r)$ at time $t$ and write $K_s = \{X(a, s) : a \in K\}$. Then
  $$
  \begin{aligned}
  &\frac{d}{ds}\int_{K_s} \rho\,u(x, s)\,dx\,\Big|_{s = t} \\
  &\ = \int_{\partial B(q, r)} T(x, t)\,\hat{n}\,d\sigma \\
  &\quad + \int_{B(q, r)} \rho F(x, t)\,dx.
  \end{aligned}
  $$
  Here $\hat{n}$ is the outward unit normal of the ball, the integrals are taken component by component, and the first one is the integral over a smooth boundary.
- (Symmetry) The values of $T$ are symmetric matrices. This holds automatically when the next assumption does.
- (Newtonian fluid) There are a constant $\mu > 0$ and a function $P : W \to \mathbb{R}$ with $T = -P\,I_n + 2\mu\,e(u)$, where $e(u) = \tfrac12\bigl(Du + (Du)^T\bigr)$. Here $P$ is the pressure of the fluid, $\mu$ is the **dynamic viscosity**, and $e(u)$ is called the **rate of strain**.

The following hold.

1. (The balance and the equation say the same) Assume incompressibility. The balance of momentum holds for all $t$, $q$, $r$ as above exactly when $\rho\bigl(\partial_tu + (u \cdot \nabla)u\bigr) = \operatorname{div} T + \rho F$ at every point of $W$.
2. (The Navier–Stokes equations) Assume incompressibility and a Newtonian fluid, and suppose that all $\partial_i\partial_ju$ and $\partial_jP$ exist and are continuous. Then $\operatorname{div} T = -\operatorname{grad} P + \mu\operatorname{lap} u$, and the equation in (1) reads $\partial_tu + (u \cdot \nabla)u = -\operatorname{grad} p + \nu\operatorname{lap} u + F$ with $p = P/\rho$ and $\nu = \mu/\rho$.
3. (Linear laws that prefer no direction) Let $L$ be a linear map from the space of symmetric $n \times n$ matrices to itself with $L(OSO^T) = O\,L(S)\,O^T$ for every orthogonal matrix $O$ and every symmetric matrix $S$. Then there are real numbers $\lambda$, $\mu$ with $L(S) = \lambda(\operatorname{tr} S)\,I_n + 2\mu S$ for every symmetric $S$. For $n \ge 2$ both are unique. If $\operatorname{div} u = 0$, then $\operatorname{tr} e(u) = 0$ and hence $L(e(u)) = 2\mu\,e(u)$.
:::

## 직관

[[heat-conduction-model|열전도의 모형]]이 그랬듯이 이 모형도 두 층입니다. 첫째 층은 장부입니다. 유체 덩어리의 운동량은 겉면에서 이웃이 밀고 당기는 힘과 덩어리 전체에 걸리는 힘만큼 변합니다. 장부만으로는 흐름을 정할 수 없습니다. 이웃이 얼마나 밀고 당기는지를 속도로 나타내는 말이 하나 더 있어야 합니다.

둘째 층이 뉴턴 유체라는 가정입니다. 이웃이 미는 힘에는 어느 방향으로나 똑같은 압력이 있고, 거기에 모양이 바뀌는 빠르기 $e(u)$에 비례하는 마찰이 더해집니다. $Du$ 가운데 대칭인 부분만 쓰는 것은 덩어리가 통째로 도는 동안에는 이웃끼리 미끄러지지 않기 때문입니다.

왜 계수가 $\mu$ 하나일까요? 마찰이 $e(u)$의 선형식이고 유체에 결이 없어서 어느 방향으로 돌려 보아도 같은 법칙이라면, (3)에 의해 남는 자유는 두 수뿐입니다. 그 가운데 $\lambda$는 부피가 변하는 빠르기에 곱해지므로 비압축 유체에서는 보이지 않습니다. 나무나 천처럼 결이 있는 물질에는 이 말을 쓸 수 없습니다.

이 네 가정은 물이나 공기가 소리보다 훨씬 느리게 흐를 때 잘 맞는 근사라고 보고 쓰는 것입니다. 힘을 줄수록 묽어지는 페인트나 피, 분자 사이의 거리가 흐름의 크기와 견줄 만한 희박한 기체에서는 뉴턴 유체라는 가정이 맞지 않습니다. 점성계수가 온도에 따라 크게 변하면 $\mu$를 상수로 둘 수도 없습니다.

## 증명

:::idea
움직이는 영역의 운동량은 수송 정리로 미분하고, 겉면의 힘은 공의 발산 정리로 부피 적분으로 바꾼다. 모든 공에서 적분이 $0$인 연속함수는 $0$이다. (3)은 대각행렬에서 계산하고 스펙트럼 정리로 옮긴다.
:::

:::hint
(3)에서 첫째 대각성분만 $1$이고 나머지가 $0$인 행렬 $E_1$은, 대각성분이 $1$이나 $-1$인 대각행렬 $O$에 대하여 $OE_1O^T = E_1$을 만족한다. 그러면 $L(E_1)$의 대각선 밖의 성분은 얼마인가?
:::

:::proof
**1의 증명.** $t$, $q$, $r$을 장부의 것이라 하자. $a$에서의 값이 $X(a, t)$인 사상 $U \to \mathbb{R}^n$을 $\xi$로 쓴다. $\xi$의 상 $\xi(U)$는 열린집합이고 역사상은 연속미분가능하며 전미분이 가역이므로([[k-times-differentiable-inverse-function-theorem|k번 연속미분가능한 역함수 정리]]의 (4)), $K = \xi^{-1}(C(q, r))$는 콤팩트이고 조르당 가측이다([[image-of-jordan-measurable-set|전미분이 가역인 사상과 조르당 가측 집합]]의 (1), (4)). $K_t = C(q, r)$이다. $u$의 성분 $u_i$는 $W$에서 연속미분가능하므로 수송 정리의 (3)과 $\operatorname{div} u = 0$에 의해 장부의 왼쪽의 $i$번째 성분은
$$
\int_{C(q, r)} \rho\,(\partial_tu_i + u \cdot \nabla u_i)(x, t)\,dx
$$
이다.

닫힌 공은 조르당 가측이므로([[bounded-convex-set-is-jordan-measurable|유계 볼록집합의 부피]]의 (1)) 그 경계인 구면의 부피는 $0$이고, 적분은 $B(q, r)$ 위에서 해도 같다([[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (6)). 이 값은 [[integral-on-an-open-set|열린집합 위의 적분]]의 (8)에 의해 그 항목의 적분이기도 하다. 행렬 $T$의 $i$번째 행을 벡터장 $T_i$로 보면 $T\hat{n}$의 $i$번째 성분은 $\langle T_i, \hat{n} \rangle$이다. 공의 바깥쪽 단위법벡터는 $q + r\omega$에서 $\omega$이므로([[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]의 (5)의 (i)), [[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 (4)와 [[divergence-theorem-on-balls-in-rn|공 위의 발산 정리]]의 (1)에 의해
$$
\begin{aligned}
&\int_{\partial B(q, r)} \langle T_i, \hat{n} \rangle\,d\sigma \\
&\ = \int_{B(q, r)} \sum_{j=1}^{n} \partial_jT_{ij}(x, t)\,dx
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
g &= \rho\bigl(\partial_tu + (u \cdot \nabla)u\bigr) \\
&\quad - \operatorname{div} T - \rho F
\end{aligned}
$$
로 두면, 장부가 성립하는 것은 정확히 이런 모든 $t$, $q$, $r$에서 $\int_{B(q, r)} g(x, t)\,dx = 0$일 때이다.

$g = 0$이면 장부가 성립한다. 거꾸로 장부가 성립하는데 어떤 점 $(q, t) \in W$와 어떤 $i$에서 $g_i(q, t) \ne 0$이라 하자. $g_i$는 연속이고 $W$는 열린집합이므로 양수 $r$이 있어 $C(q, r)$의 모든 점 $x$에서 $(x, t) \in W$이고 $g_i(x, t)$는 $g_i(q, t)$와 부호가 같으며 크기가 그 절반 이상이다. 그러면 $B(q, r)$ 위의 $g_i$의 적분은 크기가 $\tfrac12|g_i(q, t)|\operatorname{vol}(B(q, r)) > 0$ 이상이 되어 $0$이 아니다. 이것은 모순이다.

**2의 증명.** $T_{ij} = -P\delta_{ij} + \mu(\partial_ju_i + \partial_iu_j)$이다($\delta_{ij}$는 $i = j$이면 $1$, 아니면 $0$). $i$를 고정하고 $\partial_j$로 미분해 더하면
$$
\begin{aligned}
&\sum_{j=1}^{n} \partial_jT_{ij} \\
&\ = -\partial_iP + \mu\operatorname{lap} u_i + \mu\sum_{j=1}^{n} \partial_j\partial_iu_j
\end{aligned}
$$
이다. [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)에 의해 마지막 합은 $\partial_i(\operatorname{div} u) = 0$이다. (1)의 방정식을 $\rho$로 나눈다.

**3의 증명.** $n = 1$이면 대칭행렬은 수 하나이고 $L$은 어떤 수 $c$를 곱하는 사상이므로 $\lambda = 0$, $\mu = c/2$로 둔다. $n \ge 2$라 하자. $E_k$를 $k$번째 대각성분만 $1$이고 나머지 성분이 $0$인 행렬이라 하고 $M = L(E_1)$로 쓴다.

$O$를 대각성분이 $s_1, \dots, s_n$이고 이들이 저마다 $1$이나 $-1$인 대각행렬이라 하자. $O$는 직교행렬이고 $OE_1O^T = E_1$이므로 $M = OMO^T$, 곧 모든 $i$, $j$에서 $M_{ij} = s_is_jM_{ij}$이다. $i \ne j$이면 $s_i = 1$, $s_j = -1$로 잡아 $M_{ij} = 0$을 얻는다. 그러므로 $M$은 대각행렬이다.

$i, j \ge 2$이고 $O$를 단위행렬의 $i$번째 열과 $j$번째 열을 맞바꾼 행렬이라 하자. $O$는 직교행렬이고 $OE_1O^T = E_1$이며, $OMO^T$는 $M$의 $i$번째와 $j$번째 대각성분을 맞바꾼 것이다. 따라서 $M_{ii} = M_{jj}$이다. $\lambda = M_{22}$, $2\mu = M_{11} - M_{22}$로 두면 $L(E_1) = \lambda I_n + 2\mu E_1$이다. $O$를 단위행렬의 첫째 열과 $k$번째 열을 맞바꾼 행렬로 잡으면 $E_k = OE_1O^T$이므로
$$
\begin{aligned}
L(E_k) &= O(\lambda I_n + 2\mu E_1)O^T \\
&= \lambda I_n + 2\mu E_k
\end{aligned}
$$
이다. $L$이 선형이므로 대각행렬 $D$에서 $L(D) = \lambda(\operatorname{tr} D)I_n + 2\mu D$이다.

$S$가 대칭행렬이면 [[spectral-theorem|실스펙트럼 정리]]의 (3)에 의해 직교행렬 $O$와 대각행렬 $D$가 있어 $S = ODO^T$이다. $\operatorname{tr} S = \operatorname{tr}(DO^TO) = \operatorname{tr} D$이므로
$$
\begin{aligned}
L(S) &= O\,L(D)\,O^T \\
&= \lambda(\operatorname{tr} S)I_n + 2\mu S
\end{aligned}
$$
이다. 유일성: 이 식을 $S = E_1$에 쓰면 $L(E_1)$의 둘째 대각성분이 $\lambda$, 첫째 대각성분이 $\lambda + 2\mu$이다. 마지막 말은 $\operatorname{tr} e(u) = \sum_i \partial_iu_i = \operatorname{div} u$에서 나온다.
:::

## 예시와 반례

:::example[두 층이 미끄러지는 흐름의 응력]
$n = 2$이고 $u(x, t) = (\gamma x_2, 0)$이라 합시다. $\gamma$는 상수입니다. 높은 층일수록 빨리 흐르는 흐름입니다. $e(u)$는 대각성분이 $0$이고 대각선 밖의 두 성분이 $\gamma/2$이므로
$$
T = \begin{pmatrix} -P & \mu\gamma \\ \mu\gamma & -P \end{pmatrix}
$$
입니다. 수평면 위쪽의 유체가 아래쪽의 유체에 주는 힘은 $\hat{n} = (0, 1)$을 곱한 $(\mu\gamma, -P)$입니다. 첫 성분은 빠른 위층이 느린 아래층을 앞으로 끄는 마찰이고, 둘째 성분은 아래로 누르는 압력입니다. 단위 넓이의 마찰을 속도의 기울기로 나눈 것이 $\mu$이므로, 이 흐름으로 점성계수를 잴 수 있습니다.
:::

:::example[통째로 도는 유체]
$u(x, t) = (-x_2, x_1)$이면 $Du$는 $0$이 아니지만 $Du + (Du)^T = 0$이므로 $e(u) = 0$입니다. 응력은 압력뿐이고 마찰이 없습니다. 통에 담아 오래 돌린 물이 통과 함께 도는 모습입니다.
:::

:::counterexample[응력이 속도의 기울기 전체에 비례한다고 하면]
$T = -P\,I_n + \mu Du$로 두어도 $\operatorname{div} T = -\operatorname{grad} P + \mu\operatorname{lap} u$이므로, $\mu$가 상수이면 유체 안쪽에서는 같은 방정식이 나옵니다. 그러나 이 $T$는 대칭이 아니고, 통째로 도는 유체에도 마찰이 있다고 말합니다. 벽이 받는 힘처럼 $T$ 자체를 쓰는 계산에서는 두 식의 답이 다를 수 있습니다. 방정식이 같다고 모형이 같은 것은 아닙니다.
:::

:::counterexample[결이 있는 물질]
$n = 2$에서 $L(S)$를 $S$의 첫째 대각성분만 두 배로 한 행렬이라 합시다. $L$은 대칭행렬의 공간의 선형사상이지만, 두 좌표를 맞바꾸는 직교행렬 $O$에 대하여 $L(OE_1O^T) = L(E_2) = E_2$이고 $O\,L(E_1)\,O^T = 2E_2$입니다. 한 방향으로만 더 뻣뻣한 물질의 법칙이고, $\lambda(\operatorname{tr} S)I_2 + 2\mu S$의 꼴이 아닙니다.
:::

## 확인 질문

:::check[모형에서 가정인 것과 증명한 것은 각각 무엇인가?]
비압축, 운동량의 장부, 응력의 대칭, 뉴턴 유체의 법칙은 가정입니다. 이 가정에서 장부가 방정식과 같다는 것((1)), 응력의 발산이 $-\operatorname{grad} P + \mu\operatorname{lap} u$라는 것((2)), 방향을 가리지 않는 선형 법칙이 두 수로 정해진다는 것((3))은 증명한 것입니다.
:::

:::check[물과 공기 가운데 어느 쪽의 동점성계수가 큰가?]
공기입니다. 섭씨 20도에서 물은 약 $0.01$, 공기는 약 $0.15$이고 단위는 $\mathrm{cm^2/s}$입니다. 점성계수 $\mu$는 물이 더 크지만 공기의 밀도가 훨씬 작으므로 $\nu = \mu/\rho$의 순서는 뒤집힙니다.
:::
