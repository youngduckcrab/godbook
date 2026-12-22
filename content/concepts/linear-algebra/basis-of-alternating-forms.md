---
title: 교대형식의 기저
title_en: Basis of the Space of Alternating Forms
aliases: [dx_I, 기본 교대형식, basis of alternating forms, elementary alternating forms, dimension of the space of alternating forms]
kind: theorem
field: linear-algebra
msc: ["15A75", "15A15"]
level: undergrad
summary: 번호 k개를 고르면, 벡터 k개에서 그 번호의 성분만 뽑아 만든 행렬의 행렬식이 교대형식이 된다. 이 형식들은 ℝⁿ 위의 k-교대형식 전체의 기저이고, 계수는 표준기저 벡터에서의 값이다. 따라서 차원은 이항계수 C(n, k) 이고, k = n 이면 행렬식의 상수배뿐이다.
requires: [finite-set, real-function-space, finite-sum-of-vectors, linear-map, subspace, basis, standard-basis, dimension, matrix, determinant, determinant-of-transpose, symmetric-group, injective-surjective-bijective, set-operations, number-of-elements-is-unique, subset-of-finite-set, increasing-listing-of-finite-set, number-of-subsets-of-given-size, binomial-coefficient, sum-over-a-finite-set, mathematical-induction, alternating-form]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "3. Tensors, 2절 Alternating Tensors, p.21; Exercise 7, 8, 9, 10, p.21; 1. Forms on Rn, 1절 What is a form?, p.4"
    checked: original
    note: "출처는 φ^I = φ^{i_1} ∧ ⋯ ∧ φ^{i_k} (번호는 크기순) 들이 Λ^k(V*) 의 기저이고 차원이 n!/(k!(n − k)!) 이라고, dx^i 들의 쐐기곱에서 얻은 결과를 옮겨 적는다. (2)와 (4)는 연습문제 8 과 9 에 있다. 연습문제 8 은 번호의 두 열이 서로의 치환이면 ±1, 아니면 0 이라는 꼴이고, 연습문제 9 는 α_I = α(b_{i_1}, …, b_{i_k}) 로 두면 α = Σ α_Iφ^I 라는 것이다. 이 항목은 쐐기곱 대신 행렬식으로 dx_I 를 정의한다. 두 정의를 잇는 식은 출처의 연습문제 10 이다. 예시 '공간의 두 벡터에서 좌표평면마다 뽑은 값'은 연습문제 7 이 묻는 세 좌표평면으로의 정사영과 같은 세 수를 계산한다. 1장 1절은 I 가 빈 열이면 dx^I = 1 로 두고, 번호를 크기순으로 적은 dx^I 만 쓰는 것이 보통이라고 적는다."
  - ref: chen-napkin
    loc: "Differential forms 장, Differential forms 절, tex/diffgeo/forms.tex:275–327"
    checked: original
    note: "출처는 k-형식을 Σ_I f_I de_I 꼴로 적고 기저의 원소가 C(n, k)개라고 한다(275–287행). V 위의 선형함수들의 쐐기곱을 벡터에서 계산한 값은 행렬식으로 정의한다(291–308행). 정의의 dx_I 는 그 정의에서 선형함수를 좌표로 둔 것이다. 310–327행의 예는 ℝ³ 의 2-형식을 두 벡터에서 2 × 2 행렬식으로 계산한다. 예시 '공간의 두 벡터에서 좌표평면마다 뽑은 값'도 같은 종류의 계산이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수, $k$는 $0$ 이상인 정수이고, $\operatorname{Alt}^k(\mathbb{R}^n)$과 $k$-교대형식은 [[alternating-form|교대형식]]의 것이다. $e_1, \dots, e_n$은 $\mathbb{R}^n$의 [[standard-basis|표준기저]]이다. 유한집합 $A$에 대하여 $\mathscr{P}_k(A)$는 $A$의 부분집합 가운데 원소가 $k$개인 것 전체의 집합이고([[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]), $C(n, k)$는 [[binomial-coefficient|이항계수]]이다. $\sum_{x \in A}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다.

