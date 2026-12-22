---
title: 교대형식
title_en: Alternating Forms
aliases: [교대 k-형식, 교대 다중선형 함수, alternating form, alternating k-form, alternating tensor, alternating multilinear map]
kind: definition
field: linear-algebra
msc: ["15A75"]
level: undergrad
summary: ℝⁿ 의 벡터 k개를 받아 실수를 내는 함수가 자리마다 선형이고, 서로 다른 두 자리에 같은 벡터가 들어가면 값이 0 일 때 교대형식이라 한다. 두 자리를 맞바꾸면 부호가 바뀌고, 일차종속인 벡터들에서는 값이 0 이다. 그래서 k 가 n 보다 크면 영함수뿐이다.
requires: [finite-set, real-function-space, finite-sum-of-vectors, linear-map, linear-maps-form-a-vector-space, subspace, linear-combination-and-span, linear-independence, linear-dependence-criterion, dimension, independent-and-spanning-bounds, symmetric-group, cycle-permutation, finite-product-in-a-group, product-of-transpositions, sign-of-a-permutation, mathematical-induction]
sources:
  - ref: sadun-differential-forms
    loc: "3. Tensors, 2절 Alternating Tensors, p.19, Exercise 7, p.21; 1. Forms on Rn, 1절 What is a form?, p.4"
    checked: original
    note: "출처는 벡터공간 V 위의 k-텐서 α 가 모든 치환 σ 에서 α(v_{σ1}, …, v_{σk}) = sign(σ)α(v_1, …, v_k) 일 때 alternating 이라 하고, 그 전체를 Λ^k(V*) 로 쓰며 Λ^1(V*) = V*, Λ^0(V*) = ℝ 라고 적는다. 이 항목은 V = ℝⁿ 에서 서로 다른 두 자리의 벡터가 같으면 0 이라는 조건을 정의로 삼고 출처의 조건을 (4)로 얻는다. 거꾸로 출처의 조건에서 이 정의가 나오는 것은 확인 질문 '부호가 바뀌는 것으로 정의해도 되는가'와 같은 계산이다. 1장 1절은 ℝ³ 에 차수가 3보다 큰 형식은 0 뿐이라고 적는다. (5)의 (iv)에서 n = 3 인 경우이다. 예시 '공간에서 두 좌표만 보는 형식'의 α 는 연습문제 7 의 β, 곧 두 벡터를 x-z 평면으로 정사영해 만든 평행사변형의 부호 있는 넓이와 같은 형식이다."
  - ref: chen-napkin
    loc: "Differential forms 장, Digression: ⋀^k(V^∨) versus (⋀^k(V))^∨ 절, tex/diffgeo/forms.tex:465–617"
    checked: original
    note: "출처는 ⋀^k(V) 의 쌍대공간의 원소가 벡터 k개를 받아 실수를 내는 함수로 읽힌다고 적고(475–480행), 이웃한 두 성분을 맞바꾸면 전체의 부호가 바뀌는 텐서를 alternating tensor 라 부른다(560–561행). 이 항목은 텐서곱을 거치지 않고 함수로 바로 정의한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$은 [[real-function-space|실숫값 함수의 공간]]의 것이다. $k$는 $0$ 이상인 정수이다. $\mathbb{R}^n$의 벡터의 열은 [[finite-sum-of-vectors|벡터의 유한 합]]의 것이다. $k \ge 2$이면 $(\mathbb{R}^n)^k$는 길이 $k$인 $\mathbb{R}^n$의 벡터의 열 전체의 집합이고, $(\mathbb{R}^n)^1$은 $\mathbb{R}^n$ 자신으로 정한다. 함수 $\alpha : (\mathbb{R}^n)^k \to \mathbb{R}$의 열 $v_1, \dots, v_k$에서의 값을 $\alpha(v_1, \dots, v_k)$로 쓴다($k = 1$이면 $\alpha(v_1)$이다).

