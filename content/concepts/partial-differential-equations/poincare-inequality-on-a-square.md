---
title: 정사각형 위의 푸앵카레 부등식
title_en: Poincaré Inequality on a Square
aliases: [푸앵카레 부등식, 정사각형 위의 레일리 원리, Poincaré inequality, Rayleigh principle on a square, sharp Poincaré inequality]
kind: theorem
field: partial-differential-equations
msc: ["35P15", "26D10", "35A23"]
level: undergrad
summary: "한 변의 길이가 π 인 정사각형에서 두 번 연속미분가능하고 변에서 0 인 함수는 그래디언트의 제곱의 적분이 함수의 제곱의 적분의 두 배 이상이다. 그래디언트의 적분을 이중 사인 계수로 써서 증명하고, 등호가 되는 함수를 모두 구한다. 상수 2 는 라플라시안의 가장 작은 고윳값이고, 그 고유함수와 직교하는 함수에서는 상수를 다음 고윳값 5 로 올릴 수 있다."
requires: [real-function-space, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, upper-bound-and-supremum, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-set-in-metric-space, boundary, continuous-map, closed-box-in-rn, second-partial-derivatives, rules-for-k-times-continuously-differentiable-maps, vector-fields-and-forms, cube-in-rn, chain-of-cubes, boundary-of-a-cube, parametrized-region, divergence-theorem-on-familiar-regions, green-identities, riemann-integral-on-a-box, linearity-and-monotonicity-on-a-box, fubini-theorem-on-a-box, uniqueness-for-the-dirichlet-problem, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, cosine-and-sine, definition-of-pi, normed-space, normed-space-examples, green-function-of-a-dirichlet-problem, sturm-liouville-eigenfunction-expansion, rayleigh-quotient, change-of-variables-theorem, double-sine-series, laplacian-eigenvalues-on-a-square]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 9, Poincaré's minimax characterization of the eigenvalues, 식 (9.1), (9.3) (pp.51–53)과 같은 장의 끝의 Aside (p.56), 그다음 장의 Laplacian, biLaplacian, and Schrödinger operators (p.57)"
    checked: original
    note: "레일리 몫의 최솟값이 첫째 고윳값이라는 것을 'Rayleigh principle' 이라 부르고, 고유벡터의 정규직교 기저로 펼쳐 분자와 분모를 계수의 제곱으로 쓰는 식 (9.3)으로 증명한다. p.57 은 이것을 일반 영역의 디리클레 라플라시안에 적용해 ∫|∇f|² 을 ∫f² 으로 나눈 값의 소볼레프 공간에서의 최솟값이 첫째 고윳값이라고 적는다. (1)–(3)은 정사각형에서의 같은 논법이고, 기저로 펼치는 일을 이중 사인 급수의 파스발 등식으로 한다. (4)는 둘째 고윳값에 대한 minimax 식의 증명(p.53)에서 첫째 고유벡터와 직교하는 벡터에 쓰는 어림과 같은 것이고, p.56 의 Aside 는 둘째 고윳값이 첫째 고유벡터와 직교하는 것들에서의 레일리 몫의 최솟값이라고 적는다."
  - ref: dionne-partial-differential-equations
    loc: "소볼레프 공간 장의 Imbedding 절의 In ℝⁿ 소절, 푸앵카레 부등식의 정리와 비고, sobolev.tex:3580–3600, 증명의 k = 1 인 부분 (3631–3661)"
    checked: original
    note: "마지막 좌표가 a 와 b 사이인 곳에 놓인 열린집합에서 함수의 노름을 가장 높은 차수의 도함수의 노름으로 누르는 상수가 있다는 정리를 푸앵카레 부등식이라 부른다. 진술은 상수의 값을 적지 않고, 증명은 도함수가 한 번일 때 b − a 가 된다는 것을 코시–슈바르츠 부등식으로 얻는다. (2)는 정사각형에서 도함수가 한 번인 경우이고, 가장 좋은 상수와 등호가 되는 함수를 정한다. 증명은 한 방향의 편도함수만으로 어림한 뒤 나머지 변수로 적분하는데, 확인 질문 '변수 하나의 부등식 (5)에서 (2)의 부등식을 바로 얻을 수 있는가?'도 이렇게 한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$Q = \{x \in \mathbb{R}^2 : 0 \le x_1 \le \pi,\ 0 \le x_2 \le \pi\}$, $s_{m,n}(x) = \sin(mx_1)\sin(nx_2)$, 이중 사인 계수 $c_{m,n}(u)$와 $\mathbb{N} \times \mathbb{N}$ 위의 합은 [[double-sine-series|정사각형 위의 이중 사인 급수]]의 것이고, 고윳값, 고유함수와 $\mathsf{V}_\lambda$는 [[laplacian-eigenvalues-on-a-square|정사각형 위의 라플라시안의 고윳값]]의 것이다. $\operatorname{grad}$와 $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], $\lVert \cdot \rVert$는 [[standard-inner-product|표준내적]]이 주는 [[norm-in-inner-product-space|노름]]이다.

