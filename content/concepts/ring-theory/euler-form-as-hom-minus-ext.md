---
title: Hom 과 Ext¹ 의 차원의 차
title_en: The Difference of the Dimensions of Hom and Ext¹
aliases: [오일러 형식과 Hom과 Ext, Hom의 차원에서 Ext¹의 차원을 뺀 값, Euler form as Hom minus Ext, Euler-Ringel form]
kind: theorem
field: ring-theory
msc: ["16G20", "16E30"]
level: undergrad
summary: 두 유한차원 표현의 Hom의 차원에서 Ext¹의 차원을 뺀 값은 두 차원벡터만으로 정해진다. 꼭짓점마다의 차원의 곱을 더하고 화살표마다의 차원의 곱을 뺀 값이다. 그래서 사상이 많아지면 갈라지지 않는 확대도 그만큼 많아진다.
requires: [field, quiver, representation-of-a-quiver, subrepresentation-and-quotient-representation, first-extension-space-of-representations, sum-over-a-finite-set-in-an-abelian-group, dual-space, direct-sum-of-left-modules, rank-nullity-over-a-field]
sources:
  - ref: thomas-coxeter-groups-and-quivers
    loc: "1.1 The Euler-Ringel form, Theorem 1.1, p.2"
    checked: original
    note: "출처는 비순환 퀴버에서 Hom 의 차원에서 Ext¹ 의 차원을 뺀 값이 차원벡터의 쌍선형 형식을 준다는 것을 다른 두 책을 가리켜 적고 증명하지 않는다. 차원벡터에만 달려 있다는 것을 안 뒤에는 꼭짓점의 단순표현의 직합에서 셈해 식을 얻을 수 있다고 적는다. 이 항목은 고리와 순환이 있는 퀴버에서도, 한 선형사상의 핵과 여핵의 차원으로 식을 바로 증명한다."
  - ref: krause-quivers-reflection-functors
    loc: "3.2 The Euler form, p.8; Lemma 4.4.2 (1), p.16"
    checked: original
    note: "(1)의 오른쪽 식을 두 정수 벡터의 쌍선형 형식으로 정한다. 그 절은 Hom, Ext 와의 관계를 적지 않는다. Lemma 4.4.2 의 (1)은 비순환 퀴버에서 이 형식의 한쪽에 P(i) 의 차원벡터를 넣거나 다른 쪽에 I(i) 의 차원벡터를 넣으면 남은 벡터의 i 에서의 값이 된다는 것이고, 단위벡터마다 확인하면 된다고 적는다."
proof: full
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체 위 무작위 표현의 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$는 [[quiver|퀴버]]이다. 고리와 방향 있는 순환이 있어도 된다. 표현, $\operatorname{Hom}_Q$, $\operatorname{End}_Q$, 차원벡터는 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것, 짧은 완전열은 [[subrepresentation-and-quotient-representation|퀴버의 부분표현과 몫표현]]의 것, $\operatorname{Ext}^1_Q$와 확대는 [[first-extension-space-of-representations|퀴버의 표현의 확대와 Ext¹]]의 것이다. 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. $V$, $W$는 $Q$의 유한차원 표현이고 $x = \underline{\dim}\,V$, $y = \underline{\dim}\,W$이다.

1. (차원의 식)
   $$
   \begin{aligned}
   &\dim_F \operatorname{Hom}_Q(V, W) \\
   &\quad - \dim_F \operatorname{Ext}^1_Q(V, W) \\
   &= \sum_{i \in Q_0} x_iy_i \\
   &\quad - \sum_{a \in Q_1} x_{\mathsf{s}(a)}\,y_{\mathsf{t}(a)}
   \end{aligned}
   $$
   이다. 따라서 왼쪽의 값은 $V$와 $W$의 차원벡터만으로 정해진다.
2. (자기 자신)
   $$
   \begin{aligned}
   &\dim_F \operatorname{End}_Q(V) \\
   &\quad - \dim_F \operatorname{Ext}^1_Q(V, V) \\
   &= \sum_{i \in Q_0} x_i^2 \\
   &\quad - \sum_{a \in Q_1} x_{\mathsf{s}(a)}\,x_{\mathsf{t}(a)}
   \end{aligned}
   $$
   이다. $V$가 영표현이 아니고 이 값이 $0$ 이하이면 $\operatorname{Ext}^1_Q(V, V) \ne \{0\}$이고, 갈라지지 않는 $V$의 $V$에 의한 확대가 있다.
