---
title: 벡터 퍼텐셜
title_en: Vector Potential
aliases: [벡터 퍼텐셜, 발산이 0 인 벡터장, 벡터 포텐셜, vector potential, divergence-free vector field, solenoidal field]
kind: theorem
field: real-analysis
msc: ["26B12", "58A10"]
level: undergrad
summary: ℝ³ 의 열린집합 위의 벡터장 F 를 컬로 갖는 연속미분가능한 벡터장을 F 의 벡터 퍼텐셜이라 한다. 이것이 있다는 것은 F 의 유량 형식이 완전 형식이라는 것과 같다. 별 모양 열린집합 위에서 연속미분가능한 F 의 발산이 0 이면 선분을 따른 적분으로 벡터 퍼텐셜을 만들 수 있고, 그것은 그래디언트를 더하는 것만큼 자유롭다.
requires: [open-ball, euclidean-metric-on-rn, open-set-in-metric-space, standard-inner-product, linearity-of-the-integral, vector-field-and-line-integral, potential-of-a-vector-field, curl-free-vector-field, k-times-continuously-differentiable, star-shaped-open-set-in-rn, poincare-lemma, cross-product, forms-on-r3-and-cross-product, exterior-derivative, vector-fields-and-forms, closed-and-exact-forms, poincare-lemma-for-forms]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "5. de Rham Cohomology, 3절의 Exercise 3, Exercise 4, p.37; 2. Stokes’ Theorem, 2절 뒤의 Exercise 8, p.16; 1. Forms on Rn, 2절 뒤의 Exercise 1, p.6"
    checked: original
    note: "5장의 Exercise 3 은 ℝ³ 위의 벡터장이 컬로 쓰이는 것이 발산이 0 인 것과 같음을 보이라고 한다. (2)와 (3)을 U = ℝ³ 에서 합친 진술이고, 출처는 벡터장이 몇 번 미분가능한지 적지 않는다. 1장의 Exercise 1 은 2-형식 ω²_v 와 컬, 발산의 관계이고 (1)이 이것을 쓴다. 2장의 Exercise 8 은 원점을 뺀 ℝ³ 에서 (x dy ∧ dz − y dx ∧ dz + z dx ∧ dy)/(x² + y² + z²)^{3/2} 이 닫혔지만 완전하지 않음을 보이라고 한다. 발산이 0 이지만 벡터 퍼텐셜이 없는 벡터장의 예이고, (3)의 결론이 별 모양이 아닌 U 에서는 성립하지 않을 수 있음을 보인다. 5장의 Exercise 4 는 3차원 원환면에서 발산이 0 이지만 컬이 아닌 벡터장을 만들라고 한다."
  - ref: guichard-calculus-online
    loc: "16.5 Divergence and Curl, Theorem 16.5.1, Exercise 16.5.7, Exercise 16.5.9"
    checked: original
    note: "Theorem 16.5.1 은 컬의 발산이 0 이라는 것이고, 증명은 Exercise 16.5.7 로 둔다. (2)와 같은 내용이다. Exercise 16.5.9 는 i번째 성분이 x_i 에 따르지 않는 벡터장의 발산이 0 임을 보이라고 하며, 예시 '더 간단한 벡터 퍼텐셜'의 e₃ 과 확인 질문 '축을 도는 흐름의 벡터 퍼텐셜'의 벡터장이 그런 꼴이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathbb{R}^3$에 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $U$는 $\mathbb{R}^3$의 [[open-set-in-metric-space|열린집합]]이고 $F$는 $U$ 위의 [[vector-field-and-line-integral|벡터장]], 곧 연속인 사상 $U \to \mathbb{R}^3$이다. 연속미분가능한 벡터장과 회전이 없는 벡터장은 [[curl-free-vector-field|회전이 없는 벡터장]], $\operatorname{grad}$, $\operatorname{div}$, $\operatorname{curl}$과 두 형식 ${\operatorname{wk}_F}$, ${\operatorname{fl}_F}$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이고, $\times$는 [[cross-product|외적]]이다. 닫힌 형식과 완전 형식은 [[closed-and-exact-forms|닫힌 형식과 완전 형식]], $r$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 것이다.

