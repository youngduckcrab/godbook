---
title: 1-교대형식의 쐐기곱과 행렬식
title_en: Wedge Products of Linear Forms and Determinants
aliases: [선형 범함수의 쐐기곱, 1-교대형식의 곱, wedge product of linear forms, wedge product of covectors]
kind: theorem
field: linear-algebra
msc: ["15A75"]
level: undergrad
summary: 1-교대형식 k개를 차례로 쐐기곱한 것의 벡터 k개에서의 값은, 형식마다 벡터마다의 값을 늘어놓은 k × k 행렬의 행렬식이다. 그래서 곱의 순서를 바꾸면 치환의 부호가 붙고, 곱이 0 인 것은 정확히 k개의 형식이 일차종속일 때이다.
requires: [number-of-elements-is-unique, real-function-space, finite-sum-of-vectors, linear-map, linear-map-determined-by-basis, linear-independence, standard-basis, extension-to-a-basis, matrix, minor-matrix, transpose, determinant, determinant-of-transpose, cofactor-expansion, symmetric-group, sign-of-a-permutation, mathematical-induction, increasing-listing-of-finite-set, number-of-subsets-of-given-size, sum-over-a-finite-set, alternating-form, basis-of-alternating-forms, wedge-product, wedge-product-properties]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "3. Tensors, 2절 Alternating Tensors, Exercise 6, p.20, Exercise 8, 10, p.21"
    checked: original
    note: "연습문제 10 이 (1)이다. 출처는 곱의 값이 det A 임을 보이라 하고, A 는 (i, j) 성분이 α_i(v_j) 인 k × k 행렬이다. 연습문제 8 은 쌍대기저의 곱 φ^{i_1} ∧ ⋯ ∧ φ^{i_k} 의 기저 벡터에서의 값이 두 번호열이 짝치환으로 옮겨지면 +1, 홀치환이면 −1, 서로의 치환이 아니면 0 이라는 것이고, (3)을 dx_i 들에 쓰고 표준기저에서 계산한 값과 같다. 연습문제 6 은 같은 곱을 텐서곱의 교대화로 쓴다. p.21 은 φ^I 를 크기순으로 놓은 φ^i 들의 곱으로 정의하고, 이 사이트는 dx_I 를 행렬식으로 정의했으므로 (2)가 두 정의가 같음을 말한다."
  - ref: chen-napkin
    loc: "Differential forms 장, Differential forms 절, tex/diffgeo/forms.tex:291–327"
    checked: original
    note: "출처는 1-형식들의 곱의 값을 (1)의 행렬식으로 정의한다(291–308행). 310–327행은 ℝ³ 의 2-형식 하나의 두 벡터에서의 값을 2 × 2 행렬식 둘로 계산하는 예이고, 예시 '두 1-교대형식의 곱의 값'의 둘째 계산과 방법이 같다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$과 $k$는 자연수이고 $\xi_1, \dots, \xi_k \in \operatorname{Alt}^1(\mathbb{R}^n)$이다. $\operatorname{Alt}^k(\mathbb{R}^n)$은 [[alternating-form|교대형식]]의 것이고, $\operatorname{Alt}^1(\mathbb{R}^n)$은 선형사상 $\mathbb{R}^n \to \mathbb{R}$ 전체의 벡터공간이다. $\mathscr{P}_k(A)$와 $dx_I$, $dx_i$는 [[basis-of-alternating-forms|교대형식의 기저]], 여러 형식의 쐐기곱 $\xi_1 \wedge \cdots \wedge \xi_k$는 [[wedge-product-properties|쐐기곱의 성질]]의 것이다($k = 1$이면 $\xi_1$이다). $(p, q)$ 성분이 $c_{p,q}$인 $k \times k$ [[matrix|행렬]]을 $[c_{p,q}]$로 쓴다.

다음이 성립한다.

1. (행렬식) 모든 $v_1, \dots, v_k \in \mathbb{R}^n$에서
   $$
   \begin{aligned}
   &(\xi_1 \wedge \cdots \wedge \xi_k)(v_1, \dots, v_k) \\
   &\quad = \det[\xi_p(v_q)]
   \end{aligned}
   $$
   이다.
2. ($dx_i$의 곱) $I \in \mathscr{P}_k(\{1, \dots, n\})$의 크기순 나열이 $i_1 < \cdots < i_k$이면
   $$
   dx_{i_1} \wedge \cdots \wedge dx_{i_k} = dx_I
   $$
   이다. 특히 $dx_1 \wedge \cdots \wedge dx_n$의 $v_1, \dots, v_n$에서의 값은 $q$번째 열이 $v_q$인 $n \times n$ 행렬의 행렬식이다.
