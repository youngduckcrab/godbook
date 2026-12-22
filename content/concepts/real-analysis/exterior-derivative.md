---
title: 외미분
title_en: Exterior Derivative
aliases: [형식의 외미분, 미분형식의 미분, 함수의 외미분, exterior derivative, exterior differentiation]
kind: definition
field: real-analysis
msc: ["58A10"]
level: undergrad
summary: 연속미분가능한 k-형식의 계수함수를 미분해 (k + 1)-형식을 만드는 것이 외미분이다. 정의는 좌표로 하지만, 벡터를 넣은 값은 방향 미분계수에 부호를 붙여 더한 식으로 적을 수 있다. (n − 1)-형식의 외미분은 편도함수의 합 하나로 정해진다.
requires: [set-operations, standard-basis, linear-map, sum-over-a-finite-set, power-of-a-real-number, number-of-subsets-of-given-size, increasing-listing-of-finite-set, open-set-in-metric-space, euclidean-metric-on-rn, partial-derivative, jacobian-matrix, continuously-differentiable-map, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, alternating-form, basis-of-alternating-forms, wedge-product, wedge-of-linear-forms, differential-form]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "1. Forms on Rn, 2절 Derivatives of forms, 식 (2)와 그 뒤 문단, p.5; Exercise 1 의 (c), p.6; 3. Tensors, 5절 Reconciliation, 식 (20), (21), p.25; 2. Stokes’ Theorem, 1절 Stokes’ Theorem on Euclidean Space, Theorem 1.1 의 증명, p.13; 4. Integration, 3절 Integration Over Manifolds, Exercise 5, p.31"
    checked: original
    note: "정의는 1장 2절의 dα = Σ_{I,j} (∂_jα_I) dx^j ∧ dx^I 이다. 이 항목은 j 에 대한 합을 dω_I 로 먼저 묶는다. 출처는 x^i 를 함수로 보면 d(x^i) = dx^i 라고 적는다. (6)의 (i)이다. 연습문제 1 의 (c)는 ℝ³ 에서 벡터장의 2-형식의 외미분이 발산 곱하기 dx ∧ dy ∧ dz 라는 것이고, (5)의 n = 3 인 경우를 벡터장으로 적은 것이다. 식 (20)의 d(dx^I) = 0 은 (6)의 (ii)의 특수한 경우이다. 출처는 그것을 외미분의 두 규칙에서 귀납으로 얻는다. 식 (2)는 ℝ² 의 1-형식 xy dx + e^x dy 의 외미분을 계산하는 예이고, 예시 '1-형식의 외미분'과 같은 종류의 계산이다. 2장 Theorem 1.1 의 증명은 번호 j 를 뺀 dx^{I_j} 에 대해 ω_j dx^{I_j} 의 외미분을 (−1)^{j−1} ∂_jω_j dx^1 ∧ ⋯ ∧ dx^n 으로 적는다. (5)에서 항이 하나인 경우이다. 4장의 연습문제 5 는 ℝⁿ 의 벡터장 v 를 부피 형식의 첫째 자리에 넣은 형식의 외미분을 계산하라는 것이고, (5)를 벡터장으로 적은 것이다."
  - ref: chen-napkin
    loc: "Differential forms 장, Exterior derivatives 절, tex/diffgeo/forms.tex:363–429; Pictures of exterior derivatives 절, tex/diffgeo/forms.tex:152–204"
    checked: original
    note: "출처는 371–373행에서 함수의 외미분을 전미분으로 정하고 404–409행에서 dα = Σ_I df_I ∧ de_I 로 정의한다. 이 항목의 정의와 같다. 376–378행은 좌표 함수의 외미분을 묻는 물음이고 (6)의 (i)에 해당한다. 188–198행은 1-형식의 외미분을 두 벡터가 만드는 평행사변형의 둘레를 따라 잰 양으로 그림으로 설명하며, 이 항목의 직관도 같은 그림을 쓴다. 413–429행은 ℝ³ 의 함수의 외미분을 계산하고 그것을 한 번 더 외미분해 0 을 얻는 예이다. 다음 장의 연습문제(tex/diffgeo/stokes.tex:868–877)는 벡터장의 2-형식의 외미분이 발산으로 정해지는 3-형식임을 보이라는 것이고, (5)의 n = 3 인 경우이다."
  - ref: hulak-stokes-singular-cubes
    loc: "3.2절 Exterior Derivative, p.9; 5절 Bridge: From mathlib4 Exterior Derivative to Box Stokes, Theorem 5.2 와 그 뒤 설명, p.11; 8절 Algebraic Properties, p.15"
    checked: original
    note: "3.2절은 (5)의 식을 외미분의 정의로 쓴다. 번호를 0 에서 시작하므로 부호가 (−1)^i 이다. 5절은 벡터장이 상수일 때 외미분의 값이 'an alternating sum of directional derivatives' 라고 적고, (2)의 (i)이 그 식이다. 출처는 이 식을 형식화 라이브러리 mathlib4 의 정리로 인용한다. 8절은 외미분의 선형성을 식 (2)–(5)로 적고((3)의 앞부분이다), 상수 형식의 외미분이 0 이라고 적는다((6)의 (ii)이다)."
  - ref: lebl-basic-analysis-2
    loc: "9.3.1소절 Path independent integrals, Theorem 9.3.6 과 그 뒤 문단, p.87"
    checked: original
    note: "출처는 1-형식 ω 의 조건 ∂ω_j/∂x_k = ∂ω_k/∂x_j 를 외미분이라는 말 없이 적는다. (2)의 (iii)에 의해 이것은 dω = 0 과 같은 조건이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이고 $k$, $r$은 $0$ 이상인 정수이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고 $U$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]], $e_1, \dots, e_n$은 [[standard-basis|표준기저]]이다. $k$-형식, 계수함수 $\omega_I$, 상수 형식, 점마다 정한 연산, 제한 $\omega|_W$, 벡터를 넣은 함수 $\omega[v_1, \dots, v_k]$와 $r$번 연속미분가능한 형식은 [[differential-form|미분형식]]의 것이다. $\mathscr{P}_k(\{1, \dots, n\})$과 $dx_I$는 [[basis-of-alternating-forms|교대형식의 기저]], 쐐기곱은 [[wedge-product|쐐기곱]]의 것이다. 편도함수 $\partial_j$와 $v$ 방향의 미분계수는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이다.