**벡터 퍼텐셜.** $U$ 위의 연속미분가능한 벡터장 $A$가 $\operatorname{curl} A = F$를 만족하면 $A$를 $F$의 **벡터 퍼텐셜**(vector potential)이라 한다.

다음이 성립한다.

1. (형식의 말로)
   - (i) $U$ 위의 연속미분가능한 벡터장 $A$에 대하여, $A$가 $F$의 벡터 퍼텐셜인 것은 정확히 $d({\operatorname{wk}_A}) = {\operatorname{fl}_F}$일 때이다.
   - (ii) $F$가 벡터 퍼텐셜을 갖는 것은 정확히 ${\operatorname{fl}_F}$가 $U$ 위의 완전 형식일 때이다.
   - (iii) $V \subseteq U$가 열린집합이고 $A$가 $F$의 벡터 퍼텐셜이면 $A|_V$는 $F|_V$의 벡터 퍼텐셜이다. $B$가 $U$ 위의 벡터장 $G$의 벡터 퍼텐셜이고 $c$가 실수이면 $cA + B$는 $cF + G$의 벡터 퍼텐셜이다.
2. (필요한 조건) $F$가 두 번 연속미분가능한 벡터 퍼텐셜을 가지면 $F$는 연속미분가능하고 $\operatorname{div} F = 0$이다.
3. (별 모양 열린집합 위에서) $U$가 점 $p \in U$에 대해 [[star-shaped-open-set-in-rn|별 모양]]이고 $F$가 연속미분가능하며 $\operatorname{div} F = 0$이라 하자. $M : U \to \mathbb{R}^3$을 $i \in \{1, 2, 3\}$에 대하여
   $$
   \begin{aligned}
   &M_i(x) \\
   &\ = \int_0^1 t\,F_i((1 - t)p + tx)\,dt
   \end{aligned}
   $$
   로 정하고
   $$
   A(x) = M(x) \times (x - p)
   $$
   라 하자.
   - (i) $A$는 $F$의 벡터 퍼텐셜이고 $A(p) = 0$이며, 모든 $x \in U$에서 $\langle A(x), x - p \rangle = 0$이다.
   - (ii) $r$이 자연수이고 $F$가 $r$번 연속미분가능하면 $A$도 $r$번 연속미분가능하다.
   - (iii) ${\operatorname{wk}_A} = \operatorname{K}_p({\operatorname{fl}_F})$이다. $\operatorname{K}_p$는 [[poincare-lemma-for-forms|미분형식의 푸앵카레 보조정리]]의 것이다.
4. (벡터 퍼텐셜끼리의 차) $A$가 $F$의 벡터 퍼텐셜이라 하자.
   - (i) $U$ 위의 연속미분가능한 벡터장 $B$가 $F$의 벡터 퍼텐셜인 것은 정확히 $B - A$가 회전이 없는 벡터장일 때이다. 특히 $g : U \to \mathbb{R}$가 두 번 연속미분가능하면 $A + \operatorname{grad} g$도 $F$의 벡터 퍼텐셜이다.
   - (ii) $U$가 별 모양 열린집합이면, $F$의 벡터 퍼텐셜은 정확히 두 번 연속미분가능한 함수 $g : U \to \mathbb{R}$로 $A + \operatorname{grad} g$로 쓸 수 있는 사상이다.
5. (작은 공 위에서) $F$가 연속미분가능하고 $\operatorname{div} F = 0$이면($U$는 별 모양이 아니어도 된다), $B(x, r) \subseteq U$인 모든 [[open-ball|열린 공]] $B(x, r)$에서 $F|_{B(x, r)}$는 벡터 퍼텐셜을 갖는다.
:::