3. (순서와 부호)
   - (i) 모든 $\sigma \in S_k$에서
     $$
     \begin{aligned}
     &\xi_{\sigma(1)} \wedge \cdots \wedge \xi_{\sigma(k)} \\
     &\quad = \operatorname{sgn}\sigma \cdot \xi_1 \wedge \cdots \wedge \xi_k
     \end{aligned}
     $$
     이다. $S_k$는 [[symmetric-group|대칭군]], $\operatorname{sgn}$은 [[sign-of-a-permutation|치환의 부호]]의 것이다.
   - (ii) $p \ne q$인 어떤 $p$, $q$에서 $\xi_p = \xi_q$이면 $\xi_1 \wedge \cdots \wedge \xi_k = 0$이다.
4. (계수) $I$의 크기순 나열을 $i_1 < \cdots < i_k$라 하면
   $$
   \begin{aligned}
   &\xi_1 \wedge \cdots \wedge \xi_k \\
   &\ = \sum_{I \in \mathscr{P}_k(\{1, \dots, n\})} \det[\xi_p(e_{i_q})]\,dx_I
   \end{aligned}
   $$
   이다. $k > n$이면 오른쪽은 항이 없는 합, 곧 영함수이다. $k = n$이면
   $$
   \begin{aligned}
   &\xi_1 \wedge \cdots \wedge \xi_n \\
   &\quad = \det[\xi_p(e_q)]\,dx_1 \wedge \cdots \wedge dx_n
   \end{aligned}
   $$
   이다.
5. (일차종속) $\xi_1 \wedge \cdots \wedge \xi_k = 0$인 것은 정확히 $\operatorname{Alt}^1(\mathbb{R}^n)$의 벡터의 열 $\xi_1, \dots, \xi_k$가 [[linear-independence|일차종속]]일 때이다.
:::

:::english
Let $n$ and $k$ be natural numbers and $\xi_1, \dots, \xi_k \in \operatorname{Alt}^1(\mathbb{R}^n)$, that is, linear maps $\mathbb{R}^n \to \mathbb{R}$. Write $[c_{p,q}]$ for the $k \times k$ matrix with $(p, q)$ entry $c_{p,q}$. (1) The value of $\xi_1 \wedge \cdots \wedge \xi_k$ at $v_1, \dots, v_k$ is $\det[\xi_p(v_q)]$. (2) If $I$ is a $k$-element subset of $\{1, \dots, n\}$ with elements $i_1 < \cdots < i_k$, then $dx_{i_1} \wedge \cdots \wedge dx_{i_k} = dx_I$. In particular the value of $dx_1 \wedge \cdots \wedge dx_n$ at $v_1, \dots, v_n$ is the determinant of the matrix with columns $v_1, \dots, v_n$. (3) (i) For $\sigma \in S_k$, the product $\xi_{\sigma(1)} \wedge \cdots \wedge \xi_{\sigma(k)}$ is $\operatorname{sgn}\sigma$ times $\xi_1 \wedge \cdots \wedge \xi_k$. (ii) If $\xi_p = \xi_q$ for some $p \ne q$, then $\xi_1 \wedge \cdots \wedge \xi_k = 0$. (4) The coefficient of $dx_I$ in $\xi_1 \wedge \cdots \wedge \xi_k$ is $\det[\xi_p(e_{i_q})]$, where $i_1 < \cdots < i_k$ are the elements of $I$. If $k > n$, the product is $0$; if $k = n$, it is $\det[\xi_p(e_q)]$ times $dx_1 \wedge \cdots \wedge dx_n$. (5) $\xi_1 \wedge \cdots \wedge \xi_k = 0$ if and only if the sequence $\xi_1, \dots, \xi_k$ is linearly dependent in $\operatorname{Alt}^1(\mathbb{R}^n)$.
:::

## 직관

$1$-교대형식 하나는 벡터를 재는 자 하나입니다. 자 $k$개로 벡터 $k$개를 재면 수가 $k \times k$개 나오고, 이것을 행렬로 늘어놓을 수 있습니다. 행은 자, 열은 벡터입니다. 쐐기곱의 값은 이 행렬의 행렬식입니다. 다르게 말하면, 벡터 $v$를 $(\xi_1(v), \dots, \xi_k(v)) \in \mathbb{R}^k$로 옮긴 뒤 $\mathbb{R}^k$에서 부호 있는 부피를 잰 것입니다.

