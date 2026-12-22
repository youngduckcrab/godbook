---
title: 입방체 위의 적분
title_en: Integral of a Differential Form over a Cube
aliases: [형식의 적분, 미분형식의 적분, 입방체 위의 형식의 적분, 퇴화한 입방체, integral of a differential form, integral over a singular cube]
kind: definition
field: real-analysis
msc: ["58A10", "26B20"]
level: undergrad
summary: "연속인 k-형식을 k-입방체 위에서 적분하는 방법을 정한다. 입방체의 편도함수 k개를 형식에 넣어 얻는 연속함수를 정의역인 상자 위에서 적분한다. 확장을 고르는 방법에 따르지 않는다는 것, 선형성, 당김과의 관계, 편도함수가 일차종속이면 0 이라는 것, 어림, 상자 나누기, 좌표로 쓴 식을 증명한다."
requires: [set, subset, function, function-composition, image-and-preimage, real-number-arithmetic, absolute-value, standard-basis, linear-independence, dimension, independent-and-spanning-bounds, matrix, matrix-of-a-linear-map, determinant, sum-over-a-finite-set, metric-space-examples, open-set-in-metric-space, interior-and-closure, closure-in-a-metric-space, subspace-topology, continuous-map, continuity-in-metric-spaces, euclidean-metric-on-rn, continuity-of-maps-into-rn, total-derivative, partial-derivative, continuously-differentiable-map, closed-box-in-rn, riemann-integral-on-a-box, continuous-functions-on-a-box-are-integrable, linearity-and-monotonicity-on-a-box, set-of-content-zero, jordan-measurable-set, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, iterated-integrals-on-a-box, riemann-integral-on-a-box-in-low-dimensions, rn-identifications-and-concatenation, riemann-integral, fundamental-theorem-of-calculus-first-form, alternating-form, basis-of-alternating-forms, wedge-of-linear-forms, differential-form, pullback-of-a-form, change-of-variables-with-degenerate-boundary, cube-in-rn]
proof: full
sources:
  - ref: hulak-stokes-singular-cubes
    loc: "2.2절 True Pullback via Fréchet Derivative, Definition 2.5, 2.6 (p.6)"
    checked: original
    note: "Definition 2.6 은 d-형식 ω 의 특이 d-입방체 σ 위의 적분을 (σ^*ω)(x)(e₀, …, e_{d−1}) 의 [0, 1]^d 위의 적분으로 정한다. Definition 2.5 를 넣으면 이 항목의 정의에서 T = [0, 1]^d 인 경우의 식이다. 이 항목은 정의역을 비퇴화 닫힌 상자로 하고 k = 0 인 경우를 따로 정한다."
  - ref: chen-napkin
    loc: "Integrating differential forms 장, Cells 절, tex/diffgeo/stokes.tex:221–266"
    checked: original
    note: "221–226행이 [0, 1]^k 위의 k-cell 에 대한 정의이고 227–230행이 그것을 f dx₁∧…∧dx_k 의 반복 적분으로 읽는 법이다. 232–251행은 원판의 넓이를 이 정의로 구하는 예이다. 253–257행은 적분을 'signed hypervolume' 을 더하는 것으로 설명하며, 직관의 설명과 같은 생각이다."
  - ref: sadun-differential-forms
    loc: "1. Forms on Rn, 4절 Integration, 식 (7) 과 그 뒤 문단 (p.8); 6절 Integration on oriented manifolds, Exercise 10 의 앞 문단 (p.11)"
    checked: original
    note: "콤팩트 받침을 갖는 n-형식의 ℝⁿ 위의 적분을 계수함수의 적분으로 정하고, 변수의 순서가 ℝⁿ 의 표준 방향을 쓰는 것이라고 적는다. n = 0 이면 형식은 수이고 적분은 그 수라고 따로 정한다. 이 항목의 (7)의 (iii)과 k = 0 인 경우에 해당한다. p.11 은 0차원 다양체 위의 적분을 점마다 방향의 부호를 붙인 값의 합으로 정하며, 점 하나에 + 부호를 준 것이 이 항목의 k = 0 인 적분이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이고 $k$는 $0$ 이상인 정수이다. $\mathbb{R}^n$, $\mathbb{R}^k$과 그 부분집합에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]와 그 부분공간 거리를 준다. $k$-입방체 $c$, 그 정의역 $T$, 상 $c(T)$, 확장, 편도함수 $\partial_j c(t)$와 $0$-입방체는 [[cube-in-rn|k-입방체]]의 것이고, $k$-형식 $\omega$와 그 연속, 계수함수 $\omega_I$, 제한은 [[differential-form|미분형식]]의 것이다. 비퇴화 닫힌 상자와 부피 $\operatorname{vol}$은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]], 상자 위의 적분 $\int_T$는 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 것이다.

