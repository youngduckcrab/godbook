---
title: 교대형식의 당김
title_en: Pullback of an Alternating Form
aliases: [교대형식의 끌어당김, 선형사상에 의한 형식의 당김, pullback of an alternating form, pullback by a linear map]
kind: theorem
field: linear-algebra
msc: ["15A75"]
level: undergrad
summary: 선형사상 T 로 벡터를 옮긴 뒤 교대형식 α 로 재면 원래 공간의 교대형식이 된다. 이것이 T 에 의한 α 의 당김이다. 당김은 쐐기곱을 지키고, 합성에서는 순서가 거꾸로 되며, n차원에서 n-교대형식의 당김은 행렬식을 곱한 것이다.
requires: [real-function-space, function-composition, inverse-function, finite-sum-of-vectors, linear-map, composition-of-linear-maps, linear-independence, standard-basis, subspace, dimension, independent-and-spanning-bounds, kernel-and-range, rank-and-nullity, matrix, matrix-vector-product, matrix-of-a-linear-map, determinant, mathematical-induction, sum-over-a-finite-set, increasing-listing-of-finite-set, alternating-form, basis-of-alternating-forms, wedge-product, wedge-product-properties]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "3. Tensors, 3절 Pullbacks, 식 (19), Exercise 11–14, p.22; 4절 Cotangent bundles and forms, Exercise 15, p.23; 1. Forms on Rn, 3절 Pullbacks, Theorem 3.1, Exercise 4, 5, p.7"
    checked: original
    note: "정의는 식 (19)이다. 출처는 모든 k-텐서에 대해 정의하고 기호 L^*α 를 쓴다. 연습문제 13 은 (1)의 (i), 연습문제 14 는 (2)이다. 연습문제 12 는 당김의 성분을 크기순이 아닌 번호열까지 모두 더한 합으로 적고, (4)는 교대형식에 대해 크기순 번호만의 합과 행렬식으로 적는다. 연습문제 11 은 k = 1 일 때 당김의 행렬이 전치행렬이라는 것이고, (4)의 T^*dx_i 의 식과 같은 내용이다. 연습문제 15 와 1장의 연습문제 5 는 매끄러운 사상의 당김에서 합성의 순서가 바뀐다는 것이고 (3)은 그 선형인 경우이다. 1장의 연습문제 4 는 ℝⁿ 에서 ℝⁿ 으로 가는 매끄러운 사상이 부피 형식을 미분의 행렬식 배로 당긴다는 것이고 (5)는 그 선형인 경우이다."
  - ref: chen-napkin
    loc: "Integrating differential forms 장, Pullbacks 절, tex/diffgeo/stokes.tex:150–196; Back to Earth: A comparison to what you learned in vector calculus 절, Change of variables, tex/diffgeo/stokes.tex:835–839"
    checked: original
    note: "150–156행이 미분가능한 사상에 의한 당김의 정의이고, 미분이 점마다 주는 선형사상에 대해 이 항목의 정의와 같다. 188–196행은 선형성, 쐐기곱, 합성의 세 성질을 적고 'I won't take the time to check these here' 라 한다. 이 항목의 (1), (2), (3)에 해당한다. 835–839행은 2차원에서 당김이 행렬식 배가 되는 것을 ⋀² 가 선형사상에서 행렬식 곱하기라는 말로 설명한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$m$, $n$, $l$은 자연수이고 $k$는 $0$ 이상인 정수이며 $T : \mathbb{R}^m \to \mathbb{R}^n$은 [[linear-map|선형사상]]이다. $\operatorname{Alt}^k(\mathbb{R}^n)$은 [[alternating-form|교대형식]], $\mathscr{P}_k(A)$와 고른 열 $v_J$, 형식 $dx_I$는 [[basis-of-alternating-forms|교대형식의 기저]], 쐐기곱은 [[wedge-product|쐐기곱]]과 [[wedge-product-properties|쐐기곱의 성질]]의 것이다. $[T]$는 $T$의 [[matrix-of-a-linear-map|행렬]]이고 그 $(i, j)$ 성분을 $t_{i,j}$로 쓴다.