행렬식은 열에 대해서도 행에 대해서도 같은 성질을 갖습니다. 열에 대한 성질은 벡터를 바꿀 때의 성질이고, 행에 대한 성질은 형식을 바꿀 때의 성질입니다. 그래서 형식의 순서를 바꾸면 부호가 붙고, 형식들이 일차종속이면 곱이 $0$입니다. 거꾸로 일차독립이면 곱이 $0$이 아니라는 것은 형식을 더 보태 $n$개로 만들면 보입니다. $n$개를 모두 곱한 것이 $0$이 아니면 그 앞부분의 곱도 $0$일 수 없습니다.

## 증명

:::idea
(1)은 $k$에 대한 귀납이다. $\xi_1$과 나머지의 곱으로 묶으면 쐐기곱의 공식이 첫째 행에 대한 여인수 전개와 같은 식이 된다. (2)–(4)는 (1)과 행렬식의 성질이다. (5)는 행의 일차종속과 행렬식의 관계를 쓰고, 일차독립인 경우는 기저로 늘려 $k = n$으로 옮긴다.
:::

:::hint
$\xi_1 \wedge (\xi_2 \wedge \cdots \wedge \xi_k)$의 값을 [[wedge-product|쐐기곱]]의 (6)의 (ii)로 써 본다. 지운 열이 행렬에서는 무엇을 지운 것인가?
:::

:::hint
$\xi_1, \dots, \xi_n$이 $\operatorname{Alt}^1(\mathbb{R}^n)$의 기저이면 행렬 $[\xi_p(e_q)]$의 행들은 일차독립인가?
:::

:::proof
**(1)** $k$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $k = 1$이면 $1 \times 1$ 행렬의 행렬식은 그 성분이므로([[determinant|행렬식]]의 (2)) 양변이 $\xi_1(v_1)$이다. $k \ge 2$이고 $1$-교대형식 $k - 1$개의 곱에 대해 성립한다고 하자. $\beta = \xi_2 \wedge \cdots \wedge \xi_k$라 하면 [[wedge-product-properties|쐐기곱의 성질]]의 (5)에 의해 $\xi_1 \wedge \cdots \wedge \xi_k = \xi_1 \wedge \beta$이고, [[wedge-product|쐐기곱]]의 (6)의 (ii)에 의해 그 값은
$$
\begin{aligned}
&\sum_{q=1}^{k} (-1)^{q-1}\,\xi_1(v_q) \\
&\qquad \cdot \beta(v_1, \dots, \widehat{v_q}, \dots, v_k)
\end{aligned}
$$
이다. $M = [\xi_p(v_q)]$라 하자. $v_1, \dots, v_k$에서 $q$번째 항을 지운 열의 $l$번째 항은 [[minor-matrix|소행렬]]의 $s_q$로 쓰면 $v_{s_q(l)}$이고, 귀납 가정에 의해 $\beta(v_1, \dots, \widehat{v_q}, \dots, v_k)$는 $(p, l)$ 성분이 $\xi_{p+1}(v_{s_q(l)})$인 $(k - 1) \times (k - 1)$ 행렬의 행렬식이다. $s_1(p) = p + 1$이므로 이 행렬은 $M$의 $(1, q)$ 소행렬 $M^{(1,q)}$이다. $(-1)^{q-1} = (-1)^{1+q}$이므로 위의 합은
$$
\sum_{q=1}^{k} \xi_1(v_q)\,(-1)^{1+q} \det M^{(1,q)}
$$
이고, 이것은 [[cofactor-expansion|여인수 전개]]의 (2)에서 첫째 행에 대한 전개이므로 $\det M$이다.

**(2)** $dx_{i_p}(v_q)$는 $v_q$의 $i_p$번째 값이다([[basis-of-alternating-forms|교대형식의 기저]]의 (1)). (1)에 의해 왼쪽의 값은 $(p, q)$ 성분이 $v_q$의 $i_p$번째 값인 행렬의 행렬식이고, 이것이 $dx_I(v_1, \dots, v_k)$의 정의이다. $I = \{1, \dots, n\}$이면 $i_p = p$이므로 그 행렬의 $q$번째 열은 $v_q$이다.

