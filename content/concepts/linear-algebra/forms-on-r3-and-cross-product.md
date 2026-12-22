---
title: 벡터 끼워 넣기와 ℝ³ 의 교대형식
title_en: Contraction by a Vector and Alternating Forms on ℝ³
aliases: [끼워 넣기, 교대형식의 수축, 일 1-형식, 유량 형식, contraction, interior product, insertion of a vector]
kind: theorem
field: linear-algebra
msc: ["15A75"]
level: undergrad
summary: k-교대형식의 첫째 자리에 벡터 하나를 넣어 두면 (k − 1)-교대형식이 된다. 이 끼워 넣기는 쐐기곱에 대해 부호가 붙은 곱의 규칙을 만족한다. ℝⁿ 의 벡터 하나는 1-교대형식 하나와 (n − 1)-교대형식 하나를 정하고, ℝ³ 에서 두 1-교대형식의 쐐기곱은 외적이 정하는 2-교대형식이다.
requires: [set-operations, real-function-space, finite-sum-of-vectors, linear-map, isomorphism, injective-surjective-bijective, standard-basis, matrix, determinant, determinant-of-transpose, cofactor-expansion, power-of-a-real-number, standard-inner-product, cross-product, number-of-subsets-of-given-size, sum-over-a-finite-set, alternating-form, basis-of-alternating-forms, wedge-product, wedge-product-properties, wedge-of-linear-forms, pullback-of-an-alternating-form]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "4. Integration, 3절 Integration Over Manifolds, 형식 ω 의 정의, p.30, i_w α 의 정의와 Exercise 3, 4, p.31; 1. Forms on Rn, 2절 Derivatives of forms, Exercise 1, p.6; 3. Tensors, 2절 Alternating Tensors, Exercise 7, p.21"
    checked: original
    note: "출처는 k-형식 α 와 벡터장 w 에 대해 첫째 자리에 w 를 넣은 (k − 1)-형식을 i_w α 로 정의하고(p.31), i_v i_w = −i_w i_v 라고 적는다. (2)의 (i)이다. p.30 의 ω(v_1, …, v_{n−1}) = dV(n, v_1, …, v_{n−1}) 은 단위법선 n 의 유량 형식과 같은 식이다. 연습문제 3 은 ℝ³ 에서 i_v(dx ∧ dy ∧ dz) 의 두 벡터에서의 값이 두 벡터가 만드는 평행사변형을 지나는 v 의 유량임을 보이라는 것이고, (7)의 (ii)가 그 값의 식이다. 1장의 연습문제 1 은 벡터장 v 에 1-형식 ω^1_v = v1 dx + v2 dy + v3 dz 와 2-형식 ω^2_v = v1 dy ∧ dz + v2 dz ∧ dx + v3 dx ∧ dy 를 대응시킨다. 점마다 보면 (5)의 일 형식과 (7)의 (i)의 유량 형식이고, 4장의 연습문제 4 는 i_v(dx ∧ dy ∧ dz) 가 앞에서 무엇이라 부른 것인지 묻는다. 3장의 연습문제 7 은 두 벡터를 세 좌표평면으로 정사영한 평행사변형의 부호 있는 넓이를 쌍대기저의 쐐기곱으로 적는 것이고, 그 세 수가 (7)의 (i)의 dx_i ∧ dx_j 의 값이다(x-z 평면의 것은 부호가 반대이다)."
  - ref: chen-napkin
    loc: "Integrating differential forms 장, Back to Earth: A comparison to what you learned in vector calculus 절, 1-forms and 2-forms, tex/diffgeo/stokes.tex:672–741"
    checked: original
    note: "675–690행은 벡터장을 1-형식으로 바꾸어 일의 적분을, 692–704행은 (7)의 (i)의 2-형식으로 바꾸어 유량의 적분을 쓴다. 704–741행은 e_1 ∧ e_2, e_2 ∧ e_3, e_3 ∧ e_1 을 e_3, e_1, e_2 로 보내는 사상 ⋆ 로 v × w = ⋆(v ∧ w) 를 계산한다. (7)의 (iii)과 같은 계산이다. 출처는 벡터의 쐐기곱에 ⋆ 를 쓰고, 이 항목은 ⋆ 없이 두 2-교대형식의 등식으로 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이다. $\operatorname{Alt}^k(\mathbb{R}^n)$은 [[alternating-form|교대형식]], $dx_I$는 [[basis-of-alternating-forms|교대형식의 기저]], 쐐기곱은 [[wedge-product|쐐기곱]]과 [[wedge-product-properties|쐐기곱의 성질]]의 것이다. $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이고, $v_1, \dots, v_n \in \mathbb{R}^n$이면 $[v_1 \; \cdots \; v_n]$은 $q$번째 열이 $v_q$인 $n \times n$ [[matrix|행렬]]이다. $\widehat{v_i}$처럼 모자를 씌운 항은 열이나 곱에서 뺀다.