**입방체 위의 적분.** $c$가 $\mathbb{R}^n$의 $k$-입방체이고, $\omega$가 $c$의 상을 포함하는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]] $U$ 위의 연속인 $k$-형식이라 하자. $k \ge 1$이고 $c$의 정의역이 $T \subseteq \mathbb{R}^k$이면
$$
\begin{aligned}
&\int_c \omega = \int_T \omega(c(t))\bigl(\partial_1 c(t), \\
&\qquad\qquad \dots, \partial_k c(t)\bigr)\,dt
\end{aligned}
$$
로 정하고, 이것을 $\omega$의 $c$ **위의 적분**(integral of $\omega$ over $c$)이라 한다. 오른쪽의 적분이 있다는 것은 아래 (1)이다. $k = 0$이고 $c$가 점 $p$이면 $\int_c \omega = \omega(p)$로 정한다.

형식의 차수와 입방체의 차원은 늘 같은 $k$이다. 이 기호의 $\omega$ 자리에는 $k$-형식만 오고, $k \ge 1$일 때 실숫값 함수를 혼자 쓰지 않는다.

다음이 성립한다. $c$, $\omega$, $U$는 위와 같고, (4)–(7)에서는 $k \ge 1$이며 $T$가 $c$의 정의역이다.

1. (잘 정해진다)
   - (i) $k \ge 1$이면 $t$에서의 값이 $\omega(c(t))(\partial_1 c(t), \dots, \partial_k c(t))$인 함수 $T \to \mathbb{R}$는 연속이고 리만 적분가능하다. 이 함수를 정하는 데 $c$의 확장을 고르지 않는다.
   - (ii) $\omega'$이 $c$의 상을 포함하는 열린집합 $U'$ 위의 연속인 $k$-형식이고 $c$의 상의 모든 점 $x$에서 $\omega'(x) = \omega(x)$이면 $\int_c \omega' = \int_c \omega$이다. 특히 $W$가 $c$의 상을 포함하고 $U$에 포함되는 열린집합이면 $\int_c \omega|_W = \int_c \omega$이다.
2. (선형성) $\omega'$도 $U$ 위의 연속인 $k$-형식이고 $a$, $a'$이 실수이면
   $$
   \begin{aligned}
   &\int_c (a\,\omega + a'\omega') \\
   &\quad = a\int_c \omega + a'\int_c \omega'
   \end{aligned}
   $$
   이다.
3. (당김과의 관계)
   - (i) $m$이 자연수, $W$가 $c$의 상을 포함하는 $\mathbb{R}^n$의 열린집합, $\psi : W \to \mathbb{R}^m$이 연속미분가능한 사상이고, $\eta$가 $\psi(W)$를 포함하는 $\mathbb{R}^m$의 열린집합 위의 연속인 $k$-형식이면
     $$
     \int_{\psi \circ c} \eta = \int_c \psi^*\eta
     $$
     이다. $\psi^*\eta$는 [[pullback-of-a-form|형식의 당김]]의 것이고, $k = 0$이면 $\psi \circ c$는 점 $\psi(p)$이다.
   - (ii) $k \ge 1$이고 $\hat{c} : O \to \mathbb{R}^n$이 $\hat{c}(O) \subseteq U$인 $c$의 확장이면
     $$
     \int_c \omega = \int_{i_T} \hat{c}^*\omega
     $$
     이다. $i_T : T \to \mathbb{R}^k$은 [[cube-in-rn|k-입방체]]의 (5)의 포함 입방체이다. 이런 확장은 늘 있다: $\hat{c} : O \to \mathbb{R}^n$이 $c$의 아무 확장이면 $O' = \{t \in O : \hat{c}(t) \in U\}$는 $T$를 포함하는 열린집합이고 $\hat{c}|_{O'}$이 그런 확장이다.
