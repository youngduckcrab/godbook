---
title: 영역 적분의 미분
title_en: Derivative of an Integral over a Moving Domain
aliases: [움직이는 영역 위의 적분의 미분, 영역 적분의 모양 미분, 부피의 모양 미분, derivative of a domain integral, shape derivative of the volume]
kind: theorem
field: calculus-of-variations
msc: ["49Q10", "49Q12", "26B15"]
level: undergrad
summary: 고정된 함수 F 를 영역 위에서 적분한 값을 변형장 V 방향으로 미분하면 벡터장 FV 의 발산을 영역에서 적분한 값이 된다. 발산 정리로 고치면 경계를 지나는 FV 의 유량이고, F 가 1 이면 부피가 변하는 빠르기이다.
requires: [domain-perturbation, derivatives-of-the-perturbation-coefficients, standard-inner-product, cauchy-schwarz-inequality, euclidean-metric-on-rn, heine-borel-in-rn, boundary-closure-and-cluster-points, continuously-differentiable-rules, vector-fields-and-forms, mean-value-inequality, continuous-on-compact-is-uniformly-continuous, image-of-content-zero-under-c1-map, jordan-measurable-set, jordan-measurable-set-operations, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, change-of-variables-theorem, parametrized-region, boundary-of-a-cube, divergence-theorem, divergence-theorem-on-familiar-regions]
proof: full
sources:
  - ref: laurain-sturm-distributed-shape-derivative
    loc: "§3.2 Examples of tensor representations, First order tensor representation (p.10)"
    checked: original
    note: "출처는 두 번 연속미분가능한 f, g 에 대하여 영역 적분과 경계 적분의 합 J(Ω) = ∫_Ω f dx + ∫_∂Ω g ds 의 모양 미분을 'Then one easily computes' 라는 말로 적고 증명을 쓰지 않는다. 이 항목은 경계 적분이 없는 경우이고, 그때 출처의 식은 ∇f · θ + f div(θ) 의 적분, 곧 (3)의 오른쪽이다. 이 항목은 F 가 한 번 연속미분가능하기만 하면 된다고 하고, 점마다의 어림 (1)을 따로 진술해 증명한다. 출처가 경계가 충분히 정칙일 때 얻는 꼴 ∫_∂Ω f θ · n ds 에는 (4)가 대응하는데, 입방체로 매개한 영역과 원판, 두 원 사이에서만 보인다. 증명은 이 사이트가 새로 쓴 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 노름, [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. 변형장 $V$, 섭동 $T_t(x) = x + tV(x)$, $M_V$, 모양 범함수와 모양 미분 $\mathrm{d}J(\Omega)[V]$는 [[domain-perturbation|영역의 섭동]]의 것이고, 섭동의 행렬식 $\delta(t)$는 [[derivatives-of-the-perturbation-coefficients|섭동의 행렬식과 계수행렬]]의 것이다. $\operatorname{grad}$, $\operatorname{div}$와 유량 형식 ${\operatorname{fl}_V}$는 [[vector-fields-and-forms|벡터장과 형식]], 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]], $\int_G$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 것이다.

아래에서 $V$는 $\mathbb{R}^n$ 위의 변형장이고 $F : \mathbb{R}^n \to \mathbb{R}$는 연속미분가능한 함수이다. $FV$는 $x$에서의 값이 $F(x)V(x)$인 연속미분가능한 벡터장이고
$$
\operatorname{div}(FV) = F\operatorname{div} V + \langle \operatorname{grad} F, V \rangle
$$
이다.

1. (점마다의 어림) $K \subseteq \mathbb{R}^n$이 콤팩트이면 모든 양수 $\varepsilon$에 대하여 양수 $\tau$가 있어, $|t| < \tau$인 모든 $t$에서 $|t|\,M_V < 1$이고 모든 $x \in K$에서
   $$
   \begin{aligned}
   &\bigl| F(T_t(x))\,\delta(t)(x) - F(x) \\
   &\quad - t\operatorname{div}(FV)(x) \bigr| \le \varepsilon|t|
   \end{aligned}
   $$
   이다.