**고른 열.** $m$이 $0$ 이상인 정수, $v_1, \dots, v_m$이 $\mathbb{R}^n$의 벡터의 열이고 $J \in \mathscr{P}_k(\{1, \dots, m\})$이라 하자. $k \ge 1$이면 $J$의 [[increasing-listing-of-finite-set|크기순 나열]]을 $j_1 < \cdots < j_k$로 쓰고, 열 $v_{j_1}, \dots, v_{j_k}$를 $v_J$로 쓴다. $k = 0$, 곧 $J = \emptyset$이면 $v_J$는 빈 열이다. $\alpha \in \operatorname{Alt}^k(\mathbb{R}^n)$에 대하여
$$
\alpha(v_J) = \alpha(v_{j_1}, \dots, v_{j_k})
$$
로 쓰고, $k = 0$이면 $\alpha(v_\emptyset)$은 실수 $\alpha$이다. 특히 $I \in \mathscr{P}_k(\{1, \dots, n\})$이면 $e_I$는 열 $e_{i_1}, \dots, e_{i_k}$이다.

**형식 $dx_I$.** $I \in \mathscr{P}_k(\{1, \dots, n\})$이라 하자. $k \ge 1$이면 $I$의 크기순 나열을 $i_1 < \cdots < i_k$로 쓰고, $v_1, \dots, v_k \in \mathbb{R}^n$에 대하여
$$
dx_I(v_1, \dots, v_k)
$$
를 $(p, q)$ 성분이 $v_q$의 $i_p$번째 값인 $k \times k$ [[matrix|행렬]]의 [[determinant|행렬식]]으로 정한다. $k = 0$이면 $dx_\emptyset = 1$로 정한다. $i \in \{1, \dots, n\}$에 대하여 $dx_{\{i\}}$를 $dx_i$로 쓴다.

실수 $a_I$가 $I \in \mathscr{P}_k(\{1, \dots, n\})$마다 하나씩 정해져 있으면 $\sum_I a_I\,dx_I$는 이 합의 각 항을 $v_1, \dots, v_k$에서 계산해 더한 값
$$
\sum_{I \in \mathscr{P}_k(\{1, \dots, n\})} a_I\,dx_I(v_1, \dots, v_k)
$$
를 값으로 하는 함수이고, $k = 0$이면 실수 $a_\emptyset$이다. $k > n$이면 $\mathscr{P}_k(\{1, \dots, n\}) = \emptyset$이므로 이 함수는 영함수이다.

다음이 성립한다.

1. (교대형식) $I \in \mathscr{P}_k(\{1, \dots, n\})$이면 $dx_I \in \operatorname{Alt}^k(\mathbb{R}^n)$이다. 특히 모든 $x \in \mathbb{R}^n$에서 $dx_i(x) = x_i$이다.
2. (표준기저에서의 값) $I, J \in \mathscr{P}_k(\{1, \dots, n\})$에 대하여 $dx_I(e_J)$는 $I = J$이면 $1$, $I \ne J$이면 $0$이다.
3. (값으로 정하기) $\alpha, \beta \in \operatorname{Alt}^k(\mathbb{R}^n)$이고 모든 $I \in \mathscr{P}_k(\{1, \dots, n\})$에서 $\alpha(e_I) = \beta(e_I)$이면 $\alpha = \beta$이다.
4. (계수) $\alpha \in \operatorname{Alt}^k(\mathbb{R}^n)$이면
   $$
   \alpha = \sum_{I \in \mathscr{P}_k(\{1, \dots, n\})} \alpha(e_I)\,dx_I
   $$
   이다. 거꾸로 $I$마다 실수 $a_I$가 정해져 있으면 $\alpha = \sum_I a_I\,dx_I$는 $\operatorname{Alt}^k(\mathbb{R}^n)$의 원소이고 모든 $I$에서 $a_I = \alpha(e_I)$이다.
