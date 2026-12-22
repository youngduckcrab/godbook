---
title: 연속미분가능한 사상의 규칙
title_en: Rules for Continuously Differentiable Maps
aliases: [연속미분가능성의 보존, rules for continuously differentiable maps]
kind: theorem
field: real-analysis
msc: ["26B05"]
level: undergrad
summary: 아핀 사상과 좌표 함수, 이어 붙인 벡터의 두 사영과 한쪽을 고정해 끼워 넣는 사상은 연속미분가능하다. 연속미분가능한 사상의 합, 상수배, 실숫값 함수와의 곱, 이어 붙이기, 합성, 열린 부분집합으로의 제한도 연속미분가능하고, 0 이 되지 않는 연속미분가능한 실숫값 함수의 역수와 몫도 그렇다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, metric-space-examples, open-set-in-metric-space, continuous-map, continuity-in-metric-spaces, composition-of-continuous-maps, continuity-agrees-with-analysis, linear-map, standard-inner-product, euclidean-metric-on-rn, continuity-of-maps-into-rn, rn-identifications-and-concatenation, operator-norm-properties, total-derivative, differentiation-rules-in-rn, chain-rule-for-total-derivative, partial-derivative, jacobian-matrix, continuously-differentiable-map]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.4절 8.4.2소절 Continuously differentiable functions, Corollary 8.4.7 (p.49); 8.4.3소절 연습문제 8.4.7 (p.50); 8.3절 8.3.5소절 연습문제 8.3.13 (p.45); 8.5절 8.5.1소절 Implicit function theorem, Theorem 8.5.6 의 증명 (p.55)"
    checked: original
    note: "출처 Corollary 8.4.7(p.49)은 여러 변수의 다항식이 연속미분가능하다고 진술하고, 연습문제 8.4.7(p.50)은 분모가 0 이 아닌 곳에서 유리함수가 연속미분가능함을 보이라고 한다. 이 항목은 여러 변수의 다항식(강의 '그뢰브너 기저와 다항식 연립방정식'이 다룬다)을 쓰지 않고, 그 대신 좌표 함수와 상수에서 시작해 합·곱·역수로 만든 사상이 연속미분가능하다는 규칙을 둔다. 예시 '분모가 0 이 되지 않는 유리식 성분의 사상'은 연습문제 8.4.7 과 같은 발상이다. 출처는 8.5절 음함수 정리 Theorem 8.5.6 의 증명(p.55)에서 F(x, y) = (x, f(x, y)) 에 대하여 'It is clear that F is C¹' 이라고만 적는다. 이 항목의 (2), (5), (6)은 그런 사상이 연속미분가능하다는 것을 번호로 보일 수 있게 둔 것이다. 확인 질문 '$\\mathbb{R}^3 = \\mathbb{R}^2 \\frown \\mathbb{R}^1$로 보고, $F(x \\frown y) = x \\frown \\bigl(y + x_1 x_2 e_1\\bigr)$ ($x \\in \\mathbb{R}^2$, $y \\in \\mathbb{R}^1$)로 정한 $F : \\mathbb{R}^3 \\to \\mathbb{R}^3$는 연속미분가능한가?'의 F 는 그 증명의 F(x, y) = (x, f(x, y)) 와 같은 꼴이고, 출처 연습문제 8.3.13(p.45: f(x, y) = (x, y + φ(x)) 가 미분가능함을 보이고 f′ 을 구하라)과 같은 발상이다."
  - ref: trench-real-analysis
    loc: "5.3 Partial Derivatives and the Differential, Theorem 5.3.9, Example 5.3.8, trench_real_analysis.tex:23265–23275, 23368–23382"
    checked: original
    note: "출처 Theorem 5.3.9(tex:23265)는 실숫값 함수가 미분가능하면 합, 곱, 그리고 분모가 0 이 아닌 몫도 미분가능하다고 진술한다. 이 항목의 (3), (4), (7)은 미분가능 대신 연속미분가능에 대한 같은 꼴이다. 예시 '분모가 0 이 되지 않는 유리식 성분의 사상'은 출처 Example 5.3.8(tex:23368: (x² + y²)/(x − y) 의 편도함수를 구하고 x ≠ y 에서 연속미분가능하다고 적는다)과 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(출처 주장 대조, 경계 문장). 자기 검토에서 근거 없는 반례 문장·제목, ‖x‖ 의 원점에서 거짓이던 직관 문장 둘, 기호 겹침(J₁, ι)을 고쳤다."