3. (완전열) $0 \to V' \to V \to V'' \to 0$과 $0 \to W' \to W \to W'' \to 0$이 유한차원 표현의 짧은 완전열이고 $h(V, W) = \dim_F \operatorname{Hom}_Q(V, W) - \dim_F \operatorname{Ext}^1_Q(V, W)$로 쓰면 $h(V, W) = h(V', W) + h(V'', W)$이고 $h(V, W) = h(V, W') + h(V, W'')$이다.
:::

:::english
$F$ is a field and $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$ is a quiver; loops and oriented cycles are allowed. Representations, $\operatorname{Hom}_Q$, $\operatorname{End}_Q$ and dimension vectors; short exact sequences; $\operatorname{Ext}^1_Q$ and extensions; and sums over finite sets are as in the items on them. $V$ and $W$ are finite-dimensional representations of $Q$, with $x = \underline{\dim}\,V$ and $y = \underline{\dim}\,W$.

1. (Dimension formula)
   $$
   \begin{aligned}
   &\dim_F \operatorname{Hom}_Q(V, W) \\
   &\quad - \dim_F \operatorname{Ext}^1_Q(V, W) \\
   &= \sum_{i \in Q_0} x_iy_i \\
   &\quad - \sum_{a \in Q_1} x_{\mathsf{s}(a)}\,y_{\mathsf{t}(a)}.
   \end{aligned}
   $$
   Hence the value on the left is determined by the dimension vectors of $V$ and $W$ alone.
2. (A representation with itself)
   $$
   \begin{aligned}
   &\dim_F \operatorname{End}_Q(V) \\
   &\quad - \dim_F \operatorname{Ext}^1_Q(V, V) \\
   &= \sum_{i \in Q_0} x_i^2 \\
   &\quad - \sum_{a \in Q_1} x_{\mathsf{s}(a)}\,x_{\mathsf{t}(a)}.
   \end{aligned}
   $$
   If $V$ is not the zero representation and this value is at most $0$, then $\operatorname{Ext}^1_Q(V, V) \ne \{0\}$ and there is an extension of $V$ by $V$ that does not split.
3. (Exact sequences) If $0 \to V' \to V \to V'' \to 0$ and $0 \to W' \to W \to W'' \to 0$ are short exact sequences of finite-dimensional representations and we write $h(V, W) = \dim_F \operatorname{Hom}_Q(V, W) - \dim_F \operatorname{Ext}^1_Q(V, W)$, then $h(V, W) = h(V', W) + h(V'', W)$ and $h(V, W) = h(V, W') + h(V, W'')$.
:::

## 직관

사상의 공간의 차원은 연립방정식의 해의 차원입니다. 미지수는 꼭짓점마다의 선형사상 $f_i$의 성분이고, 방정식은 화살표마다 하나씩 있는 행렬의 등식입니다. 해의 차원은 방정식들이 얼마나 겹치는지에 달려 있어서, 차원벡터가 같은 표현 사이에서도 달라집니다.

그런데 겹치는 만큼을 따로 세면 이야기가 간단해집니다. 방정식의 개수에서 실제로 쓸모 있는 방정식의 개수를 뺀 것이 $\operatorname{Ext}^1_Q$의 차원입니다. 해의 차원에서 이것을 빼면 미지수의 개수에서 방정식의 개수를 뺀 값이 되고, 이 값에는 표현의 행렬이 나오지 않습니다.

그래서 이 식은 한쪽을 알면 다른 쪽을 알려 줍니다. 차원벡터를 그대로 두고 표현을 바꾸어 사상이 하나 늘면, 갈라지지 않는 확대의 방향도 하나 늡니다. 오른쪽의 식은 정수만으로 셈할 수 있고, 다음 단원에서는 이 식을 표현과 떼어 놓고 정수 벡터의 형식으로 따로 다룹니다.

## 증명

:::idea
$\operatorname{Hom}_Q(V, W)$와 $\operatorname{Ext}^1_Q(V, W)$는 같은 선형사상 $d_{V,W}$의 핵과 여핵이다. 차원 정리를 쓰면 상의 차원이 지워진다.
:::

:::hint
$L_{Q_0}(V, W)$와 $L_{Q_1}(V, W)$의 차원을 차원벡터로 적는다.
:::