5. (기저와 차원) $N = C(n, k)$이고 $h : \{1, \dots, N\} \to \mathscr{P}_k(\{1, \dots, n\})$이 [[injective-surjective-bijective|전단사]]이면 열 $dx_{h(1)}, \dots, dx_{h(N)}$은 $\operatorname{Alt}^k(\mathbb{R}^n)$의 [[basis|기저]]이다. 따라서 $\dim \operatorname{Alt}^k(\mathbb{R}^n) = C(n, k)$이다.
6. ($k = n$) $\alpha \in \operatorname{Alt}^n(\mathbb{R}^n)$이면 모든 $v_1, \dots, v_n \in \mathbb{R}^n$에서
   $$
   \begin{aligned}
   &\alpha(v_1, \dots, v_n) \\
   &\quad = \alpha(e_1, \dots, e_n) \\
   &\qquad \cdot \det[v_1 \; \cdots \; v_n]
   \end{aligned}
   $$
   이다. $[v_1 \; \cdots \; v_n]$은 $q$번째 열이 $v_q$인 $n \times n$ 행렬이다.
:::

:::english
Let $n$ be a natural number and $k \ge 0$ an integer, let $e_1, \dots, e_n$ be the standard basis of $\mathbb{R}^n$, and let $\mathscr{P}_k(A)$ be the set of $k$-element subsets of $A$. For a sequence $v_1, \dots, v_m$ in $\mathbb{R}^n$ and $J = \{j_1 < \cdots < j_k\} \in \mathscr{P}_k(\{1, \dots, m\})$ let $v_J$ be the sequence $v_{j_1}, \dots, v_{j_k}$, and write $\alpha(v_J) = \alpha(v_{j_1}, \dots, v_{j_k})$ for $\alpha \in \operatorname{Alt}^k(\mathbb{R}^n)$; for $k = 0$, $\alpha(v_\emptyset)$ is the real number $\alpha$. For $I = \{i_1 < \cdots < i_k\} \in \mathscr{P}_k(\{1, \dots, n\})$ with $k \ge 1$ let $dx_I(v_1, \dots, v_k)$ be the determinant of the $k \times k$ matrix whose $(p, q)$ entry is the $i_p$th value of $v_q$; put $dx_\emptyset = 1$ and $dx_i = dx_{\{i\}}$. For real numbers $a_I$ the function $\sum_I a_I\,dx_I$ is defined by adding the values; it is the number $a_\emptyset$ if $k = 0$ and the zero function if $k > n$. (1) $dx_I \in \operatorname{Alt}^k(\mathbb{R}^n)$; in particular $dx_i(x) = x_i$. (2) $dx_I(e_J)$ is $1$ if $I = J$ and $0$ if $I \ne J$. (3) If $\alpha, \beta \in \operatorname{Alt}^k(\mathbb{R}^n)$ satisfy $\alpha(e_I) = \beta(e_I)$ for all $I$, then $\alpha = \beta$. (4) $\alpha = \sum_I \alpha(e_I)\,dx_I$ for every $\alpha \in \operatorname{Alt}^k(\mathbb{R}^n)$; conversely $\alpha = \sum_I a_I\,dx_I$ is in $\operatorname{Alt}^k(\mathbb{R}^n)$ and $a_I = \alpha(e_I)$ for all $I$. (5) If $N = C(n, k)$ and $h : \{1, \dots, N\} \to \mathscr{P}_k(\{1, \dots, n\})$ is a bijection, then $dx_{h(1)}, \dots, dx_{h(N)}$ is a basis of $\operatorname{Alt}^k(\mathbb{R}^n)$; hence $\dim \operatorname{Alt}^k(\mathbb{R}^n) = C(n, k)$. (6) If $\alpha \in \operatorname{Alt}^n(\mathbb{R}^n)$, then $\alpha(v_1, \dots, v_n) = \alpha(e_1, \dots, e_n) \det[v_1 \; \cdots \; v_n]$ for all $v_1, \dots, v_n$, where $[v_1 \; \cdots \; v_n]$ is the matrix with columns $v_1, \dots, v_n$.
:::

## 직관