added: 2026-12-02
---

:::statement
$\ell$, $m$, $n$은 자연수이다. $\mathbb{R}^n$ 등에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고, 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이다. 성분 함수, 실숫값 함수와 사상의 곱 $\varphi f$, 두 실숫값 함수의 합과 곱은 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 것이고, 이어 붙인 벡터 $x \frown y$와 이어 붙인 사상 $f \frown g$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)와 [[differentiation-rules-in-rn|전미분의 규칙]]의 것이다. 아래에서 $U$는 $\mathbb{R}^n$의 열린집합이다.

1. (아핀 사상과 좌표 함수) $T \in L(\mathbb{R}^n, \mathbb{R}^m)$이고 $b \in \mathbb{R}^m$이며 모든 $x \in U$에서 $f(x) = Tx + b$인 $f : U \to \mathbb{R}^m$은 연속미분가능하고, 모든 $x \in U$에서 $Df(x) = T$이다. 특히 상수 사상과 선형사상을 $U$로 제한한 사상은 연속미분가능하다. 또 $k \in \{1, \dots, n\}$이면 $x$에서의 값이 $x_k$인 $k$번째 좌표 함수를 $U$로 제한한 실숫값 함수는 연속미분가능하다.
2. (이어 붙인 벡터의 사영과 끼워 넣기) $\mathbb{R}^{n+m}$의 원소 $x \frown y$에서의 값이 차례로 $x$, $y$인 함수 $P_1 : \mathbb{R}^{n+m} \to \mathbb{R}^n$, $P_2 : \mathbb{R}^{n+m} \to \mathbb{R}^m$이 있고 둘은 선형사상이다. $y_0 \in \mathbb{R}^m$, $x_0 \in \mathbb{R}^n$이면 $x$에서의 값이 $x \frown y_0$인 사상 $\mathbb{R}^n \to \mathbb{R}^{n+m}$과 $y$에서의 값이 $x_0 \frown y$인 사상 $\mathbb{R}^m \to \mathbb{R}^{n+m}$은 (1)의 아핀 사상이고, 그 전미분은 모든 점에서 차례로 $h$를 $h \frown 0_{\mathbb{R}^m}$으로, $k$를 $0_{\mathbb{R}^n} \frown k$로 보내는 선형사상이다. 따라서 이 네 사상을 열린집합으로 제한한 것은 모두 연속미분가능하다.
3. (합과 상수배) $f, \tilde{f} : U \to \mathbb{R}^m$이 연속미분가능하고 $\alpha$가 실수이면 $f + \tilde{f}$와 $\alpha f$는 연속미분가능하다. 실숫값 함수 $\varphi, \psi : U \to \mathbb{R}$가 연속미분가능하면 $\varphi + \psi$와 $\alpha\varphi$도 그렇다.
4. (곱) 실숫값 함수 $\varphi : U \to \mathbb{R}$와 $f : U \to \mathbb{R}^m$이 연속미분가능하면 $\varphi f$는 연속미분가능하다. 실숫값 함수 $\varphi, \psi : U \to \mathbb{R}$가 연속미분가능하면 곱 $\varphi\psi$도 그렇다.
5. (이어 붙이기) $f : U \to \mathbb{R}^m$과 $g : U \to \mathbb{R}^\ell$에 대하여 $f \frown g : U \to \mathbb{R}^{m+\ell}$이 연속미분가능한 것은 정확히 $f$와 $g$가 모두 연속미분가능할 때이다.
6. (합성) $V$가 $\mathbb{R}^m$의 열린집합이고, $f : U \to \mathbb{R}^m$이 연속미분가능하며 모든 $x \in U$에서 $f(x) \in V$이고, $g : V \to \mathbb{R}^\ell$이 연속미분가능하다고 하자. 그러면 $x \in U$에서의 값이 $g(f(x))$인 사상 $g \circ f : U \to \mathbb{R}^\ell$은 연속미분가능하고, 모든 $x \in U$에서 $D(g \circ f)(x) = Dg(f(x)) \circ Df(x)$이다. $g$ 대신 연속미분가능한 실숫값 함수 $\psi : V \to \mathbb{R}$이면 실숫값 함수 $\psi \circ f$가 연속미분가능하다.
7. (역수와 몫) 실숫값 함수 $\varphi : U \to \mathbb{R}$가 연속미분가능하고 모든 $x \in U$에서 $\varphi(x) \ne 0$이라 하자. 그러면 $x$에서의 값이 $\varphi(x)^{-1}$인 함수 $1/\varphi : U \to \mathbb{R}$는 연속미분가능하고, 모든 $x \in U$와 $j$에서 $\partial_j (1/\varphi)(x) = -\partial_j \varphi(x) \bigl(\varphi(x)^2\bigr)^{-1}$이다. 여기에 더해 $\psi : U \to \mathbb{R}$가 연속미분가능하면 $x$에서의 값이 $\psi(x)\varphi(x)^{-1}$인 함수 $\psi/\varphi$도 연속미분가능하다.
8. (제한) $f : U \to \mathbb{R}^m$이 연속미분가능하고 $W \subseteq U$가 열린집합이면, $f$를 $W$로 제한한 사상 $f|_W$는 연속미분가능하고 모든 $x \in W$에서 $D(f|_W)(x) = Df(x)$이다. 실숫값 함수도 같다.
:::

