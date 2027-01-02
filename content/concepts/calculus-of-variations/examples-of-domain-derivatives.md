---
title: 영역 적분의 미분의 예
title_en: Examples of Derivatives of Domain Integrals
aliases: [원판을 늘릴 때의 미분, 영역의 평행이동과 적분, 영역의 회전과 넓이, examples of shape derivatives]
kind: proposition
field: calculus-of-variations
msc: ["49Q10", "26B15"]
level: undergrad
summary: 영역 적분의 미분 공식을 늘리기, 평행이동, 한쪽으로 늘리기, 돌리기에 쓴다. 옮긴 집합 위의 적분을 바로 셈해 미분한 값과 공식의 값이 같다는 것을 하나씩 견준다.
requires: [areas-of-closed-surfaces, domain-perturbation, derivative-of-a-domain-integral, smooth-bump-functions, matrix, trace, determinant-of-product, open-ball, continuously-differentiable-rules, jordan-measurable-set, change-of-variables-theorem, integral-in-spherical-coordinates, riemann-integral-on-a-box-in-low-dimensions, fubini-theorem-on-a-rectangle, total-derivative]
proof: full
sources:
  - ref: laurain-sturm-distributed-shape-derivative
    loc: "§3.2 Examples of tensor representations, First order tensor representation (p.10)"
    checked: original
    note: "출처는 f 의 영역 적분의 모양 미분이 ∇f · θ + f div(θ) 의 적분이라는 일반 식과, 경계가 충분히 정칙일 때의 경계 적분 꼴을 적는다. 이 항목은 그 식을 아핀 변형장 네 가지에 쓰고, 옮긴 집합 위의 적분을 바로 셈한 것과 견준다. 계산은 이 사이트가 새로 한 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
변형장 $V$와 섭동 $T_t(x) = x + tV(x)$, $M_V$는 [[domain-perturbation|영역의 섭동]]의 것이고, $G$와 $F$는 [[derivative-of-a-domain-integral|영역 적분의 미분]]의 (2)에서와 같이 $\mathbb{R}^n$의 콤팩트 조르당 가측 집합과 연속미분가능한 함수 $F : \mathbb{R}^n \to \mathbb{R}$이다. $C(0, R)$는 중심이 원점이고 반지름이 $R > 0$인 닫힌 공([[open-ball]])이고, 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이다.

1. (아핀 변형장) $B$가 $n \times n$ [[matrix|행렬]]이고 $b \in \mathbb{R}^n$이면, $G$를 품는 어떤 열린집합의 모든 점 $x$에서 $V(x) = Bx + b$인 변형장 $V$가 있다. 이런 $V$마다 $G$의 점에서 $T_t(x) = (I_n + tB)x + tb$이고 $\operatorname{div} V$는 [[trace|대각합]] $\operatorname{tr} B$이다. 따라서 $t$의 함수 $\int_{T_t(G)} F$의 $0$에서의 미분계수 $D$는
   $$
   \begin{aligned}
   &D = \int_G \bigl( \operatorname{tr} B\,F(x) \\
   &\quad + \langle \operatorname{grad} F(x), Bx + b \rangle \bigr)\,dx
   \end{aligned}
   $$
   이다.

(2)–(5)의 $V$는 (1)에서와 같이 $G$를 품는 어떤 열린집합 위에서 주어진 식과 같은 변형장이고, $t$는 $|t|\,M_V < 1$을 만족한다. $D$는 (1)의 미분계수이다.

2. (늘리기) $V(x) = x$라 하자.
   - (i) $\operatorname{vol}(T_t(G)) = (1 + t)^n \operatorname{vol}(G)$이고, 부피의 미분계수는 $n\operatorname{vol}(G)$이다.
   - (ii) $n = 2$이고 $G = C(0, R)$이면 $T_t(G) = C(0, (1 + t)R)$이고
     $$
     \begin{aligned}
     &D = R^2 \int_0^{2\pi} \\
     &\quad F(R\cos\theta, R\sin\theta)\,d\theta
     \end{aligned}
     $$
     이다. $F(x) = \lVert x \rVert^2$이면 $\int_{T_t(G)} F = \frac{\pi}{2}(1 + t)^4R^4$이고 $D = 2\pi R^4$이다.