**자리마다 선형.** $k \ge 1$이라 하자. 함수 $\alpha : (\mathbb{R}^n)^k \to \mathbb{R}$가 **자리마다 선형**(multilinear)이라는 것은, 모든 $p \in \{1, \dots, k\}$에서 $p$번째가 아닌 자리의 벡터를 어떻게 정해 두어도, $p$번째 자리에 $x$를 넣은 값을 $x \in \mathbb{R}^n$에서의 값으로 하는 함수 $\mathbb{R}^n \to \mathbb{R}$가 [[linear-map|선형사상]]이라는 뜻이다.

**교대형식.** $k \ge 1$일 때 $\alpha : (\mathbb{R}^n)^k \to \mathbb{R}$가 $\mathbb{R}^n$ 위의 **$k$-교대형식**(alternating $k$-form)인 것은 정확히 다음 두 조건이 모두 성립할 때이다.

- $\alpha$는 자리마다 선형이다.
- $p \ne q$인 어떤 $p, q \in \{1, \dots, k\}$에서 $v_p = v_q$인 모든 열 $v_1, \dots, v_k$에서 $\alpha(v_1, \dots, v_k) = 0$이다.

$0$-교대형식은 실수이다. $\mathbb{R}^n$ 위의 $k$-교대형식 전체의 집합을 $\operatorname{Alt}^k(\mathbb{R}^n)$으로 쓴다. 따라서 $\operatorname{Alt}^0(\mathbb{R}^n) = \mathbb{R}$이다.

다음이 성립한다. (2)–(5)에서 $k \ge 1$이고, (3)–(5)에서 $\alpha \in \operatorname{Alt}^k(\mathbb{R}^n)$이며 $v_1, \dots, v_k \in \mathbb{R}^n$이다. $S_k$는 [[symmetric-group|대칭군]], $\operatorname{sgn}$은 [[sign-of-a-permutation|치환의 부호]]의 것이다.

1. (벡터공간) $k \ge 1$이면 $\operatorname{Alt}^k(\mathbb{R}^n)$은 $(\mathbb{R}^n)^k$ 위의 실숫값 함수 전체의 벡터공간의 [[subspace|부분공간]]이다. 따라서 모든 $k \ge 0$에서 $\operatorname{Alt}^k(\mathbb{R}^n)$은 값의 합과 실수배로 벡터공간이고, $k \ge 1$이면 그 영벡터는 영함수이다. 영벡터를 $0$으로 쓴다.
2. (이웃한 두 자리) 자리마다 선형인 함수 $\alpha : (\mathbb{R}^n)^k \to \mathbb{R}$가 있고, $1 \le q \le k - 1$인 모든 $q$와 $v_q = v_{q+1}$인 모든 열에서 $\alpha(v_1, \dots, v_k) = 0$이면, $\alpha$는 $k$-교대형식이다.
3. (맞바꾸기) $p, q \in \{1, \dots, k\}$이고 $p \ne q$이면, $v_1, \dots, v_k$에서 $p$번째 항과 $q$번째 항을 맞바꾼 열에서의 $\alpha$의 값은 $-\alpha(v_1, \dots, v_k)$이다.
4. (치환) 모든 $\sigma \in S_k$에서
   $$
   \begin{aligned}
   &\alpha(v_{\sigma(1)}, \dots, v_{\sigma(k)}) \\
   &\quad = \operatorname{sgn}\sigma \cdot \alpha(v_1, \dots, v_k)
   \end{aligned}
   $$
   이다.
5. (일차종속)
   - (i) 어떤 $p$에서 $v_p = 0$이면 $\alpha(v_1, \dots, v_k) = 0$이다.
   - (ii) $p \ne q$이고 $c$가 실수이면, $p$번째 항을 $v_p + c v_q$로 바꾼 열에서의 $\alpha$의 값은 $\alpha(v_1, \dots, v_k)$이다.
   - (iii) 열 $v_1, \dots, v_k$가 [[linear-independence|일차종속]]이면 $\alpha(v_1, \dots, v_k) = 0$이다.
   - (iv) $k > n$이면 $\operatorname{Alt}^k(\mathbb{R}^n) = \{0\}$이다.
6. (한 자리) $\operatorname{Alt}^1(\mathbb{R}^n)$은 선형사상 $\mathbb{R}^n \to \mathbb{R}$ 전체의 벡터공간 $L(\mathbb{R}^n, \mathbb{R})$([[linear-maps-form-a-vector-space|선형사상의 공간]])이다.
:::

