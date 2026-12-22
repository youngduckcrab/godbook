---
title: 입방체 위의 적분의 예
title_en: Examples of Integrals over Cubes
aliases: [그래프 곡면 위의 2-형식, 원을 여러 번 도는 1-입방체, 접힌 입방체, ℝ⁴ 안의 원환면 모양 2-입방체, integral over a graph, folded cube]
kind: proposition
field: real-analysis
msc: ["58A10", "26B20"]
level: undergrad
summary: "그래프 곡면 위의 유량 형식의 적분을 두 변수 적분으로 적고, 원을 m 번 도는 1-입방체의 적분이 한 번 도는 것의 m 배임을 증명한다. 반으로 접은 입방체 위의 적분은 퇴화하지 않아도 0 이고, 곡선을 따라 눌린 입방체는 퇴화한다. ℝ⁴ 안의 두 원의 곱 모양 입방체에서는 상수 2-형식의 적분이 모두 0 이다."
requires: [set, subset, function, function-composition, image-and-preimage, real-number-arithmetic, order-properties-of-reals, mathematical-induction, continuous-function, continuous-map, derivative, riemann-integral, oriented-integral, change-of-variables, fundamental-theorem-of-calculus-first-form, standard-basis, linear-independence, determinant, standard-inner-product, cross-product, open-set-in-metric-space, euclidean-metric-on-rn, partial-derivative, continuously-differentiable-map, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, rn-identifications-and-concatenation, closed-box-in-rn, riemann-integral-on-a-box, linearity-and-monotonicity-on-a-box, riemann-integral-on-a-box-in-low-dimensions, iterated-integrals-on-a-box, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, basis-of-alternating-forms, forms-on-r3-and-cross-product, differential-form, vector-fields-and-forms, cube-in-rn, integral-of-a-form-over-a-cube, chain-of-cubes, reparametrization-of-a-cube]
proof: full
sources:
  - ref: guichard-calculus-online
    loc: "16.8 Stokes's Theorem, 정리의 증명 부분; 16.7 Surface Integrals, Exercises 16.7.5–16.7.10; 16.6 Vector Functions for Surfaces, Exercise 16.6.16"
    checked: original
    note: "16.8절은 곡면을 z = g(x, y) 로 두고 ⟨x, y, g(x, y)⟩ 의 외적 ⟨−g_x, −g_y, 1⟩ 과 벡터장의 내적을 적분한다. (1)의 식이 이 계산을 일반 벡터장에 쓴 것이다. Exercises 16.7.5–16.7.10 은 그래프 곡면의 유량을 구하게 한다. 16.7.9 의 곡면은 z = xy 로, 예시 '안장 모양의 그래프'와 곡면의 식이 같고 벡터장과 영역이 다르다. Exercise 16.6.16 은 그래프를 ⟨x, y, f(x, y)⟩ 로 매개해 넓이의 적분을 세우게 하며, (1)의 매개와 같다."
  - ref: chen-napkin
    loc: "Integrating differential forms 장, Cells 절, tex/diffgeo/stokes.tex:205–251"
    checked: original
    note: "입방체(출처의 cell)와 그 위의 적분의 정의, 원판을 매개해 넓이 형식을 적분하는 예가 있다. (2)–(5)의 정의의 근거이다."
  - ref: sadun-differential-forms
    loc: "1. Forms on Rn, 6절 Integration on oriented manifolds, Exercise 10 (p.11); 2. Stokes' Theorem, 2절 뒤의 Exercise 10 (p.16)"
    checked: original
    note: "단위원에서 x dy − y dx 의 적분을 원을 매개해 구하게 한다. (2)의 마지막 등식에서 m = 1 인 경우이다. 2장의 Exercise 10 은 원점을 뺀 평면으로 가는 원 위의 매끄러운 사상이 원점을 도는 횟수가 k 이면 (x dy − y dx)/(x² + y²) 을 당겨 적분한 값이 2πk 임을 보이게 한다. 상이 단위원인 c_m 에서는 (2)의 마지막 등식과 같은 값이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$k$-입방체와 그 상은 [[cube-in-rn|k-입방체]], 형식은 [[differential-form|미분형식]], $\int_c \omega$와 퇴화한 입방체는 [[integral-of-a-form-over-a-cube|입방체 위의 적분]], 사슬과 "적분이 같다"는 [[chain-of-cubes|입방체 사슬]]의 것이다. 유량 형식 ${\operatorname{fl}_F}$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이고, 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다.