3. (평행이동) $a \in \mathbb{R}^n$이고 $V(x) = a$라 하자. $T_t(G) = \{x + ta : x \in G\}$이고 $\operatorname{vol}(T_t(G)) = \operatorname{vol}(G)$이며
   $$
   D = \int_G \langle \operatorname{grad} F(x), a \rangle\,dx
   $$
   이다.
4. (한쪽으로 늘리기) $n = 2$이고 $\alpha, \beta > 0$이며 $G = \{x \in \mathbb{R}^2 : 0 \le x_1 \le \alpha,\ 0 \le x_2 \le \beta\}$, $V(x) = (x_1, 0)$이라 하자.
   - (i) $T_t(G)$는 가로가 $(1 + t)\alpha$, 세로가 $\beta$인 직사각형이고, 넓이의 미분계수는 $\alpha\beta$이다.
   - (ii) $F(x) = x_1$이면 $\int_{T_t(G)} F = \frac12(1 + t)^2\alpha^2\beta$이고 $D = \alpha^2\beta$이다. 한편 $\int_G F\operatorname{div} V = \frac12\alpha^2\beta$이다.
5. (돌리는 방향으로 밀기) $n = 2$이고 $G = C(0, R)$이며 $V(x) = (-x_2, x_1)$이라 하자. $T_t(G) = C(0, \sqrt{1 + t^2}\,R)$이고 그 넓이는 $\pi(1 + t^2)R^2$이며, 모든 $F$에서 $D = 0$이다. $t \ne 0$이면 $T_t(G) \ne G$이다.
:::

:::english
Deformation fields $V$, perturbations $T_t(x) = x + tV(x)$ and $M_V$ are those of the entry on perturbations of a domain. As in (2) of the entry on the derivative of a domain integral, $G$ is a compact Jordan measurable subset of $\mathbb{R}^n$ and $F : \mathbb{R}^n \to \mathbb{R}$ is continuously differentiable. $C(0, R)$ is the closed ball with centre the origin and radius $R > 0$.

1. (Affine deformation fields) Let $B$ be an $n \times n$ matrix and $b \in \mathbb{R}^n$. There is a deformation field $V$ with $V(x) = Bx + b$ at every point $x$ of some open set containing $G$. For every such $V$ we have, at the points of $G$, $T_t(x) = (I_n + tB)x + tb$, and $\operatorname{div} V$ is the trace $\operatorname{tr} B$. Hence the derivative $D$ at $0$ of the function $\int_{T_t(G)} F$ of $t$ is
   $$
   \begin{aligned}
   &D = \int_G \bigl( \operatorname{tr} B\,F(x) \\
   &\quad + \langle \operatorname{grad} F(x), Bx + b \rangle \bigr)\,dx
   \end{aligned}
   $$

In (2)–(5), $V$ is a deformation field which, as in (1), equals the given expression on some open set containing $G$, and $|t|\,M_V < 1$. $D$ is the derivative of (1).

2. (Dilation) Let $V(x) = x$.
   - (i) $\operatorname{vol}(T_t(G)) = (1 + t)^n \operatorname{vol}(G)$, and the derivative of the volume is $n\operatorname{vol}(G)$.
   - (ii) If $n = 2$ and $G = C(0, R)$, then $T_t(G) = C(0, (1 + t)R)$ and $D = R^2 \int_0^{2\pi} F(R\cos\theta, R\sin\theta)\,d\theta$. If $F(x) = \lVert x \rVert^2$, then $\int_{T_t(G)} F = \frac{\pi}{2}(1 + t)^4R^4$ and $D = 2\pi R^4$.