4. ($0$이 되는 경우)
   - (i) $\operatorname{Int} T$의 모든 점 $t$에서 벡터의 열 $\partial_1 c(t), \dots, \partial_k c(t)$가 [[linear-independence|일차종속]]이면 $\int_c \omega = 0$이다. 이 조건을 만족하는 $k$-입방체를 **퇴화한 입방체**라 한다. 정의역 $T$는 여전히 비퇴화 닫힌 상자이다.
   - (ii) $k > n$이면 $\mathbb{R}^n$의 모든 $k$-입방체는 퇴화한 입방체이다.
   - (iii) $c$의 값이 어떤 한 좌표에 따라 바뀌지 않으면, 곧 어떤 $j$가 있어 $j$번째를 뺀 모든 좌표가 같은 $T$의 두 점에서 $c$의 값이 늘 같으면, $c$는 퇴화한 입방체이다. 특히 상수 입방체는 퇴화한 입방체이다.
5. (어림) 실수 $\beta$가 $T$의 모든 점 $t$에서 $|\omega(c(t))(\partial_1 c(t), \dots, \partial_k c(t))| \le \beta$를 만족하면 $\bigl|\int_c \omega\bigr| \le \beta\operatorname{vol}(T)$이다.
6. (상자 나누기) $T$를 정하는 두 점이 $a$, $b$이고 $j \in \{1, \dots, k\}$, $a_j < \sigma < b_j$이며 $T_1 = \{t \in T : t_j \le \sigma\}$, $T_2 = \{t \in T : \sigma \le t_j\}$이면, $T_1$, $T_2$는 비퇴화 닫힌 상자이고
   $$
   \int_c \omega = \int_{c|_{T_1}} \omega + \int_{c|_{T_2}} \omega
   $$
   이다.
7. (좌표로 쓴 식)
   - (i) $I \in \mathscr{P}_k(\{1, \dots, n\})$의 크기순 나열을 $i_1 < \cdots < i_k$라 하고, $(p, q)$ 성분이 $\partial_q c(t)$의 $i_p$번째 값인 $k \times k$ 행렬을 $[\partial c(t)]_I$로 쓰면
     $$
     \begin{aligned}
     &\int_c \omega = \int_T \sum_I \omega_I(c(t)) \\
     &\qquad\qquad \cdot \det\,[\partial c(t)]_I\,dt
     \end{aligned}
     $$
     이다. 합은 $\mathscr{P}_k(\{1, \dots, n\})$ 위의 [[sum-over-a-finite-set|유한집합 위의 합]]이다. 기호 $[\partial c(t)]_I$는 이 항목 안의 이름이다.
   - (ii) $k = n$이고 $f : U \to \mathbb{R}$가 연속이면
     $$
     \begin{aligned}
     &\int_c f\,dx_1 \wedge \cdots \wedge dx_n \\
     &\ \ = \int_T f(c(t)) \det\,[Dc(t)]\,dt
     \end{aligned}
     $$
     이다. 오른쪽에는 행렬식의 절댓값이 아니라 행렬식이 있다.
   - (iii) $k = n$이고 $c = i_T$이면 $\int_{i_T} f\,dx_1 \wedge \cdots \wedge dx_n = \int_T f$이다.
:::

:::english
$n$ is a natural number and $k$ a nonnegative integer; all notions are those of the corresponding entries. Let $c$ be a $k$-cube in $\mathbb{R}^n$ and $\omega$ a continuous $k$-form on an open set $U$ of $\mathbb{R}^n$ containing the image of $c$. If $k \ge 1$ and $c$ has domain $T \subseteq \mathbb{R}^k$, we define the **integral of $\omega$ over $c$** by
$$
\begin{aligned}
&\int_c \omega = \int_T \omega(c(t))\bigl(\partial_1 c(t), \\
&\qquad\qquad \dots, \partial_k c(t)\bigr)\,dt;
\end{aligned}
$$
it exists by (1). If $k = 0$ and $c$ is the point $p$, we set $\int_c \omega = \omega(p)$. The degree of the form always equals the dimension of the cube, and for $k \ge 1$ a real-valued function alone never takes the place of $\omega$. In (4)–(7) we assume $k \ge 1$ and $T$ is the domain of $c$.