선형사상은 기저에서의 값만 알면 정해집니다. 교대형식도 자리마다 선형이므로 표준기저 벡터를 $k$개 늘어놓은 열에서의 값만 알면 됩니다. 게다가 같은 벡터가 두 번 나오면 $0$이고, 순서를 바꾸면 부호만 바뀝니다. 그래서 정말로 알아야 하는 것은 서로 다른 번호 $k$개를 크기순으로 적은 열 $e_I$에서의 값뿐입니다. 번호를 고르는 방법이 $C(n, k)$가지라서 차원이 $C(n, k)$가 됩니다.

$dx_I$는 이 값 가운데 하나만 $1$이고 나머지는 $0$인 형식입니다. 벡터 $k$개에서 번호가 $I$에 속하는 성분만 남기고, 그렇게 줄인 $k$차원 벡터들의 행렬식을 계산합니다. $k = 2$이면 두 벡터를 좌표평면 하나로 내려 그 그림자의 부호 있는 넓이를 재는 셈입니다. (4)는 모든 교대형식이 이런 측정에 가중치를 주어 더한 것이라는 말입니다.

## 증명

:::idea
행렬식이 열마다 선형이고 같은 두 열에서 $0$이라는 것이 (1)이다. (3)은 두 형식의 차를 자리마다 표준기저로 펼쳐, 표준기저 벡터의 열에서의 값만 남긴다. 나머지는 (2)와 (3)으로 양변의 $e_J$에서의 값을 견주면 된다.
:::

:::hint
$I \ne J$이고 두 집합의 원소의 개수가 같으면 $J$에 속하고 $I$에 속하지 않는 번호 $j$가 있다. $e_j$에서 $I$의 성분만 뽑으면 무엇이 되는가?
:::

:::hint
(3)에서는 "$r$보다 뒤에 있는 자리의 벡터가 모두 표준기저 벡터이면 값이 $0$이다"를 $r = 0$부터 $r = k$까지 차례로 보인다.
:::

:::proof
**(1)** $k = 0$이면 $dx_\emptyset = 1$은 실수이다. $k \ge 1$이라 하자. 정의의 행렬의 $q$번째 열은 $v_q$에서 $i_1, \dots, i_k$번째 값을 차례로 뽑은 $\mathbb{R}^k$의 벡터이다. $v_q$가 $c x + d y$($c$, $d$는 실수)이면 이 열은 $x$와 $y$에서 뽑은 벡터의 같은 일차결합이고 다른 열은 그대로이므로, [[determinant-of-transpose|전치행렬의 행렬식]]의 (3)에 의해 $dx_I$는 자리마다 선형이다. 서로 다른 두 자리의 벡터가 같으면 두 열이 같으므로 같은 항목의 (4)에 의해 값이 $0$이다. $k = 1$이고 $I = \{i\}$이면 $1 \times 1$ 행렬의 행렬식은 그 성분이므로([[determinant|행렬식]]의 (2)) $dx_i(x) = x_i$이다.

**(2)** $k = 0$이면 $I = J = \emptyset$이고 $dx_\emptyset(e_\emptyset) = 1$이다. $k \ge 1$이라 하자. $I = J$이면 정의의 행렬의 $(p, q)$ 성분은 $e_{i_q}$의 $i_p$번째 값이고, 이것은 $p = q$이면 $1$, 아니면 $0$이다. 곧 행렬은 $I_k$이고 행렬식은 $1$이다.

$I \ne J$라 하자. $J \subseteq I$이면 $|J| = |I|$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $J = I$가 되어 어긋난다. 따라서 $J$에 속하고 $I$에 속하지 않는 $j = j_q$가 있다. 모든 $p$에서 $i_p \ne j$이므로 $e_j$의 $i_p$번째 값은 $0$이고, 행렬의 $q$번째 열은 영벡터이다. 전치행렬의 행렬식의 (5)의 (a)에 의해 값은 $0$이다.

**(3)** $\gamma = \alpha - \beta$라 하면 교대형식의 (1)에 의해 $\gamma \in \operatorname{Alt}^k(\mathbb{R}^n)$이고 모든 $I$에서 $\gamma(e_I) = 0$이다. $k = 0$이면 $\gamma = \gamma(e_\emptyset) = 0$이다. $k \ge 1$이라 하자.