**함수의 외미분.** $g : U \to \mathbb{R}$가 연속미분가능한 함수라 하자. $x \in U$이면 $g$는 $x$에서 모든 방향으로 미분가능하고, $g$의 $x$에서의 $v$ 방향의 미분계수를 $v \in \mathbb{R}^n$에서의 값으로 하는 함수를 $dg(x)$로 쓰면
$$
dg(x)(v) = \sum_{j=1}^{n} \partial_jg(x)\,v_j
$$
이다([[jacobian-matrix|야코비 행렬]]의 (4)). 따라서 $dg(x)$는 $1$-교대형식이고, $x$에서의 값이 $dg(x)$인 $U$ 위의 $1$-형식
$$
dg = \sum_{j=1}^{n} (\partial_jg)\,dx_j
$$
를 $g$의 **외미분**이라 한다.

**형식의 외미분.** $\omega$가 $U$ 위의 연속미분가능한 $k$-형식이면 $U$ 위의 $(k + 1)$-형식
$$
d\omega = \sum_{I \in \mathscr{P}_k(\{1, \dots, n\})} d\omega_I \wedge dx_I
$$
를 $\omega$의 **외미분**(exterior derivative)이라 한다. $k = 0$이면 $dx_\emptyset = 1$이므로 오른쪽은 함수 $\omega$의 외미분이고, 두 정의가 같다. 연속미분가능하지 않은 형식에는 외미분을 정의하지 않는다.

다음이 성립한다. $\omega$, $\eta$는 $U$ 위의 연속미분가능한 $k$-형식이다.

1. (매끄러움) $d\omega$는 연속이다. $\omega$가 $r + 1$번 연속미분가능하면 $d\omega$는 $r$번 연속미분가능하다.
2. (값과 계수)
   - (i) (좌표 없는 식) 모든 $x \in U$와 $v_0, v_1, \dots, v_k \in \mathbb{R}^n$에서
     $$
     \begin{aligned}
     &d\omega(x)(v_0, v_1, \dots, v_k) \\
     &\ = \sum_{i=0}^{k} (-1)^i\,dg_i(x)(v_i), \\
     &g_i = \omega[v_0, \dots, \widehat{v_i}, \dots, v_k]
     \end{aligned}
     $$
     이다. $\widehat{v_i}$는 $v_i$를 뺀다는 표시이고, $g_i$는 미분형식의 (3)의 (i)에 의해 연속미분가능하다. 곧 $i$번째 항은 $v_i$를 뺀 벡터들을 넣은 함수 $g_i$의 $x$에서의 $v_i$ 방향의 미분계수에 $(-1)^i$을 곱한 것이다.
   - (ii) $J \in \mathscr{P}_{k+1}(\{1, \dots, n\})$의 크기순 나열을 $j_0 < j_1 < \cdots < j_k$로 쓰면 $d\omega$의 계수함수는
     $$
     (d\omega)_J = \sum_{i=0}^{k} (-1)^i\,\partial_{j_i}\omega_{J - \{j_i\}}
     $$
     이다.
   - (iii) $k = 1$이면 $1 \le i < j \le n$인 $i$, $j$에서 $(d\omega)_{\{i, j\}} = \partial_i\omega_j - \partial_j\omega_i$이다. 따라서 $d\omega = 0$인 것은 정확히 모든 $i, j \in \{1, \dots, n\}$에서 $\partial_i\omega_j = \partial_j\omega_i$일 때이다.