(1)–(4)에서 $W$는 $Q$를 포함하는 $\mathbb{R}^2$의 [[open-set-in-metric-space|열린집합]]이고, $u : W \to \mathbb{R}$는 [[second-partial-derivatives|두 번 연속미분가능]]하며 $\partial Q$의 모든 점에서 $u = 0$이라 하자.

1. (그래디언트의 적분) $(m, n)$에서의 값이 $(m^2 + n^2)\,c_{m,n}(u)^2$인 함수의 합은 실수이고
   $$
   \begin{aligned}
   &\int_Q \lVert \operatorname{grad} u \rVert^2 = -\int_Q u\operatorname{lap} u \\
   &\quad = \frac{\pi^2}{4}\sum_{(m,n)} (m^2 + n^2)\,c_{m,n}(u)^2
   \end{aligned}
   $$
   이다.
2. (**푸앵카레 부등식**, Poincaré inequality)
   $$
   \int_Q \lVert \operatorname{grad} u \rVert^2 \ge 2\int_Q u^2
   $$
   이다. 등호가 성립하는 것은 정확히 $Q$의 모든 점에서 $u = \alpha s_{1,1}$인 실수 $\alpha$가 있을 때이다. $\alpha = 0$이어도 된다.
3. (최솟값) $u$가 $Q$에서 영함수가 아니면 $\int_Q u^2 > 0$이다. 이때
   $$
   \frac{\int_Q \lVert \operatorname{grad} u \rVert^2}{\int_Q u^2}
   $$
   을 $u$의 **레일리 몫**(Rayleigh quotient)이라 한다. $W$와 $u$를 위의 가정과 이 조건을 만족하는 모든 것으로 바꿀 때 레일리 몫의 최솟값은 $2$이고, $2$는 $Q$ 위의 라플라시안의 가장 작은 고윳값이다. 최솟값을 주는 $u$는 $Q$에서 $2$에 속하는 고유함수인 것들이다.
4. (다음 고윳값) $\int_Q u\,s_{1,1} = 0$이면
   $$
   \int_Q \lVert \operatorname{grad} u \rVert^2 \ge 5\int_Q u^2
   $$
   이고, 등호가 성립하는 것은 정확히 $u$의 $Q$로의 제한이 $\mathsf{V}_5$의 원소일 때이다. $5$는 $2$보다 큰 고윳값 가운데 가장 작은 것이다.
5. (변수가 하나일 때) $f : [0, \pi] \to \mathbb{R}$가 두 번 미분가능하고 $f''$이 연속이며 $f(0) = f(\pi) = 0$이면
   $$
   \int_0^\pi f'(\xi)^2\,d\xi \ge \int_0^\pi f(\xi)^2\,d\xi
   $$
   이고, 등호가 성립하는 것은 정확히 모든 $\xi \in [0, \pi]$에서 $f(\xi) = \alpha\sin\xi$인 실수 $\alpha$가 있을 때이다.