:::english
$\ell$, $m$, $n$ are natural numbers. $\mathbb{R}^n$ and the other spaces carry the euclidean metric, and continuous differentiability is as in the entry on continuously differentiable maps. Component functions, the product $\varphi f$ of a real-valued function and a map, and sums and products of real-valued functions are as in the entry on continuity of $\mathbb{R}^m$-valued functions, and concatenated vectors $x \frown y$ and concatenated maps $f \frown g$ are as in (4) of the entry on $\mathbb{R}^1$, $\mathbb{R}^2$ and concatenation and in the entry on rules for the total derivative. Below, $U$ is an open subset of $\mathbb{R}^n$.

1. (Affine maps and coordinate functions) If $T \in L(\mathbb{R}^n, \mathbb{R}^m)$, $b \in \mathbb{R}^m$, and $f : U \to \mathbb{R}^m$ satisfies $f(x) = Tx + b$ for all $x \in U$, then $f$ is continuously differentiable and $Df(x) = T$ for all $x \in U$. In particular constant maps and restrictions of linear maps to $U$ are continuously differentiable. Moreover, for $k \in \{1, \dots, n\}$, the restriction to $U$ of the $k$th coordinate function, whose value at $x$ is $x_k$, is a continuously differentiable real-valued function.
2. (Projections and insertions for concatenated vectors) There are functions $P_1 : \mathbb{R}^{n+m} \to \mathbb{R}^n$ and $P_2 : \mathbb{R}^{n+m} \to \mathbb{R}^m$ whose values at the element $x \frown y$ of $\mathbb{R}^{n+m}$ are $x$ and $y$ respectively, and both are linear maps. If $y_0 \in \mathbb{R}^m$ and $x_0 \in \mathbb{R}^n$, then the map $\mathbb{R}^n \to \mathbb{R}^{n+m}$ whose value at $x$ is $x \frown y_0$ and the map $\mathbb{R}^m \to \mathbb{R}^{n+m}$ whose value at $y$ is $x_0 \frown y$ are affine maps as in (1), and their total derivatives at every point are the linear maps sending $h$ to $h \frown 0_{\mathbb{R}^m}$ and $k$ to $0_{\mathbb{R}^n} \frown k$, respectively. Hence the restrictions of these four maps to open sets are all continuously differentiable.
3. (Sums and scalar multiples) If $f, \tilde{f} : U \to \mathbb{R}^m$ are continuously differentiable and $\alpha$ is a real number, then $f + \tilde{f}$ and $\alpha f$ are continuously differentiable. If real-valued functions $\varphi, \psi : U \to \mathbb{R}$ are continuously differentiable, so are $\varphi + \psi$ and $\alpha\varphi$.
4. (Products) If a real-valued function $\varphi : U \to \mathbb{R}$ and $f : U \to \mathbb{R}^m$ are continuously differentiable, then $\varphi f$ is continuously differentiable. If real-valued functions $\varphi, \psi : U \to \mathbb{R}$ are continuously differentiable, so is the product $\varphi\psi$.
5. (Concatenation) For $f : U \to \mathbb{R}^m$ and $g : U \to \mathbb{R}^\ell$, the map $f \frown g : U \to \mathbb{R}^{m+\ell}$ is continuously differentiable exactly when both $f$ and $g$ are continuously differentiable.
6. (Composition) Let $V$ be an open subset of $\mathbb{R}^m$, let $f : U \to \mathbb{R}^m$ be continuously differentiable with $f(x) \in V$ for all $x \in U$, and let $g : V \to \mathbb{R}^\ell$ be continuously differentiable. Then the map $g \circ f : U \to \mathbb{R}^\ell$ whose value at $x \in U$ is $g(f(x))$ is continuously differentiable, and $D(g \circ f)(x) = Dg(f(x)) \circ Df(x)$ for all $x \in U$. If instead of $g$ we have a continuously differentiable real-valued function $\psi : V \to \mathbb{R}$, then the real-valued function $\psi \circ f$ is continuously differentiable.
7. (Reciprocals and quotients) Let a real-valued function $\varphi : U \to \mathbb{R}$ be continuously differentiable with $\varphi(x) \ne 0$ for all $x \in U$. Then the function $1/\varphi : U \to \mathbb{R}$ whose value at $x$ is $\varphi(x)^{-1}$ is continuously differentiable, and $\partial_j (1/\varphi)(x) = -\partial_j \varphi(x) \bigl(\varphi(x)^2\bigr)^{-1}$ for all $x \in U$ and $j$. If moreover $\psi : U \to \mathbb{R}$ is continuously differentiable, then the function $\psi/\varphi$ whose value at $x$ is $\psi(x)\varphi(x)^{-1}$ is also continuously differentiable.
8. (Restriction) If $f : U \to \mathbb{R}^m$ is continuously differentiable and $W \subseteq U$ is open, then the restriction $f|_W$ of $f$ to $W$ is continuously differentiable and $D(f|_W)(x) = Df(x)$ for all $x \in W$. The same holds for real-valued functions.
:::

