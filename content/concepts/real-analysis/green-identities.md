---
title: 그린의 첫째·둘째 항등식
title_en: Green's First and Second Identities
aliases: [그린 항등식, 그린의 첫째 항등식, 그린의 둘째 항등식, 라플라시안의 부분적분, Green's identities, Green's first identity, Green's second identity]
kind: theorem
field: real-analysis
msc: ["26B20", "31B05"]
level: undergrad
summary: "발산 정리를 함수와 그래디언트의 곱에 써서 라플라시안의 부분적분을 얻는다. 조화함수의 그래디언트가 영역의 경계로 내보내는 유량은 0 이고, 그 그래디언트의 크기의 제곱의 적분은 경계 위의 적분으로 적힌다."
requires: [real-number-arithmetic, standard-inner-product, norm-in-inner-product-space, fundamental-theorem-of-calculus-first-form, open-set-in-metric-space, open-ball, euclidean-metric-on-rn, riemann-integral-on-a-box-in-low-dimensions, jordan-measurable-set, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, definition-of-pi, integral-in-spherical-coordinates, second-partial-derivatives, vector-fields-and-forms, chain-of-cubes, surface-integral-of-a-function, areas-of-closed-surfaces, boundary-of-a-cube, parametrized-region, divergence-theorem, divergence-theorem-for-finite-unions, divergence-theorem-on-familiar-regions, divergence-theorem-examples, harmonic-function-in-rn]
proof: full
sources:
  - ref: guichard-calculus-online
    loc: "16.9 The Divergence Theorem, Theorem 16.9.1"
    checked: original
    note: "(1)–(4)의 증명이 쓰는 발산 정리의 출처이다. 출처는 정리를 'Under suitable conditions' 라는 말로 진술한다. 이 항목의 등식은 발산 정리의 벡터장을 함수와 그래디언트의 곱으로 잡은 것이다."
  - ref: lebl-basic-analysis-2
    loc: "10.6절 Green's theorem, Example 10.6.6 (p.132), Exercise 10.6.3 (p.133)"
    checked: original
    note: "Example 10.6.6 은 평면의 조화함수에 대하여 원판 위의 라플라시안의 적분을 그린 정리로 원 위의 적분으로 바꾼다. (3)의 (i)을 원판에 쓴 것과 같은 등식이다. Exercise 10.6.3 은 두 번 연속미분가능한 함수의 그래디언트를 경계를 따라 선적분한 값이 0 임을 묻는다. 그것은 접선 방향의 적분이고 (3)의 유량과 다른 양이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $c : T \to \mathbb{R}^n$은 $G$를 매개하는 입방체([[parametrized-region|입방체가 매개하는 영역]])이고 $U$는 $G$를 포함하는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이다. $\operatorname{grad}$, $\operatorname{lap}$, ${\operatorname{fl}_F}$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], $\int_G$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]], $\partial c$는 [[boundary-of-a-cube|입방체의 경계]], "적분이 같다"는 [[chain-of-cubes|입방체 사슬]]의 것이다. 두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]]의 것이고, 함수의 곱과 내적은 점마다 한다.

1. (그린의 첫째 항등식) $u : U \to \mathbb{R}$가 두 번 연속미분가능하고 $v : U \to \mathbb{R}$가 연속미분가능하면
   $$
   \begin{aligned}
   &\int_G \bigl(v\operatorname{lap} u \\
   &\qquad + \langle \operatorname{grad} v, \operatorname{grad} u \rangle\bigr) \\
   &\quad = \int_{\partial c} v\,{\operatorname{fl}_{\operatorname{grad} u}}
   \end{aligned}
   $$
   이다.
2. (그린의 둘째 항등식) $u, v : U \to \mathbb{R}$가 두 번 연속미분가능하면
   $$
   \begin{aligned}
   &\int_G \bigl(v\operatorname{lap} u - u\operatorname{lap} v\bigr) \\
   &\quad = \int_{\partial c} \bigl(v\,{\operatorname{fl}_{\operatorname{grad} u}} \\
   &\qquad\qquad - u\,{\operatorname{fl}_{\operatorname{grad} v}}\bigr)
   \end{aligned}
   $$
   이다.
3. (특별한 $v$) $u : U \to \mathbb{R}$가 두 번 연속미분가능하다고 하자.
   - (i) $\int_G \operatorname{lap} u = \int_{\partial c} {\operatorname{fl}_{\operatorname{grad} u}}$이다. $u$가 $U$ 위의 [[harmonic-function-in-rn|조화함수]]이면 이 값은 $0$이다.
   - (ii)
     $$
     \begin{aligned}
     &\int_G \lVert \operatorname{grad} u \rVert^2 \\
     &\quad = \int_{\partial c} u\,{\operatorname{fl}_{\operatorname{grad} u}} \\
     &\qquad - \int_G u\operatorname{lap} u
     \end{aligned}
     $$
     이다.
4. (다른 사슬과 유한 합집합) $A$가 $\partial c$와 적분이 같은 $(n - 1)$-입방체 사슬이고 그 상이 $U$에 포함되면 (1), (2), (3)에서 $\partial c$를 $A$로 바꾸어도 된다. $G = G_1 \cup \cdots \cup G_m$과 사슬 $D$가 [[divergence-theorem-for-finite-unions|유한 합집합의 발산 정리]]의 것이고 $U$가 $G$를 포함하는 열린집합이면, (1), (2), (3)은 $\partial c$를 $D$로, 또는 $D$와 적분이 같고 상이 $U$에 포함되는 사슬 $A$로 바꾸어 이 $G$에서 성립한다.
5. (구간과 공)
   - (i) $n = 1$이고 $G = \{xe_1 : \alpha \le x \le \beta\}$이며 $u(xe_1) = f(x)$, $v(xe_1) = g(x)$라 하면 (1)의 등식은
     $$
     \begin{aligned}
     &\int_\alpha^\beta \bigl(g(x)f''(x) \\
     &\qquad\quad + g'(x)f'(x)\bigr)\,dx \\
     &\quad = g(\beta)f'(\beta) \\
     &\qquad\quad - g(\alpha)f'(\alpha)
     \end{aligned}
     $$
     이다.
   - (ii) $n = 3$이고 $G$가 [[open-ball|닫힌 공]] $C(p, r)$이며 $r > 0$이면, (1)의 오른쪽은 [[areas-of-closed-surfaces|구면 입방체]] $s_{p,r}$ 위의 [[surface-integral-of-a-function|면적분]]
     $$
     \begin{aligned}
     &\int_{s_{p,r}} v(x)\,\langle \operatorname{grad} u(x), \\
     &\qquad\quad r^{-1}(x - p) \rangle\,dA
     \end{aligned}
     $$
     이다.
:::

:::english
Let the cube $c : T \to \mathbb{R}^n$ parametrize $G$ and let $U$ be an open set containing $G$.

1. (Green's first identity) If $u : U \to \mathbb{R}$ is twice continuously differentiable and $v : U \to \mathbb{R}$ is continuously differentiable, then $\int_G (v\operatorname{lap} u + \langle \operatorname{grad} v, \operatorname{grad} u \rangle) = \int_{\partial c} v\,{\operatorname{fl}_{\operatorname{grad} u}}$.
2. (Green's second identity) If $u$ and $v$ are twice continuously differentiable on $U$, then $\int_G (v\operatorname{lap} u - u\operatorname{lap} v) = \int_{\partial c} (v\,{\operatorname{fl}_{\operatorname{grad} u}} - u\,{\operatorname{fl}_{\operatorname{grad} v}})$.
3. (Special $v$) Let $u$ be twice continuously differentiable on $U$. (i) $\int_G \operatorname{lap} u = \int_{\partial c} {\operatorname{fl}_{\operatorname{grad} u}}$, and this is $0$ if $u$ is harmonic on $U$. (ii) $\int_G \lVert \operatorname{grad} u \rVert^2 = \int_{\partial c} u\,{\operatorname{fl}_{\operatorname{grad} u}} - \int_G u\operatorname{lap} u$.
4. (Other chains and finite unions) If $A$ is a chain of $(n-1)$-cubes with the same integrals as $\partial c$ and image contained in $U$, then $\partial c$ may be replaced by $A$ in (1), (2), (3). If $G = G_1 \cup \cdots \cup G_m$ and the chain $D$ are those of the divergence theorem for finite unions and $U$ is an open set containing $G$, then (1), (2), (3) hold for this $G$ with $\partial c$ replaced by $D$, or by a chain $A$ with the same integrals as $D$ and image contained in $U$.
5. (Interval and ball) (i) For $n = 1$, $G = \{xe_1 : \alpha \le x \le \beta\}$, $u(xe_1) = f(x)$ and $v(xe_1) = g(x)$, the identity in (1) reads $\int_\alpha^\beta (g(x)f''(x) + g'(x)f'(x))\,dx = g(\beta)f'(\beta) - g(\alpha)f'(\alpha)$. (ii) For $n = 3$ and $G$ the closed ball $C(p, r)$ with $r > 0$, the right side of (1) is the surface integral $\int_{s_{p,r}} v(x)\langle \operatorname{grad} u(x), r^{-1}(x - p) \rangle\,dA$ over the sphere cube $s_{p,r}$.
:::

## 직관

한 변수의 부분적분은 미분을 한 함수에서 다른 함수로 옮기고, 그 값으로 양 끝점의 항을 냅니다. 그린의 첫째 항등식은 같은 일을 $\mathbb{R}^n$의 영역에서 합니다. $\operatorname{lap} u$에 든 두 번의 미분 가운데 하나를 $v$로 옮기면 그래디언트끼리의 내적이 남고, 끝점의 항 자리에는 경계를 지나는 유량이 들어섭니다. $n = 1$로 두면 실제로 부분적분의 식이 됩니다.

둘째 항등식은 첫째 항등식에서 $u$와 $v$를 바꾸어 뺀 것입니다. 내적은 두 함수를 바꾸어도 같으므로 지워지고, 라플라시안을 어느 쪽에 매기느냐의 차이가 경계의 적분만으로 적힙니다.

자주 쓰는 것은 $v$를 특별하게 잡은 (3)입니다. $v = 1$이면 조화함수의 그래디언트가 영역으로 들어온 만큼 나간다는 말이 됩니다. $v = u$이면 왼쪽에 그래디언트의 크기의 제곱이 놓입니다. $0$ 이상인 양이므로, 오른쪽이 $0$이라는 것을 알면 그래디언트가 $0$이라고 말할 수 있습니다.

## 증명

:::idea
벡터장 $v\operatorname{grad} u$에 발산 정리를 쓴다. 곱의 미분법이 왼쪽의 두 항을 낸다.
:::

:::hint
- (1): $\operatorname{div}(v\operatorname{grad} u)$를 전개한다.
- (2): (1)에서 $u$와 $v$의 자리를 바꾸어 뺀다.
- (4): 발산 정리는 어떤 사슬에 대해 진술되어 있는가?
:::

:::proof
**1의 증명.** $\operatorname{grad} u$는 연속미분가능한 벡터장이고 $v$는 연속미분가능한 함수이므로 $F = v\operatorname{grad} u$는 $U$ 위의 연속미분가능한 벡터장이다. 벡터장과 형식: 그래디언트, 컬, 발산의 (8)의 (ii)에 의해
$$
\begin{aligned}
\operatorname{div} F &= v\operatorname{lap} u \\
&\quad + \langle \operatorname{grad} v, \operatorname{grad} u \rangle
\end{aligned}
$$
이고, 그 항목의 (1)의 (iii)에 의해 ${\operatorname{fl}_F} = v\,{\operatorname{fl}_{\operatorname{grad} u}}$이다. [[divergence-theorem|발산 정리]]의 (1)을 $F$에 쓴다.

**2의 증명.** (1)의 등식에서 $u$와 $v$를 바꾼 등식을 뺀다. $\langle \operatorname{grad} v, \operatorname{grad} u \rangle = \langle \operatorname{grad} u, \operatorname{grad} v \rangle$이므로 이 항은 지워진다. 적분의 선형성은 [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (1)과 입방체 사슬의 (1)의 (ii)이다.

**3의 증명.** (i) 값이 $1$인 상수함수 $v$는 $\operatorname{grad} v = 0$이므로 (1)에서 나온다. $u$가 조화함수이면 왼쪽은 상수 $0$의 적분이다. (ii) (1)에 $v = u$를 넣고 $\int_G u\operatorname{lap} u$를 옮긴다.

**4의 증명.** (1)의 증명에서 발산 정리의 (1) 대신, 앞의 경우에는 발산 정리의 (2)를, 뒤의 경우에는 유한 합집합의 발산 정리의 (2)나 (3)을 쓴다. (2)와 (3)은 (1)에서 같은 방법으로 나온다.

**5의 증명.** (i) $n = 1$이면 ${\operatorname{fl}_F}$는 함수 $F_1$이고(벡터장과 형식: 그래디언트, 컬, 발산의 (1)의 (iv)) $F_1(xe_1) = g(x)f'(x)$이다. 발산 정리의 (5)의 (i)에 의해 (1)의 오른쪽은 $g(\beta)f'(\beta) - g(\alpha)f'(\alpha)$이다. 왼쪽은 [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (1)의 (iv)에 의해 구간 위의 적분이고, $\operatorname{lap} u(xe_1) = f''(x)$이다. (ii) [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (3)의 (ii)에 의해 $b_{p,r}$이 $C(p, r)$을 매개하고 $\partial b_{p,r}$과 $s_{p,r}$의 적분이 같다. (4)에 의해 오른쪽은 $\int_{s_{p,r}} {\operatorname{fl}_{v\operatorname{grad} u}}$이고, 같은 (3)의 (i)이 이것을 면적분으로 적는다.
:::

## 예시와 반례

:::example[단위 공에서 양쪽을 따로 계산하기]
$G = C(0, 1) \subseteq \mathbb{R}^3$, $u(x) = \lVert x \rVert^2$, $v(x) = x_1^2$이라 합시다. $\operatorname{lap} u = 6$, $\operatorname{grad} u = 2x$, $\operatorname{grad} v = (2x_1, 0, 0)$이므로 (1)의 왼쪽은 $\int_G (6x_1^2 + 4x_1^2) = 10\int_G x_1^2$입니다. 세 좌표의 역할이 같으므로 $\int_G x_1^2 = \frac{1}{3}\int_G \lVert x \rVert^2 = \frac{1}{3} \cdot 4\pi \cdot \frac{1}{5} = \frac{4\pi}{15}$이고([[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (3)), 왼쪽은 $\frac{8\pi}{3}$입니다. 오른쪽은 구면에서 $\langle 2x, x \rangle = 2$이므로 $2\int_{s_{0,1}} x_1^2\,dA = 2 \cdot \frac{4\pi}{3} = \frac{8\pi}{3}$로 같습니다.
:::

:::counterexample[공의 중심에서 정의되지 않는 조화함수]
$u(x) = \lVert x \rVert^{-1}$은 $\mathbb{R}^3 - \{0\}$ 위의 조화함수이고 $\operatorname{grad} u = -\lVert x \rVert^{-3}x$입니다([[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)). [[divergence-theorem-examples|발산 정리의 예]]의 (4)에 의해 $\int_{s_{0,r}} {\operatorname{fl}_{\operatorname{grad} u}} = -4\pi$이고 $0$이 아닙니다. $C(0, r)$이 $0$을 원소로 가지므로 $C(0, r)$을 포함하는 열린집합 위에서 $u$가 정의되지 않습니다. (3)의 (i)은 경계의 둘레에서만 조화인 함수에 대한 말이 아닙니다.
:::

## 확인 질문

:::check[lap u = μu 이고 구면에서 u = 0 이면 실수 μ 의 부호는 무엇인가?]
$C(p, r) \subseteq \mathbb{R}^3$을 포함하는 열린집합에서 $u$가 두 번 연속미분가능하고 $C(p, r)$에서 $\operatorname{lap} u = \mu u$, 구면에서 $u = 0$이라 합시다. (3)의 (ii)와 (4)를 $s_{p,r}$로 쓰면 유량의 항이 없어지고 $\int \lVert \operatorname{grad} u \rVert^2 = -\mu\int u^2$입니다. 왼쪽은 $0$ 이상이므로, $\int u^2 > 0$이면 $\mu \le 0$입니다. $u$가 $C(p, r)$에서 $0$이면 $\mu$는 아무 실수여도 됩니다.
:::

:::check[둘째 항등식에서 u 와 v 가 모두 조화함수이면 무엇이 남는가?]
왼쪽이 $0$이므로 $\int_{\partial c} v\,{\operatorname{fl}_{\operatorname{grad} u}} = \int_{\partial c} u\,{\operatorname{fl}_{\operatorname{grad} v}}$입니다. 두 조화함수의 경계에서의 값과 유량이 서로 얽혀 있다는 뜻입니다. $n = 1$이고 $u$, $v$가 일차식 $f$, $g$이면 $g(\beta)f' - g(\alpha)f' = f(\beta)g' - f(\alpha)g'$이고, 양쪽 모두 $f'g'(\beta - \alpha)$입니다.
:::
