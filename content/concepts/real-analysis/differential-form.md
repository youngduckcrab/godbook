---
title: 미분형식
title_en: Differential Form
aliases: [k-형식, 미분 형식, 외미분형식, 1-형식, 2-형식, differential form, k-form, differential k-form]
kind: definition
field: real-analysis
msc: ["58A10"]
level: undergrad
summary: ℝⁿ 의 열린집합의 점마다 k-교대형식을 하나씩 정해 둔 것이 k-형식이다. k-형식은 계수함수들로 꼭 한 가지로 적히고, 매끄러움은 계수함수의 매끄러움으로 정한다. 연속으로 움직이는 벡터를 넣은 값이 연속이라는 것도 함께 보인다.
requires: [set-operations, real-function-space, function-composition, standard-basis, matrix, minor-matrix, determinant, mathematical-induction, number-of-subsets-of-given-size, increasing-listing-of-finite-set, sum-over-a-finite-set, power-of-a-real-number, metric-space-examples, open-set-in-metric-space, continuous-map, composition-of-continuous-maps, euclidean-metric-on-rn, continuity-of-maps-into-rn, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, alternating-form, basis-of-alternating-forms, wedge-product, wedge-product-properties, wedge-of-linear-forms]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "1. Forms on Rn, 1절 What is a form?, pp.3–5; 3. Tensors, 4절 Cotangent bundles and forms, p.23, 5절 Reconciliation, p.24"
    checked: original
    note: "1장은 dx_1, …, dx_n 을 뜻 없는 기호로 두고 Σ_I f_I(x) dx_I 꼴의 식을 k-형식이라 하며, 크기순 번호만 쓰는 것이 보통이라고 적는다(p.4). 3장 5절은 k-형식을 점 x 에서의 값이 접벡터 k 개를 받는 교대텐서인 것으로 다시 정하고, 두 정의가 ℝⁿ 에서 같다고 설명한다. 이 항목은 뒤의 정의를 쓰고 앞의 식을 (1)에서 얻는다. 출처의 dx_i 는 그 식의 기호와 쌍대기저를 함께 뜻한다. 1장 1절의 곱의 규칙은 (2)의 (iii)과 같은 내용이다."
  - ref: chen-napkin
    loc: "Differential forms 장, Pictures of differential forms 절, tex/diffgeo/forms.tex:80–93; Differential forms 절, tex/diffgeo/forms.tex:244–327"
    checked: original
    note: "출처는 k-형식을 U 에서 ⋀^k(V^∨) 로 가는 무한 번 미분가능한 사상으로 정의하고, 기저를 잡아 α = Σ_I f_I de_I 로 줄여 쓴다. 이 항목은 연속도 요구하지 않고 매끄러움을 따로 말한다. 출처의 ⋀^k(V^∨) 자리에는 교대형식의 공간을 둔다. 291–308행은 1-형식의 곱의 값을 행렬식으로 정하며, (3)의 증명이 쓰는 dx_I 의 정의와 같은 식이다. 310–327행은 ℝ³ 의 2-형식을 한 점에서 두 벡터에 쓰는 계산이고, 예시 '한 점에서 두 벡터를 넣은 값'과 같은 종류의 계산이다."
  - ref: lebl-basic-analysis-2
    loc: "9.2.2소절 Path integral of a one-form, Definition 9.2.7, p.74"
    checked: original
    note: "출처는 연속함수 ω_1, …, ω_n 으로 만든 ω = ω_1 dx_1 + ω_2 dx_2 + ⋯ + ω_n dx_n 꼴의 대상을 one-form 이라 한다. 이 항목의 연속인 1-형식에 해당한다. 출처의 정의역은 ℝⁿ 의 아무 부분집합이고, 정의는 ω 를 그런 꼴의 대상이라고만 하며, dx_j 는 경로를 따라 적분할 때 γ_j′(t) dt 가 된다고 설명한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이고 $k$, $l$, $r$은 $0$ 이상인 정수이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고 $U$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이다($U = \emptyset$이어도 된다). $e_1, \dots, e_n$은 [[standard-basis|표준기저]]이다. $\operatorname{Alt}^k(\mathbb{R}^n)$은 [[alternating-form|교대형식]]의 것이고, 부분집합의 집합 $\mathscr{P}_k(\{1, \dots, n\})$, 고른 열 $e_I$, 형식 $dx_I$, $dx_i$는 [[basis-of-alternating-forms|교대형식의 기저]]의 것이다. 쐐기곱은 [[wedge-product|쐐기곱]]과 [[wedge-product-properties|쐐기곱의 성질]]의 것이다. $r$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 것이고, 그 항목의 (1)에 의해 $0$번은 연속, $1$번은 연속미분가능과 같은 말이다.