2. (콤팩트 집합 위의 적분) $G \subseteq \mathbb{R}^n$이 콤팩트이고 조르당 가측이라 하자. $|t|\,M_V < 1$이면 $T_t(G)$는 콤팩트이고 조르당 가측이며
   $$
   \begin{aligned}
   &\int_{T_t(G)} F \\
   &\quad = \int_G F(T_t(x))\,\delta(t)(x)\,dx
   \end{aligned}
   $$
   이다. $t$에서의 값이 $\int_{T_t(G)} F$인 함수는 $0$에서 미분가능하고 그 미분계수는 $\int_G \operatorname{div}(FV)$이다.
3. (모양 미분) $\mathcal{A}$가 $\mathbb{R}^n$의 조르당 가측이고 유계인 열린집합 전체의 집합이고 $J(\Omega) = \int_\Omega F$라 하자. $\Omega \in \mathcal{A}$이면 $|t|\,M_V < 1$인 모든 $t$에서 $T_t(\Omega) \in \mathcal{A}$이고, $\mathrm{d}J(\Omega)[V]$가 있으며
   $$
   \mathrm{d}J(\Omega)[V] = \int_\Omega \operatorname{div}(FV)
   $$
   이다. 따라서 이 값은 $V$에 대하여 선형이고, $\partial\Omega$의 모든 점에서 $V$가 영벡터이면 $\int_\Omega \operatorname{div}(FV) = 0$이다.
4. (경계로 나타내기) (2)의 미분계수 $D = \int_G \operatorname{div}(FV)$는 다음과 같이 경계만으로 쓸 수 있다.
   - (i) 입방체 $c$가 $G$를 매개하면([[parametrized-region|입방체가 매개하는 영역]]) $D = \int_{\partial c} F\,{\operatorname{fl}_V}$이다. 여기서 $\partial c$는 [[boundary-of-a-cube|입방체의 경계]]이다.
   - (ii) $n = 2$이고 $G$가 닫힌 원판 $C(p, R)$이면, $y(\theta) = (\cos\theta, \sin\theta)$와 $z(\theta) = p + R\,y(\theta)$에 대하여
     $$
     \begin{aligned}
     &D = R\int_0^{2\pi} F(z(\theta)) \\
     &\quad \cdot \langle V(z(\theta)), y(\theta) \rangle\,d\theta
     \end{aligned}
     $$
     이다.
   - (iii) $n = 2$이고 $0 < r < R$이며 $G = \{x \in \mathbb{R}^2 : r \le \lVert x - p \rVert \le R\}$이면, $D$는 (ii)의 오른쪽에서 $R$를 $r$로 바꾼 값을 (ii)의 오른쪽에서 뺀 것이다.
5. (부피) 값이 $1$인 상수함수를 $F$로 두면, (2)의 $G$에서 $t$의 함수 $\operatorname{vol}(T_t(G))$는 $0$에서 미분가능하고 그 미분계수는 $\int_G \operatorname{div} V$이다. (3)의 $\Omega$에서 $J(\Omega) = \operatorname{vol}(\Omega)$의 모양 미분은 $\int_\Omega \operatorname{div} V$이다.
:::

:::english
Let $n$ be a natural number and give $\mathbb{R}^n$ the standard inner product, its norm and the Euclidean metric. Deformation fields $V$, perturbations $T_t(x) = x + tV(x)$, the number $M_V$, shape functionals and shape derivatives $\mathrm{d}J(\Omega)[V]$ are those of the entry on perturbations of a domain, and $\delta(t)$ is the determinant of the perturbation.

Below, $V$ is a deformation field on $\mathbb{R}^n$ and $F : \mathbb{R}^n \to \mathbb{R}$ is a continuously differentiable function. $FV$ is the continuously differentiable vector field whose value at $x$ is $F(x)V(x)$, and $\operatorname{div}(FV) = F\operatorname{div} V + \langle \operatorname{grad} F, V \rangle$.

1. (Pointwise estimate) Let $K \subseteq \mathbb{R}^n$ be compact. For every $\varepsilon > 0$ there is $\tau > 0$ such that, whenever $|t| < \tau$, we have $|t|\,M_V < 1$ and
   $$
   \begin{aligned}
   &\bigl| F(T_t(x))\,\delta(t)(x) - F(x) \\
   &\quad - t\operatorname{div}(FV)(x) \bigr| \le \varepsilon|t|
   \end{aligned}
   $$
   for every $x \in K$.