1. (그래프 곡면) $T \subseteq \mathbb{R}^2$이 비퇴화 닫힌 상자, $O$가 $T$를 포함하는 열린집합, $g : O \to \mathbb{R}$가 연속미분가능하고 $t \in T$에서 $c(t) = (t_1, t_2, g(t))$라 하자. $c$는 $\mathbb{R}^3$의 $2$-입방체이고, $F$가 $c(T)$를 포함하는 열린집합 위의 벡터장이면
   $$
   \begin{aligned}
   &\int_c {\operatorname{fl}_F} \\
   &\ = \int_T \bigl(-F_1(c(t))\,\partial_1g(t) \\
   &\qquad\quad - F_2(c(t))\,\partial_2g(t) \\
   &\qquad\quad + F_3(c(t))\bigr)\,dt
   \end{aligned}
   $$
   이다.
2. (원을 $m$번 돌기) $m$이 정수이고 $0 \le t \le 2\pi$에서 $c_m(te_1) = (\cos mt, \sin mt)$라 하자. $\mathbb{R}^2$의 $1$-입방체 $c_m$과 사슬 $m\,c_1$의 적분이 같다. 특히
   $$
   \int_{c_m} x_1\,dx_2 - x_2\,dx_1 = 2\pi m
   $$
   이다.
3. (접힌 입방체) $T = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 1,\ -1 \le t_2 \le 1\}$에서 $c(t) = (t_1, t_2^2)$이라 하자. $c$는 퇴화한 입방체가 아니고 상은 $\{x \in \mathbb{R}^2 : 0 \le x_1 \le 1,\ 0 \le x_2 \le 1\}$이지만, 이 상을 포함하는 열린집합 위의 모든 연속인 $2$-형식 $\omega$에서 $\int_c \omega = 0$이다.
4. (곡선을 따라 눌린 입방체) $k \ge 2$이고 $T \subseteq \mathbb{R}^k$, $S \subseteq \mathbb{R}^1$이 비퇴화 닫힌 상자이며, $u : T \to \mathbb{R}^1$이 $u(T) \subseteq S$인 $k$-입방체, $e : S \to \mathbb{R}^n$이 $1$-입방체이면, $e \circ u : T \to \mathbb{R}^n$은 퇴화한 $k$-입방체이다. 따라서 그 위의 모든 연속인 $k$-형식의 적분은 $0$이다.
5. (두 원의 곱 모양) $T = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 2\pi,\ 0 \le t_2 \le 2\pi\}$에서
   $$
   \begin{aligned}
   c(t) = (&\cos t_1,\ \sin t_1, \\
   &\cos t_2,\ \sin t_2)
   \end{aligned}
   $$
   로 정한 $\mathbb{R}^4$의 $2$-입방체에 대하여 다음이 성립한다.
   - (i) 모든 상수 $2$-형식 $\alpha$에서 $\int_c \alpha = 0$이다.
   - (ii) $\int_c x_1x_3\,dx_2 \wedge dx_4 = \pi^2$이다. 따라서 $c$는 퇴화한 입방체가 아니다.
:::

:::english
Cubes, forms, chains, integrals and degenerate cubes are those of the corresponding entries, and ${\operatorname{fl}_F}$ is the flux form.