먼저 $j_1, \dots, j_k \in \{1, \dots, n\}$이면 $\gamma(e_{j_1}, \dots, e_{j_k}) = 0$이라는 것을 보인다. 번호 가운데 같은 것이 있으면 교대형식의 둘째 조건이다. 모두 서로 다르면 $J = \{j_1, \dots, j_k\}$는 원소가 $k$개이고, $s$에서의 값이 $j_s$인 함수 $f : \{1, \dots, k\} \to J$는 전단사이다. $u$가 $J$의 크기순 나열이고 $\sigma = u^{-1} \circ f$이면 $\sigma \in S_k$이고 $j_s = u(\sigma(s))$이다. 따라서 교대형식의 (4)를 열 $e_J$에 쓰면
$$
\begin{aligned}
&\gamma(e_{j_1}, \dots, e_{j_k}) \\
&\quad = \operatorname{sgn}\sigma \cdot \gamma(e_J) = 0
\end{aligned}
$$
이다.

이제 $0 \le r \le k$인 $r$에 대하여, $r$보다 뒤에 있는 모든 자리의 벡터가 표준기저의 벡터이면 $\gamma(v_1, \dots, v_k) = 0$이라는 것을 $r$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $r = 0$은 방금 보였다. $r < k$이고 $r$에서 성립한다고 하자. $r + 1$보다 뒤에 있는 자리의 벡터가 모두 표준기저의 벡터이면, $v_{r+1} = x_1 e_1 + \cdots + x_n e_n$을 넣고 [[linear-map|선형사상]]의 (T5)로 펼친 값은 $r + 1$번째 자리를 $e_j$로 바꾼 값들의 일차결합이다. 그 값은 귀납 가정에 의해 모두 $0$이다. $r = k$이면 $\gamma$가 영함수라는 말이고, 따라서 $\alpha = \beta$이다.

**(4)** 둘째 주장부터 보인다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (ii)와 표준기저의 (1)에 의해 $\sum_I a_I\,dx_I$는 $\mathscr{P}_k(\{1, \dots, n\})$을 아무렇게나 늘어놓아 만든 $\operatorname{Alt}^k(\mathbb{R}^n)$의 벡터의 유한 합이므로 $\operatorname{Alt}^k(\mathbb{R}^n)$에 속한다($k = 0$이면 실수이다). $J \in \mathscr{P}_k(\{1, \dots, n\})$이면 (2)에 의해 $I \ne J$인 항은 $e_J$에서 $0$이므로, 유한집합 위의 합의 (5)의 (ii)와 (1)의 (iii)에 의해
$$
\sum_I a_I\,dx_I(e_J) = a_J
$$
이다. 첫 주장을 보이자. $a_I = \alpha(e_I)$로 두면 양변은 $\operatorname{Alt}^k(\mathbb{R}^n)$의 원소이고 방금 계산한 것에 의해 모든 $e_J$에서 값이 같으므로 (3)에 의해 같다.