**$k$-형식.** 함수 $\omega : U \to \operatorname{Alt}^k(\mathbb{R}^n)$을 $U$ 위의 **$k$-형식**(differential $k$-form)이라 한다. $k$를 밝히지 않을 때는 **미분형식**이라 한다. $x \in U$에서의 값 $\omega(x)$는 벡터 $k$개를 받아 실수를 내는 $k$-교대형식이다. $\operatorname{Alt}^0(\mathbb{R}^n) = \mathbb{R}$이므로 $U$ 위의 $0$-형식은 실숫값 함수 $U \to \mathbb{R}$이다.

**계수함수.** $I \in \mathscr{P}_k(\{1, \dots, n\})$에 대하여 $x$에서의 값이
$$
\omega_I(x) = \omega(x)(e_I)
$$
인 함수 $\omega_I : U \to \mathbb{R}$를 $\omega$의 **계수함수**라 한다. $k = 0$이면 계수함수는 $\omega_\emptyset = \omega$ 하나이다. $k = 1$이면 $\omega_{\{i\}}$를 $\omega_i$로 쓴다.

**매끄러움.** $\omega$가 **$r$번 연속미분가능하다**는 것은 정확히 모든 $I \in \mathscr{P}_k(\{1, \dots, n\})$에서 $\omega_I$가 $r$번 연속미분가능할 때이다. $r = 0$이면 $\omega$가 **연속**이라 하고, $r = 1$이면 **연속미분가능하다**, $r = 2$이면 **두 번 연속미분가능하다**고 한다.

**상수 형식과 연산.** $\alpha \in \operatorname{Alt}^k(\mathbb{R}^n)$이면 모든 점에서 값이 $\alpha$인 $k$-형식을 **상수 형식** $\alpha$라 하고 같은 글자로 쓴다. 그래서 $dx_I$와 $dx_i$는 $U$ 위의 형식도 나타낸다. $\omega$, $\omega'$이 $k$-형식, $\eta$가 $l$-형식, $f : U \to \mathbb{R}$가 함수이면 $\omega + \omega'$, $f\omega$, $\omega \wedge \eta$를 $x$에서의 값이 차례로
$$
\begin{gathered}
\omega(x) + \omega'(x), \qquad f(x)\,\omega(x), \\
\omega(x) \wedge \eta(x)
\end{gathered}
$$
인 형식으로 정한다. 앞의 둘은 $k$-형식, 마지막은 $(k + l)$-형식이다. 형식의 유한 합, 실수배 $c\,\omega$, 여러 형식의 쐐기곱도 점마다 정한다. 값이 모두 $0$인 $k$-형식을 $0$으로 쓴다. $W \subseteq U$가 열린집합이면 $\omega$를 $W$로 제한한 $k$-형식을 $\omega|_W$로 쓴다.

**벡터를 넣은 함수.** $v_1, \dots, v_k \in \mathbb{R}^n$에 대하여 $x$에서의 값이 $\omega(x)(v_1, \dots, v_k)$인 함수 $U \to \mathbb{R}$를
$$
\omega[v_1, \dots, v_k]
$$
로 쓴다. $k = 0$이면 넣을 벡터가 없고, 이 함수는 $\omega$ 자신으로 정한다. $I \in \mathscr{P}_k(\{1, \dots, n\})$의 크기순 나열이 $i_1 < \cdots < i_k$이면 $\omega[e_{i_1}, \dots, e_{i_k}] = \omega_I$이다.

다음이 성립한다. $\omega$, $\omega'$은 $U$ 위의 $k$-형식이고 $\eta$는 $U$ 위의 $l$-형식이다.

1. (계수함수로 적기)
   - (i) $\omega = \sum_{I \in \mathscr{P}_k(\{1, \dots, n\})} \omega_I\,dx_I$이다. 거꾸로 $I$마다 함수 $a_I : U \to \mathbb{R}$가 정해져 있으면 $\sum_I a_I\,dx_I$는 $U$ 위의 $k$-형식이고 그 계수함수는 $a_I$이다. 따라서 $\omega = \omega'$인 것은 정확히 모든 $I$에서 $\omega_I = \omega'_I$일 때이다.
   - (ii) $k > n$이면 $U$ 위의 $k$-형식은 $0$뿐이다.
   - (iii) $k = n$이면 $f(x) = \omega(x)(e_1, \dots, e_n)$으로 정한 함수 $f : U \to \mathbb{R}$에 대하여 $\omega = f\,dx_1 \wedge \cdots \wedge dx_n$이고, 이런 함수는 $f$ 하나뿐이다.