**교대형식의 당김.** $\alpha \in \operatorname{Alt}^k(\mathbb{R}^n)$이라 하자. $k \ge 1$이면
$$
\begin{aligned}
&(T^*\alpha)(v_1, \dots, v_k) \\
&\quad = \alpha(Tv_1, \dots, Tv_k)
\end{aligned}
$$
를 $v_1, \dots, v_k \in \mathbb{R}^m$에서의 값으로 하는 함수 $T^*\alpha : (\mathbb{R}^m)^k \to \mathbb{R}$를 $T$에 의한 $\alpha$의 **당김**(pullback)이라 한다. $k = 0$이면 $T^*\alpha$는 실수 $\alpha$ 자신이다. 기호 $T^*$는 늘 교대형식 앞에 붙여 쓰고 혼자 쓰지 않는다.

다음이 성립한다. $\alpha, \alpha' \in \operatorname{Alt}^k(\mathbb{R}^n)$이다.

1. (교대형식과 선형성)
   - (i) $T^*\alpha \in \operatorname{Alt}^k(\mathbb{R}^m)$이다.
   - (ii) $c$가 실수이면 $T^*(c\alpha + \alpha') = c\,T^*\alpha + T^*\alpha'$이다.
   - (iii) $r$이 $0$ 이상인 정수, $v_1, \dots, v_r$이 $\mathbb{R}^m$의 벡터의 열이고 $J \in \mathscr{P}_k(\{1, \dots, r\})$이면, $w_s = Tv_s$인 열 $w_1, \dots, w_r$에 대하여 $(T^*\alpha)(v_J) = \alpha(w_J)$이다.
2. (쐐기곱) $h$가 $0$ 이상인 정수이고 $\beta \in \operatorname{Alt}^h(\mathbb{R}^n)$이면
   $$
   T^*(\alpha \wedge \beta) = T^*\alpha \wedge T^*\beta
   $$
   이다. 따라서 $r$이 자연수이고 $\alpha_1, \dots, \alpha_r$이 $\mathbb{R}^n$ 위의 교대형식이면 $T^*(\alpha_1 \wedge \cdots \wedge \alpha_r) = T^*\alpha_1 \wedge \cdots \wedge T^*\alpha_r$이다.
3. (합성) $S : \mathbb{R}^n \to \mathbb{R}^l$이 선형사상이고 $\gamma \in \operatorname{Alt}^k(\mathbb{R}^l)$이면
   $$
   (S \circ T)^*\gamma = T^*(S^*\gamma)
   $$
   이다. $T$가 $\mathbb{R}^n$ 위의 항등함수이면 $T^*\alpha = \alpha$이다.
4. (계수) $i \in \{1, \dots, n\}$이면
   $$
   T^*dx_i = \sum_{j=1}^{m} t_{i,j}\,dx_j
   $$
   이다. 왼쪽의 $dx_i$는 $\mathbb{R}^n$의 것이고 오른쪽의 $dx_j$는 $\mathbb{R}^m$의 것이다. $k \ge 1$이고 $I \in \mathscr{P}_k(\{1, \dots, n\})$이면
   $$
   \begin{aligned}
   &T^*dx_I \\
   &\ = \sum_{J \in \mathscr{P}_k(\{1, \dots, m\})} \det[T]_{I,J}\,dx_J
   \end{aligned}
   $$
   이다. 여기서 $[T]_{I,J}$는 $I$와 $J$의 크기순 나열을 $i_1 < \cdots < i_k$, $j_1 < \cdots < j_k$라 할 때 $(p, q)$ 성분이 $t_{i_p, j_q}$인 $k \times k$ [[matrix|행렬]]이다.
5. ($m = n = k$) $T : \mathbb{R}^n \to \mathbb{R}^n$이고 $\alpha \in \operatorname{Alt}^n(\mathbb{R}^n)$이면
   $$
   T^*\alpha = \det[T]\,\alpha
   $$
   이다.
6. (상의 차원) $k > \dim \operatorname{Ran} T$이면 $T^*\alpha = 0$이다. 특히 $k > m$이면 $T^*\alpha = 0$이다. $\operatorname{Ran} T$는 $T$의 [[kernel-and-range|상]]이다.
:::

:::english
Let $m, n, l$ be natural numbers, $k \ge 0$ an integer, $T : \mathbb{R}^m \to \mathbb{R}^n$ a linear map with matrix $[T]$ whose $(i, j)$ entry is $t_{i,j}$, and $\alpha, \alpha' \in \operatorname{Alt}^k(\mathbb{R}^n)$. For $k \ge 1$ the **pullback** $T^*\alpha$ of $\alpha$ by $T$ is the function on $(\mathbb{R}^m)^k$ whose value at $v_1, \dots, v_k$ is $\alpha(Tv_1, \dots, Tv_k)$; for $k = 0$ it is the real number $\alpha$ itself. (1) (i) $T^*\alpha \in \operatorname{Alt}^k(\mathbb{R}^m)$. (ii) $T^*(c\alpha + \alpha') = c\,T^*\alpha + T^*\alpha'$ for real $c$. (iii) If $v_1, \dots, v_r$ is a sequence in $\mathbb{R}^m$, $w_s = Tv_s$, and $J$ is a $k$-element subset of $\{1, \dots, r\}$, then $(T^*\alpha)(v_J) = \alpha(w_J)$. (2) $T^*(\alpha \wedge \beta) = T^*\alpha \wedge T^*\beta$ for $\beta \in \operatorname{Alt}^h(\mathbb{R}^n)$, $h \ge 0$, and likewise for products of several forms. (3) If $S : \mathbb{R}^n \to \mathbb{R}^l$ is linear and $\gamma \in \operatorname{Alt}^k(\mathbb{R}^l)$, then $(S \circ T)^*\gamma = T^*(S^*\gamma)$. The pullback by the identity map is $\alpha$. (4) $T^*dx_i$ is the sum of $t_{i,j}\,dx_j$ over $j = 1, \dots, m$. For $k \ge 1$ and a $k$-element subset $I$ of $\{1, \dots, n\}$, $T^*dx_I$ is the sum of $\det[T]_{I,J}\,dx_J$ over the $k$-element subsets $J$ of $\{1, \dots, m\}$, where $[T]_{I,J}$ is the submatrix of $[T]$ with rows in $I$ and columns in $J$. (5) If $m = n = k$, then $T^*\alpha = \det[T]\,\alpha$. (6) If $k > \dim \operatorname{Ran} T$, then $T^*\alpha = 0$; in particular $T^*\alpha = 0$ if $k > m$.
:::