## 직관

연속미분가능한 사상은 미분가능하고 그 전미분이 연속인 사상입니다. 그래서 이 규칙들은 전미분의 규칙에 "연속이 유지된다"를 덧붙인 것입니다. 합의 전미분은 전미분의 합이고 합성의 전미분은 전미분의 합성이므로, 연속인 것끼리 더하거나 합성하면 다시 연속이라는 사실로 끝납니다((3), (6)). 곱과 역수는 편도함수로 보는 쪽이 짧습니다. 편도함수의 곱·몫의 규칙이 연속인 함수들의 식을 주기 때문입니다((4), (7)).

벽돌로 집을 짓는 것에 견주면, (1)과 (2)가 벽돌이고 (3)–(8)이 벽돌을 쌓는 방법입니다. 좌표 함수와 상수에서 시작해 이 방법들로 만든 사상, 예를 들어 성분이 좌표의 곱과 합이거나 0 이 되지 않는 분모를 가진 분수인 사상은 모두 연속미분가능합니다. (2)의 사영과 끼워 넣기는 변수를 두 묶음으로 나눌 때, 곧 $\mathbb{R}^{n+m}$의 점을 $x \frown y$로 보고 한 묶음만 움직일 때 쓰는 벽돌입니다.

## 증명

:::idea
전미분이 있는 규칙(합, 합성, 아핀 사상)은 전미분의 식에 선형사상값 함수의 연속의 규칙을 쓰고, 곱과 역수는 [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)로 편도함수의 연속을 확인한다.
:::

:::hint
$x$에서 $Dg(f(x))$로 가는 함수는 연속인 $f$와 연속인 $Dg$의 합성입니다.
:::

:::hint
$\varphi$가 $x$에서 연속이고 $\varphi(x) \ne 0$이면, $x$ 가까이에서는 $|\varphi(y)| > \tfrac{1}{2}|\varphi(x)|$입니다.
:::