**끼워 넣기.** $k$가 자연수이고 $u \in \mathbb{R}^n$, $\alpha \in \operatorname{Alt}^k(\mathbb{R}^n)$이라 하자. $k \ge 2$이면
$$
\begin{aligned}
&(u \lrcorner \alpha)(v_1, \dots, v_{k-1}) \\
&\quad = \alpha(u, v_1, \dots, v_{k-1})
\end{aligned}
$$
를 $v_1, \dots, v_{k-1} \in \mathbb{R}^n$에서의 값으로 하는 함수 $u \lrcorner \alpha : (\mathbb{R}^n)^{k-1} \to \mathbb{R}$를 $\alpha$에 $u$를 **끼워 넣은** 것(contraction)이라 한다. $k = 1$이면 $u \lrcorner \alpha$는 실수 $\alpha(u)$이다. $0$-교대형식에는 끼워 넣기를 정의하지 않는다.

**일 형식과 유량 형식.** $\omega = dx_1 \wedge \cdots \wedge dx_n$이라 하자. $a \in \mathbb{R}^n$에 대하여, $v$에서의 값이 $\langle a, v \rangle$인 함수 $\mathbb{R}^n \to \mathbb{R}$를 ${\operatorname{wk}_a}$로 쓰고
$$
{\operatorname{fl}_a} = a \lrcorner \omega
$$
로 정한다. ${\operatorname{wk}_a}$를 $a$의 **일 형식**, ${\operatorname{fl}_a}$를 $a$의 **유량 형식**이라 한다.

다음이 성립한다. $u, w, a, b \in \mathbb{R}^n$이다.