3. (선형성과 제한) $c$가 실수이면 $d(c\,\omega + \eta) = c\,d\omega + d\eta$이다. $W \subseteq U$가 열린집합이면 $d(\omega|_W) = (d\omega)|_W$이다.
4. ($k \ge n$) $k \ge n$이면 $d\omega = 0$이다.
5. ($k = n - 1$) $i \in \{1, \dots, n\}$에 대하여 $I_i = \{1, \dots, n\} - \{i\}$로 쓰자. $h_1, \dots, h_n : U \to \mathbb{R}$가 연속미분가능하고 $\zeta = \sum_{i=1}^{n} h_i\,dx_{I_i}$이면
   $$
   \begin{aligned}
   d\zeta &= \Bigl(\sum_{i=1}^{n} (-1)^{i-1}\,\partial_ih_i\Bigr) \\
   &\qquad \cdot dx_1 \wedge \cdots \wedge dx_n
   \end{aligned}
   $$
   이다. $n \ge 2$이면 $dx_{I_i}$는 $dx_1 \wedge \cdots \wedge dx_n$에서 $dx_i$를 뺀 곱이고, $n = 1$이면 $\zeta$는 함수 $h_1$이다. $U$ 위의 모든 연속미분가능한 $(n - 1)$-형식은 이런 $\zeta$ 꼴이다.
6. (좌표 함수와 상수 형식)
   - (i) $x$에서의 값이 $x_i$인 함수 $U \to \mathbb{R}$의 외미분은 상수 형식 $dx_i$이다.
   - (ii) 상수 형식의 외미분은 $0$이다.
   - (iii) $\alpha$가 상수 $k$-형식이고 $h : U \to \mathbb{R}$가 연속미분가능하면 $d(h\alpha) = dh \wedge \alpha$이다.
:::

:::english
Let $n$ be a natural number, $k, r \ge 0$ integers and $U \subseteq \mathbb{R}^n$ open. For a continuously differentiable function $g : U \to \mathbb{R}$, the **exterior derivative** $dg$ is the $1$-form on $U$ whose value $dg(x)(v)$ is the directional derivative of $g$ at $x$ in the direction $v$; thus $dg$ is the sum of $(\partial_jg)\,dx_j$ over $j = 1, \dots, n$. For a continuously differentiable $k$-form $\omega$ on $U$, $d\omega$ is the $(k + 1)$-form given by the sum of $d\omega_I \wedge dx_I$ over the $k$-element subsets $I$ of $\{1, \dots, n\}$; for $k = 0$ the two definitions agree. Let $\omega, \eta$ be continuously differentiable $k$-forms on $U$. (1) $d\omega$ is continuous, and it is $r$ times continuously differentiable if $\omega$ is $r + 1$ times continuously differentiable. (2) (i) $d\omega(x)(v_0, \dots, v_k)$ is the sum over $i = 0, \dots, k$ of $(-1)^i$ times the directional derivative at $x$ in the direction $v_i$ of the function $\omega[v_0, \dots, \widehat{v_i}, \dots, v_k]$. (ii) If $J = \{j_0 < \cdots < j_k\}$, then $(d\omega)_J$ is the sum of $(-1)^i\,\partial_{j_i}\omega_{J - \{j_i\}}$ over $i = 0, \dots, k$. (iii) For $k = 1$ and $i < j$, $(d\omega)_{\{i, j\}} = \partial_i\omega_j - \partial_j\omega_i$; hence $d\omega = 0$ exactly when $\partial_i\omega_j = \partial_j\omega_i$ for all $i, j$. (3) $d(c\,\omega + \eta) = c\,d\omega + d\eta$ for real $c$, and $d(\omega|_W) = (d\omega)|_W$ for open $W \subseteq U$. (4) If $k \ge n$, then $d\omega = 0$. (5) Let $I_i = \{1, \dots, n\} - \{i\}$. If $h_1, \dots, h_n$ are continuously differentiable and $\zeta$ is the sum of $h_i\,dx_{I_i}$, then $d\zeta = f\,dx_1 \wedge \cdots \wedge dx_n$, where $f$ is the sum of $(-1)^{i-1}\,\partial_ih_i$ over $i = 1, \dots, n$. For $n \ge 2$, $dx_{I_i}$ is $dx_1 \wedge \cdots \wedge dx_n$ with $dx_i$ omitted; for $n = 1$, $\zeta$ is the function $h_1$. Every continuously differentiable $(n - 1)$-form has this shape. (6) (i) The exterior derivative of the $i$-th coordinate function is the constant form $dx_i$. (ii) The exterior derivative of a constant form is $0$. (iii) If $\alpha$ is a constant $k$-form and $h : U \to \mathbb{R}$ is continuously differentiable, then $d(h\alpha) = dh \wedge \alpha$.
:::

