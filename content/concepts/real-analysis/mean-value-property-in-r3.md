---
title: ℝ³ 의 평균값 성질
title_en: The Mean Value Property in Three-Dimensional Space
aliases: [구면 평균, 구면 위의 평균값 성질, 공 위의 평균값 성질, 공간의 조화함수의 평균값 성질, mean value property on spheres, spherical mean, mean value property on balls]
kind: theorem
field: real-analysis
msc: ["31B05", "26B20"]
level: undergrad
summary: "공간의 조화함수가 한 점에서 갖는 값은 그 점을 중심으로 하는 구면에서의 평균과 같고 공에서의 평균과도 같다. 구면 평균의 도함수를 발산 정리로 라플라시안의 적분과 이어 증명하고, 거꾸로 작은 구면마다 평균값 성질을 갖는 함수가 조화함수임을 보인다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, riemann-integral, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, derivative-and-monotonicity, continuously-differentiable, standard-inner-product, norm-in-inner-product-space, open-set-in-metric-space, open-ball, continuous-map, euclidean-metric-on-rn, heine-borel-in-rn, rn-identifications-and-concatenation, closed-box-in-rn, riemann-integral-on-a-box, linearity-and-monotonicity-on-a-box, riemann-integral-on-a-box-in-low-dimensions, iterated-integrals-on-a-box, jordan-measurable-set, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, fundamental-theorem-for-line-integrals, potential-of-a-vector-field, second-partial-derivatives, integral-in-spherical-coordinates, surface-integral-of-a-function, areas-of-closed-surfaces, vector-fields-and-forms, mean-value-property-of-harmonic-functions, divergence-theorem-on-familiar-regions, divergence-as-flux-density, harmonic-function-in-rn]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.6절 Green's theorem, Example 10.6.6 (pp.132–133), Exercise 10.6.7 (p.133)"
    checked: original
    note: "출처는 평면의 조화함수에 대하여 원 위의 평균의 도함수를 그린 정리로 라플라시안의 적분과 이어 0 임을 보이고, 평균이 반지름에 따르지 않는다고 결론짓는다. (2)와 (3)은 그 길을 공간의 구면으로 옮긴 것이고, 적분 기호 안에서 미분하는 단계를 선분 위의 기본정리와 적분 순서 바꾸기로 대신한다. Exercise 10.6.7 은 원점까지의 거리의 로그에서 원점을 감싼 원의 평균을 묻는다. 반례 '원점을 감싼 구면에서의 역수 거리'는 공간에서 같은 물음을 한다."
  - ref: lebl-guide-complex-analysis
    loc: "7.2.1 소절 The Dirichlet problem in a disc and the Poisson kernel, 식 (7.1)과 그 뒤의 문장 (p.175); 7.2.2 소절 Mean-value property, 첫 문단, Theorem 7.2.5 와 그 증명 (p.177), Exercise 7.2.11 (p.178), Exercise 7.2.17, Exercise 7.2.18 (p.179)"
    checked: original
    note: "식 (7.1)은 평면의 조화함수의 원판 중심에서의 값을 원 위의 평균으로 적은 것이고, (3)의 첫 등식의 평면판이다. Theorem 7.2.5 는 평면에서 연속함수가 조화함수인 것과 점마다 작은 원에서 평균값 성질을 갖는 것이 같다고 진술하고, 디리클레 문제의 해로 증명한다. (4)는 두 번 연속미분가능한 함수로 가정이 더 강한 대신 발산과 유량의 관계만 쓴다. 확인 질문 '직선에서 평균값 성질은 무슨 말인가?'의 식은 소절의 첫 문단에 있다. Exercise 7.2.11 은 거꾸로 중점의 값이 두 끝값의 평균인 연속함수가 일차식임을 묻는다. Exercise 7.2.17 은 평면의 연속함수가 조화함수인 것과 모든 닫힌 원판에서 중심의 값이 원판 위의 평균인 것이 같음을 묻는다. (3)의 공 위의 적분은 그 한 방향의 공간판이다. Exercise 7.2.18 은 단위 원판에서 점마다 원 하나에서만 평균값 성질을 가정한다. (4)는 충분히 작은 모든 반지름에서 가정한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathbb{R}^3$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]], [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $U$는 $\mathbb{R}^3$의 [[open-set-in-metric-space|열린집합]], $p \in U$, $R > 0$이고 [[open-ball|닫힌 공]] $C(p, R)$은 $U$에 포함된다.