1. (Graph surfaces) Let $T \subseteq \mathbb{R}^2$ be a nondegenerate closed box, $g : O \to \mathbb{R}$ continuously differentiable on an open $O \supseteq T$ and $c(t) = (t_1, t_2, g(t))$ for $t \in T$. Then $c$ is a $2$-cube in $\mathbb{R}^3$, and for a vector field $F$ on an open set containing $c(T)$, $\int_c {\operatorname{fl}_F} = \int_T (-F_1(c(t))\,\partial_1g(t) - F_2(c(t))\,\partial_2g(t) + F_3(c(t)))\,dt$.
2. (Going round a circle $m$ times) Let $m$ be an integer and $c_m(te_1) = (\cos mt, \sin mt)$ for $0 \le t \le 2\pi$. The $1$-cube $c_m$ and the chain $m\,c_1$ have the same integrals. In particular $\int_{c_m} x_1\,dx_2 - x_2\,dx_1 = 2\pi m$.
3. (A folded cube) On $T = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 1,\ -1 \le t_2 \le 1\}$ let $c(t) = (t_1, t_2^2)$. This cube is not degenerate and its image is $\{x : 0 \le x_1 \le 1,\ 0 \le x_2 \le 1\}$, but $\int_c \omega = 0$ for every continuous $2$-form $\omega$ on an open set containing the image.
4. (Cubes squeezed along a curve) Let $k \ge 2$, let $T \subseteq \mathbb{R}^k$ and $S \subseteq \mathbb{R}^1$ be nondegenerate closed boxes, $u : T \to \mathbb{R}^1$ a $k$-cube with $u(T) \subseteq S$ and $e : S \to \mathbb{R}^n$ a $1$-cube. Then $e \circ u$ is a degenerate $k$-cube, so all integrals of continuous $k$-forms over it are $0$.
5. (Product of two circles) On $T = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 2\pi,\ 0 \le t_2 \le 2\pi\}$ let $c(t) = (\cos t_1, \sin t_1, \cos t_2, \sin t_2)$, a $2$-cube in $\mathbb{R}^4$. (i) $\int_c \alpha = 0$ for every constant $2$-form $\alpha$. (ii) $\int_c x_1x_3\,dx_2 \wedge dx_4 = \pi^2$; hence $c$ is not degenerate.
:::

## 직관

입방체 위의 적분은 상만 보고는 알 수 없습니다. 이 항목의 예들은 상이 놓치는 것을 하나씩 보여 줍니다.

(2)의 $c_m$은 $m \ne 0$이면 모두 상이 단위원이지만 $m$이 다르면 적분이 다릅니다. 몇 번, 어느 쪽으로 돌았는지가 적분에 남습니다. $m = 0$이면 상은 점 하나이고 적분은 $0$입니다.

(3)의 입방체는 종이를 가운데에서 접어 정사각형에 겹쳐 놓은 것과 같습니다. 한쪽 반은 앞면으로, 다른 반은 뒷면으로 정사각형을 덮으므로 두 몫이 지워집니다. 적분이 모두 $0$이라고 해서 입방체가 퇴화한 것은 아닙니다. (4)는 정말로 납작해진 경우이고, 이때는 점마다 피적분함수부터 $0$입니다.

(5)의 상은 $\mathbb{R}^4$에서 원 둘을 곱한 모양입니다. 좌표 둘을 골라 그 평면에 그림자를 드리우면 원 하나로 눌리거나 앞뒤가 지워져, 상수 형식의 적분은 $0$이 됩니다. 점마다 무게가 다른 형식을 쓰면 $0$이 아닌 값이 나옵니다.

## 증명

:::idea
편도함수를 형식에 넣어 피적분함수를 계산한다. (2)는 주기함수의 적분, (3)은 좌표 하나를 뒤집는 매개변수 바꾸기, (4)는 편도함수가 모두 한 벡터의 배수라는 것을 쓴다.
:::

:::hint
- (3)에서 $c(t_1, -t_2) = c(t_1, t_2)$이다. 입방체의 매개변수 바꾸기는 무엇을 말하는가?
- (4)에서 연쇄법칙으로 $\partial_j(e \circ u)(t)$를 적어 본다.
:::

:::proof
**1의 증명.** $O$에서 $\hat{c}(t) = (t_1, t_2, g(t))$는 성분이 연속미분가능하므로 $c$의 확장이고 $c$는 $2$-입방체이다. $\partial_1c = (1, 0, \partial_1g)$, $\partial_2c = (0, 1, \partial_2g)$이므로 [[cross-product|외적]]은 $\partial_1c \times \partial_2c = (-\partial_1g, -\partial_2g, 1)$이다. [[forms-on-r3-and-cross-product|벡터 끼워 넣기와 ℝ³ 의 교대형식]]의 (7)의 (ii)에 의해 피적분함수는 $\langle F(c(t)), \partial_1c(t) \times \partial_2c(t) \rangle$이고, 이것을 성분으로 적은 것이 오른쪽이다.

