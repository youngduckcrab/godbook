---
title: 쐐기곱
title_en: Wedge Product
aliases: [웨지곱, 교대형식의 곱, wedge product, exterior product of alternating forms]
kind: definition
field: linear-algebra
msc: ["15A75"]
level: undergrad
summary: k-교대형식과 l-교대형식을 곱해 (k + l)-교대형식을 만드는 곱이다. 벡터 k + l개를 k개와 l개로 나누는 모든 방법에 대해 두 값의 곱을 부호를 붙여 더한다. 부호는 나눈 두 묶음 사이에서 순서가 거꾸로 된 쌍의 개수로 정한다.
requires: [set-operations, finite-set, number-of-elements-is-unique, disjoint-union-count, subset-of-finite-set, injective-surjective-bijective, function-composition, real-function-space, finite-sum-of-vectors, linear-map, power-of-a-real-number, increasing-listing-of-finite-set, number-of-subsets-of-given-size, sum-over-a-finite-set, alternating-form, basis-of-alternating-forms]
sources:
  - ref: sadun-differential-forms
    loc: "3. Tensors, 2절 Alternating Tensors, pp.19–20; 1. Forms on Rn, 1절 What is a form?, pp.4–5; 4. Integration, 2절 Integrals in 2 or More Dimensions, p.29"
    checked: original
    note: "출처는 α ∧ β = C_{k,ℓ}Alt(α ⊗ β) 로 정의한다. Alt 는 k개의 자리의 모든 치환에 부호를 붙여 더하고 k! 로 나눈 것이다(p.19). 상수 C_{k,ℓ} 를 정하는 두 관습을 견주어, 'Most authors, including Spivak' 이 (k + ℓ)!/(k!ℓ!) 을 쓰고 Guillemin 과 Pollack 은 1 을 쓴다고 적으며, 출처 자신은 앞의 것을 쓴다. 앞의 상수를 쓰면 이 항목의 정의와 값이 같다. 치환 (k + ℓ)! 개를 처음 k 자리에 들어가는 번호의 집합 J 로 묶으면 묶음마다 같은 항이 k!ℓ! 개씩 나오기 때문이다. 1장 1절은 dx^i 들의 형식적인 곱에서 I 와 J 가 만나면 dx^I ∧ dx^J = 0 이고, 0-형식과의 곱은 보통의 곱이라고 적는다. (7)과 (5)에 해당한다. 4장 2절은 상수가 1 이면 dx ∧ dy 의 값이 직사각형 넓이의 절반이 된다고 적는다."
  - ref: chen-napkin
    loc: "Differential forms 장, Digression: ⋀^k(V^∨) versus (⋀^k(V))^∨ 절, tex/diffgeo/forms.tex:579–617"
    checked: original
    note: "610–615행은 2-형식 α 와 1-형식 β 에 대해 (α ∧ β) 의 세 벡터에서의 값을 α(v_1 ∧ v_2)β(v_3) − α(v_1 ∧ v_3)β(v_2) + α(v_2 ∧ v_3)β(v_1) 로 적는다. 정의에서 k = 2, l = 1 인 경우이고 (6)의 (iii)이다. 579–592행은 평균을 내는 방식으로 곱을 정하면 e_1^∨ ∧ e_2^∨ 의 (e_1, e_2) 에서의 값이 1/2 이 되어 k! 을 곱해 고쳐야 한다고 적는다. 594–604행은 dx ∧ dy 와 dz 의 표준기저에서의 값이 1 이고 그 곱의 e_1, e_2, e_3 에서의 값이 1 이어야 한다고 적는다. (7)의 (i)에서 I = {1, 2}, J = {3} 인 경우이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이고 $k$, $l$은 $0$ 이상인 정수이다. $\operatorname{Alt}^k(\mathbb{R}^n)$은 [[alternating-form|교대형식]]의 것이고, 부분집합의 집합 $\mathscr{P}_k(A)$, 고른 열 $v_J$, 값 $\alpha(v_J)$, 형식 $dx_I$는 [[basis-of-alternating-forms|교대형식의 기저]]의 것이다. $\sum_{x \in A}$는 [[sum-over-a-finite-set|유한집합 위의 합]]이다.