## 직관

함수 $g$의 외미분은 "점 $x$에서 $v$ 쪽으로 움직이면 $g$가 얼마나 빨리 변하는가"를 $v$의 함수로 본 것입니다. 형식의 외미분은 같은 질문을 자에게 합니다. $1$-형식에서 (2)의 (i)은
$$
\begin{aligned}
&d\omega(x)(v, w) \\
&\quad = d(\omega[w])(x)(v) - d(\omega[v])(x)(w)
\end{aligned}
$$
입니다. $x$에서 시작하는 작은 평행사변형의 변이 $v$, $w$라 합시다. 앞의 항은 $v$만큼 옮겨 간 변에서 $w$를 잰 값과 원래 변에서 잰 값의 차이를 어림하고, 뒤의 항은 $v$와 $w$의 역할을 바꾼 것입니다. 둘을 빼면 둘레를 한 바퀴 돌며 $\omega$로 잰 양을 어림합니다. $k$가 커지면 평행사변형 대신 벡터 $k + 1$개가 만드는 평행육면체의 면들을 둘씩 견줍니다.

정의에는 좌표가 들어 있지만 (2)의 (i)의 오른쪽에는 좌표가 없습니다. 형식에 벡터를 넣어 얻은 함수와 방향 미분계수만 나옵니다. 좌표로 계산할 때는 정의나 (2)의 (ii)를, 벡터를 넣어 따질 때는 (2)의 (i)을 쓰면 편합니다.

기호 $dx_i$에 두 가지 읽는 법이 생겼습니다. 하나는 $i$번째 성분을 내는 $1$-형식의 이름이고, 다른 하나는 $i$번째 좌표 함수의 외미분입니다. (6)의 (i)은 둘이 같은 형식이라는 말입니다.

## 증명

:::idea
(2)의 (i)을 먼저 보인다. $1$-형식과의 쐐기곱을 첫째 자리에서 전개하는 식을 $d\omega_I \wedge dx_I$마다 쓰고 $I$에 대해 더한다. 벡터를 넣은 함수는 계수함수의 일차결합이므로 방향 미분계수를 항마다 구할 수 있다. 표준기저의 벡터를 넣으면 계수의 식이 나오고 (1)이 따라 나온다.
:::

:::hint
$\omega[v_1, \dots, v_k] = \sum_I dx_I(v_1, \dots, v_k)\,\omega_I$에서 $dx_I(v_1, \dots, v_k)$는 상수이다.
:::

:::proof
$g$가 연속미분가능하면 [[continuously-differentiable-map|연속미분가능한 사상]]의 정의에 의해 $U$의 모든 점에서 미분가능하므로 야코비 행렬의 (4)를 쓸 수 있다. $v$에서의 값이 $\sum_j \partial_jg(x)\,v_j$인 함수는 [[linear-map|선형사상]]이고, [[alternating-form|교대형식]]의 (6)에 의해 $1$-교대형식이다. $dx_j(v) = v_j$이므로 $dg = \sum_j (\partial_jg)\,dx_j$이다.

**함수의 외미분의 선형성.** 편도함수와 방향 미분계수의 (5)에 의해 $g$, $h$가 연속미분가능하고 $c$가 실수이면 $d(cg + h) = c\,dg + dh$이다. 유한 합에서도 같다. 이것을 (가)라 하자.