**2의 증명.** $t$에서의 값이 $(\cos t, \sin t)$인 곡선을 $\beta : \mathbb{R} \to \mathbb{R}^2$라 하고, $\omega$가 $\mathbb{R}^2$ 위의 연속인 $1$-형식일 때 $G(s) = \omega(\beta(s))(\beta'(s))$라 하자. [[differential-form|미분형식]]의 (3)의 (ii)에 의해 $G : \mathbb{R} \to \mathbb{R}$는 연속이고, $\beta$와 $\beta'$이 $2\pi$를 더해도 값이 같으므로 모든 실수 $s$에서 $G(s + 2\pi) = G(s)$이다. $\partial_1c_m(te_1) = m\beta'(mt)$이므로 [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (1)의 (iv)와 [[change-of-variables|치환적분]]의 (1)에 의해
$$
\begin{aligned}
\int_{c_m} \omega &= \int_0^{2\pi} G(mt)\,m\,dt \\
&= \int_0^{2\pi m} G
\end{aligned}
$$
이다. 오른쪽은 [[oriented-integral|방향 있는 적분]]이다. 정수 $j$에서 치환적분으로 $\int_{2\pi j}^{2\pi(j + 1)} G = \int_0^{2\pi} G(s + 2\pi j)\,ds = \int_0^{2\pi} G$이다. $m \ge 0$이면 $m$에 대한 귀납으로 $\int_0^{2\pi m} G = m\int_0^{2\pi} G$이고, $m < 0$이면 $\int_0^{2\pi m} G = -\int_{2\pi m}^0 G = -|m|\int_0^{2\pi} G$이다. 어느 경우에나 $\int_{c_m} \omega = m\int_{c_1} \omega$이다. $\omega = x_1\,dx_2 - x_2\,dx_1$이면 $G(s) = (\cos s)^2 + (\sin s)^2 = 1$이므로 $\int_{c_1} \omega = 2\pi$이다.

**3의 증명.** $\partial_1c(t) = (1, 0)$, $\partial_2c(t) = (0, 2t_2)$이므로 $t_2 \ne 0$인 안쪽 점에서 두 벡터는 일차독립이고 $c$는 퇴화하지 않는다. $0 \le x_2 \le 1$이면 $t_2 = \sqrt{x_2}$로 $x$가 상에 든다. $\varphi(t) = (t_1, -t_2)$는 $T$의 둘째 좌표를 뒤집는 것이므로([[reparametrization-of-a-cube|입방체의 매개변수 바꾸기]]의 (4)의 (iii)) 그 항목의 (2)에 의해 $\int_{c \circ \varphi} \omega = -\int_c \omega$이다. 그런데 $c \circ \varphi = c$이므로 $\int_c \omega = 0$이다.

**4의 증명.** [[cube-in-rn|k-입방체]]의 (4)의 (ii)에 의해 $e \circ u$는 $k$-입방체이고, $\partial_ju(t) = \lambda_je_1$이라 쓰면 $\partial_j(e \circ u)(t) = De(u(t))(\lambda_je_1) = \lambda_j\,\partial_1e(u(t))$이다. $k \ge 2$개의 벡터가 모두 한 벡터 $w$의 배수 $\lambda_1w, \dots, \lambda_kw$이면 일차종속이다. $\lambda_1 = 0$이면 첫째 벡터가 영벡터이고, $\lambda_1 \ne 0$이면 $\lambda_2(\lambda_1w) - \lambda_1(\lambda_2w)$가 계수가 모두 $0$은 아닌 관계식이다. 마지막 문장은 [[integral-of-a-form-over-a-cube|입방체 위의 적분]]의 (4)의 (i)이다.

**5의 증명.** 편도함수는
$$
\begin{aligned}
\partial_1c(t) &= (-\sin t_1,\ \cos t_1,\ 0,\ 0), \\
\partial_2c(t) &= (0,\ 0,\ -\sin t_2,\ \cos t_2)
\end{aligned}
$$
이다. $i < j$이면 $dx_{\{i, j\}}(\partial_1c, \partial_2c)$는 두 벡터의 $i$번째와 $j$번째 값으로 만든 $2 \times 2$ 행렬식이므로 $\{1, 2\}$와 $\{3, 4\}$에서는 $0$이고, 나머지는
$$
\begin{aligned}
\{1, 3\} &:\ \sin t_1\sin t_2, \\
\{1, 4\} &:\ -\sin t_1\cos t_2, \\
\{2, 3\} &:\ -\cos t_1\sin t_2, \\
\{2, 4\} &:\ \cos t_1\cos t_2
\end{aligned}
$$
이다. [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (4)로 적분하면 $\int_0^{2\pi} \sin = \int_0^{2\pi} \cos = 0$이므로 네 적분은 $0$이다. 상수 $2$-형식은 $dx_{\{i, j\}}$들의 일차결합이므로 (i)이 나온다. (ii)의 피적분함수는 $(\cos t_1)^2(\cos t_2)^2$이고, $\int_0^{2\pi} (\cos s)^2\,ds = \int_0^{2\pi} (\sin s)^2\,ds$를 보이면 둘의 합이 $2\pi$이므로 각각 $\pi$이다. $s$에서의 값이 $\sin s\cos s$인 함수의 도함수가 $(\cos s)^2 - (\sin s)^2$이고 이 함수는 $0$과 $2\pi$에서 $0$이므로 두 적분은 같다([[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)). 따라서 적분은 $\pi \cdot \pi = \pi^2$이다. 퇴화한 입방체이면 적분이 $0$이므로 $c$는 퇴화하지 않는다.
:::

## 예시와 반례

:::example[안장 모양의 그래프]
$T = \{t : 0 \le t_1 \le 1,\ 0 \le t_2 \le 2\}$, $g(t) = t_1t_2$, $F(x) = (x_2, 1, x_3)$이라 합시다. $\partial_1g = t_2$, $\partial_2g = t_1$이므로 (1)에 의해
$$
\begin{aligned}
\int_c {\operatorname{fl}_F} &= \int_T \bigl(-t_2^2 - t_1 + t_1t_2\bigr)\,dt \\
&= -\frac{8}{3} - 1 + 1 = -\frac{8}{3}
\end{aligned}
$$
입니다.
:::

:::example[거꾸로 세 번]
$c_{-3}$은 단위원을 시계 방향으로 세 번 도는 $1$-입방체이고 $\int_{c_{-3}} x_1\,dx_2 - x_2\,dx_1 = -6\pi$입니다. $c_{-3}$, $-3c_1$, $3c_{-1}$은 서로 적분이 같습니다.
:::

:::counterexample[접힌 입방체에서 상의 넓이를 읽으려 하면]
(3)의 $c$에서 $\int_c dx_1 \wedge dx_2 = \int_T 2t_2\,dt = 0$이지만 상의 넓이는 $1$입니다. [[integral-of-a-form-over-a-cube|입방체 위의 적분]]의 (7)의 (ii)에는 행렬식의 절댓값이 없으므로, 양수인 반과 음수인 반이 지워집니다. $T$를 $t_2 \ge 0$인 반으로 줄이면 적분은 $1$이 됩니다.
:::

## 확인 질문

:::check[(4)에서 k = 1 이면 왜 결론이 달라지는가?]
벡터 하나는 영벡터일 때만 일차종속입니다. $k = 1$이면 $\partial_1(e \circ u)(t) = \lambda_1\,\partial_1e(u(t))$가 $0$이 아닐 수 있고, $u$가 항등함수이면 $e \circ u = e$입니다. 벡터가 둘 이상일 때만 모두 한 벡터의 배수라는 것이 일차종속을 뜻합니다.
:::

:::check[(5)의 c 에서 dx₁ ∧ dx₂ 의 적분이 0 인 까닭을 피적분함수로 설명할 수 있는가?]
$\partial_2c(t)$의 첫째와 둘째 값이 모두 $0$이므로 행렬식의 한 열이 $0$이고, 피적분함수가 모든 점에서 $0$입니다. 첫째와 둘째 좌표만 보면 $c$는 $t_2$에 따라 움직이지 않습니다. $dx_1 \wedge dx_3$에서는 피적분함수가 $\sin t_1\sin t_2$로 $0$이 아니지만 적분하면 지워집니다.
:::