**(5)** [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 $|\mathscr{P}_k(\{1, \dots, n\})| = N$이다. $b_1, \dots, b_N$이 실수의 열이면 $a_{h(s)} = b_s$로 두었을 때 일차결합 $b_1\,dx_{h(1)} + \cdots + b_N\,dx_{h(N)}$은 $\sum_I a_I\,dx_I$이다. (4)에 의해 모든 $\alpha \in \operatorname{Alt}^k(\mathbb{R}^n)$은 이 꼴이고 계수는 $\alpha$로 정해지므로, 이 열은 [[basis|기저]]이다. $N = 0$이면 (4)는 $\operatorname{Alt}^k(\mathbb{R}^n) = \{0\}$이라는 말이고 빈 열이 기저이다. $|\mathscr{P}_k(\{1, \dots, n\})| = N$이므로 그런 $h$가 있고, [[dimension|차원]]의 (2)에 의해 차원은 $N$이다.

**(6)** $\{1, \dots, n\}$의 부분집합 가운데 원소가 $n$개인 것은 $I = \{1, \dots, n\}$뿐이다(유한집합의 부분집합의 (2)). $i_p = p$이므로 $dx_I(v_1, \dots, v_n)$은 $(p, q)$ 성분이 $v_q$의 $p$번째 값인 행렬, 곧 $[v_1 \; \cdots \; v_n]$의 행렬식이다. (4)에 의해 $\alpha = \alpha(e_1, \dots, e_n)\,dx_I$이다.
:::

## 예시와 반례

:::example[공간의 두 벡터에서 좌표평면마다 뽑은 값]
$n = 3$, $k = 2$이고 $v = (1, 2, -1)$, $w = (3, 0, 4)$라 합시다.
$$
\begin{aligned}
dx_{\{1, 2\}}(v, w) &= \det\begin{pmatrix} 1 & 3 \\ 2 & 0 \end{pmatrix} = -6, \\
dx_{\{1, 3\}}(v, w) &= \det\begin{pmatrix} 1 & 3 \\ -1 & 4 \end{pmatrix} = 7, \\
dx_{\{2, 3\}}(v, w) &= \det\begin{pmatrix} 2 & 0 \\ -1 & 4 \end{pmatrix} = 8
\end{aligned}
$$
입니다. $\alpha = 2\,dx_{\{1, 2\}} - dx_{\{2, 3\}}$이면 $\alpha(v, w) = -12 - 8 = -20$입니다.
:::

:::example[값에서 계수 읽기]
$n = 3$에서 $\alpha(x, y) = (x_1 + x_2)(y_2 - y_3) - (x_2 - x_3)(y_1 + y_2)$라 합시다. $\alpha$는 자리마다 선형이고 $x = y$이면 $0$이므로 $\operatorname{Alt}^2(\mathbb{R}^3)$에 속합니다. 계수는 표준기저에서의 값입니다. $\alpha(e_1, e_2) = 1$, $\alpha(e_1, e_3) = -1$, $\alpha(e_2, e_3) = -1$이므로
$$
\begin{aligned}
\alpha &= dx_{\{1, 2\}} - dx_{\{1, 3\}} \\
&\quad - dx_{\{2, 3\}}
\end{aligned}
$$
입니다.
:::

:::example[n = 4일 때의 차원]
$k = 0, 1, 2, 3, 4$에서 $\dim \operatorname{Alt}^k(\mathbb{R}^4)$는 차례로 $1, 4, 6, 4, 1$이고 $k \ge 5$이면 $0$입니다. $k = 2$일 때의 기저는 $\{1, 2\}$, $\{1, 3\}$, $\{1, 4\}$, $\{2, 3\}$, $\{2, 4\}$, $\{3, 4\}$에 해당하는 여섯 형식입니다.
:::

:::counterexample[(3)에서 교대라는 가정을 뺀 함수]
$n = 2$에서 $\alpha(x, y) = x_1 y_1$과 영함수는 모두 자리마다 선형이고, $\alpha(e_1, e_2) = 0$이므로 $e_{\{1, 2\}}$에서 값이 같습니다. 그러나 $\alpha(e_1, e_1) = 1$이므로 두 함수는 다릅니다. $\alpha$가 교대형식이 아니라서 크기순으로 고른 번호에서의 값만으로는 정해지지 않습니다.
:::

## 확인 질문

:::check[행렬식의 배수]
$\alpha \in \operatorname{Alt}^2(\mathbb{R}^2)$이고 $\alpha((1, 1), (1, -1)) = 6$입니다. $\alpha((2, 0), (5, 3))$은 얼마입니까?

**답.** (6)에 의해 $\alpha(v, w) = c \det[v \; w]$인 실수 $c$가 있습니다. $\det[(1, 1) \; (1, -1)] = -1 - 1 = -2$이므로 $c = -3$입니다. $\det[(2, 0) \; (5, 3)] = 6$이므로 답은 $-18$입니다.
:::

:::check[크기순이 아닌 번호]
$n = 4$에서 $dx_{\{1, 2, 4\}}(e_4, e_1, e_2)$는 얼마입니까?

**답.** $e_4, e_1, e_2$는 $e_1, e_2, e_4$에서 항을 두 번 맞바꾸어 얻습니다. $dx_{\{1, 2, 4\}}(e_1, e_2, e_4) = 1$이므로 답은 $(-1)^2 = 1$입니다.
:::