## 직관

$\alpha$는 $\mathbb{R}^n$에 사는 벡터를 재는 함수입니다. $\mathbb{R}^m$의 벡터를 재고 싶으면 $T$로 $\mathbb{R}^n$에 옮긴 뒤 $\alpha$로 재면 됩니다. 벡터는 $T$를 따라 $\mathbb{R}^m$에서 $\mathbb{R}^n$으로 가지만, 재는 함수는 거꾸로 $\mathbb{R}^n$의 것에서 $\mathbb{R}^m$의 것이 만들어집니다. 그래서 당긴다고 말합니다. 자리가 하나이면 $T^*\alpha$는 합성 $\alpha \circ T$입니다. 자리가 여럿이면 자리마다 $T$를 먼저 쓴 합성입니다.

(5)는 행렬식의 뜻을 다시 말해 줍니다. $n$차원에서 $n$-교대형식은 부호 있는 부피의 상수배이고, $T$로 옮긴 뒤에 잰 부피는 옮기기 전에 잰 부피의 $\det[T]$배입니다. (6)은 $T$가 벡터들을 차원이 $k$보다 작은 곳으로 눌러 버리면 $k$차원 부피가 남지 않는다는 말입니다.

기호가 닮은 것 둘과 구별합니다. 내적공간의 [[adjoint-map|수반사상]]은 벡터를 벡터로 보내는 선형사상이고, 여기의 $T^*\alpha$에는 내적이 쓰이지 않습니다. 범주론의 [[pullback|당김]]은 두 사상으로 만드는 대상의 이름입니다. 한편 $k = 1$일 때 $\alpha$에 $T^*\alpha$를 대응시키는 함수는 실수체 위에서 본 $T$의 [[dual-map|쌍대사상]]입니다.

## 증명

:::idea
모두 정의에 벡터를 넣어 견준다. 쐐기곱의 정의에서는 벡터를 나누는 방법과 부호가 벡터의 번호만으로 정해지므로 $T$를 먼저 쓰든 나중에 쓰든 같다. 계수는 표준기저의 벡터에서의 값이다. (5)는 $n$-교대형식이 표준기저에서의 값 하나로 정해진다는 것을 쓴다.
:::

:::hint
$T e_j$는 $[T]$의 $j$번째 열이다. $dx_I(Te_{j_1}, \dots, Te_{j_k})$를 $dx_I$의 정의대로 써 본다.
:::