3. (Translation) Let $a \in \mathbb{R}^n$ and $V(x) = a$. Then $T_t(G) = \{x + ta : x \in G\}$, $\operatorname{vol}(T_t(G)) = \operatorname{vol}(G)$, and $D = \int_G \langle \operatorname{grad} F(x), a \rangle\,dx$.
4. (Stretching in one direction) Let $n = 2$, $\alpha, \beta > 0$, $G = \{x \in \mathbb{R}^2 : 0 \le x_1 \le \alpha,\ 0 \le x_2 \le \beta\}$ and $V(x) = (x_1, 0)$.
   - (i) $T_t(G)$ is a rectangle of width $(1 + t)\alpha$ and height $\beta$, and the derivative of the area is $\alpha\beta$.
   - (ii) If $F(x) = x_1$, then $\int_{T_t(G)} F = \frac12(1 + t)^2\alpha^2\beta$ and $D = \alpha^2\beta$, whereas $\int_G F\operatorname{div} V = \frac12\alpha^2\beta$.
5. (Pushing in the direction of rotation) Let $n = 2$, $G = C(0, R)$ and $V(x) = (-x_2, x_1)$. Then $T_t(G) = C(0, \sqrt{1 + t^2}\,R)$, its area is $\pi(1 + t^2)R^2$, and $D = 0$ for every $F$. If $t \ne 0$, then $T_t(G) \ne G$.
:::

## 직관

공식을 믿기 전에, 답을 이미 아는 경우에 넣어 보는 것이 좋습니다. 아핀 변형장은 원판을 원판으로, 직사각형을 직사각형으로 보내는 것을 고를 수 있어서 옮긴 집합 위의 적분을 바로 셈할 수 있습니다. 그 값을 $t$로 미분한 것과 공식이 주는 값을 견줍니다.

(3)과 (4)는 두 항의 몫을 가려 보여 줍니다. 평행이동에서는 부피의 변화가 없어 $\langle \operatorname{grad} F, V \rangle$만 남습니다. 한쪽으로 늘리기에서 $F(x) = x_1$이면 두 항이 똑같이 $\frac12\alpha^2\beta$씩 보탭니다. 하나만 세면 답의 절반입니다.

(5)에서는 점들이 원의 접선을 따라 곧게 나아갑니다. 접선은 원에서 벗어나므로 원판은 조금 커지지만, 커지는 양은 $t^2$의 크기여서 $t = 0$에서의 미분에는 나타나지 않습니다. 진짜 회전은 원판을 그대로 두는데, 섭동 $x + tV(x)$는 회전이 아니라 회전의 일차 어림입니다.

## 증명

:::idea
아핀 사상은 범프 함수를 곱해 변형장으로 만듭니다. 미분계수 $D$는 영역 적분의 미분의 (2)로 얻고, 옮긴 집합은 사상의 식으로 바로 알아냅니다.
:::

:::hint
(5)에서는 $\lVert T_t(x) \rVert^2$을 셈해 보십시오. $D = 0$은 영역 적분의 미분의 (4)의 (ii)에서 바로 나옵니다.
:::