레일리 몫이라는 이름은 [[rayleigh-quotient|대칭행렬의 레일리 몫]]과 [[sturm-liouville-eigenfunction-expansion|스투름–리우빌 문제의 고유함수 전개]]의 (6)에서 이미 썼다. 모두 $\langle Tx, x \rangle$ 꼴의 값을 $\langle x, x \rangle$로 나눈 것이다. 여기서는 (1)에 의해 분자가 $\int_Q (-\operatorname{lap} u)\,u$이고 분모가 $\int_Q u\,u$이다.
:::

:::english
Let $Q$ be the closed square $0 \le x_1 \le \pi$, $0 \le x_2 \le \pi$, let $s_{m,n}(x) = \sin(mx_1)\sin(nx_2)$, and let $c_{m,n}(u)$ be the double sine coefficients. In (1)–(4), $W \supseteq Q$ is open and $u : W \to \mathbb{R}$ is twice continuously differentiable with $u = 0$ on $\partial Q$.

1. $\int_Q \lVert \operatorname{grad} u \rVert^2 = -\int_Q u\operatorname{lap} u = \frac{\pi^2}{4}\sum_{(m,n)} (m^2 + n^2)c_{m,n}(u)^2$, and the sum is finite.
2. (**Poincaré inequality**) $\int_Q \lVert \operatorname{grad} u \rVert^2 \ge 2\int_Q u^2$, with equality if and only if $u = \alpha s_{1,1}$ on $Q$ for some real $\alpha$ (possibly $0$).
3. If $u$ is not identically zero on $Q$, then $\int_Q u^2 > 0$, and the **Rayleigh quotient** of $u$ is $\int_Q \lVert \operatorname{grad} u \rVert^2 / \int_Q u^2$. Its minimum over all such $u$ is $2$, the smallest eigenvalue of the Laplacian on $Q$, and it is attained exactly by the functions whose restriction to $Q$ is an eigenfunction for $2$.
4. If $\int_Q u\,s_{1,1} = 0$, then $\int_Q \lVert \operatorname{grad} u \rVert^2 \ge 5\int_Q u^2$, with equality if and only if the restriction of $u$ to $Q$ lies in $\mathsf{V}_5$. The number $5$ is the smallest eigenvalue greater than $2$.
5. If $f : [0, \pi] \to \mathbb{R}$ is twice differentiable with $f''$ continuous and $f(0) = f(\pi) = 0$, then $\int_0^\pi (f')^2 \ge \int_0^\pi f^2$, with equality if and only if $f(\xi) = \alpha\sin\xi$ for some real $\alpha$.
:::

## 직관

변에서 $0$으로 묶인 함수가 안쪽에서 커지려면 어디선가 가파르게 올라가야 합니다. 그러니 함수의 크기는 기울기의 크기로 누를 수 있습니다. 푸앵카레 부등식은 이 말을 제곱의 적분으로 적은 것이고, 이 정사각형에서는 상수가 정확히 $2$입니다.

상수가 $2$인 까닭은 이중 사인 급수에서 보입니다. $s_{m,n}$ 성분은 $\int_Q u^2$에 $c_{m,n}(u)^2$만큼, $\int_Q \lVert \operatorname{grad} u \rVert^2$에 그 $m^2 + n^2$배만큼 들어갑니다(둘 다 $\pi^2/4$를 곱해서). 배수가 가장 작은 성분은 $m = n = 1$이고 그때 $2$배입니다. 그래서 $s_{1,1}$ 성분만 있는 함수에서 등호가 되고, 다른 성분이 조금이라도 섞이면 왼쪽이 더 커집니다.

(4)는 $s_{1,1}$ 성분을 없앤 경우입니다. 남은 성분의 배수는 $5$ 이상이므로 상수가 $5$로 올라갑니다.

## 증명

:::idea
그린의 첫째 항등식에서 경계 위의 적분이 $0$이므로 $\int_Q \lVert \operatorname{grad} u \rVert^2$은 $u$와 $-\operatorname{lap} u$의 곱의 적분입니다. 이것을 두 함수의 파스발 등식으로 계수의 합으로 바꾸고, $m^2 + n^2 \ge 2$를 항마다 씁니다.
:::

:::hint
$Q$를 매개하는 입방체로는 포함 사상 $i_Q : Q \to \mathbb{R}^2$이면 됩니다. 그 경계의 상은 $\partial Q$입니다.
:::

:::hint
등호의 경우에는 $0$ 이상인 항 $(m^2 + n^2 - 2)\,c_{m,n}(u)^2$의 합이 $0$이라는 것을 쓰세요.
:::

:::proof
아래에서 $c_{m,n} = c_{m,n}(u)$로 쓴다.

**1의 증명.** $Q$는 $\mathbb{R}^2$의 비퇴화 닫힌 상자이므로 [[divergence-theorem-on-familiar-regions|익숙한 영역의 발산 정리]]의 (1)에 의해 포함 입방체 $i_Q : Q \to \mathbb{R}^2$는 $Q$를 매개한다. 곧 $i_Q$는 두 번 연속미분가능하고 $\operatorname{Int} Q$에서 단사이며 야코비 행렬식이 $1$이어서 [[parametrized-region|입방체가 매개하는 영역]]의 조건을 만족한다. $u$는 $Q$를 포함하는 열린집합 $W$에서 두 번 연속미분가능하므로 [[green-identities|그린 항등식]]의 (3)의 (ii)에 의해
$$
\begin{aligned}
&\int_Q \lVert \operatorname{grad} u \rVert^2 \\
&\quad = \int_{\partial i_Q} u\,{\operatorname{fl}_{\operatorname{grad} u}} - \int_Q u\operatorname{lap} u
\end{aligned}
$$
이다. [[boundary-of-a-cube|입방체의 경계]]의 (3)에 의해 사슬 $\partial i_Q$의 상은 $i_Q(\partial Q) = \partial Q$이고, 그 위에서 $u = 0$이므로 형식 $u\,{\operatorname{fl}_{\operatorname{grad} u}}$의 값은 $0$이다. [[chain-of-cubes|입방체 사슬]]의 (1)의 (iii)에 의해 경계 위의 적분은 $0$이다. 이것이 첫째 등식이다.

이중 사인 급수의 (5)의 (i)에 의해 $c_{m,n}(-\operatorname{lap} u) = (m^2 + n^2)\,c_{m,n}$이다. 연속함수 $u$와 $-\operatorname{lap} u$에 그 (2)의 (ii)를 쓰면 $(m^2 + n^2)\,c_{m,n}^2$은 절대합가능하고
$$
\begin{aligned}
&-\int_Q u\operatorname{lap} u \\
&\quad = \frac{\pi^2}{4}\sum_{(m,n)} (m^2 + n^2)\,c_{m,n}^2
\end{aligned}
$$
이다.

**2의 증명.** 이중 사인 급수의 (2)의 (i)에 의해 $\int_Q u^2 = \frac{\pi^2}{4}\sum_{(m,n)} c_{m,n}^2$이다. (1)과 [[absolutely-summable-function|절대합가능한 함수의 합]]의 (3)에 의해
$$
\begin{aligned}
&\int_Q \lVert \operatorname{grad} u \rVert^2 - 2\int_Q u^2 \\
&\quad = \frac{\pi^2}{4}\sum_{(m,n)} (m^2 + n^2 - 2)\,c_{m,n}^2
\end{aligned}
$$
이다. $m, n \ge 1$이므로 오른쪽의 항은 모두 $0$ 이상이고, 부등식이 나온다. 등호가 성립하는 것은 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (5)에 의해 정확히 모든 항이 $0$일 때이다. $(m, n) \ne (1, 1)$이면 $m^2 + n^2 - 2 \ge 3$이므로, 이것은 $(m, n) \ne (1, 1)$인 모든 $c_{m,n}$이 $0$이라는 것과 같다. 이때 $u$와 $c_{1,1}s_{1,1}$의 이중 사인 계수가 모두 같으므로 이중 사인 급수의 (1)의 (ii)와 (3)에 의해 $Q$에서 $u = c_{1,1}s_{1,1}$이다. 거꾸로 $Q$에서 $u = \alpha s_{1,1}$이면 $(m, n) \ne (1, 1)$인 $c_{m,n}$은 모두 $0$이다.

**3의 증명.** $u$가 $Q$에서 영함수가 아니면 이중 사인 급수의 (3)에 의해 $0$이 아닌 $c_{m,n}$이 있고, 그 (2)의 (i)에 의해 $\int_Q u^2 > 0$이다. (2)에 의해 레일리 몫은 $2$ 이상이고, $2$인 것은 정확히 $Q$에서 $u = \alpha s_{1,1}$, $\alpha \ne 0$일 때이다. $u = s_{1,1}$이 그런 함수이므로 최솟값은 $2$이다. 정사각형 위의 라플라시안의 고윳값의 (4)의 (ii)에 의해 $2$는 가장 작은 고윳값이고, $\alpha s_{1,1}$($\alpha \ne 0$)은 $2$에 속하는 고유함수 전체이다.

**4의 증명.** 가정은 $c_{1,1} = 0$이라는 뜻이다. $(m, n) \ne (1, 1)$이면 $m$, $n$ 가운데 하나는 $2$ 이상이므로 $m^2 + n^2 \ge 5$이고, 등호는 $(m, n)$이 $(1, 2)$나 $(2, 1)$일 때만 성립한다. 따라서 $5$는 $2$보다 큰 고윳값 가운데 가장 작은 것이고
$$
\begin{aligned}
&\int_Q \lVert \operatorname{grad} u \rVert^2 - 5\int_Q u^2 \\
&\quad = \frac{\pi^2}{4}\sum_{(m,n)} (m^2 + n^2 - 5)\,c_{m,n}^2 \ge 0
\end{aligned}
$$
이다. $(1, 1)$의 항은 $c_{1,1} = 0$이어서 $0$이다. 등호가 성립하는 것은 정확히 $(1, 2)$, $(2, 1)$이 아닌 모든 $(m, n)$에서 $c_{m,n} = 0$일 때이다. 이것은 이중 사인 급수의 (1)의 (ii)와 (3)에 의해 $u$의 $Q$로의 제한이 $s_{1,2}$와 $s_{2,1}$의 일차결합이라는 것과 같고, 정사각형 위의 라플라시안의 고윳값의 (2)에 의해 $\mathsf{V}_5$의 원소라는 것과 같다.

**5의 증명.** 스투름–리우빌 문제의 고유함수 전개에서 $\mathbb{K} = \mathbb{R}$, $[a, b] = [0, \pi]$, $q = 0$으로 두자. $f$는 [[green-function-of-a-dirichlet-problem|디리클레 경계값 문제의 그린 함수]]의 $C_{\mathrm{Dir}}([0, \pi], \mathbb{R})$의 원소이다. 그 전개 정리의 (7)에 의해 $\lambda_1 = 1$이고 $e_1(\xi) = \sqrt{2/\pi}\,\sin\xi$이며, (6)을 $m = 1$로 쓰면 부등식과 등호의 조건이 나온다.
:::

## 예시와 반례

:::example[다항식으로 어림한 가장 작은 고윳값]
$u(x) = x_1(\pi - x_1)\,x_2(\pi - x_2)$라 합니다. $\int_0^\pi \xi^2(\pi - \xi)^2\,d\xi = \pi^5/30$이고 $\int_0^\pi (\pi - 2\xi)^2\,d\xi = \pi^3/3$이므로
$$
\begin{aligned}
\int_Q u^2 &= \frac{\pi^{10}}{900}, \\
\int_Q \lVert \operatorname{grad} u \rVert^2 &= 2 \cdot \frac{\pi^3}{3} \cdot \frac{\pi^5}{30} \\
&= \frac{\pi^8}{45}
\end{aligned}
$$
입니다. 레일리 몫은 $20/\pi^2$이고 약 $2.026$입니다. (3)의 최솟값 $2$보다 조금 큽니다. 고유함수를 몰라도 변에서 $0$인 함수 하나를 골라 레일리 몫을 셈하면 가장 작은 고윳값이 그 값 이하라는 것을 알 수 있습니다.
:::

:::counterexample[변에서 0 이 아닌 함수의 작은 레일리 몫]
$u = 1$이면 $\operatorname{grad} u = 0$이므로 (2)의 왼쪽은 $0$이고 오른쪽은 $2\pi^2$입니다. 세 변에서만 $0$이어도 부등식은 깨질 수 있습니다. $u(x) = \sin(x_1/2)\sin x_2$는 변의 점 가운데 $x_1 = \pi$이고 $0 < x_2 < \pi$인 점에서만 $0$이 아니고
$$
\begin{aligned}
\int_Q \lVert \operatorname{grad} u \rVert^2 &= \Bigl(\frac{1}{4} + 1\Bigr)\frac{\pi^2}{4}, \\
\int_Q u^2 &= \frac{\pi^2}{4}
\end{aligned}
$$
이므로 비가 $\frac{5}{4}$입니다.
:::

:::example[두 고유함수를 섞은 함수의 레일리 몫]
$u = \alpha s_{1,1} + \beta s_{2,2}$이고 $\alpha$, $\beta$가 모두 $0$은 아니면 (1)에 의해 레일리 몫은
$$
\frac{2\alpha^2 + 8\beta^2}{\alpha^2 + \beta^2}
$$
입니다. 두 고윳값 $2$와 $8$의 무게 평균이고, $\beta = 0$일 때만 $2$입니다.
:::

## 확인 질문

:::check[변수 하나의 부등식 (5)에서 (2)의 부등식을 바로 얻을 수 있는가?]
있습니다. $x_2$를 붙들면 $x_1$에 대한 함수는 두 끝에서 $0$이므로 (5)에 의해 $\int (\partial_1 u)^2$이 $\int u^2$ 이상이고, 이것을 $x_2$에 대해 적분하면 $\int_Q (\partial_1 u)^2 \ge \int_Q u^2$입니다. 자리를 바꾼 부등식과 더하면 (2)입니다. 상수 $2$는 두 방향에서 $1$씩 온 것입니다.
:::

:::check[이 정사각형에서 u 의 크기를 lap u 의 크기로 누를 수 있는가?]
누를 수 있습니다. $c_{m,n}(-\operatorname{lap} u)^2 = (m^2 + n^2)^2c_{m,n}(u)^2 \ge 4c_{m,n}(u)^2$이므로 이중 사인 급수의 (2)에 의해 $\int_Q (\operatorname{lap} u)^2 \ge 4\int_Q u^2$입니다. 변에서 $0$이라는 가정이 필요합니다. $u = 1$이면 왼쪽이 $0$입니다.
:::

:::check[한 변의 길이가 양수 ℓ 인 정사각형에서는 상수 2 가 무엇으로 바뀌는가?]
$2\pi^2/\ell^2$입니다. $0 \le x_1 \le \ell$, $0 \le x_2 \le \ell$인 정사각형 위의 $u$에 대하여 $v(y) = u(\ell y/\pi)$라 하면 $v$에 (2)를 쓸 수 있습니다. [[change-of-variables-theorem|변수 바꾸기 정리]]로 두 적분을 옮기면 $\int v^2 = \frac{\pi^2}{\ell^2}\int u^2$이고, 편도함수가 $\ell/\pi$배가 되는 것과 넓이가 $\pi^2/\ell^2$배가 되는 것이 상쇄되어 $\int \lVert \operatorname{grad} v \rVert^2 = \int \lVert \operatorname{grad} u \rVert^2$입니다. 정사각형이 작을수록 상수가 커집니다.
:::