**(2)** (i) $k = 0$이면 $\omega$에서 넣을 벡터가 없으므로 양변이 $d\omega(x)(v_0)$이다. $k \ge 1$이라 하자. 쐐기곱의 (6)의 (ii)를 $1$-교대형식 $d\omega_I(x)$와 $dx_I$, 열 $v_0, \dots, v_k$에 쓴다. 이 열의 $j$번째 항은 $v_{j-1}$이므로 $j = i + 1$로 두면
$$
\begin{aligned}
&\bigl(d\omega_I(x) \wedge dx_I\bigr)(v_0, \dots, v_k) \\
&\ = \sum_{i=0}^{k} (-1)^i\,d\omega_I(x)(v_i) \\
&\qquad \cdot dx_I(v_0, \dots, \widehat{v_i}, \dots, v_k)
\end{aligned}
$$
이다. $I$에 대해 더하고 두 합의 순서를 바꾸면([[sum-over-a-finite-set|유한집합 위의 합]]의 (7)) $d\omega(x)(v_0, \dots, v_k)$는
$$
\begin{aligned}
&\sum_{i=0}^{k} (-1)^i \sum_I dx_I(v_0, \dots, \widehat{v_i}, \dots, v_k) \\
&\qquad\qquad \cdot d\omega_I(x)(v_i)
\end{aligned}
$$
이다. 한편 [[differential-form|미분형식]]의 (1)의 (i)에 의해
$$
\begin{aligned}
&\omega[v_0, \dots, \widehat{v_i}, \dots, v_k] \\
&\ = \sum_I dx_I(v_0, \dots, \widehat{v_i}, \dots, v_k)\,\omega_I
\end{aligned}
$$
이고 $\omega_I$ 앞의 수는 상수이다. 왼쪽은 $g_i$이므로 (가)에 의해 안쪽 합은 $dg_i(x)(v_i)$이다.

(ii) (i)에 $v_i = e_{j_i}$를 넣는다. $J - \{j_i\}$의 크기순 나열은 $j_0, \dots, j_k$에서 $j_i$를 뺀 것이므로 벡터를 넣은 함수는 $\omega_{J - \{j_i\}}$이고, $e_{j_i}$ 방향의 미분계수는 $\partial_{j_i}$이다. (iii) $J = \{i, j\}$, $i < j$이면 (ii)의 오른쪽은 $\partial_i\omega_j - \partial_j\omega_i$이다. 형식이 $0$인 것은 계수함수가 모두 $0$인 것이고, $i = j$이면 두 편도함수는 같은 함수이다.

**(1)** $\omega$가 $r + 1$번 연속미분가능하면 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (i)에 의해 모든 $\partial_j\omega_I$가 $r$번 연속미분가능하다. (2)의 (ii)와 [[rules-for-k-times-continuously-differentiable-maps|계산 규칙]]의 (2)에 의해 $d\omega$의 계수함수도 그렇다. $r = 0$이면 첫 문장이다.

**(3)** $c\,\omega + \eta$의 계수함수는 $c\,\omega_I + \eta_I$이다. (가)와 쐐기곱의 (4)에서 첫째 등식이 나온다. 제한은 편도함수와 방향 미분계수의 (1)의 (iii)에 의해 편도함수를 바꾸지 않으므로 둘째 등식이 나온다.

**(4)** $k + 1 > n$이므로 미분형식의 (1)의 (ii)에 의해 $(k + 1)$-형식은 $0$뿐이다.

**(5)** $\{1, \dots, n\}$의 부분집합 가운데 원소가 $n - 1$개인 것은 $I_1, \dots, I_n$이고 이들은 서로 다르다. 그러므로 $\zeta$의 계수함수는 $\zeta_{I_i} = h_i$이고, 연속미분가능한 $(n - 1)$-형식은 모두 이 꼴이다. $J = \{1, \dots, n\}$이면 (2)의 (ii)의 나열은 $j_i = i + 1$($0 \le i \le n - 1$)이고 $i$번째 항은 $(-1)^i\,\partial_{i+1}h_{i+1}$이다. 번호를 하나씩 옮겨 적으면
$$
(d\zeta)_J = \sum_{i=1}^{n} (-1)^{i-1}\,\partial_ih_i
$$
이다. 미분형식의 (1)의 (iii)에 의해 원하는 등식이 나온다. $dx_{I_i}$의 모양은 [[wedge-of-linear-forms|1-교대형식의 쐐기곱과 행렬식]]의 (2)이고, $n = 1$이면 $dx_\emptyset = 1$이다.