:::english
Let $n$ be a natural number and $k \ge 0$ an integer. For $k \ge 2$ let $(\mathbb{R}^n)^k$ be the set of sequences of $k$ vectors of $\mathbb{R}^n$, and let $(\mathbb{R}^n)^1$ be $\mathbb{R}^n$ itself. For $k \ge 1$ a function $\alpha : (\mathbb{R}^n)^k \to \mathbb{R}$ is **multilinear** if, for every $p$ and every choice of the vectors in the other places, it is a linear map of the vector in the $p$th place. For $k \ge 1$ an **alternating $k$-form** on $\mathbb{R}^n$ is a multilinear $\alpha$ such that $\alpha(v_1, \dots, v_k) = 0$ whenever $v_p = v_q$ for some $p \ne q$. An alternating $0$-form is a real number. The set of alternating $k$-forms is written $\operatorname{Alt}^k(\mathbb{R}^n)$, so $\operatorname{Alt}^0(\mathbb{R}^n) = \mathbb{R}$. In (2)–(5) let $k \ge 1$, and in (3)–(5) let $\alpha \in \operatorname{Alt}^k(\mathbb{R}^n)$. (1) For $k \ge 1$, $\operatorname{Alt}^k(\mathbb{R}^n)$ is a subspace of the vector space of all real-valued functions on $(\mathbb{R}^n)^k$; hence for all $k \ge 0$ it is a vector space, whose zero vector (the zero function if $k \ge 1$) is written $0$. (2) If $\alpha$ is multilinear and vanishes whenever $v_q = v_{q+1}$ for some $q$ with $1 \le q \le k - 1$, then $\alpha$ is an alternating $k$-form. (3) Interchanging the vectors in two different places changes the sign of the value of $\alpha$. (4) $\alpha(v_{\sigma(1)}, \dots, v_{\sigma(k)}) = \operatorname{sgn}\sigma \cdot \alpha(v_1, \dots, v_k)$ for all $\sigma \in S_k$. (5) (i) $\alpha(v_1, \dots, v_k) = 0$ if some $v_p = 0$. (ii) Replacing $v_p$ by $v_p + c v_q$ with $q \ne p$ does not change the value. (iii) $\alpha(v_1, \dots, v_k) = 0$ if $v_1, \dots, v_k$ is linearly dependent. (iv) If $k > n$, then $\operatorname{Alt}^k(\mathbb{R}^n) = \{0\}$. (6) $\operatorname{Alt}^1(\mathbb{R}^n)$ is the vector space $L(\mathbb{R}^n, \mathbb{R})$ of linear maps $\mathbb{R}^n \to \mathbb{R}$.
:::

## 직관

평면에서 두 벡터 $v$, $w$가 만드는 평행사변형의 넓이에 부호를 붙인 수를 생각해 봅시다. $v$를 두 배로 늘리면 두 배가 되고, $v$ 자리에 두 벡터의 합을 넣으면 각각의 값을 더한 것이 됩니다. $v$와 $w$가 같으면 평행사변형이 납작해져 $0$입니다. 교대형식의 두 조건은 이 성질을 벡터가 $k$개일 때로 옮긴 것입니다.

두 조건을 합치면 (3)이 나옵니다. 두 자리에 똑같이 $v + w$를 넣으면 값이 $0$인데, 자리마다 펼치면 $\alpha(v, w) + \alpha(w, v)$만 남기 때문입니다. 넓이에 부호를 붙이면 순서가 부호를 정하게 되는 까닭이 이것입니다.

일차종속인 벡터 $k$개는 $k$차원의 부피를 만들지 못합니다. (5)의 (iii)이 그 말이고, $n$차원 공간에는 일차독립인 벡터가 $n$개까지만 있으므로 $k > n$이면 영함수만 남습니다.

이름이 비슷한 것으로 [[symmetric-and-alternating-tensors|대칭 텐서와 교대 텐서]]의 $\wedge^2 V$가 있습니다. 그것은 복소 벡터공간의 텐서곱 $V \otimes V$의 부분공간이고, 이 항목의 $\operatorname{Alt}^2(\mathbb{R}^n)$은 실수 벡터 두 개를 받는 함수의 집합이라 서로 다른 대상입니다.