:::english
Let $U \subseteq \mathbb{R}^3$ be open and $F$ a (continuous) vector field on $U$. A continuously differentiable vector field $A$ on $U$ with $\operatorname{curl} A = F$ is a **vector potential** of $F$. (1) $A$ is a vector potential of $F$ if and only if $d({\operatorname{wk}_A}) = {\operatorname{fl}_F}$; so $F$ has a vector potential if and only if ${\operatorname{fl}_F}$ is exact on $U$. Restrictions and linear combinations of vector potentials are vector potentials of the corresponding fields. (2) If $F$ has a twice continuously differentiable vector potential, then $F$ is continuously differentiable and $\operatorname{div} F = 0$. (3) Suppose $U$ is star-shaped with respect to $p$, $F$ is continuously differentiable and $\operatorname{div} F = 0$. With $M_i(x) = \int_0^1 t\,F_i((1-t)p + tx)\,dt$, the field $A(x) = M(x) \times (x - p)$ is a vector potential of $F$, $A(p) = 0$, $\langle A(x), x - p \rangle = 0$, and $A$ is $r$ times continuously differentiable if $F$ is; moreover ${\operatorname{wk}_A} = \operatorname{K}_p({\operatorname{fl}_F})$. (4) If $A$ is a vector potential of $F$, a continuously differentiable $B$ is one if and only if $B - A$ is curl-free; in particular $A + \operatorname{grad} g$ is one for twice continuously differentiable $g$, and on a star-shaped open set these are all of them. (5) If $F$ is continuously differentiable with $\operatorname{div} F = 0$ on an arbitrary open $U$, then $F$ has a vector potential on every ball $B(x, r) \subseteq U$.
:::

## 직관

퍼텐셜은 그래디언트가 $F$인 함수이고, 벡터 퍼텐셜은 컬이 $F$인 벡터장입니다. 형식으로 옮기면 두 문제는 같은 모양입니다. 앞의 것은 $1$-형식 ${\operatorname{wk}_F}$가, 뒤의 것은 $2$-형식 ${\operatorname{fl}_F}$가 완전 형식인지를 묻습니다. 필요한 조건도 같은 자리에서 나옵니다. 앞에서는 회전이 없다는 것, 뒤에서는 발산이 $0$이라는 것이고, 둘 다 형식을 한 번 외미분해 $0$인지 보는 것입니다.

(3)의 식은 미분형식의 푸앵카레 보조정리의 식을 벡터로 읽은 것입니다. $\langle a, u \times v \rangle = \langle a \times u, v \rangle$이므로, 유량 형식의 첫째 자리에 $x - p$를 넣으면 $F(x_t) \times (x - p)$의 일 형식이 됩니다. $x_t = (1 - t)p + tx$입니다. $t$를 곱한 것은 $2$-형식의 가중치 $t^{k-1}$에서 온 것입니다. 이것을 빼면 컬이 $F$와 달라질 수 있습니다. 이렇게 만든 $A(x)$는 늘 $x - p$에 수직입니다.

퍼텐셜은 연결 열린집합에서 상수만큼만 달라질 수 있지만, 벡터 퍼텐셜은 (4)처럼 그래디언트 하나만큼 달라질 수 있습니다. 그래서 (3)의 $A$보다 간단한 벡터 퍼텐셜이 있을 수 있습니다.

별 모양이라는 가정은 $p$에서 $x$까지의 선분이 $U$에 들도록 하는 데 쓰입니다. (5)는 어느 점의 둘레에서나 벡터 퍼텐셜이 있다고 말하지만, $U$ 전체에서 정의된 하나가 있다고는 말하지 않습니다.

## 증명

:::idea
모두 유량 형식과 일 형식으로 옮긴다. (3)은 미분형식의 푸앵카레 보조정리를 ${\operatorname{fl}_F}$에 쓰고, 끼워 넣기 $u \lrcorner {\operatorname{fl}_a} = {\operatorname{wk}_{a \times u}}$로 답을 벡터장으로 읽는다.
:::

:::hint
$\operatorname{div} F = 0$은 ${\operatorname{fl}_F}$가 닫힌 형식이라는 말이다. $k = 2$이므로 $\operatorname{K}_p$의 가중치는 $t$이다.
:::

:::proof
"벡터장 ($n$)", "완전 ($n$)", "형식판 ($n$)"은 차례로 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], [[closed-and-exact-forms|닫힌 형식과 완전 형식]], [[poincare-lemma-for-forms|미분형식의 푸앵카레 보조정리]]의 번호이다.