1. (교대형식과 선형성) $k \ge 1$이고 $\alpha, \alpha' \in \operatorname{Alt}^k(\mathbb{R}^n)$이며 $c$가 실수이면 $u \lrcorner \alpha \in \operatorname{Alt}^{k-1}(\mathbb{R}^n)$이고
   $$
   \begin{aligned}
   u \lrcorner (c\alpha + \alpha') &= c(u \lrcorner \alpha) + u \lrcorner \alpha', \\
   (cu + w) \lrcorner \alpha &= c(u \lrcorner \alpha) + w \lrcorner \alpha
   \end{aligned}
   $$
   이다.
2. (두 번 끼워 넣기와 당김)
   - (i) $k \ge 2$이고 $\alpha \in \operatorname{Alt}^k(\mathbb{R}^n)$이면 $w \lrcorner (u \lrcorner \alpha) = -u \lrcorner (w \lrcorner \alpha)$이다. 특히 $u \lrcorner (u \lrcorner \alpha) = 0$이다.
   - (ii) $m$이 자연수, $T : \mathbb{R}^m \to \mathbb{R}^n$이 [[linear-map|선형사상]], $k \ge 1$, $\alpha \in \operatorname{Alt}^k(\mathbb{R}^n)$이고 $z \in \mathbb{R}^m$이면 $z \lrcorner (T^*\alpha) = T^*\bigl((Tz) \lrcorner \alpha\bigr)$이다. $T^*\alpha$는 [[pullback-of-an-alternating-form|교대형식의 당김]]이다.
3. (곱의 규칙) $\alpha \in \operatorname{Alt}^k(\mathbb{R}^n)$, $\beta \in \operatorname{Alt}^l(\mathbb{R}^n)$이라 하자.
   - (i) $k, l \ge 1$이면
     $$
     \begin{aligned}
     &u \lrcorner (\alpha \wedge \beta) \\
     &\quad = (u \lrcorner \alpha) \wedge \beta \\
     &\qquad + (-1)^k \alpha \wedge (u \lrcorner \beta)
     \end{aligned}
     $$
     이다.
   - (ii) $k = 0$이고 $l \ge 1$이면 $u \lrcorner (\alpha \wedge \beta) = \alpha\,(u \lrcorner \beta)$이고, $k \ge 1$이고 $l = 0$이면 $u \lrcorner (\alpha \wedge \beta) = \beta\,(u \lrcorner \alpha)$이다.
4. (유량 형식과 행렬식) $n = 1$이면 ${\operatorname{fl}_a}$는 실수 $a_1$이다. $n \ge 2$이면 모든 $v_1, \dots, v_{n-1} \in \mathbb{R}^n$에서
   $$
   \begin{aligned}
   &{\operatorname{fl}_a}(v_1, \dots, v_{n-1}) \\
   &\quad = \det[a \; v_1 \; \cdots \; v_{n-1}]
   \end{aligned}
   $$
   이다. 또 $n \ge 2$, $v_1, \dots, v_n \in \mathbb{R}^n$, $i \in \{1, \dots, n\}$이고, $[v_1 \; \cdots \; v_n]$의 $i$번째 열을 $a$로 바꾼 행렬이 $V_i$이면
   $$
   \begin{aligned}
   &{\operatorname{fl}_a}(v_1, \dots, \widehat{v_i}, \dots, v_n) \\
   &\quad = (-1)^{i-1} \det V_i
   \end{aligned}
   $$
   이다.
5. (좌표) $I_i = \{1, \dots, n\} - \{i\}$로 쓰면
   $$
   \begin{aligned}
   {\operatorname{wk}_a} &= \sum_{i=1}^{n} a_i\,dx_i, \\
   {\operatorname{fl}_a} &= \sum_{i=1}^{n} (-1)^{i-1} a_i\,dx_{I_i}
   \end{aligned}
   $$
   이다. $n \ge 2$이면 $dx_{I_i} = dx_1 \wedge \cdots \wedge \widehat{dx_i} \wedge \cdots \wedge dx_n$이다. $a$를 ${\operatorname{wk}_a}$로 보내는 함수 $\mathbb{R}^n \to \operatorname{Alt}^1(\mathbb{R}^n)$과 $a$를 ${\operatorname{fl}_a}$로 보내는 함수 $\mathbb{R}^n \to \operatorname{Alt}^{n-1}(\mathbb{R}^n)$은 [[isomorphism|동형사상]]이다.
6. (일 형식과 유량 형식의 곱) ${\operatorname{wk}_a} \wedge {\operatorname{fl}_b} = \langle a, b \rangle\,\omega$이다.
7. ($n = 3$) $n = 3$이고 $v \in \mathbb{R}^3$이라 하자. $a \times b$는 [[cross-product|외적]]이다.
   - (i) ${\operatorname{fl}_a}$는
     $$
     \begin{aligned}
     {\operatorname{fl}_a} &= a_1\,dx_2 \wedge dx_3 \\
     &\quad + a_2\,dx_3 \wedge dx_1 \\
     &\quad + a_3\,dx_1 \wedge dx_2
     \end{aligned}
     $$
     이다.
   - (ii) ${\operatorname{fl}_a}(v, w) = \det[a \; v \; w] = \langle a, v \times w \rangle$이다.
   - (iii) ${\operatorname{wk}_a} \wedge {\operatorname{wk}_b} = {\operatorname{fl}_{a \times b}}$이다.
   - (iv) $u \lrcorner {\operatorname{fl}_a} = {\operatorname{wk}_{a \times u}}$이다.
:::

:::english
Let $n$ be a natural number, $u, w, a, b \in \mathbb{R}^n$, and $\omega = dx_1 \wedge \cdots \wedge dx_n$. A hat marks an omitted term. For $\alpha \in \operatorname{Alt}^k(\mathbb{R}^n)$ with $k \ge 2$, the **contraction** $u \lrcorner \alpha$ is the function with value $\alpha(u, v_1, \dots, v_{k-1})$ at $v_1, \dots, v_{k-1}$; for $k = 1$ it is the real number $\alpha(u)$. Let ${\operatorname{wk}_a}$ (the **work form** of $a$) be the function with value $\langle a, v \rangle$ at $v$, and let ${\operatorname{fl}_a} = a \lrcorner \omega$ (the **flux form** of $a$). (1) $u \lrcorner \alpha \in \operatorname{Alt}^{k-1}(\mathbb{R}^n)$, and it is linear in $\alpha$ and in $u$. (2) (i) $w \lrcorner (u \lrcorner \alpha) = -u \lrcorner (w \lrcorner \alpha)$ for $k \ge 2$; in particular $u \lrcorner (u \lrcorner \alpha) = 0$. (ii) If $T : \mathbb{R}^m \to \mathbb{R}^n$ is linear, $k \ge 1$ and $z \in \mathbb{R}^m$, then $z \lrcorner (T^*\alpha) = T^*((Tz) \lrcorner \alpha)$. (3) Let $\alpha \in \operatorname{Alt}^k(\mathbb{R}^n)$ and $\beta \in \operatorname{Alt}^l(\mathbb{R}^n)$. (i) If $k, l \ge 1$, then $u \lrcorner (\alpha \wedge \beta)$ is the sum of $(u \lrcorner \alpha) \wedge \beta$ and $(-1)^k \alpha \wedge (u \lrcorner \beta)$. (ii) If $k = 0$ and $l \ge 1$, it is $\alpha\,(u \lrcorner \beta)$; if $k \ge 1$ and $l = 0$, it is $\beta\,(u \lrcorner \alpha)$. (4) If $n = 1$, then ${\operatorname{fl}_a} = a_1$. If $n \ge 2$, then ${\operatorname{fl}_a}(v_1, \dots, v_{n-1})$ is the determinant of the matrix with columns $a, v_1, \dots, v_{n-1}$, and ${\operatorname{fl}_a}(v_1, \dots, \widehat{v_i}, \dots, v_n)$ is $(-1)^{i-1}$ times the determinant of the matrix obtained from $[v_1 \; \cdots \; v_n]$ by replacing its $i$-th column with $a$. (5) ${\operatorname{wk}_a}$ is the sum of $a_i\,dx_i$ and ${\operatorname{fl}_a}$ is the sum of $(-1)^{i-1} a_i\,dx_{I_i}$ over $i = 1, \dots, n$, where $I_i = \{1, \dots, n\} - \{i\}$. The maps sending $a$ to ${\operatorname{wk}_a}$ and to ${\operatorname{fl}_a}$ are isomorphisms from $\mathbb{R}^n$ onto $\operatorname{Alt}^1(\mathbb{R}^n)$ and $\operatorname{Alt}^{n-1}(\mathbb{R}^n)$. (6) ${\operatorname{wk}_a} \wedge {\operatorname{fl}_b} = \langle a, b \rangle\,\omega$. (7) Let $n = 3$ and $v \in \mathbb{R}^3$. (i) ${\operatorname{fl}_a}$ is the sum of $a_1\,dx_2 \wedge dx_3$, $a_2\,dx_3 \wedge dx_1$ and $a_3\,dx_1 \wedge dx_2$. (ii) ${\operatorname{fl}_a}(v, w) = \det[a \; v \; w] = \langle a, v \times w \rangle$. (iii) ${\operatorname{wk}_a} \wedge {\operatorname{wk}_b} = {\operatorname{fl}_{a \times b}}$. (iv) $u \lrcorner {\operatorname{fl}_a} = {\operatorname{wk}_{a \times u}}$.
:::

## 직관

부피를 재는 형식 $\omega$의 첫째 자리에 $a$를 넣어 두면 벡터 $n - 1$개를 기다리는 형식이 남습니다. $n = 3$이면 두 벡터 $v$, $w$를 받아 $a$, $v$, $w$가 만드는 평행육면체의 부호 있는 부피를 냅니다. 물이 어디서나 속도 $a$로 흐를 때 $v$와 $w$가 만드는 평행사변형 창을 단위 시간에 지나가는 물의 부피에 방향에 따라 부호를 붙인 것이 바로 이것입니다. 그래서 유량 형식이라 부릅니다. 한편 $\langle a, v \rangle$는 힘 $a$를 받으며 $v$만큼 움직였을 때 한 일이고, 그래서 일 형식이라 부릅니다.

$\mathbb{R}^3$의 벡터 하나는 이렇게 $1$-교대형식도 되고 $2$-교대형식도 됩니다. 두 벡터를 $1$-교대형식으로 바꾸어 쐐기곱하면 $2$-교대형식이 나오고, 이것을 다시 벡터로 읽은 것이 외적입니다. 쐐기곱은 어느 차원에서나 있지만, 곱을 다시 벡터로 읽는 데에는 $2 = 3 - 1$이 쓰였습니다.

곱의 규칙의 부호는 $u$가 지나간 자리의 수입니다. $u$를 $\beta$에 넣으려면 첫째 자리에서 $\alpha$의 자리 $k$개를 건너가야 하고, 하나를 지날 때마다 부호가 바뀝니다.

끼워 넣기를 영어로 contraction 또는 interior product 라 합니다. 거리공간의 [[contraction-mapping|축소 사상과 고정점]]에 나오는 축소 사상(contraction)이나 [[inner-product-space|내적과 내적공간]]의 내적(inner product)과는 다른 것입니다.

## 증명

:::idea
(3)은 쐐기곱의 정의에서 번호 $1$이 $\alpha$ 쪽에 들어간 항과 $\beta$ 쪽에 들어간 항을 나누어 더한다. (4)와 (5)는 행렬식의 성질이다. (6)은 $(n + 1)$-교대형식 ${\operatorname{wk}_a} \wedge \omega$가 $0$이라는 것에 곱의 규칙을 쓴다. (7)은 외적과 행렬식의 관계이고, $2$-교대형식의 등식은 표준기저의 벡터 두 개에서 확인한다.
:::

:::hint
(3)에서 $v_1 = u$로 두고 $M' = \{2, \dots, k + l\}$이라 한다. $1 \notin J$이면 $\operatorname{inv}(J, J^c)$에서 $1$이 만드는 역전은 몇 개인가?
:::

:::hint
(6)에서 $b \lrcorner ({\operatorname{wk}_a} \wedge \omega)$를 (3)으로 전개한다.
:::

:::proof
**(1)** $k = 1$이면 $\alpha$가 선형사상이라는 것과 값의 정의이다. $k \ge 2$라 하자. $\alpha$는 자리마다 선형이므로 첫째 자리를 $u$로 정해 두어도 나머지 자리마다 선형이다. $v_1, \dots, v_{k-1}$의 서로 다른 두 자리의 벡터가 같으면 $u, v_1, \dots, v_{k-1}$도 그러하므로 값이 $0$이다. 두 등식은 값마다 성립하고, 둘째 등식은 $\alpha$가 첫째 자리에 대해 선형이라는 것이다.

**(2)** (i) $k = 2$이면 왼쪽은 실수 $\alpha(u, w)$이고 $u \lrcorner (w \lrcorner \alpha) = \alpha(w, u)$이다. $k \ge 3$이면 $v_1, \dots, v_{k-2}$에서의 값이 각각 $\alpha(u, w, v_1, \dots, v_{k-2})$와 $\alpha(w, u, v_1, \dots, v_{k-2})$이다. 어느 경우나 교대형식의 (3)에 의해 하나는 다른 하나에 $-1$을 곱한 것이다. $w = u$이면 $2\bigl(u \lrcorner (u \lrcorner \alpha)\bigr) = 0$이다. (ii) $k = 1$이면 양변이 $\alpha(Tz)$이고, $k \ge 2$이면 $v_1, \dots, v_{k-1} \in \mathbb{R}^m$에서의 값이 모두 $\alpha(Tz, Tv_1, \dots, Tv_{k-1})$이다.

**(3)** (ii)는 쐐기곱의 (5)와 (1)에서 나온다. (i)을 보이자. $m = k + l$, $M = \{1, \dots, m\}$, $M' = \{2, \dots, m\}$이라 하고 $v_1 = u$, $v_2, \dots, v_m \in \mathbb{R}^n$이라 하자. $m \ge 2$이고, $u \lrcorner (\alpha \wedge \beta)$의 $v_2, \dots, v_m$에서의 값은 $J \in \mathscr{P}_k(M)$에 대한
$$
t_J = (-1)^{\operatorname{inv}(J, J^c)} \alpha(v_J)\,\beta(v_{J^c})
$$
의 합이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (ii)에 의해 이것을 $1 \in J$인 $J$ 위의 합과 $1 \notin J$인 $J$ 위의 합으로 나눈다.

*$1 \in J$인 항.* $K = J - \{1\}$이라 하면 $K \in \mathscr{P}_{k-1}(M')$이고 $J^c = M' - K$이며, $J$를 $K$로 보내는 대응은 전단사이다. $1$보다 작은 번호는 없으므로 쐐기곱의 (1)의 (ii)에 의해
$$
\begin{aligned}
\operatorname{inv}(J, J^c) &= \operatorname{inv}(\{1\}, M' - K) \\
&\quad + \operatorname{inv}(K, M' - K) \\
&= \operatorname{inv}(K, M' - K)
\end{aligned}
$$
이다. $J$의 크기순 나열은 $1$ 다음에 $K$의 크기순 나열을 놓은 것이므로 $\alpha(v_J) = (u \lrcorner \alpha)(v_K)$이다. 따라서 이 항들의 합은 $K \in \mathscr{P}_{k-1}(M')$에 대한 $(-1)^{\operatorname{inv}(K, M' - K)} (u \lrcorner \alpha)(v_K)\,\beta(v_{M' - K})$의 합이고, 쐐기곱의 (3)을 $D = M'$에 쓰면 $\bigl((u \lrcorner \alpha) \wedge \beta\bigr)(v_2, \dots, v_m)$이다.

*$1 \notin J$인 항.* $J \in \mathscr{P}_k(M')$이고 $J^c = \{1\} \cup (M' - J)$이다. $J$의 원소는 모두 $1$보다 크므로
$$
\begin{aligned}
\operatorname{inv}(J, J^c) &= \operatorname{inv}(J, \{1\}) \\
&\quad + \operatorname{inv}(J, M' - J) \\
&= k + \operatorname{inv}(J, M' - J)
\end{aligned}
$$
이고, 앞에서처럼 $\beta(v_{J^c}) = (u \lrcorner \beta)(v_{M' - J})$이다. 따라서 이 항들의 합은 쐐기곱의 (3)에 의해 $(-1)^k \bigl(\alpha \wedge (u \lrcorner \beta)\bigr)(v_2, \dots, v_m)$이다. 두 합을 더하면 (i)이다.

**(4)** [[wedge-of-linear-forms|1-교대형식의 쐐기곱과 행렬식]]의 (2)에 의해 $\omega(v_1, \dots, v_n) = \det[v_1 \; \cdots \; v_n]$이다. $n = 1$이면 ${\operatorname{fl}_a} = dx_1(a) = a_1$이다. $n \ge 2$이면 첫째 등식은 끼워 넣기의 정의이다. 첫째 등식에 의해 ${\operatorname{fl}_a}(v_1, \dots, \widehat{v_i}, \dots, v_n)$은 첫째 열이 $a$이고 그 뒤에 $v_i$를 뺀 열들이 순서대로 놓인 행렬의 행렬식이다. 이 행렬은 $V_i$의 $i$번째 열을 맨 앞으로 옮긴 것이므로, [[cofactor-expansion|여인수 전개]]의 (4)에 의해 그 행렬식은 $(-1)^{i-1} \det V_i$이다.

**(5)** 표준내적은 둘째 자리에 대해 선형이므로 ${\operatorname{wk}_a} \in \operatorname{Alt}^1(\mathbb{R}^n)$이고 ${\operatorname{wk}_a}(e_i) = a_i$이다(표준내적의 (2)). [[basis-of-alternating-forms|교대형식의 기저]]의 (4)에서 첫째 식을 얻는다.

$n = 1$이면 $I_1 = \emptyset$, $dx_\emptyset = 1$이고 ${\operatorname{fl}_a} = a_1$이므로 둘째 식이 성립한다. $n \ge 2$라 하자. (1)에 의해 ${\operatorname{fl}_a} \in \operatorname{Alt}^{n-1}(\mathbb{R}^n)$이고, $i$를 $I_i$로 보내는 함수는 $\{1, \dots, n\}$에서 $\mathscr{P}_{n-1}(\{1, \dots, n\})$으로의 전단사이다. (4)를 $v_1 = e_1, \dots, v_n = e_n$에 쓰면 ${\operatorname{fl}_a}(e_{I_i})$는 $(-1)^{i-1}$과, 단위행렬의 $i$번째 열을 $a = a_1 e_1 + \cdots + a_n e_n$으로 바꾼 행렬의 행렬식의 곱이다. [[determinant-of-transpose|전치행렬의 행렬식]]의 (9)의 (a)에 의해 이 행렬식은 $i$번째 열을 $e_j$로 바꾼 행렬의 행렬식에 $a_j$를 곱해 $j = 1, \dots, n$에 걸쳐 더한 것이다. $j \ne i$이면 두 열이 같아 $0$이고(같은 항목의 (4)), $j = i$이면 단위행렬이라 $1$이다. 그러므로 ${\operatorname{fl}_a}(e_{I_i}) = (-1)^{i-1} a_i$이고, 교대형식의 기저의 (4)에서 둘째 식을 얻는다. $dx_{I_i}$를 $dx_j$들의 곱으로 쓰는 것은 1-교대형식의 쐐기곱과 행렬식의 (2)이다.

두 함수는 선형사상이다(${\operatorname{wk}_a}$는 표준내적이 첫째 자리에 대해 선형이므로, ${\operatorname{fl}_a}$는 (1)에 의해). 교대형식의 기저의 (4)에 의해 $\operatorname{Alt}^1(\mathbb{R}^n)$의 원소는 $dx_i$들의 일차결합으로, $\operatorname{Alt}^{n-1}(\mathbb{R}^n)$의 원소는 $dx_{I_i}$들의 일차결합으로 꼭 한 가지로 쓰인다. 두 식에서 계수 $a_i$와 $(-1)^{i-1} a_i$를 아무 실수로나 정할 수 있고 계수가 $a$를 정하므로, 두 함수는 [[injective-surjective-bijective|전단사]]이다.

**(6)** ${\operatorname{wk}_a} \wedge \omega$는 $(n + 1)$-교대형식이므로 쐐기곱의 (2)에 의해 $0$이다. $b$를 끼워 넣고 (3)의 (i)을 $k = 1$, $l = n$에 쓰면
$$
\begin{aligned}
0 &= b \lrcorner ({\operatorname{wk}_a} \wedge \omega) \\
&= (b \lrcorner {\operatorname{wk}_a}) \wedge \omega - {\operatorname{wk}_a} \wedge (b \lrcorner \omega) \\
&= \langle a, b \rangle\,\omega - {\operatorname{wk}_a} \wedge {\operatorname{fl}_b}
\end{aligned}
$$
이다. 마지막 등호에서 $b \lrcorner {\operatorname{wk}_a} = {\operatorname{wk}_a}(b)$는 실수이고, 실수와의 쐐기곱은 실수배이다(쐐기곱의 (5)).

**(7)** (i) (5)에서 $n = 3$으로 두면 ${\operatorname{fl}_a} = a_1\,dx_2 \wedge dx_3 - a_2\,dx_1 \wedge dx_3 + a_3\,dx_1 \wedge dx_2$이고, 쐐기곱의 성질의 (2)에 의해 $-dx_1 \wedge dx_3 = dx_3 \wedge dx_1$이다. (ii) 첫째 등호는 (4)이다. 외적의 (2)에 의해 $\det[a \; v \; w] = \langle a \times v, w \rangle = \langle v \times w, a \rangle$이다.

(iii) 쐐기곱의 (6)의 (i)에 의해 $i < j$이면 $({\operatorname{wk}_a} \wedge {\operatorname{wk}_b})(e_i, e_j) = a_i b_j - a_j b_i$이다. $c = a \times b$라 하면 이 값은 $(i, j)$가 $(2, 3)$, $(1, 3)$, $(1, 2)$일 때 차례로 $c_1$, $-c_2$, $c_3$이다. (5)의 둘째 식의 계수를 보면 ${\operatorname{fl}_c}$의 값도 차례로 $c_1$, $-c_2$, $c_3$이다. 교대형식의 기저의 (3)에 의해 둘은 같다.

(iv) (ii)에 의해 $u \lrcorner {\operatorname{fl}_a}$의 $v$에서의 값은 ${\operatorname{fl}_a}(u, v) = \det[a \; u \; v]$이고, 외적의 (2)에 의해 $\langle a \times u, v \rangle$이다.
:::

## 예시와 반례

:::example[공간의 유량 형식]
$a = (2, -1, 3)$이면 ${\operatorname{fl}_a} = 2\,dx_2 \wedge dx_3 - dx_3 \wedge dx_1 + 3\,dx_1 \wedge dx_2$입니다. $v = (1, 0, 1)$, $w = (0, 2, 1)$에서 세 곱의 값은 차례로 $-2$, $-1$, $2$이므로 ${\operatorname{fl}_a}(v, w) = -4 + 1 + 6 = 3$입니다. (7)의 (ii)로 확인하면 $v \times w = (-2, -1, 2)$이고 $\langle a, v \times w \rangle = -4 + 1 + 6 = 3$입니다.
:::

:::example[평면의 유량 형식]
$n = 2$이면 (5)에 의해 ${\operatorname{fl}_a} = a_1\,dx_2 - a_2\,dx_1$입니다. 이것은 $b = (-a_2, a_1)$의 일 형식 ${\operatorname{wk}_b}$와 같습니다. 평면에서는 유량 형식도 $1$-교대형식이고, $a$를 반시계 방향으로 직각만큼 돌린 벡터의 일 형식입니다.
:::

:::example[곱에 끼워 넣기]
$\mathbb{R}^4$에서 $\alpha = dx_1$, $\beta = dx_2 \wedge dx_4$라 합시다. $e_2 \lrcorner \alpha = 0$이고 $e_2 \lrcorner \beta = dx_4$이므로 (3)에 의해 $e_2 \lrcorner (dx_1 \wedge dx_2 \wedge dx_4) = -dx_1 \wedge dx_4$입니다.
:::

:::counterexample[부호를 뺀 곱의 규칙]
$\mathbb{R}^2$에서 $\alpha = dx_1$, $\beta = dx_2$, $u = e_2$라 합시다. $u \lrcorner (\alpha \wedge \beta)$의 $v$에서의 값은 $\det[e_2 \; v] = -v_1$이므로 $u \lrcorner (\alpha \wedge \beta) = -dx_1$입니다. 그런데 $(-1)^k$를 빼고 계산하면 $(u \lrcorner \alpha) \wedge \beta + \alpha \wedge (u \lrcorner \beta) = 0 + dx_1$이 되어 부호가 틀립니다.
:::

## 확인 질문

:::check[두 외적의 내적]
$a, b, v, w \in \mathbb{R}^3$일 때 $\langle a \times b, v \times w \rangle$를 표준내적만으로 나타내 보세요.

**답.** (7)의 (ii)와 (iii)에 의해 이것은 ${\operatorname{fl}_{a \times b}}(v, w) = ({\operatorname{wk}_a} \wedge {\operatorname{wk}_b})(v, w)$입니다. 따라서 $\langle a, v \rangle \langle b, w \rangle - \langle a, w \rangle \langle b, v \rangle$입니다. $v = a$, $w = b$로 두면 외적의 라그랑주 항등식입니다.
:::

:::check[끼워 넣은 결과가 0일 때]
$u \lrcorner \alpha = 0$이면 $u = 0$이거나 $\alpha = 0$입니까?

**답.** 아닙니다. $\mathbb{R}^3$에서 $e_3 \lrcorner (dx_1 \wedge dx_2) = 0$입니다. 다만 $\alpha$가 $0$이 아닌 $n$-교대형식이면 $\alpha$는 $\omega$에 $0$이 아닌 실수를 곱한 것이므로, (5)에 의해 $u \lrcorner \alpha = 0$에서 $u = 0$을 얻습니다.
:::