$$
\begin{aligned}
E = \{t \in \mathbb{R}^2 :\ &0 \le t_1 \le 2\pi, \\
&-\pi/2 \le t_2 \le \pi/2\}
\end{aligned}
$$
로 쓰고, $t \in E$에 대하여
$$
\begin{aligned}
y(t) = (&\cos t_2\cos t_1, \\
&\cos t_2\sin t_1,\ \sin t_2)
\end{aligned}
$$
로 쓴다. $\pi$는 [[definition-of-pi|원주율]], $\cos$과 $\sin$은 [[cosine-and-sine|코사인과 사인]]의 것이다. $s_{p,\rho}$는 [[areas-of-closed-surfaces|구면 입방체]], $\int_{s_{p,\rho}} u\,dA$는 [[surface-integral-of-a-function|함수의 면적분]], $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다.

**구면 평균.** $u : U \to \mathbb{R}$가 연속일 때 $0 \le \rho \le R$에서
$$
\begin{aligned}
&M_{u,p}(\rho) \\
&\ = \frac{1}{4\pi}\int_E u(p + \rho\,y(t))\cos t_2\,dt
\end{aligned}
$$
로 정하고 $u$의 **구면 평균**(spherical mean)이라 한다.

다음이 성립한다.

1. (구면과 공의 평균) $u : U \to \mathbb{R}$가 연속이면 $M_{u,p} : [0, R] \to \mathbb{R}$는 연속이고 $M_{u,p}(0) = u(p)$이다. $0 < \rho \le R$이면
   $$
   \begin{gathered}
   M_{u,p}(\rho) = \frac{1}{4\pi\rho^2}\int_{s_{p,\rho}} u\,dA, \\
   \int_{C(p,\rho)} u = 4\pi\int_0^\rho \sigma^2M_{u,p}(\sigma)\,d\sigma
   \end{gathered}
   $$
   이다.
2. (구면 평균의 도함수) $u$가 두 번 연속미분가능하면 $M_{u,p}$는 $[0, R]$에서 연속미분가능하고 $M_{u,p}'(0) = 0$이며, $0 < \rho \le R$에서
   $$
   M_{u,p}'(\rho) = \frac{1}{4\pi\rho^2}\int_{C(p,\rho)} \operatorname{lap} u
   $$
   이다.
3. (평균값 성질) $u$가 $U$ 위의 [[harmonic-function-in-rn|조화함수]]이면 $0 < \rho \le R$인 모든 $\rho$에서
   $$
   \begin{aligned}
   u(p) &= \frac{1}{4\pi\rho^2}\int_{s_{p,\rho}} u\,dA \\
   &= \frac{3}{4\pi\rho^3}\int_{C(p,\rho)} u
   \end{aligned}
   $$
   이다.
4. (거꾸로) $u : U \to \mathbb{R}$가 두 번 연속미분가능하다고 하자. $U$의 모든 점 $q$에 대하여 양수 $\delta$가 있어, $C(q, \delta) \subseteq U$이고 $0 < \rho \le \delta$인 모든 $\rho$에서 $M_{u,q}(\rho) = u(q)$이면, $u$는 $U$ 위의 조화함수이다.
:::

:::english
Let $U \subseteq \mathbb{R}^3$ be open, $p \in U$, $R > 0$ and $C(p, R) \subseteq U$. Let $E = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 2\pi,\ -\pi/2 \le t_2 \le \pi/2\}$ and $y(t) = (\cos t_2\cos t_1, \cos t_2\sin t_1, \sin t_2)$. For a continuous $u : U \to \mathbb{R}$ and $0 \le \rho \le R$, the **spherical mean** of $u$ is $M_{u,p}(\rho) = \frac{1}{4\pi}\int_E u(p + \rho\,y(t))\cos t_2\,dt$.