## 증명

:::idea
이웃한 두 자리에 같은 벡터 $x + y$를 넣어 펼치면 맞바꿀 때 부호가 바뀐다는 것을 얻는다. 떨어져 있는 두 자리는 이웃한 자리를 거듭 맞바꾸어 붙인다. 치환은 호환의 곱이므로 한 번에 두 자리씩 맞바꾸면 된다. 일차종속이면 한 벡터를 나머지로 펼친다.
:::

:::hint
$\alpha(\dots, x + y, x + y, \dots) = 0$의 왼쪽을 자리마다 펼치면 항이 네 개 나온다. 그 가운데 어느 둘이 $0$인가?
:::

:::hint
$\sigma$의 길이 $r$인 호환의 열에 대한 귀납법을 쓴다. 열 $v$를 함수 $\{1, \dots, k\} \to \mathbb{R}^n$으로 보면 $v_{\sigma(1)}, \dots, v_{\sigma(k)}$는 합성 $v \circ \sigma$이다.
:::

:::proof
**(1)** $k \ge 1$이라 하자. $(\mathbb{R}^n)^k$ 위의 실숫값 함수 전체는 [[real-function-space|실숫값 함수의 공간]]의 (1)에 의해 벡터공간이고 영벡터는 영함수이다. 영함수는 두 조건을 만족한다. $\alpha$, $\beta$가 두 조건을 만족하고 $c$가 실수라 하자. 한 자리만 움직이는 함수로 보면 $\alpha + \beta$와 $c\alpha$는 선형사상의 합과 실수배이므로 [[linear-maps-form-a-vector-space|선형사상의 공간]]의 (1)에 의해 선형사상이고, 두 자리의 벡터가 같은 열에서의 값은 $0 + 0 = 0$과 $c \cdot 0 = 0$이다. 따라서 [[subspace|부분공간]]의 (S1)–(S3)이 성립하고, 그 (P1)에 의해 $\operatorname{Alt}^k(\mathbb{R}^n)$은 벡터공간이다. $k = 0$이면 $\operatorname{Alt}^0(\mathbb{R}^n) = \mathbb{R}$이고 이것은 실숫값 함수의 공간의 (2)에 의해 벡터공간이다.

**(2)** $k = 1$이면 서로 다른 두 자리가 없으므로 둘째 조건은 저절로 성립한다. $k \ge 2$라 하자. 먼저 이웃한 두 자리 $q$, $q + 1$의 벡터를 맞바꾸면 부호가 바뀐다는 것을 보인다. 나머지 자리의 벡터를 정해 두고, $q$번째와 $q + 1$번째 자리에 $x$, $y$를 넣은 값을 $g(x, y)$로 쓰자. 가정에 의해 모든 $z$에서 $g(z, z) = 0$이므로
$$
\begin{aligned}
0 &= g(x + y, x + y) \\
&= g(x, x) + g(x, y) \\
&\quad + g(y, x) + g(y, y) \\
&= g(x, y) + g(y, x)
\end{aligned}
$$
이고, 따라서 $g(y, x) = -g(x, y)$이다.

이제 $1 \le p < q \le k$이고 $v_p = v_q$인 열에서 $\alpha$의 값이 $0$이라는 것을 $q - p$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $q - p = 1$이면 가정이다. $q - p \ge 2$이고 차가 $q - p - 1$일 때 성립한다고 하자. $q - 1$번째 항과 $q$번째 항을 맞바꾼 열은 $p$번째 항과 $q - 1$번째 항이 같으므로, 귀납 가정에 의해 그 열에서의 값은 $0$이다. 방금 보인 것에 의해 원래 열에서의 값은 그 값에 $-1$을 곱한 것이므로 역시 $0$이다.

**(3)** $p$번째와 $q$번째 자리에 $x$, $y$를 넣은 값을 $g(x, y)$로 쓰면 교대형식의 둘째 조건에 의해 모든 $z$에서 $g(z, z) = 0$이다. 그래서 (2)의 첫 계산을 그대로 되풀이하면 $g(y, x) = -g(x, y)$이다.