1. (Well defined) (i) For $k \ge 1$ the function $T \to \mathbb{R}$ with value $\omega(c(t))(\partial_1 c(t), \dots, \partial_k c(t))$ at $t$ is continuous and Riemann integrable; no extension of $c$ is chosen. (ii) If $\omega'$ is a continuous $k$-form on an open set $U'$ containing the image of $c$ and $\omega'(x) = \omega(x)$ for all $x$ in the image, then $\int_c \omega' = \int_c \omega$. In particular $\int_c \omega|_W = \int_c \omega$ for every open $W \subseteq U$ containing the image.
2. (Linearity) If $\omega'$ is another continuous $k$-form on $U$ and $a$, $a'$ are real, then $\int_c (a\,\omega + a'\omega') = a\int_c \omega + a'\int_c \omega'$.
3. (Pullback) (i) If $W$ is an open set of $\mathbb{R}^n$ containing the image of $c$, $\psi : W \to \mathbb{R}^m$ is continuously differentiable and $\eta$ is a continuous $k$-form on an open set of $\mathbb{R}^m$ containing $\psi(W)$, then $\int_{\psi \circ c} \eta = \int_c \psi^*\eta$; for $k = 0$, $\psi \circ c$ is the point $\psi(p)$. (ii) If $k \ge 1$ and $\hat{c} : O \to \mathbb{R}^n$ is an extension of $c$ with $\hat{c}(O) \subseteq U$, then $\int_c \omega = \int_{i_T} \hat{c}^*\omega$, where $i_T$ is the inclusion cube. Such an extension always exists: for any extension $\hat{c} : O \to \mathbb{R}^n$, the set $O' = \{t \in O : \hat{c}(t) \in U\}$ is open and contains $T$, and $\hat{c}|_{O'}$ is one.
4. (Vanishing) (i) If $\partial_1 c(t), \dots, \partial_k c(t)$ are linearly dependent for every $t \in \operatorname{Int} T$, then $\int_c \omega = 0$. A $k$-cube satisfying this condition is called **degenerate**; its domain $T$ is still a nondegenerate closed box. (ii) If $k > n$, every $k$-cube in $\mathbb{R}^n$ is degenerate. (iii) If the value of $c$ does not depend on one of the coordinates, that is, if for some $j$ any two points of $T$ that agree in all coordinates except possibly the $j$-th have the same value under $c$, then $c$ is degenerate. In particular constant cubes are degenerate.
5. (Estimate) If $|\omega(c(t))(\partial_1 c(t), \dots, \partial_k c(t))| \le \beta$ for all $t \in T$, then $\bigl|\int_c \omega\bigr| \le \beta\operatorname{vol}(T)$.
6. (Cutting the box) If $a$, $b$ are the points determining $T$, $1 \le j \le k$, $a_j < \sigma < b_j$, $T_1 = \{t \in T : t_j \le \sigma\}$ and $T_2 = \{t \in T : \sigma \le t_j\}$, then $T_1$ and $T_2$ are nondegenerate closed boxes and $\int_c \omega = \int_{c|_{T_1}} \omega + \int_{c|_{T_2}} \omega$.
7. (Coordinates) (i) For $I \in \mathscr{P}_k(\{1, \dots, n\})$ listed as $i_1 < \cdots < i_k$ let $[\partial c(t)]_I$ be the $k \times k$ matrix whose $(p, q)$ entry is the $i_p$-th value of $\partial_q c(t)$. Then $\int_c \omega = \int_T \sum_I \omega_I(c(t)) \det\,[\partial c(t)]_I\,dt$, the sum being over $\mathscr{P}_k(\{1, \dots, n\})$. (ii) If $k = n$ and $f : U \to \mathbb{R}$ is continuous, then $\int_c f\,dx_1 \wedge \cdots \wedge dx_n = \int_T f(c(t)) \det\,[Dc(t)]\,dt$, with the determinant itself and not its absolute value. (iii) If $k = n$ and $c = i_T$, then $\int_{i_T} f\,dx_1 \wedge \cdots \wedge dx_n = \int_T f$.
:::

## 직관