:::proof
**1의 증명.** $G$는 유계이므로 $G \subseteq B(0, \rho)$인 양수 $\rho$가 있다. $\chi$를 $C(0, \rho)$와 $B(0, 2\rho)$의 범프 함수([[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (2))라 하고 $V(x) = \chi(x)(Bx + b)$로 둔다. 매끄러운 함수는 연속미분가능하므로 [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1)과 (4)에 의해 $V$는 연속미분가능하다. $V$는 콤팩트 집합 $C(0, 2\rho)$의 밖에서 영벡터이므로 변형장이고, $G$를 품는 열린집합 $B(0, \rho)$의 점에서 $V(x) = Bx + b$이다.

$V$가 $G$를 품는 열린집합 $O$에서 $Bx + b$와 같은 변형장이면 $G$의 점에서 $T_t(x) = x + t(Bx + b)$이다. 또 $O$의 점에서 [[total-derivative|전미분]]의 (4)와 (3)에 의해 $[DV(x)] = B$이므로 $\operatorname{div} V(x)$는 $B$의 대각성분의 합 $\operatorname{tr} B$이다. 영역 적분의 미분의 (2)와 $\operatorname{div}(FV) = F\operatorname{div} V + \langle \operatorname{grad} F, V \rangle$에 의해 $D$의 식이 나온다.

$G = \emptyset$이면 모든 적분과 부피가 $0$이어서 (2)의 (i)과 (3)은 바로 성립한다. 아래에서 $G \ne \emptyset$으로 둔다. (2)와 (4)에서는 $G$의 점 $x$에서 $DV(x)e_1 = Be_1 = e_1$이므로 $M_V \ge \lVert DV(x) \rVert_{\mathrm{op}} \ge 1$이다. 그래서 $|t|\,M_V < 1$이면 $|t| < 1$이고 $1 + t > 0$이다.

**2의 증명.** (i) $B = I_n$, $b = 0$이고 $\det((1 + t)I_n) = (1 + t)^n > 0$이므로([[determinant-of-product|곱의 행렬식]]의 (4)) [[change-of-variables-theorem|변수 바꾸기 정리]]의 (2)에 의해 부피의 등식이 나온다. $F$가 상수함수 $1$이면 (1)의 식은 $\operatorname{tr} I_n \operatorname{vol}(G) = n\operatorname{vol}(G)$이다.

(ii) $G = C(0, R)$의 점에서 $T_t(x) = (1 + t)x$이다. $1 + t > 0$이므로 $T_t(G) = C(0, (1 + t)R)$이다. 영역 적분의 미분의 (4)의 (ii)에서 $p = 0$이고 $\langle V(Ry(\theta)), y(\theta) \rangle = R\lVert y(\theta) \rVert^2 = R$이므로 $D$의 식이 나온다. $F(x) = \lVert x \rVert^2$이면 [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)에 의해 반지름이 $r$인 원판에서 $\int_{C(0, r)} F = 2\pi\int_0^r s^3\,ds = \frac{\pi}{2}r^4$이다. $r = (1 + t)R$를 넣으면 적분의 식이고, $D$의 식에서는 $F$의 값이 $R^2$이므로 $D = R^2 \cdot 2\pi R^2 = 2\pi R^4$이다. 적분의 식을 $t$로 미분한 $0$에서의 값 $\frac{\pi}{2} \cdot 4R^4$과 같다.

**3의 증명.** $B$는 영행렬이고 $b = a$이다. $\operatorname{tr} B = 0$이고 $\det I_n = 1$이므로 (1)과 변수 바꾸기 정리의 (2)에서 나온다.

**4의 증명.** $B = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$, $b = 0$이고 $\operatorname{tr} B = 1$이다. $\det(I_2 + tB) = 1 + t > 0$이고 $G$의 점에서 $T_t(x) = ((1 + t)x_1, x_2)$이므로 $T_t(G)$는 (i)의 직사각형이다. 넓이는 $(1 + t)\alpha\beta$이고 미분계수는 $\alpha\beta$이다. 이것은 $\int_G \operatorname{tr} B$와 같다. (ii) [[fubini-theorem-on-a-rectangle|직사각형 위의 푸비니 정리]]의 (5)와 [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (2)에 의해, 가로가 $r$이고 세로가 $\beta$이며 한 꼭짓점이 원점인 직사각형에서 $x_1$의 적분은 $\int_0^r s\,ds \cdot \beta = \frac12r^2\beta$이다. $r = (1 + t)\alpha$를 넣으면 첫 식이다. $F(x) = x_1$이면 $\operatorname{grad} F = e_1$이고 $\langle e_1, V(x) \rangle = x_1$이므로 (1)에 의해
$$
D = \int_G (x_1 + x_1)\,dx = \alpha^2\beta
$$
이다. 첫 식을 $t$로 미분한 $0$에서의 값과 같다. $\int_G F\operatorname{div} V = \int_G x_1\,dx = \frac12\alpha^2\beta$이다.

**5의 증명.** $B = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$이고 $G$의 점에서 $T_t(x) = (x_1 - tx_2,\ x_2 + tx_1)$이므로
$$
\begin{aligned}
\lVert T_t(x) \rVert^2 &= (x_1 - tx_2)^2 \\
&\quad + (x_2 + tx_1)^2 \\
&= (1 + t^2)\lVert x \rVert^2
\end{aligned}
$$
이다. 그래서 $T_t(G) \subseteq C(0, \sqrt{1 + t^2}\,R)$이다. 거꾸로 $\lVert w \rVert \le \sqrt{1 + t^2}\,R$이면 $I_2 + tB$의 행렬식이 $1 + t^2 \ne 0$이므로 $(I_2 + tB)x = w$인 $x \in \mathbb{R}^2$이 있고, 위의 식에 의해 $\lVert x \rVert \le R$이므로 $x \in G$이고 $w = T_t(x)$이다. 넓이는 반지름과 방향으로 나누어 적분하기의 (4)에서 나온다. $\langle V(Ry(\theta)), y(\theta) \rangle = R(-\sin\theta\cos\theta + \cos\theta\sin\theta) = 0$이므로 영역 적분의 미분의 (4)의 (ii)에 의해 $D = 0$이다. $t \ne 0$이면 $\sqrt{1 + t^2}\,R > R$이므로 $T_t(G) \ne G$이다.
:::

## 예시와 반례

:::example[원판을 늘리면서 재는 평균값]
(2)의 (ii)에서 $F$의 평균 $m(t) = \operatorname{vol}(T_t(G))^{-1}\int_{T_t(G)} F$를 생각합시다. $F(x) = \lVert x \rVert^2$이면 $m(t) = \frac12(1 + t)^2R^2$이고 $0$에서의 미분계수는 $R^2$입니다. 몫의 법칙으로 셈해도
$$
\frac{2\pi R^4 \cdot \pi R^2 - \frac{\pi}{2}R^4 \cdot 2\pi R^2}{(\pi R^2)^2} = R^2
$$
입니다. 영역의 적분 두 개로 만든 몫도 이렇게 두 미분계수로 미분할 수 있습니다.
:::

:::counterexample[미분계수가 0 이어도 집합은 그대로가 아니다]
(5)에서 원판의 넓이의 미분계수는 $0$이지만 $t \ne 0$인 모든 $t$에서 넓이는 $\pi R^2$보다 큽니다. 넓이의 변화 $\pi t^2R^2$은 $t$로 나누어도 $0$으로 갑니다. 미분계수가 $0$이라는 것은 일차항이 없다는 뜻이고 변화가 없다는 뜻이 아닙니다.
:::

## 확인 질문

:::check[공간의 닫힌 공 C(0, R) 을 V(x) = x 로 늘릴 때 부피의 미분계수는 무엇과 같은가?]
경계인 구면의 넓이에 $R$를 곱한 값과 같습니다. (2)의 (i)에서 $n = 3$이므로 미분계수는 $3 \cdot \frac43\pi R^3 = 4\pi R^3$이고, [[areas-of-closed-surfaces|구면의 넓이]] $4\pi R^2$의 $R$배입니다. 경계의 모든 점이 바깥쪽으로 $R$의 빠르기로 움직이기 때문입니다.
:::

:::check[(3)에서 F 를 선형함수 ⟨c, x⟩ 로 두면 D 는 얼마인가?]
$\operatorname{grad} F = c$이므로 $D = \langle c, a \rangle \operatorname{vol}(G)$입니다. 바로 셈해도 $\int_{T_t(G)} F = \int_G \langle c, x + ta \rangle\,dx = \int_G F + t\langle c, a \rangle \operatorname{vol}(G)$이어서, 이 경우에는 일차 어림이 아니라 등식입니다.
:::