**역전의 수.** $I$, $J$가 정수의 유한집합일 때
$$
\begin{aligned}
&\operatorname{inv}(I, J) \\
&\quad = \bigl|\{(i, j) \in I \times J : i > j\}\bigr|
\end{aligned}
$$
로 정하고 $I$와 $J$ 사이의 **역전의 수**(number of inversions)라 한다. $I$나 $J$가 공집합이면 $0$이다.

**쐐기곱.** $\alpha \in \operatorname{Alt}^k(\mathbb{R}^n)$, $\beta \in \operatorname{Alt}^l(\mathbb{R}^n)$이고 $m = k + l$이라 하자. $J \subseteq \{1, \dots, m\}$이면 $J^c = \{1, \dots, m\} - J$로 쓴다. $m \ge 1$이면 $\alpha$와 $\beta$의 **쐐기곱**(wedge product) $\alpha \wedge \beta$를, 열 $v_1, \dots, v_m$에서의 값이
$$
\begin{aligned}
&(\alpha \wedge \beta)(v_1, \dots, v_m) \\
&\ = \sum_{J \in \mathscr{P}_k(\{1, \dots, m\})} (-1)^{\operatorname{inv}(J, J^c)} \\
&\qquad\qquad \cdot \alpha(v_J)\,\beta(v_{J^c})
\end{aligned}
$$
인 함수 $(\mathbb{R}^n)^m \to \mathbb{R}$로 정한다. $m = 0$이면 $\alpha \wedge \beta$는 두 실수의 곱 $\alpha\beta$이다.

다음이 성립한다. 아래에서 $\alpha, \alpha' \in \operatorname{Alt}^k(\mathbb{R}^n)$, $\beta, \beta' \in \operatorname{Alt}^l(\mathbb{R}^n)$이고 $c$는 실수이다. 열 $v_1, \dots, v_m$에서 $v_1, \dots, \widehat{v_j}, \dots, v_m$은 $j$번째 항을 지운 열이다. $m = 1$이면 이것은 빈 열이고, $0$-교대형식의 빈 열에서의 값은 그 실수이다.

1. (역전의 수) $I$, $J$, $K$는 정수의 유한집합이다.
   - (i) $I \cap J = \emptyset$이면 $\operatorname{inv}(I, J) + \operatorname{inv}(J, I) = |I|\,|J|$이다.
   - (ii) $I \cap J = \emptyset$이면 $\operatorname{inv}(I \cup J, K) = \operatorname{inv}(I, K) + \operatorname{inv}(J, K)$이고 $\operatorname{inv}(K, I \cup J) = \operatorname{inv}(K, I) + \operatorname{inv}(K, J)$이다.
   - (iii) $I$와 $J$를 포함하는 정수의 집합 $S$ 위의 정숫값 함수 $u$가 순증가이면 $\operatorname{inv}(u(I), u(J)) = \operatorname{inv}(I, J)$이다. $u(I)$, $u(J)$는 상이다.