상자 $T$를 아주 작은 상자들로 잘게 나누었다고 합시다. $t$에 놓인 작은 상자의 변은 $c$를 거치면 대략 $\partial_1 c(t), \dots, \partial_k c(t)$ 방향의 작은 벡터들이 되고, 작은 상자는 이 벡터들이 만드는 작은 평행육면체로 옮겨집니다. $k$-형식은 벡터 $k$개를 받아 수 하나를 내는 것이었습니다. 그래서 $\omega(c(t))$로 이 작은 평행육면체를 재고 모두 더하면 $c$ 위의 적분이 됩니다.

$k$-교대형식은 벡터 두 개를 맞바꾸면 부호가 바뀌므로, 이 적분은 넓이나 부피와 달리 음수일 수 있습니다. 상자의 한 부분에서 양수로 센 것을 다른 부분에서 음수로 세어 지워지기도 합니다. (7)의 (ii)에 행렬식의 절댓값이 아니라 행렬식이 있는 것이 이 부호입니다.

편도함수 $k$개가 일차종속이면 작은 평행육면체는 납작해서 $k$차원의 크기가 없습니다. 그런 곳은 적분에 보태는 것이 없고, 안쪽의 모든 점이 그러면 적분이 $0$입니다((4)). 2-입방체의 상이 통째로 점이나 곡선으로 오그라들었거나 3-입방체가 평면 위로 납작하게 눌렸으면 이런 입방체입니다. 원판처럼 변 하나만 점으로 오그라든 2-입방체는 안쪽에서 납작하지 않으므로 여기에 들지 않습니다.

## 증명

:::idea
피적분함수가 $T$ 위의 연속함수이므로 대부분의 성질은 상자 위의 적분의 성질을 그대로 옮긴 것입니다. (3)은 입방체의 합성의 미분이 $D\psi(c(t))\,\partial_j c(t)$라는 것과 당김의 정의를 나란히 놓으면 두 피적분함수가 점마다 같다는 것입니다. (4)에서는 피적분함수가 $\operatorname{Int} T$에서 $0$이면 연속이라 $T$ 전체에서 $0$이라는 것을 씁니다.
:::

:::hint
(3)의 (ii)는 (i)에서 $c$ 자리에 $i_T$를, $\psi$ 자리에 $\hat{c}$를 넣은 것입니다. $\hat{c} \circ i_T$가 무엇인지 보세요.
:::

:::proof
$k \ge 1$일 때 $t \in T$에서 $h(t) = \omega(c(t))(\partial_1 c(t), \dots, \partial_k c(t))$로 쓴다. "입방체 ($m$)"은 [[cube-in-rn|k-입방체]], "형식 ($m$)"은 [[differential-form|미분형식]], "당김 ($m$)"은 [[pullback-of-a-form|형식의 당김]], "상자 적분 ($m$)"은 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 번호이다.

**1의 증명.** (i) 입방체 (2)에 의해 $c : T \to \mathbb{R}^n$은 연속이고, 입방체 (1)에 의해 $\partial_j c(t)$는 확장에 따르지 않고 정해지며 $\partial_j c : T \to \mathbb{R}^n$은 연속이다. $c(T) \subseteq U$이므로 형식 (3)의 (ii)를 거리공간 $T$와 사상 $c$, $\partial_1 c, \dots, \partial_k c$에 쓰면 $h$는 연속이다. [[continuous-functions-on-a-box-are-integrable|상자 위의 연속함수의 적분가능성]]의 (1)에 의해 $h$는 리만 적분가능하다.

(ii) $k \ge 1$이면 $t \in T$에서 $c(t)$는 상의 점이므로 $\omega'$으로 만든 피적분함수와 $h$가 같다. $k = 0$이면 $\omega'(p) = \omega(p)$이다. $\omega|_W$는 형식 (4)에 의해 연속이고 $W$의 점에서 $\omega$와 값이 같다.

**2의 증명.** 형식 (2)의 (i)에 의해 $a\,\omega + a'\omega'$은 연속이고, 연산은 점마다 정한 것이므로 그 피적분함수는 $\omega$와 $\omega'$의 피적분함수를 $a$배, $a'$배 하여 더한 것이다. [[linearity-and-monotonicity-on-a-box|상자 위의 적분의 선형성과 단조성]]의 (3)에서 나온다. $k = 0$이면 $p$에서의 값의 등식이다.