:::proof
**(1)** $k = 0$이면 $T^*\alpha = \alpha$이므로 셋 모두 바로 나온다. $k \ge 1$이라 하자. (i) 한 자리만 빼고 벡터를 정해 두면, 그 자리의 $x \in \mathbb{R}^m$에서의 값은 $Tx$를 넣은 $\alpha$의 값이다. 이것은 $T$와 $\mathbb{R}^n$에서 $\mathbb{R}$로의 선형사상의 합성이므로 [[composition-of-linear-maps|선형사상의 합성]]의 (1)에 의해 $x$에 대해 선형이다. $p \ne q$이고 $v_p = v_q$이면 $Tv_p = Tv_q$이므로 $T^*\alpha$의 값은 $0$이다. (ii)는 값마다 성립한다. (iii) $J$의 크기순 나열이 $j_1 < \cdots < j_k$이면 양변이 모두 $\alpha(Tv_{j_1}, \dots, Tv_{j_k})$이다.

**(2)** $k + h = 0$이면 양변이 두 실수의 곱이다. $r = k + h \ge 1$이라 하고 $v_1, \dots, v_r \in \mathbb{R}^m$, $w_s = Tv_s$라 하자. 쐐기곱의 정의와 (1)의 (iii)에 의해
$$
\begin{aligned}
&T^*(\alpha \wedge \beta)(v_1, \dots, v_r) \\
&= (\alpha \wedge \beta)(w_1, \dots, w_r) \\
&= \sum_{J} (-1)^{\operatorname{inv}(J, J^c)} \alpha(w_J)\,\beta(w_{J^c}) \\
&= \sum_{J} (-1)^{\operatorname{inv}(J, J^c)} \\
&\qquad\quad \cdot (T^*\alpha)(v_J)\,(T^*\beta)(v_{J^c})
\end{aligned}
$$
이고, 마지막 식은 $(T^*\alpha \wedge T^*\beta)(v_1, \dots, v_r)$이다. 합은 $J \in \mathscr{P}_k(\{1, \dots, r\})$ 위의 것이다. 형식이 여럿일 때는 그 개수에 대한 [[mathematical-induction|귀납법]]을 쓴다. 하나이면 두 변이 같은 식이고, $\alpha_1 \wedge \cdots \wedge \alpha_{s+1} = (\alpha_1 \wedge \cdots \wedge \alpha_s) \wedge \alpha_{s+1}$이므로 $s$개에서 $s + 1$개로 넘어간다.

**(3)** $k = 0$이면 모두 같은 실수이다. $k \ge 1$이면 두 변의 $v_1, \dots, v_k$에서의 값이 모두 $\gamma(S(Tv_1), \dots, S(Tv_k))$이다. $T$가 항등함수이면 $Tv_p = v_p$이다.

**(4)** $k \ge 1$이고 $I$, $J$가 진술과 같다고 하자. [[matrix-of-a-linear-map|선형사상의 행렬]]의 정의에 의해 $Te_{j_q}$는 $[T]$의 $j_q$번째 열이고, 그 $i_p$번째 값은 $t_{i_p, j_q}$이다. 따라서 $dx_I$의 정의에 의해
$$
\begin{aligned}
&(T^*dx_I)(e_{j_1}, \dots, e_{j_k}) \\
&\quad = dx_I(Te_{j_1}, \dots, Te_{j_k}) \\
&\quad = \det[T]_{I,J}
\end{aligned}
$$
이다. (1)의 (i)에 의해 $T^*dx_I \in \operatorname{Alt}^k(\mathbb{R}^m)$이므로 [[basis-of-alternating-forms|교대형식의 기저]]의 (4)에서 둘째 등식을 얻는다. 첫째 등식은 $k = 1$, $I = \{i\}$인 경우이다. 이때 $J = \{j\}$이고 $[T]_{I,J}$는 성분이 $t_{i,j}$ 하나인 행렬이라 [[determinant|행렬식]]의 (2)에 의해 그 행렬식은 $t_{i,j}$이다.

**(5)** (1)의 (i)에 의해 $T^*\alpha \in \operatorname{Alt}^n(\mathbb{R}^n)$이다. 교대형식의 기저의 (6)을 $\alpha$와 열 $Te_1, \dots, Te_n$에 쓰면, 이 벡터들을 열로 하는 행렬이 $[T]$이므로
$$
\begin{aligned}
&(T^*\alpha)(e_1, \dots, e_n) \\
&\quad = \alpha(Te_1, \dots, Te_n) \\
&\quad = \det[T] \cdot \alpha(e_1, \dots, e_n)
\end{aligned}
$$
이다. $\mathscr{P}_n(\{1, \dots, n\})$의 원소는 $\{1, \dots, n\}$ 하나이므로, 교대형식의 기저의 (3)에 의해 $T^*\alpha$와 $\det[T]\,\alpha$는 같다.