2. (연산)
   - (i) $\omega$, $\omega'$, $\eta$와 $f : U \to \mathbb{R}$가 모두 $r$번 연속미분가능하고 $c$가 실수이면, $\omega + \omega'$, $c\,\omega$, $f\omega$, $\omega \wedge \eta$는 $r$번 연속미분가능하다. $r$번 연속미분가능한 형식 몇 개의 합과 쐐기곱도 그렇다.
   - (ii) 상수 형식은 모든 $r$에서 $r$번 연속미분가능하다.
   - (iii) $\theta$가 $U$ 위의 형식이면 $(\omega \wedge \eta) \wedge \theta = \omega \wedge (\eta \wedge \theta)$이고, $\omega \wedge \eta = (-1)^{kl}\,\eta \wedge \omega$이다. $f : U \to \mathbb{R}$이면 $f \wedge \omega = f\omega$이고 $(f\omega) \wedge \eta = f(\omega \wedge \eta) = \omega \wedge (f\eta)$이다. 쐐기곱은 각 형식에 대해 합과 실수배를 지킨다.
3. (벡터를 넣은 값)
   - (i) $\omega$가 $r$번 연속미분가능한 것은 정확히 모든 $v_1, \dots, v_k \in \mathbb{R}^n$에서 함수 $\omega[v_1, \dots, v_k]$가 $r$번 연속미분가능할 때이다.
   - (ii) $\omega$가 연속이고 $X$가 거리공간이며 $\varphi : X \to \mathbb{R}^n$과 $w_1, \dots, w_k : X \to \mathbb{R}^n$이 [[continuous-map|연속]]이고 $\varphi(X) \subseteq U$이면, $t$에서의 값이
     $$
     \omega(\varphi(t))(w_1(t), \dots, w_k(t))
     $$
     인 함수 $X \to \mathbb{R}$는 연속이다.
   - (iii) (ii)에서 $X$가 어떤 $\mathbb{R}^m$($m$은 자연수)의 열린집합이고 $\omega$, $\varphi$, $w_1, \dots, w_k$가 모두 $r$번 연속미분가능하면, 그 함수는 $r$번 연속미분가능하다.

   $k = 0$이면 (ii), (iii)의 함수는 $\omega \circ \varphi$이다.
4. (제한) $W \subseteq U$가 열린집합이면 $\omega|_W$의 계수함수는 $\omega_I|_W$이다. $\omega$가 $r$번 연속미분가능하면 $\omega|_W$도 그렇다. 제한은 합, 함수배, 쐐기곱을 지킨다.
:::