**(3)** $v_1, \dots, v_k \in \mathbb{R}^n$을 정하고 $p \in \{1, \dots, k\}$마다 $w_p = (\xi_p(v_1), \dots, \xi_p(v_k)) \in \mathbb{R}^k$라 하자. $p$번째 열이 $w_p$인 $k \times k$ 행렬은 $[\xi_p(v_q)]$의 [[transpose|전치행렬]]이므로, [[determinant-of-transpose|전치행렬의 행렬식]]의 (1)과 이 정리의 (1)에 의해
$$
\begin{aligned}
&(\xi_1 \wedge \cdots \wedge \xi_k)(v_1, \dots, v_k) \\
&\quad = \delta(w_1, \dots, w_k)
\end{aligned}
$$
이다. 여기서 $\delta$는 $\mathbb{R}^k$ 위의 $k$-교대형식 $dx_{\{1, \dots, k\}}$이다. 같은 까닭으로 $(\xi_{\sigma(1)} \wedge \cdots \wedge \xi_{\sigma(k)})(v_1, \dots, v_k) = \delta(w_{\sigma(1)}, \dots, w_{\sigma(k)})$이다. [[alternating-form|교대형식]]의 (4)에 의해 이것은 $\operatorname{sgn}\sigma \cdot \delta(w_1, \dots, w_k)$이므로 (i)이 성립한다. $\xi_p = \xi_q$이면 $w_p = w_q$이고 $\delta$가 교대형식이므로 (ii)가 성립한다.

**(4)** 쐐기곱의 (2)에 의해 $\xi_1 \wedge \cdots \wedge \xi_k \in \operatorname{Alt}^k(\mathbb{R}^n)$이다. (1)에 의해 $e_{i_1}, \dots, e_{i_k}$에서의 값이 $\det[\xi_p(e_{i_q})]$이므로 교대형식의 기저의 (4)에서 첫째 등식을 얻는다. $k = n$이면 $\mathscr{P}_n(\{1, \dots, n\})$의 원소는 $\{1, \dots, n\}$ 하나이고, (2)에 의해 $dx_{\{1, \dots, n\}} = dx_1 \wedge \cdots \wedge dx_n$이다.

**(5)** *일차종속이면 $0$이다.* 모두 $0$은 아닌 실수 $c_1, \dots, c_k$가 있어 $c_1 \xi_1 + \cdots + c_k \xi_k = 0$이라 하자. $v_1, \dots, v_k \in \mathbb{R}^n$이면 모든 $q$에서 $c_1 \xi_1(v_q) + \cdots + c_k \xi_k(v_q) = 0$이므로 행렬 $[\xi_p(v_q)]$의 행들은 일차종속이다. 전치행렬의 행렬식의 (8)에 의해 $\det[\xi_p(v_q)] = 0$이고, (1)에 의해 곱은 영함수이다.

*일차독립이면 $0$이 아니다.* $j$를 $\{j\}$로 보내는 함수는 $\{1, \dots, n\}$에서 $\mathscr{P}_1(\{1, \dots, n\})$으로의 전단사이므로 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 $C(n, 1) = n$이고, 교대형식의 기저의 (5)에 의해 $\dim \operatorname{Alt}^1(\mathbb{R}^n) = n$이다. $\xi_1, \dots, \xi_k$가 일차독립이라 하자. [[extension-to-a-basis|일차독립인 열을 기저로 늘리기]]의 (2)에 의해 $k \le n$이고, $\xi_{k+1}, \dots, \xi_n$을 덧붙여 $\xi_1, \dots, \xi_n$이 $\operatorname{Alt}^1(\mathbb{R}^n)$의 기저가 되게 할 수 있다($k = n$이면 덧붙이지 않는다).

행렬 $N = [\xi_p(e_q)]$의 행들은 일차독립이다. 실수 $c_1, \dots, c_n$에 대하여 모든 $q$에서 $c_1 \xi_1(e_q) + \cdots + c_n \xi_n(e_q) = 0$이면, 선형사상 $c_1 \xi_1 + \cdots + c_n \xi_n$은 [[standard-basis|표준기저]]의 모든 벡터에서 값이 $0$이므로 [[linear-map-determined-by-basis|기저 위의 값으로 정해지는 선형사상]]의 (1)에 의해 영사상이고, 따라서 $c_1 = \cdots = c_n = 0$이기 때문이다. 전치행렬의 행렬식의 (8)에 의해 $\det N \ne 0$이고, (1)에 의해 $\xi_1 \wedge \cdots \wedge \xi_n$은 $e_1, \dots, e_n$에서 $0$이 아닌 값을 갖는다. $k = n$이면 증명이 끝난다. $k < n$이면 쐐기곱의 성질의 (5)에 의해
$$
\begin{aligned}
&(\xi_1 \wedge \cdots \wedge \xi_k) \\
&\qquad \wedge (\xi_{k+1} \wedge \cdots \wedge \xi_n) \\
&\quad = \xi_1 \wedge \cdots \wedge \xi_n \ne 0
\end{aligned}
$$
이다. 쐐기곱의 (4)에 의해 $0$과의 쐐기곱은 $0$이므로 $\xi_1 \wedge \cdots \wedge \xi_k \ne 0$이다.
:::