**(6)** $k > \dim \operatorname{Ran} T$이면 $k \ge 1$이다. $v_1, \dots, v_k \in \mathbb{R}^m$이면 $Tv_1, \dots, Tv_k$는 $\operatorname{Ran} T$의 원소이다. [[independent-and-spanning-bounds|일차독립인 열과 생성하는 열의 길이]]의 (1)에 의해 이 열은 벡터공간 $\operatorname{Ran} T$에서 일차종속이고, $\operatorname{Ran} T$의 연산은 $\mathbb{R}^n$의 연산을 제한한 것이므로 $\mathbb{R}^n$에서도 일차종속이다. [[alternating-form|교대형식]]의 (5)의 (iii)에 의해 $\alpha(Tv_1, \dots, Tv_k) = 0$이다. [[rank-and-nullity|계수와 퇴화차수]]의 (2)에 의해 $\dim \operatorname{Ran} T \le m$이므로 $k > m$이면 앞의 경우에 든다.
:::

## 예시와 반례

:::example[평면에서 공간으로 가는 사상으로 당기기]
$T : \mathbb{R}^2 \to \mathbb{R}^3$이 $T(x_1, x_2) = (x_1 + x_2,\ 2x_2,\ x_1 - x_2)$라 합시다. (4)에 의해 $T^*dx_2 = 2\,dx_2$, $T^*dx_3 = dx_1 - dx_2$이고, (2)에 의해
$$
\begin{aligned}
&T^*(dx_2 \wedge dx_3) \\
&\quad = 2\,dx_2 \wedge (dx_1 - dx_2) \\
&\quad = -2\,dx_1 \wedge dx_2
\end{aligned}
$$
입니다. $[T]$의 둘째 행 $(0, 2)$와 셋째 행 $(1, -1)$로 만든 행렬식도 $0 \cdot (-1) - 2 \cdot 1 = -2$입니다.
:::

:::example[두 좌표를 맞바꾸는 사상]
$T : \mathbb{R}^2 \to \mathbb{R}^2$가 $T(x_1, x_2) = (x_2, x_1)$이면 $T^*dx_1 = dx_2$, $T^*dx_2 = dx_1$입니다. 따라서 $T^*(dx_1 \wedge dx_2) = dx_2 \wedge dx_1 = -dx_1 \wedge dx_2$이고, $\det[T] = -1$이므로 (5)와 맞습니다. 넓이의 크기는 그대로이고 부호가 바뀝니다.
:::

:::counterexample[당기는 순서를 바꾼 경우]
$\mathbb{R}^2$에서 $S(x_1, x_2) = (x_1, 0)$, $T(x_1, x_2) = (x_2, x_1)$이고 $\gamma = dx_1$이라 합시다. $S \circ T$는 $(x_1, x_2)$를 $(x_2, 0)$으로 보내므로 $(S \circ T)^*\gamma = dx_2$입니다. (3)의 순서대로 하면 $S^*\gamma = dx_1$이고 $T^*dx_1 = dx_2$라 맞습니다. 순서를 바꾸어 $T$로 먼저 당기면 $T^*\gamma = dx_2$이고 $S^*dx_2 = 0$이라 다른 답이 나옵니다.
:::

## 확인 질문

:::check[동형사상으로 당길 때]
$T : \mathbb{R}^n \to \mathbb{R}^n$이 동형사상이고 $T^*\alpha = 0$이면 $\alpha = 0$입니까? 동형사상이 아니면 어떻습니까?

**답.** 동형사상이면 그렇습니다. $S = T^{-1}$이라 하면 (3)에 의해 $S^*(T^*\alpha) = (T \circ S)^*\alpha = \alpha$이고, $T^*\alpha = 0$이면 왼쪽이 $0$입니다. 동형사상이 아니면 그렇지 않을 수 있습니다. $n = 1$이고 $T$가 영사상이면 $T^*dx_1 = 0$이지만 $dx_1 \ne 0$입니다.
:::

:::check[직선에서 당긴 2-교대형식]
$T : \mathbb{R}^1 \to \mathbb{R}^3$이 선형사상이고 $\alpha \in \operatorname{Alt}^2(\mathbb{R}^3)$이면 $T^*\alpha$는 무엇입니까? $\alpha$가 $0$-교대형식 $5$이면 어떻습니까?

**답.** 앞의 것은 $2 > 1$이므로 (6)에 의해 $0$입니다. 뒤의 것은 정의에 의해 $5$입니다.
:::