**3의 증명.** (i) 당김 (1)에 의해 $\psi^*\eta$는 $W$ 위의 연속인 $k$-형식이다. $k = 0$이면 $c$가 점 $p$일 때 양변은 $\eta(\psi(p))$이다. $k \ge 1$이라 하자. 입방체 (4)의 (i)에 의해 $\psi \circ c$는 $k$-입방체이고 $\partial_j (\psi \circ c)(t) = D\psi(c(t))\,\partial_j c(t)$이다. 그 상은 $\psi(W)$에 포함된다. 당김의 정의에 의해 $T$의 모든 점 $t$에서
$$
\begin{aligned}
&\eta(\psi(c(t)))\bigl(\partial_1 (\psi \circ c)(t), \\
&\qquad\qquad \dots, \partial_k (\psi \circ c)(t)\bigr) \\
&= \eta(\psi(c(t)))\bigl(D\psi(c(t))\,\partial_1 c(t), \\
&\qquad\qquad \dots, D\psi(c(t))\,\partial_k c(t)\bigr) \\
&= (\psi^*\eta)(c(t))\bigl(\partial_1 c(t), \\
&\qquad\qquad \dots, \partial_k c(t)\bigr)
\end{aligned}
$$
이므로 두 적분의 피적분함수가 같다.

(ii) $\hat{c} : O \to \mathbb{R}^n$이 $\hat{c}(O) \subseteq U$인 확장이라 하자. $\hat{c}$는 연속미분가능하고 $T \subseteq O$이다. $i_T$의 상은 $T$이고 $T$의 모든 점 $t$에서 $(\hat{c} \circ i_T)(t) = \hat{c}(t) = c(t)$이므로 $\hat{c} \circ i_T = c$이다. (i)을 입방체 $i_T$, 열린집합 $O$, 사상 $\hat{c}$, 형식 $\omega$에 쓰면 된다.

$\hat{c} : O \to \mathbb{R}^n$이 아무 확장이라 하자. $\hat{c}$는 연속이고 $U$는 열린집합이므로 $O'$은 부분공간 $O$에서 열린집합이고, $O$가 $\mathbb{R}^k$의 열린집합이므로 [[subspace-topology|부분공간 위상]]의 (3)의 (ii)에 의해 $O'$은 $\mathbb{R}^k$의 열린집합이다. $t \in T$이면 $\hat{c}(t) = c(t) \in U$이므로 $T \subseteq O'$이다. $\hat{c}|_{O'}$은 [[continuously-differentiable-map|연속미분가능]]하고 $T$에서 $c$와 같으며 값이 모두 $U$에 든다.