## 예시와 반례

:::example[두 1-교대형식의 곱의 값]
$\mathbb{R}^3$에서 $\xi_1 = dx_1 + 2\,dx_2$, $\xi_2 = dx_2 - dx_3$이고 $v = (1, 0, 2)$, $w = (3, 1, 1)$이라 합시다. $\xi_1(v) = 1$, $\xi_1(w) = 5$, $\xi_2(v) = -2$, $\xi_2(w) = 0$이므로 (1)에 의해
$$
\begin{aligned}
(\xi_1 \wedge \xi_2)(v, w) &= 1 \cdot 0 - 5 \cdot (-2) \\
&= 10
\end{aligned}
$$
입니다. (4)로도 계산해 봅시다. 계수를 구하면 $\xi_1 \wedge \xi_2 = dx_{\{1, 2\}} - dx_{\{1, 3\}} - 2\,dx_{\{2, 3\}}$입니다. 세 형식의 값은 차례로 $1$, $-5$, $-2$이고 $1 + 5 + 4 = 10$입니다.
:::

:::example[크기순이 아닌 곱]
$\mathbb{R}^4$에서 $dx_4 \wedge dx_1 \wedge dx_3$은 $dx_1 \wedge dx_3 \wedge dx_4$의 순서를 바꾼 것입니다. $4$를 $3$과 맞바꾸고 다시 $1$과 맞바꾸면 크기순이 되므로 부호가 두 번 바뀌고, (3)과 (2)에 의해 $dx_4 \wedge dx_1 \wedge dx_3 = dx_{\{1, 3, 4\}}$입니다. $dx_4 \wedge dx_3 \wedge dx_1$은 한 번만 맞바꾸면 크기순이 되므로 $-dx_{\{1, 3, 4\}}$입니다.
:::

:::counterexample[1-교대형식의 곱이 아닌 2-교대형식]
$\mathbb{R}^4$의 $\omega = dx_1 \wedge dx_2 + dx_3 \wedge dx_4$는 어떤 $\xi, \eta \in \operatorname{Alt}^1(\mathbb{R}^4)$로도 $\xi \wedge \eta$로 쓸 수 없습니다. $\omega = \xi \wedge \eta$이면 $\omega \wedge \omega = \xi \wedge \eta \wedge \xi \wedge \eta$이고, 같은 형식이 두 번 나오므로 (3)의 (ii)에 의해 $0$입니다. 그런데 [[wedge-product-properties|쐐기곱의 성질]]의 (4)에 의해 $\omega \wedge \omega \ne 0$입니다. (5)는 $1$-교대형식의 곱에 관한 판정이고, 모든 $k$-교대형식이 그런 곱 하나인 것은 아닙니다.
:::

## 확인 질문

:::check[차례로 뺀 세 형식]
$\mathbb{R}^3$에서 $(dx_1 - dx_2) \wedge (dx_2 - dx_3) \wedge (dx_3 - dx_1)$은 무엇입니까?

**답.** $0$입니다. 세 형식을 더하면 $0$이므로 일차종속이고, (5)를 쓰면 됩니다.
:::

:::check[형식이 하나이거나 너무 많을 때]
$k = 1$일 때와 $k > n$일 때 (5)는 각각 무엇을 말합니까?

**답.** $k = 1$이면 "$\xi_1 = 0$인 것은 정확히 길이 $1$인 열 $\xi_1$이 일차종속일 때"라는 말입니다. $k > n$이면 양쪽이 모두 늘 성립합니다. $\operatorname{Alt}^k(\mathbb{R}^n) = \{0\}$이라 곱은 $0$이고, $\operatorname{Alt}^1(\mathbb{R}^n)$은 $n$차원이라 $n$개보다 많은 형식은 일차종속입니다.
:::