2. (Integrals over compact sets) Let $G \subseteq \mathbb{R}^n$ be compact and Jordan measurable. If $|t|\,M_V < 1$, then $T_t(G)$ is compact and Jordan measurable, and
   $$
   \int_{T_t(G)} F = \int_G F(T_t(x))\,\delta(t)(x)\,dx .
   $$
   The function of $t$ with value $\int_{T_t(G)} F$ is differentiable at $0$, with derivative $\int_G \operatorname{div}(FV)$.
3. (Shape derivative) Let $\mathcal{A}$ be the set of all bounded, Jordan measurable open subsets of $\mathbb{R}^n$ and let $J(\Omega) = \int_\Omega F$. If $\Omega \in \mathcal{A}$, then $T_t(\Omega) \in \mathcal{A}$ for every $t$ with $|t|\,M_V < 1$, the shape derivative $\mathrm{d}J(\Omega)[V]$ exists, and
   $$
   \mathrm{d}J(\Omega)[V] = \int_\Omega \operatorname{div}(FV) .
   $$
   Hence this value is linear in $V$, and if $V$ is the zero vector at every point of $\partial\Omega$, then $\int_\Omega \operatorname{div}(FV) = 0$.
4. (In terms of the boundary) The derivative $D = \int_G \operatorname{div}(FV)$ of (2) can be written with the boundary alone as follows.
   - (i) If a cube $c$ parametrizes $G$, then $D = \int_{\partial c} F\,{\operatorname{fl}_V}$, where $\partial c$ is the boundary of the cube.
   - (ii) If $n = 2$ and $G$ is the closed disc $C(p, R)$, then, with $y(\theta) = (\cos\theta, \sin\theta)$ and $z(\theta) = p + R\,y(\theta)$,
     $$
     \begin{aligned}
     &D = R\int_0^{2\pi} F(z(\theta)) \\
     &\quad \cdot \langle V(z(\theta)), y(\theta) \rangle\,d\theta
     \end{aligned}
     $$
   - (iii) If $n = 2$, $0 < r < R$ and $G = \{x \in \mathbb{R}^2 : r \le \lVert x - p \rVert \le R\}$, then $D$ is the right side of (ii) minus the value obtained from it by replacing $R$ with $r$.
5. (Volume) Take for $F$ the constant function with value $1$. For $G$ as in (2), the function $\operatorname{vol}(T_t(G))$ of $t$ is differentiable at $0$ with derivative $\int_G \operatorname{div} V$. For $\Omega$ as in (3), the shape derivative of $J(\Omega) = \operatorname{vol}(\Omega)$ is $\int_\Omega \operatorname{div} V$.
:::

## 직관

밀가루 반죽이 놓인 쟁반을 생각해 봅시다. 쟁반의 자리마다 정해진 수 $F$가 적혀 있고, 반죽이 덮은 자리의 $F$를 모두 더한 것이 $\int_\Omega F$입니다. 반죽의 점들을 $V$를 따라 조금 밀면 이 합은 두 까닭으로 바뀝니다. 반죽의 작은 조각이 넓어지거나 좁아지고, 조각이 $F$의 값이 다른 자리로 옮겨 갑니다. 앞의 것이 $F\operatorname{div} V$이고 뒤의 것이 $\langle \operatorname{grad} F, V \rangle$입니다. 둘을 합치면 곱의 법칙에 의해 $\operatorname{div}(FV)$가 됩니다.

경계에서 보면 더 짧게 말할 수 있습니다. 쟁반에서 반죽이 새로 덮은 자리와 비운 자리는 모두 경계 근처에 있습니다. 경계의 작은 조각이 바깥쪽으로 $t\langle V, \nu \rangle$만큼 움직이면($\nu$는 바깥쪽을 향한 단위 법벡터) 그만큼의 얇은 띠가 더해집니다. 그래서 변하는 빠르기는 경계에서 $F\langle V, \nu \rangle$를 모은 것입니다. (4)는 경계를 매개할 수 있을 때 두 설명이 같은 값을 준다는 것이고, 발산 정리가 그 둘을 잇습니다.

## 증명