**4의 증명.** (i) [[alternating-form|교대형식]]의 (5)의 (iii)에 의해 $\operatorname{Int} T$의 모든 점 $t$에서 $h(t) = 0$이다. $T$의 점 $t$와 양수 $\varepsilon$에 대하여, $h$가 연속이므로 [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (1)에 의해 $\lVert z - t \rVert < \delta$인 모든 $z \in T$에서 $|h(z) - h(t)| < \varepsilon$인 양수 $\delta$가 있다. [[change-of-variables-with-degenerate-boundary|안쪽에서만 단사인 변수 바꾸기]]의 (4)의 (i)에 의해 $T = \overline{\operatorname{Int} T}$이므로 [[closure-in-a-metric-space|거리공간의 폐포·내부·경계·집적점]]의 (1)에 의해 그런 $z$가 $\operatorname{Int} T$에 있고, $h(z) = 0$이므로 $|h(t)| < \varepsilon$이다. $\varepsilon$은 아무 양수이므로 $h(t) = 0$이다. 따라서 $h$는 값이 $0$인 상수함수이고 상자 적분 (6)에 의해 $\int_c \omega = 0$이다.

(ii) $k > n$이라 하자. $\dim \mathbb{R}^n = n$이므로([[dimension|유한차원과 차원]]의 (4)) [[independent-and-spanning-bounds|일차독립인 열과 생성하는 열의 길이]]의 (1)에 의해 $\mathbb{R}^n$의 길이 $k$인 열은 일차독립이 아니다. 그러므로 $\partial_1 c(t), \dots, \partial_k c(t)$는 모든 $t$에서 일차종속이다.

(iii) $t \in \operatorname{Int} T$이고 $\hat{c}$가 $c$의 확장이라 하자. 입방체 (1)의 (i)에 의해 $\partial_j c(t)$는 $\hat{c}$의 $t$에서의 $j$번째 [[partial-derivative|편도함수]]이다. $|s|$가 충분히 작으면 $t + se_j \in \operatorname{Int} T$이고, $t + se_j$와 $t$는 $j$번째를 뺀 모든 좌표가 같으므로 $\hat{c}(t + se_j) = c(t + se_j) = c(t) = \hat{c}(t)$이다. 따라서 $\partial_j c(t) = 0_{\mathbb{R}^n}$이고, 영벡터가 든 열은 일차종속이다. 상수 입방체는 $j = 1$로 가정을 만족한다.

**5의 증명.** 상자 적분 (3)을 $h$에 쓴 것이다.

**6의 증명.** $T_1$은 $a$와, $b$의 $j$번째 값을 $\sigma$로 바꾼 점이 정하는 닫힌 상자이고, $T_2$는 $a$의 $j$번째 값을 $\sigma$로 바꾼 점과 $b$가 정하는 닫힌 상자이다. $a_j < \sigma < b_j$이므로 둘은 비퇴화이고 $T_1 \cup T_2 = T$이다. $i \in \{1, 2\}$에서 입방체 (6)에 의해 $c|_{T_i}$는 $k$-입방체이고 $T_i$의 점에서 그 편도함수는 $c$의 것과 같다. 그래서 $\int_{c|_{T_i}} \omega = \int_{T_i} h$이다. $T_1 \cap T_2 = \{t \in T : t_j = \sigma\}$는 퇴화 닫힌 상자이므로 [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (iv)에 의해 부피가 $0$이다. 비퇴화 닫힌 상자는 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (4)에 의해 조르당 가측이고 그 위의 두 뜻의 적분은 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (2)에 의해 같으므로, [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (4)에 의해 $\int_T h = \int_{T_1} h + \int_{T_2} h$이다.

**7의 증명.** (i) 형식 (1)의 (i)에 의해 $\omega(c(t)) = \sum_I \omega_I(c(t))\,dx_I$이다. [[basis-of-alternating-forms|교대형식의 기저]]의 $dx_I$의 정의에 의해 $dx_I(\partial_1 c(t), \dots, \partial_k c(t)) = \det\,[\partial c(t)]_I$이므로 $h(t) = \sum_I \omega_I(c(t)) \det\,[\partial c(t)]_I$이다.

(ii) [[wedge-of-linear-forms|1-교대형식의 쐐기곱과 행렬식]]의 (2)에 의해 $dx_1 \wedge \cdots \wedge dx_n$의 $\partial_1 c(t), \dots, \partial_n c(t)$에서의 값은 $q$번째 열이 $\partial_q c(t) = Dc(t)e_q$인 행렬의 행렬식이고, 이 행렬은 [[matrix-of-a-linear-map|선형사상의 행렬]]의 정의에 의해 $[Dc(t)]$이다. $f\,dx_1 \wedge \cdots \wedge dx_n$은 형식 (2)에 의해 연속이다.

(iii) 입방체 (5)에 의해 $i_T$의 미분은 항등사상이므로 $[Di_T(t)]$는 단위행렬이고 [[determinant|행렬식]]의 (1)에 의해 그 행렬식은 $1$이다. $i_T(t) = t$이므로 (ii)에서 나온다.
:::

## 예시와 반례

:::example[안장 모양 면 위의 2-형식]
$T = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 1,\ 0 \le t_2 \le 1\}$이고 $c(t) = (t_1, t_2, t_1t_2)$이며 $\omega = x_3\,dx_1 \wedge dx_2 + 3x_2\,dx_2 \wedge dx_3$이라 합시다. $\partial_1 c(t) = (1, 0, t_2)$, $\partial_2 c(t) = (0, 1, t_1)$이므로 (7)의 (i)의 두 행렬식은
$$
\begin{gathered}
\det \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = 1, \\
\det \begin{bmatrix} 0 & 1 \\ t_2 & t_1 \end{bmatrix} = -t_2
\end{gathered}
$$
이고, 피적분함수는 $t_1t_2 - 3t_2^2$입니다. [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (4)로 적분하면
$$
\begin{aligned}
\int_c \omega &= \int_0^1 \Bigl( \int_0^1 (su - 3u^2)\,du \Bigr)\,ds \\
&= \int_0^1 \Bigl( \frac{s}{2} - 1 \Bigr)\,ds = -\frac{3}{4}
\end{aligned}
$$
입니다. 적분이 음수여도 이상한 일이 아닙니다.
:::

:::example[같은 두 점을 잇는 두 1-입방체]
$T = \{te_1 : 0 \le t \le 1\} \subseteq \mathbb{R}^1$이고 $c(te_1) = (t, t)$, $c'(te_1) = (t, t^3)$이라 합시다. 둘 다 $(0, 0)$에서 $(1, 1)$로 갑니다. $\omega = x_2\,dx_1$이면 $\partial_1 c(te_1) = (1, 1)$, $\partial_1 c'(te_1) = (1, 3t^2)$이므로
$$
\begin{gathered}
\int_c \omega = \int_0^1 t\,dt = \frac{1}{2}, \\
\int_{c'} \omega = \int_0^1 t^3\,dt = \frac{1}{4}
\end{gathered}
$$
입니다. 적분은 양 끝점만으로 정해지지 않습니다.
:::

:::counterexample[편도함수가 거의 모든 점에서 일차독립이어도 적분이 0 일 수 있다]
$T = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 2,\ 0 \le t_2 \le 1\}$이고 $c(t) = (t_1(2 - t_1), t_2)$라 합시다. $\det\,[Dc(t)] = 2 - 2t_1$이므로 두 편도함수는 $t_1 = 1$이 아닌 모든 점에서 일차독립입니다. 그래도 (7)의 (ii)에 의해
$$
\begin{aligned}
&\int_c dx_1 \wedge dx_2 \\
&\quad = \int_0^2 (2 - 2s)\,ds = 0
\end{aligned}
$$
입니다. $t_1$이 $0$에서 $1$까지 가는 동안 정사각형을 한 번 덮고, $1$에서 $2$까지 가는 동안 되돌아오며 반대 부호로 한 번 더 덮어 지워지기 때문입니다. (4)의 (i)의 역은 성립하지 않고, 상의 넓이가 $1$이어도 $dx_1 \wedge dx_2$의 적분은 $1$이 아닐 수 있습니다.
:::

## 확인 질문

:::check[ω 가 c 의 상 밖에서 바뀌면 적분도 바뀌는가?]
바뀌지 않습니다. 피적분함수에는 $c(t)$에서의 $\omega$의 값만 나오기 때문입니다((1)의 (ii)). 그래서 $\omega$의 정의역 $U$를 상을 포함하는 더 작은 열린집합으로 줄여도 됩니다.
:::

:::check[ω 의 값이 c 의 상의 모든 점에서 0 이 아니면 적분도 0 이 아닌가?]
그렇지 않습니다. $\mathbb{R}^3$에서 $\omega = dx_1 \wedge dx_2$는 모든 점에서 $0$이 아닌 교대형식이지만, 세워 놓은 판 $c(t) = (0, t_1, t_2)$에서는 두 편도함수가 $e_2$, $e_3$이고 $(dx_1 \wedge dx_2)(e_2, e_3) = 0$이므로 적분이 $0$입니다. $c$는 퇴화한 입방체가 아닙니다. 이 형식은 $x_1$, $x_2$ 방향의 크기만 재는데 판에는 $x_1$ 방향의 폭이 없습니다.
:::

:::check[입방체 하나의 편도함수가 한 점에서만 일차종속이면 퇴화한 입방체인가?]
아닙니다. (4)의 (i)은 $\operatorname{Int} T$의 모든 점에서 일차종속일 것을 요구합니다. 위 반례의 입방체는 $t_1 = 1$인 점에서만 일차종속이고 퇴화한 입방체가 아닙니다. 이 입방체를 $t_1 \le 1$인 반쪽으로 제한하면 $dx_1 \wedge dx_2$의 적분은 $\int_0^1 (2 - 2s)\,ds = 1$입니다.
:::