2. (교대형식) $\alpha \wedge \beta \in \operatorname{Alt}^{k+l}(\mathbb{R}^n)$이다. 따라서 $k + l > n$이면 $\alpha \wedge \beta = 0$이다.
3. (고른 열에서의 값) $m'$이 $0$ 이상인 정수, $v_1, \dots, v_{m'}$이 $\mathbb{R}^n$의 벡터의 열이고 $D \in \mathscr{P}_{k+l}(\{1, \dots, m'\})$이면
   $$
   \begin{aligned}
   &(\alpha \wedge \beta)(v_D) \\
   &\ = \sum_{A \in \mathscr{P}_k(D)} (-1)^{\operatorname{inv}(A, D - A)} \\
   &\qquad\qquad \cdot \alpha(v_A)\,\beta(v_{D - A})
   \end{aligned}
   $$
   이다.
4. (각각에 대해 선형) $(c\alpha + \alpha') \wedge \beta = c(\alpha \wedge \beta) + \alpha' \wedge \beta$이고 $\alpha \wedge (c\beta + \beta') = c(\alpha \wedge \beta) + \alpha \wedge \beta'$이다.
5. ($0$-교대형식과의 곱) $k = 0$이면 $\alpha \wedge \beta$는 실수 $\alpha$와 $\beta$의 실수배 $\alpha\beta$이고, $l = 0$이면 $\alpha \wedge \beta$는 $\beta\alpha$이다.
6. ($1$-교대형식과의 곱)
   - (i) $k = l = 1$이면 $(\alpha \wedge \beta)(v, w) = \alpha(v)\beta(w) - \alpha(w)\beta(v)$이다.
   - (ii) $k = 1$이면
     $$
     \begin{aligned}
     &(\alpha \wedge \beta)(v_1, \dots, v_{l+1}) \\
     &\ = \sum_{j=1}^{l+1} (-1)^{j-1} \alpha(v_j) \\
     &\quad \cdot \beta(v_1, \dots, \widehat{v_j}, \dots, v_{l+1})
     \end{aligned}
     $$
     이다.
   - (iii) $l = 1$이면
     $$
     \begin{aligned}
     &(\alpha \wedge \beta)(v_1, \dots, v_{k+1}) \\
     &\ = \sum_{j=1}^{k+1} (-1)^{k+1-j} \beta(v_j) \\
     &\quad \cdot \alpha(v_1, \dots, \widehat{v_j}, \dots, v_{k+1})
     \end{aligned}
     $$
     이다.
7. ($dx_I$의 곱)
   - (i) $I \in \mathscr{P}_k(\{1, \dots, n\})$, $J \in \mathscr{P}_l(\{1, \dots, n\})$이라 하자. $I \cap J \ne \emptyset$이면 $dx_I \wedge dx_J = 0$이고, $I \cap J = \emptyset$이면
     $$
     \begin{aligned}
     &dx_I \wedge dx_J \\
     &\quad = (-1)^{\operatorname{inv}(I, J)}\,dx_{I \cup J}
     \end{aligned}
     $$
     이다.
   - (ii) $\alpha = \sum_I a_I\,dx_I$, $\beta = \sum_J b_J\,dx_J$이면
     $$
     \begin{aligned}
     &\alpha \wedge \beta \\
     &\ = \sum_{(I, J) \in Q} (-1)^{\operatorname{inv}(I, J)} \\
     &\qquad\qquad \cdot a_I b_J\,dx_{I \cup J}
     \end{aligned}
     $$
     이다. $Q$는 $I \in \mathscr{P}_k(\{1, \dots, n\})$, $J \in \mathscr{P}_l(\{1, \dots, n\})$이고 $I \cap J = \emptyset$인 순서쌍 $(I, J)$ 전체의 집합이고, 오른쪽은 항마다 값을 더한 함수이다.
:::

:::english
Let $n$ be a natural number and $k, l \ge 0$ integers; $v_J$, $\alpha(v_J)$ and $dx_I$ are as in the basis of the space of alternating forms. For finite sets $I$, $J$ of integers let $\operatorname{inv}(I, J)$, the **number of inversions** between $I$ and $J$, be the number of pairs $(i, j) \in I \times J$ with $i > j$. For $\alpha \in \operatorname{Alt}^k(\mathbb{R}^n)$, $\beta \in \operatorname{Alt}^l(\mathbb{R}^n)$ and $m = k + l \ge 1$, the **wedge product** $\alpha \wedge \beta$ is the function on $(\mathbb{R}^n)^m$ whose value at $v_1, \dots, v_m$ is the sum of $(-1)^{\operatorname{inv}(J, J^c)} \alpha(v_J)\,\beta(v_{J^c})$ over all $k$-element subsets $J$ of $\{1, \dots, m\}$, where $J^c = \{1, \dots, m\} - J$. For $m = 0$ it is the product $\alpha\beta$ of two real numbers. A hat marks an omitted term of a sequence. (1) For finite sets $I$, $J$, $K$ of integers: (i) $\operatorname{inv}(I, J) + \operatorname{inv}(J, I) = |I|\,|J|$ if $I \cap J = \emptyset$; (ii) if $I \cap J = \emptyset$, then $\operatorname{inv}(I \cup J, K) = \operatorname{inv}(I, K) + \operatorname{inv}(J, K)$ and $\operatorname{inv}(K, I \cup J) = \operatorname{inv}(K, I) + \operatorname{inv}(K, J)$; (iii) $\operatorname{inv}(u(I), u(J)) = \operatorname{inv}(I, J)$ for a strictly increasing integer-valued function $u$ on a set of integers containing $I$ and $J$. (2) $\alpha \wedge \beta \in \operatorname{Alt}^{k+l}(\mathbb{R}^n)$; hence $\alpha \wedge \beta = 0$ if $k + l > n$. (3) For a sequence $v_1, \dots, v_{m'}$ and $D \in \mathscr{P}_{k+l}(\{1, \dots, m'\})$, $(\alpha \wedge \beta)(v_D)$ is the sum of $(-1)^{\operatorname{inv}(A, D - A)} \alpha(v_A)\,\beta(v_{D - A})$ over $A \in \mathscr{P}_k(D)$. (4) $\alpha \wedge \beta$ is linear in $\alpha$ and in $\beta$. (5) If $k = 0$, then $\alpha \wedge \beta$ is the multiple $\alpha\beta$ of $\beta$ by the real number $\alpha$; if $l = 0$, it is $\beta\alpha$. (6) (i) If $k = l = 1$, then $(\alpha \wedge \beta)(v, w) = \alpha(v)\beta(w) - \alpha(w)\beta(v)$. (ii) If $k = 1$, then $(\alpha \wedge \beta)(v_1, \dots, v_{l+1})$ is the sum over $j = 1, \dots, l + 1$ of $(-1)^{j-1} \alpha(v_j)$ times $\beta(v_1, \dots, \widehat{v_j}, \dots, v_{l+1})$. (iii) If $l = 1$, then $(\alpha \wedge \beta)(v_1, \dots, v_{k+1})$ is the sum over $j = 1, \dots, k + 1$ of $(-1)^{k+1-j} \beta(v_j)$ times $\alpha(v_1, \dots, \widehat{v_j}, \dots, v_{k+1})$. (7) (i) $dx_I \wedge dx_J = 0$ if $I \cap J \ne \emptyset$, and $dx_I \wedge dx_J = (-1)^{\operatorname{inv}(I, J)}\,dx_{I \cup J}$ if $I \cap J = \emptyset$. (ii) If $\alpha = \sum_I a_I\,dx_I$ and $\beta = \sum_J b_J\,dx_J$, then $\alpha \wedge \beta$ is the sum of $(-1)^{\operatorname{inv}(I, J)} a_I b_J\,dx_{I \cup J}$ over the pairs $(I, J)$ with $I \cap J = \emptyset$.
:::

## 직관

벡터 하나를 재는 두 형식 $\alpha$, $\beta$로 벡터 두 개를 재는 형식을 만들고 싶다고 합시다. $\alpha(v)\beta(w)$는 자리마다 선형이지만 $v = w$일 때 $0$이 아닐 수 있습니다. $v$와 $w$를 바꾼 것을 빼서 $\alpha(v)\beta(w) - \alpha(w)\beta(v)$로 두면 $v = w$일 때 $0$이 됩니다. 이것이 (6)의 (i)입니다.

벡터가 $k + l$개이면 그 가운데 $k$개를 $\alpha$에, 나머지 $l$개를 $\beta$에 주는 방법이 여럿입니다. 쐐기곱은 그 방법을 모두 더하되, 순서가 얼마나 흐트러졌는지에 따라 부호를 붙입니다. $\alpha$ 쪽으로 간 번호가 $\beta$ 쪽으로 간 번호보다 큰 쌍이 하나 있을 때마다 부호가 한 번 바뀝니다. 각 묶음 안에서는 원래 순서를 지키므로, 같은 나누기를 두 번 세지 않습니다. 그래서 정의에 계승으로 나누는 수가 없고, $dx_1 \wedge dx_2$의 $(e_1, e_2)$에서의 값이 $1$입니다.

교대형식에는 이 곱을 늘 쐐기곱이라 부릅니다. $\mathbb{R}^3$의 두 벡터로 벡터 하나를 만드는 [[cross-product|외적]]과는 다른 연산이고, 두 단체 복합체를 한 꼭짓점에서 붙인 [[wedge-of-complexes|쐐기]]와도 다른 말입니다. 역전의 수는 [[inversion-code-of-permutation|순열의 역전표]]에서 순열 하나에 대해 세는 수와 생각이 같지만, 여기서는 두 집합 사이에서 셉니다.

## 증명

:::idea
이웃한 두 벡터 $v_q = v_{q+1}$이 같을 때 값이 $0$임을 보이면 된다. $q$와 $q + 1$이 같은 묶음에 들어간 항은 하나하나 $0$이다. 다른 묶음에 들어간 항은 $q$와 $q + 1$의 자리를 바꾼 항과 짝을 지으면, 곱은 같고 역전의 수가 하나 달라서 지워진다. $dx_I$의 곱은 표준기저에서의 값을 견준다.
:::

:::hint
$q \in J$, $q + 1 \notin J$라 하자. $J$에서 $q$를 $q + 1$로 바꾸어도 크기순 나열에서의 자리는 그대로이다. $J$와 $J^c$ 사이의 쌍 가운데 순서가 바뀌는 것은 무엇인가?
:::

:::hint
$(dx_I \wedge dx_J)(e_L)$을 (3)으로 쓰면, $0$이 아닌 항은 $A = I$이고 $L - A = J$인 것뿐이다.
:::

:::proof
$m = k + l$로 둔다.

**(1)** (i) $(i, j) \in I \times J$이면 $i \ne j$이므로 $i > j$와 $j > i$ 가운데 정확히 하나가 성립한다. $i > j$인 쌍은 $\operatorname{inv}(I, J)$개이고, $j > i$인 쌍은 두 좌표를 바꾸는 전단사에 의해 $\operatorname{inv}(J, I)$개이다. 유한집합 위의 합의 (7)에 의해 $|I \times J| = |I|\,|J|$이고, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 등식이 성립한다. (ii) $(I \cup J) \times K$는 서로소인 $I \times K$와 $J \times K$의 합집합이고 $K \times (I \cup J)$도 마찬가지이므로 같은 (1)에서 나온다. (iii) $i, j \in S$에 대하여 $u(i) > u(j)$인 것은 정확히 $i > j$일 때이고 $u$는 단사이므로, $(i, j)$를 $(u(i), u(j))$로 보내는 함수가 두 집합 사이의 전단사이다.

**(3)** $m = 0$이면 $D = \emptyset$이고 양변은 $\alpha\beta$이다. $m \ge 1$이라 하고 $u : \{1, \dots, m\} \to D$를 $D$의 크기순 나열, $w$를 열 $v_D$, 곧 $w_s = v_{u(s)}$인 열이라 하자. $J \in \mathscr{P}_k(\{1, \dots, m\})$이고 $A = u(J)$이면 $D - A = u(J^c)$이다. $J \ne \emptyset$이면 $J$의 크기순 나열에 $u$를 합성한 것은 순증가이고 치역이 $A$이므로 $A$의 [[increasing-listing-of-finite-set|크기순 나열]]이다(그 (1)). 따라서 $\alpha(w_J) = \alpha(v_A)$이고, 같은 까닭으로 $\beta(w_{J^c}) = \beta(v_{D - A})$이다. 공집합이면 두 값은 실수 $\alpha$나 $\beta$ 자신이다. (1)의 (iii)에 의해 $\operatorname{inv}(J, J^c) = \operatorname{inv}(A, D - A)$이다. $J$를 $u(J)$로 보내는 함수는 $\mathscr{P}_k(\{1, \dots, m\})$에서 $\mathscr{P}_k(D)$로의 전단사이므로, 정의의 합을 유한집합 위의 합의 (3)으로 옮기면 등식을 얻는다.

**(5)** $m = 0$이면 정의이다. $k = 0$이고 $l \ge 1$이면 $J$는 $\emptyset$뿐이고 $\operatorname{inv}(\emptyset, J^c) = 0$이며 $v_{J^c}$는 $v_1, \dots, v_l$이므로 값은 $\alpha \cdot \beta(v_1, \dots, v_l)$이다. $l = 0$이고 $k \ge 1$이면 $J$는 $\{1, \dots, k\}$뿐이고 $J^c = \emptyset$이므로 값은 $\alpha(v_1, \dots, v_k) \cdot \beta$이다.

**(4)** 정의의 각 항은 $\beta(v_{J^c})$를 정해 두면 $\alpha(v_J)$에 대한 실수배이고 거꾸로도 그렇다. 따라서 유한집합 위의 합의 (4)의 (i)에서 나온다. $m = 0$이면 실수의 분배법칙이다.

**(2)** $k = 0$이거나 $l = 0$이면 (5)와 [[alternating-form|교대형식]]의 (1)에서 나온다. $k, l \ge 1$이라 하자. 그러면 $m \ge 2$이다.

*자리마다 선형이다.* $p \in \{1, \dots, m\}$이라 하고 다른 자리의 벡터를 정해 두자. $J$마다 $p$는 $J$와 $J^c$ 가운데 정확히 하나에 속한다. $p \in J$이면 $\alpha(v_J)$는 $v_p$에 대해 선형이고 $\beta(v_{J^c})$에는 $v_p$가 나오지 않는다. $p \in J^c$이면 거꾸로이다. 따라서 각 항은 $v_p$에 대해 선형이고, 유한집합 위의 합의 (4)의 (i)에 의해 그 합도 선형이다.

*이웃한 두 벡터가 같으면 $0$이다.* $1 \le q \le m - 1$이고 $v_q = v_{q+1}$이라 하자. $t_J = (-1)^{\operatorname{inv}(J, J^c)} \alpha(v_J)\,\beta(v_{J^c})$로 두고, $\mathscr{P}_k(\{1, \dots, m\})$을 다음 세 부분으로 나눈다. $\mathcal{A}$는 $q$와 $q + 1$이 둘 다 $J$에 속하거나 둘 다 $J^c$에 속하는 $J$, $\mathcal{B}$는 $q \in J$이고 $q + 1 \in J^c$인 $J$, $\mathcal{C}$는 $q \in J^c$이고 $q + 1 \in J$인 $J$ 전체의 집합이다.

$J \in \mathcal{A}$이면 $v_J$나 $v_{J^c}$의 서로 다른 두 자리에 같은 벡터 $v_q = v_{q+1}$이 있으므로 $\alpha(v_J)$나 $\beta(v_{J^c})$가 $0$이고 $t_J = 0$이다.

$\tau$를 $\{1, \dots, m\}$에서 $q$와 $q + 1$을 맞바꾸고 나머지는 그대로 두는 전단사라 하자. $J$를 $\tau(J)$로 보내는 함수는 $\mathcal{B}$에서 $\mathcal{C}$로의 전단사이고 역함수도 같은 식으로 주어진다. $J \in \mathcal{B}$이고 $J' = \tau(J)$라 하자. $J'^c = \tau(J^c)$이다. $\{1, \dots, m\}$의 서로 다른 두 원소 $a < b$에 대하여 $(a, b) \ne (q, q + 1)$이면 $\tau(a) < \tau(b)$이다. $J$는 $q$와 $q + 1$을 함께 품지 않으므로 $\tau$는 $J$ 위에서 순증가이고, $J^c$ 위에서도 순증가이다. 따라서 $J$의 크기순 나열에 $\tau$를 합성한 것이 $J'$의 크기순 나열이고, $J^c$와 $J'^c$도 그렇다. 모든 $a$에서 $v_{\tau(a)} = v_a$이므로 $v_{J'}$과 $v_J$는 같은 열이고 $v_{J'^c}$와 $v_{J^c}$도 같은 열이다.

역전의 수를 견주자. $(i, j)$를 $(\tau(i), \tau(j))$로 보내는 함수는 $J \times J^c$에서 $J' \times J'^c$로의 전단사이다. $(i, j) \ne (q, q + 1)$이면 $i > j$인 것과 $\tau(i) > \tau(j)$인 것이 같다($(i, j) = (q + 1, q)$는 $J \times J^c$에 없다). $(q, q + 1)$은 $J \times J^c$에 속하고 $q < q + 1$이지만 $(\tau(q), \tau(q + 1)) = (q + 1, q)$이다. 따라서
$$
\operatorname{inv}(J', J'^c) = \operatorname{inv}(J, J^c) + 1
$$
이고 $t_{J'} = -t_J$이다. 유한집합 위의 합의 (3)과 (4)의 (i)에 의해 $\mathcal{C}$ 위의 합은 $\mathcal{B}$ 위의 합에 $-1$을 곱한 것이고, (5)의 (i)에 의해 전체 합은
$$
\sum_{J \in \mathcal{A}} t_J + \sum_{J \in \mathcal{B}} t_J - \sum_{J \in \mathcal{B}} t_J = 0
$$
이다. 교대형식의 (2)에 의해 $\alpha \wedge \beta \in \operatorname{Alt}^m(\mathbb{R}^n)$이다. $m > n$일 때의 말은 교대형식의 (5)의 (iv)이다.

**(6)** (ii) $k = 1$이면 $J$는 $j \in \{1, \dots, l + 1\}$에 대한 $\{j\}$이고, $j$를 $\{j\}$로 보내는 함수는 전단사이다. $\operatorname{inv}(\{j\}, \{j\}^c)$는 $j$보다 작은 번호의 개수 $j - 1$이고 $v_{\{j\}^c}$는 $j$번째 항을 지운 열이다. (iii) $l = 1$이면 $J^c = \{j\}$이고 $\operatorname{inv}(\{j\}^c, \{j\})$는 $j$보다 큰 번호의 개수 $k + 1 - j$이다. (i)은 (ii)에서 $l = 1$인 경우이다.

**(7)** (i) (2)에 의해 $dx_I \wedge dx_J \in \operatorname{Alt}^m(\mathbb{R}^n)$이다. $L \in \mathscr{P}_m(\{1, \dots, n\})$이라 하자. (3)을 표준기저의 열 $e_1, \dots, e_n$과 $D = L$에 쓰면
$$
\begin{aligned}
&(dx_I \wedge dx_J)(e_L) \\
&\ = \sum_{A \in \mathscr{P}_k(L)} (-1)^{\operatorname{inv}(A, L - A)} \\
&\qquad\qquad \cdot dx_I(e_A)\,dx_J(e_{L - A})
\end{aligned}
$$
이다. [[basis-of-alternating-forms|교대형식의 기저]]의 (2)에 의해 $0$이 아닌 항은 $A = I$이고 $L - A = J$인 것뿐이고, 그런 $A$가 있으려면 $I \cap J = \emptyset$이고 $L = I \cup J$이어야 한다. 그러므로 $I \cap J \ne \emptyset$이면 모든 $L$에서 값이 $0$이고, 교대형식의 기저의 (3)에 의해 $dx_I \wedge dx_J = 0$이다. $I \cap J = \emptyset$이면 $L = I \cup J$에서의 값은 $(-1)^{\operatorname{inv}(I, J)}$이고 다른 $L$에서의 값은 $0$이다. $(-1)^{\operatorname{inv}(I, J)}\,dx_{I \cup J}$도 그러하므로 같은 (3)에 의해 둘은 같다.

(ii) (4)를 되풀이해 쓰면 $\alpha \wedge \beta$는 모든 $(I, J)$에 대한 $a_I b_J\,(dx_I \wedge dx_J)$의 합이다. 값마다 유한집합 위의 합의 (7)을 쓴 것이다. (i)에 의해 $I \cap J \ne \emptyset$인 항은 $0$이고 나머지 항은 진술의 것이다.
:::

## 예시와 반례

:::example[두 1-교대형식의 쐐기곱]
$n = 3$에서 $\alpha = 3\,dx_1 - dx_2 + 2\,dx_3$, $\beta = dx_2 + 4\,dx_3$이라 합시다. (7)의 (ii)에 의해 $dx_{\{1, 2\}}$의 계수는 $3 \cdot 1 - (-1) \cdot 0 = 3$, $dx_{\{1, 3\}}$의 계수는 $3 \cdot 4 - 2 \cdot 0 = 12$, $dx_{\{2, 3\}}$의 계수는 $(-1) \cdot 4 - 2 \cdot 1 = -6$입니다. 따라서
$$
\begin{aligned}
\alpha \wedge \beta &= 3\,dx_{\{1, 2\}} + 12\,dx_{\{1, 3\}} \\
&\quad - 6\,dx_{\{2, 3\}}
\end{aligned}
$$
입니다.
:::

:::example[1-교대형식과 2-교대형식의 곱]
앞의 $\alpha = 3\,dx_1 - dx_2 + 2\,dx_3$과 $\gamma = 2\,dx_{\{1, 2\}} - dx_{\{1, 3\}} + 5\,dx_{\{2, 3\}}$을 곱해 봅시다. 역전의 수는 $\operatorname{inv}(\{1\}, \{2, 3\}) = 0$, $\operatorname{inv}(\{2\}, \{1, 3\}) = 1$, $\operatorname{inv}(\{3\}, \{1, 2\}) = 2$입니다. 그래서 $dx_{\{1, 2, 3\}}$의 계수는
$$
\begin{aligned}
&3 \cdot 5 - (-1) \cdot (-1) + 2 \cdot 2 \\
&\quad = 15 - 1 + 4 = 18
\end{aligned}
$$
이고 $\alpha \wedge \gamma = 18\,dx_{\{1, 2, 3\}}$입니다.
:::

:::counterexample[부호를 붙여 더하지 않은 곱]
$n = 2$에서 $\alpha = dx_1$, $\beta = dx_2$이고 $g(v, w) = \alpha(v)\beta(w)$라 합시다. $g$는 자리마다 선형이지만 $v = w = (1, 1)$에서 값이 $1$이므로 교대형식이 아닙니다. 쐐기곱에서는 $(\alpha \wedge \beta)(v, w) = v_1 w_2 - w_1 v_2$이고 $v = w$이면 $0$입니다.
:::

## 확인 질문

:::check[번호가 섞인 곱의 부호]
$n = 4$에서 $dx_{\{1, 3\}} \wedge dx_{\{2, 4\}}$와 $dx_{\{3, 4\}} \wedge dx_{\{1, 2\}}$를 $dx_{\{1, 2, 3, 4\}}$로 나타내 보세요.

**답.** 첫째에서 앞의 번호가 뒤의 번호보다 큰 쌍은 $(3, 2)$ 하나이므로 $-dx_{\{1, 2, 3, 4\}}$입니다. 둘째에서는 $(3, 1)$, $(3, 2)$, $(4, 1)$, $(4, 2)$의 넷이므로 $dx_{\{1, 2, 3, 4\}}$입니다.
:::

:::check[항의 개수]
$k = 2$, $l = 3$일 때 $(\alpha \wedge \beta)(v_1, \dots, v_5)$를 정하는 합에는 항이 몇 개 있습니까? $n = 4$이면 이 값은 얼마입니까?

**답.** $\{1, \dots, 5\}$에서 두 원소를 고르는 방법의 수 $C(5, 2) = 10$개입니다. $n = 4$이면 $k + l = 5 > 4$이므로 (2)에 의해 값은 늘 $0$입니다.
:::