:::idea
변수 바꾸기로 움직이는 집합 $T_t(G)$ 위의 적분을 고정된 집합 $G$ 위의 적분으로 옮기면 $t$가 피적분함수에만 남습니다. 피적분함수의 일차항이 $\operatorname{div}(FV)$라는 어림을 점에 관계없는 오차로 얻고 적분합니다.
:::

:::hint
$F(T_t(x)) - F(x)$에는 실숫값 함수의 평균값 등식을, $\delta(t)(x)$에는 $1 + t\operatorname{div} V(x)$를 쓰십시오. $\operatorname{grad} F$의 값을 조금 떨어진 점에서 재는 오차는 고른 연속으로 어림합니다.
:::

:::proof
$FV$가 연속미분가능하다는 것은 [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (4)이고, 발산의 등식은 벡터장과 형식의 (7)의 (ii)이다. "섭동 ($k$)"는 영역의 섭동의, "계수 ($k$)"는 섭동의 행렬식과 계수행렬의 번호이고, "성질 ($k$)"는 [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 번호이다.

**1의 증명.** $K = \emptyset$이면 $\tau M_V < 1$인 아무 양수 $\tau$나 된다. $K \ne \emptyset$이라 하자. $S$를 $\lVert V(x) \rVert$의 최댓값이라 하고, $C$와 $t_0$을 계수 (3)의 것이라 하자. $t_0$을 줄여 $t_0 \le 1$로 둔다. 모든 $x \in K$에서 $\lVert x \rVert + S \le \rho$인 양수 $\rho$를 잡으면, $|t| \le 1$이고 $0 \le s \le 1$일 때 $x + stV(x)$는 닫힌 공 $C(0, \rho)$의 점이다. $F$, $\lVert \operatorname{grad} F \rVert$, $|\operatorname{div} V|$는 연속이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3), (4)에 의해 이 공에서 차례로 $|F| \le b_0$, $\lVert \operatorname{grad} F \rVert \le b_1$, $|\operatorname{div} V| \le b_2$인 실수 $b_0, b_1, b_2 \ge 0$이 있다.

$x \in K$이고 $0 < |t| \le t_0$이라 하자. [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (3)을 두 점 $x$, $T_t(x)$에 쓰면 $0 < s < 1$인 $s$가 있어
$$
\begin{aligned}
&F(T_t(x)) - F(x) \\
&\quad = t\langle \operatorname{grad} F(x + stV(x)), V(x) \rangle
\end{aligned}
$$
이다. 특히 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 $|F(T_t(x)) - F(x)| \le b_1S|t|$이다.

$\varepsilon > 0$이라 하자. $\operatorname{grad} F$는 연속이므로 [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]의 (2)에 의해 양수 $\eta$가 있어, $x \in K$이고 $\lVert x' - x \rVert < \eta$이면
$$
\begin{aligned}
&\lVert \operatorname{grad} F(x') - \operatorname{grad} F(x) \rVert \\
&\quad \le \frac{\varepsilon}{2(S + 1)}
\end{aligned}
$$
이다. $|t|S < \eta$이면 $x' = x + stV(x)$에 이것을 쓸 수 있으므로
$$
\begin{aligned}
&\bigl| F(T_t(x)) - F(x) \\
&\quad - t\langle \operatorname{grad} F(x), V(x) \rangle \bigr| \le \tfrac{\varepsilon}{2}|t|
\end{aligned}
$$
이다.

$\sigma = \delta(t)(x) - 1 - t\operatorname{div} V(x)$로 쓰면 계수 (3)에 의해 $|\sigma| \le Ct^2$이다. 이제
$$
\begin{aligned}
&F(T_t(x))\,\delta(t)(x) - F(x) \\
&\qquad - t\operatorname{div}(FV)(x) \\
&\ = \bigl( F(T_t(x)) - F(x) \\
&\qquad - t\langle \operatorname{grad} F(x), V(x) \rangle \bigr) \\
&\quad + \bigl( F(T_t(x)) - F(x) \bigr)\,t\operatorname{div} V(x) \\
&\quad + F(T_t(x))\,\sigma
\end{aligned}
$$
이고, 오른쪽의 절댓값은 $\frac{\varepsilon}{2}|t| + (b_1Sb_2 + b_0C)t^2$ 이하이다. 그러므로 $\tau \le t_0$, $\tau S < \eta$, $\tau(b_1Sb_2 + b_0C) \le \frac{\varepsilon}{2}$인 양수 $\tau$를 잡으면 된다. $t_0M_V < 1$이므로 $|t| < \tau$에서 $|t|\,M_V < 1$이다. $t = 0$이면 $T_0(x) = x$이고 $\delta(0)(x) = 1$이므로 왼쪽은 $0$이다.

**2의 증명.** $|t|\,M_V < 1$이라 하자. 섭동 (1)에 의해 $T_t$는 연속미분가능하고 단사이며 모든 점에서 전미분이 가역이고 $\det\,[DT_t(x)] = \delta(t)(x) > 0$이다. 섭동 (2)의 (iii)에 의해 $T_t(G)$는 콤팩트이고, [[change-of-variables-theorem|변수 바꾸기 정리]]의 (2)에 의해 조르당 가측이다. 그 정리의 (1)을 $g = T_t$, $S = G$와 연속함수 $F$에 쓰면 적분의 등식이 나온다. 행렬식이 양수이므로 절댓값 기호는 없어진다.

$\varepsilon > 0$에 대하여 (1)의 $\tau$를 $K = G$로 잡는다. $\operatorname{div}(FV)$와 $F$는 연속이므로 $G$ 위에서 적분가능하고, $0 < |t| < \tau$이면 성질 (1), (2), (3)에 의해
$$
\begin{aligned}
&\Bigl| \int_{T_t(G)} F - \int_G F \\
&\quad - t\int_G \operatorname{div}(FV) \Bigr| \\
&\quad \le \varepsilon|t|\operatorname{vol}(G)
\end{aligned}
$$
이다. 양변을 $|t|$로 나누면 차분몫과 $\int_G \operatorname{div}(FV)$의 차는 $\varepsilon\operatorname{vol}(G)$ 이하이다. $\varepsilon$은 아무 양수여도 되므로 차분몫은 $\int_G \operatorname{div}(FV)$로 수렴한다.

**3의 증명.** $\Omega \in \mathcal{A}$이고 $|t|\,M_V < 1$이라 하자. 섭동 (2)에 의해 $T_t(\Omega)$는 유계인 열린집합이고 $\partial T_t(\Omega) = T_t(\partial\Omega)$이다. 조르당 가측 집합과 부피의 (5)에 의해 $\partial\Omega$는 부피가 $0$이고, 유계인 닫힌집합이므로([[boundary-closure-and-cluster-points|경계·폐포·집적점의 관계]]의 (4)) 콤팩트이다. [[image-of-content-zero-under-c1-map|연속미분가능한 사상과 부피가 0 인 집합]]의 (1)에 의해 $T_t(\partial\Omega)$도 부피가 $0$이다. 그래서 조르당 가측 집합과 부피의 (5)에 의해 $T_t(\Omega)$는 조르당 가측이고 $T_t(\Omega) \in \mathcal{A}$이다.

$G = \overline{\Omega}$로 두면 $G$는 콤팩트이고 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (2)에 의해 조르당 가측이다. $\Omega$는 $G$에서 부피가 $0$인 집합 $\partial\Omega$를 뺀 집합이므로(경계·폐포·집적점의 관계의 (5), (6)) 성질 (6)의 (ii)에 의해 $G$ 위에서 연속인 함수의 $G$ 위의 적분과 $\Omega$ 위의 적분은 같다. 섭동 (2)의 (i)에 의해 $\overline{T_t(\Omega)} = T_t(G)$이므로 $T_t(\Omega)$와 $T_t(G)$에서도 같다. 따라서 $J(T_t(\Omega)) = \int_{T_t(G)} F$이고, (2)에 의해 그 미분계수는 $\int_G \operatorname{div}(FV) = \int_\Omega \operatorname{div}(FV)$이다.

$V$, $W$가 변형장이고 $c$가 실수이면 $cV + W$도 변형장이고 $\operatorname{div}(F(cV + W)) = c\operatorname{div}(FV) + \operatorname{div}(FW)$이므로(벡터장과 형식의 (7)) 성질 (1)에 의해 이 값은 $V$에 대하여 선형이다. 마지막 주장은 섭동 (4)이다.

**4의 증명.** (i) [[divergence-theorem|발산 정리]]의 (1)을 벡터장 $FV$에 쓰면 $D = \int_{\partial c} {\operatorname{fl}_{FV}}$이고, 벡터장과 형식의 (1)의 (iii)에 의해 ${\operatorname{fl}_{FV}} = F\,{\operatorname{fl}_V}$이다. (ii)와 (iii)은 [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (2)의 (i)–(iii)을 벡터장 $FV$에 쓴 것이다.

**5의 증명.** $F$가 상수함수 $1$이면 $\operatorname{grad} F$는 영벡터이므로 $\operatorname{div}(FV) = \operatorname{div} V$이고, 조르당 가측 집합 위의 적분의 (4)에 의해 $\int_{T_t(G)} F = \operatorname{vol}(T_t(G))$이다. $\Omega$에서도 같다.
:::

## 예시와 반례

:::example[반지름이 커지는 원판]
$\mathbb{R}^2$에서 $G = C(0, R)$이고 $G$의 모든 점에서 $V(x) = x$인 변형장을 생각합시다. $T_t(G)$는 반지름이 $(1 + t)R$인 원판이므로 넓이는 $\pi(1 + t)^2R^2$이고, $0$에서의 미분계수는 $2\pi R^2$입니다. (5)로 셈하면 $G$의 안쪽에서 $\operatorname{div} V = 2$이므로 $2 \cdot \pi R^2$이고, (4)의 (ii)로 셈하면 $\langle V(z(\theta)), y(\theta) \rangle = R$이므로 $R \cdot 2\pi R$입니다. 셋이 같습니다. 반지름의 변화로 읽으면, 반지름 $(1 + t)R$가 $t$에 대하여 $R$의 빠르기로 커지고 그때 넓이는 둘레 $2\pi R$의 $R$배의 빠르기로 커진다는 말입니다.
:::

:::counterexample[F div V 만 적분하면 빠지는 것]
$n = 1$이고 $F(x) = x_1$이며 $G = \{x \in \mathbb{R}^1 : 0 \le x_1 \le 1\}$의 모든 점에서 $V(x) = e_1$이라 합시다. $G$는 통째로 $t$만큼 밀려가므로 $\int_{T_t(G)} F = \int_t^{1 + t} s\,ds = \frac12 + t$이고 미분계수는 $1$입니다. 그런데 $G$에서 $\operatorname{div} V = 0$이므로 $\int_G F\operatorname{div} V = 0$입니다. 길이가 바뀌지 않아도 $F$가 더 큰 자리로 옮겨 갔기 때문에 적분은 늘어납니다. 빠진 것은 $\int_G \langle \operatorname{grad} F, V \rangle = 1$입니다.
:::

:::remark[적분하는 함수가 영역과 함께 바뀌는 경우]
이 항목의 $F$는 $t$에 따라 바뀌지 않는 함수입니다. 적분하는 함수가 영역마다 달라지면, 예를 들어 영역 위의 방정식의 해이면 그 함수가 바뀌는 빠르기도 더해야 하므로 (3)의 식을 그대로 쓸 수 없습니다.
:::

## 확인 질문

:::check[부피가 0 인 콤팩트 집합 G 에서 (2)의 미분계수는 얼마인가?]
$0$입니다. $\operatorname{vol}(G) = 0$이면 $G$ 위의 적분은 모두 $0$이므로([[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (2)) $\int_G \operatorname{div}(FV) = 0$입니다. 실제로 $T_t(G)$의 부피도 $0$이어서 $\int_{T_t(G)} F$는 모든 $t$에서 $0$입니다.
:::

:::check[원판의 경계에서 V 가 늘 접선 방향이면 원판의 넓이의 모양 미분은 얼마인가?]
$0$입니다. 경계에서 $V$가 접선 방향이라는 것은 모든 $\theta$에서 $\langle V(z(\theta)), y(\theta) \rangle = 0$이라는 뜻이므로 (4)의 (ii)에서 $D = 0$입니다. $F$가 상수가 아니어도 같습니다. 다만 미분계수가 $0$이라고 해서 $T_t(G) = G$인 것은 아닙니다. $V$가 영벡터가 아닌 경계의 점은 접선을 따라 곧게 나가므로 원을 벗어납니다.
:::