:::english
Let $n$ be a natural number, $k, l, r \ge 0$ integers and $U \subseteq \mathbb{R}^n$ open (possibly empty). A **differential $k$-form** on $U$ is a function $\omega : U \to \operatorname{Alt}^k(\mathbb{R}^n)$; a $0$-form is a real-valued function on $U$. Its coefficient functions are $\omega_I(x) = \omega(x)(e_I)$ for the $k$-element subsets $I$ of $\{1, \dots, n\}$; for $k = 1$ write $\omega_i$ for $\omega_{\{i\}}$. The form is $r$ times continuously differentiable (continuous for $r = 0$) exactly when all $\omega_I$ are. An element $\alpha \in \operatorname{Alt}^k(\mathbb{R}^n)$ also denotes the constant form with value $\alpha$. Sums, multiples $f\omega$ by functions $f : U \to \mathbb{R}$, real multiples, wedge products and restrictions $\omega|_W$ to open $W \subseteq U$ are defined pointwise. For $v_1, \dots, v_k \in \mathbb{R}^n$, $\omega[v_1, \dots, v_k]$ is the function with value $\omega(x)(v_1, \dots, v_k)$ at $x$; it is $\omega$ itself if $k = 0$. Let $\omega, \omega'$ be $k$-forms and $\eta$ an $l$-form on $U$. (1) (i) $\omega$ is the sum of $\omega_I\,dx_I$ over all $I$; conversely, for any functions $a_I$ the sum of $a_I\,dx_I$ is a $k$-form with coefficient functions $a_I$, so $\omega = \omega'$ exactly when $\omega_I = \omega'_I$ for all $I$. (ii) If $k > n$, the only $k$-form is $0$. (iii) If $k = n$, then $\omega = f\,dx_1 \wedge \cdots \wedge dx_n$ for exactly one function $f$, namely $f(x) = \omega(x)(e_1, \dots, e_n)$. (2) (i) If $\omega, \omega', \eta, f$ are $r$ times continuously differentiable, so are $\omega + \omega'$, $c\,\omega$, $f\omega$ and $\omega \wedge \eta$, and likewise finite sums and products. (ii) Constant forms are $r$ times continuously differentiable for every $r$. (iii) The wedge product of forms is associative and linear in each factor, $\omega \wedge \eta = (-1)^{kl}\,\eta \wedge \omega$, $f \wedge \omega = f\omega$, and $(f\omega) \wedge \eta = f(\omega \wedge \eta) = \omega \wedge (f\eta)$. (3) (i) $\omega$ is $r$ times continuously differentiable exactly when $\omega[v_1, \dots, v_k]$ is for all $v_1, \dots, v_k$. (ii) If $\omega$ is continuous, $X$ is a metric space, and $\varphi, w_1, \dots, w_k : X \to \mathbb{R}^n$ are continuous with $\varphi(X) \subseteq U$, then the function with value $\omega(\varphi(t))(w_1(t), \dots, w_k(t))$ at $t$ is continuous on $X$. (iii) If moreover $X$ is an open subset of some $\mathbb{R}^m$ and $\omega, \varphi, w_1, \dots, w_k$ are $r$ times continuously differentiable, so is this function. For $k = 0$ the function is $\omega \circ \varphi$. (4) The coefficient functions of $\omega|_W$ are $\omega_I|_W$; restriction preserves $r$-fold continuous differentiability, sums, multiples by functions and wedge products.
:::

## 직관

교대형식은 벡터 $k$개가 만드는 부피를 재는 자입니다. $k$-형식은 점마다 자를 하나씩 놓아 둔 것이고, 자는 점에 따라 달라질 수 있습니다. 계수함수는 표준기저의 벡터를 자에 대 본 값이며, (1)에 의해 그 값들이 자를 모두 정합니다. 그래서 $k$-형식을 다루는 일은 $C(n, k)$개의 함수를 다루는 일이 됩니다. $C(n, k)$는 [[binomial-coefficient|이항계수]]입니다.

(3)의 (ii)는 점과 벡터가 함께 움직일 때의 말입니다. 점 $\varphi(t)$가 연속으로 움직이고 거기서 재는 벡터 $w_j(t)$도 연속으로 움직이면 잰 값도 연속으로 변합니다. 행렬식이 성분의 곱과 합으로 만들어진다는 것이 까닭입니다.

기호 $dx_i$를 읽는 법을 정해 둡니다. 이 항목에서 $dx_i$는 벡터 $v$에 $i$번째 값 $v_i$를 대응시키는 함수, 또는 모든 점에서 그것을 값으로 하는 상수 형식입니다. 따라서 $f\,dx_1 + g\,dx_2$는 그 자체로 뜻이 있는 $1$-형식입니다. [[vector-field-and-line-integral|벡터장의 선적분]]의 (3)은 $P\,dx + Q\,dy$의 적분 기호를 통째로 선적분의 표기로 정한 것이고, 적분 $\int_a^b f(t)\,dt$의 $dt$는 적분 변수를 알리는 표시입니다. 거리공간의 거리를 $d$로 쓰는 것과도 관계가 없습니다. 대괄호를 쓴 $\omega[v_1, \dots, v_k]$는 함수의 이름이고, 벡터를 열로 놓은 행렬이 아닙니다.

## 증명

:::idea
점 $x$를 하나 정하면 (1)과 (2)의 (iii)은 교대형식에 관한 사실이다. 매끄러움은 계수함수를 식으로 적어 합과 곱의 규칙으로 옮긴다. (3)은 $\omega(x)$를 $dx_I$로 전개하고, 벡터의 성분으로 된 행렬식이 연속이거나 매끄럽다는 것을 쓴다.
:::

:::hint
$\omega \wedge \eta$의 계수함수를 $\omega_I$와 $\eta_J$로 적어 본다. (3)의 (ii)에서 행렬식의 연속은 첫째 열 전개를 거듭 쓰면 된다.
:::