**(4)** 열 $v_1, \dots, v_k$를 함수 $v : \{1, \dots, k\} \to \mathbb{R}^n$으로 보고 $\alpha(v_1, \dots, v_k)$를 $\alpha(v)$로 줄여 쓰자. 그러면 왼쪽은 $\alpha(v \circ \sigma)$이다. $\sigma$가 길이 $r \ge 0$인 [[cycle-permutation|호환]]의 열의 곱이면 모든 $v$에서 $\alpha(v \circ \sigma) = (-1)^r \alpha(v)$라는 것을 $r$에 대한 귀납법으로 보인다. $r = 0$이면 $\sigma$는 항등치환이고 두 값이 같다. $\sigma = \tau_1 \cdots \tau_{r+1}$이고 $\pi = \tau_1 \cdots \tau_r$이라 하면 [[finite-product-in-a-group|군의 유한 곱]]의 (2)에 의해 $\sigma = \pi \tau_{r+1} = \pi \circ \tau_{r+1}$이므로
$$
v \circ \sigma = (v \circ \pi) \circ \tau_{r+1}
$$
이다. 이것은 열 $v \circ \pi$에서 두 항을 맞바꾼 열이므로, (3)과 귀납 가정에 의해 $\alpha(v \circ \sigma) = -\alpha(v \circ \pi) = (-1)^{r+1}\alpha(v)$이다.

[[product-of-transpositions|호환의 곱으로 나타내기]]의 (2)에 의해 모든 $\sigma \in S_k$는 어떤 길이 $r$인 호환의 열의 곱이다. [[sign-of-a-permutation|치환의 부호]]의 (1)과 (4)에 의해 $\operatorname{sgn}\sigma = (-1)^r$이므로 등식이 성립한다.

**(5)** (i) 선형사상의 영벡터에서의 값은 $0$이다([[linear-map|선형사상]]의 (T1)). (ii) $p$번째 자리의 선형성에 의해 새 값은 원래 값에, $p$번째 항을 $v_q$로 바꾼 열에서의 값의 $c$배를 더한 것이다. 그 열은 $p$번째와 $q$번째 항이 같으므로 더한 값은 $0$이다.

(iii) [[linear-dependence-criterion|일차종속의 판정]]의 (1)에 의해 어떤 $p$에서 $v_p$는 이 열의 $p$번째 항을 지운 열의 [[linear-combination-and-span|일차결합]]이다. $k = 1$이면 $v_1 = 0$이므로 (i)에 의해 값이 $0$이다. $k \ge 2$이면 $p$번째 자리의 선형사상에 선형사상의 (T5)를 써서 $\alpha(v_1, \dots, v_k)$를 $p$번째 항을 다른 자리의 벡터 $v_q$($q \ne p$)로 바꾼 값들의 일차결합으로 펼칠 수 있다. 그 값은 모두 두 자리의 벡터가 같은 열에서의 값이므로 $0$이다.

(iv) $\dim \mathbb{R}^n = n$이므로([[dimension|차원]]의 (4)) $k > n$이면 [[independent-and-spanning-bounds|일차독립인 열과 생성하는 열의 길이]]의 (1)에 의해 길이 $k$인 모든 열은 일차종속이다. (iii)에 의해 모든 $\alpha \in \operatorname{Alt}^k(\mathbb{R}^n)$은 영함수이다.

**(6)** $k = 1$이면 자리마다 선형이라는 것은 $\alpha : \mathbb{R}^n \to \mathbb{R}$가 선형사상이라는 것이고, 서로 다른 두 자리가 없으므로 둘째 조건은 저절로 성립한다. 두 벡터공간의 연산은 모두 값의 합과 실수배이다.
:::

## 예시와 반례

:::example[평면의 두 벡터를 받는 형식]
$x, y \in \mathbb{R}^2$에 대하여 $\alpha(x, y) = 5(x_1 y_2 - x_2 y_1)$로 정하면 $\alpha \in \operatorname{Alt}^2(\mathbb{R}^2)$입니다. $y$를 정해 두면 $x$에 대한 일차식이고 $x$를 정해 두면 $y$에 대한 일차식이며, $x = y$이면 $x_1 x_2 - x_2 x_1 = 0$입니다. $x = (2, 1)$, $y = (1, 3)$이면 $\alpha(x, y) = 5(6 - 1) = 25$이고, 순서를 바꾸면 $\alpha(y, x) = 5(1 - 6) = -25$입니다.
:::