**(6)** (i) 편도함수와 방향 미분계수의 (6)의 (ii)에 의해 이 함수의 $v$ 방향의 미분계수는 $v_i = dx_i(v)$이다. (iii) $\alpha = \sum_I a_I\,dx_I$이고 $a_I$가 실수이면 $h\alpha$의 계수함수는 $a_Ih$이므로, (가)와 쐐기곱의 (4)에 의해
$$
\begin{aligned}
d(h\alpha) &= \sum_I a_I\,dh \wedge dx_I \\
&= dh \wedge \alpha
\end{aligned}
$$
이다. (ii) (iii)에 값이 $1$인 상수함수 $h$를 넣는다. 편도함수와 방향 미분계수의 (6)의 (i)에 의해 $dh = 0$이다.
:::

## 예시와 반례

:::example[1-형식의 외미분]
$\mathbb{R}^3$ 위의 $1$-형식 $\omega = x_2^2\,dx_1 + x_1x_3\,dx_2$에서 $d(x_2^2) = 2x_2\,dx_2$이고 $d(x_1x_3) = x_3\,dx_1 + x_1\,dx_3$입니다. 따라서
$$
\begin{aligned}
d\omega &= 2x_2\,dx_2 \wedge dx_1 \\
&\quad + (x_3\,dx_1 + x_1\,dx_3) \wedge dx_2 \\
&= (x_3 - 2x_2)\,dx_1 \wedge dx_2 \\
&\quad - x_1\,dx_2 \wedge dx_3
\end{aligned}
$$
입니다. (2)의 (iii)으로도 $\partial_1\omega_2 - \partial_2\omega_1 = x_3 - 2x_2$, $\partial_2\omega_3 - \partial_3\omega_2 = -x_1$, $\partial_1\omega_3 - \partial_3\omega_1 = 0$입니다.
:::

:::example[ℝ³ 의 2-형식의 외미분]
$\mathbb{R}^3$에서
$$
\begin{aligned}
\zeta &= x_1x_2\,dx_2 \wedge dx_3 \\
&\quad + x_2x_3\,dx_1 \wedge dx_3 \\
&\quad + x_3^2\,dx_1 \wedge dx_2
\end{aligned}
$$
이면 (5)의 함수는 $h_1 = x_1x_2$, $h_2 = x_2x_3$, $h_3 = x_3^2$입니다. $\partial_1h_1 - \partial_2h_2 + \partial_3h_3 = x_2 - x_3 + 2x_3 = x_2 + x_3$이므로 $d\zeta = (x_2 + x_3)\,dx_1 \wedge dx_2 \wedge dx_3$입니다. 가운데 항의 부호를 눈여겨보세요. $dx_1 \wedge dx_3$ 대신 $dx_3 \wedge dx_1$로 적었다면 계수의 부호가 바뀌어 세 부호가 모두 $+$가 됩니다.
:::

:::counterexample[외미분이 0 이지만 상수가 아닌 형식 x₂ dx₂]
$\mathbb{R}^2$ 위의 $1$-형식 $\omega = x_2\,dx_2$는 점에 따라 값이 다르므로 상수 형식이 아닙니다. 그러나 $d\omega = dx_2 \wedge dx_2 = 0$입니다. (6)의 (ii)의 역은 성립하지 않습니다.
:::

## 확인 질문

:::check[직선에서의 외미분]
$U$가 $\mathbb{R}^1$의 열린집합이고 $g : U \to \mathbb{R}$가 연속미분가능할 때 $dg$는 무엇입니까? $U$ 위의 연속미분가능한 $1$-형식의 외미분은 무엇입니까?

**답.** $dg = (\partial_1g)\,dx_1$입니다. $1$-형식의 외미분은 $1 \ge n = 1$이므로 (4)에 의해 $0$입니다.
:::

:::check[좌표 없는 식으로 계산하기]
$\mathbb{R}^2$에서 $\omega = x_1\,dx_2$라 합시다. (2)의 (i)을 써서 $d\omega(x)(v, w)$를 구하면 무엇입니까?

**답.** $\omega[v]$는 $x$에서의 값이 $x_1v_2$인 함수이므로 $w$ 방향의 미분계수가 $w_1v_2$입니다. 마찬가지로 $\omega[w]$의 $v$ 방향의 미분계수는 $v_1w_2$입니다. 따라서 $d\omega(x)(v, w) = v_1w_2 - w_1v_2$이고, 이것은 $dx_1 \wedge dx_2$의 값입니다.
:::