:::proof
**(1)** (i) $x \in U$를 정하고 [[basis-of-alternating-forms|교대형식의 기저]]의 (4)를 $\omega(x)$와 실수 $a_I(x)$에 쓰면 두 등식을 얻는다. 마지막 말은 이 둘에서 나온다. (ii)는 $k > n$이면 $\operatorname{Alt}^k(\mathbb{R}^n) = \{0\}$이라는 [[alternating-form|교대형식]]의 (5)의 (iv)이다. (iii) $\mathscr{P}_n(\{1, \dots, n\})$의 원소는 $\{1, \dots, n\}$ 하나이고 [[wedge-of-linear-forms|1-교대형식의 쐐기곱과 행렬식]]의 (2)에 의해 $dx_{\{1, \dots, n\}} = dx_1 \wedge \cdots \wedge dx_n$이므로 (i)의 경우이다.

**(2)** (iii)은 점마다 쐐기곱의 성질의 (1), (2)와 [[wedge-product|쐐기곱]]의 (4), (5)이다. (ii) 상수 형식의 계수함수는 상수함수이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 함수와 사상의 계산 규칙]]의 (1)에 의해 $r$번 연속미분가능하다.

(i) $\omega + \omega'$, $c\,\omega$, $f\omega$의 계수함수는 $\omega_I + \omega'_I$, $c\,\omega_I$, $f\omega_I$이므로 그 항목의 (2)에 의해 $r$번 연속미분가능하다. $K \in \mathscr{P}_{k+l}(\{1, \dots, n\})$이라 하자. 쐐기곱의 (3)을 열 $e_1, \dots, e_n$과 $D = K$에 쓰면
$$
\begin{aligned}
&(\omega \wedge \eta)_K \\
&\ = \sum_{A \in \mathscr{P}_k(K)} (-1)^{\operatorname{inv}(A, K - A)} \\
&\qquad\qquad \cdot \omega_A\,\eta_{K - A}
\end{aligned}
$$
이다. 오른쪽은 $r$번 연속미분가능한 함수의 유한 합이다. $\mathscr{P}_k(K)$의 원소를 늘어놓으면 [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (ii)에 의해 실수의 열의 합이 되므로 같은 규칙의 (2)에 의해 $(\omega \wedge \eta)_K$는 $r$번 연속미분가능하다. 형식이 여러 개일 때는 개수에 대한 [[mathematical-induction|귀납법]]을 쓴다.

**(3)** $k = 0$이면 (i)은 정의이다. (ii)는 $\omega \circ \varphi$의 연속이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (1), (iii)은 계산 규칙의 (5)이다. $k \ge 1$이라 하자.

(i) 모든 $\omega[v_1, \dots, v_k]$가 $r$번 연속미분가능하면, $v_1, \dots, v_k$로 $e_I$를 넣어 모든 $\omega_I$가 그렇다. 거꾸로 (1)의 (i)에 의해
$$
\begin{aligned}
&\omega[v_1, \dots, v_k] \\
&\quad = \sum_I dx_I(v_1, \dots, v_k)\,\omega_I
\end{aligned}
$$
이고, $dx_I(v_1, \dots, v_k)$는 $x$와 무관한 실수이다. 따라서 $\omega$가 $r$번 연속미분가능하면 이 함수도 그렇다.

(ii), (iii) $I$의 크기순 나열을 $i_1 < \cdots < i_k$라 하고, $(p, q)$ 성분이 $w_q(t)$의 $i_p$번째 값인 $k \times k$ [[matrix|행렬]]을 $M_I(t)$라 하자. $dx_I$의 정의에 의해 문제의 함수의 $t$에서의 값은
$$
\sum_I \omega_I(\varphi(t))\,\det M_I(t)
$$
이다. (iii)의 가정에서 $M_I$의 성분은 $w_q$의 성분 함수이므로 $r$번 연속미분가능하다. 계산 규칙의 (7)에 의해 $\det M_I(t)$가, (5)에 의해 $\omega_I \circ \varphi$가 $r$번 연속미분가능하고, (2)에 의해 합도 그렇다.

(ii)의 가정에서는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (1)에 의해 $M_I$의 성분이 $X$ 위의 연속함수이고, 연속함수의 합성의 (1)에 의해 $\omega_I \circ \varphi$가 연속이다. 연속인 실숫값 함수의 합과 곱은 ℝᵐ 값 함수의 연속의 (2)에 의해 연속이고, 개수에 대한 귀납법으로 유한 합도 연속이다. 그러므로 성분이 $X$ 위의 연속함수인 $N \times N$ 행렬의 행렬식이 연속임을 보이면 된다. $N$에 대한 귀납법을 쓴다. $N = 1$이면 [[determinant|행렬식]]의 (2)에 의해 행렬식은 성분 자신이다. $N - 1$에서 성립하면, 행렬식의 (3)에 의해 $N \times N$ 행렬의 행렬식은 첫째 열의 성분과 [[minor-matrix|소행렬]]의 행렬식의 곱에 부호를 붙여 더한 것이고, 소행렬의 성분도 연속함수이므로 연속이다.

**(4)** $x \in W$이면 $(\omega|_W)(x)(e_I) = \omega(x)(e_I)$이다. 매끄러움은 k번 연속미분가능한 함수의 (3)에서 나온다. 연산은 점마다 정했으므로 제한과 순서를 바꾸어도 같다.
:::

## 예시와 반례

:::example[한 점에서 두 벡터를 넣은 값]
$\mathbb{R}^3$ 위의 $2$-형식
$$
\begin{aligned}
\omega &= x_1x_3\,dx_1 \wedge dx_2 \\
&\quad + (x_2 + 1)\,dx_1 \wedge dx_3
\end{aligned}
$$
를 봅니다. $x_1x_3$은 $x$에서의 값이 $x_1x_3$인 함수를 줄여 쓴 것입니다. 점 $p = (2, 1, -1)$에서 계수는 $-2$와 $2$이므로 $\omega(p) = -2\,dx_1 \wedge dx_2 + 2\,dx_1 \wedge dx_3$입니다. $v = (1, 0, 2)$, $w = (0, 3, 1)$이면 $(dx_1 \wedge dx_2)(v, w) = 1 \cdot 3 - 0 \cdot 0 = 3$이고 $(dx_1 \wedge dx_3)(v, w) = 1 \cdot 1 - 0 \cdot 2 = 1$입니다. 따라서 $\omega(p)(v, w) = -2 \cdot 3 + 2 \cdot 1 = -4$입니다. 계수함수는 좌표 함수의 곱과 합이므로 $\omega$는 모든 $r$에서 $r$번 연속미분가능합니다.
:::

:::example[연속이지만 연속미분가능하지 않은 1-형식]
$\mathbb{R}^2$ 위의 $1$-형식 $\omega = |x_1|\,dx_2$의 계수함수는 $\omega_1 = 0$, $\omega_2(x) = |x_1|$입니다. 둘 다 연속이므로 $\omega$는 연속입니다. $\omega_2(te_1) = |t|$이고, $t \ne 0$에서 $|t|/t$는 $t > 0$이면 $1$, $t < 0$이면 $-1$이므로 $\partial_1\omega_2(0)$은 없습니다. 그래서 $\omega$는 연속미분가능하지 않습니다.
:::

:::counterexample[적힌 함수가 계수함수가 아닌 식 f dx₂ ∧ dx₁]
$\mathbb{R}^2$에서 $f$가 값이 $3$인 상수함수일 때 $\omega = f\,dx_2 \wedge dx_1$의 계수함수는 $f$가 아닙니다. 계수함수는 크기순으로 고른 $e_1$, $e_2$에서의 값이고, $dx_2 \wedge dx_1 = -dx_1 \wedge dx_2$이므로 $\omega_{\{1, 2\}} = -3$입니다. (1)로 계수를 견줄 때는 먼저 번호를 크기순으로 고쳐 써야 합니다.
:::

## 확인 질문

:::check[직선 위의 형식]
$U$가 $\mathbb{R}^1$의 열린집합일 때 $U$ 위의 $0$-형식, $1$-형식, $2$-형식은 각각 무엇입니까?

**답.** $0$-형식은 함수 $U \to \mathbb{R}$이고, $1$-형식은 함수 $f$ 하나로 정해지는 $f\,dx_1$이며, $2$-형식은 $2 > 1$이므로 (1)의 (ii)에 의해 $0$뿐입니다.
:::

:::check[정의역이 공집합일 때]
$U = \emptyset$ 위의 $k$-형식은 몇 개입니까? 그것은 연속미분가능합니까?

**답.** 공집합에서 나가는 함수는 하나뿐이므로 $k$마다 하나이고, 그것은 $0$입니다. 계수함수도 모두 공집합 위의 함수라 연속미분가능의 조건에 어긋나는 점이 없습니다. 따라서 연속미분가능합니다.
:::