1. (Means over spheres and balls) If $u$ is continuous, then $M_{u,p}$ is continuous on $[0, R]$ and $M_{u,p}(0) = u(p)$. For $0 < \rho \le R$ we have $M_{u,p}(\rho) = \frac{1}{4\pi\rho^2}\int_{s_{p,\rho}} u\,dA$ and $\int_{C(p,\rho)} u = 4\pi\int_0^\rho \sigma^2M_{u,p}(\sigma)\,d\sigma$.
2. (Derivative of the spherical mean) If $u$ is twice continuously differentiable, then $M_{u,p}$ is continuously differentiable on $[0, R]$, $M_{u,p}'(0) = 0$, and $M_{u,p}'(\rho) = \frac{1}{4\pi\rho^2}\int_{C(p,\rho)} \operatorname{lap} u$ for $0 < \rho \le R$.
3. (Mean value property) If $u$ is harmonic on $U$, then $u(p) = \frac{1}{4\pi\rho^2}\int_{s_{p,\rho}} u\,dA = \frac{3}{4\pi\rho^3}\int_{C(p,\rho)} u$ for every $\rho$ with $0 < \rho \le R$.
4. (Converse) Let $u : U \to \mathbb{R}$ be twice continuously differentiable. Suppose that for every $q \in U$ there is a positive $\delta$ with $C(q, \delta) \subseteq U$ and $M_{u,q}(\rho) = u(q)$ whenever $0 < \rho \le \delta$. Then $u$ is harmonic on $U$.
:::

## 직관

온도가 변하지 않는 방 안의 한 점을 생각합시다. 그 점의 온도는 둘레의 어느 쪽보다도 치우치지 않고, 그 점을 감싼 구면에서 잰 온도의 평균과 정확히 같습니다. 구면이 작든 크든 방 안에 들어가기만 하면 그렇습니다.

까닭은 구면을 조금씩 키워 볼 때 드러납니다. 반지름이 커지면서 평균이 변하는 빠르기는 바깥쪽으로 잰 그래디언트의 평균이고, 이것은 구면을 지나는 그래디언트의 유량을 넓이로 나눈 것입니다. 발산 정리에 의해 유량은 공 안의 라플라시안을 모두 모은 것입니다. 조화함수이면 모은 값이 $0$이므로 평균은 변하지 않습니다. 반지름이 $0$일 때의 평균은 그 점의 값이므로, 평균은 끝까지 그 값에 머무릅니다.

공 위의 평균은 구면 평균을 반지름마다 모은 것입니다. 평면의 조화함수에서 원 위의 평균에 대해 성립하던 사실([[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]])과 같은 모양이고, 달라지는 것은 원의 길이 자리에 구면의 넓이가 온다는 점입니다.

## 증명

:::idea
$u(p + \rho y) - u(p)$를 선분 위의 적분으로 적고, 방향 $y$에 대하여 적분한 뒤 순서를 바꾼다. 그러면 $M_{u,p}$는 연속함수의 적분이 되어 도함수를 읽을 수 있고, 그 도함수가 유량이다.
:::

:::hint
- (2): $\rho$에 대하여 적분 기호 안에서 미분하지 않아도 된다. $M_{u,p}(\rho) - M_{u,p}(0) = \int_0^\rho m(\sigma)\,d\sigma$인 연속함수 $m$을 찾는다.
- (2): $m(0) = 0$은 작은 $\sigma$에서 $m(\sigma)$를 어림해 얻는다.
- (4): (2)를 거꾸로 읽으면 작은 구면마다 무엇이 $0$인가?
:::