:::proof
**(1)의 증명.** [[first-extension-space-of-representations|퀴버의 표현의 확대와 Ext¹]]의 $d = d_{V,W} : L_{Q_0}(V, W) \to L_{Q_1}(V, W)$를 쓰자. [[dual-space|쌍대공간과 쌍대기저]]의 (1)에 의해 $\dim_F L(V_i, W_j) = x_iy_j$이고, 두 공간은 유한 개의 이런 공간의 직합이므로 [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (6)에 의해
$$
\begin{aligned}
\dim_F L_{Q_0}(V, W) &= \sum_{i \in Q_0} x_iy_i, \\
\dim_F L_{Q_1}(V, W) &= \sum_{a \in Q_1} x_{\mathsf{s}(a)}\,y_{\mathsf{t}(a)}
\end{aligned}
$$
이다. $r = \dim_F \operatorname{Ran} d$라 하자. $\operatorname{Ker} d = \operatorname{Hom}_Q(V, W)$이므로 [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (2)의 (i)에 의해 $\dim_F \operatorname{Hom}_Q(V, W) = \dim_F L_{Q_0}(V, W) - r$이다. 같은 정리를 표준 사상 $L_{Q_1}(V, W) \to \operatorname{Ext}^1_Q(V, W)$에 쓰면, 이것은 전사이고 핵이 $\operatorname{Ran} d$이므로 $\dim_F \operatorname{Ext}^1_Q(V, W) = \dim_F L_{Q_1}(V, W) - r$이다. 두 식을 빼면 $r$이 지워진다.

**(2)의 증명.** 식은 (1)에서 $W = V$인 경우이다. $V$가 영표현이 아니면 $1_V \ne 0$이므로 $\dim_F \operatorname{End}_Q(V) \ge 1$이고, 값이 $0$ 이하이면 $\dim_F \operatorname{Ext}^1_Q(V, V) \ge 1$이다. 확대에 관한 문장은 퀴버의 표현의 확대와 Ext¹의 (5)이다.

**(3)의 증명.** [[subrepresentation-and-quotient-representation|퀴버의 부분표현과 몫표현]]의 (5)의 (ii)에 의해 $\underline{\dim}\,V = \underline{\dim}\,V' + \underline{\dim}\,V''$이고 $\underline{\dim}\,W = \underline{\dim}\,W' + \underline{\dim}\,W''$이다. (1)의 오른쪽은 $x$에 대하여, 그리고 $y$에 대하여 덧셈을 보존한다.
:::

## 예시와 반례

:::example[차원벡터가 같은 세 쌍]
$a : 1 \to 2$에서 차원벡터가 $(1, 1)$인 표현은 $V_a = 0$인 $U = \mathsf{S}_1 \oplus \mathsf{S}_2$와 $V_a = i_F$인 $V$ 둘뿐입니다(동형인 것은 하나로 봅니다). 식의 오른쪽은 $1 + 1 - 1 = 1$입니다. $\operatorname{End}_Q(U)$는 $2$차원이고 $\operatorname{Ext}^1_Q(U, U)$는 $1$차원입니다. $\operatorname{End}_Q(V)$는 $1$차원이고 $\operatorname{Ext}^1_Q(V, V)$는 $0$차원입니다. $U$에서 $V$로 가는 사상은 $1$차원이고 $\operatorname{Ext}^1_Q(U, V)$는 $0$차원입니다.
:::

:::example[크로네커 퀴버]
화살표 $a, b : 1 \to 2$에서 차원벡터가 $(1, 1)$이면 (2)의 값은 $1 + 1 - 2 = 0$입니다. 그러므로 이 차원벡터를 갖는 표현은 모두 자기 자신에 의한 갈라지지 않는 확대를 갖습니다. $V_a = V_b = i_F$이면 $\operatorname{End}_Q(V)$와 $\operatorname{Ext}^1_Q(V, V)$가 모두 $1$차원입니다.
:::

:::counterexample[(2)의 값이 양수여도 Ext¹ 이 0 이 아닐 수 있다]
첫째 예의 $U$에서 (2)의 값은 $1$이지만 $\operatorname{Ext}^1_Q(U, U) \ne \{0\}$입니다. 값은 두 차원의 차이만 알려 주므로, 값이 양수라는 것만으로는 $\operatorname{Ext}^1_Q(V, V)$가 $\{0\}$이라고 말할 수 없습니다.
:::

## 확인 질문

:::check[고리 퀴버에서는 Hom 과 Ext¹ 의 차원이 언제나 같을까요?]
유한차원 표현에서는 그렇습니다. 꼭짓점과 화살표가 하나씩이고 화살표의 시작점과 끝점이 같으므로 오른쪽은 $x_1y_1 - x_1y_1 = 0$입니다. 특히 영표현이 아닌 모든 유한차원 표현 $V$에서 $\operatorname{Ext}^1_Q(V, V) \ne \{0\}$입니다.
:::

:::check[dim End(V) = 1 이고 (2)의 값이 1 이면 V 의 V 에 의한 확대는 어떤 것일까요?]
$\dim_F \operatorname{Ext}^1_Q(V, V) = 1 - 1 = 0$이므로 모두 갈라집니다. 가운데 표현은 언제나 $V \oplus V$와 동형입니다.
:::