**(1)** (i) 벡터장 (4)에 의해 $d({\operatorname{wk}_A}) = {\operatorname{fl}_{\operatorname{curl} A}}$이고, 벡터장 (1)의 (i)의 유일성에 의해 이것이 ${\operatorname{fl}_F}$와 같은 것은 정확히 $\operatorname{curl} A = F$일 때이다. (ii) 벡터장 (1)의 (i), (ii)에 의해 $U$ 위의 연속미분가능한 $1$-형식은 정확히 연속미분가능한 벡터장 $A$의 ${\operatorname{wk}_A}$이다. (i)과 완전 형식의 정의에서 나온다. (iii) ${\operatorname{wk}_A}|_V = {\operatorname{wk}_{A|_V}}$이고 ${\operatorname{fl}_F}|_V = {\operatorname{fl}_{F|_V}}$이므로(벡터장 (1)의 (iii)) [[exterior-derivative|외미분]]의 (3)과 (i)에서 앞 문장이 나온다. 뒤 문장은 벡터장 (7)의 컬의 선형성이다.

**(2)** $A$가 두 번 연속미분가능하면 ${\operatorname{wk}_A}$도 그렇고(벡터장 (1)의 (ii)), 완전 (1)에 의해 ${\operatorname{fl}_F} = d({\operatorname{wk}_A})$는 닫힌 형식이다. 닫힌 형식은 연속미분가능하므로 $F$가 연속미분가능하고, 완전 (7)에 의해 $\operatorname{div} F = 0$이다.

**(3)** $x_t = (1 - t)p + tx$로 쓴다. 완전 (7)에 의해 ${\operatorname{fl}_F}$는 닫힌 $2$-형식이다. $\operatorname{K}_p$의 정의와 [[forms-on-r3-and-cross-product|벡터 끼워 넣기와 ℝ³ 의 교대형식]]의 (7)의 (iv)에 의해, 모든 $x \in U$와 $v \in \mathbb{R}^3$에서
$$
\begin{aligned}
&\operatorname{K}_p({\operatorname{fl}_F})(x)(v) \\
&\ = \int_0^1 t\,{\operatorname{fl}_{F(x_t)}}(x - p, v)\,dt \\
&\ = \int_0^1 t\,\langle F(x_t) \times (x - p), v \rangle\,dt
\end{aligned}
$$
이다. $a \in \mathbb{R}^3$의 함수 $\langle a \times (x - p), v \rangle$은 [[cross-product|외적]]의 (1)의 (i)에 의해 선형이므로 $\sum_i a_i\langle e_i \times (x - p), v \rangle$이다. $a = F(x_t)$로 두고 [[linearity-of-the-integral|적분의 선형성]]의 (4)를 쓰면 위의 값은 $\sum_i M_i(x)\langle e_i \times (x - p), v \rangle = \langle A(x), v \rangle$이다. 따라서 $\operatorname{K}_p({\operatorname{fl}_F}) = {\operatorname{wk}_A}$이고 (iii)이 나온다.

형식판 (1)의 (ii)에 의해 ${\operatorname{wk}_A}$는 연속미분가능하고, $F$가 $r$번 연속미분가능하면 ${\operatorname{wk}_A}$도 그렇다. 벡터장 (1)의 (ii)로 옮기면 $A$가 연속미분가능하다는 것과 (ii)이다. 형식판 (3)에 의해 $d({\operatorname{wk}_A}) = {\operatorname{fl}_F}$이므로 (1)의 (i)에 의해 $A$는 $F$의 벡터 퍼텐셜이다. $x = p$이면 $x - p = 0$이므로 $A(p) = 0$이고, 외적의 (3)에 의해 $\langle A(x), x - p \rangle = 0$이다.

**(4)** (i) 컬의 선형성(벡터장 (7))에 의해 $\operatorname{curl}(B - A) = \operatorname{curl} B - F$이다. 벡터장 (5)의 (iii)에 의해 $B - A$가 회전이 없는 것은 정확히 이것이 $0$일 때이다. $g$가 두 번 연속미분가능하면 벡터장 (6)의 (ii)에 의해 $\operatorname{grad} g$는 회전이 없는 벡터장이다. (ii) $B$가 $F$의 벡터 퍼텐셜이면 $B - A$는 회전이 없으므로 [[poincare-lemma|푸앵카레 보조정리]]의 (2)에 의해 퍼텐셜 $g$를 갖고, [[curl-free-vector-field|회전이 없는 벡터장]]의 (3)에 의해 $g$는 두 번 연속미분가능하다. [[potential-of-a-vector-field|퍼텐셜]]의 정의에 의해 $B - A = \operatorname{grad} g$이다. 거꾸로는 (i)이다.