:::proof
"연속미분 (n)"은 [[continuously-differentiable-map|연속미분가능한 사상]]의 번호, "전미분 (n)"은 [[total-derivative|전미분]]의 번호, "규칙 (n)"은 [[differentiation-rules-in-rn|전미분의 규칙]]의 번호, "노름 거리 (n)"은 [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 번호, "성분 연속 (n)"은 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 번호, "편도함수 (n)"은 [[partial-derivative|편도함수와 방향 미분계수]]의 번호, "이어 붙이기 (n)"은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 번호이다. 실숫값 함수 $\varphi$가 연속미분가능하다는 것은 정의에 의해 $\varphi e_1$이 그렇다는 것이고, 연속미분 (1)에 의해 모든 $\partial_j \varphi$가 $U$ 위에서 있고 연속이라는 것이다.

**(1).** 전미분 (3)에 의해 $f$는 $U$에서 미분가능하고 모든 점에서 $Df(x) = T$이다. 곧 $Df$는 값이 $T$인 상수함수이고 노름 거리 (5)의 (iii)에 의해 연속이다. 상수 사상은 $T = o$인 경우이고, 선형사상의 제한은 $b = 0_{\mathbb{R}^m}$인 경우이다. 좌표 함수: [[standard-inner-product|표준내적]]의 (2)에 의해 $x_k e_1 = \langle e_k, x \rangle e_1$이고, 전미분 (5)의 (i)에 의해 $x$에서 이 값으로 가는 사상 $\mathbb{R}^n \to \mathbb{R}^1$은 선형사상이다. 그 제한에 앞 문장을 쓰면 좌표 함수의 $e_1$배는 연속미분가능하다.

**(2).** 이어 붙이기 (i)에 의해 $\mathbb{R}^{n+m}$의 모든 원소 $z$는 정확히 하나의 $(x, y)$로 $z = x \frown y$이므로 $P_1$, $P_2$가 정해진다. $z = x \frown y$, $z' = x' \frown y'$이고 $\alpha$가 실수이면 이어 붙이기 (ii)에 의해 $z + z' = (x + x') \frown (y + y')$이고 $\alpha z = (\alpha x) \frown (\alpha y)$이므로 $P_1(z + z') = P_1 z + P_1 z'$, $P_1(\alpha z) = \alpha P_1 z$이고 $P_2$도 같다. 곧 둘은 [[linear-map|선형사상]]이다.

$h$에서의 값이 $h \frown 0_{\mathbb{R}^m}$인 함수 $S_1 : \mathbb{R}^n \to \mathbb{R}^{n+m}$은 이어 붙이기 (ii)에 의해 선형사상이고($(h + h') \frown 0 = (h \frown 0) + (h' \frown 0)$, $\alpha(h \frown 0) = (\alpha h) \frown 0$), 같은 (ii)에 의해 $x \frown y_0 = (x \frown 0_{\mathbb{R}^m}) + (0_{\mathbb{R}^n} \frown y_0) = S_1 x + (0_{\mathbb{R}^n} \frown y_0)$이다. 따라서 $x$에서 $x \frown y_0$로 가는 사상은 (1)의 아핀 사상이고 그 전미분은 모든 점에서 $S_1$이다. $y$에서 $x_0 \frown y$로 가는 사상도 같은 방법으로, $k$에서의 값이 $0_{\mathbb{R}^n} \frown k$인 선형사상과 상수 $x_0 \frown 0_{\mathbb{R}^m}$의 합이다. 끝 문장은 (1)이다.

**(3).** 규칙 (1)에 의해 $f + \tilde{f}$와 $\alpha f$는 $U$에서 미분가능하고 모든 $x$에서 $D(f + \tilde{f})(x) = Df(x) + D\tilde{f}(x)$, $D(\alpha f)(x) = \alpha Df(x)$이다. $Df$, $D\tilde{f}$가 연속이고 값이 $\alpha$인 상수함수 $U \to \mathbb{R}$는 성분 연속 (2)에 의해 연속이므로, 노름 거리 (5)의 (ii)에 의해 두 전미분은 연속이다. 실숫값 함수: 모든 $x$에서 $(\varphi + \psi)(x)e_1 = \varphi(x)e_1 + \psi(x)e_1$이고 $(\alpha\varphi)(x)e_1 = \alpha(\varphi(x)e_1)$이므로([[real-function-space|실숫값 함수의 공간]]의 연산) $(\varphi + \psi)e_1 = \varphi e_1 + \psi e_1$, $(\alpha\varphi)e_1 = \alpha(\varphi e_1)$이고 앞의 것을 쓴다.

**(4).** $\varphi f$의 $k$번째 성분 함수는 $\varphi f_k$이다(성분 연속의 머리말). 연속미분 (2)에 의해 $f_k$는 연속미분가능하고, 연속미분 (3)에 의해 $\varphi$와 $f_k$는 연속이다. 편도함수 (5)의 곱의 규칙에 의해 $U$의 모든 점 $x$에서 $\partial_j(\varphi f_k)(x)$가 있고 $\partial_j \varphi(x) f_k(x) + \varphi(x) \partial_j f_k(x)$이다. 이 함수는 연속인 함수들의 곱과 합이므로 성분 연속 (2)에 의해 연속이다. 연속미분 (1)의 (나)에 의해 $\varphi f$는 연속미분가능하다. $\varphi\psi$도 같은 계산으로 연속미분 (1)의 실숫값 함수의 문장을 쓴다.

**(5).** 이어 붙이기의 정의에 의해 $f \frown g$의 $i$번째 성분 함수는 $i \le m$이면 $f_i$이고 $m < i \le m + \ell$이면 $g_{i - m}$이다. 연속미분 (2)에 의해 $f \frown g$가 연속미분가능한 것은 정확히 이 성분 함수들이 모두 연속미분가능할 때이고, 같은 (2)를 $f$와 $g$에 쓰면 그것은 정확히 $f$와 $g$가 모두 연속미분가능할 때이다.

**(6).** [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (2)에 의해 $g \circ f$는 $U$에서 미분가능하고, 그 항목의 (1)에 의해 모든 $x \in U$에서 $D(g \circ f)(x) = Dg(f(x)) \circ Df(x)$이다. 연속미분 (3)에 의해 $f$는 $\mathbb{R}^m$으로의 사상으로서 연속이고, [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (1)에 의해 같은 값을 갖는 $U$에서 부분공간 $V$로의 함수도 연속이다. $Dg : V \to L(\mathbb{R}^m, \mathbb{R}^\ell)$이 연속이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $x$에서 $Dg(f(x))$로 가는 함수 $U \to L(\mathbb{R}^m, \mathbb{R}^\ell)$은 연속이다. 노름 거리 (5)의 (ii)에 의해 $x$에서 $Dg(f(x)) \circ Df(x)$로 가는 함수는 연속이다. 실숫값 함수: 모든 $x$에서 $(\psi e_1)(f(x)) = \psi(f(x))e_1$이므로 $(\psi e_1) \circ f = (\psi \circ f)e_1$이고, 앞의 것을 $g = \psi e_1$에 쓴다.

**(7).** 먼저 $1/\varphi$가 연속임을 보인다. $x \in U$와 양수 $\varepsilon$을 잡고 $c = |\varphi(x)|$로 두면 [[absolute-value|절댓값]]의 (2)에 의해 $0 < c$이다. $\varphi$가 $x$에서 연속이므로([[continuity-in-metric-spaces|거리공간의 연속]]의 (1)) $d(y, x) < \delta$인 모든 $y \in U$에서 $|\varphi(y) - \varphi(x)| < \min\{2^{-1}c,\ 2^{-1}c^2\varepsilon\}$인 양수 $\delta$가 있다. 그런 $y$에서 [[triangle-inequality|삼각부등식]]의 (2)와 절댓값 (6)에 의해 $c - |\varphi(y)| \le |\varphi(y) - \varphi(x)| < 2^{-1}c$이므로 $2^{-1}c < |\varphi(y)|$이고,

$$
\begin{aligned}
&\bigl|\varphi(y)^{-1} - \varphi(x)^{-1}\bigr| \\
&\quad = |\varphi(x) - \varphi(y)|\, |\varphi(y)|^{-1} c^{-1} \\
&\quad < 2^{-1}c^2\varepsilon \cdot 2c^{-1} \cdot c^{-1} = \varepsilon
\end{aligned}
$$

이다([[real-number-arithmetic]]의 (K1)–(K6), 절댓값 (4), (9), [[order-properties-of-reals|실수의 순서의 성질]]의 (6)의 (ii), (11)의 (ii)). 따라서 $1/\varphi$는 $x$에서 연속이다.

모든 $x \in U$에서 $\varphi(x) \ne 0$이므로, 값이 $1$인 상수함수를 분자로 두고 편도함수 (5)의 몫의 규칙과 (6)의 (i)을 쓰면 $\partial_j(1/\varphi)(x)$가 있고 $\bigl(0 \cdot \varphi(x) - 1 \cdot \partial_j \varphi(x)\bigr)\bigl(\varphi(x)^2\bigr)^{-1} = -\partial_j \varphi(x) \bigl(\varphi(x)^2\bigr)^{-1}$이다. 이 함수는 $-\partial_j \varphi$와 $1/\varphi$, $1/\varphi$의 곱이므로 성분 연속 (2)에 의해 연속이고, 연속미분 (1)에 의해 $1/\varphi$는 연속미분가능하다. $\psi/\varphi$는 $\psi$와 $1/\varphi$의 곱이므로 (4)에 의해 연속미분가능하다.

**(8).** 전미분 (4)의 (i)에 의해 $f|_W$는 $W$에서 미분가능하고 모든 $x \in W$에서 $D(f|_W)(x) = Df(x)$이다. 곧 $D(f|_W)$는 $Df$를 $W$로 제한한 함수이다. $W$에 $U$의 부분공간 거리를 주어도 $\mathbb{R}^n$의 부분공간 거리와 같은 거리이므로, [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)의 (c)를 그대로 읽으면 연속함수 $Df$의 제한은 연속이다. 실숫값 함수 $\varphi$는 $(\varphi|_W)e_1 = (\varphi e_1)|_W$이므로 앞의 것을 쓴다.
:::

## 예시와 반례

:::example[분모가 0 이 되지 않는 유리식 성분의 사상]
$f(x) = \bigl(x_1 x_2,\ x_1 (1 + x_2 x_2)^{-1}\bigr)$로 정한 $f : \mathbb{R}^2 \to \mathbb{R}^2$를 생각합니다. 모든 $x$에서 $1 + x_2 x_2 \ge 1 > 0$이므로([[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (ii), (iii)과 (2)의 (i)) 분모는 $0$이 되지 않습니다. (1)에 의해 좌표 함수와 상수가 연속미분가능하므로, (3), (4)에 의해 $x_1 x_2$와 $1 + x_2 x_2$가, (7)에 의해 둘째 성분이 연속미분가능하고, [[continuously-differentiable-map|연속미분가능한 사상]]의 (2)에 의해 $f$가 연속미분가능합니다.

(7)의 식과 [[partial-derivative|편도함수와 방향 미분계수]]의 (5)로 계산하면 둘째 성분의 편도함수는 $\partial_1 f_2(x) = (1 + x_2^2)^{-1}$, $\partial_2 f_2(x) = -2x_1 x_2 (1 + x_2^2)^{-2}$이고, $p = (1, 1)$에서 [[jacobian-matrix|야코비 행렬]]의 첫째 행은 $(1, 1)$, 둘째 행은 $(\tfrac{1}{2}, -\tfrac{1}{2})$입니다.
:::

## 확인 질문

:::check[$f(x) = (x_1 + x_2, x_1 x_2)$인 $f : \mathbb{R}^2 \to \mathbb{R}^2$와 $\psi(y) = y_1 y_1 - 2y_2$인 $\psi : \mathbb{R}^2 \to \mathbb{R}$에 대하여 $\psi \circ f$는 연속미분가능한가, 그리고 그 값은?]
그렇습니다. (1), (3), (4)와 [[continuously-differentiable-map|연속미분가능한 사상]]의 (2)에 의해 $f$와 $\psi$는 연속미분가능하고, (6)에 의해 $\psi \circ f$도 그렇습니다. 값은 $(x_1 + x_2)^2 - 2x_1 x_2 = x_1^2 + x_2^2$입니다.
:::

:::check[$\mathbb{R}^3 = \mathbb{R}^2 \frown \mathbb{R}^1$로 보고, $F(x \frown y) = x \frown \bigl(y + x_1 x_2 e_1\bigr)$ ($x \in \mathbb{R}^2$, $y \in \mathbb{R}^1$)로 정한 $F : \mathbb{R}^3 \to \mathbb{R}^3$는 연속미분가능한가?]
그렇습니다. (2)의 $P_1$, $P_2$에 대하여 $F = P_1 \frown \bigl(P_2 + (\pi_1 \circ P_1)(\pi_2 \circ P_1)e_1\bigr)$이고, 여기서 $\pi_j$는 $\mathbb{R}^2$의 $j$번째 좌표 함수입니다. (1), (2)에 의해 $P_1$, $P_2$, $\pi_j$가 연속미분가능하고, (6)과 (4)에 의해 실숫값 함수 $(\pi_1 \circ P_1)(\pi_2 \circ P_1)$이 연속미분가능합니다. 실숫값 함수의 연속미분가능의 정의에 의해 그 $e_1$배도 그렇고, (3)과 (5)에 의해 $F$가 연속미분가능합니다.
:::