:::proof
**1의 증명.** [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (1)을 $r_1 = 0$, $r_2 = R$, $f = u$로 쓰면 그 항목의 $h$는 $4\pi M_{u,p}$이다. 따라서 $M_{u,p}$는 연속이고, $r_2$를 $\rho$로 하여 다시 쓰면 공 위의 적분의 식이 나온다. 그 항목의 (2)에 의해 $\int_E \cos t_2\,dt = 4\pi$이므로 $M_{u,p}(0) = u(p)$이다. 면적분의 식은 [[areas-of-closed-surfaces|구면과 원환면의 넓이]]의 (3)의 (i)이다.

**2의 증명.** $0 \le \sigma \le R$에서
$$
\begin{aligned}
&m(\sigma) = \frac{1}{4\pi}\int_E \langle \operatorname{grad} u(p + \sigma\,y(t)), \\
&\qquad\qquad\qquad y(t) \rangle\cos t_2\,dt
\end{aligned}
$$
로 두자. 피적분함수는 상자 $\{\sigma e_1 : 0 \le \sigma \le R\} \frown E$의 점 $\sigma e_1 \frown t$의 함수로 연속이므로 [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (1)에 의해 $m$은 연속이다.

$0 < \rho \le R$이고 $t \in E$라 하자. $\sigma \in [0, \rho]$에서의 값이 $p + \sigma\,y(t)$인 곡선은 $C(p, R) \subseteq U$ 안에 있고 그 미분계수는 $y(t)$이며, $u$는 $\operatorname{grad} u$의 [[potential-of-a-vector-field|퍼텐셜]]이다(벡터장과 형식: 그래디언트, 컬, 발산의 (2)). [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (1)에 의해
$$
\begin{aligned}
&u(p + \rho\,y(t)) - u(p) \\
&= \int_0^\rho \langle \operatorname{grad} u(p + \sigma\,y(t)), \\
&\qquad\qquad y(t) \rangle\,d\sigma
\end{aligned}
$$
이다. 양변에 $\frac{1}{4\pi}\cos t_2$를 곱해 $E$에서 적분하면 왼쪽은 $M_{u,p}(\rho) - u(p)$이다. 오른쪽은 상자 $\{\sigma e_1 : 0 \le \sigma \le \rho\} \frown E$ 위의 반복 적분이므로, 상자 위의 반복 적분의 (2)로 순서를 바꾸고 [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (1)의 (iv)로 구간 위의 적분으로 옮기면 $\int_0^\rho m(\sigma)\,d\sigma$이다. 따라서 $[0, R]$의 모든 $\rho$에서
$$
M_{u,p}(\rho) = u(p) + \int_0^\rho m(\sigma)\,d\sigma
$$
이다($\rho = 0$이면 양변이 $u(p)$이다). [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $M_{u,p}$는 연속미분가능하고 $M_{u,p}' = m$이다.

$0 < \sigma \le R$이면 [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (3)의 (i), (ii)를 $F = \operatorname{grad} u$에 써서
$$
\begin{aligned}
4\pi\sigma^2m(\sigma) &= \int_{s_{p,\sigma}} {\operatorname{fl}_{\operatorname{grad} u}} \\
&= \int_{C(p,\sigma)} \operatorname{lap} u
\end{aligned}
$$
를 얻고, 이것이 둘째 식이다. $\operatorname{lap} u$는 콤팩트 집합 $C(p, R)$에서 연속이므로 그 위에서 $|\operatorname{lap} u| \le \beta$인 실수 $\beta$가 있고([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3), (4)), 공의 부피는 $\frac{4}{3}\pi\sigma^3$이므로 $|m(\sigma)| \le \frac{1}{3}\beta\sigma$이다. $m$이 $0$에서 연속이므로 $m(0) = 0$이다.

**3의 증명.** (2)에 의해 $[0, R]$에서 $M_{u,p}' = 0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 $M_{u,p}$는 상수이고 그 값은 $M_{u,p}(0) = u(p)$이다. 첫 등호는 (1)의 첫째 식이다. (1)의 둘째 식에 넣으면 $\int_{C(p,\rho)} u = 4\pi u(p)\int_0^\rho \sigma^2\,d\sigma = \frac{4}{3}\pi\rho^3u(p)$이다.

**4의 증명.** $q \in U$이고 $\delta$를 가정의 것이라 하자. $M_{u,q}$는 $[0, \delta]$에서 상수이므로 $0 < \rho \le \delta$에서 $M_{u,q}'(\rho) = 0$이다. (2)의 식과 상자, 공, 원기둥, 원환면의 발산 정리의 (3)의 (ii)에 의해
$$
\begin{aligned}
\int_{s_{q,\rho}} {\operatorname{fl}_{\operatorname{grad} u}} &= \int_{C(q,\rho)} \operatorname{lap} u \\
&= 4\pi\rho^2M_{u,q}'(\rho) = 0
\end{aligned}
$$
이다. [[divergence-as-flux-density|발산은 단위 부피당 유량]]의 (5)에서 (다)이면 (가)이므로 $U$의 모든 점에서 $\operatorname{lap} u = \operatorname{div}(\operatorname{grad} u) = 0$이다.
:::

## 예시와 반례

:::example[조화함수가 아닌 함수의 구면 평균]
$u(x) = \lVert x \rVert^2$이면 $\lVert p + \rho y \rVert^2 = \lVert p \rVert^2 + 2\rho\langle p, y \rangle + \rho^2$입니다. 일차식 $\langle p, y \rangle$의 구면 평균은 (3)을 조화함수 $\langle p, x \rangle$에 원점에서 써서 $0$이므로 $M_{u,p}(\rho) = \lVert p \rVert^2 + \rho^2$입니다. 평균이 중심의 값보다 $\rho^2$만큼 큽니다. 도함수 $2\rho$는 (2)의 식 $\frac{1}{4\pi\rho^2} \cdot 6 \cdot \frac{4}{3}\pi\rho^3 = 2\rho$와 같습니다.
:::

:::counterexample[원점을 감싼 구면에서의 역수 거리]
$u(x) = \lVert x \rVert^{-1}$은 $\mathbb{R}^3 - \{0\}$ 위의 조화함수입니다. $p = (0, 0, 1)$, $\rho = 2$로 두면 $\lVert p + 2y(t) \rVert^2 = 5 + 4\sin t_2$이고, $\frac{1}{2}\sqrt{5 + 4\sin t_2}$의 도함수가 $\cos t_2\,(5 + 4\sin t_2)^{-1/2}$이므로 평균은
$$
\begin{aligned}
&\frac{2\pi}{4\pi}\int_{-\pi/2}^{\pi/2} \frac{\cos t_2}{\sqrt{5 + 4\sin t_2}}\,dt_2 \\
&\quad = \frac{1}{2} \cdot \frac{3 - 1}{2} = \frac{1}{2}
\end{aligned}
$$
입니다. 그러나 $u(p) = 1$입니다. 구면은 $\mathbb{R}^3 - \{0\}$에 포함되지만 공 $C(p, 2)$는 원점을 원소로 가지므로 (3)의 가정 $C(p, R) \subseteq U$가 깨집니다.
:::

## 확인 질문

:::check[라플라시안이 0 이상이면 중심의 값과 구면 평균 가운데 어느 쪽이 큰가?]
$C(p, R)$에서 $\operatorname{lap} u \ge 0$이면 (2)에 의해 $M_{u,p}' \ge 0$이므로 $M_{u,p}$는 단조증가이고 $u(p) = M_{u,p}(0) \le M_{u,p}(\rho)$입니다. 구면 평균이 중심의 값 이상입니다. $\lVert x \rVert^2$이 그 예이고, $C(p, R)$에서 라플라시안이 $0$이면 등호가 성립합니다.
:::

:::check[직선에서 평균값 성질은 무슨 말인가?]
직선의 조화함수는 일차식 $f(x) = \alpha + \beta x$이고, "구면"은 중심에서 같은 거리에 있는 두 점입니다. 평균값 성질은 $f(p) = \frac{1}{2}\bigl(f(p - \rho) + f(p + \rho)\bigr)$, 곧 중점의 값이 두 끝값의 평균이라는 말입니다. 그래프가 직선이라는 것과 어울립니다.
:::