**(5)** $F|_{B(x, r)}$의 발산은 $0$이고 $B(x, r)$는 그 중심에 대해 별 모양이므로([[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 (1)) (3)을 쓴다.
:::

## 예시와 반례

:::example[좌표축마다 다른 비율로 늘어나는 흐름]
$\mathbb{R}^3$에서 $F(x) = (x_1, 2x_2, -3x_3)$이면 $\operatorname{div} F = 1 + 2 - 3 = 0$입니다. $p = 0$으로 두면 $M_i(x) = \int_0^1 t^2F_i(x)\,dt = \frac{1}{3}F_i(x)$이므로
$$
\begin{aligned}
A(x) &= \tfrac{1}{3}F(x) \times x \\
&= \tfrac{1}{3}(5x_2x_3,\ -4x_1x_3, \\
&\qquad\ \ -x_1x_2)
\end{aligned}
$$
입니다. $\operatorname{curl} A$의 첫째 성분은 $\frac{1}{3}(-x_1 + 4x_1) = x_1$, 둘째는 $\frac{1}{3}(5x_2 + x_2) = 2x_2$, 셋째는 $\frac{1}{3}(-4x_3 - 5x_3) = -3x_3$입니다.
:::

:::example[더 간단한 벡터 퍼텐셜]
상수 벡터장 $F = e_3$의 벡터 퍼텐셜을 $p = 0$에서 (3)으로 구하면 $M = \frac{1}{2}e_3$이고
$$
\begin{aligned}
A(x) &= \tfrac{1}{2}e_3 \times x \\
&= \tfrac{1}{2}(-x_2, x_1, 0)
\end{aligned}
$$
입니다. $B(x) = (0, x_1, 0)$도 벡터 퍼텐셜입니다. $B(x) - A(x) = \frac{1}{2}(x_2, x_1, 0)$은 $\frac{1}{2}x_1x_2$의 그래디언트이므로 (4)의 (i)과 맞습니다.
:::

:::counterexample[발산이 0 이 아닌 벡터장에 (3)의 식을 쓴 경우]
$F(x) = x$이면 $\operatorname{div} F = 3$입니다. $p = 0$에서 (3)의 식은 $\frac{1}{3}x \times x = 0$을 주고, 그 컬은 $0$이지 $F$가 아닙니다. $F$를 컬로 갖는 두 번 연속미분가능한 벡터장은 (2)에 의해 없습니다.
:::

:::counterexample[가중치 t 를 빼고 적분한 경우]
$F = e_3$, $p = 0$에서 $t$를 곱하지 않고 $\int_0^1 F((1 - t)p + tx)\,dt \times (x - p)$를 계산하면 $e_3 \times x$가 되고, 그 컬은 $2e_3$입니다.
:::

## 확인 질문

:::check[축을 도는 흐름의 벡터 퍼텐셜]
$\mathbb{R}^3$에서 $F(x) = (-x_2, x_1, 0)$의 벡터 퍼텐셜을 (3)으로 하나 구하세요.

**답.** $\partial_1(-x_2) + \partial_2x_1 = 0$이므로 $\operatorname{div} F = 0$입니다. $p = 0$이면 $A(x) = \frac{1}{3}F(x) \times x$이고
$$
\begin{aligned}
A(x) = \tfrac{1}{3}(&x_1x_3,\ x_2x_3, \\
&-x_1^2 - x_2^2)
\end{aligned}
$$
입니다. $\operatorname{curl} A = \frac{1}{3}(-2x_2 - x_2,\ x_1 + 2x_1,\ 0) = F$입니다.
:::

:::check[두 벡터 퍼텐셜의 발산]
$F$의 벡터 퍼텐셜 $A$, $B$의 발산은 늘 같습니까?

**답.** 아닙니다. $g(x) = x_1^2$이면 $A + \operatorname{grad} g$도 $F$의 벡터 퍼텐셜이지만 발산은 $\operatorname{div} A + 2$입니다. 컬을 정해도 발산은 정해지지 않습니다.
:::