:::example[공간에서 두 좌표만 보는 형식]
$x, y \in \mathbb{R}^3$에 대하여 $\alpha(x, y) = x_1 y_3 - x_3 y_1$로 정하면 $\alpha \in \operatorname{Alt}^2(\mathbb{R}^3)$입니다. 두 벡터가 일차독립이어도 값이 $0$일 수 있습니다. $x = (1, 0, 0)$, $y = (0, 1, 0)$이면 $\alpha(x, y) = 0$입니다. (5)의 (iii)은 일차종속이면 $0$이라는 한쪽 방향만 말합니다.
:::

:::counterexample[자리마다 선형이지만 교대형식이 아닌 표준내적]
$n = 2$에서 $\alpha(x, y) = x_1 y_1 + x_2 y_2$는 자리마다 선형입니다. 그러나 $x = y = (1, 0)$에서 값이 $1$이므로 둘째 조건이 깨지고, 교대형식이 아닙니다.
:::

:::counterexample[같은 두 벡터에서 0이지만 선형이 아닌 함수]
$x, y \in \mathbb{R}^2$에 대하여 $\alpha(x, y) = (x_1 y_2 - x_2 y_1)^2$으로 정하면 $x = y$일 때 $0$입니다. 그러나 $x$를 $2x$로 바꾸면 값이 $4$배가 되므로 자리마다 선형이 아닙니다. 두 벡터를 맞바꾸어도 값이 그대로여서 (3)도 성립하지 않습니다. 예를 들어 $x = (1, 0)$, $y = (0, 1)$이면 두 순서에서 모두 $1$입니다.
:::

:::counterexample[(2)에서 자리마다 선형이라는 가정을 뺀 함수]
$x, y, z \in \mathbb{R}^1$에 대하여 $x = z$이고 $x \ne y$이면 $\alpha(x, y, z) = 1$, 나머지 경우에는 $0$으로 정합시다. $x = y$이거나 $y = z$이면 값은 $0$입니다. 이웃한 두 자리의 조건은 성립하지만 첫째와 셋째 자리가 같은 열에서 값이 $1$일 수 있습니다. 이 함수는 자리마다 선형이 아니어서 (2)를 쓸 수 없습니다.
:::

## 확인 질문

:::check[부호가 바뀌는 것으로 정의해도 되는가]
$\alpha : (\mathbb{R}^n)^2 \to \mathbb{R}$가 자리마다 선형이고 모든 $v$, $w$에서 $\alpha(w, v) = -\alpha(v, w)$라고 합시다. $\alpha$는 교대형식입니까?

**답.** 그렇습니다. $w = v$로 두면 $\alpha(v, v) = -\alpha(v, v)$이므로 $2\alpha(v, v) = 0$이고, 실수에서 $2 \ne 0$이므로 $\alpha(v, v) = 0$입니다.
:::

:::check[이웃한 것끼리 더한 세 벡터]
$\alpha \in \operatorname{Alt}^3(\mathbb{R}^n)$이고 $u, v, w \in \mathbb{R}^n$일 때 $\alpha(u + v, v + w, w + u)$를 $\alpha(u, v, w)$로 나타내 보세요. 더하기를 모두 빼기로 바꾼 $\alpha(u - v, v - w, w - u)$는 얼마입니까?

**답.** 자리마다 펼친 여덟 항 가운데 세 벡터가 모두 다른 것은 $\alpha(u, v, w)$와 $\alpha(v, w, u)$뿐입니다. $v, w, u$는 $u, v, w$에서 두 번 맞바꾸어 얻으므로 둘째 값도 $\alpha(u, v, w)$이고, 답은 $2\alpha(u, v, w)$입니다. 빼기로 바꾸면 세 벡터의 합이 $0$이라 일차종속이므로 (5)의 (iii)에 의해 $0$입니다.
:::
